import assert from 'node:assert/strict';
import {FloatType} from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

// Shared by the CPU fixture and the real renderer capture. Use an
// unobstructed daytime sun. HDRLoader's parsed rows are still north first.
function decode(bytes,width){
  const height=width/2;
  const header='#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y '+height+' +X '+width+'\n';
  assert.equal(new TextDecoder().decode(bytes.subarray(0,header.length)),header);
  const buffer=bytes.byteOffset===0&&bytes.byteLength===bytes.buffer.byteLength?
    bytes.buffer:bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
  const parsed=new HDRLoader().setDataType(FloatType).parse(buffer);
  assert.equal(parsed.width,width);
  assert.equal(parsed.height,height);
  const {data}=parsed;
  assert.equal(data.length,width*height*4);
  return data;
}

export function checkHDR(bytes,width,sun,reference){
  const height=width/2;
  const data=decode(bytes,width);
  let peak=0,seam=0,neighbours=0;
  const change=(a,b)=>Math.abs(a-b)/(1+a+b);
  for(let y=0;y<height;y++){
    const left=y*width*4,right=left+(width-1)*4;
    for(let k=0;k<3;k++){
      seam+=change(data[left+k],data[right+k]);
      neighbours+=change(data[left+k],data[left+4+k])+change(data[right+k],data[right-4+k]);
    }
    for(let p=left;p<=right;p+=4)peak=Math.max(peak,data[p],data[p+1],data[p+2]);
  }
  seam/=3*height;
  neighbours/=6*height;
  assert.ok(seam<.002+2.5*neighbours,'longitude discontinuity '+seam+' vs '+neighbours);
  assert.ok(Number.isFinite(peak)&&peak>5,'linear sun peak '+peak);
  // Centroid of the bright disc, including when it straddles the seam.
  let x=0,y=0,z=0;
  const pitch=2*Math.PI/width;
  for(let p=0;p<data.length;p+=4){
    const value=data[p]-.75*peak;
    if(value<=0)continue;
    const theta=(Math.floor(p/(4*width))+.5)*pitch;
    const phi=(p/4%width+.5)*pitch-Math.PI;
    x+=value*Math.sin(theta)*Math.cos(phi);
    y+=value*Math.cos(theta);
    z+=value*Math.sin(theta)*Math.sin(phi);
  }
  const dot=(sun.x*x+sun.y*y+sun.z*z)/Math.hypot(x,y,z);
  const sunErrorPixels=Math.acos(Math.min(1,dot))/pitch;
  assert.ok(sunErrorPixels<1.6,'sun direction off by '+sunErrorPixels+' pixels');
  const result={width,height,peak,seam,neighbours,sunErrorPixels};
  if(reference){
    const other=decode(reference,width);
    let squared=0,energy=0;
    for(let i=0;i<data.length;i+=4)for(let k=i;k<i+3;k++){
      squared+=(data[k]-other[k])**2;
      energy+=other[k]**2;
    }
    result.relativeRMS=Math.sqrt(squared/energy);
  }
  return result;
}
