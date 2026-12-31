import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Matrix4,PerspectiveCamera,Vector2,Vector3} from 'three';
import {createSkyHistory} from '../src/clouds/history.js';
import {airRows,grainRows,joinSky,skyRows} from '../src/clouds/bake.js';
import {finish} from '../src/clouds/preparation.js';

function setup(settle){
  const input=value=>({value}),u={
    cameraBasis:input(new Matrix4()),origin:input(new Vector3()),pixelSize:input(new Vector2()),offset:input(new Vector2()),
    flow:input(new Vector3()),horizonColor:input(new Color()),sunDir:input(new Vector3(.8,.6,0)),lightMix:input(new Vector2(1,0)),
    cloudNoise:input({}),weatherFieldMap:input({})
  };
  for(const key of ['clock','mode','night','sunset','rainfall','snowfall','rainFront','haze','charge','cloud','airSpeed','jitter'])u[key]=input(0);
  const camera=new PerspectiveCamera(60,16/9,.1,1000),history=createSkyHistory(settle);
  camera.updateMatrixWorld();
  const frame=(w=320,h=180)=>{const mode=history.prepare(camera,u,w,h,1);history.save(camera,u,1);return mode};
  return {u,history,frame};
}

test('a still view visits every ray stratum once, then holds',()=>{
  for(const count of [1,2,7,12,16,64]){
    const {u,history,frame}=setup(count),strata=new Set();
    assert.equal(frame(),'first');
    for(let i=0;i<count;i++){
      assert.equal(frame(),'settle');
      assert.ok(u.jitter.value>=1&&u.jitter.value<2);
      assert.ok(Math.abs(u.offset.value.x)<=.5&&Math.abs(u.offset.value.y)<=.5);
      assert.deepEqual(history.stats.traced,[320,180]);
      assert.equal(history.stats.settling,count-i-1);
      strata.add(Math.round((u.jitter.value-1)*count));
    }
    assert.equal(strata.size,count);
    assert.equal(frame(),'hold');
  }
});

test('movement restarts the refinement and the default holds at once',()=>{
  const {u,frame}=setup(4);
  frame();frame();frame();
  u.clock.value+=.016;u.flow.value.x+=.1;
  assert.equal(frame(),'motion');
  assert.ok(u.jitter.value<1);
  for(let i=0;i<4;i++)assert.equal(frame(),'settle');
  assert.equal(frame(),'hold');
  const plain=setup();
  plain.frame();
  assert.equal(plain.frame(),'hold');
});

test('a large view starts small and refines in strips',()=>{
  const {u,history,frame}=setup(3),large=()=>frame(1365,768);
  assert.equal(large(),'first');
  assert.ok(history.stats.traced[1]<768*.61);
  let left=Infinity,passes=0;
  while(large()==='settle'){
    const {index,count}=history.strip;
    assert.equal(count,5);
    if(index===0)passes++;
    assert.ok(history.stats.settling<left);
    left=history.stats.settling;
    assert.deepEqual(history.stats.traced,[1365,768]);
  }
  assert.equal(passes,3);
  assert.equal(left,0);
  // Movement in the middle of a pass drops it.
  u.clock.value+=.016;
  assert.equal(large(),'motion');
  large();large();
  assert.equal(history.strip.index,1);
  u.clock.value+=.016;
  assert.equal(large(),'motion');
  large();
  assert.equal(history.strip.index,0);
});

test('without refinement a cut keeps the full target',()=>{
  const {history,frame}=setup(0);
  assert.equal(frame(1365,768),'first');
  assert.deepEqual(history.stats.traced,[1365,768]);
});

test('a distant flash keeps the history that a close one restarts',()=>{
  for(const [scale,mode] of [[1,'first'],[9,'motion']]){
    const {u,frame}=setup(0);
    u.flashScale={value:scale};
    frame();
    u.clock.value+=.016;u.charge.value=.9;
    assert.equal(frame(),mode);
  }
});

test('the two halves of the sky bake join to the same bytes',()=>{
  const whole=finish(skyRows()),joined=joinSky(finish(airRows()),finish(grainRows()));
  const same=(a,b)=>Buffer.compare(Buffer.from(a.buffer,a.byteOffset,a.byteLength),Buffer.from(b.buffer,b.byteOffset,b.byteLength))===0;
  assert.ok(same(whole.fields.daylight,joined.fields.daylight),'daylight');
  assert.ok(same(whole.fields.noise,joined.fields.noise),'noise');
  assert.ok(same(whole.coverage.data,joined.coverage.data),'coverage');
  assert.ok(whole.levels.length===joined.levels.length,'levels');
});
