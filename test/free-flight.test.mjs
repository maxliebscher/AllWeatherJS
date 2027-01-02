import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {device} from './sky-renderer.mjs';
import {world,sites,polarHeight,createPilot,createDirector,createLight,outOfSight,formWeight,stormAt,stormEvents,stormPeriod,flightLights} from '../examples/free-flight.js';
import {createGovernor} from '../examples/flight-loop.js';
import {bindFlight} from '../examples/flight-controls.js';
import {cloudFormKinds} from '../src/index.js';

const dt=1/60,none={turn:0,climb:0,throttle:0,boost:false};
const hills=(x,z)=>450+380*Math.sin(x/1900)+340*Math.cos(z/2300)+120*Math.sin((x+z)/700);
function dice(seed){return ()=>(seed=seed*16807%2147483647)/2147483647}

test('a turn banks to its side, settles on the aim and levels out again',()=>{
  const pilot=createPilot();
  pilot.aim(.9,0);
  let bank=0,last=pilot.state.yaw,peak=0;
  for(let i=0;i<600;i++){
    const s=pilot.step(dt,none);
    bank=Math.max(bank,s.roll);
    peak=Math.max(peak,Math.abs(s.yaw-last));
    last=s.yaw;
  }
  const {state}=pilot;
  assert.ok(bank>.5&&bank<.8,'bank '+bank);
  assert.ok(peak<.63*dt,'limited turn rate');
  assert.ok(Math.abs(state.yaw-world.start.yaw-.9)<.01&&Math.abs(state.roll)<.01);
});

test('random steering never meets the ground, leaves the world or jumps',()=>{
  const random=dice(91),pilot=createPilot({groundAt:hills}),s=pilot.state;
  let far=0,top=0,low=Infinity;
  for(let round=0;round<30;round++){
    const input={...none};
    for(let i=0;i<60*40;i++){
      if(i%45===0){
        input.turn=random()<.4?0:2*random()-1;input.climb=random()<.3?0:2*random()-1.25;
        input.throttle=2*random()-1;input.boost=random()<.4;
      }
      if(random()<.02)pilot.aim(random()-.5,random()-.6);
      const {x,y,z,pitch,roll}=s;
      pilot.step(dt,input);
      assert.ok([s.x,s.y,s.z,s.yaw,s.roll].every(Number.isFinite));
      const move=Math.hypot(s.x-x,s.y-y,s.z-z);
      assert.ok(move<s.speed*dt*1.01+1.2,'no jump: '+move);
      assert.ok(Math.abs(s.pitch-pitch)<.03&&Math.abs(s.roll-roll)<.06,'no snap');
      low=Math.min(low,s.y-hills(s.x,s.z));
      far=Math.max(far,Math.hypot(s.x-world.centre.x,s.z-world.centre.z));top=Math.max(top,s.y);
    }
  }
  assert.ok(low>20,'clearance '+low.toFixed(0));
  assert.ok(far<world.edge+world.margin+2600,'border '+far.toFixed(0));
  assert.ok(top<world.ceiling+900,'ceiling '+top.toFixed(0));
});

test('the same time gives the same flight at 30 and 120 pictures a second',()=>{
  const a=createPilot(),b=createPilot();
  const input={...none,turn:.6,climb:.15};
  for(let i=0;i<300;i++)a.step(1/30,input);
  for(let i=0;i<1200;i++)b.step(1/120,input);
  assert.ok(Math.hypot(a.state.x-b.state.x,a.state.y-b.state.y,a.state.z-b.state.z)<a.state.distance*.03);
});

