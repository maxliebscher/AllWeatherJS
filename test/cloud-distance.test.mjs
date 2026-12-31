import test from 'node:test';
import assert from 'node:assert/strict';
import {signedBlocks} from '../tools/cloud-distance.mjs';
import {viewMargin} from '../src/clouds/form-field.js';
import {volumeLevels} from '../src/gpu/volume.js';
import {formDetail} from '../src/clouds/form-detail.js';

// Distances are measured in full voxels. The closed support of a
// trilinearly filtered sample is a cube of radius one around its centre.
test('interpolated distances cannot skip a trilinear footprint, including at the boundary',()=>{
  const w=30,h=20,d=24;
  const water=new Uint8Array(w*h*d);
  const sites=[[1,4,0],[18,10,9],[18,10,11],[22,3,7],[9,9,20],[28,18,23]];
  for(const [x,y,z] of sites)water[x+w*(y+h*z)]=255;
  const field=signedBlocks(water,w,h,d);
  const index=(x,y,z)=>x+w/2*(y+h/2*z);
  const bound=(x,y,z)=>(field[index(x,y,z)]-128)/4;
  for(let k=0;k<d/2;k++)for(let j=0;j<h/2;j++)for(let i=0;i<w/2;i++){
    const nearest=Math.min(...sites.map(([x,y,z])=>Math.hypot(i-(x>>1),j-(y>>1),k-(z>>1))));
    if(nearest>0)assert.equal(bound(i,j,k),Math.floor(8*nearest-18)/4);
    else assert.ok(bound(i,j,k)<0);
  }
  let seed=976;
  const random=()=>((seed=(Math.imul(seed,69069)+1)>>>0)/4294967296);
  const clamp=(u,n)=>Math.max(0,Math.min(n/2-1,u));
  for(let sample=0;sample<16000;sample++){
    const x=random()*w,y=random()*h,z=random()*d;
    const u=x/2-.5,v=y/2-.5,t=z/2-.5;
    const a=Math.floor(u),b=Math.floor(v),c=Math.floor(t);
    let s=0;
    for(let i=a;i<=a+1;i++)for(let j=b;j<=b+1;j++)for(let k=c;k<=c+1;k++){
      s+=bound(clamp(i,w),clamp(j,h),clamp(k,d))*(1-Math.abs(i-u))*(1-Math.abs(j-v))*(1-Math.abs(k-t));
    }
    const gap=(u,i)=>Math.max(0,Math.abs(u-i-.5)-1);
    const exact=Math.min(...sites.map(([i,j,k])=>Math.hypot(gap(x,i),gap(y,j),gap(z,k))));
    const advance=s+4.5-viewMargin;
    assert.ok(s<=advance&&advance<=exact&&(!exact?advance<0:true));
  }
});

test('the camera guard covers interpolation even at the outer corner of an occupied brick',()=>{
  // An interpolated distance is at most the RMS distance to any one
  // occupied centre. Each two-voxel axis contributes at most one unit
  // of variance. The maximum excess occurs at zero clearance.
  const radius=1.5*Math.sqrt(3);
  for(const gap of [0,.001,.1,.5,1,2,6,40,120]){
    const worst=Math.sqrt((gap+radius)**2+3);
    assert.ok(worst-viewMargin<gap-.25);
  }
});

test('both detail bands and both wisp bands survive independent RGBA8 filtering',()=>{
  const data=formDetail();
  const levels=volumeLevels({width:128,height:128,depth:128,data});
  assert.deepEqual(levels.map(v=>v.width),[128,64,32,16,8,4,2,1]);
  const average=levels.at(-1).data;
  for(let i=0;i<4;i++){
    const v=data[i]+data[4+i]+data[512+i]+data[516+i]+
      data[65536+i]+data[65540+i]+data[66048+i]+data[66052+i];
    assert.equal(levels[1].data[i],Math.round(v/8));
    assert.ok(average[i]>85&&average[i]<175);
  }
  assert.equal(formDetail(),data);
});
