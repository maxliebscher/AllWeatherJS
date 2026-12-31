import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {placements,formSupport} from '../src/clouds/forms.js';
import {formLights,formExtinction,lightRows} from '../src/clouds/form-light-grid.js';
import {bakeInWorker,inSlices} from '../src/clouds/preparation.js';
import {signedBlocks} from '../tools/cloud-distance.mjs';

const volume={kind:'congestus',width:16,height:12,depth:10,data:new Uint8Array(16*12*10).fill(255)};
const placement={volume,size:new Vector3(480,180,200),position:new Vector3()};
const up=new Vector3(0,1,0);
const unpack=code=>(2**(code*16/255)-1)/64;

test('concurrent bakes share the task queue and yield before the next row',async t=>{
  // A virtual row cost keeps the check independent of GC and OS scheduling.
  let clock=0;
  t.mock.method(performance,'now',()=>clock);
  const order=[],batches=[];
  function* rows(id){
    for(let i=0;i<5;i++){
      order.push(id);
      clock+=.875;
      yield;
    }
    return id;
  }
  const record=elapsed=>batches.push(elapsed);
  const first=inSlices(rows('a'),record);
  const second=inSlices(rows('b'),record);
  assert.deepEqual(order,[]);
  assert.deepEqual(await Promise.all([first,second]),['a','b']);
  assert.equal(order.join(''),'aabbaabbab');
  assert.deepEqual(batches,[1.75,1.75,1.75,1.75,.875,.875]);
});

test('a failed bake worker is released before the cooperative fallback starts',async()=>{
  let terminated=false,started=false;
  const job={terminate(){terminated=true}};
  const task=bakeInWorker(()=>job,function*(){
    started=true;
    assert.ok(terminated);
    yield;
    return 17;
  });
  job.onerror({message:'Blocked module'});
  assert.equal(started,false);
  assert.equal(await task,17);
});

test('sliced preparation and the synchronous path publish identical light bytes',async()=>{
  // All three cross sections exceed one 1,024-cell projection batch.
  const width=78,height=64,depth=72;
  const other={kind:'lenticular',width,height,depth};
  other.data=Uint8Array.from({length:width*height*depth},(_,i)=>(i*31+i/273)%256);
  other.distance=signedBlocks(other.data,width,height,depth);
  other.material=new Uint8Array(other.distance.length).fill(0xb3);
  const items=placements([placement,{...placement,volume:other,bearing:64,density:.9}]);
  for(const direction of [up,new Vector3(-1,.132,.52).normalize()]){
    const direct=formLights(items);
    direct.advance(direction);
    const parallel=await inSlices(lightRows(items,direction));
    assert.equal(parallel.writes,1);
    assert.equal(parallel.advance(direction),false);
    assert.deepEqual(parallel.texture.image,direct.texture.image);
    const changed=direction.clone().add(new Vector3(.05,0,.03)).normalize();
    for(let i=0;i<8;i++)parallel.advance(changed);
    direct.advance(changed,true);
    assert.deepEqual(parallel.texture.image,direct.texture.image);
    direct.texture.dispose();parallel.texture.dispose();
  }
});
const match=(code,val)=>assert.ok(Math.abs(unpack(code)-val)<.022*(1/64+val),unpack(code)+' vs '+val);

test('filtered slope follows broad heads and leaves the distance and material bytes intact',()=>{
  const n=64;
  const profile=new Uint8Array(n**3);
  for(let z=0;z<n;z++)for(let y=16;y<48;y++){
    const start=n*(y+n*z);
    profile.fill(255,start,start+n);
  }
  const distance=signedBlocks(profile,n,n,n);
  const material=new Uint8Array(distance.length).fill(0xc5);
  const {data}=formSupport({distance,material,width:n,height:n,depth:n});
  const at=y=>4*(16+32*(y+32*16));
  assert.deepEqual(Array.from(data.slice(at(9),at(9)+3)),[distance[at(9)/4],204,85]);
  assert.ok(data[at(8)+3]<25);
  assert.ok(data[at(23)+3]>230);
  assert.ok(Math.abs(data[at(15)+3]+data[at(16)+3]-255)<=1);
  assert.ok(data[at(11)+3]<70,'the slope persists beyond the boundary brick');
});

test('solar and sky paths integrate metric lengths independently of orientation',()=>{
  const grid=formLights(placements([placement]));
  const {image}=grid.texture;
  assert.equal(grid.advance(up),true);
  assert.deepEqual([image.width,image.height,image.depth],[8,6,5]);
  for(let y=0;y<6;y++){
    const i=4*(3+8*(y+6*2));
    const expected=formExtinction*30*(5.5-y);
    match(image.data[i],expected);
    match(image.data[i+3],expected);
    assert.ok(image.data[i+1]<=image.data[i+2]);
  }
  grid.advance(new Vector3(0,-1,0),true);
  for(let y=0;y<6;y++){
    const i=4*(3+8*(y+6*2));
    match(image.data[i],formExtinction*30*(y+.5));
    match(image.data[i+3],formExtinction*30*(5.5-y));
  }
  grid.texture.dispose();
});