test('the height of the polar mesh matches its vertices and is continuous across the seam',()=>{
  const sides=64,rings=20,radius=46000,positions=new Float32Array(3*sides*(rings+1));
  const height=(x,z)=>.01*x+.02*z+300;
  for(let i=0;i<=rings;i++)for(let k=0;k<sides;k++){
    const r=radius*(.0001+.9999*i/rings)**2,a=2*Math.PI*k/sides,x=Math.cos(a)*r,z=-Math.sin(a)*r;
    positions.set([x,height(x,z),z],3*(i*sides+k));
  }
  const at=polarHeight(positions,{sides,rings,radius});
  for(const k of [0,7,63])for(const i of [3,12]){
    const j=3*(i*sides+k);
    assert.ok(Math.abs(at(positions[j],positions[j+2])-positions[j+1])<.5);
  }
  assert.ok(Math.abs(at(9000,-.01)-at(9000,.01))<.1);
});

const look=s=>({x:-Math.sin(s.yaw)*Math.cos(s.pitch),y:Math.sin(s.pitch),z:-Math.cos(s.yaw)*Math.cos(s.pitch)});
test('all five forms have a place, four at a time, and none appears or vanishes in view',()=>{
  assert.deepEqual(new Set(sites.map(site=>site.kind)),new Set(cloudFormKinds));
  const director=createDirector(),pilot=createPilot({groundAt:hills}),random=dice(7),seen=new Set();
  director.reset(pilot.state);
  // A visitor who flies to every place in turn.
  const tour=['tower','waves','lens','pouches','storm','crown','tower','shoulder','lens'];
  let job=null,wait=0;
  for(const name of tour){
    const goal=sites.find(site=>site.name===name).position;
    for(let i=0;i<60*150;i++){
      const s=pilot.state;
      const heading=Math.atan2(s.x-goal.x,s.z-goal.z),turn=Math.atan2(Math.sin(heading-s.yaw),Math.cos(heading-s.yaw));
      const before=director.slots.map(slot=>[slot.site,formWeight(slot.fade)]);
      pilot.step(dt,{...none,turn:Math.max(-1,Math.min(1,turn*2)),climb:Math.max(-1,Math.min(1,(goal.y-s.y)/900-s.pitch*2)),boost:random()<.5});
      const eye={x:s.x,y:s.y,z:s.z},forward=look(s);
      const next=director.update(dt,eye,forward);
      if(next){job=next;wait=30}
      if(job&&--wait<=0){director.placed(eye,forward);job=null}
      assert.ok(director.slots.length===4&&new Set(director.slots.map(slot=>slot.site)).size===4);
      assert.ok(director.slots[0].site.name==='storm'&&director.slots[0].fade===1,'the storm always stays');
      director.slots.forEach((slot,k)=>{
        const [site,weight]=before[k],now=formWeight(slot.fade);
        if(slot.site===site&&Math.abs(now-weight)<.02)return;
        for(const place of new Set([site,slot.site])){
          const jump=slot.site===site?Math.abs(now-weight):place===site?weight:now;
          if(jump>.02)assert.ok(outOfSight(place,eye,forward,.9),place.name+' changed by '+jump.toFixed(2)+' in view');
        }
      });
      if(Math.hypot(s.x-goal.x,s.z-goal.z)<1500)break;
    }
    const slot=director.slots.find(slot=>slot.site.name===name);
    assert.ok(slot?.fade>.9,name+' is complete on arrival, '+JSON.stringify(director.slots.map(v=>[v.site.name,v.fade])));
    seen.add(slot.site.kind);
  }
  assert.equal(seen.size,5);
});

test('light changes take a short while, end exactly and turn north the short way',()=>{
  const light=createLight('sunrise');
  light.go('storm');
  let steps=0,last=light.now.hour;
  while(light.moving){light.step(dt);assert.ok(light.now.hour>=last);last=light.now.hour;steps++}
  assert.ok(steps>170&&steps<190);
  assert.equal(light.now.hour,flightLights.storm.hour);
  assert.equal(light.now.storm,1);
  light.go({hour:7,north:200,storm:0},0);
  assert.equal(light.moving,false);
  assert.ok(Math.abs(light.now.north)<=200&&light.now.hour===7);
});

