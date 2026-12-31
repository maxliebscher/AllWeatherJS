// Run on a machine with Chromium, WebGL2 and native WebGPU. Keep the
// downloads and screenshots with the report, including on partial failure.
import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {setTimeout as rest} from 'node:timers/promises';
import {promisify} from 'node:util';
import {join} from 'node:path';
import {freemem} from 'node:os';
import {createServer} from 'vite';
import {launchChromium} from './chromium.mjs';
import {cloudFormKinds} from 'allweatherjs';
import {checkHDR} from '../test/check-hdr.mjs';

// The shared NVIDIA machine needs a small queue even during benchmarks.
// Keep its samples separate from full-resolution, unpaced measurements.
const guarded=process.argv.includes('--guarded');
const directory='test-results/cloud-forms'+(guarded?'/guarded':'');
const query=promisify(execFile);
const limits={checks:0,waits:0,maxStartLoad:0,minFreeMiB:Infinity};
let lastCheck=-Infinity;
async function pace(force=false){
  if(!guarded)return;
  await rest(50);
  if(!force&&performance.now()-lastCheck<900)return;
  for(;;){
    // GPU memory can be plentiful while the host is paging. Leave
    // headroom for Chromium, the readback and two decoded HDR files.
    if(freemem()<2*1024**3){
      if(limits.waits++%4===0)console.warn('Waiting for 2 GiB of free system memory');
      await rest(15000);
      continue;
    }
    const start=performance.now();
    let stdout;
    try{
      ({stdout}=await query('nvidia-smi',['--id=0','--query-gpu=utilization.gpu,memory.free',
        '--format=csv,noheader,nounits'],{windowsHide:true,timeout:12000}));
    }catch(error){
      if(!error.killed)throw error;
    }
    if(!stdout||performance.now()-start>2500){
      limits.waits++;
      console.warn('Waiting for a fresh NVIDIA reading');
      await rest(15000);
      continue;
    }
    const match=/^(\d+),\s*(\d+)$/.exec(stdout.trim());
    if(!match)throw new Error('Cannot read NVIDIA utilization and free memory');
    const load=Number(match[1]),free=Number(match[2]);
    limits.checks++;
    if(load<40&&free>=6144){
      limits.maxStartLoad=Math.max(limits.maxStartLoad,load);
      limits.minFreeMiB=Math.min(limits.minFreeMiB,free);
      lastCheck=performance.now();
      return;
    }
    if(limits.waits++%12===0)console.log('Waiting for GPU',load+'%',free,'MiB free');
    await rest(5000);
  }
}
async function save(path,data){
  const temp=path+'.partial';
  await writeFile(temp,data,{flush:true});
  await rename(temp,path);
}
async function screenshot(page,path){
  await save(path,await page.screenshot({type:'png'}));
}
await mkdir(directory,{recursive:true});
const server=await createServer({server:{host:'127.0.0.1',port:0,open:false}});
const report={},reference=new Map();
let browser;

