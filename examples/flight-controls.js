// Mouse, touch and keys for the free flight. Everything ends in
// one small message: an aim in radians and the state of the held controls.
const clamp=v=>Math.max(-1,Math.min(1,v));
const perPixel=.0031,stick=95;
const keys={KeyA:['turn',1],ArrowLeft:['turn',1],KeyD:['turn',-1],ArrowRight:['turn',-1],
  ArrowUp:['climb',1],ArrowDown:['climb',-1],KeyW:['throttle',1],KeyS:['throttle',-1]};
export const flightKeys=['sunrise','midday','dusk','storm'];

export function bindFlight(canvas,{send,leave,pause,light,
  host=globalThis.window,page=globalThis.document,frame=globalThis.requestAnimationFrame}){
  const held=new Set(),fingers=new Map();
  let active=false,left=0,up=0,due=0,press=null,locked=false,before='';
  function controls(){
    const out={turn:0,climb:0,throttle:0,boost:held.has('ShiftLeft')||held.has('ShiftRight')};
    for(const code of held)if(keys[code])out[keys[code][0]]+=keys[code][1];
    const [first,second]=fingers.values();
    if(first){out.turn-=(first.x-first.x0)/stick;out.climb-=(first.y-first.y0)/stick}
    if(second)out.throttle-=(second.y-second.y0)/stick;
    for(const name of ['turn','climb','throttle']){
      const v=clamp(out[name]);
      // A little slack in the middle, finer near it, full at the end.
      out[name]=Math.abs(v)<.06?0:v*(.45+.55*Math.abs(v));
    }
    return out;
  }
  function flush(){
    due=0;
    if(!active)return;
    const state=controls(),text=JSON.stringify(state);
    if(text===before&&!left&&!up)return;
    before=text;
    send({...state,left,up});
    left=up=0;
  }
  const later=()=>{if(!due)due=frame(flush)||1};
  function steer(dx,dy){left-=dx*perPixel;up-=dy*perPixel;later()}

  function down(e){
    if(!active)return;
    if(e.pointerType==='touch'){
      if(fingers.size<2)fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});
      canvas.setPointerCapture?.(e.pointerId);
      later();
    }else if(e.button===0&&!locked){
      press={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0};
      canvas.setPointerCapture?.(e.pointerId);
    }
  }
  function move(e){
    if(!active)return;
    if(locked){steer(e.movementX??0,e.movementY??0);return}
    const finger=fingers.get(e.pointerId);
    if(finger){finger.x=e.clientX;finger.y=e.clientY;later();return}
    if(e.pointerId!==press?.id)return;
    const dx=e.clientX-press.x,dy=e.clientY-press.y;
    press.moved+=Math.abs(dx)+Math.abs(dy);press.x=e.clientX;press.y=e.clientY;
    steer(dx,dy);
  }
  function drop(e){
    if(fingers.delete(e.pointerId))later();
    if(e.pointerId!==press?.id)return;
    const {moved}=press;press=null;
    // A plain click hands the mouse to the aircraft until Esc.
    if(active&&e.type==='pointerup'&&moved<6)canvas.requestPointerLock?.()?.catch?.(()=>{});
  }
  function wheel(e){
    if(!active)return;
    e.preventDefault();
    send({push:-e.deltaY*(e.deltaMode===1?16:1)*.22});
  }
  function keydown(e){
    if(!active||e.ctrlKey||e.altKey||e.metaKey)return;
    const slider=e.target?.matches?.('input');
    if(e.code==='Escape'){e.preventDefault();leave();return}
    if(e.code==='Space'&&!e.target?.matches?.('button:focus-visible')){e.preventDefault();if(!e.repeat)pause();return}
    const digit=/^Digit([1-9])$/.exec(e.code);
    if(digit&&flightKeys[digit[1]-1]){light(flightKeys[digit[1]-1]);return}
    if(!(keys[e.code]||e.code.startsWith('Shift'))||slider&&e.code.startsWith('Arrow'))return;
    e.preventDefault();
    if(!held.has(e.code)){held.add(e.code);later()}
  }
  function keyup(e){if(held.delete(e.code))later()}
  function clear(){held.clear();fingers.clear();press=null;later()}
  function lockChanged(){
    const now=page.pointerLockElement===canvas;
    if(locked&&!now&&active&&page.hasFocus()&&!page.hidden)leave();
    locked=now;
  }
  for(const [target,type,f,options] of [
    [canvas,'pointerdown',down],[canvas,'pointermove',move],[canvas,'pointerup',drop],[canvas,'pointercancel',drop],
    [canvas,'lostpointercapture',drop],[canvas,'wheel',wheel,{passive:false}],[host,'keydown',keydown],[host,'keyup',keyup],
    [host,'blur',clear],[page,'pointerlockchange',lockChanged]])target?.addEventListener(type,f,options);
  return {
    get active(){return active},
    get locked(){return locked},
    start(){active=true;before='';left=up=0;},
    stop(){
      active=false;held.clear();fingers.clear();press=null;
      if(page.pointerLockElement===canvas)page.exitPointerLock();
    }
  };
}