test('no second of the storm holds more than three flashes',()=>{
  const starts=[];
  // Each event has up to three return strokes within .38 s.
  for(let lap=0;lap<2;lap++)for(const {at} of stormEvents)for(const pulse of [0,.15,.35])starts.push(lap*stormPeriod+at+pulse);
  starts.sort((a,b)=>a-b);
  for(const t of starts)assert.ok(starts.filter(u=>u>=t&&u<t+1).length<=3);
  assert.equal(stormAt(stormEvents[2].at+.1).index,2);
  assert.equal(stormAt(stormPeriod+1.3).lap,1);
  assert.ok(stormAt(0).age>2);
});

test('the governor settles without pumping and never leaves its range',()=>{
  for(const full of [14,28,60]){
    const governor=createGovernor();
    let worst=0,late=[];
    for(let i=0;i<60*60;i++){
      const before=governor.scale;
      governor.add(full*governor.scale**2/.36+1.5*Math.sin(i*.7));
      worst=Math.max(worst,Math.abs(governor.scale/before-1));
      if(i>60*40)late.push(governor.scale);
    }
    assert.ok(worst<=.0401,'small steps');
    assert.ok(governor.scale>=.34*.999&&governor.scale<=.6);
    assert.ok(Math.max(...late)/Math.min(...late)<1.06,'steady at the end');
  }
});

function cockpit(){
  const sent=[],calls=[];let queue=[];
  const target=()=>{const on={};return {on,addEventListener(type,f){(on[type]??=[]).push(f)},
    fire(type,e={}){for(const f of on[type]??[])f({type,button:0,pointerType:'mouse',pointerId:1,preventDefault(){},target:null,...e})}}};
  const canvas={...target(),setPointerCapture(){},requestPointerLock(){calls.push('lock')}},host=target();
  const page={...target(),pointerLockElement:null,hidden:false,hasFocus:()=>true,exitPointerLock(){this.pointerLockElement=null}};
  const flight=bindFlight(canvas,{send:v=>sent.push(v),leave:()=>calls.push('leave'),pause:()=>calls.push('pause'),light:n=>calls.push(n),
    host,page,frame:f=>queue.push(f),pads:()=>[]});
  return {flight,canvas,host,page,sent,calls,tick(){const q=queue;queue=[];for(const f of q)f(0)}};
}
test('mouse, keys and touch end in one message per picture, and Esc leaves',()=>{
  const c=cockpit();
  c.host.fire('keydown',{code:'KeyA'});
  assert.equal(c.calls.length+c.sent.length,0,'idle before the start');
  c.flight.start();
  c.canvas.fire('pointerdown',{clientX:100,clientY:100});
  for(let i=1;i<=50;i++)c.canvas.fire('pointermove',{clientX:100+i,clientY:100-i});
  c.tick();
  assert.equal(c.sent.length,1);
  assert.ok(c.sent[0].left<-.1&&c.sent[0].up>.1,'right and up');
  c.canvas.fire('pointerup');
  assert.equal(c.calls.length,0,'a drag is no click');
  c.host.fire('keydown',{code:'KeyA'});c.host.fire('keydown',{code:'ShiftLeft'});c.tick();
  assert.ok(c.sent.at(-1).turn===1&&c.sent.at(-1).boost);
  c.host.fire('blur');c.tick();
  assert.ok(c.sent.at(-1).turn===0&&!c.sent.at(-1).boost,'nothing sticks after losing focus');
  c.canvas.fire('pointerdown',{pointerType:'touch',pointerId:5,clientX:200,clientY:500});
  c.canvas.fire('pointerdown',{pointerType:'touch',pointerId:6,clientX:300,clientY:500});
  c.canvas.fire('pointermove',{pointerType:'touch',pointerId:5,clientX:260,clientY:500});
  c.canvas.fire('pointermove',{pointerType:'touch',pointerId:6,clientX:300,clientY:440});
  c.tick();
  assert.ok(c.sent.at(-1).turn<-.3&&c.sent.at(-1).throttle>.3);
  c.canvas.fire('pointercancel',{pointerId:5});c.canvas.fire('pointerup',{pointerId:6});c.tick();
  assert.ok(c.sent.at(-1).turn===0&&c.sent.at(-1).throttle===0);
  c.canvas.fire('pointerdown',{clientX:5,clientY:5});c.canvas.fire('pointerup');
  c.page.pointerLockElement=c.canvas;c.page.fire('pointerlockchange');
  assert.ok(c.flight.locked);
  c.canvas.fire('pointermove',{movementX:-40,movementY:0});c.tick();
  assert.ok(c.sent.at(-1).left>.1);
  c.page.pointerLockElement=null;c.page.fire('pointerlockchange');
  c.host.fire('keydown',{code:'Digit4'});c.host.fire('keydown',{code:'Space'});c.host.fire('keydown',{code:'Escape'});
  assert.deepEqual(c.calls,['lock','leave','storm','pause','leave']);
});

