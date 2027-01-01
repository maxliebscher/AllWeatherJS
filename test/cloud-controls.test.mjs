import test from 'node:test';
import assert from 'node:assert/strict';
import {bindNavigation} from '../examples/cloud-controls.js';
import {studies,moments,resetView,orbitFrame,viewTilt} from '../examples/cloud-views.js';

function controls(kind='landscape',width=1600,height=900){
  const view={};
  resetView(view,kind);
  let draws=0;
  const canvas={clientWidth:width,clientHeight:height,setPointerCapture(){}};
  const input=bindNavigation(canvas,{view,kind},()=>draws++);
  function key(key){
    let handled=false;
    input.key({key,preventDefault(){handled=true}});
    return handled;
  }
  const pointer=(type,pointerId,clientX=0,clientY=0)=>canvas['on'+type]({pointerId,clientX,clientY,button:0});
  const wheel=(deltaY,deltaMode=0)=>canvas.onwheel({deltaY,deltaMode,preventDefault(){}});
  return {view,input,key,pointer,wheel,get draws(){return draws}};
}

test('drag and keys share the orbit and lens stops, with no accumulated overshoot',()=>{
  for(const kind of Object.keys(studies))for(const [w,h] of [[1600,900],[390,844]]){
    const mouse=controls(kind,w,h),keys=controls(kind,w,h);
    const {view,pointer,wheel}=mouse;
    pointer('pointerdown',1);
    for(const dir of [1,-1]){
      wheel(dir*1e8);
      pointer('pointermove',1,0,-dir*1e5);
      for(let i=0;i<32;i++)keys.key(dir>0?'-':'+');
      for(let i=0;i<32;i++)keys.key(dir>0?'ArrowUp':'ArrowDown');
      assert.ok(Math.abs(view.zoom-keys.view.zoom)<1e-10,kind+' zoom');
      assert.ok(Math.abs(view.rise-keys.view.rise)<1e-10,kind+' pitch');
      assert.ok(view.zoom>.32&&view.zoom<2.4&&view.rise>-.25&&view.rise<.5);
      if(kind!=='landscape'&&kind!=='front'){
        assert.ok(view.rise<=orbitFrame(kind,w/h,view.zoom).ceiling);
      }
      const {rise,zoom}=view,draws=mouse.draws;
      pointer('pointermove',1,0,-dir*2e5);
      wheel(dir*1e8);
      assert.ok(draws===mouse.draws,'no draw when held at both stops');
      pointer('pointermove',1,0,-dir*2e5+dir);
      assert.ok(dir*(rise-view.rise)>0,kind+' reverses in one pixel');
      wheel(-dir);
      assert.ok(dir*(zoom-view.zoom)>0);
    }
    assert.ok(!keys.key('ArrowLeft')&&!keys.key('ArrowRight'));
  }
});

test('a pinch never orbits, then releases to a one-finger drag without a jump',()=>{
  const {view,input,pointer,wheel}=controls();
  const {rise,yaw}=view;
  pointer('pointerdown',1,100,100);
  pointer('pointerdown',2,200,100);
  pointer('pointermove',2,10000,300);
  assert.ok(view.zoom<1&&view.yaw===yaw&&view.rise===rise);
  const near=view.zoom;
  wheel(-1e6);
  assert.ok(view.zoom===near);
  pointer('pointermove',2,100,100);
  assert.ok(view.zoom>1&&Number.isFinite(view.zoom),'coincident fingers');
  pointer('pointerup',1);
  pointer('lostpointercapture',1);
  pointer('pointermove',2,102,104);
  assert.ok(input.dragging&&Math.abs(view.yaw-yaw+.012)<1.e-10&&view.rise<rise);
  pointer('pointercancel',2);
  assert.ok(!input.dragging);
  pointer('pointerdown',3);
  input.clear();
  pointer('pointermove',3,300,300);
  assert.ok(!input.dragging&&Math.abs(view.yaw-yaw+.012)<1.e-10);
});

test('zoom brakes progressively and is independent of wheel event grouping',()=>{
  const a=controls(),b=controls();
  const steps=[];
  for(let i=0;i<24;i++){
    const start=a.view.zoom;
    a.wheel(-24);
    steps.push(Math.log(start/a.view.zoom));
  }
  b.wheel(-36,1);
  assert.ok(Math.abs(a.view.zoom-b.view.zoom)<1e-10);
  assert.ok(steps.at(-1)===0&&steps.some(s=>s>0&&s<steps[0]*.5));
  assert.ok(steps.every((s,i)=>!i||s<=steps[i-1]+1e-10));
  b.wheel(1,2);
  assert.ok(b.view.zoom>1);
});

test('manual pitch keeps a horizon after a scripted bank and reset restores the authored view',()=>{
  for(const {kind,flight,rise} of Object.values(moments)){
    const {view,key}=controls(kind);
    Object.assign(view,{flight,rise:rise??view.rise});
    assert.ok(viewTilt(view,-.686,39)===-.686);
    for(const keyName of ['ArrowUp','ArrowDown','+','-'])assert.ok(key(keyName));
    for(const fov of [33.6,39,48,67,93])for(const tilt of [-.9,-.35,0,.32,.72]){
      const actual=viewTilt(view,tilt,fov);
      const horizon=.5+.5*Math.tan(actual)/Math.tan(fov*Math.PI/360);
      assert.ok(horizon>.22&&horizon<.98);
    }
    assert.ok(view.flight===flight);
    resetView(view,kind);
    assert.ok(!view.manualAim&&view.zoom===studies[kind].zoom&&view.rise===studies[kind].rise);
  }
});
