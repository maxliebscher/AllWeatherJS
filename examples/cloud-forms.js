import {studies,moments,lightView,resetView} from './cloud-views.js';
import {bindNavigation} from './cloud-controls.js';
import {bindFlight} from './flight-controls.js';

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const kinds=Object.keys(studies);
let canvas=document.querySelector('canvas');
const status=document.querySelector('output');
// WebGPU where there is a real adapter, WebGL 2 otherwise and as the
// second attempt when a device fails to start.
const asked=['webgpu','webgl'].includes(query.get('renderer'))?query.get('renderer'):null;
const adapter=asked==='webgl'?null:await navigator.gpu?.requestAdapter().catch(()=>null);
let backend=asked??(adapter&&!adapter.info?.isFallbackAdapter?'webgpu':'webgl');
// Graphics built into a processor and older cards begin on a lower level
// instead of finding out on the first flight.
function modest(){
  if(adapter?.info?.vendor){
    const {vendor,architecture=''}=adapter.info;
    return /^(intel|qualcomm|arm|img-tec|samsung|broadcom)/.test(vendor)&&!/xe-?[2-9]?-?hpg/.test(architecture)||
      /^(gcn|vega|terascale|maxwell|kepler|fermi)/.test(architecture);
  }
  const gl=document.createElement('canvas').getContext('webgl2');
  if(!gl)return false;
  const name=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL??gl.RENDERER);
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /Intel(?!.*Arc)|Radeon(\(TM\))? (RX )?(Vega )?(\d+ )?Graphics|Mali|Adreno|PowerVR|SwiftShader|Basic Render|llvmpipe|GeForce (GT|MX|[6-9]\d\d)/i.test(name);
}
const model=query.get('model')==='neural'?'neural':'analytic';
const angle=['noon','side','back'].includes(query.get('angle'))?query.get('angle'):'afternoon';
// In a tall phone viewport even the high target uses fewer rays
// than a landscape medium frame at 16:9.
const levels=['low','medium','high'];
const auto=!levels.includes(query.get('quality'));
const quality=!auto?query.get('quality'):modest()?'low':
  innerWidth>=1080||(innerHeight>=700&&innerWidth/innerHeight<=.56)?'high':'medium';
const opening=Object.hasOwn(moments,query.get('moment'))?query.get('moment'):
  query.has('form')||query.has('angle')?null:'sunrise';
const start=opening?moments[opening].kind:kinds.includes(query.get('form'))?query.get('form'):'landscape';
$('backend').value=backend;
$('model').value=model;
$('angle').value=angle;
$('quality').value=auto?'auto':quality;
$('model').onchange=$('backend').onchange=()=>{
  const url=new URL(location.href);
  url.searchParams.set('renderer',$('backend').value);
  url.searchParams.set('model',$('model').value);
  location.href=url;
};
for(const kind of kinds)$('kind').add(new Option(studies[kind].title,kind));
$('kind').value=start;

// The first look at the sky can take a WebGL driver many seconds. Show a
// still of the same scene until then. It fits the opening view only.
const poster=$('poster');
poster.hidden=opening!=='sunrise';
function unveil(){
  if(poster.hidden)return;
  poster.classList.add('done');
  setTimeout(()=>{poster.hidden=true},800);
}