test('the scene takes off, swaps a place without a cut and lands again',async t=>{
  const {createCloudStudy}=await import('../examples/cloud-scene.js');
  t.mock.method(globalThis,'fetch',async url=>new Response(await readFile(url)));
  const study=await createCloudStudy(device());
  t.after(()=>study.dispose());
  const {camera,sky,flight}=study;
  camera.aspect=16/9;
  camera.updateProjectionMatrix();
  await study.select('landscape');
  study.draw(dt);
  assert.equal(await study.select('world','sunrise'),true);
  assert.equal(study.kind,'world');
  study.draw(dt);
  assert.ok(flight.state.inside<.01,'starts in the open');
  assert.equal(sky.stats().cloudForms,3,'takes off with the shader of the valley view');
  const first=flight.state.places.map(([name])=>name);
  for(let i=0;i<295;i++){
    study.draw(dt);
    await new Promise(done=>setTimeout(done,2));
  }
  assert.equal(sky.stats().cloudForms,4,'the fourth cloud follows in flight');
  assert.deepEqual(flight.state.places.slice(0,3).map(([name])=>name),first);
  assert.ok(flight.complete);
  assert.ok(flight.state.inside>.2,'inside the first tower within five seconds');
  assert.ok(flight.state.height>100);
  const cuts=sky.stats().history.first;
  sky.setMotionScale(.42);
  study.draw(dt);
  assert.deepEqual(sky.stats().history.traced,[Math.ceil(768*.42),Math.ceil(432*.42)]);
  // Far to the north-west, looking away from the waves and the tower.
  Object.assign(flight.pilot.state,{x:-9000,y:4200,z:-4000,yaw:2.1,aimYaw:2.1});
  study.draw(dt);
  const moved=sky.stats().history.first;
  assert.equal(moved,cuts+1,'only the jump itself is a cut');
  const before=flight.state.places.map(([name])=>name);
  for(let i=0;i<400&&!flight.state.swaps;i++){
    Object.assign(flight.pilot.state,{x:-9000,y:4200,z:-4000,yaw:2.1,aimYaw:2.1});
    study.draw(dt);
    await new Promise(done=>setTimeout(done,5));
  }
  assert.equal(flight.state.swaps,1);
  study.draw(dt);
  assert.notDeepEqual(flight.state.places.map(([name])=>name),before);
  assert.equal(sky.stats().history.first,moved,'the swap keeps the picture');
  flight.light.go('storm');
  for(let i=0;i<60*6;i++)study.draw(dt);
  assert.ok(study.state.charge>0);
  assert.equal(await study.select('congestus'),true);
  study.draw(dt);
  assert.equal(sky.stats().cloudForms,1);
  assert.equal(study.state.charge,0);
});

test('the first picture waits only for its own volumes',async()=>{
  const {openingKinds}=await import('../examples/free-flight.js');
  assert.deepEqual(openingKinds(3),['supercell','congestus','kelvin-helmholtz']);
  assert.deepEqual(openingKinds(4),['supercell','congestus','kelvin-helmholtz','mammatus']);
});
