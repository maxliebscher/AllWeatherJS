// Native WebGPU spot checks of the offline cut, not the live viewer.
// node tools/cloud-flight.mjs [590 620 ...]
import {mkdir,writeFile} from 'node:fs/promises';
import {createServer,normalizePath} from 'vite';
import {launchChromium} from './chromium.mjs';

const frames=process.argv.length>2?process.argv.slice(2).map(Number):[590,620,640,660,680,700,730];
const out='test-results/cloud-flight';
await mkdir(out,{recursive:true});
// Use the project's Three.js resolution without starting the interactive UI.
const entry='/flight-preview.js',moduleId=normalizePath(process.cwd())+entry;
const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:0},plugins:[{
  name:'flight-preview',
  resolveId(id){if(id===entry)return moduleId},
  load(id){if(id===moduleId)return `
    export {WebGPURenderer,ACESFilmicToneMapping} from 'three/webgpu';
    export {createCloudStudy} from '/examples/cloud-scene.js';`}
}]});
let browser;
try{
  await server.listen();
  browser=await launchChromium({args:['--force_high_performance_gpu']});
  const page=await browser.newPage();
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())});
  await page.route('**/flight-preview.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html>'}));
  await page.goto(server.resolvedUrls.local[0]+'flight-preview.html');
  await page.evaluate(async entry=>{
    const {WebGPURenderer,ACESFilmicToneMapping,createCloudStudy}=await import(entry);
    const renderer=new WebGPURenderer({antialias:true,powerPreference:'high-performance'});
    await renderer.init();
    if(!renderer.backend.isWebGPUBackend)throw new Error('Native WebGPU required');
    renderer.toneMapping=ACESFilmicToneMapping;
    renderer.toneMappingExposure=.715;
    // Three overlapping tiles per axis fit the high-quality 768-row pass.
    const w=1280,h=720,pad=9;
    renderer.setSize(w+2*pad,h+2*pad);
    const study=await createCloudStudy(renderer,'high');
    await study.select('landscape');
    const canvas=document.createElement('canvas');
    canvas.width=1920;canvas.height=1080;
    const ctx=canvas.getContext('2d');
    window.captureFlight=async frame=>{
      study.view.flight=frame/1199;
      for(let y=0;y<2160;y+=h)for(let x=0;x<3840;x+=w){
        study.camera.setViewOffset(3840,2160,x-pad,y-pad,w+2*pad,h+2*pad);
        study.sky.invalidateHistory();
        study.draw(0);
        ctx.drawImage(renderer.domElement,pad,pad,w,h,x/2,y/2,w/2,h/2);
        await renderer.backend.device.queue.onSubmittedWorkDone();
      }
      return canvas.toDataURL().split(',')[1];
    };
  },entry);
  for(const frame of frames){
    const png=await page.evaluate(i=>window.captureFlight(i),frame);
    const path=`${out}/${String(frame).padStart(4,'0')}.png`;
    await writeFile(path,Buffer.from(png,'base64'));
    console.log(path);
  }
}finally{
  await browser?.close();
  await server.close();
}