// Keep Three and the driver's synchronous parts of compilation off the
// input thread. Only small view snapshots and explicit HDR exports cross it.
async function offscreen(options){
  const job=new Worker(new URL('./cloud-worker.js',import.meta.url),{type:'module'});
  const replies=new Map();
  let id=0,stopped,told=()=>{};
  job.onmessage=({data})=>{
    if(data.flight){told(data.flight);return}
    if(data.progress){advance(data.progress);return}
    const reply=replies.get(data.id);
    if(!reply)return;
    replies.delete(data.id);
    if(data.error)reply.reject(new Error(data.error));
    else reply.resolve(data.result);
  };
  job.onerror=job.onmessageerror=event=>{
    event.preventDefault?.();
    stopped=new Error(event.message||'Cloud worker unavailable');
    if(!replies.size)fail(stopped);
    for(const reply of replies.values())reply.reject(stopped);
    replies.clear();
    job.terminate();
  };
  function send(op,value,transfer=[]){
    if(stopped)return Promise.reject(stopped);
    return new Promise((resolve,reject)=>{
      replies.set(++id,{resolve,reject});
      try{job.postMessage({id,op,value},transfer)}
      catch(error){replies.delete(id);reject(error)}
    });
  }
  try{
    const surface=canvas.transferControlToOffscreen();
    await send('start',{...options,canvas:surface},[surface]);
  }catch(error){
    job.terminate();
    throw error;
  }
  const view={},stats={};
  let kind,reset=false,invalidate=false;
  const study={
    view,get kind(){return kind},get duration(){return kind==='landscape'||kind==='front'?20:14},
    async select(next,angle,bank){
      const initial=await send('select',{kind:next,angle,bank,view});
      if(!initial)return false;
      kind=next;
      Object.assign(view,initial);
      return true;
    },
    lighting(angle){lightView(view,kind,angle)},
    reset(){resetView(view,kind);reset=true},
    warm:()=>send('warm'),
    sky:{
      exportHDR:options=>send('export',options),
      invalidateHistory(){invalidate=true}
    }
  };
  async function paint(options){
    const frame=send('paint',{...options,reset,invalidate});
    reset=invalidate=false;
    const result=await frame;
    Object.assign(stats,result.stats);
    stats.frameMs=result.frameMs;
    return result.pending;
  }
  const tell=(op,value)=>{if(!stopped)job.postMessage({op,value})};
  return {study,stats,paint,offscreen:true,
    fly(settings,report){told=report;return send('fly',settings)},
    steer:value=>tell('steer',value),resize:value=>tell('resize',value),
    land(){told=()=>{};return send('land')},record:value=>send('record',value),
    dispose(){if(!stopped)job.postMessage({op:'dispose'})}};
}

// What is happening and for how long. Drivers do not say how far a shader
// is, so the page names the open step and counts its seconds.
let task='',step=null,ticking=0;
function busy(text){
  task=text;
  clearInterval(ticking);
  if(text)ticking=setInterval(spell,250);
  spell();
}
function advance(progress){
  step={...progress,at:performance.now()};
  spell();
}
function spell(){
  if(!task)return;
  const seconds=step?.total?Math.floor((step.age+performance.now()-step.at)/1000):0;
  status.textContent=task+(step?.name?` · ${step.done} of ${step.total} · ${step.name}${seconds>1?', '+seconds+' s':''}`:'…');
}
async function startRenderer(){
  try{return await launch()}
  catch(error){
    if(asked||backend==='webgl')throw error;
    console.warn('WebGPU did not start, using WebGL 2.',error.message);
    backend=$('backend').value='webgl';
    const next=canvas.cloneNode();
    canvas.replaceWith(next);
    canvas=next;
    return launch();
  }
}
async function launch(){
  const options={backend,quality,model,kind:query.has('fly')?'world':start,bank:opening?moments[opening].bank??true:undefined,ratio:Math.min(1.5,devicePixelRatio)};
  if(query.get('thread')!=='main'&&typeof Worker!=='undefined'&&canvas.transferControlToOffscreen){
    try{return await offscreen(options)}
    catch(error){
      console.warn('Using the in-page cloud renderer.',error.message);
      const next=canvas.cloneNode();
      canvas.replaceWith(next);
      canvas=next;
    }
  }
  const {createCloudCanvas}=await import('./cloud-scene.js');
  return createCloudCanvas({...options,canvas,tell:advance});
}