// Runs in the page. Time the sky update alone, including its resolve and
// CPU work. Paired batches avoid comparing a cold shader to a warmed one.
async function lightTimings(){
  const {createWeather,createWeatherSky,prepareSky,prepareAtmosphere,prepareCloudForm}=await import('/src/index.js');
  const {renderer,study}=window.lab;
  const [fields,atmosphere,volume]=await Promise.all([prepareSky(),prepareAtmosphere(),prepareCloudForm('congestus')]);
  const {size:[x,y,z],altitude}=(await import('/examples/cloud-scene.js')).studies.congestus;
  const cloudForms=[{volume,position:{x:0,y:altitude,z:0},size:{x,y,z},drift:0}];
  const rigs=[],times={};
  const camera=study.camera,scene=study.sky.sky.parent.clone(false);
  const modes=['analytic','neural'];
  const pace=window.paceCloudGPU;
  const batch=pace?3:24;
  // Where exposed, measure the trace itself as well. Keep the resolve,
  // driver waits and JS timings separate from the per-pass GPU samples.
  const gl=renderer.isWebGLRenderer?renderer.getContext():null;
  const timer=gl?.getExtension('EXT_disjoint_timer_query_webgl2');
  const gpu=renderer.backend?.device.features.has('timestamp-query')&&renderer.inspector;
  const track=renderer.backend?.trackTimestamp,begin=gpu?.beginRender,draw=renderer.render;
  const pending=[];
  function collect(){
    if(gpu){
      renderer.backend.trackTimestamp=true;
      gpu.beginRender=function(uid,scene,...args){
        if(scene.children[0]?.material?.name?.startsWith('AllWeatherJS trace'))pending.push(uid);
        return begin.call(this,uid,scene,...args);
      };
    }else if(timer){
      renderer.render=function(scene,camera){
        if(!scene.children[0]?.material?.fragmentShader?.includes('vec4 trace('))return draw.call(this,scene,camera);
        const q=gl.createQuery();
        pending.push(q);
        gl.beginQuery(timer.TIME_ELAPSED_EXT,q);
        try{return draw.call(this,scene,camera)}
        finally{gl.endQuery(timer.TIME_ELAPSED_EXT)}
      };
    }
  }
  async function resolve(){
    if(!pending.length)return [];
    const queries=pending.splice(0);
    if(gpu){
      await renderer.resolveTimestampsAsync();
      return queries.map(uid=>renderer.backend.getTimestamp(uid));
    }
    try{
      const end=performance.now()+5000;
      while(!gl.getQueryParameter(queries.at(-1),gl.QUERY_RESULT_AVAILABLE)){
        if(performance.now()>end||gl.isContextLost())return [];
        await new Promise(done=>setTimeout(done,4));
      }
      if(gl.getParameter(timer.GPU_DISJOINT_EXT))return [];
      return queries.map(q=>gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);
    }finally{for(const q of queries)gl.deleteQuery(q)}
  }
  function trimmed(values){
    const n=Math.floor(.15*values.length);
    const middle=values.sort((a,b)=>a-b).slice(n,values.length-n);
    return middle.reduce((a,b)=>a+b)/middle.length;
  }
  try{
    collect();
    for(const cloudFormLighting of modes){
      const rig=await createWeatherSky({renderer,scene,camera,fields,atmosphere,cloudForms,cloudFormLighting,quality:study.view.quality});
      const weather=createWeather({preset:{clouds:0,speed:0,fog:.009},hour:17.3,latitude:38,
        north:-36,day:200,seed:3254,timeScale:0,flashes:false});
      rigs.push({rig,weather});
    }
    for(const [label,flight] of [['outside',0],['head',.69]]){
      study.view.flight=flight;
      if(pace)await pace();
      study.draw();
      await resolve();
      const samples=[[],[]],trace=[[],[]];
      for(let round=0;round<=6;round++)for(let turn=0;turn<2;turn++){
        const index=(round+turn)%2,{rig,weather}=rigs[index];
        const elapsed=await window.measureCloudFrames(batch,()=>rig.update(weather.update(1/30,camera.position)));
        if(round)samples[index].push(elapsed);
        const readings=await resolve();
        if(round)trace[index].push(...readings.filter(t=>Number.isFinite(t)&&t>0));
      }
      const [analytic,neural]=samples.map(values=>{
        values.sort((a,b)=>a-b);
        return (values[2]+values[3])*.5;
      });
      for(const {rig} of rigs)if(!rig.stats().history.reused)throw new Error('Unrepresentative lighting run');
      times[label]={analytic,neural,extraPercent:100*(neural/analytic-1),samples,
        traced:rigs[0].rig.stats().history.traced};
      if(trace.every(values=>values.length>=batch)){
        const [a,b]=trace.map(trimmed);
        times[label].traceMs={analytic:a,neural:b,extraPercent:100*(b/a-1),counts:trace.map(v=>v.length)};
      }
    }
    return times;
  }finally{
    if(gpu){gpu.beginRender=begin;renderer.backend.trackTimestamp=track}
    if(timer){renderer.render=draw;for(const q of pending)gl.deleteQuery(q)}
    for(const {rig} of rigs)rig.dispose();
    study.view.flight=0;
  }
}

// Follow the same path and spacing as the 60 Hz film. Drain the GPU
// before and after each short batch. Keep cuts separate from reprojections.
async function flightTimings(){
  const {study}=window.lab;
  const pace=window.paceCloudGPU;
  const frames=pace?5:24;
  const result={};
  for(const [name,start] of [['valley',30],['tower',450],['gap',680],['storm',1100]]){
    const costs=[];
    let cuts=0,reused=0;
    for(let i=0;i<3;i++){
      const frame=j=>{
        study.view.flight=j/1199;
        study.draw(1/60);
      };
      await window.measureCloudFrames(1,()=>frame(start-1));
      const before=study.sky.stats().history;
      const first=before.first,motion=before.reused;
      costs.push(await window.measureCloudFrames(frames,j=>frame(start+j)));
      const after=study.sky.stats().history;
      cuts+=after.first-first;
      reused+=after.reused-motion;
    }
    result[name]={medianMs:costs.sort((a,b)=>a-b)[1],costs,cuts,reused};
  }
  return result;
}

