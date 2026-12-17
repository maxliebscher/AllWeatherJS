const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lens-gpu-CFO7ORY8.js","./three.webgpu-CaMnBwN9.js","./three.core-BOU1Kzv_.js","./assemble-DCUW7ECW.js","./plant-gpu-CYFO-q8Z.js","./squall-gpu-BNKzEeld.js","./gpu-CnNfsqjB.js","./woodland-pKmlQXLR.js","./grain-XNuRjFiz.js","./valley-Cuzc3wrt.js","./valley-gpu-o4ChHClY.js","./webgl-g4PQpluz.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,D as n,I as r,J as i,Lr as a,Mr as o,Mt as s,Nr as c,Nt as l,Pr as u,Pt as d,St as f,T as p,Un as m,V as h,W as g,Xt as _,Zn as v,Zt as y,dn as b,dr as x,et as S,h as C,jt as w,kt as T,l as E,nt as D,or as O,q as k,sr as A,u as j,yt as M}from"./three.core-BOU1Kzv_.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var N=`
varying vec2 uvSky;
uniform vec4 pane,bevel;
uniform sampler2D backdrop;
uniform vec4 screenSize,lamp,climate,press;
uniform vec3 shine;
uniform vec2 wave;
float seedGlass(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.1030,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}
float grainGlass(vec2 p){
  vec2 i=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(seedGlass(i),seedGlass(i+vec2(1.,0.)),f.x),
             mix(seedGlass(i+vec2(0.,1.)),seedGlass(i+1.),f.x),f.y);
}
vec3 glassSample(vec2 p){
  vec2 s=p/screenSize.xy;
  return texture2D(backdrop,vec2(s.x,mix(1.-s.y,s.y,screenSize.w))).rgb;
}
// Fine ice plates grow in from exposed edges. Crystals stay fixed to the
// glass when panning, and their boundaries recede first during a thaw.
vec2 hoarfrost(vec2 p,float depth,vec2 n,float ice){
  vec2 uv=p+bevel.z;
  float field=.55*grainGlass(.046*uv)+.32*grainGlass(.135*uv)+.13*grainGlass(.71*uv);
  vec2 lattice=(uv+field*2.)*.145;
  vec2 st=vec2(lattice.x+lattice.y*.57735,lattice.y*1.1547);
  float planes=abs(fract(st.x)-.5)+abs(fract(st.y)-.5)+abs(fract(st.x-st.y)-.5);
  float grain=seedGlass(floor(uv*1.36));
  float veins=1.-smoothstep(.0,.13,abs(planes-.5));
  float bank=(.6-.26*n.y+.24*abs(n.x))*(1.9+13.*field+2.*grain);
  float line=ice*bank-2.-depth;
  float frost=smoothstep(-1.65,.86,line);
  float bright=frost*(.09+.45*field+.19*grain+.51*veins);
  return vec2(frost,bright);
}
// Sparse beads collect at the lip and slide under gravity and light wind.
// A moving cell carries both the refracting normal and the highlight.
vec3 onGlass(vec2 p,float wet){
  float col=floor(p.x/13.);
  float slide=seedGlass(vec2(col,13.7));
  float time=climate.z;
  vec2 grid=vec2(p.x,p.y-time*(.6+slide*slide*7.6))/vec2(13.,15.);
  vec2 id=floor(grid);
  float size=seedGlass(id+8.13);
  vec2 jitter=vec2(seedGlass(id),seedGlass(id+6.6))-.5;
  vec2 v=(fract(grid)-.5-jitter*.52)*vec2(13.,15.);
  v.x-=climate.w*v.y*.035;
  v.y*=.77+.22*slide;
  float r=(.76+1.86*size*size)*smoothstep(.0,.44,wet-.68*(1.-size));
  float dist=length(v);
  float amount=1.-smoothstep(r-.26,r+.45,dist);
  return vec3(v/max(.25,r),1.)*(amount*smoothstep(.15,.55,r));
}
// The play wheel and the two rows share one continuous polished outline.
float glassBody(vec2 p){
  float r=pane.w-.8;
  vec2 c=p+vec2(pane.z-r,0.);
  float wheel=length(c)-r;
  float corner=r*.39;
  vec2 q=abs(p-vec2(r*.5,0.))-vec2(pane.z-.5*r,r*.835)+corner;
  float rack=min(max(q.x,q.y),0.)+length(max(q,vec2(0.)))-corner;
  float h=max(.0,1.-abs(rack-wheel)/(r*.6));
  return min(rack,wheel)-h*h*r*.15;
}
void main(){
  vec2 P=vec2(uvSky.x,1.-uvSky.y)*screenSize.xy;
  vec2 p=P-pane.xy;
  vec2 q=abs(p)-pane.zw+bevel.x;
  vec2 n=sign(p)*normalize(max(q,vec2(0.))+vec2(.0001));
  if(max(q.x,q.y)<0.){
    if(q.x>q.y)n=vec2(sign(p.x),0.);
    else n=vec2(0.,sign(p.y));
  }
  float d=min(max(q.x,q.y),0.)+length(max(q,vec2(0.)))-bevel.x;
  if(bevel.w==1.){
    d=glassBody(p);
    vec2 h=vec2(.21,0.);
    n=normalize(vec2(glassBody(p+h)-glassBody(p-h),glassBody(p+h.yx)-glassBody(p-h.yx))+vec2(.001));
  }
  float shell=step(.5,bevel.w);
  float edge=clamp(.5-d*screenSize.z,0.,1.);
  float depth=max(-d,0.);
  float x=clamp(depth/(4.8+shell*4.2),0.,1.);
  float s=1.-x;
  float face=x*x*(3.-2.*x);
  float tilt=.93*s*s*(1.6-.6*s);
  vec2 dl=P-press.xy;
  float rr=length(dl)+.001;
  vec2 dir=dl/rr;
  float dent=press.z*exp(-rr*rr/648.);
  float u=(rr-wave.x)/10.;
  float crest=exp(-u*u);
  float dip=exp(-(u+1.1)*(u+1.1)/2.56);
  vec2 contact=-dir*(dent*rr*.018+(-2.*u*crest+.43*(u+1.1)*dip)*wave.y*.39);
  vec2 ice=vec2(0.);
  vec3 bead=vec3(0.);
  if(climate.x>.005&&depth<16.)ice=hoarfrost(p,depth,n,climate.x);
  if(climate.y>.005&&depth<14.)bead=onGlass(p+bevel.z,climate.y)*(1.-smoothstep(6.,14.,depth));
  vec2 slope=n*tilt+contact+bead.xy*.89;
  slope*=min(1.,.959/max(length(slope),.0001));
  vec3 N=vec3(slope,sqrt(1.-dot(slope,slope)));
  vec3 ray=refract(vec3(0.,0.,-1.),N,.685);
  vec2 off=(17.+bevel.w*7.-5.*dent)*ray.xy/max(-ray.z,.15);
  vec2 split=off*.047+dir*crest*wave.y;
  vec2 Q=P+off;
  vec3 tr=vec3(glassSample(Q+split).r,glassSample(Q).g,glassSample(Q-split).b);
  vec2 blur=vec2(3.2,1.8);
  vec2 blur2=vec2(-1.8,3.2);
  vec3 soft=(glassSample(Q-blur)+glassSample(Q+blur)+glassSample(Q-blur2)+glassSample(Q+blur2))*.25;
  float m=face*(1.-bead.z*.6);
  tr=mix(tr,soft,.81*m);
  float grazing=pow(1.-N.z,2.2);
  vec3 outside=glassSample(P+n*(min(bevel.x,30.)+16.)*(.7+.9*grazing));
  vec2 incident=lamp.xy-P/screenSize.xy;
  vec2 L=normalize(vec2(-.33,-.77)+incident*.83);
  float k=dot(n,L);
  float line=exp(-depth/1.05);
  float stripe=incident.x+.064*incident.y;
  float sun=lamp.z*(.33+.94*exp(-stripe*stripe*69.));
  float flash=lamp.w;
  vec3 radiance=mix(vec3(.74,.87,1.),shine,.27+.71*lamp.z);
  vec3 tint=mix(vec3(.012,.029,.054),vec3(.129,.057,.006),bevel.y);
  if(shell>.5)tint=vec3(.013,.029,.055)*(.9+.12*n.y);
  if(bevel.w==3.)tint=vec3(.011,.096,.23);
  vec3 colour=(tr/(1.+2.6*tr))*mix(.89,.24,m)+tint*(.98-.38*p.y/pane.w)*face;
  colour+=vec3(.029,.046,.078)*face*(1.-smoothstep(-.4,.15,p.y/pane.w))*(1.-bevel.y);
  colour+=min(vec3(2.),outside)*(.056*s+.79*grazing+.12*bead.z);
  colour+=radiance*line*(.117+.54*max(k,0.)+.19*max(-k,0.))*(.58+sun+flash*1.4);
  colour+=radiance*(s*s*s*.125*(.5+.5*k)+sun*(.02+.14*s));
  colour*=1.-.24*s*s*max(-k,0.);
  vec3 lightDir=normalize(vec3(L,.88));
  vec3 halfRay=normalize(lightDir+vec3(0.,0.,1.));
  float star=pow(max(0.,dot(N,halfRay)),56.);
  colour+=radiance*(.4+sun+flash)*star*(.32+.54*bead.z);
  colour+=vec3(.53,.69,1.)*flash*(.12+line);
  colour+=radiance*(crest*wave.y*(.046+.22*s)+bead.z*.034);
  colour=mix(colour,vec3(.52,.77,1.)*(.058+ice.y*(.57+.26*sun)),ice.x*(.47+.43*shell));
  gl_FragColor=vec4(colour*(1.-dent*.16),edge);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,P=`modulepreload`,F=function(e,t){return new URL(e,t).href},I={},L=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=F(t,n),t=s(t),t in I)return;I[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:P,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function R(e,t,n){let r=e.isWebGPURenderer,i=r?(await L(async()=>{let{gpuMaterial:e}=await import(`./lens-gpu-CFO7ORY8.js`);return{gpuMaterial:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).gpuMaterial:null,a=[...t],s=new j,d=new h(new Float32Array(a.length*12),3),f=new h(new Float32Array(a.length*8),2),p=new h(new Float32Array(a.length*16),4),m=new h(new Float32Array(a.length*16),4);s.setAttribute(`position`,d),s.setAttribute(`uv`,f),s.setAttribute(`glassBox`,p),s.setAttribute(`glassEdge`,m),s.setIndex(a.flatMap((e,t)=>[0,2,1,2,3,1].map(e=>4*t+e)));let g=new u,_=new u,v=new c,y=new u,b=new c,x=new u,S=new o,C=Object.fromEntries(Object.entries({screenSize:g,lamp:_,shine:v,climate:y,press:x,wave:S}).map(([e,t])=>[e,{value:t}])),w=matchMedia(`(prefers-reduced-motion: reduce)`),T,E,D=!0,O,k=0,M=10,P=0,F,I,R;function z(){D=!0,n()}function B(){let t=innerWidth||1,n=innerHeight||1,i=e.getPixelRatio();g.set(t,n,i,+!!r);let o=0;for(let[e,r]of a.entries()){let{x:i,y:a,width:s,height:c}=r.getBoundingClientRect();if(s<1||c<1)continue;let l=Math.min(parseFloat(getComputedStyle(r).borderTopLeftRadius),s*.5,c*.5),u=r.classList.contains(`deck`),h=u&&matchMedia(`(min-width: 653px), (min-width: 556px) and (max-height: 480px)`).matches,g=r.classList.contains(`moment`)&&r.getAttribute(`aria-pressed`)===`true`;for(let _=0;_<4;_++){let v=o*4+_,y=(i-.8+_%2*(s+1.6))/t,b=1-(a-.8+(_>>1)*(c+1.6))/n;d.setXYZ(v,y*2-1,b*2-1,0),f.setXY(v,y,b),p.setXYZW(v,i+s*.5,a+c*.5,s*.5,c*.5),m.setXYZW(v,l,+!!g,e*31.7,h?1:u?2:r.id===`play`?3:0)}o++}s.setDrawRange(0,o*6);for(let e of Object.values(s.attributes))e.needsUpdate=!0;D=!1}function V(){E&&=(E.removeFromParent(),E.material.dispose(),void 0)}function H(e){if(T===e){z();return}let t={...C,backdrop:{value:e.image}},n=i?i({...t,pane:{attribute:`glassBox`},bevel:{attribute:`glassEdge`}},N,`glass`):new A({uniforms:t,vertexShader:`
        attribute vec4 glassBox,glassEdge;
        varying vec4 pane,bevel;
        varying vec2 uvSky;
        void main(){
          pane=glassBox;bevel=glassEdge;uvSky=uv;
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:N.replace(`uniform vec4 pane,bevel;`,`varying vec4 pane,bevel;`)});V(),n.name=`Weather glass`,n.transparent=!0,n.forceSinglePass=!0,n.depthTest=n.depthWrite=!1,E=new l(s,n),E.frustumCulled=!1,E.renderOrder=10,T=e,T.scene.add(E),document.body.classList.add(`refracted`),z()}function U(){O=void 0,k=P=0,M=10,F=void 0}function W(e,t,n,r){D&&B(),t.updateMatrixWorld(),b.copy(e.night>.7?e.moon:e.sun).transformDirection(t.matrixWorldInverse);let i=t.projectionMatrix.elements,a=.5*b.x*i[0]/Math.max(.4,-b.z),o=-.5*b.y*i[5]/Math.max(.4,-b.z),s=e.sunlight*.88+.14*e.moonlight;_.set(.5+Math.max(-1,Math.min(1,a)),.5+Math.max(-1,Math.min(1,o)),s,e.charge),v.set(1-.51*e.night,1-.28*e.sunset-.33*e.night,1-.62*e.sunset);let c=w.matches||O===void 0||!r&&(e.rain!==I||e.snow!==R);I=e.rain,R=e.snow;let l=Math.min(1,.54*e.snow+.77*e.snowCover*Math.min(1,e.snow*6)),u=O;O=c?l:O+(l-O)*-Math.expm1(-n*(l>O?1.32:1.04+e.sunlight*.36));let d=Math.max(0,(u??O)-O),f=e.rain*(1-.85*O);k=c?f:Math.min(1,k+(f-k)*-Math.expm1(-n*(f>k?2.45:.52+.62*e.sunlight))+d*1.9),P+=w.matches?0:n,y.set(O,k,P%240,e.windX),M+=n,(c||!r)&&(M=10,F=void 0),x.z=F===void 0?0:1,S.set(340*M,Math.max(0,1-M*1.86))}function ee(e){!w.matches&&e.target.closest?.(`.pane`)&&e.button===0&&(x.set(e.clientX,e.clientY,1,0),F=e.pointerId,M=10)}function G(e){F!==void 0&&e.pointerId===F&&(M=e.type===`pointerup`?0:10,F=void 0)}let te=new ResizeObserver(z),ne=new MutationObserver(z);for(let e of a)te.observe(e),e.classList.contains(`moment`)&&ne.observe(e,{attributes:!0,attributeFilter:[`aria-pressed`]});addEventListener(`pointerdown`,ee),addEventListener(`pointerup`,G),addEventListener(`pointercancel`,G);function re(){te.disconnect(),ne.disconnect(),removeEventListener(`pointerdown`,ee),removeEventListener(`pointerup`,G),removeEventListener(`pointercancel`,G),V(),s.dispose(),document.body.classList.remove(`refracted`)}return{update:W,attach:H,refresh:z,dispose:re,reset:U,climate:y}}var z=`
varying vec3 site,orientation;
varying vec2 chart;
varying vec4 tissue,ink;
`,B=`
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
`,V=`
 uniform vec4 breeze;
 void transform(inout vec3 p,inout vec3 n){
   float phase=dot(p,vec3(.69,.45,.87))+breeze.x*1.72;
   float swing=.66*sin(phase)+.34*sin(2.34*phase+p.z);
   vec2 drift=breeze.yz*bio.w;
   p.xz+=swing*drift;
   p.y+=.31*drift.x*sin(phase*1.26);
 }
`;async function H(e){return e.isWebGPURenderer?(await L(async()=>{let{makeMaterialGPU:e}=await import(`./plant-gpu-CYFO-q8Z.js`);return{makeMaterialGPU:e}},__vite__mapDeps([4,1,2,3]),import.meta.url)).makeMaterialGPU:function(e,t,n,r=!1){return new A({name:e,side:2,uniforms:n,vertexShader:z+`
        attribute vec4 bio,dye;
        ${r?B:V}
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
      `,fragmentShader:z+`
`+t.replace(/\beyePoint\b/g,`cameraPosition`).replace(`uniform vec3 cameraPosition;`,``).replace(`uniform vec2 pixelUV;`,`varying vec2 dummyUV;`).replace(/\bpixelUV\b/g,`gl_FragCoord.xy`)+`
`})}}var U=(e=0,t=0,n=0)=>new c(e,t,n),W=Math.PI*2,ee=U(0,1,0),G=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,te=class{constructor(e=12288){this.count=this.indices=0,this.resize(e),this.tri=new Uint32Array(3*e)}resize(e){this.capacity=e;for(let[t,n]of[[`p`,3],[`n`,3],[`uv`,2],[`bio`,4],[`dye`,4]]){let r=new Float32Array(e*n);this[t]&&r.set(this[t]),this[t]=r}}vertex(e,t,n,r,i,a,o=0,s=0,c=0,l=0){let u=this.count++;u===this.capacity&&this.resize(Math.ceil(u*1.35));let d=3*u,f=2*u,p=4*u;return this.p[d]=e.x,this.p[d+1]=e.y,this.p[d+2]=e.z,this.n[d]=t.x,this.n[d+1]=t.y,this.n[d+2]=t.z,this.uv[f]=n,this.uv[f+1]=r,this.bio[p]=o,this.bio[p+1]=s,this.bio[p+2]=c,this.bio[p+3]=l,this.dye[p]=i[0],this.dye[p+1]=i[1],this.dye[p+2]=i[2],this.dye[p+3]=a,u}face(e,t,n){if(this.indices===this.tri.length){let e=new Uint32Array(this.indices+3*Math.ceil(this.indices*.14));e.set(this.tri),this.tri=e}let r=this.indices;this.tri[r]=e,this.tri[r+1]=t,this.tri[r+2]=n,this.indices+=3}cell(e,t){this.face(e,e+1,e+t),this.face(e+t,e+1,e+t+1)}geometry(){let e=new j;for(let[t,n,r]of[[`position`,this.p,3],[`normal`,this.n,3],[`uv`,this.uv,2],[`bio`,this.bio,4],[`dye`,this.dye,4]]){let i=this.count*r,a=i<n.length*.85?n.slice(0,i):n.subarray(0,i);e.setAttribute(t,new E(a,r))}let t=this.tri.subarray(0,this.indices);return e.setIndex(new E(this.count<65535?new Uint16Array(t):t,1)),e.computeBoundingSphere(),e}};function ne(e,t,n,r,i=0,a=8,o=0,s=0,c=0){let l=U().subVectors(t[1],t[0]).normalize(),u=U().crossVectors(l,Math.abs(l.y)>.92?U(1,0,0):ee).normalize(),d=U(),f=U(),p=U(),m=t.length-1,h=0;for(let g=0;g<=m;g++){g&&(h+=t[g].distanceTo(t[g-1])),l.subVectors(t[Math.min(m,g+1)],t[Math.max(0,g-1)]).normalize(),d.crossVectors(l,u).normalize(),u.crossVectors(d,l);for(let l=0;l<=a;l++){let _=l/a,v=W*_,y=Math.sin(5*v+i+.5*h)+.56*Math.sin(8*v-i*3+.68*h)+.38*Math.sin(13*v+h*2);p.copy(u).multiplyScalar(Math.cos(v)).addScaledVector(d,Math.sin(v)),f.copy(t[g]).addScaledVector(p,n[g]*(1+o*y));let b=e.vertex(f,p,_,g/m,r,0,W*n[0]*_,h,i,c+s*g/m);g<m&&l<a&&e.cell(b,a+1)}}}function re(e,t,n,r,i,a,o=10,s=0,c=0){let l=U(),u=U(),d=Math.max(4,o>>1);for(let f=0;f<=d;f++){let p=f/d,m=p*Math.PI;for(let h=0;h<=o;h++){let g=h/o,_=W*g;u.set(Math.sin(m)*Math.cos(_),Math.cos(m),Math.sin(m)*Math.sin(_));let v=1+s*(Math.sin(u.x*6+a)*Math.cos(5*u.y+a*3)+.8*Math.sin(4*u.z-a));if(l.copy(u).multiply(n).multiplyScalar(v),i===2){let e=1-.143*u.y-.026*Math.cos(5*_+a)*Math.sin(m);l.x*=e,l.z*=e,l.y-=n.y*.068*u.y**8,u.y+=.136*(1-u.y*u.y)}l.add(t),u.divide(n).normalize();let y=e.vertex(l,u,g,p,r,i,W*n.x*g,Math.PI*n.y*p,a,c);f<d&&h<o&&e.cell(y,o+1)}}}var ie=`
uniform vec4 spray,transport,optic,storm;
uniform vec3 eye,across,upward,back;
// In the core of a gust the snow rolls over a horizontal axis. A smooth
// zero slope at the cell border lets particles leave through either side.
vec3 eddy(vec3 p,float time,float r,float force){
  float span=.54*r;
  vec2 q=(p.xy+vec2(.56*time+.24*p.z,.21*p.z+.19*sin(time)))/span;
  vec2 rel=fract(q)-.5;
  float influence=max(0.,1.-4.*dot(rel,rel));
  float signY=1.-2.*step(.5,fract(.5*floor(q.y)));
  float a=signY*force*(3.46+.76*sin(time*1.35+.47*p.z))*influence*influence;
  vec2 next=rel*cos(a)+vec2(-rel.y,rel.x)*sin(a);
  return p+vec3((next-rel)*span,0.);
}
vec4 positionInAir(vec4 seed,vec2 uv){
  bool leaf=seed.w<0.;
  float n=abs(seed.w);
  float phase=n*253.71;
  float t=spray.x;
  float cold=spray.y;
  float gust=storm.x;
  float r=spray.z;
  float mass=fract(phase*.83);
  float drag=mix(.47+.25*n,.77+.22*n,cold);
  float speed=mix(6.6+3.46*mass,.54+1.32*mass,cold);
  bool mist=mass<.013&&!leaf;
  if(mist){speed=.37+n;drag=.42+.17*n;}
  if(leaf){speed=.42+mass*1.52;drag=.37+.38*n;}
  vec3 extent=vec3(2.,1.24,2.)*r;
  vec3 drift=vec3(transport.x*drag,-t*speed,transport.y*drag);
  vec3 local=(fract(seed.xyz+(drift-eye)/extent)-.5)*extent;
  vec3 centre=local+eye;
  vec3 velocity=vec3(transport.z*drag,-speed,transport.w*drag);
  float tide=dot(centre,vec3(.39,.19,.25))+.77*t;
  float curl=sin(tide)+.42*cos(2.12*tide-.51*t);
  float whirl=phase+(1.04+1.77*mass)*t;
  float spin=(leaf?1.:cold)*(.18+.43*mass)*(.23+.77*gust);
  vec3 roll=vec3(cos(whirl),sin(whirl),sin(whirl*.73+phase));
  vec3 lift=vec3(-.32*curl,.52*curl,sin(.75*tide));
  centre+=spin*(roll+lift)+vec3(0.,0.,.34*gust*curl);
  velocity+=spin*(vec3(-roll.y,roll.x,.73*cos(whirl*.73+phase))*(1.04+1.77*mass)+lift);
  if(cold>.5||leaf){
    float turn=gust*(.61+.39*n);
    vec3 tail=eddy(centre-.016*velocity,t-.016,r,turn);
    centre=eddy(centre,t,r,turn);
    velocity=(centre-tail)*62.5;
  }else{
    velocity.x+=gust*(curl*1.33+sin(tide*1.38)*1.5);
  }
  vec3 rel=centre-eye;
  float z=max(.01,-dot(rel,back));
  float reach=length(local.xz)/r;
  float height=abs(local.y)/(.62*r);
  float fade=(1.-smoothstep(.72,1.,reach))*(1.-smoothstep(.66,1.,height));
  fade*=smoothstep(storm.z,storm.z*2.35,z);
  if(fade<=.00001||(leaf&&storm.w<=0.))return vec4(eye+back,0.);
  float pixel=z/optic.z;
  float blur=min(optic.w*pixel,optic.y*abs(1.-z/optic.x));
  float alpha=0.;
  vec3 x=vec3(0.);
  vec3 y=vec3(0.);
  if(mist){
    float size=r*(.115+.178*n);
    x=across*size+upward*(.19*curl*size);
    y=upward*size*(.15+.37*n);
    alpha=fade*gust*(.049+.096*n);
  }else if(leaf){
    float angle=phase+1.88*t+1.34*curl;
    float size=(.055+.066*n)*(1.+.21*curl);
    x=(across*cos(angle)+upward*sin(angle))*size*(.35+.44*abs(sin(whirl)));
    y=(upward*cos(angle)-across*sin(angle))*size;
    alpha=-.96*fade*storm.w;
  }else if(cold>.5){
    float radius=(.012+.06*mass*mass)*spray.w;
    float size=sqrt(radius*radius+blur*blur);
    float h=.006*length(velocity);
    vec3 along=normalize(velocity-back*dot(velocity,back)+.0001*upward);
    x=normalize(cross(along,back))*size;
    y=along*(size+min(h,.93*size));
    alpha=fade*(.34+.63*n)*min(1.,radius/max(.001,size));
  }else{
    float size=max(1.95*pixel,sqrt(.000012+blur*blur))*(.82+.53*mass);
    vec3 along=velocity-back*dot(velocity,back);
    x=normalize(cross(along+.00001*upward,back))*size;
    y=along*storm.y*(.48+.85*mass);
    alpha=fade*(.145+.55*n)*(.61+.39*mass)*min(1.,.012/size);
    if(optic.x<1.)alpha*=.52;
  }
  float sheet=.76+.62*sin(tide+1.04*curl);
  float weight=mix(.73+.27*sheet,sheet,gust);
  vec3 position=centre+x*(uv.x-.5)+y*(uv.y-.5);
  return vec4(position,alpha*weight+(mist?2.:0.));
}
`,ae=`
uniform vec4 radiance;
vec4 paintAir(vec2 coord,float alpha){
  vec2 p=coord*2.-1.;
  float a=abs(alpha);
  vec3 col=radiance.rgb;
  if(alpha>=1.99){
    a=max(0.,alpha-2.)*exp(-3.76*dot(p,p));
    col*=vec3(.69,.78,.88);
  }else if(alpha<0.){
    float size=1.-abs(p.y);
    float lobe=.73+.18*cos(p.y*11.+p.x);
    float leaf=1.-smoothstep(-.075,.075,abs(p.x)-lobe*sqrt(max(0.,size))+.15*p.y);
    float rib=1.-smoothstep(.02,.096,abs(p.x));
    col*=mix(vec3(.33,.041,.002),vec3(.98,.35,.017),.5+.34*p.y+.16*rib);
    a*=leaf;
  }else if(radiance.w>.5){
    float d=dot(p,p);
    a*=exp(-2.01*d)*(1.-smoothstep(.49,1.,d));
  }else{
    a*=exp(-4.3*p.x*p.x)*(1.-p.y*p.y);
  }
  return vec4(col,a);
}
`;function oe(e){return new A({uniforms:e,vertexShader:`
      attribute vec4 grain;
      varying vec3 streak;
      ${ie}
      void main(){
        vec4 q=positionInAir(grain,uv);
        streak=vec3(uv,q.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz,1.);
      }`,fragmentShader:`
      varying vec3 streak;
      ${ae}
      void main(){
        gl_FragColor=paintAir(streak.xy,streak.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function se(e,t){let n=e.time,r=e.snow**2,i=e.rain**3,a=+(t===`autumn`);if(!Math.min(1,r+i+a*.72+e.storm*.63)||e.speed<=0)return;let o=.5+.31*Math.cos(n*1.77)+.19*Math.sin(n*3.71),s=.34*Math.sin(1.34*n)+.21*Math.sin(n*2.71+.38),c=Math.min(1,e.speed*.52)*(r*8.6+i*6.3+a*3.2+e.storm*3.1)*(.46+.71*o);e.windX=Math.max(-20,e.windX-c),e.windZ+=c*s,e.wind=Math.min(2.4,e.wind+c*.13)}var ce={low:31500,medium:67e3,high:119e3},le=246;async function ue(n){let r=n.isWebGPURenderer,i=r?(await L(async()=>{let{gpuSpray:e}=await import(`./squall-gpu-BNKzEeld.js`);return{gpuSpray:e}},__vite__mapDeps([5,1,2,3]),import.meta.url)).gpuSpray:oe,a=new c,o=new c,s=new c,d=new c,f=new u,p=new u,m=new u,h=new u,g=new u,_=Object.fromEntries(Object.entries({eye:a,across:o,upward:s,back:d,spray:f,transport:p,optic:m,storm:h,radiance:g}).map(([e,t])=>[e,{value:t}])),v,y,b=0,x=0,C;function w(e){v&&r&&e.parent!==y.parent&&v.material.dispose(),y=e,v&&y.add(v)}function T(){let n=new t(1,1),r=new S;r.setAttribute(`position`,n.attributes.position),r.setAttribute(`uv`,n.attributes.uv),r.setIndex(n.index),n.dispose();let a=new Float32Array(4*(ce.high+le)),o=G(7103041);for(let e=0;e<a.length;e+=4)a[e]=o(),a[e+1]=o(),a[e+2]=o(),a[e+3]=(e<984?-1:1)*o();r.setAttribute(`grain`,new e(a,4));let s=i(_,ie,ae);s.name=`Windborne precipitation`,s.transparent=!0,s.depthWrite=!1,s.side=2,s.forceSinglePass=!0,v=new l(r,s),v.name=`Squalls`,v.renderOrder=4,v.frustumCulled=!1,v.raycast=()=>{},y.add(v)}function E(e,t){C!==e&&(b=x=0,C=e),b+=e.windX*t,x+=e.windZ*t}function D(e,t,r,i,c){let l=t.rain,u=t.snow,_=Math.max(l,u),y=+(u>l),S=Math.min(1,Math.max(0,(_-.14)/.86)),C=r===`autumn`?Math.min(1,Math.max(0,t.wind-.61)*.71)*(1-u):0,w=Math.floor(S**2*ce[i]);if(!w&&!C){v&&(v.visible=!1);return}v||T(),v.visible=!0,v.geometry.instanceCount=le+w,e.updateMatrixWorld(),a.setFromMatrixPosition(e.matrixWorld),o.setFromMatrixColumn(e.matrixWorld,0),s.setFromMatrixColumn(e.matrixWorld,1),d.setFromMatrixColumn(e.matrixWorld,2);let E=c&&c.focus<1,D=E?4.8:c?7.3:17.2,O=.5*(c?.height??n.domElement.height)*Math.abs(e.projectionMatrix.elements[5]);m.set(c?.focus??16,c?.aperture??.004,O,2*(c?.maxRadius??11));let k=E?.36:c?.58:1;f.set(t.time,y,D,k),p.set(b,x,t.windX,t.windZ),h.set(Math.min(1,_**2+C),E?.0043:c?.0106:.018,E?.44:c?.78:1.75,C);let A=(.18+.82*(1-t.night)+t.charge*.85)*(y?1.13:.76);g.set(A*.88,A*.957,A,y)}function O(){v&&=(v.removeFromParent(),v.geometry.dispose(),v.material.dispose(),y=C=void 0)}return{advect:E,attach:w,update:D,dispose:O,get count(){return v?.visible?v.geometry.instanceCount:0}}}var de=52428.8,fe=Object.freeze([.247,.685]),pe=Object.freeze([.48,-.41]),me=Object.freeze([-152,-271,44]);function he(e,t){if(!(e instanceof Uint8Array)||!Number.isInteger(t)||t<8||e.length!==t*t*4)throw RangeError(`Expected an RGBA8 weather map`);for(let n=0;n<t;n++){let r=n*t,i=(n+t-1)%t*t,a=(n+1)%t*t,o=(n+t-2)%t*t,s=(n+2)%t*t;for(let n=0;n<t;n++){let c=(n+t-1)%t,l=(n+1)%t,u=6*e[4*(r+n)]+4*(e[4*(r+c)]+e[4*(r+l)])+4*(e[4*(i+n)]+e[4*(a+n)])+2*(e[4*(i+c)]+e[4*(a+l)]+e[4*(i+l)]+e[4*(a+c)])+e[4*(o+c)]+e[4*(s+l)];e[4*(r+n)+3]=u+16>>5}}return e}function ge(e,t,n,r){let i=e.width,a=e.data,o=((t+pe[0]*n)/de+fe[0])*i-.5,s=((r+pe[1]*n)/de+fe[1])*i-.5,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=c-i*Math.floor(c/i),p=l-i*Math.floor(l/i),m=4*f+3,h=f===i-1?3:m+4,g=4*i*p,_=p===i-1?0:g+4*i;return((a[g+m]*(1-u)+a[g+h]*u)*(1-d)+(a[_+m]*(1-u)+a[_+h]*u)*d)/255}function _e(e,t,n,r,i,a){return ge(e,t+r.x+me[0]-i*23,307+r.y+me[1],n+r.z+me[2]-a*23)}var ve=.348,ye=.611;function be(e){let t=Math.min(1,Math.max(0,(e-ve)/.263));return t*t*(3-2*t)}var xe=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Se=(e,t,n)=>{let r=e=>e-n*Math.floor((e+n*.5)/n),i=(e,t)=>xe(r(e),r(t)),a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o;return s=s*s*(3-2*s),c=c*c*(3-2*c),(i(a,o)*(1-s)+i(a+1,o)*s)*(1-c)+(i(a,o+1)*(1-s)+i(a+1,o+1)*s)*c},Ce;function we(){if(Ce)return Ce;let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(n+.5)*32-8192,i=(t+.5)*32-8192,a=(t*512+n)*4;e[a]=Math.round(255*(Se(r*77/16384,i*77/16384,77)*.7+Se(r*158/16384+21,i*158/16384+21,158)*.3))}he(e,512);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(t*512+n)*4,i=e[(t*512+(n+1&511))*4]-e[(t*512+(n+511&511))*4],a=e[((t+1&511)*512+n)*4]-e[((t+511&511)*512+n)*4];e[r+1]=Math.min(255,Math.max(0,128+i)),e[r+2]=Math.min(255,Math.max(0,128+a))}return Ce={width:512,height:512,data:e},Ce}function Te({season:e,hour:t,day:n,weather:r},i){let a=Math.imul(i+1,73244475)^Math.imul(n+23,668265261)^Math.imul(e+1,295559667);a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035);let o=((a^a>>>16)>>>0)/4294967296;if(r===`storm`||r===`rain`||r===`snow`)return`cloudy`;if(r===`fog`)return t>=7&&t<=14?`clear`:`cloudy`;let s=t<8.5||t>21?[.19,.25,.49,.32][e]??.22:0;if(o<s)return`fog`;if(r!==`cloudy`)return`cloudy`;let c=[.36,.51,.49,.46][e]??.4,l=(o-s)/(1-s);return l<c?e===3?`snow`:e===0&&l<.11?`storm`:`rain`:l>.86?`clear`:`fair`}var Ee=6360,De=6460,Oe=[.005802,.013558,.0331],ke=[65e-5,.001881,85e-6],Ae=.003996,je=.00444,Me=e=>e*e,Ne=e=>Math.max(0,Math.min(1,e));function Pe(e){return[Math.exp(-e/8),Math.exp(-e/1.2),Math.max(0,1-Math.abs(e-25)/15)]}function Fe(e,t){let n=De*De-e*e,r=e*t;return Math.sqrt(r*r+n)-r}function Ie(e,t,n){return Math.sqrt(e*e+n*(n+2*e*t))-Ee}function Le(e){return Math.sqrt(1-Me(Ee/e))}function Re(e,t,n=64){let r=Ee+e;if(t<-Le(r))return[0,0,0];let i=Fe(r,t),a=Math.max(0,-t*r),o=0,s=0,c=0;function l(e,l){if(e<=0)return;let u=Math.ceil(n*e/i);for(let n=0;n<u;n++){let i=e*(2*n+1)/(u*u),d=a+l*(e*Me(n/u)+i*.5),[f,p,m]=Pe(Ie(r,t,d));o+=f*i,s+=p*i,c+=m*i}}return l(a,-1),l(i-a,1),Oe.map((e,t)=>Math.exp(-o*e-s*je-c*ke[t]))}var ze;function Be(e,t){if(!ze){ze=new Float32Array(82);for(let e=0;e<41;e++){let[t,n,r]=Re(.42,Me(e/40),96);ze[e*2]=n/t,ze[e*2+1]=r/t}}let n=Math.sqrt(Ne(t))*40,r=Math.min(39,Math.floor(n)),i=r*2,a=n-r;return e.r=1,e.g=ze[i]*(1-a)+ze[i+2]*a,e.b=ze[i+1]*(1-a)+ze[i+3]*a,e}function Ve(e,t){let n=[],r=Fe(Ee,e),i=[1,1,1];for(let a=0;a<t;a++){let o=r*(2*a+1)/(t*t),s=r*Me(a/t)+o*.5,c=Ie(Ee,e,s),[l,u,d]=Pe(c),f={height:c,t:s,ratio:1/(c+Ee),shadow:-Le(c+Ee),source:[]};for(let e=0;e<3;e++){let t=l*Oe[e],n=t+u*je+d*ke[e],r=-Math.expm1(-o*n),a=i[e]*r/n;f.source.push(t*a,u*Ae*a),i[e]*=1-r}n.push(f)}return n}function He(e){for(let t of e){t.grid=new Float64Array(294),t.scale=9216/(1-t.shadow);for(let e=0;e<=96;e++){let n=e*e/t.scale+t.shadow;t.grid.set(Re(t.height,n,48),3*e)}}}function Ue(e,t,n){let r=3*(1+n*n)/(16*Math.PI),i=.78,a=r*2*(1-i*i)/(2.6084*(1.6084-2*i*n)**1.5),o=[0,0,0];for(let i of e){let e=(Ee*t+i.t*n)*i.ratio;if(e<i.shadow)continue;let s=i.source;if(i.grid){let t=Math.sqrt((e-i.shadow)*i.scale),n=Math.floor(t),c=t-n,l=1-c;for(let e=0;e<3;e++){let t=3*n+e;o[e]+=(l*i.grid[t]+c*i.grid[t+3])*(s[2*e]*r+s[2*e+1]*a)}}else{let t=Re(i.height,e,128);for(let e=0;e<3;e++)o[e]+=t[e]*(s[2*e]*r+s[2*e+1]*a)}}return o}var We=(e,t,n)=>e*t+Math.sqrt(Math.max(0,(1-e*e)*(1-t*t)))*n,Ge=Object.freeze({view:40,sun:45,back:16,below:12,range:.5});function Ke(){let{view:e,sun:t,back:n,below:r,range:i}=Ge,a=new Uint8Array(e*t*n*4);for(let o=0;o<e;o++){let s=Me(o/(e-1)),c=Ve(s,40);He(c);for(let l=0;l<t;l++){let u=(l-r)/(t-r-1),d=u*Math.abs(u);for(let r=0;r<n;r++){let u=1-2*Me(r/(n-1)),f=4*(o+e*(l+t*r)),p=Ue(c,d,We(s,d,u));for(let e=0;e<3;e++)a[f+e]=Math.round(255*Math.cbrt(Ne(p[e]/i)));a[f+3]=255}}}return a}var qe=Math.PI/180,Je=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Ye(e,t=225,n=39,r=0,i={}){let a=23.44*qe*Math.sin(2*Math.PI*(t-81)/365),o=n*qe,s=(e-12)*Math.PI/12,c=r*qe,l=-Math.cos(a)*Math.sin(s),u=Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.sin(o)*Math.cos(s);return i.x=Math.cos(c)*l+Math.sin(c)*u,i.z=Math.sin(c)*l-Math.cos(c)*u,i.y=Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(o)*Math.cos(s),i}function Xe(e,t,n){let r=Ye(e.hour,e.day,t,n,e.sun);Ye(e.hour+11.47,e.day+172,t,n,e.moon);let i=1-Je(-.19,.051,r.y),a=(1-Je(.055,.52,r.y))*Je(-.175,.017,r.y),o=Je(-.053,.104,r.y),s=Je(-.01,.22,e.moon.y)*i,c=Je(.52,.98,e.clouds);e.night=i,e.sunset=a,e.daylight=o,e.moonlight=s,Be(e.tint,r.y);let l=1-(1-c*.63)*(1-e.fog)*(1-.59*e.rain)*(1-.42*e.snow),u=1-.46*e.rain-.23*e.storm+.23*e.snow,d=(1-i)*u,f=d*(.6-.15*c),{horizon:p}=e;p.r=.009+d*(.232+.331*a)*(1-l)+f*l*.934,p.g=.015+d*(.356+.001*a)*(1-l)+f*l,p.b=.037+d*(.631-.247*a)*(1-l)+f*l*1.091,e.sunlight=o*(1-.82*c)*(1-.88*e.rain)*(1-.77*e.snow)*(1-.92*e.fog),e.ambient=.065+.51*(1-i)*(.82+.18*o)*u}function Ze(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Qe(e,t){let n=0,r=1/0,i=!1;function a(t,i){let a=Ze(e+11*n+7);r=t+(i?1.8+a*2.7:7+a*14)}return function(o,s){let c=o.flash;if(o.storm<.15){o.charge=0,c.strength=0,i=!1,r=1/0;return}i||=(a(o.time,!0),!0);let l=!1;for(;r<=o.time;){let t=e+11*n,i=2*Math.PI*Ze(t+1),u=420+1590*Ze(t+2);c.x=(s?.x??0)+u*Math.sin(i),c.z=(s?.z??0)-u*Math.cos(i),c.y=385+Ze(t+3)*197,c.strength=o.storm*(.62+.38*Ze(t+4)),c.time=r,c.id=++n,a(r,!1),l=!0}let u=o.time-c.time;o.charge=u>=0&&u<1.8?c.strength*(1-Math.exp(-u*39))*Math.exp(-u*4.68):0,l&&u<1.8&&t&&t({...c})}}var $e=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),et=(e,t)=>e-t*Math.floor(e/t),tt=(e,t,n)=>e+(t-e)*n,nt=(e,t)=>-Math.expm1(-e/t),rt=[`clouds`,`speed`,`rain`,`fog`,`snow`,`storm`];function it(...e){return Object.freeze(Object.fromEntries(rt.map((t,n)=>[t,e[n]])))}var at=Object.freeze({clear:it(.06,2.1,0,0,0,0),fair:it(.42,4.6,0,0,0,0),cloudy:it(.77,5.1,0,.03,0,0),fog:it(.6,1.3,0,.89,0,0),drizzle:it(.74,3.8,.22,.16,0,0),rain:it(.92,7.3,.79,.15,0,0),storm:it(.98,13.2,1,.1,0,1),snow:it(.86,2.6,0,.21,.9,0)});function ot(e){if(typeof e==`string`){if(!Object.hasOwn(at,e))throw RangeError(`Unknown weather preset: `+e);return at[e]}if(!e||typeof e!=`object`)throw TypeError(`Expected a preset or weather controls`);let t={};for(let n of Object.keys(e)){if(!rt.includes(n))throw RangeError(`Unknown weather control: `+n);if(!Number.isFinite(e[n]))throw TypeError(`Expected a finite `+n);t[n]=$e(e[n],0,n===`speed`?45:1)}return t}function st(e,t,n,r,i){return tt(t,n,nt(e,n>t?r:i))}function ct({preset:e=`fair`,hour:t=17+40/60,day:n=225,latitude:r=39,north:i=0,season:a=0,direction:o=249,seed:s=0,timeScale:c=1,forecastEvery:l=0,localRain:u=!1,transition:d=3,flashes:f=!0,onLightning:p}={}){if(![t,n,r,i,a,o,s,c,l,d].every(Number.isFinite)||Math.abs(r)>90||!Number.isInteger(a)||a<0||a>3||d<0||c<0||l<0||l>0&&l<1)throw RangeError(`Invalid climate or time settings`);let m=u?we():null,h={...at.fair,...ot(e)},g=typeof e==`string`?e:`custom`,_=0,v=o*Math.PI/180,y=Qe(s|0,p),b=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)/2147483648),x=b(s|0)*12672,S=b(Math.imul(s|0,587))*12672,C={...h,time:0,hour:et(t,24),day:1+et(n-1,365),season:a,flow:{x,y:0,z:S},airTravel:0,windX:0,windZ:0,wind:0,sun:{},moon:{},horizon:{},tint:{},front:h.rain,charge:0,flash:{id:0,x:0,y:0,z:0,time:-2,strength:0},wetness:h.rain,leafWater:h.rain,fabric:h.rain,snowCover:h.snow};function w(){C.wind=$e(C.speed/7.5,0,2),C.windX=.45*C.speed*Math.sin(v),C.windZ=-.45*C.speed*Math.cos(v)}function T(e,t){let n=d===0?1:nt(e,d),r=d===0?1:nt(e,d*1.35),i=e*h.speed+d*(C.speed-h.speed)*n;C.speed=tt(C.speed,h.speed,n),C.airTravel+=i*.306,C.flow.x-=Math.sin(v)*i*1.531,C.flow.y=-.038*C.airTravel,C.flow.z+=Math.cos(v)*i*1.531,w(),C.front=tt(C.front,h.rain,r),C.snow=tt(C.snow,h.snow,r),C.storm=tt(C.storm,h.storm,r),C.clouds=tt(C.clouds,h.clouds,n),C.fog=tt(C.fog,h.fog,n),C.rain=C.front*E(t);let a=1.28-.82*C.clouds;C.wetness=st(e,C.wetness,C.rain,4.4,39/a),C.fabric=st(e,C.fabric,C.rain,3.3,25/a),C.leafWater=st(e,C.leafWater,C.rain,1.45,12/a),C.snowCover=st(e,C.snowCover,C.snow,42,110/(a+C.rain*2.7)),C.time+=e;let o=C.hour+e*c/3600;C.day=1+et(C.day-1+Math.floor(o/24),365),C.hour=et(o,24),f&&y(C,t)}function E(e){return m&&C.front>0?be(_e(m,e?.x??0,e?.z??0,C.flow,C.windX,C.windZ)):1}function D(e,{immediate:t=!1}={}){let n=ot(e);return Object.assign(h,n),g=typeof e==`string`?e:`custom`,t&&(Object.assign(C,n),`rain`in n&&(C.front=n.rain),w(),f&&C.storm<.15&&y(C),Xe(C,r,i)),C}function O(e,t){if(!Number.isFinite(e)||e<0||e>86400)throw RangeError(`dt must be 0 to 86400 seconds`);if(t&&(!Number.isFinite(t.x)||!Number.isFinite(t.z)))throw TypeError(`Expected observer.x and observer.z`);let n=C.time+e;for(;l>0&&(_+1)*l<=n;)T((_+1)*l-C.time,t),D(Te({season:a,hour:C.hour,day:C.day,weather:g},++_+(s|0)));return T(n-C.time,t),Xe(C,r,i),C}function k(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite hour`);return C.hour=et(e,24),Xe(C,r,i),C}function A(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite bearing`);v=et(e,360)*Math.PI/180,w()}return O(0),{state:C,set:D,setHour:k,setDirection:A,update:O,get preset(){return g}}}function lt(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function ut(e=96){let t=lt(21,621),n=lt(11,1701),r=lt(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function dt(){return{daylight:Ke(),noise:ut()}}function ft({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*Ge.view*Ge.sun*Ge.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}var pt;function mt({worker:e=!0}={}){return!e||typeof Worker>`u`?Promise.resolve().then(dt):(pt||=new Promise((e,t)=>{let n=new Worker(new URL(``+new URL(`bake-worker-D1eg4m_p.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.onmessage=t=>{n.terminate(),e(t.data)},n.onerror=e=>{n.terminate(),t(Error(e.message||`Sky worker unavailable`))}}).catch(()=>dt()),pt)}function ht(e){let t=[e],{width:n,data:r}=e;if(!Number.isInteger(n)||n<1||e.height!==n||e.depth!==n||!(r instanceof Uint8Array)||r.length!==2*n**3)throw TypeError(`Expected a cubic RG8 noise field`);for(;n>1;){let e=Math.floor(n/2),i=2*n,a=n*i,o=new Uint8Array(2*e**3),s=0;for(let t=0;t<e;t++)for(let c=0;c<e;c++)for(let l=0;l<e;l++)for(let e=0;e<2;e++){if(n===3){let t=0;for(let n=e;n<r.length;n+=2)t+=r[n];o[s++]=Math.round(t/27);continue}let u=2*(a*t+i*c+l*2)+e,d=u+a,f=r[u]+r[u+2]+r[u+i]+r[u+i+2]+r[d]+r[d+2]+r[d+i]+r[d+i+2];o[s++]=f+4>>3}t.push({data:o,width:e,height:e,depth:e}),n=e,r=o}return t}function gt(e,t){if(!e.generateMipmaps)return;e.mipmaps=ht(e.image),e.generateMipmaps=!1,e.unpackAlignment=1;let n=e.onUpdate;e.onUpdate=function(e){t(e.mipmaps),n&&n.call(this,e)}}function _t(e,t){gt(t,t=>{let n=e.getContext();for(let e=1;e<t.length;e++){let{width:r,data:i}=t[e];n.texSubImage3D(n.TEXTURE_3D,e,0,0,0,r,r,r,n.RG,n.UNSIGNED_BYTE,i)}})}function vt(e,t){gt(t,n=>{let{backend:r}=e,{texture:i}=r.get(t);for(let e=1;e<n.length;e++){let{width:t,data:a}=n[e];r.device.queue.writeTexture({texture:i,mipLevel:e},a,{bytesPerRow:t*2,rowsPerImage:t},[t,t,t])}})}function yt(e){let{view:t,sun:n,back:r}=Ge,i=new p(e,t,n,r);return i.name=`Daylight · view, sun and azimuth`,i.minFilter=i.magFilter=M,i.needsUpdate=!0,i}function bt(e,t){let n=new p(e,t,t,t);return n.name=`Cumulus · density and convection`,n.format=m,n.wrapS=n.wrapT=n.wrapR=v,n.magFilter=M,n.minFilter=f,n.generateMipmaps=!0,n.needsUpdate=!0,n}function xt({daylight:e,noise:t}){let r=we(),i=new n(r.data,r.width,r.height);i.minFilter=i.magFilter=M,i.wrapS=i.wrapT=v,i.needsUpdate=!0;let a=bt(t,96),o=yt(e);return{volume:{value:a},daylight:{value:o},coverage:i,dispose(){i.dispose(),a.dispose(),o.dispose()}}}var St=42e3;function Ct(e){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);return`
uniform highp sampler3D cloudNoise;
uniform sampler2D weatherFieldMap;
uniform vec3 origin,skyAxis,sunDir,flow;
uniform vec3 updraft;
uniform vec2 groundWind;
uniform float charge;
uniform vec3 flashPoint;
uniform vec3 solarDir,moonDir;
uniform vec2 lightMix;
uniform vec3 horizonColor;
uniform float heightASL,cloud,night,haze,sunset,clearDay,rainfall,snowfall,clock;
uniform float rainFront,airSpeed;
const vec3 fieldBias=vec3(${me});
const float airRadius=${e.toFixed(5)},baseHeight=307.0,layerDepth=478.0;
const float topHeight=baseHeight+layerDepth;
vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${pe})*p.y)/${de}+vec2(${fe});
}
float rainCell(float alpha){return smoothstep(${ve},${ye},alpha);}
float weatherAt(vec3 p){
  return textureLod(weatherFieldMap,weatherUV(p),0.).r;
}
// Ray in coordinates centred under the observer. The factorised expression
// avoids subtracting two squares of planetary radii at low altitude.
vec2 airRoots(float alt,float cosine,float shell){
  float b=cosine*(airRadius+alt);
  float k=(alt-shell)*(2.*airRadius+alt+shell);
  float det=b*b-k;
  if(det<0.)return vec2(-1.);
  float root=sqrt(det);
  return vec2(-b-root,-b+root);
}
// First connected volume segment. Preserve upward, tangent and descending
// views, including a camera inside the layer or above the highest tower.
vec2 cloudRange(float alt,float cosine,float limit){
  vec2 outer=airRoots(alt,cosine,topHeight);
  vec2 inner=airRoots(alt,cosine,baseHeight);
  float start=max(0.,outer.x),end=min(limit,outer.y);
  if(inner.x>start)end=min(end,inner.x);
  else if(inner.y>start)start=inner.y;
  return vec2(start,end);
}
float cloudLevel(float d,float cosine,float altitude){
  float r=airRadius+altitude;
  float y=d*(d+2.*r*cosine);
  float rise=y/(sqrt(max(0.,r*r+y))+r);
  return (altitude+rise-baseHeight)/layerDepth;
}
float cloudExtinction(){
  return .045*(1.+.21*smoothstep(.43,.93,cloud));
}
`}var wt=Ct(St),Tt=`
// The top billows drift across the column faster than the nearly flat
// condensation base. Low and high frequency erosion advance independently.
float cloudDensity(vec3 p,float h,float level,bool fine){
  if(h<0.||h>1.)return 0.;
  float front=smoothstep(.42,.95,cloud);
  vec3 advected=p+flow+fieldBias;
  vec3 column=advected-skyAxis*(h*layerDepth*.918)+
    (vec3(-51.,6.,32.)+updraft)*(h*h);
  vec4 climate=textureLod(weatherFieldMap,weatherUV(column),0.);
  float weather=climate.r;
  float water=rainCell(climate.a);
  vec2 lift=cloudGrain(column/4480.+vec3(.23,.36,.83),0.);
  // A convective bank has shared shoulders but unequal columns.
  // Align those shoulders with the wind, retaining gaps downwind.
  vec2 cell=cloudGrain(column.zxy*vec3(.000147,.000096,.000168)+vec3(.14,.81,.24),0.);
  float convection=smoothstep(.29,.72,cell.g+.31*(cell.r-.43));
  // Rounded shoulders form above the lifting condensation level.
  // Overcast days form a lower, less sharply defined layer.
  float rising=(lift.g-.5)*.792+(weather-.5)*.779+.132*(lift.r-.46)
          +.358*(cell.g-.493)+.125*(cell.r-.473);
  float heat=1.-.55*snowfall;
  float head=heat*(.156+1.424*max(0.,rising)+.145*convection);
  // The downwind shoulder bends over its rising column. The base is
  // anchored to the moisture field while distinct lobes open above it.
  float liftHeight=h*h*(.6+.76*convection);
  vec3 q=advected+(vec3(-153.,12.,72.)+updraft*1.54)*liftHeight;
  q+=91.*vec3(lift.g-.45,.4*(lift.r-.53),.52-lift.g);
  q+=skyAxis*(32.*(cell.g-.48)+updraft.y*h*(lift.g-.27));
  vec2 billow=cloudGrain(q/1320.+vec3(.74,.132,.57),level);
  float belly=(1.-.72*front)*(.13*(billow.r-.47)+.042*(billow.g-.48));
  float base=h-.109+belly+.135*(lift.r-.45)+(.115+.14*front)*(billow.g-.5)+.077*(billow.r-.468)
          +.092*(weather-.48)+.089*(convection-.45);
  float shelf=1.-smoothstep(-.058,.113,base);
  float towering=(.31-.094*heat-.187*convection)*h*h+(.357-.114*convection)*h*h*h;
  float mass=rising+(billow.r-.46)*(.261+.451*h)+.192*(billow.g-.5)
          -.151-towering+head*h*.37-(.30-.12*front)*shelf;
  // Dilute the lifted column into the surrounding lower cloud.
  float shoulder=smoothstep(.023,.24,h)*(1.-smoothstep(.247,.599,h));
  mass+=shoulder*(.024+.077*(billow.r-.49))*(1.-front);
  mass+=.433*(cloud-.32)+(.022+.071*front)*(water-.5);
  // Avoid the same soft ball at every altitude. Narrow the top of
  // weak cells and give the strongest ones several uneven turrets.
  float cap=clamp(2.44*h-.51,0.,1.);
  mass+=cap*(.178*(convection-.46)+.107*(lift.g-.41)+.082*(billow.g-.5));
  // Small fair-weather cells disperse as the convective lift falls.
  // Density is shared by the marching view, water and sunlight maps.
  float calm=1.-smoothstep(.318,.587,cloud);
  mass-=calm*(.058+.061*smoothstep(.04,.79,sunset));
  // A broader, lower deck closes holes from below when a front advances.
  float stratus=.097-.57*abs(h-.27)+.28*(billow.r-.465)+.31*(weather-.5)+.25*(lift.g-.5);
  stratus+=front*(water-.5)*.136;
  mass=max(mass,stratus-.296*(1.-front));
  mass-=.98*(1.-smoothstep(.0,.31,cloud));
  if(mass<-.17)return 0.;
  if(fine){
    vec3 fold=q+(billow.g-.45)*92.*vec3(1.,-.7,.45);
    vec2 grit=cloudGrain((fold.yzx+flow.yzx*.09)/345.+vec3(.26,.205,.05),level*.55+.08);
    vec2 fray=cloudGrain((fold.zxy+flow.zxy*.19+28.*(grit.g-.48))/94.+vec3(.03,.61,.205),level*.96+.24);
    float erosion=(grit.r-.49)*.202+.095*(grit.g-.5);
    // Curl shreds along the edge without drilling holes in dense interiors.
    float shred=fray.r-.503+.64*(fray.g-.5);
    float curls=erosion*(.64+.79*h)+.09*shred;
    base+=.49*curls;
    mass+=1.01*curls;
    if(mass<.115||base<.078){
      vec2 fringe=cloudGrain((fold+flow*.092+9.*shred)/34.,level);
      float fineEdge=(fringe.r-.48)*.061+(fringe.g-.53)*.028;
      mass+=fineEdge*.53;base+=.485*fineEdge;
    }
  }
  float body=smoothstep(-.02,.177,mass);
  return body*smoothstep(-.033,.088,base)*(1.-smoothstep(.9,1.,h));
}
`,Et=.0061;function Dt(e,t,n){let r=t*t*(3-2*t);return e.setRGB(1,.907-.51*r,.765-.711*r).multiplyScalar((.35+.16*t)*n)}var Ot=`
uniform vec3 airSun;
uniform highp sampler3D daylightAir;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${Ge.view}.,${Ge.sun}.,${Ge.back}.);
  float v=max(0.,h),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  float day=${Ge.below}.+${Ge.sun-Ge.below-1}.*sign(s)*sqrt(abs(s));
  vec3 coord=vec3((size.x-1.)*sqrt(v),day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  vec3 single=l*l*l*${Ge.range};
  // Scale the neutral solar spectrum to match the exposure of the scenes.
  // A low-frequency fill stands in for diffuse sky and ground bounce.
  float twilight=1.-smoothstep(.0,.32,s);
  vec3 solar=mix(vec3(11.9,16.9,20.5),vec3(19.2,18.3,17.1),twilight);
  float low=exp(-v*5.);
  vec3 fill=mix(vec3(.016,.052,.109),vec3(.039,.069,.096),low);
  vec3 afterglow=mix(vec3(.014,.032,.089),vec3(.105,.078,.099),low);
  vec3 soft=mix(fill,afterglow,twilight)*smoothstep(-.139,.021,s);
  // Preserve the chromatic change across the forward lobe without
  // applying a second tone mapper to the scene.
  vec3 air=single*solar;
  float flare=dot(air,vec3(.23,.66,.11));
  return (air/(1.+.85*flare)+soft)*vec3(.29,.475,.813);
}
float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
vec3 beamColour(){
  vec3 amber=airSun*vec3(1.,.649,.385);
  return mix(vec3(1.,.95,.86),mix(airSun,amber,sunset),.969);
}
float glint(float angleCos,float radius,float blur){
  return smoothstep(cos(radius+blur),cos(max(.0004,radius-blur)),angleCos);
}
// High ice fibres stretch across whole weather systems. Two slightly
// different shears prevent a rigid stripe from sliding over the cumulus.
float iceVeil(vec3 ray,float h){
  float t=airRoots(heightASL,h,1550.).y;
  if(t<=0.)return 0.;
  vec3 w=origin+ray*t+flow*2.16;
  vec3 p=w*.00024;
  vec2 bend=cloudGrain(p*.48,0.);
  vec3 u=vec3(.69*p.x+.58*p.z,p.z-.37*p.x,.38*p.y);
  u.y+=bend.g*.047+.018*bend.r;
  u.z+=bend.g*.04;
  vec2 threads=cloudGrain(u*vec3(.87,4.7,2.8),.05);
  vec2 ripples=cloudGrain(u*vec3(2.31,13.4,6.41),.37);
  float folds=.42*bend.g+.32*threads.g+.26*ripples.r;
  return smoothstep(.504,.751,folds)*smoothstep(.338,.624,bend.g)*smoothstep(.02,.43,h);
}
vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float facing=max(0.,mu);
  float rain=smoothstep(.5,.96,cloud);
  float altitude=dot(solarDir,skyAxis);
  float evening=1.-smoothstep(-.123,-.008,altitude);
  vec3 vault=clearAir(h,mu,altitude);
  // Attenuate the broad aerosol halo inside a clear gap. The compact
  // solar aureole below stays independent of the vault.
  float warmth=smoothstep(.04,.67,sunset);
  vault=mix(vault,vec3(.028,.078,.199),warmth*.962*smoothstep(.079,.372,h));
  // Cloud cover desaturates the sky most strongly close to the horizon.
  vault=mix(vault,vec3(.164,.204,.295),rain*.85);
  vault=mix(vault,vec3(.003,.0075,.026),evening);
  // Backlit lower air carries the colour of the beam filtered by the
  // same column above the land. Preserve the opposite sky's Earth shadow.
  float lowSun=1.-smoothstep(.0,.42,altitude);
  float airborne=smoothstep(-.082,.045,altitude);
  float veil=pow(facing,37.)*lowSun*airborne*(1.-rain*.97);
  vec3 umber=mix(vec3(1.,.54,.21),airSun,.44);
  float nearSun=veil*exp(-2.87*max(h,0.));
  vault*=mix(vec3(1.),vec3(1.,.74,.22),clamp(nearSun*1.73,0.,1.));
  vault+=nearSun*vec3(.63,.308,.061)*umber;
  float zen=smoothstep(-.062,mix(.156,.095,facing*lowSun),h);
  vec3 col=mix(horizonColor,vault,zen);
  col+=smoothstep(-.016,.098,h)*pow(facing,36.)*lowSun*airborne*(1.-rain*.98)*airSun*vec3(.216,.128,.054);
  float halo=pow(facing,41.)*.027+pow(facing,286.)*.144+pow(facing,1484.)*1.04;
  col+=beamColour()*halo*(.72+sunset*.54)*sunPower();
  if(h>0.&&night>.01){
    float lunar=dot(ray,moonDir);
    float haloMoon=.22*pow(max(lunar,0.),148.)+.082*pow(max(lunar,0.),21.);
    float disc=glint(lunar,.021,pixelAngle);
    float albedo=0.;
    if(disc>0.){
      vec3 tangent=(ray-moonDir*lunar)/.021;
      float nz=sqrt(max(0.,1.-dot(tangent,tangent)));
      vec3 surface=tangent-nz*moonDir;
      vec2 mare=cloudGrain(surface*.285,1.3);
      albedo=(.68+.46*nz)*(.42+.64*smoothstep(.21,.62,mare.g)+.22*mare.r);
    }
    col+=lightMix.y*night*smoothstep(.015,.18,h)*(
      vec3(.54,.69,.97)*haloMoon+vec3(1.,.964,.86)*disc*albedo*1.84);
  }
  if(h>.02){
    float wisps=iceVeil(ray,h);
    vec3 shine=mix(vec3(1.41,1.30,1.27),vec3(2.12,.85,.53),sunset);
    shine=mix(shine,vec3(.024,.039,.079),night);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    col=mix(col,shine,wisps*strength*(1.-.88*rain));
  }
  return col;
}
`,kt=`
// Three orders of scattering. Transport through thick cloud cools to the
// light from the sky. A much stronger forward lobe is confined to thin
// sunward edges, allowing small bright gaps even under a dark front.
vec3 lightCloud(float depth,float localDensity,float h,float mu,float front,float sunGain,float ceiling){
  float facing=max(mu,0.);
  vec3 direct=beamColour();
  vec3 penetration=exp(-depth*vec3(1.06,.376,.098));
  float rim=pow(facing,11.)*.455+pow(facing,132.)*1.52+pow(facing,690.)*1.67;
  float lobe=.74+.135*mu*mu+rim;
  float scatter=dot(penetration,vec3(2.1*lobe,.59+.224*rim,.095));
  float softened=.78+.22*smoothstep(.0,.48,localDensity);
  float veil=(1.-ceiling)*(.24+.76*localDensity);
  vec3 ambient=mix(vec3(.061,.08,.157),vec3(.276,.305,.525),smoothstep(.026,.68,h));
  ambient+=vec3(.081,.096,.142)*veil;
  ambient+=.467*direct*exp(-.302*depth)*sunGain*localDensity;
  ambient=mix(ambient,ambient*vec3(.846,.965,1.061),sunset);
  float shadow=1.-.392*smoothstep(.15,.83,ceiling);
  vec3 glow=direct*mix(vec3(1.),vec3(1.13,.683,.31),sunset);
  vec3 light=ambient*shadow*(1.-front*.24)+glow*scatter*sunGain*softened;
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`,At=`
uniform sampler2D cloudShadeMap;
uniform vec3 cloudCentre,cloudAxisU,cloudAxisV;
uniform float cloudStrength;
vec2 sunGrid(vec3 p){
  vec3 v=p-cloudCentre;
  return vec2(dot(v,cloudAxisU),dot(v,cloudAxisV));
}
float cloudShade(vec2 uv,float blur){
  return textureLod(cloudShadeMap,uv+.5,blur).r;
}
float cloudShadow(vec3 p){
  vec2 uv=sunGrid(p);
  float nearGrid=1.-smoothstep(.428,.495,max(abs(uv.x),abs(uv.y)));
  return cloudStrength*nearGrid*cloudShade(uv,.65);
}
`,jt=`
uniform vec3 cloudAir;
// Integrate light through the same gaps above the foothills and in front
// of the cloud base. The sun's shadow plane is also a light-space field
// for points in the air. Stop at the actual receiver, including tree hits.
vec3 sunWindow(vec3 ro,vec3 ray,float distance,float mu){
  if(cloudAir.r<.002||distance<=34.||mu<=.46)return vec3(0.);
  float lengthMetres=min(1100.,distance);
  vec2 a=sunGrid(ro),b=sunGrid(ro+ray*lengthMetres);
  float sum=0.;
  float footprint=clamp(log2(1.+length(b)*52.)-2.,.22,1.9);
  for(int j=0;j<8;j++){
    float u=(float(j)+.5)/8.;
    sum+=1.-cloudShade(mix(a,b,u),footprint+u*.37);
  }
  float visible=sum*.125;
  float forward=pow(mu,6.)*.56+pow(mu,38.)*.69+pow(mu,245.)*.5;
  float air=1.-exp(-.00167*(lengthMetres-34.));
  float gain=.065*visible+.79*smoothstep(.16,.88,visible);
  float top=max(0.,ray.y);
  return cloudAir*air*gain*forward*smoothstep(.62,.85,mu)*(1.-.91*smoothstep(.12,.43,top));
}
`,Mt=1920,Nt=`vec3(groundWind.x,0.,groundWind.y)*23.`,Pt=`
vec2 rainAlongGround(vec2 cell){
  if(rainFront<.001||heightASL>=baseHeight)return vec2(0.);
  vec3 start=origin+flow+fieldBias+(baseHeight-heightASL)*skyAxis-(${Nt});
  vec3 leg=(sunAcross*cell.x+cross(skyAxis,sunAcross)*cell.y)*${2*Mt}.;
  float sum=0.,body=0.;
  for(int j=0;j<7;j++){
    float u=(float(j)+.5)/7.;
    vec3 p=start+leg*u;
    vec4 field=textureLod(weatherFieldMap,weatherUV(p),0.);
    float core=rainCell(field.a);
    vec2 wisps=cloudGrain(p/784.,.79);
    float streak=.36+.64*smoothstep(.22,.62,.65*wisps.g+.35*wisps.r);
    body=core*streak;
    sum+=body;
  }
  return vec2(body,1.-exp(-.000306*sum*length(leg)))*rainFront;
}
`,Ft=`
vec2 groundShower(vec3 leg){
  vec3 u=normalize(cloudAxisU);
  vec3 v=cross(vec3(0.,1.,0.),u);
  vec2 side=vec2(dot(leg,u),dot(leg,v));
  float m=length(side);
  vec2 uv=side*(.5/max(${Mt}.,m*1.013))+.5;
  return textureLod(cloudShadeMap,uv,.35).ba;
}
vec3 rainDistanceColour(vec3 horizon,float core,float air){
  return horizon*(vec3(.83,.848,.86)-vec3(.32,.288,.253)*core+.135*air);
}
`,It=`
vec3 showerLight(vec3 background,vec3 ray,float h,float mu,float reach,float clear){
  float wet=max(rainFront,.66*snowfall);
  if(wet<.001||reach<1.||heightASL>=baseHeight)return background;
  vec3 start=origin+flow+fieldBias;
  vec3 sweep=${Nt};
  float span=min(3350.,reach);
  float thickness=0.,shaft=0.;
  float behind=0.;
  // Keep the rays aligned with the column at the base. The last part
  // of the fall follows the low wind. Strong cores reach the earth and
  // weak wisps evaporate higher up. A continuous weight avoids popping
  // as the camera passes the toe of a shaft.
  for(int j=0;j<5;j++){
    float d=(float(j)+.5)*(.2*span);
    float below=-layerDepth*cloudLevel(d,h,heightASL);
    float fallen=clamp(below/baseHeight,0.,1.);
    vec3 p=start+ray*d+skyAxis*below-sweep*fallen;
    vec4 source=textureLod(weatherFieldMap,weatherUV(p),0.);
    float water=rainCell(source.a);
    float density=water*(.31+.69*smoothstep(.22,.96,water+source.r*.52-.32*fallen));
    float fades=smoothstep(.03,.46,water+.37-.53*fallen);
    float fade=smoothstep(64.,293.,d)*(1.-smoothstep(1530.,3450.,d));
    // wisps are stretched down the falling column, never painted in
    // screen coordinates. Integrate their contribution before tonemapping.
    vec2 wisps=cloudGrain((p+skyAxis*below*.077)/784.,clamp(d*.00064,0.,2.2));
    float strands=.24+1.01*smoothstep(.26,.64,.65*wisps.g+.35*wisps.r);
    float slice=density*fades*strands*fade;
    thickness+=slice;
    shaft+=slice*(1.-water);
    behind+=slice*smoothstep(250.,1700.,d);
  }
  float depth=wet*span*.000348*thickness;
  float light=shaft/max(.001,thickness),farAir=behind/max(.001,thickness);
  float rim=pow(max(0.,mu),7.)*sunPower();
  vec3 mist=horizonColor*(vec3(.39,.437,.48)+.46*farAir+.43*light);
  mist+=beamColour()*rim*(.17+.54*light);
  // Retain a cooler, almost opaque mass directly below dark cloud.
  float amount=(1.-exp(-depth))*(1.-.52*clear)*(1.-.77*haze);
  return mix(background,mist,amount);
}
`,Lt=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Rt=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`;function zt({volume:e=wt,intersection:t=Rt,shadow:n=At,curtain:r=It,column:i=Ft,beams:a=jt}={}){return`
precision highp float;
varying vec2 uvSky;
uniform mat4 cameraBasis;
uniform float aspect,tanFov,jitter;
uniform vec2 pixelSize,offset;
uniform int steps,mode,lightSteps;
uniform float sampleBudget;
${e}
${Tt}
${Ot}
${kt}
${r}
${n}
${i}
${a}
${t}
// Longer intervals near the horizon sample a prefiltered version of the
// volume. The close light taps are kept tight to recover the small lobes.
float sunlight(vec3 p,float h,float solarRise,float density){
  float tau=1.27*density;
  float d=6.4;
  for(int i=0;i<6;i++){
    if(i>=lightSteps)break;
    float y=h+d*solarRise/layerDepth;
    if(y>=1.||y<0.)break;
    float mass=cloudDensity(p+sunDir*d,y,float(i)*.445,i<2&&lightSteps>3);
    tau+=mass*(d*.835+6.);
    if(tau>126.)break;
    d=1.81*d+6.;
  }
  return .060*tau;
}
vec4 trace(vec3 ray){
  float h=dot(skyAxis,ray),mu=dot(sunDir,ray),sunCos=dot(solarDir,ray);
  if(mode==0&&h<-.075&&heightASL<baseHeight-90.)return vec4(horizonColor,12000.);
  vec2 bounds=cloudRange(heightASL,h,groundLimit(h));
  float halfPixel=pixelSize.y*tanFov*1.4;
  vec3 sky=skyLight(ray,h,sunCos,halfPixel);
  float trans=1.,distanceSum=0.;
  vec3 colour=vec3(0.);
  float span=bounds.y-bounds.x;
  float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+jitter);
  if(span>0.){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=(1.-.63*front)*(.92+.18*slope)*lightMix.x;
    float stepSize=span/float(steps);
    float distance=bounds.x+stepSize*(.054+.892*n);
    // At a grazing angle a step spans a long slanted segment. Keep
    // lateral detail when its footprint is still resolvable. The
    // resolved pixel spans twice a moving half-resolution sample grid.
    float lateral=halfPixel*(bounds.x+span*.245);
    // An additional integration sample at a cut must not change the
    // physical spectrum. The spatial LOD follows the nominal spacing.
    float spacing=span/sampleBudget;
    float filterLevel=clamp(log2(max(spacing/14.,lateral*.57))*.55,0.,2.77);
    float absorb=cloudExtinction();
    for(int i=0;i<128;i++){
      if(i>=steps||trans<.008)break;
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float density=cloudDensity(p,y,filterLevel,true);
      if(density>.002){
        float mass=1.-exp(-density*stepSize*absorb);
        float solarRise=slope+distance*(mu-h*slope)/airRadius;
        float lightDepth=sunlight(p,y,solarRise,density);
        float ceiling=lightSteps<4?density:cloudDensity(p+skyAxis*33.,y+33./layerDepth,.83,false);
        vec3 radiance=lightCloud(lightDepth,density,y,mu,front,sunGain,ceiling);
        if(charge>0.){
          vec3 strike=(p-flashPoint)*vec3(.003,.004,.003);
          radiance+=vec3(.59,.72,1.)*charge*(.032+3.3*exp(-dot(strike,strike)));
        }
        float air=exp(-distance*(.000059+.000086*front+.00112*haze+.000056*(1.-smoothstep(.023,.16,h))));
        radiance=mix(horizonColor*vec3(.58,.68,.87),radiance,air);
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      distance+=stepSize;
    }
  }
  colour+=sky*trans;
  float disk=glint(sunCos,${Et},max(.00053,halfPixel));
  vec3 core=mix(beamColour(),vec3(1.,.945,.755),.53);
  colour+=core*disk*sunPower()*21.*trans*smoothstep(.011,.09,trans);
  colour=showerLight(colour,ray,h,sunCos,bounds.x,trans);
  if(heightASL<baseHeight&&span>0.)colour+=sunWindow(origin,ray,bounds.x,mu);
  float aerial=(1.-smoothstep(-.046,.044,h))*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL));
  // The storm is viewed through the same low, wet valley as the distant
  // terrain. Integrate two exponential layers up to open sky. At grazing
  // angles the curvature of the atmosphere limits the effective path.
  float height=max(0.,heightASL-12.);
  float wetColumn=(.070*rainfall+.109*snowfall)*exp(-height/118.);
  float fogColumn=.315*haze*exp(-height/9.);
  float lowAir=wetColumn*inversesqrt(max(h,0.)*max(h,0.)+.0032)
    +fogColumn*inversesqrt(max(h,0.)*max(h,0.)+.00026);
  aerial=1.-(1.-aerial)*exp(-lowAir);
  colour=mix(colour,horizonColor,max(aerial,haze*.71));
  if(rainFront>.001&&h<.40&&heightASL<baseHeight){
    vec2 cell=groundShower(ray*min(2050.,bounds.x));
    vec3 mist=rainDistanceColour(horizonColor,cell.x,cell.y);
    float belt=(1.-smoothstep(.012,.39,h))*smoothstep(-.075,.026,h);
    colour=mix(colour,mist,belt*(.32*rainfall+.52*cell.y));
  }
  if(mode==1)colour=vec3(1.-trans);
  if(mode==2)colour=vec3(weatherAt(origin+ray*800.+flow));
  float depth=distanceSum+trans*12000.;
  return vec4(max(colour,vec3(0.)),depth);
}
void main(){
  vec2 screen=(uvSky+pixelSize*offset)*2.-1.;
  vec3 ray=normalize(mat3(cameraBasis)*vec3(screen*vec2(aspect,1.)*tanFov,-1.));
  gl_FragColor=trace(ray);
}`}var Bt=zt(),Vt=1344,Ht=1/(2*Vt),Ut=`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${wt}
${Tt}
${Pt}
void main(){
  vec2 uv=(uvSky-.5)*${2*Vt}.;
  vec3 plane=sunAcross*uv.x+sunVertical*uv.y;
  // The axis is the sunlight direction, so the linear term in the shell
  // intersection is constant across the whole map.
  float r=airRadius+heightASL;
  float b=dot(sunDir,skyAxis)*r;
  float d=b*b-dot(plane,plane)-2.*r*dot(skyAxis,plane);
  float nearD=d-(heightASL-baseHeight)*(r+airRadius+baseHeight);
  float farD=d-(heightASL-topHeight)*(r+airRadius+topHeight);
  vec2 rainPath=rainAlongGround(uvSky-.5);
  if(farD<=0.){gl_FragColor=vec4(0.,0.,rainPath);return;}
  float entry=sqrt(max(nearD,0.))-b;
  float stride=(sqrt(farD)-b-entry)/float(shadeTaps);
  float thick=0.;
  float extinction=cloudExtinction();
  float t=entry+.5*stride;
  for(int i=0;i<32;i++){
    if(i>=shadeTaps||thick>5.)break;
    float rise=sqrt((airRadius+baseHeight)*(airRadius+baseHeight)+(b+t)*(b+t)-nearD);
    float h=(rise-airRadius-baseHeight)/layerDepth;
    vec3 p=origin+plane+sunDir*t;
    float rho=cloudDensity(p,h,.62,true);
    thick+=rho*stride*extinction;
    t+=stride;
  }
  gl_FragColor=vec4(1.-exp(-thick),0.,rainPath);
}`;function Wt(e,{makePass:t,target:n}){let r=n({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:b,minFilter:f}),i=new O,a=new _(-1,1,1,-1,0,1),o=new c,s=new c,l=new c,u=new c,d=new c,p={cloudShadeMap:{value:r.texture},cloudAxisU:{value:new c},cloudAxisV:{value:new c},cloudCentre:{value:l},cloudStrength:{value:0},cloudAir:{value:new C}},m={value:16},h=t({...e,sunAcross:{value:o},sunVertical:{value:s},shadeTaps:m},Ut,Lt,`shadow`);i.add(h);let g=0,v=0,y=0,x=0,S=0,w=0,E=-1,D=null,k=null;return{uniforms:p,invalidate(){D=null},release(){r.dispose(),D=null},draw(t,n){let c=n===`high`?384:n===`low`?144:256,{origin:f,sunDir:h,skyAxis:_,cloud:b,flow:C,clock:O,snowfall:A,night:j,rainFront:M}=e;g++;let N=e.lightMix.value;p.cloudStrength.value=(1-j.value)*N.x*(.765+.099*b.value)+j.value*N.y*.46;let P=e.sunset.value,F=N.x*(1-j.value)*(1-.96*e.rainfall.value)*(1-.65*A.value)*(1-e.haze.value)*(1-.61*T.smoothstep(b.value,.55,.95));if(Dt(p.cloudAir.value,P,F),v&&r.width===c&&D===e.cloudNoise.value&&k===e.weatherFieldMap.value&&Math.abs(M.value-S)<.009&&Math.abs(b.value-y)<.006&&Math.abs(x-A.value)<.02&&Math.abs(w-P)<.009&&u.distanceToSquared(h.value)<3e-6&&d.distanceToSquared(C.value)<.52&&l.distanceToSquared(f.value)<.56&&Math.abs(O.value-E)<.185)return;w=P,l.copy(f.value),u.copy(h.value),o.crossVectors(_.value,u),o.lengthSq()<1e-6&&o.set(+(Math.abs(u.x)<.75),0,Math.abs(u.x)<.75?0:1).projectOnPlane(u),o.normalize(),s.crossVectors(u,o).normalize(),p.cloudAxisU.value.copy(o).multiplyScalar(Ht),p.cloudAxisV.value.copy(s).multiplyScalar(Ht);let I=1-T.smoothstep(Math.abs(u.dot(_.value)),.07,.42);m.value=n===`high`?26+Math.round(6*I):n===`low`?10+Math.round(4*I):17+Math.round(10*I),d.copy(C.value),y=b.value,E=O.value,x=A.value,S=M.value,r.setSize(c,c),t.setRenderTarget(r),t.render(i,a),v++,D=e.cloudNoise.value,k=e.weatherFieldMap.value},stats:()=>({width:r.width,taps:m.value,frames:g,writes:v}),dispose(){h.geometry.dispose(),h.material.dispose(),r.dispose()}}}var Gt=`
precision highp float;
varying vec2 uvSky;
uniform sampler2D presentFrame,previousFrame;
uniform mat3 toPrevious,previousBasis;
uniform int scaledView;
uniform vec3 moved;
uniform vec2 oldLens,pixelSize,offset,scale;
uniform vec4 oldOffset;
uniform float retention;
vec4 tap(vec2 p){
  return texture2D(presentFrame,scale*clamp(p,pixelSize*.5,1.-pixelSize*.5));
}
void main(){
  vec2 p=uvSky-offset*pixelSize;
  vec4 now=tap(p);
  vec2 ds=pixelSize*.5;
  vec3 a=tap(p+vec2(ds.x,ds.y)).rgb;
  vec3 b=tap(p+vec2(-ds.x,ds.y)).rgb;
  vec3 c=tap(p-vec2(ds.x,ds.y)).rgb;
  vec3 d=tap(p-vec2(-ds.x,ds.y)).rgb;
  vec3 mean=(a+b+c+d)*.25;
  if(retention<=0.){
    gl_FragColor=vec4(mix(now.rgb,mean,.38),now.a);
    return;
  }
  vec3 low=min(min(a,b),min(c,d));
  vec3 high=max(max(a,b),max(c,d));
  // The lens transform carries rotation exactly. Translation is correct
  // at the measured cloud depth and tends to zero against clear sky.
  vec3 ray=normalize(toPrevious*vec3(uvSky*2.-1.,-1.));
  // Extinction distance is in world metres, even under a scaled rig.
  if(scaledView!=0)ray/=length(previousBasis*ray);
  vec3 prev=ray*now.a+moved;
  vec2 q=.5+(oldLens*prev.xy+oldOffset.zw*prev.yx)/max(.01,-prev.z)-oldOffset.xy;
  vec2 margin=min(q,1.-q);
  if(prev.z>=0.||min(margin.x,margin.y)<=0.){
    gl_FragColor=now;
    return;
  }
  vec4 history=texture2D(previousFrame,q);
  vec3 span=high-low;
  vec3 guard=span*.43+.056*mean+.009;
  vec3 limited=clamp(history.rgb,low-guard,high+guard);
  vec2 local=fract(p/pixelSize)-.5;
  float contribution=1.-smoothstep(.0,.62,dot(local,local));
  float miss=length(limited-history.rgb)/(length(mean)+.14);
  float reuse=retention-.167*contribution;
  reuse*=1.-.81*smoothstep(.031,.28,miss);
  // Very bright sources such as the small solar disc do not follow the wind.
  reuse*=1.-.75*smoothstep(1.7,5.1,max(now.r,history.r));
  // Accumulate extinction depth as well. A faint edge must not
  // reveal a star for a single subpixel sample.
  float depth=mix(now.a,history.a,clamp(reuse,0.,.77));
  gl_FragColor=vec4(mix(now.rgb,limited,reuse),depth);
}`;function Kt(){let e=new s,t=new s,n=new s,r=0,i=!1,a=new s,l=new C,d=new c,f=new c,p=new c,m=new o,h=new c,g=new c,_=new u(0,0,0,0),v=new o,y=new w,b=new c,x=new w,S=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],T={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:y},oldLens:{value:m},oldOffset:{value:_},moved:{value:b},previousBasis:{value:new w},scaledView:{value:0},retention:{value:0},scale:{value:new o(1,1)}},E={first:0,reused:0,stationary:0,traced:[0,0]},D=-1,O=0,k=-1,A,j,M,N,P,F,I,L,R,z,B;function V(o,s,c,u,C){let w=B===C&&A===s.cloudNoise.value&&j===s.weatherFieldMap.value&&k===s.mode.value,V=s.clock.value-D,H=w?Math.max(d.distanceTo(s.sunDir.value),v.distanceTo(s.lightMix.value),Math.abs(s.cloud.value-M),Math.abs(s.night.value-P),Math.abs(s.sunset.value-F),Math.abs(s.haze.value-N),Math.abs((s.charge?.value??0)-r)*.8,Math.abs(s.rainfall.value-I),Math.abs(s.snowfall.value-L),Math.abs(s.rainFront.value-R),Math.abs(s.airSpeed.value-z)*.25):1/0,U=o.projectionMatrix.elements,W=a.elements,ee=Math.max(Math.abs(U[8]-W[8]),Math.abs(U[9]-W[9]),Math.abs(U[1]-W[1]),Math.abs(U[4]-W[4]));if(w&&V===0&&H===0&&p.equals(s.flow.value)&&l.equals(s.horizonColor.value)&&o.matrixWorld.equals(n)&&ee<1e-12&&Math.abs(U[0]-W[0])<1e-12&&Math.abs(U[5]-W[5])<1e-12)return E.stationary++,`hold`;g.setFromMatrixColumn(o.matrixWorld,2),o.scaled&&g.normalize();let G=w&&k===0&&V>0&&V<.19&&H<.058&&p.distanceToSquared(s.flow.value)<9&&f.distanceToSquared(s.origin.value)<36&&g.dot(h)>.925&&ee<.25&&Math.abs(U[5]/W[5]-1)<.13&&Math.abs(U[0]/W[0]-1)<.13;if(G){x.setFromMatrix4(t),e.multiplyMatrices(t,o.matrixWorld),y.setFromMatrix4(e),o.asymmetric&&y.multiply(o.rayBasis);let r=y.elements;for(let e=0;e<3;e++)r[e]/=U[0],r[3+e]/=U[5];m.set(W[0]*.5,W[5]*.5),_.set(W[8]*.5,W[9]*.5,W[4]*.5,W[1]*.5),T.scaledView.value=+!!i,i&&T.previousBasis.value.setFromMatrix4(n),b.copy(s.origin.value).sub(f).add(s.flow.value).sub(p).applyMatrix3(x),T.retention.value=Math.max(.56,.928-H*3.1-V*.43),s.offset.value.fromArray(S[O%4]),O++,s.jitter.value=O*.61803398875%1,E.reused++}else O=0,T.retention.value=0,s.offset.value.set(0,0),s.jitter.value=0,E.first++;let te=G?Math.ceil(c*.5):c,ne=G?Math.ceil(u*.5):u;return s.pixelSize.value.set(1/te,1/ne),T.scale.value.set(te/c,ne/u),E.traced[0]=te,E.traced[1]=ne,G?`motion`:`first`}function H(e,o,s){f.copy(o.origin.value),d.copy(o.sunDir.value),p.copy(o.flow.value),v.copy(o.lightMix.value),t.copy(e.matrixWorldInverse),h.copy(g),i=e.scaled,n.copy(e.matrixWorld),a.copy(e.projectionMatrix),l.copy(o.horizonColor.value),r=o.charge?.value??0,D=o.clock.value,k=o.mode.value,A=o.cloudNoise.value,j=o.weatherFieldMap.value,M=o.cloud.value,N=o.haze.value,P=o.night.value,F=o.sunset.value,I=o.rainfall.value,L=o.snowfall.value,R=o.rainFront.value,z=o.airSpeed.value,B=s}return{resolve:T,stats:E,prepare:V,save:H,invalidate:()=>{B=void 0}}}function qt(){let e={matrixWorld:new s,matrixWorldInverse:new s,projectionMatrix:new s,rayBasis:new w,asymmetric:!1,scaled:!1},t=new w,n=new s,r=new c,i=new w,a=new w,o=new c,l={value:new w},u={value:new w},d={value:new w},f={value:0};function p(s,c){e.projectionMatrix.copy(s.projectionMatrix);let p=e.projectionMatrix.elements,m=p[0],h=p[5],g=p[4],_=p[1],v=p[8],y=p[9];if(!Number.isFinite(m+h+v+y+g+_)||m<=0||h<=0||m*h<=g*_)throw RangeError(`Expected a finite perspective projection`);let b=i.setFromMatrix4(s.matrixWorld).determinant();if(!b||!Number.isFinite(b))throw RangeError(`Expected an invertible camera transform`);let x=Math.abs(b-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=x,x?e.matrixWorld.copy(s.matrixWorldInverse).invert():e.matrixWorld.copy(s.matrixWorld);let S=e.rayBasis;e.asymmetric=!!(v||y||g||_),e.asymmetric?S.set(m,g,v,_,h,y,0,0,1).invert().multiply(a.set(m,0,0,0,h,0,0,0,1)):S.identity(),x?(r.copy(c.skyAxis.value).applyMatrix3(i.setFromMatrix4(s.matrixWorldInverse)),o.copy(c.skyAxis.value).applyMatrix3(i.setFromMatrix4(e.matrixWorld).transpose())):(r.copy(c.skyAxis.value).transformDirection(s.matrixWorldInverse),o.copy(r));let{x:C,y:w,z:T}=r,{x:E,y:D,z:O}=o,k=O+E*S.elements[6]+D*S.elements[7]>0&&c.mode.value===0&&c.heightASL.value<217;k?(t.set(1-2*C*E,-2*C*D,-2*C*O,2*w*E,2*w*D-1,2*w*O,-2*T*E,-2*T*D,1-2*T*O),n.setFromMatrix3(t),x?n.invert():n.transpose(),e.matrixWorld.multiply(n),p[1]*=-1,p[4]*=-1,p[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let A=l.value.set(m*.5,p[4]*.5,(p[8]-1)*.5,p[1]*.5,h*.5,(p[9]-1)*.5,0,0,-1);if(f.value=x||e.asymmetric?1:0,f.value&&d.value.copy(A).invert().premultiply(i.setFromMatrix4(e.matrixWorld)),A.multiply(t),u.value.copy(A),c.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(u.value.multiply(S),k){let e=S.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}c.cameraBasis.value.multiply(n.setFromMatrix3(S))}return c.aspect.value=h/m,c.tanFov.value=1/h,e}return{projection:l,screen:u,skyToWorld:d,correctView:f,aim:p}}var Jt=`
 varying vec3 skyCoord;
 varying vec3 worldRay;
 uniform mat3 toSky;
 uniform float aspect,tanFov;
 void main(){
   vec3 ray=vec3(position.xy*vec2(aspect,1.)*tanFov,-1.);
   skyCoord=toSky*ray;
   worldRay=transpose(mat3(viewMatrix))*ray;
   #ifdef USE_REVERSED_DEPTH_BUFFER
     gl_Position=vec4(position.xy,0.,1.);
   #else
     gl_Position=vec4(position.xy,1.,1.);
   #endif
 }`,Yt=`
 varying vec3 skyCoord,worldRay;
 uniform sampler2D skyTexture;
 uniform vec3 horizonColor,skyAxis;
 uniform float night,haze;
 uniform int mode;
 uniform mat3 skyToWorld;
 uniform int correctView;
 // Evaluate pin lights at the actual screen resolution, outside the
 // moving history of the clouds. Pixel footprint controls both the
 // radius and the total energy of an unresolved point.
 vec3 starlight(vec3 ray){
   vec3 grid=ray*78.;
   vec3 cell=floor(grid);
   vec3 p=fract(cell*vec3(.1031,.11369,.13787));
   p+=dot(p,p.yxz+33.33);
   vec3 seed=fract((p.xxy+p.yxx)*p.zyx);
   vec3 d=grid-cell-.26-.48*seed;
   float axial=dot(d,ray);
   float dsq=dot(d,d);
   float fall=(1.-smoothstep(.0064,.018,axial*axial))*(1.-smoothstep(.026,.06,dsq));
   float size=.045+.039*seed.z;
   vec3 dx=dFdx(grid),dy=dFdy(grid);
   float spread=size*size+.125*(dot(dx,dx)+dot(dy,dy));
   float k=exp2(-max(0.,dsq-axial*axial)/spread)*size*size/spread;
   float lum=seed.y*seed.y;
   return mix(vec3(.62,.78,1.),vec3(1.,.79,.52),seed.x)*k*fall*lum*lum*1.72;
 }
 void main(){
   vec2 p=skyCoord.xy/max(.0001,skyCoord.z);
   vec4 sky=texture2D(skyTexture,p);
   vec3 radiance=sky.rgb;
   if(night>.61&&mode==0){
     vec3 r=normalize(worldRay);
     if(correctView!=0)r=normalize(skyToWorld*skyCoord);
     float clear=clamp((sky.a-2350.)/9650.,0.,1.)*smoothstep(.054,.26,dot(r,skyAxis));
     float dark=1.-smoothstep(.017,.153,dot(sky.rgb,vec3(.213,.715,.072)));
     radiance+=starlight(r)*clear*smoothstep(.67,.996,night)*dark*(1.-haze);
   }
   vec2 edge=min(p,1.-p);
   if(skyCoord.z<=0.||min(edge.x,edge.y)<0.)radiance=horizonColor;
   gl_FragColor=vec4(radiance,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,Xt={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function Zt(e,n,r=Lt){let i=new A({depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:r,fragmentShader:n}),a=new l(new t(2,2),i);return a.frustumCulled=!1,a}var Qt=e=>new a(1,1,e);function $t(e){let t=new u,n=new u,r=new u,i=new u,a,o,s,c;function l(l){if(a=o=s=!1,c=e.getScissorTest?.()??!1,!e.isWebGLRenderer){c&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(i),a=!i.equals(l?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=l?.scissor??i.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();o=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(l&&c!==l.scissorTest){let t=e.getContext();s=t.isEnabled(t.SCISSOR_TEST)===c}}function d(){a&&e.setViewport(t),o&&e.setScissor(n),(s||!e.isWebGLRenderer&&c)&&e.setScissorTest(c)}return{save:l,restore:d}}function en(e,t,n,r,a,l=null){let u=l?.makePass??Zt,d=()=>(l?.target??Qt)({type:i,depthBuffer:!1,stencilBuffer:!1}),f=xt(a);l||_t(n,f.volume.value);let p={clearDay:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:r.sunDir,moonDir:{value:new c(.45,.65,-.5).normalize()},lightMix:{value:new o(1,0)},...r,weatherFieldMap:{value:f.coverage},cloudNoise:f.volume,daylightAir:f.daylight,origin:{value:new c},skyAxis:{value:new c},heightASL:{value:0},updraft:{value:new c},cameraBasis:{value:new s},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new o},offset:{value:new o}},m=Wt(p,{makePass:u,target:l?.target??Qt});Object.assign(p,m.uniforms);let h=d(),g=new O,v=new _(-1,1,1,-1,0,1),y=u(p,Bt,Lt,`trace`);g.add(y);let b=Kt(),x=new O,S=u({...b.resolve,pixelSize:p.pixelSize,offset:p.offset},Gt,Lt,`resolve`);x.add(S);let C=d(),w=d();b.resolve.presentFrame.value=h.texture;let T=qt(),E={skyTexture:{value:h.texture},toSky:T.projection,waterHorizon:p.horizonColor},D=u({...E,toSky:T.screen,skyToWorld:T.skyToWorld,correctView:T.correctView,aspect:p.aspect,tanFov:p.tanFov,horizonColor:p.horizonColor,night:p.night,haze:p.haze,mode:p.mode,skyAxis:p.skyAxis},Yt,Jt,`display`);D.name=`AllWeatherJS · Sky`,D.renderOrder=1e3,D.material.depthTest=!0,D.raycast=()=>{},e.add(D);let k=$t(n),A=()=>{b.invalidate(),m.invalidate()},j=l?null:n.domElement;return j?.addEventListener(`webglcontextrestored`,A),{uniforms:p,sky:D,shadow:m,reflection:E,invalidateHistory(e=!1){A(),e&&(m.release(),C.dispose(),w.dispose())},setCamera(e){t!==e&&(t=e,A())},render(e=`medium`){let r=Xt[e]??Xt.medium,i=l?.maxTextureSize??n.capabilities.maxTextureSize;t.updateWorldMatrix(!0,!1),p.origin.value.setFromMatrixPosition(t.matrixWorld),p.skyAxis.value.set(0,1,0),p.heightASL.value=p.origin.value.y;let a=T.aim(t,p),o=p.aspect.value,s=Math.abs(t.aspect-o)<1e-10?t.aspect:o,c=Math.max(1,Math.floor(Math.min(r.height*Math.min(1,Math.sqrt(2.4/s)),i/s))),u=Math.min(i,Math.max(1,Math.round(c*s))),d=p.airTravel.value;p.updraft.value.set(76*Math.sin(d*.013),48*Math.sin(d*.017),-59*Math.sin(d*.021));let f=c*65536+u,_=b.prepare(a,p,u,c,f);if(_===`hold`)return;h.setSize(u,c),C.setSize(u,c),w.setSize(u,c),h.viewport.set(0,0,...b.stats.traced),p.steps.value=_===`first`?Math.round(r.steps*1.5):r.steps,p.sampleBudget.value=r.steps,p.lightSteps.value=r.lights,b.resolve.previousFrame.value=_===`first`?null:C.texture;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.xr.enabled,j=n.getMRT?.();k.save(y),n.xr.enabled=!1;try{j&&n.setMRT(null),m.draw(n,e),n.setRenderTarget(h),n.render(g,v),n.setRenderTarget(w),n.render(x,v),[C,w]=[w,C],E.skyTexture.value=C.texture,b.save(a,p,f)}catch(e){throw A(),e}finally{n.xr.enabled=O,j&&n.setMRT(j),n.setRenderTarget(y,S,D),k.restore()}},stats:()=>({cloudTarget:[h.width,h.height],primarySteps:p.steps.value,lightSamples:p.lightSteps.value,layers:2,integration:`world-space volumetric cumulus and high cirrus`,noiseResolution:f.volume.value?.image.width,shadow:m.stats(),history:b.stats}),dispose(){j?.removeEventListener(`webglcontextrestored`,A),D.removeFromParent(),t=null;for(let e of[y,S,D])e.geometry.dispose(),e.material.dispose();h.dispose(),C.dispose(),w.dispose(),m.dispose(),f.dispose()}}}var tn=()=>({value:new c}),nn=()=>({value:new C}),rn=()=>({value:0}),an=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function on(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function sn(){return{cloud:rn(),clock:rn(),sunset:rn(),night:rn(),haze:rn(),charge:rn(),airTravel:rn(),groundWind:{value:new o},horizonColor:nn(),airSun:nn(),solarDir:tn(),sunDir:tn(),flow:tn(),flashPoint:tn()}}function cn(e,t){e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),e.airSun.value.copy(t.tint),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.clearDay.value=Math.max(0,1-t.clouds*1.9),e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),e.charge.value=t.charge,e.flashPoint.value.copy(t.flash)}async function ln({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i}={}){if(!e?.isScene||!an(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);on(r);let a=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await L(async()=>{let{createSkyBackend:e}=await import(`./gpu-CnNfsqjB.js`);return{createSkyBackend:e}},__vite__mapDeps([6,2,1,3]),import.meta.url);a=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i??=await mt(),ft(i);let o=en(e,n,t,sn(),i,a),s;return{sky:o.sky,shadowUniforms:o.shadow.uniforms,reflection:o.reflection,invalidateHistory(e){o?.invalidateHistory(e?.releaseTargets===!0)},stats(){return o?o.stats():s},setCamera(e){if(!o)throw Error(`Sky already disposed`);if(!an(e))throw TypeError(`Expected a PerspectiveCamera`);o.setCamera(e)},update(e,t=r){if(!o)throw Error(`Sky already disposed`);on(t),cn(o.uniforms,e),o.render(t)},dispose(){if(!o)return;s=o.stats();let e=o;o=null,e.dispose()}}}var un=Object.freeze({low:Object.freeze({rain:640,snow:440,impacts:80,radius:13,groundRadius:6}),medium:Object.freeze({rain:1480,snow:1100,impacts:160,radius:17,groundRadius:8}),high:Object.freeze({rain:2700,snow:2100,impacts:280,radius:21,groundRadius:10})}),dn=(e,t=1)=>Math.min(t,Math.max(0,e)),fn=(e,t)=>e-Math.floor(e/t)*t,pn=2*Math.PI,mn=()=>0,hn=[`summer`,`spring`,`autumn`,`winter`];function gn(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function _n(e,t,n,r){let i=0;return{slots:Array.from({length:e},(e,a)=>{let o=t^Math.imul(a+1,2654435761),s=gn(o),c=r?r[0]+(r[1]-r[0])*s:n?.018+.044*s:.004+.007*s,l=r?9.65-10.3*Math.exp(-600*c):n?.68+.97*s:10.8+8.2*s;return i+=l,{key:o,cycle:0,hidden:!1,x:0,y:0,z:0,vx:0,vz:0,alpha:0,angle:0,phase:pn*gn(o+1),size:c,speed:l,diameter:r||n?c:.3*c,drag:n?.77+.22*gn(o+2):.49+.26*(1-s)}}),count:0,snow:n,meanSpeed:i/e}}function vn(){return{x:0,y:0,z:0,age:0,life:0,size:0,snow:!1,dx:0,dz:0,slopeX:0,slopeZ:0,wetness:0,angle:0,margin:0}}function K(e,t=0){if(e===void 0)return t;if(!Number.isFinite(e))throw TypeError(`Expected finite precipitation controls`);return e}function yn({quality:e=`medium`,seed:t=1,groundAt:n=mn,roofAt:r,volume:i,receiver:a,rainDensity:o=1,snowDensity:s=1,dropDiameters:c}={}){if(!Object.hasOwn(un,e))throw RangeError(`Unknown precipitation quality`);if(!Number.isInteger(t))throw TypeError(`The precipitation seed must be an integer`);if(typeof n!=`function`||r!=null&&typeof r!=`function`)throw TypeError(`Supply height sampling functions`);if(!Number.isFinite(o)||o<=0||o>6)throw RangeError(`Expected rainDensity in (0, 6]`);if(!Number.isFinite(s)||s<=0||s>6)throw RangeError(`Expected snowDensity in (0, 6]`);if(c!==void 0&&(!Array.isArray(c)||c.length!==2||!Number.isFinite(c[0])||!Number.isFinite(c[1])||c[0]<2e-4||c[1]>.006||c[0]>c[1]))throw RangeError(`Expected [min, max] drop diameters in metres, within 0.2–6 mm`);let l=un[e],u=o===1&&s===1?l:Object.freeze({...l,rain:Math.ceil(l.rain*o),snow:Math.ceil(l.snow*s)});if(a!==void 0&&typeof a?.intercept!=`function`)throw TypeError(`Expected a precipitation receiver with intercept()`);if(i!==void 0&&(!i||typeof i!=`object`||Array.isArray(i)))throw TypeError(`Expected a precipitation volume`);let d=K(i?.radius,u.radius),f=d*2,p=K(i?.above,10),m=K(i?.below,6),h=p+m;if(d<=0||p<=0||m<=0||!Number.isFinite(f*f+h))throw RangeError(`Volume dimensions must be positive finite metres`);let g=Math.min(d,u.groundRadius)**2,_=Math.PI*g/(f*f*h),v=Math.min(1.25,m*5/24),y=Math.min(2,p/5),b=Math.min(1,d/u.radius)**2,x=.065*b,S=.95*b,C=_n(u.rain,t,!1,c),w=c?C.meanSpeed:14.9,T=_n(u.snow,t^1370327389,!0),E=Array.from({length:u.impacts},vn),D={quality:e,budget:u,rain:0,snow:0,impacts:0,intercepted:0,received:0,groundSamples:0,roofSamples:0},O,k,A,j,M,N,P,F,I,L=1;function R(e,t){if(n===mn)return 0;D.groundSamples++;let r=n(e,t);if(!Number.isFinite(r))throw TypeError(`groundAt must return a finite height`);return r}function z(e,t){if(!r)return-1/0;D.roofSamples++;let n=r(e,t);if(n===null)return-1/0;if(!Number.isFinite(n))throw TypeError(`roofAt must return a finite height or null`);return n}function B(e,t,n,i){return r&&(z(e,n)>t||z(e-i,n-i)>t||z(e+i,n-i)>t||z(e-i,n+i)>t||z(e+i,n+i)>t)}function V(e,t,n,r){if(D.impacts>=E.length||L<1&&gn(e.key+Math.imul(e.cycle,1791398085)+10)>=L)return;let i=e.key^e.cycle,a=t?I?.35:.23:.29+.19*gn(i+7),o=Math.max(0,(n-e.y)/e.speed);if(o>=a||o>r+.04)return;let s=e.x-e.vx*o,c=e.z-e.vz*o;if((s-k)**2+(c-j)**2>g)return;let l=R(s,c),u=.65+.55*gn(i+9),d=Math.max(.105,u*(t?.086:.1035+.13*F));if(Math.abs(l-n)>.16||B(s,l,c,d))return;let f=R(s-d,c),p=R(s+d,c),m=R(s,c-d),h=R(s,c+d);if(Math.max(Math.abs(p-f),Math.abs(h-m))>1.7*d||Math.max(Math.abs(f+p-2*l),Math.abs(m+h-2*l))>.038)return;let _=E[D.impacts++];_.x=s,_.y=l,_.z=c,_.slopeX=(p-f)/(2*d),_.slopeZ=(h-m)/(2*d),_.age=o,_.life=a,_.snow=t,_.angle=gn(i+8)*pn,_.size=u,_.margin=d,_.dx=_.dz=0,_.wetness=F}function H(e){let t=0;for(let n=0;n<D.impacts;n++){let r=E[n];if(r.age+=e,r.age>=r.life||(r.x-k)**2+(r.z-j)**2>g)continue;let i=(r.snow?.095:r.age<.146?.035:0)*e;r.dx+=M*i,r.dz+=N*i;let a=r.margin+Math.max(Math.abs(r.dx),Math.abs(r.dz));B(r.x,r.y,r.z,a)||Math.abs(R(r.x,r.z)-r.y)>.03||(E[n]=E[t],E[t++]=r)}D.impacts=t}function U(e,t,n,r,i){let o=e.x-e.vx*t,s=e.y+e.speed*t,c=e.z-e.vz*t,l=Math.max(r,i);if(s<=l)return!1;let u=e.y>=l?1:(s-l)/(e.speed*t);if(e.y<=n){let t=s-R(o,c);if(t<=0)return!1;u=Math.min(u,t/(t+(n-e.y)))}return a.intercept(o,s,c,o+e.vx*t*u,s-e.speed*t*u,c+e.vz*t*u,.5*e.diameter,u)?(D.received++,D.intercepted++,!0):!1}function W(e,t,n,r){let i=Math.min(8,Math.ceil(Math.max(Math.abs(e.vx),Math.abs(e.vz))*n/.25));for(let a=1;a<i;a++){let o=n*a/i;if(e.y+e.speed*o>=r&&t+e.speed*o<=z(e.x-e.vx*o,e.z-e.vz*o))return D.intercepted++,!0}return!1}function ee(e,t,n,r,i,o){if(e.y+e.speed*n<i||o&&W(e,e.y-(t?.5*e.size:0),n,i))return;let s=z(e.x,e.z),c=R(e.x,e.z);a&&!t&&r&&U(e,n,c,s,i)||(s>=i&&s>c?D.intercepted++:r&&c>=i&&V(e,t,c,n))}function G(e,t,n,o){let{slots:s,snow:c}=e,l=t*s.length,u=o?0:e.count;e.count=l<.5?0:Math.ceil(l);let p=A-m,g=d*d,_=O*(c?1.71:1.04),b=P*.045,C=Math.max(Math.abs(M),Math.abs(N))*(1+b),w=r&&(c?C*.99+.17:C*.75)*n>.25,T=0;for(let t=0;t<e.count;t++){let e=s[t],r=t>=u;e.alpha=0;let o=e.phase+_,m=b?e.drag*(1+b*Math.sin(o)):e.drag;e.vx=M*m,e.vz=N*m,c&&(e.vx+=.17*Math.cos(o),e.vz+=.13*Math.sin(o*1.31),e.angle=o*.71),r?(e.y=p+fn(h*gn(e.key+3)-O*e.speed,h),e.cycle=Math.floor(O*e.speed/h),e.hidden=!1):(e.x+=e.vx*n,e.z+=e.vz*n,e.y-=e.speed*n);let C=r||e.y<p||e.y>=p+h;if(C){r||((i||a)&&!e.hidden&&n>0&&e.y<p&&ee(e,c,n,t+1<=l,p,w),e.y=p+fn(e.y-p,h),e.cycle++,e.hidden=!1);let o=e.key^Math.imul(e.cycle,2246822507);e.x=k+f*(gn(o+4)-.5),e.z=j+f*(gn(o+5)-.5)}let E=e.x-k,P=e.z-j;if((Math.abs(E)>d||Math.abs(P)>d)&&(E=fn(E+d,f)-d,P=fn(P+d,f)-d,e.x=k+E,e.z=j+P,e.hidden=!1,C=!0),e.hidden)continue;let F=e.y-(c?.5*e.size:0);if(w&&!C&&W(e,F,n,p)){e.hidden=!0;continue}let I=z(e.x,e.z),L=R(e.x,e.z);if(a&&!c&&!C&&t+1<=l&&n>0&&U(e,n,L,I,p)){e.hidden=!0;continue}if(e.y<=L||F<=I){e.hidden=!0,I>L?D.intercepted++:t+1<=l&&V(e,c,L,r?.5:n);continue}let B=e.y-A,H=E*E+P*P;if(H>=g)continue;let G=dn((g-H)/(.47*d*d))*dn((e.y-p)/v)*dn((p+h-e.y)/y)*dn((H+B*B-x)/S);G&&(e.alpha=G*Math.min(1,l-t),T++)}return T}function te(e,t={},n){let r=K(e.x,NaN),a=K(e.y,NaN),o=K(e.z,NaN);if(!Number.isFinite(r+a+o))throw TypeError(`Expected a finite eye position`);let s=K(t.time,(O??0)+K(n)),c=K(n,O===void 0?0:s-O),l=O===void 0||c<0||c>.25||s<O||Math.abs(s-O-c)>.5||(r-k)**2+(o-j)**2>d**2||Math.abs(a-A)>h/2;M=K(t.windX),N=K(t.windZ),P=dn(K(t.wind),2);let f=dn(K(t.rain)),p=dn(K(t.snow));F=dn(K(t.wetness,f));let m=typeof t.season==`string`?hn.indexOf(t.season):K(t.season);if(!Number.isInteger(m)||!hn[m])throw RangeError(`Unknown season`);if(I=m===3,i){let e=_*(f*u.rain*w*.385+p*u.snow*1.165*(I?.35:.23));L=e>0?Math.min(1,.84*u.impacts/e):1}return O=s,k=r,A=a,j=o,D.groundSamples=D.roofSamples=D.intercepted=D.received=0,l?D.impacts=0:H(c),D.rain=G(C,f,c,l),D.snow=G(T,p,c,l),D}return{rain:C,snow:T,impacts:E,update:te,stats:D}}var bn=e=>Math.min(1,Math.max(0,e)),xn=e=>Math.exp(-e*e);function Sn(e,t=!1){let r=e===`rain`?16:64,i=new Uint8Array(r*64*4),a=0;for(let n=0;n<64;n++)for(let o=0;o<r;o++){let s=(2*o+1)/r-1,c=(2*n+1)/64-1,l=Math.hypot(s,c),u=Math.atan2(c,s),d=0,f=1;if(e===`rain`){let e=.5*(c+1);d=t?xn(s*(2.14+e*.61))*Math.sin(Math.PI*e)**.82*(1-.39*e):xn(s*(1.66+e))*bn(e*18)*(1-e**1.6)}else if(e===`snow`)d=bn((.84+.09*Math.sin(6*u)+.05*Math.cos(9*u)-l)*2.8)*xn(l*1.22);else if(e===`ring`){let e=l+.011*Math.cos(u*5)+.007*Math.sin(u*9),t=xn((e-.82)*24),n=xn((e-.72)*15);d=(t+.59*n+.26*xn((e-.46)*18))*(.77+.23*Math.cos(2*u+.8)),f=1-.91*n}else{for(let e=-3;e<=3;e++){let t=.46+.35*Math.sin(8.9*e+4),n=e*(.18+.09*c);d+=xn((s-n)*21)*(xn((c-t)*11)+.73*xn((c-t+.42)*3.2))}d+=.5*xn(s*2)*xn((c+.7)*6)}i[a++]=Math.round(228*f),i[a++]=Math.round(242*f),i[a++]=Math.round(255*f),i[a++]=Math.round(255*bn(d))}let o=new n(i,r,64);return o.magFilter=M,o.minFilter=f,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Cn(n,i,a,o){let s=new t(1,1),c=new e(new Float32Array(a*4).fill(1),4);s.setAttribute(`color`,c.setUsage(r));let l=new d({map:Sn(i),vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),u=new D(s,l,a);u.name=`Precipitation `+i,u.renderOrder=o,u.visible=u.frustumCulled=!1,u.raycast=()=>{},u.instanceMatrix.setUsage(r),u.count=0,n.add(u);function f(e,t,n,r){let i=u.count++,a=u.instanceMatrix.array,o=i*16;a[o]=t.x,a[o+1]=t.y,a[o+2]=t.z,a[o+4]=n.x,a[o+5]=n.y,a[o+6]=n.z,a[o+8]=t.y*n.z-t.z*n.y,a[o+9]=t.z*n.x-t.x*n.z,a[o+10]=t.x*n.y-t.y*n.x,a[o+12]=e.x,a[o+13]=e.y,a[o+14]=e.z,c.array[4*i+3]=r}function p(){if(u.visible=u.count>0,u.visible)for(let e of[u.instanceMatrix,c])e.clearUpdateRanges(),e.addUpdateRange(0,u.count*e.itemSize),e.needsUpdate=!0;return+!!u.visible}function m(){u.removeFromParent(),u.dispose(),l.map.dispose(),l.dispose(),s.dispose()}return{mesh:u,draw:f,finish:p,dispose:m}}function wn(e,t){let{x:n,z:r}=t,i=t.size*(.1035+.13*t.wetness);if(!e(n,r,i))return!1;let a=i*(Math.SQRT2-1);return e(n-i,r-a,0)&&e(n-i,r+a,0)&&e(n+i,r-a,0)&&e(n+i,r+a,0)&&e(n-a,r-i,0)&&e(n+a,r-i,0)&&e(n-a,r+i,0)&&e(n+a,r+i,0)}function Tn({scene:e,quality:t,seed:n,groundAt:r,roofAt:i,volume:a,exposure:o=.015,ringAt:l,receiver:u,rainDensity:d,snowDensity:f,dropDiameters:p}={}){if(!e?.isObject3D)throw TypeError(`Supply a Three.js scene or world-space group`);if(!Number.isFinite(o)||o<=0)throw RangeError(`Expected positive exposure in seconds`);if(l!==void 0&&typeof l!=`function`)throw TypeError(`Expected a ringAt function`);let m=yn({quality:t,seed:n,groundAt:r,roofAt:i,volume:a,receiver:u,rainDensity:d,snowDensity:f,dropDiameters:p}),{budget:h}=m.stats,_=new k;_.name=`AllWeatherJS precipitation`;let v=Cn(_,`ring`,h.impacts,1),y=Cn(_,`splash`,h.impacts,2),b=Cn(_,`snow`,h.snow+h.impacts,3),S=Cn(_,`rain`,h.rain,3),C=S.mesh.material,w=C.map,T,E=[v,y,b,S];e.add(_);let D={...m.stats,rings:0,splashes:0,powder:0,draws:0},O=new c,A=new c,j=new c,M=new c,N=new c,P=new c,F=new c,I=new s,L=new g,R=new x,z=R.center,B=!1,V,H,U,W,ee,G;function te(e){return Math.min(W*e/V,U*Math.abs(1-e/H))}function ne(e){R.radius=.21;for(let t=0;t<m.rain.count;t++){let n=m.rain.slots[t];if(n.alpha&&(P.set(-n.vx,n.speed,-n.vz).multiplyScalar(G),G>.015&&(R.radius=.5*P.length()+.015),z.set(n.x,n.y,n.z).addScaledVector(P,.5),L.intersectsSphere(R))){if(F.subVectors(O,z),N.crossVectors(P,F),N.lengthSq()<1e-10&&N.copy(A),e){let e=F.dot(M);if(e<=0)continue;let t=n.diameter,r=te(e),i=e/V,a=Math.max(2.15*i,Math.sqrt(t*t+1.32*r*r)),o=P.length(),s=1+.83*r/o,c=.58+.31*Math.cos(n.phase+.78*n.y)+.11*Math.sin(2.3*n.phase),l=bn(1-t/(1.72*i)),u=(t/a)**.74*(1+2.45*l)/s,d=1/(1+e*.063);N.setLength(a),P.multiplyScalar(s),S.draw(z,N,P,bn(n.alpha*ee*(.15+.72*c)*u*d))}else{let e=Math.max(n.size,F.length()*.00135);N.setLength(e),S.draw(z,N,P,n.alpha*.57*Math.sqrt(n.size/e))}}}R.radius=.08;for(let t=0;t<m.snow.count;t++){let n=m.snow.slots[t];if(!n.alpha||(z.set(n.x,n.y,n.z),!L.intersectsSphere(R)))continue;let r=n.size,i=n.alpha*.88;if(e){let e=F.subVectors(O,z).dot(M);if(e<=0)continue;let t=r*.5,n=te(e);r=Math.sqrt(t*t+n*n),i*=t*t/(r*r)*Math.min(1,ee)}let a=r*Math.cos(n.angle),o=r*Math.sin(n.angle);N.copy(A).multiplyScalar(a).addScaledVector(j,o),P.copy(j).multiplyScalar(a).addScaledVector(A,-o),b.draw(z,N,P,i)}}function re(e){R.radius=.3;for(let t=0;t<m.stats.impacts;t++){let n=m.impacts[t];if(z.set(n.x,n.y+.012,n.z),!L.intersectsSphere(R))continue;let r=n.age/n.life,i=n.dx*n.slopeX+n.dz*n.slopeZ;if(n.snow){let e=n.size*(.047+r*.125);z.x+=n.dx,z.y+=i+.041*Math.sin(r*Math.PI),z.z+=n.dz,N.copy(A).multiplyScalar(e),P.copy(j).multiplyScalar(e*.47),b.draw(z,N,P,.34*(1-r)**2*(1-.67*n.wetness)),D.powder++;continue}if(n.wetness>.03&&(!l||wn(l,n))){let e=n.size*(.047+(.16+.26*n.wetness)*(1-(1-r)**2)),t=e*Math.cos(n.angle),i=e*Math.sin(n.angle);N.set(t,n.slopeX*t+n.slopeZ*i,i),P.set(i,n.slopeX*i-n.slopeZ*t,-t),v.draw(z,N,P,.65*n.wetness*(1-r)**1.55)}let a=n.age/.146;if(a<1){let t=e?.34+.14*Math.sin(n.angle):1,r=(.038+Math.sin(Math.PI*a)*.107)*n.size*t;z.x+=n.dx,z.y+=i+r*.42,z.z+=n.dz,N.copy(A).multiplyScalar(n.size*(.055+.148*a)*t),P.copy(j).multiplyScalar(r),y.draw(z,N,P,(e?.44*ee:.78)*(1-a))}}}function ie(e,t,n,r){if(B)return D;if(!e?.isCamera)throw TypeError(`Supply a Three.js camera`);if(e.getWorldPosition(O),G=r?.exposure??o,!Number.isFinite(G)||G<=0)throw RangeError(`Expected positive exposure in seconds`);if(r){let{height:n,maxRadius:i}=r;if(H=r.focus,U=r.aperture,!e.isPerspectiveCamera||![n,i,H,U].every(Number.isFinite)||n<=0||i<0||H<=0||U<0)throw RangeError(`Expected perspective optics with positive height and focus, nonnegative aperture and maxRadius`);V=.5*n*Math.abs(e.projectionMatrix.elements[5]),W=2*i,M.setFromMatrixColumn(e.matrixWorld,2).normalize(),ee=.17+.83*(t?.daylight??1)+.48*(t?.charge??0)}C.map=r?T??=Sn(`rain`,!0):w;let i=m.update(O,t,n);for(let e of E)e.mesh.count=0;A.setFromMatrixColumn(e.matrixWorld,0).normalize(),j.setFromMatrixColumn(e.matrixWorld,1).normalize(),I.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),L.setFromProjectionMatrix(I,e.coordinateSystem,e.reversedDepth),D.powder=D.draws=0,ne(!!r),re(!!r);for(let e of E)D.draws+=e.finish();return D.rain=S.mesh.count,D.snow=b.mesh.count-D.powder,D.rings=v.mesh.count,D.splashes=y.mesh.count,D.impacts=i.impacts,D.groundSamples=i.groundSamples,D.roofSamples=i.roofSamples,D.intercepted=i.intercepted,D.received=i.received,D}function ae(){if(!B){B=!0,_.removeFromParent(),C.map=w,T?.dispose();for(let e of E)e.dispose();for(let e of Object.keys(D))typeof D[e]==`number`&&(D[e]=0)}}return{group:_,update:ie,stats:D,dispose:ae}}var En=new WeakMap,Dn=[`summer`,`spring`,`autumn`,`winter`],On=[`rain`,`wind`,`storm`,`snow`,`shelter`,`drips`,`gutter`,`season`],kn=`allweather-sound-v1`;function An(e,t=0,n=1){if(!Number.isFinite(e))throw TypeError(`Expected a finite sound control`);return Math.max(t,Math.min(n,e))}function jn(e,t){if(e===`season`){let e=typeof t==`string`?Dn.indexOf(t):t;if(!Number.isInteger(e)||!Dn[e])throw RangeError(`Unknown season`);return e}return t===null&&(e===`drips`||e===`gutter`)?null:An(t)}function Mn(e,t){let n=En.get(e);return n||(n=e.audioWorklet.addModule(t).catch(t=>{throw En.delete(e),t}),En.set(e,n)),n}function Nn(e,{seed:t=1,volume:n=.7,destination:r=e?.destination,workletURL:i=new URL(``+new URL(`sound-dsp-CBOhOyZ9.js`,import.meta.url).href,``+import.meta.url)}={}){if(!e||!r)throw TypeError(`Supply an audio context and destination`);if(!Number.isInteger(t))throw TypeError(`The weather seed must be an integer`);n=An(n);let a={rain:0,wind:0,storm:0,snow:0,shelter:0,drips:null,gutter:null,season:0},o={...a},s,c,l,u=!1,d=!1,f=[];function p(e={}){if(u)return;let t=!1;for(let n of On){let r=e[n];o[n]=r===void 0?a[n]:jn(n,r),a[n]!==o[n]&&(t=!0)}t&&(Object.assign(a,o),s&&s.port.postMessage({weather:a}))}async function m(o){if(u)throw Error(`This weather sound has been disposed`);if(e.state===`closed`)throw Error(`The audio context is closed`);if(e.state!==`running`&&!e.startRendering)throw Error(`Resume your AudioContext from the play gesture first`);if(!e.audioWorklet||typeof AudioWorkletNode>`u`)throw Error(`Weather sound needs AudioWorklet on HTTPS or localhost`);if(p(o),s)return!0;if(l)return l;let m=Mn(e,i).then(()=>{if(l!==m||u)return!1;let i=new AudioWorkletNode(e,kn,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{seed:t,state:a}}),o=e.createGain();o.gain.value=d?0:n;try{i.connect(o),o.connect(r)}catch(e){throw h(i,o),e}return s=i,c=o,i.onprocessorerror=()=>{s===i&&g()},i.port.onmessage=()=>{s===i&&f.shift()?.(!0)},!0}).finally(()=>{l===m&&(l=void 0)});return l=m,m}function h(e,t){e.onprocessorerror=null,e.port.onmessage=null,e.port.postMessage({end:!0}),e.port.close(),e.disconnect(),t.disconnect()}function g(){l=void 0;for(let e of f.splice(0))e(!1);s&&h(s,c),s=c=void 0}function _(){if(!c)return;let t=c.gain,r=e.currentTime;if(t.cancelAndHoldAtTime)t.cancelAndHoldAtTime(r);else{let e=t.value;t.cancelScheduledValues(r),t.setValueAtTime(e,r)}t.linearRampToValueAtTime(d?0:n,r+.022)}function v({distance:t=1200,pan:n=0,strength:r=.8,at:i=e.currentTime}={}){if(!s||u||e.state===`closed`)return null;let a=An(t,0,1e5),o=An(i,0,2**53-1)+a/343;return s.port.postMessage({strike:{arrival:o,distance:a,pan:An(n,-1,1),strength:An(r)}}),o}function y(e,t,n){if(!s||u)return null;let r=e.x-(t?.x??0),i=(e.y??0)-(t?.y??0),a=e.z-(t?.z??0),o=n?.x??1,c=n?.y??0,l=n?.z??0,d=Math.hypot(r,i,a),f=d*Math.hypot(o,c,l);return v({distance:d,pan:f>0?(r*o+i*c+a*l)/f:0,strength:e.strength})}return{play:m,update:p,thunder:v,lightning:y,stop:g,flush(){return!s||e.state===`closed`?Promise.resolve(!1):new Promise(e=>{f.push(e),s.port.postMessage({flush:!0})})},mute(e=!0){d=!!e,_()},setVolume(e){n=An(e),_()},dispose(){u=!0,g()},get playing(){return!!s},get muted(){return d},get volume(){return n}}}var Pn={summer:{season:0,day:205,hour:15+52/60,north:78,seed:2885,pitch:.23,yaw:.09,preset:`fair`,weather:{clouds:.36,speed:1.4,fog:.01}},autumn:{season:2,day:276,hour:17+7/60,north:60,seed:2026,pitch:.047,yaw:.24,adjust:.41,preset:`fair`,weather:{clouds:.42,speed:7.6},leafWater:.57,wetness:.28},winter:{season:3,day:355,hour:16.6,north:92,seed:2885,pitch:.028,yaw:.29,adjust:.05,preset:`snow`,weather:{clouds:.42,snow:.28,fog:.02,speed:1.2},snowCover:.94},spring:{season:1,day:107,hour:7+11/60,north:-96,seed:929,pitch:.1,yaw:.17,adjust:-.12,preset:`fair`,weather:{clouds:.27,speed:2.4,fog:.095},leafWater:.73,wetness:.29}};function Fn(e){let t=In(e),n=e.get(`season`),r=[`preset`,`time`,`clouds`,`rain`,`speed`,`snow`,`fog`].some(t=>e.has(t)),i=Object.hasOwn(Pn,n)?n:!n&&!r&&t===`valley`?`autumn`:null,a=Pn[i],o=!e.has(`preset`)&&Rn(e,`snow`).snow!==void 0,s=!!a&&!e.has(`preset`)&&(!o||a.preset===`snow`),c=zn(e),l=!r&&!a&&t!==`valley`,u=s?a.preset:o?`snow`:l?`rain`:c.preset;return{view:t,season:i,preset:u,hour:e.has(`time`)?c.hour:a?.hour??(l?16+40/60:c.hour),curated:s,edits:Rn(e,u)}}function In(e){let t=e.get(`view`);return t===`grove`||t===`leaf`?t:`valley`}function Ln(e,t){let n=new URL(e);return t===`valley`?n.searchParams.delete(`view`):n.searchParams.set(`view`,t),n.href}function Rn(e,t){let n={};for(let r of[`clouds`,`speed`,t===`snow`?`snow`:`rain`,`fog`]){let t=e.get(r),i=r===`speed`?36:100;!t||!/^\d{1,3}(?:\.\d)?$/.test(t)||+t>i||(n[r]=r===`speed`?+t:Math.round(+t)/100)}return t===`storm`&&n.rain!==void 0&&(n.storm=n.rain),n}function zn(e){let t=e.get(`preset`),n=Object.hasOwn(at,t)?t:`fair`,r=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(e.get(`time`));return{preset:n,hour:r?Number(r[1])+Number(r[2])/60:17+40/60}}var q=e=>document.getElementById(e),J=q(`sky`),Bn=q(`status`),Vn,Hn,Un=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Wn=matchMedia(`(max-width: 760px)`).matches,Gn=new URLSearchParams(location.search),Kn=location.href,qn=Gn.get(`quality`),Jn={...Fn(Gn),quality:[`low`,`medium`,`high`].includes(qn)?qn:Wn?`medium`:`high`},Yn=Jn.season,Xn=Jn.curated,Zn=()=>Pn[Yn],Qn=()=>(Zn()?.yaw??0)+Math.max(0,1.39-innerWidth/Math.max(1,innerHeight))*(Zn()?.adjust??.266),$n=()=>Zn()?.pitch??.19,er=Qn(),Y=Jn.quality,X=!Un&&!Gn.has(`paused`),tr=1,nr=!0,rr,ir,ar=!1,Z,or,sr,cr,lr,Q,ur,dr=0,fr=!1,pr=new O,$=new y(52,1,.08,4e4),mr=new c;$.position.set(0,52,0),$.rotation.order=`YXZ`,$.rotation.set($n(),er,0,`YXZ`);var hr=e=>String(e).padStart(2,`0`);function gr(e,t){e.setAttribute(`aria-pressed`,String(t))}function _r(e,t){let n=q(e);n.dataset.value=t??``;for(let e of n.querySelectorAll(`button`))gr(e,e.dataset.value===t)}function vr(e,t){let n=q(e);n.addEventListener(`click`,e=>{let r=e.target.closest(`button`);r&&n.contains(r)&&t(r.dataset.value)})}function yr(e){Bn.hidden=!1,Bn.textContent=e,setTimeout(()=>{Bn.textContent===e&&(Bn.hidden=!0)},4200)}function br(){nr=!0}function xr(e,t,n){let r=q(e);if(+r.value!==t&&(r.value=t),r.getAttribute(`aria-valuetext`)===n)return;(e===`hour`?r.parentNode:r).style.setProperty(`--level`,100*t/r.max+`%`),r.setAttribute(`aria-valuetext`,n);let i=q(e+`-value`);i.value!==n&&(i.value=n)}function Sr(){let e=cr.state,t=Math.floor(e.hour*60+1e-5)%1440;xr(`hour`,t,hr(Math.floor(t/60))+`:`+hr(t%60)),q(`light`).classList.toggle(`night`,e.sun.y<-.02)}var Cr=(e,t)=>e===`speed`?t.toFixed(1)+` m/s`:Math.round(t)+`%`,wr=[`clouds`,`speed`,`rain`,`fog`],Tr=!1,Er,Dr=new Set;function Or(e,t={}){let n={...at[e],...Xn?Zn().weather:null,...t};Tr=e===`snow`,Er=e,q(`phase`).textContent=Tr?`Snow`:`Rain`,Dr.clear();for(let e of Object.keys(t))e!==`storm`&&Dr.add(e);_r(`preset`,Dr.size||Xn?null:e),_r(`moments`,Xn&&!Dr.size?Yn:null);for(let e of wr){let t=e===`speed`?n.speed:Math.round((e===`rain`&&Tr?n.snow:n[e])*100);xr(e,t,Cr(e,t))}_r(`quality`,Y),Sr()}function kr(e=Jn){let{season:t,preset:n,hour:r,edits:i={}}=e;Yn=t,Xn=e.curated;let a=Zn();if(cr=ct({preset:Xn||Object.keys(i).length?{...at[n],...Xn?a.weather:null,...i}:n,seed:a?.seed??2885,hour:r,north:a?.north??60,day:a?.day??236,transition:1.55,season:a?.season??0,timeScale:6,flashes:!Un,onLightning:e=>{ar&&(mr.setFromMatrixColumn($.matrixWorld,0),rr.lightning(e,$.position,mr))}}),Xn)for(let e of[`leafWater`,`wetness`,`snowCover`])a[e]!==void 0&&(e===`snowCover`||i.rain===void 0)&&(cr.state[e]=a[e]);i.snow!==void 0&&(cr.state.snowCover=i.snow),Or(n,i)}function Ar(e,t,n){let r=Tr&&!t,i=t?e.precipitation:{seed:182,volume:r?{radius:10.2,above:5.7,below:4.25}:void 0},a=Tn({scene:pr,quality:n,groundAt:r?void 0:e.groundAt,snowDensity:Tr?6:1,...i});Hn.attach(a.group),sr?.dispose(),sr=a}function jr(e){let{preset:t,hour:n}=Pn[e];kr({season:e,preset:t,hour:n,curated:!0}),Q?.reset(),Ar(Q??lr,!!Q,Y),or.invalidateHistory(),Nr(!0),Br=void 0,Lr(!1),br(),Mr()}function Mr(){let e=new URL(Ln(location.href,ur)),t=e.searchParams;Yn?t.set(`season`,Yn):t.delete(`season`),Xn?t.delete(`preset`):t.set(`preset`,Er),t.set(`time`,q(`hour-value`).value),X?t.delete(`paused`):t.set(`paused`,``),Gn.has(`quality`)||Y!==Jn.quality?t.set(`quality`,Y):t.delete(`quality`);for(let e of[...wr,`snow`])t.delete(e);for(let e of Dr)t.set(e,q(e===`snow`?`rain`:e).value);history.replaceState(null,``,e)}function Nr(e=!1){Vn?.refresh();let t=Math.min(devicePixelRatio,Y===`high`?1.5:Y===`medium`?1.25:1);Z.setPixelRatio(t),Z.setSize(Math.max(1,innerWidth),Math.max(1,innerHeight),!1);let n=Qn();$.aspect=Math.max(1,innerWidth)/Math.max(1,innerHeight),Q?e?Q.position($,ur):Q.fit($,ur):($.near=.08,$.fov=$.aspect<1?63:52,e?($.position.set(0,52,0),$.rotation.set($n(),n,0,`YXZ`)):$.rotation.y+=n-er,$.updateProjectionMatrix(),lr?.place(Yn,$,n,Y)),er=n,br()}async function Pr(e,t,n=!1){let r=++dr,i=e!==`valley`,a=i?!Q||t!==Y:!lr,o=n||e!==ur,s=i&&!!lr,c;_r(`view`,e),_r(`quality`,t),J.setAttribute(`aria-busy`,`true`);try{if(a){if(i){let{createWoodland:e}=await L(async()=>{let{createWoodland:e}=await import(`./woodland-pKmlQXLR.js`);return{createWoodland:e}},__vite__mapDeps([7,2,8]),import.meta.url);if(r!==dr)return;c=await e(pr,Z,t)}else{let[{createValley:e},t,n,i]=await Promise.all([L(()=>import(`./valley-Cuzc3wrt.js`),__vite__mapDeps([9,2,8]),import.meta.url),Z.isWebGPURenderer?L(()=>import(`./valley-gpu-o4ChHClY.js`),__vite__mapDeps([10,1,2,3]),import.meta.url):null,Z.isWebGPURenderer?L(()=>import(`./lens-gpu-CFO7ORY8.js`),__vite__mapDeps([0,1,2,3]),import.meta.url):null,H(Z)]);if(r!==dr)return;c=e(pr,or,t?.valleyMaterial,Z,n?.gpuMaterial,i)}}if(r!==dr){c?.dispose();return}n&&kr(),(a||n||t!==Y)&&Ar(c??Q??lr,i,t),a&&(Vn?.attach(c.surface),lr?.dispose(),Q?.dispose(),lr=i?void 0:c,Q=i?c:void 0,c=void 0),ur=e,Y=t,n&&(_r(`quality`,Y),Q?.reset(),Ir(1),Vn?.reset(),Fr(Un||Gn.has(`paused`))),or.invalidateHistory({releaseTargets:s&&Z.isWebGPURenderer}),Nr(o),Br=void 0,J.dataset.view=ur;let l=q(`view`).querySelector(`[aria-pressed=true]`);J.setAttribute(`aria-label`,l.title+`. Drag to look around.`),n?history.replaceState(null,``,Kn):J.dataset.ready&&Mr()}catch(e){if(c?.dispose(),r!==dr)return;if(!ur)throw e;_r(`view`,ur),_r(`quality`,Y),console.error(e),yr(`Could not load this view. Try again.`)}finally{r===dr&&J.removeAttribute(`aria-busy`)}}function Fr(e){X=!e,gr(q(`play`),X),q(`play`).title=(X?`Pause`:`Play`)+` (space)`,q(`play`).setAttribute(`aria-label`,X?`Pause`:`Play`),ar&&rr.mute(!X),br()}function Ir(e){tr=e,q(`rate`).textContent=e+`×`,q(`rate`).setAttribute(`aria-label`,`Playback speed `+e+`×`)}function Lr(e){q(`open`).setAttribute(`aria-expanded`,String(e)),q(`panel`).hidden=!e,e&&(q(`preset`).querySelector(`[aria-pressed=true]`)??q(`preset`).querySelector(`button`)).focus({preventScroll:!0})}function Rr(){return Pr(Jn.view,Jn.quality,!0)}function zr(){vr(`view`,e=>{Lr(!1),Pr(e,q(`quality`).dataset.value)}),vr(`quality`,e=>Pr(q(`view`).dataset.value,e)),vr(`moments`,jr),vr(`preset`,e=>{let t=Tr!==(e===`snow`);if(Xn=!1,cr.set(e,{immediate:!X}),!X){let{rain:t,snow:n}=at[e];Object.assign(cr.state,{wetness:t,leafWater:t,snowCover:n}),or.invalidateHistory(),Q?.reset()}Or(e),(t||!X)&&Ar(Q??lr,!!Q,Y),br(),Mr()});for(let e of wr)q(e).oninput=t=>{let n=+t.target.value;xr(e,n,Cr(e,n)),Dr.size||(_r(`preset`,null),_r(`moments`,null));let r=e===`rain`&&Tr?`snow`:e;Dr.add(r);let i={[r]:n/(e===`speed`?1:100)};if(e===`rain`&&!Tr&&(i.storm=at[Er].storm*n/100),cr.set(i,{immediate:!0}),i.snow!==void 0&&(cr.state.snowCover=i.snow),i.rain!==void 0){let e=cr.state;e.wetness=X?Math.max(e.wetness,i.rain):i.rain,e.leafWater=X?Math.max(e.leafWater,i.rain):i.rain,X||Q?.reset()}!X&&e===`rain`&&!n&&sr.stats.impacts&&Ar(Q??lr,!!Q,Y),br()};for(let e of[...wr,`hour`])q(e).onchange=Mr;q(`hour`).oninput=e=>{cr.setHour(e.target.value/60),or.invalidateHistory(),Sr(),br()},q(`reset`).onclick=Rr,q(`open`).onclick=()=>Lr(q(`panel`).hidden),q(`close`).onclick=()=>{Lr(!1),q(`open`).focus()},q(`play`).onclick=()=>{Fr(X),Mr()},q(`rate`).onclick=()=>Ir(tr===1?2:tr===2?4:tr===4?.5:1),q(`sound`).onclick=async()=>{q(`sound`).disabled=!0;try{if(ir||=new AudioContext,await ir.resume(),!rr){let e=Nn(ir,{seed:7,volume:.72});try{await e.play(cr.state),rr=e}catch(t){throw e.dispose(),t}}ar=!ar,rr.mute(!ar||!X),gr(q(`sound`),ar),q(`sound`).title=ar?`Mute sound`:`Enable sound`}catch{yr(`Sound unavailable. Use HTTPS or localhost and enable audio.`)}finally{q(`sound`).disabled=!1}},document.fullscreenEnabled||(q(`full`).hidden=!0),q(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{yr(`Fullscreen is unavailable in this browser.`)}},document.addEventListener(`fullscreenchange`,()=>gr(q(`full`),!!document.fullscreenElement));function e(e,t){$.rotation.y+=e,$.rotation.x=T.clamp($.rotation.x+t,-.66,1.43),br()}let t;J.addEventListener(`pointerdown`,e=>{Lr(!1),e.isPrimary&&(J.setPointerCapture(e.pointerId),t={x:e.clientX,y:e.clientY})}),J.addEventListener(`pointermove`,n=>{if(!t||!J.hasPointerCapture(n.pointerId))return;let r=1.48/innerHeight*(ur===`leaf`?$.fov/54:1);e(r*(n.clientX-t.x),r*(n.clientY-t.y)),t.x=n.clientX,t.y=n.clientY}),J.addEventListener(`lostpointercapture`,()=>{t=void 0}),window.addEventListener(`keydown`,t=>{t.key===`Escape`&&q(`open`).getAttribute(`aria-expanded`)===`true`&&(Lr(!1),q(`open`).focus()),(t.target===J||t.target===document.body)&&(t.code===`Space`&&(t.preventDefault(),Fr(X),Mr()),t.key===`ArrowRight`&&e(-.055,0),t.key===`ArrowLeft`&&e(.055,0),t.key===`ArrowUp`&&e(0,.044),t.key===`ArrowDown`&&e(0,-.044),t.key===`Home`&&Rr())}),window.addEventListener(`resize`,()=>Nr()),J.addEventListener(`webglcontextrestored`,()=>{Q?.sun.invalidate(),br()}),document.addEventListener(`visibilitychange`,()=>{ar&&rr.mute(document.hidden||!X),Br=void 0,br()}),window.addEventListener(`pagehide`,e=>{e.persisted||Wr()})}var Br,Vr;function Hr(e){if(fr)return;let t=Math.max(1,Math.ceil(e/.1)),n=e/t,r=Q?.optics(ur),i;for(let e=0;e<t&&(i=cr.update(n,$.position),se(i,Yn),Hn.advect(i,n),e!==t-1);e++)Q?.subject.update(i,n),sr.update($,i,n,r);Vn?.update(i,$,e,X),or.update(i,Y),Q?Q.update(i,n,Yn):lr.update(i,$,Yn),sr.update($,i,n,r),Hn.update($,i,Yn,Y,r),rr?.update(i),Q?Q.frame($,ur):lr.frame($,i,Yn),Sr(),nr=!1}function Ur(e){if(document.hidden||fr||!nr&&!X){Br=Vr=void 0;return}if(Br!==void 0&&e<Vr-.5)return;let t=Br===void 0?0:Math.min(.1,(e-Br)*.001),n=1e3/60;Vr=Br===void 0||e-Vr>n?e+n:Vr+n,Br=e,Hr(X?t*tr:0)}function Wr(){fr||(fr=!0,dr++,Z.setAnimationLoop(null),Vn?.dispose(),Hn?.dispose(),sr?.dispose(),Q?.dispose(),lr?.dispose(),or?.dispose(),rr?.dispose(),ir?.close(),Z.dispose())}async function Gr(){if(Gn.get(`renderer`)!==`webgl`&&navigator.gpu&&await navigator.gpu.requestAdapter({featureLevel:`compatibility`}).catch(()=>null)){let e;try{let{WebGPURenderer:t}=await L(async()=>{let{WebGPURenderer:e}=await import(`./three.webgpu-CaMnBwN9.js`);return{WebGPURenderer:e}},__vite__mapDeps([1,2]),import.meta.url);e=new t({canvas:J.cloneNode(),antialias:!0}),await e.init(),e.backend.isWebGPUBackend&&(J.replaceWith(e.domElement),J=e.domElement,Z=e)}catch(e){console.warn(`Starting WebGL 2 after WebGPU initialization failed.`,e)}!Z&&e?.initialized&&e.dispose()}if(!Z){let{WebGLRenderer:e}=await L(async()=>{let{WebGLRenderer:e}=await import(`./webgl-g4PQpluz.js`);return{WebGLRenderer:e}},__vite__mapDeps([11,2]),import.meta.url);Z=new e({canvas:J,antialias:!0,powerPreference:`high-performance`})}J.dataset.renderer=Z.isWebGPURenderer?`webgpu`:`webgl`,Z.toneMapping=4,Z.toneMappingExposure=.846,kr(),or=await ln({scene:pr,renderer:Z,camera:$}),Hn=await ue(Z),Gn.get(`glass`)!==`off`&&(Vn=await R(Z,document.querySelectorAll(`.pane`),br)),await Pr(Jn.view,Y),Fr(!X),zr();for(let e of document.querySelectorAll(`button`))e.disabled=!1;Hr(0),Bn.hidden=!0,J.dataset.ready=`true`,Z.setAnimationLoop(Ur)}for(let e of document.querySelectorAll(`button`))e.disabled=!0;Gr().catch(e=>{console.error(e),Bn.hidden=!1,Bn.textContent=`Could not start the weather renderer. `+e.message});export{te as a,re as c,U as d,z as f,vt as i,W as l,L as m,jt as n,ne as o,H as p,At as r,G as s,Pn as t,ee as u};