async function boot(){
  const startTime=performance.now();
  busy(query.has('fly')?'Preparing your flight':'Preparing the sky');
  const lab=await startRenderer();
  const {study}=lab;
  const {view,sky}=study;
  const paint=(dt=0)=>lab.paint({width:innerWidth,height:innerHeight,view,dt});
  let rendering=false,redraw=false,revision=0;
  let slow=0,samples=0;
  // Automatic quality only ever steps down, and only on evidence from
  // moving frames. A still view can take its time.
  function govern(){
    if($('quality').value!=='auto'||!(lab.stats.frameMs>0))return;
    slow+=(lab.stats.frameMs-slow)*(samples?.08:1);
    if(++samples<40||slow<(flying||cruise?15:28))return;
    const i=levels.indexOf(view.quality);
    if(i>0)view.quality=levels[i-1];
    samples=0;
  }
  let moment=null,cruise=null,cruised=0;
  let frame=0,last=0,flying=false,ready=false,saving=false;
  const navigation=bindNavigation(canvas,study,request);
  // The free flight has its own loop next to the renderer. This page only
  // passes the controls on and shows what comes back.
  let flown=null,halted=false,hinted=0;
  const cockpit=bindFlight(canvas,{send:value=>lab.steer(value),leave:()=>land(),pause:()=>halt(),light:name=>relight(name)});
  const size=()=>({width:innerWidth,height:innerHeight,auto:$('quality').value==='auto'});
  function relight(name){
    flown.light=name;
    lab.steer({moment:name});
    for(const key of Object.keys(moments))pressed('at-'+key,key===name);
  }
  function halt(value=!halted){
    halted=value;
    pressed('hold',halted);
    $('hold').textContent=halted?'Go on':'Pause';
    lab.steer({pause:halted});
  }
  function instruments(state){
    if(!flown)return;
    if(state.error){fail(new Error(state.error));return}
    flown.state=state;
    $('kmh').textContent=Math.round(state.speed*.36)*10+' km/h';
    if(document.activeElement!==$('speed'))$('speed').value=Math.round(state.share*100);
  }
  const warm=()=>{if(query.get('warm')!=='off')setTimeout(()=>{if(!flown)study.warm().catch(()=>{})},900)};
  function hint(text,time){
    $('hint').textContent=text;
    $('hint').hidden=false;
    clearTimeout(hinted);hinted=setTimeout(()=>{$('hint').hidden=true},time);
  }
  async function takeOff(from=null){
    if(flown||!ready&&!status.textContent)return;
    const ticket=++revision;
    const back=from??{kind:study.kind,moment};
    const light=['sunrise','midday','dusk','storm'].includes(back.moment)?back.moment:'afternoon';
    navigation.clear();
    flying=ready=halted=false;moment=cruise=held=null;
    busy('Preparing your flight');
    let done=false,reason='';
    try{done=await study.select('world',light)}catch(error){reason=error.message;console.error(error)}
    if(ticket!==revision)return;
    if(!done){
      await show(back.kind,back.moment).catch(fail);
      hint('The flight could not start on this device.'+(reason?' '+reason:''),12000);
      return;
    }
    flown={back,light};
    document.body.classList.add('flying');
    for(const key of Object.keys(moments))pressed('at-'+key,key===light);
    halt(false);
    await lab.fly(size(),instruments,fail);
    cockpit.start();
    busy('');status.textContent='';unveil();
    const touch=matchMedia('(pointer: coarse)').matches;
    hint(touch?'One finger steers, a second one sets the speed':'Drag to steer · W and S for speed · Shift to go faster · Esc to leave',7000);
  }
  async function land(){
    if(!flown)return;
    const {back}=flown;
    flown=null;
    cockpit.stop();
    $('hint').hidden=true;
    document.body.classList.remove('flying');
    await lab.land();
    await show(back.kind,back.moment).catch(fail);
    warm();
  }
  // Space holds whatever moves and lets it go on from the same picture.
  let held=null,press=null;
  function hold(){
    if(view.wind||flying||cruise){
      held={wind:view.wind,flying,cruise};
      view.wind=flying=false;cruise=null;
    }else if(held){
      ({flying,cruise}=held);view.wind=held.wind;held=null;
    }else return;
    last=performance.now();
    labels();
    request();
  }
  const pressed=(id,value)=>$(id).setAttribute('aria-pressed',String(value));
  const pad=i=>String(i).padStart(2,'0');
  function labels(){
    const minutes=Math.round(view.hour*60);
    document.querySelector('time').textContent=pad(Math.floor(minutes/60))+':'+pad(minutes%60);
    $('hour').value=view.hour;
    $('travel').value=Math.round(view.flight*1000);
    for(const key of ['shadow','bank','wind'])pressed(key,view[key]);
    pressed('fly',flying);
    for(const key of Object.keys(moments))pressed('at-'+key,moment===key);
    $('fly').textContent=flying?'Pause flight':view.flight===1?'Fly again':study.kind==='landscape'?'Fly 20 s':study.kind==='front'?'Walk closer':'Fly through';
  }
  function request(){
    if(rendering){redraw=true;return}
    if(!frame&&ready&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  async function tick(now){
    frame=0;
    if(!ready||document.hidden)return;
    const interval=flying||cruise||navigation.dragging?1000/60:1000/30;
    if(now-last<interval-1){request();return}
    const elapsed=Math.max(0,now-last)/1000;
    const dt=Math.min(.08,elapsed);
    last=now;
    if(flying){
      view.flight=Math.min(1,view.flight+elapsed/study.duration);
      if(view.flight===1)flying=false;
    }
    if(cruise){
      cruised+=Math.min(.1,elapsed);
      const [from,to]=cruise;
      view.flight=from+(to-from)*(.5-.5*Math.cos(cruised*Math.PI/20));
    }
    labels();
    rendering=true;
    redraw=false;
    let pending;
    try{
      pending=await paint(view.wind||flying||cruise?dt:0);
      if(lab.drained)lab.stats.frameMs=await lab.drained();
    }
    catch(error){ready=false;fail(error)}
    finally{rendering=false}
    if(view.wind||flying||cruise)govern();else samples=0;
    if(redraw||view.wind||flying||cruise||pending)request();
  }
  function saveLocation(){
    const url=new URL(location.href);
    url.searchParams.set('form',study.kind);
    if($('quality').value==='auto')url.searchParams.delete('quality');
    else url.searchParams.set('quality',view.quality);
    if(moment)url.searchParams.set('moment',moment);else url.searchParams.delete('moment');
    if($('angle').value!=='manual')url.searchParams.set('angle',$('angle').value);
    history.replaceState(null,'',url);
  }
  // A preset place and light. Storms run, unless the visitor asked for
  // less motion. In that case the flashes stay off as well.
  function settleOn(name){
    moment=name;
    const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    cruise=calm?null:moments[name].cruise??null;
    cruised=0;
    const {hour,north,flight,rise=view.rise,bank=true,wind=false}=moments[name];
    Object.assign(view,{hour,north,flight,rise,bank,shadow:false,
      wind:wind&&!calm});
    $('angle').value='manual';
    $('detail').textContent=moments[name].detail;
    saveLocation();
  }
  const visit=name=>flown?relight(name):show(moments[name].kind,name);
  async function show(kind,name=null){
    const ticket=++revision;
    navigation.clear();
    flying=ready=false;moment=cruise=held=null;
    $('export').disabled=true;
    busy('Loading '+studies[kind].title);
    if(!await study.select(kind,name?'manual':$('angle').value,name?moments[name].bank??true:undefined)||ticket!==revision)return;
    const i=kinds.indexOf(kind);
    $('index').textContent=pad(i+1)+' / '+pad(kinds.length);
    $('kind').value=kind;
    $('name').textContent=studies[kind].title;
    $('detail').textContent=studies[kind].detail;
    if(name)settleOn(name);
    else{view.wind=false;saveLocation()}
    labels();
    const pending=await paint();
    if(lab.drained)await lab.drained();
    if(ticket!==revision)return;
    busy('');status.textContent='';
    unveil();
    $('export').disabled=saving;
    ready=true;
    if(view.wind||pending)request();
  }
  const jump=step=>show(kinds[(kinds.indexOf($('kind').value)+step+kinds.length)%kinds.length]).catch(fail);
  function reset(){
    flying=false;moment=cruise=held=null;
    navigation.clear();
    study.reset();
    request();
  }
  // A link into the flight builds the flight alone.
  const straight=query.has('fly');
  if(!straight)await show(start,opening);
  lab.stats.readyMs=performance.now()-startTime;
  $('pilot').hidden=false;
  $('pilot').onclick=()=>takeOff();
  $('land').onclick=()=>land();
  $('hold').onclick=()=>halt();
  $('speed').oninput=()=>lab.steer({pace:Number($('speed').value)/100});
  $('speed').onchange=()=>$('speed').blur();
  if(straight)await takeOff({kind:start,moment:opening});
  if(!flown)warm();
  $('prev').onclick=()=>jump(-1);
  $('next').onclick=()=>jump(1);
  $('kind').onchange=event=>show(event.target.value).catch(fail);
  $('quality').onchange=()=>{
    const value=$('quality').value;
    view.quality=value==='auto'?quality:value;
    samples=0;saveLocation();request();
  };
  for(const key of Object.keys(moments))$('at-'+key).onclick=()=>visit(key)?.catch(fail);
  $('home').onclick=reset;
  $('bank').onclick=()=>{view.bank=!view.bank;request()};
  $('wind').onclick=()=>{
    view.wind=!view.wind;
    request();
  };
  $('shadow').onclick=()=>{
    flying=false;cruise=null;
    view.flight=0;
    view.shadow=!view.shadow;
    sky.invalidateHistory();
    request();
  };
  $('angle').onchange=()=>{
    study.lighting($('angle').value);
    saveLocation();request();
  };
  $('hour').oninput=()=>{moment=null;$('angle').value='manual';view.hour=Number($('hour').value);request()};
  $('fly').onclick=()=>{
    view.shadow=false;moment=cruise=null;
    if(view.flight===1)view.flight=0;
    flying=!flying;
    last=performance.now();
    request();
  };
  $('travel').oninput=()=>{
    flying=view.shadow=false;moment=cruise=null;
    view.flight=Number($('travel').value)/1000;
    request();
  };
  // A click without a drag starts the flight from its beginning.
  canvas.addEventListener('pointerdown',e=>{press=e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null});
  canvas.addEventListener('pointercancel',()=>{press=null});
  canvas.addEventListener('pointerup',e=>{
    if(ready&&press&&Math.hypot(e.clientX-press[0],e.clientY-press[1])<7){
      view.shadow=false;moment=cruise=held=null;
      view.flight=0;flying=true;
      last=performance.now();
      request();
    }
    press=null;
  });
  // A clicked button keeps no focus, so that space still means pause.
  document.addEventListener('click',e=>{if(e.detail)e.target.closest?.('button')?.blur()});
  window.addEventListener('keydown',e=>{
    if(flown||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,select'))return;
    if(navigation.key(e))return;
    if(e.key===' '&&!e.target.matches('button:focus-visible,a:focus-visible')){
      e.preventDefault();
      if(!e.repeat)hold();
    }
    if(e.key==='ArrowRight')jump(1);
    if(e.key==='ArrowLeft')jump(-1);
    if(/^[1-7]$/.test(e.key))show(kinds[Number(e.key)-1]).catch(fail);
    if(e.key==='Home')reset();
    if(e.key.toLowerCase()==='h')document.body.classList.toggle('clean');
    if(e.key==='Escape')document.body.classList.remove('clean');
  });
  $('export').onclick=async()=>{
    if(!ready||saving)return;
    const button=$('export'),width=Number($('size').value);
    const name=study.kind+'-'+width+'.hdr';
    button.disabled=saving=true;
    button.textContent='Saving…';
    try{
      const data=await sky.exportHDR({width});
      const link=document.createElement('a');
      link.download=name;
      link.href=URL.createObjectURL(new Blob([data],{type:'image/vnd.radiance'}));
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    }catch(error){fail(error)}
    finally{
      saving=false;
      button.textContent='Save HDR ↓';
      button.disabled=!ready;
    }
  };
  window.addEventListener('resize',()=>{if(flown)lab.resize(size());request()});
  document.addEventListener('visibilitychange',()=>{
    if(flown&&document.hidden&&!halted)halt(true);
    last=performance.now();request()});
  window.addEventListener('pagehide',event=>{
    if(event.persisted)return;
    ready=false;
    cancelAnimationFrame(frame);
    revision++;
    lab.dispose();
  });
  return {...lab,show,paint,takeOff,land,get flown(){return flown}};
}

function fail(error){
  console.error(error);
  busy('');
  poster.hidden=true;
  status.textContent=error.message;
}
export const ready=boot().catch(error=>{fail(error);throw error});