test('a grazing solar column preserves a clear gap next to an opaque head',()=>{
  const width=8,height=4,depth=4,data=new Uint8Array(width*height*depth);
  for(let z=0;z<depth;z++)for(let y=2;y<height;y++){
    const row=(z*height+y)*width;
    data.fill(255,row+4,row+8);
  }
  const box={kind:'congestus',width,height,depth,data};
  const grid=formLights(placements([{...placement,volume:box,size:new Vector3(400,200,200)}]));
  const sun=new Vector3(.5,1,0).normalize();
  grid.advance(sun);
  const pixels=grid.texture.image.data;
  const opaque=formExtinction*100/sun.y;
  const halfCovered=1/(.5/.25+.5/(.25+opaque))-.25;
  match(pixels[0],0);
  match(pixels[4],halfCovered);
  match(pixels[8],opaque);
  // The vertical path through the same gap remains unobstructed.
  match(pixels[7],0);
  match(pixels[11],formExtinction*100);
  grid.texture.dispose();
});

test('one packed stack keeps unequal, rotated, translucent boxes separate',()=>{
  const second={...placement,bearing:90,density:.42,volume:{
    ...volume,width:8,height:8,depth:8,data:new Uint8Array(512).fill(255)
  }};
  const grid=formLights(placements([placement,second]));
  grid.advance(new Vector3(1,0,0));
  const {data,width,height,depth}=grid.texture.image;
  assert.deepEqual([width,height,depth],[8,6,9]);
  match(data[4*(7+8*6*4)],formExtinction*30);
  match(data[4*(0+8*6*5)],formExtinction*.42*25);
  match(data[4*(3+8*6*8)],formExtinction*.42*175);
  grid.texture.dispose();
});

test('filtering both material nibbles together preserves the water scale at every brick',()=>{
  const width=8,height=4,depth=4,n=width*height*depth;
  const material=new Uint8Array(n/8);
  const levels=[15,1,7,10];
  for(let i=0;i<material.length;i++)material[i]=levels[i%4]+16*((i*7)%16);
  const box={kind:'congestus',width,height,depth,material,
    data:new Uint8Array(n).fill(255),distance:new Uint8Array(n/8).fill(100)};
  const grid=formLights(placements([{...placement,volume:box}]));
  grid.advance(up);
  const {data}=grid.texture.image;
  for(let x=0;x<4;x++){
    const density=k=>{
      const m=(3*levels[x]+levels[k])/60;
      return m*m**(.3+.3*m);
    };
    const mean=.5*(density(Math.max(0,x-1))+density(Math.min(3,x+1)));
    match(data[4*x],formExtinction*mean*135);
    match(data[4*x+3],formExtinction*mean*135);
  }
  grid.texture.dispose();
});

test('a moving sun publishes a full grid on the eighth update without replacing storage',()=>{
  const grid=formLights(placements([placement]));
  const image=grid.texture.image,data=image.data;
  const sun=new Vector3(.15,1,-.04).normalize();
  grid.advance(up);
  const old=data.slice();
  assert.equal(grid.advance(up),false);
  for(let i=1;i<=7;i++){
    assert.equal(grid.advance(sun),false);
    assert.equal(grid.pending,8-i);
    assert.deepEqual(data,old);
  }
  assert.equal(grid.advance(sun),true);
  assert.equal(grid.writes,2);
  assert.equal(grid.pending,0);
  assert.notDeepEqual(data,old);
  assert.equal(grid.texture.image,image);
  assert.equal(grid.texture.image.data,data);
  const result=data.slice();
  grid.advance(up);
  assert.equal(grid.advance(sun,true),true);
  assert.deepEqual(data,result);
  grid.texture.dispose();
});

test('a late sun change stays pending and an export resolves even sub-threshold drift',()=>{
  const grid=formLights(placements([placement]));
  const sun=new Vector3(.1,1,0).normalize(),end=new Vector3(.18,1,0).normalize();
  grid.advance(up);
  for(let i=0;i<7;i++)grid.advance(sun);
  assert.equal(grid.advance(end),true);
  assert.equal(grid.pending,8);
  for(let i=0;i<8;i++)grid.advance(end);
  assert.equal(grid.pending,0);
  assert.equal(grid.writes,3);
  end.z+=.00001;
  assert.equal(grid.advance(end),false);
  assert.equal(grid.advance(end,true),true);
  assert.equal(grid.advance(end,true),false);
  assert.equal(grid.pending,0);
  assert.equal(grid.writes,4);
  grid.texture.dispose();
});