// Long Task observers only report tasks over 50 ms. Use Chrome's main
// thread task trace to check the much tighter preparation budget. Include
// wall and CPU durations so a descheduled thread is visible in the report.
async function opening(page,url,file,result){
  await pace(true);
  const session=await page.context().newCDPSession(page);
  const events=[];
  session.on('Tracing.dataCollected',({value})=>{
    for(const entry of value)if(entry.name.endsWith('RunTask')||entry.name.startsWith('forms:'))events.push(entry);
  });
  const ended=new Promise(resolve=>session.once('Tracing.tracingComplete',resolve));
  await session.send('Tracing.start',{categories:'-*,toplevel,blink.user_timing,disabled-by-default-devtools.timeline',
    transferMode:'ReportEvents'});
  try{
    await page.addInitScript(()=>performance.mark('forms:start'));
    await page.goto(url);
    result.startup=await page.evaluate(async()=>{
      const lab=window.lab=await (await import('/examples/cloud-forms.js')).ready;
      performance.mark('forms:ready');
      return {...lab.stats,offscreen:!!lab.offscreen,kind:lab.study.kind,bank:lab.study.view.bank};
    });
  }finally{
    await session.send('Tracing.end');
    await ended;
    await session.detach();
  }
  const last=events.find(e=>e.name==='forms:ready');
  const first=events.find(e=>e.name==='forms:start'&&e.pid===last?.pid&&e.tid===last?.tid);
  const tasks=first?events.filter(e=>e.ph==='X'&&e.name.endsWith('RunTask')&&e.pid===first.pid&&e.tid===first.tid&&
    e.ts+e.dur>=first.ts&&e.ts<=last.ts):[];
  const times=key=>tasks.map(e=>e[key]/1000).filter(Number.isFinite);
  const summary=values=>values.length?{
    count:values.length,maxMs:values.reduce((a,b)=>Math.max(a,b)),over8:values.filter(t=>t>8).length
  }:null;
  result.startup.wall=summary(times('dur'));
  result.startup.cpu=summary(times('tdur'));
  console.log('Opening and page tasks in ms',result.startup);
  assert.equal(result.startup.kind,'landscape');
  assert.equal(result.startup.bank,true);
  assert.ok(result.startup.batches>0);
  if(!result.startup.offscreen)result.errors.push('OffscreenCanvas unavailable, used main thread fallback');
  if(!result.startup.wall)console.warn('No page task samples in the Chromium trace.');
  if(result.startup.over8||result.startup.wall?.over8)console.warn('Inspect startup batch and task timings over 8 ms.');
  async function settle(flight){
    await pace();
    await page.evaluate(async flight=>{
      window.lab.study.view.flight=flight;
      await window.lab.paint();
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    },flight);
  }
  for(const viewport of [{width:1920,height:1080},{width:390,height:844}]){
    await pace();
    await page.setViewportSize(viewport);
    await settle(0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Controls overflow');
    await screenshot(page,file(viewport.width===390?'portrait.png':'opening.png'));
  }
  await pace();
  await page.setViewportSize({width:1920,height:1080});
  await page.keyboard.press('h');
  for(const seconds of [0,4,8,10,12,13,16,20]){
    await settle(seconds/20);
    await screenshot(page,file('flight-'+String(seconds).padStart(2,'0')+'.png'));
  }
}

async function capture(backend,result){
  await pace(true);
  const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:guarded ? .5 : 1});
  const file=name=>join(directory,backend+'-'+name);
  page.on('pageerror',error=>result.errors.push(error.message));
  page.on('console',message=>{
    if(message.type()==='error'||message.text().includes('GPUValidationError'))result.errors.push(message.text());
  });
  async function show(kind){
    await pace();
    await page.evaluate(kind=>window.lab.show(kind),kind);
  }
  async function shot(name,view={}){
    // Read a common thumbnail in the same frame as the draw. No
    // preserveDrawingBuffer or framebuffer reads during the timing run.
    const rgb=await page.evaluate(async options=>{
      const {study,renderer}=window.lab;
      Object.assign(study.view,options);
      do{
        if(window.paceCloudGPU)await window.paceCloudGPU();
        study.draw();
      }while(study.sky.stats().formLighting.pending);
      const canvas=document.createElement('canvas');
      canvas.width=96;canvas.height=54;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(renderer.domElement,0,0,96,54);
      return Array.from(ctx.getImageData(0,0,96,54).data.filter((_,i)=>i%4!==3));
    },view);
    await screenshot(page,file(name+'.png'));
    const mean=rgb.reduce((a,b)=>a+b)/rgb.length;
    const frame=result.frames[name]={mean};
    if(backend==='webgl')reference.set(name,rgb);
    else if(reference.has(name)){
      const gl=reference.get(name);
      frame.meanAbsoluteDifference=rgb.reduce((a,b,i)=>a+Math.abs(gl[i]-b),0)/rgb.length;
    }
    assert.ok(mean>1&&mean<254,'Empty or clipped '+name);
    return rgb;
  }
  try{
    result.quality=guarded?'low':'high';
    if(guarded)await page.exposeFunction('paceCloudGPU',()=>pace());
    const url=server.resolvedUrls.local[0]+'examples/cloud-forms.html?quality='+result.quality+'&renderer='+backend;
    await opening(page,url,file,result);
    // The following tests need direct access to the renderer, frame
    // buffer, timestamp queries and host placement API.
    await pace(true);
    await page.goto(url+'&model=neural&thread=main&form=congestus');
    result.device=await page.evaluate(async()=>{
      window.lab=await (await import('/examples/cloud-forms.js')).ready;
      const {renderer}=window.lab;
      // Pace one frame at a time on a shared device. Include the drain,
      // exclude the intentional pause. Dedicated runs drain each batch.
      const drain=()=>renderer.isWebGLRenderer?renderer.getContext().finish():
        renderer.backend.device.queue.onSubmittedWorkDone();
      window.measureCloudFrames=async(count,draw)=>{
        const pace=window.paceCloudGPU;
        const batch=pace?1:count;
        let elapsed=0;
        await drain();
        for(let i=0;i<count;i+=batch){
          if(pace)await pace();
          const t=performance.now();
          for(let j=0;j<batch;j++)draw(i+j);
          await drain();
          elapsed+=performance.now()-t;
        }
        return elapsed/count;
      };
      // The export waits for every strip. Add the same cooldown to
      // its readback before the next strip can reach the driver.
      if(window.paceCloudGPU){
        const read=renderer.readRenderTargetPixelsAsync.bind(renderer);
        renderer.readRenderTargetPixelsAsync=async(...args)=>{
          const pixels=await read(...args);
          await window.paceCloudGPU();
          return pixels;
        };
      }
      if(renderer.isWebGLRenderer){
        const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
        return gl.getParameter(info?.UNMASKED_RENDERER_WEBGL??gl.RENDERER);
      }
      const info=renderer.backend.device.adapterInfo??{};
      return [info.vendor,info.architecture,info.device,info.description].filter(Boolean).join(' ');
    });
    console.log(backend,result.device);
    await page.keyboard.press('h');
    for(const kind of cloudFormKinds){
      await show(kind);
      for(const light of ['afternoon','noon','side','back']){
        await page.evaluate(angle=>window.lab.study.lighting(angle),light);
        await shot(kind+'-'+light);
      }
    }
    await show('landscape');
    await page.evaluate(()=>window.lab.study.lighting('afternoon'));
    await shot('landscape');
    result.flightMs=await page.evaluate(flightTimings);
    console.log(backend,guarded?'960 × 540 paced flight in ms':'1920 × 1080 flight in ms',result.flightMs);
    await show('congestus');
    await shot('layers',{bank:true});
    await shot('enter',{flight:.58,bank:false});
    await shot('inside',{flight:.7});
    await shot('exit',{flight:.82});
    await shot('return',{flight:1});
    await page.evaluate(async()=>{
      const {prepareCloudForm}=await import('/src/index.js');
      const volumes=await Promise.all(['congestus','lenticular'].map(kind=>prepareCloudForm(kind)));
      window.pair=[
        {volume:volumes[0],position:{x:-480,y:2710,z:30},size:{x:4600,y:4150,z:3800},bearing:12},
        {volume:volumes[1],position:{x:680,y:3440,z:-515},size:{x:5600,y:1860,z:3900},bearing:-23}
      ];
      window.lab.study.sky.setCloudForms(window.pair);
    });
    const pair=await shot('overlap',{flight:0});
    await page.evaluate(()=>window.lab.study.sky.setCloudForms(window.pair.reverse()));
    const reverse=await shot('reordered');
    result.orderDelta=pair.reduce((a,b,i)=>a+Math.abs(b-reverse[i]),0)/pair.length;
    assert.ok(result.orderDelta<.25,'Volume order changes the image');
    await show('congestus');
    // Put another head 5.2 km up the solar ray. It appears at the far
    // left, outside the measurement window on the original tower.
    await page.evaluate(()=>{
      const {study}=window.lab;
      const {volume,size}=window.pair.find(item=>item.volume.kind==='congestus');
      study.lighting('side');
      study.sky.setCloudForms([{volume,size,position:{x:0,y:2710,z:0}}]);
    });
    const lit=await shot('single');
    await page.evaluate(()=>{
      const {study}=window.lab,sun=study.state.sun;
      const {volume,size}=window.pair.find(item=>item.volume.kind==='congestus');
      study.sky.setCloudForms([
        {volume,size,position:{x:0,y:2710,z:0}},
        {volume,size,position:{x:5200*sun.x,y:2710+5200*sun.y,z:5200*sun.z}}
      ]);
    });
    const shaded=await shot('mutual-shadow');
    let change=0;
    for(let y=10;y<36;y++)for(let x=34;x<60;x++)for(let k=0;k<3;k++){
      const p=3*(y*96+x)+k;
      change+=lit[p]-shaded[p];
    }
    result.mutualShadowDelta=change/(26*26*3);
    assert.ok(result.mutualShadowDelta>1,'No measurable shadow between forms');
    await show('congestus');
    const shadow=await shot('shadow',{flight:0,shadow:true,hour:14,bank:false});
    await page.evaluate(()=>window.lab.study.sky.setCloudForms([]));
    const clear=await shot('ground-only');
    result.shadowDelta=clear.reduce((a,b,i)=>a+Math.max(0,b-shadow[i]),0)/clear.length;
    assert.ok(result.shadowDelta>.05,'No measurable shadow on the ground');
    await show('congestus');
    await shot('midday',{hour:13});
    await page.keyboard.press('h');
    const sun=await page.evaluate(()=>window.lab.study.state.sun);
    for(const width of [2048,4096]){
      await pace(true);
      await page.selectOption('#size',String(width));
      const started=performance.now();
      const [download]=await Promise.all([
        page.waitForEvent('download',{timeout:guarded?900000:180000}),page.click('#export')
      ]);
      const path=file(width+'.hdr');
      await download.saveAs(path+'.partial');
      const ms=performance.now()-started;
      const previous=backend==='webgpu'&&report.webgl?.hdr.some(frame=>frame.width===width)?
        await readFile(join(directory,'webgl-'+width+'.hdr')):null;
      const hdr=checkHDR(await readFile(path+'.partial'),width,sun,previous);
      await rename(path+'.partial',path);
      result.hdr.push({...hdr,ms});
      console.log(backend,hdr);
      if(hdr.relativeRMS>.03)result.errors.push('Linear HDR mismatch at '+width);
    }
    result.lightMs=await page.evaluate(lightTimings);
    console.log(backend,'sky update in ms',result.lightMs);
    result.motion=await page.evaluate(async()=>{
      const {study}=window.lab;
      const ms={};
      study.view.bank=study.view.wind=true;
      const frames=window.paceCloudGPU?12:48;
      const draw=()=>study.draw(1/30);
      for(const sample of ['withForm','layersOnly']){
        if(sample==='layersOnly')study.sky.setCloudForms([]);
        await window.measureCloudFrames(frames/4,draw);
        ms[sample]=await window.measureCloudFrames(frames,draw);
      }
      const {history,cloudTarget}=study.sky.stats();
      return {ms,cloudTarget,history};
    });
    console.log(backend,result.motion);
    assert.ok(result.motion.history.reused>0&&result.motion.history.stationary>0);
    for(const [name,frame] of Object.entries(result.frames)){
      if(frame.meanAbsoluteDifference>4)result.errors.push('Renderer mismatch in '+name);
    }
  }finally{await page.close()}
}

try{
  await server.listen();
  if(guarded)report.nvidia=limits;
  await pace(true);
  browser=await launchChromium();
  for(const name of ['webgl','webgpu']){
    const result=report[name]={errors:[],frames:{},hdr:[]};
    try{await capture(name,result)}
    catch(error){result.errors.push(String(error.stack??error))}
    if(result.errors.length){
      console.error(name,result.errors);
      process.exitCode=1;
    }
    await save(join(directory,'report.json'),JSON.stringify(report,null,2)+'\n');
  }
  console.log('Saved',directory);
}finally{
  await browser?.close();
  await server.close();
}
