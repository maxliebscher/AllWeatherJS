const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./plant-gpu-sS1HPz_I.js","./three.core-BkCwB-2w.js","./three.webgpu-JlT9n-Db.js","./three.tsl-DNG-aDn0.js","./assemble-CWdU0xQg.js","./preparation-C1DPk082.js"])))=>i.map(i=>d[i]);
import{Co as e}from"./three.core-BkCwB-2w.js";import{t}from"./preload-helper-HclGiUj8.js";var n=`
varying vec3 site,orientation;
varying vec2 chart;
varying vec4 tissue,ink;
`,r=`
 attribute vec4 centre,axis;
 void transform(inout vec3 p,inout vec3 n){
   vec3 v=axis.xyz;
   // A pinned drop tapers towards the blade. Differentiate the profile
   // so its reflection follows the neck as the contact line stretches.
   float t=dot(p,v);
   float width=1.-bio.z*t*(.24+.16*t);
   float slope=bio.z*(.24+.32*t);
   p=centre.xyz+centre.w*(p*width+v*t*(axis.w-width));
   n=n+v*((t*width+(1.-t*t)*slope)/axis.w-t);
 }
`,i=`
 uniform vec4 breeze;
 void transform(inout vec3 p,inout vec3 n){
   float phase=dot(p,vec3(.69,.45,.87))+breeze.x*1.72;
   float swing=.66*sin(phase)+.34*sin(2.34*phase+p.z);
   vec2 drift=breeze.yz*bio.w;
   p.xz+=swing*drift;
   p.y+=.31*drift.x*sin(phase*1.26);
 }
`;async function a(a){return a.isWebGPURenderer?(await t(async()=>{let{makeMaterialGPU:e}=await import(`./plant-gpu-sS1HPz_I.js`);return{makeMaterialGPU:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).makeMaterialGPU:function(t,a,o,s=!1){return new e({name:t,side:2,uniforms:o,vertexShader:n+`
        attribute vec4 bio,dye;
        ${s?r:i}
        void main(){
          vec3 point=position;
          vec3 norm=normal;
          transform(point,norm);
          site=point;
          orientation=norm;
          chart=uv;
          tissue=bio;
          ink=dye;
          gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        }
      `,fragmentShader:n+`
`+a.replace(/\beyePoint\b/g,`cameraPosition`).replace(`uniform vec3 cameraPosition;`,``).replace(`uniform vec2 pixelUV;`,`varying vec2 dummyUV;`).replace(/\bpixelUV\b/g,`gl_FragCoord.xy`)+`
`})}}export{a as n,n as t};