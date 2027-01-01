import test from 'node:test';
import assert from 'node:assert/strict';
import {at,length,sets,overlap} from '../examples/flight-trailer.js';
import {createPilot,world} from '../examples/free-flight.js';

const deg=180/Math.PI,fps=60;

test('the camera of the film flies calm curves and looks where it goes',()=>{
  const eye=i=>at(i/fps).direct.eye,frames=length*fps-1;
  const top={yaw:0,pitch:0,roll:0},bend={yaw:0,pitch:0,roll:0};
  let turns=[],side=0,last=null;
  for(let i=1;i<frames;i++){
    const a=eye(i-1),b=eye(i),rate={};
    for(const key of ['yaw','pitch','roll']){
      rate[key]=(b[key]-a[key])*deg*fps;
      top[key]=Math.max(top[key],Math.abs(rate[key]));
      if(last)bend[key]=Math.max(bend[key],Math.abs(rate[key]-last[key])*fps);
    }
    last=rate;
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,way=Math.hypot(dx,dy,dz);
    assert.ok(way*fps>400&&way*fps<700,'steady speed '+way*fps);
    const look=-Math.sin(b.yaw)*Math.cos(b.pitch)*dx+Math.sin(b.pitch)*dy-Math.cos(b.yaw)*Math.cos(b.pitch)*dz;
    assert.ok(Math.acos(Math.min(1,look/way))*deg<6,'view along the path at '+i/fps);
    const to=Math.abs(rate.yaw)<.3?side:Math.sign(rate.yaw);
    if(to!==side){turns.push(i/fps);side=to}
  }
  assert.ok(top.yaw<12&&top.pitch<6&&top.roll<8,JSON.stringify(top));
  assert.ok(Math.max(...Object.values(bend))<6,JSON.stringify(bend));
  turns.slice(1).forEach((t,i)=>assert.ok(t-turns[i]>6,'one long curve at a time'));
});

test('the placements change only while the eye is on one path',()=>{
  for(let k=1;k<sets.length;k++)for(const t of [sets[k].from-overlap,sets[k].from,sets[k].from+overlap]){
    const a=at(t,k-1).direct.eye,b=at(t,k).direct.eye;
    for(const key of ['x','y','z','yaw','pitch','roll'])assert.equal(a[key],b[key]);
  }
});

test('without a hand on the controls the free flight starts straight and turns back gently',()=>{
  const pilot=createPilot(),s=pilot.state;
  let roll=0;
  for(let i=0;i<180*fps;i++){
    pilot.step(1/fps,{});
    if(i<20*fps)assert.ok(s.yawRate===0&&s.roll===0);
    assert.ok(Math.abs(s.yawRate)*deg<13,'border '+s.yawRate*deg);
    assert.ok(Math.abs(s.roll-roll)*deg*fps<8);
    roll=s.roll;
  }
  assert.ok(Math.hypot(s.x-world.centre.x,s.z-world.centre.z)<world.edge+world.margin);
});
