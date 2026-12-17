const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lens-gpu-DClzx3TA.js","./three.webgpu-CaMnBwN9.js","./three.core-BOU1Kzv_.js","./assemble-DA0jdssr.js","./plant-gpu-C7mZ-TC-.js","./squall-JxxNKozL.js","./gpu-FxgQE-h2.js","./woodland-BtA5xjoe.js","./grain-DgRRk-9i.js","./valley-YqFeTU_4.js","./valley-gpu-Cmy3PJgp.js","./webgl-g4PQpluz.js"])))=>i.map(i=>d[i]);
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
  if(bevel.w==1.){
    float groove=exp(-pow(abs(depth-3.)*1.13,2.));
    float lip=exp(-pow(abs(depth-4.1)*1.48,2.));
    colour=colour*(1.-.49*groove)+radiance*lip*(.032-.019*k);
  }
  colour=mix(colour,vec3(.52,.77,1.)*(.058+ice.y*(.57+.26*sun)),ice.x*(.47+.43*shell));
  gl_FragColor=vec4(colour*(1.-dent*.16),edge);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,P=`modulepreload`,F=function(e,t){return new URL(e,t).href},I={},L=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=F(t,n),t=s(t),t in I)return;I[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:P,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function R(e,t,n){let r=e.isWebGPURenderer,i=r?(await L(async()=>{let{gpuMaterial:e}=await import(`./lens-gpu-DClzx3TA.js`);return{gpuMaterial:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).gpuMaterial:null,a=[...t],s=new j,d=new h(new Float32Array(a.length*12),3),f=new h(new Float32Array(a.length*8),2),p=new h(new Float32Array(a.length*16),4),m=new h(new Float32Array(a.length*16),4);s.setAttribute(`position`,d),s.setAttribute(`uv`,f),s.setAttribute(`glassBox`,p),s.setAttribute(`glassEdge`,m),s.setIndex(a.flatMap((e,t)=>[0,2,1,2,3,1].map(e=>4*t+e)));let g=new u,_=new u,v=new c,y=new u,b=new c,x=new u,S=new o,C=Object.fromEntries(Object.entries({screenSize:g,lamp:_,shine:v,climate:y,press:x,wave:S}).map(([e,t])=>[e,{value:t}])),w=matchMedia(`(prefers-reduced-motion: reduce)`),T,E,D=!0,O,k=0,M=10,P=0,F,I,R;function z(){D=!0,n()}function B(){let t=e.domElement.getBoundingClientRect(),n=t.width||1,i=t.height||1,o=e.getPixelRatio();g.set(n,i,o,+!!r);let c=0;for(let[e,r]of a.entries()){let a=r.getBoundingClientRect(),o=a.left-t.left,s=a.top-t.top,{width:l,height:u}=a;if(l<1||u<1)continue;let h=Math.min(parseFloat(getComputedStyle(r).borderTopLeftRadius),l*.5,u*.5),g=r.classList.contains(`deck`),_=g&&matchMedia(`(min-width: 653px), (min-width: 556px) and (max-height: 480px)`).matches,v=r.classList.contains(`moment`)&&r.getAttribute(`aria-pressed`)===`true`;for(let t=0;t<4;t++){let a=c*4+t,y=(o-.8+t%2*(l+1.6))/n,b=1-(s-.8+(t>>1)*(u+1.6))/i;d.setXYZ(a,y*2-1,b*2-1,0),f.setXY(a,y,b),p.setXYZW(a,o+l*.5,s+u*.5,l*.5,u*.5),m.setXYZW(a,h,+!!v,e*31.7,_?1:g?2:r.id===`play`?3:0)}c++}s.setDrawRange(0,c*6);for(let e of Object.values(s.attributes))e.needsUpdate=!0;D=!1}function V(){E&&=(E.removeFromParent(),E.material.dispose(),void 0)}function H(e){if(T===e){z();return}let t={...C,backdrop:{value:e.image}},n=i?i({...t,pane:{attribute:`glassBox`},bevel:{attribute:`glassEdge`}},N,`glass`):new A({uniforms:t,vertexShader:`
        attribute vec4 glassBox,glassEdge;
        varying vec4 pane,bevel;
        varying vec2 uvSky;
        void main(){
          pane=glassBox;bevel=glassEdge;uvSky=uv;
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:N.replace(`uniform vec4 pane,bevel;`,`varying vec4 pane,bevel;`)});V(),n.name=`Weather glass`,n.transparent=!0,n.forceSinglePass=!0,n.depthTest=n.depthWrite=!1,E=new l(s,n),E.frustumCulled=!1,E.renderOrder=10,T=e,T.scene.add(E),document.body.classList.add(`refracted`),z()}function ee(){O=void 0,k=P=0,M=10,F=void 0}function U(e,t,n,r){D&&B(),t.updateMatrixWorld(),b.copy(e.night>.7?e.moon:e.sun).transformDirection(t.matrixWorldInverse);let i=t.projectionMatrix.elements,a=.5*b.x*i[0]/Math.max(.4,-b.z),o=-.5*b.y*i[5]/Math.max(.4,-b.z),s=e.sunlight*.88+.14*e.moonlight;_.set(.5+Math.max(-1,Math.min(1,a)),.5+Math.max(-1,Math.min(1,o)),s,e.charge),v.set(1-.51*e.night,1-.28*e.sunset-.33*e.night,1-.62*e.sunset);let c=w.matches||O===void 0||!r&&(e.rain!==I||e.snow!==R);I=e.rain,R=e.snow;let l=Math.min(1,.54*e.snow+.77*e.snowCover*Math.min(1,e.snow*6)),u=O;O=c?l:O+(l-O)*-Math.expm1(-n*(l>O?1.32:1.04+e.sunlight*.36));let d=Math.max(0,(u??O)-O),f=e.rain*(1-.85*O);k=c?f:Math.min(1,k+(f-k)*-Math.expm1(-n*(f>k?2.45:.52+.62*e.sunlight))+d*1.9),P+=w.matches?0:n,y.set(O,k,P%240,e.windX),M+=n,(c||!r)&&(M=10,F=void 0),x.z=F===void 0?0:1,S.set(340*M,Math.max(0,1-M*1.86))}function te(e){!w.matches&&e.target.closest?.(`.pane`)&&e.button===0&&(x.set(e.clientX,e.clientY,1,0),F=e.pointerId,M=10)}function W(e){F!==void 0&&e.pointerId===F&&(M=e.type===`pointerup`?0:10,F=void 0)}let G=new ResizeObserver(z);G.observe(e.domElement);let ne=new MutationObserver(z);for(let e of a)G.observe(e),e.classList.contains(`moment`)&&ne.observe(e,{attributes:!0,attributeFilter:[`aria-pressed`]});addEventListener(`pointerdown`,te),addEventListener(`pointerup`,W),addEventListener(`pointercancel`,W);function re(){G.disconnect(),ne.disconnect(),removeEventListener(`pointerdown`,te),removeEventListener(`pointerup`,W),removeEventListener(`pointercancel`,W),V(),s.dispose(),document.body.classList.remove(`refracted`)}return{update:U,attach:H,refresh:z,dispose:re,reset:ee,climate:y}}function z(e){let t=matchMedia(`(min-width: 888px) and (min-height: 481px) and (hover: hover) and (pointer: fine)`),n,r,i,a=-1,o,s=new Float32Array(22);function c(e){return t.matches?(i||(i=e.createAnalyser(),i.fftSize=512,i.smoothingTimeConstant=.69,r=new Uint8Array(i.frequencyBinCount),i.connect(e.destination)),i):e.destination}function l(c,l){if(!t.matches||o===c&&c.time>a&&c.time-a<.049)return;(c!==o||c.time<a)&&s.fill(0);let u=Math.max(0,c.time-a);if(a=c.time,o=c,n??=e.getContext(`2d`),n){n.clearRect(0,0,e.width,e.height),l&&i&&i.getByteFrequencyData(r);for(let e=0;e<s.length;e++){let t=e/(s.length-1),a=.5+.3*Math.sin(c.time*3.1+e*.82)+.2*Math.sin(c.time*4.4-e*2.35),o=(.17+.39*c.wind+.26*c.rain+.23*c.snow)*(.52+.79*a)*(1-.68*t)+.28*c.rain*a+.19*c.snow*a+c.charge*.74;l&&i&&(o=r[Math.round(1.284**e)]/260);let d=Math.max(1,Math.min(11,Math.round(11*o)));s[e]=Math.min(11,Math.max(d+1,s[e]-u*8));for(let t=0;t<12;t++)n.fillStyle=t===Math.floor(s[e])?`#ffc36d`:t<d?t<5?`#41c3f1`:`#a3f9ff`:`#173443`,n.fillRect(2+8*e,46-4*t,6,3)}}}return{output:c,update:l,dispose(){i?.disconnect()}}}function B(){let e=document.createElement(`i`);e.className=`touch-drop`,e.setAttribute(`aria-hidden`,`true`),document.body.append(e);let t=matchMedia(`(prefers-reduced-motion: reduce)`),n,r=``;function i(r){r.isPrimary&&r.button===0&&!t.matches&&r.target.closest?.(`button:enabled`)&&(n?.cancel(),e.style.left=r.clientX+`px`,e.style.top=r.clientY+`px`,n=e.animate?.([{transform:`scale(.14)`,opacity:.87},{transform:`scale(.58)`,opacity:.52,offset:.36},{transform:`scale(1)`,opacity:0}],{duration:280,easing:`ease-out`}))}function a(e){let t=e.snow>.1?`ice`:e.rain>.11?`rain`:e.sunset>.77?`gold`:`day`;t!==r&&(r=t,document.body.dataset.weather=r)}document.body.classList.add(`touch-glass`),addEventListener(`pointerdown`,i,{passive:!0,capture:!0});function o(){removeEventListener(`pointerdown`,i,!0),n?.cancel(),e.remove(),document.body.classList.remove(`touch-glass`),delete document.body.dataset.weather}return{update:a,dispose:o,refresh(){},reset(){}}}var V=`
varying vec3 site,orientation;
varying vec2 chart;
varying vec4 tissue,ink;
`,H=`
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
`,ee=`
 uniform vec4 breeze;
 void transform(inout vec3 p,inout vec3 n){
   float phase=dot(p,vec3(.69,.45,.87))+breeze.x*1.72;
   float swing=.66*sin(phase)+.34*sin(2.34*phase+p.z);
   vec2 drift=breeze.yz*bio.w;
   p.xz+=swing*drift;
   p.y+=.31*drift.x*sin(phase*1.26);
 }
`;async function U(e){return e.isWebGPURenderer?(await L(async()=>{let{makeMaterialGPU:e}=await import(`./plant-gpu-C7mZ-TC-.js`);return{makeMaterialGPU:e}},__vite__mapDeps([4,1,2,3]),import.meta.url)).makeMaterialGPU:function(e,t,n,r=!1){return new A({name:e,side:2,uniforms:n,vertexShader:V+`
        attribute vec4 bio,dye;
        ${r?H:ee}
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
      `,fragmentShader:V+`
`+t.replace(/\beyePoint\b/g,`cameraPosition`).replace(`uniform vec3 cameraPosition;`,``).replace(`uniform vec2 pixelUV;`,`varying vec2 dummyUV;`).replace(/\bpixelUV\b/g,`gl_FragCoord.xy`)+`
`})}}function te(e,t){let n=e.time,r=e.snow**2,i=e.rain**3,a=+(t===`autumn`);if(!Math.min(1,r+i+a*.72+e.storm*.63)||e.speed<=0)return;let o=.5+.31*Math.cos(n*1.77)+.19*Math.sin(n*3.71),s=.34*Math.sin(1.34*n)+.21*Math.sin(n*2.71+.38),c=Math.min(1,e.speed*.52)*(r*8.6+i*6.3+a*3.2+e.storm*3.1)*(.46+.71*o);e.windX=Math.max(-20,e.windX-c),e.windZ+=c*s,e.wind=Math.min(2.4,e.wind+c*.13)}var W=52428.8,G=Object.freeze([.247,.685]),ne=Object.freeze([.48,-.41]),re=Object.freeze([-152,-271,44]);function ie(e,t){if(!(e instanceof Uint8Array)||!Number.isInteger(t)||t<8||e.length!==t*t*4)throw RangeError(`Expected an RGBA8 weather map`);for(let n=0;n<t;n++){let r=n*t,i=(n+t-1)%t*t,a=(n+1)%t*t,o=(n+t-2)%t*t,s=(n+2)%t*t;for(let n=0;n<t;n++){let c=(n+t-1)%t,l=(n+1)%t,u=6*e[4*(r+n)]+4*(e[4*(r+c)]+e[4*(r+l)])+4*(e[4*(i+n)]+e[4*(a+n)])+2*(e[4*(i+c)]+e[4*(a+l)]+e[4*(i+l)]+e[4*(a+c)])+e[4*(o+c)]+e[4*(s+l)];e[4*(r+n)+3]=u+16>>5}}return e}function ae(e,t,n,r){let i=e.width,a=e.data,o=((t+ne[0]*n)/W+G[0])*i-.5,s=((r+ne[1]*n)/W+G[1])*i-.5,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=c-i*Math.floor(c/i),p=l-i*Math.floor(l/i),m=4*f+3,h=f===i-1?3:m+4,g=4*i*p,_=p===i-1?0:g+4*i;return((a[g+m]*(1-u)+a[g+h]*u)*(1-d)+(a[_+m]*(1-u)+a[_+h]*u)*d)/255}function oe(e,t,n,r,i,a){return ae(e,t+r.x+re[0]-i*23,307+r.y+re[1],n+r.z+re[2]-a*23)}var se=.348,ce=.611;function le(e){let t=Math.min(1,Math.max(0,(e-se)/.263));return t*t*(3-2*t)}var ue=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},de=(e,t,n)=>{let r=e=>e-n*Math.floor((e+n*.5)/n),i=(e,t)=>ue(r(e),r(t)),a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o;return s=s*s*(3-2*s),c=c*c*(3-2*c),(i(a,o)*(1-s)+i(a+1,o)*s)*(1-c)+(i(a,o+1)*(1-s)+i(a+1,o+1)*s)*c},fe;function pe(){if(fe)return fe;let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(n+.5)*32-8192,i=(t+.5)*32-8192,a=(t*512+n)*4;e[a]=Math.round(255*(de(r*77/16384,i*77/16384,77)*.7+de(r*158/16384+21,i*158/16384+21,158)*.3))}ie(e,512);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(t*512+n)*4,i=e[(t*512+(n+1&511))*4]-e[(t*512+(n+511&511))*4],a=e[((t+1&511)*512+n)*4]-e[((t+511&511)*512+n)*4];e[r+1]=Math.min(255,Math.max(0,128+i)),e[r+2]=Math.min(255,Math.max(0,128+a))}return fe={width:512,height:512,data:e},fe}function me({season:e,hour:t,day:n,weather:r},i){let a=Math.imul(i+1,73244475)^Math.imul(n+23,668265261)^Math.imul(e+1,295559667);a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035);let o=((a^a>>>16)>>>0)/4294967296;if(r===`storm`||r===`rain`||r===`snow`)return`cloudy`;if(r===`fog`)return t>=7&&t<=14?`clear`:`cloudy`;let s=t<8.5||t>21?[.19,.25,.49,.32][e]??.22:0;if(o<s)return`fog`;if(r!==`cloudy`)return`cloudy`;let c=[.36,.51,.49,.46][e]??.4,l=(o-s)/(1-s);return l<c?e===3?`snow`:e===0&&l<.11?`storm`:`rain`:l>.86?`clear`:`fair`}var he=6360,ge=6460,_e=[.005802,.013558,.0331],ve=[65e-5,.001881,85e-6],ye=.003996,be=.00444,xe=e=>e*e,Se=e=>Math.max(0,Math.min(1,e));function Ce(e){return[Math.exp(-e/8),Math.exp(-e/1.2),Math.max(0,1-Math.abs(e-25)/15)]}function we(e,t){let n=ge*ge-e*e,r=e*t;return Math.sqrt(r*r+n)-r}function Te(e,t,n){return Math.sqrt(e*e+n*(n+2*e*t))-he}function Ee(e){return Math.sqrt(1-xe(he/e))}function De(e,t,n=64){let r=he+e;if(t<-Ee(r))return[0,0,0];let i=we(r,t),a=Math.max(0,-t*r),o=0,s=0,c=0;function l(e,l){if(e<=0)return;let u=Math.ceil(n*e/i);for(let n=0;n<u;n++){let i=e*(2*n+1)/(u*u),d=a+l*(e*xe(n/u)+i*.5),[f,p,m]=Ce(Te(r,t,d));o+=f*i,s+=p*i,c+=m*i}}return l(a,-1),l(i-a,1),_e.map((e,t)=>Math.exp(-o*e-s*be-c*ve[t]))}var Oe;function ke(e,t){if(!Oe){Oe=new Float32Array(82);for(let e=0;e<41;e++){let[t,n,r]=De(.42,xe(e/40),96);Oe[e*2]=n/t,Oe[e*2+1]=r/t}}let n=Math.sqrt(Se(t))*40,r=Math.min(39,Math.floor(n)),i=r*2,a=n-r;return e.r=1,e.g=Oe[i]*(1-a)+Oe[i+2]*a,e.b=Oe[i+1]*(1-a)+Oe[i+3]*a,e}function Ae(e,t){let n=[],r=we(he,e),i=[1,1,1];for(let a=0;a<t;a++){let o=r*(2*a+1)/(t*t),s=r*xe(a/t)+o*.5,c=Te(he,e,s),[l,u,d]=Ce(c),f={height:c,t:s,ratio:1/(c+he),shadow:-Ee(c+he),source:[]};for(let e=0;e<3;e++){let t=l*_e[e],n=t+u*be+d*ve[e],r=-Math.expm1(-o*n),a=i[e]*r/n;f.source.push(t*a,u*ye*a),i[e]*=1-r}n.push(f)}return n}function je(e){for(let t of e){t.grid=new Float64Array(294),t.scale=9216/(1-t.shadow);for(let e=0;e<=96;e++){let n=e*e/t.scale+t.shadow;t.grid.set(De(t.height,n,48),3*e)}}}function Me(e,t,n){let r=3*(1+n*n)/(16*Math.PI),i=.78,a=r*2*(1-i*i)/(2.6084*(1.6084-2*i*n)**1.5),o=[0,0,0];for(let i of e){let e=(he*t+i.t*n)*i.ratio;if(e<i.shadow)continue;let s=i.source;if(i.grid){let t=Math.sqrt((e-i.shadow)*i.scale),n=Math.floor(t),c=t-n,l=1-c;for(let e=0;e<3;e++){let t=3*n+e;o[e]+=(l*i.grid[t]+c*i.grid[t+3])*(s[2*e]*r+s[2*e+1]*a)}}else{let t=De(i.height,e,128);for(let e=0;e<3;e++)o[e]+=t[e]*(s[2*e]*r+s[2*e+1]*a)}}return o}var Ne=(e,t,n)=>e*t+Math.sqrt(Math.max(0,(1-e*e)*(1-t*t)))*n,Pe=Object.freeze({view:40,sun:45,back:16,below:12,range:.5});function Fe(){let{view:e,sun:t,back:n,below:r,range:i}=Pe,a=new Uint8Array(e*t*n*4);for(let o=0;o<e;o++){let s=xe(o/(e-1)),c=Ae(s,40);je(c);for(let l=0;l<t;l++){let u=(l-r)/(t-r-1),d=u*Math.abs(u);for(let r=0;r<n;r++){let u=1-2*xe(r/(n-1)),f=4*(o+e*(l+t*r)),p=Me(c,d,Ne(s,d,u));for(let e=0;e<3;e++)a[f+e]=Math.round(255*Math.cbrt(Se(p[e]/i)));a[f+3]=255}}}return a}var Ie=Math.PI/180,Le=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Re(e,t=225,n=39,r=0,i={}){let a=23.44*Ie*Math.sin(2*Math.PI*(t-81)/365),o=n*Ie,s=(e-12)*Math.PI/12,c=r*Ie,l=-Math.cos(a)*Math.sin(s),u=Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.sin(o)*Math.cos(s);return i.x=Math.cos(c)*l+Math.sin(c)*u,i.z=Math.sin(c)*l-Math.cos(c)*u,i.y=Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(o)*Math.cos(s),i}function ze(e,t,n){let r=Re(e.hour,e.day,t,n,e.sun);Re(e.hour+11.47,e.day+172,t,n,e.moon);let i=1-Le(-.19,.051,r.y),a=(1-Le(.055,.52,r.y))*Le(-.175,.017,r.y),o=Le(-.053,.104,r.y),s=Le(-.01,.22,e.moon.y)*i,c=Le(.52,.98,e.clouds);e.night=i,e.sunset=a,e.daylight=o,e.moonlight=s,ke(e.tint,r.y);let l=1-(1-c*.63)*(1-e.fog)*(1-.59*e.rain)*(1-.42*e.snow),u=1-.46*e.rain-.23*e.storm+.23*e.snow,d=(1-i)*u,f=d*(.6-.15*c),{horizon:p}=e;p.r=.009+d*(.232+.331*a)*(1-l)+f*l*.934,p.g=.015+d*(.356+.001*a)*(1-l)+f*l,p.b=.037+d*(.631-.247*a)*(1-l)+f*l*1.091,e.sunlight=o*(1-.82*c)*(1-.88*e.rain)*(1-.77*e.snow)*(1-.92*e.fog),e.ambient=.065+.51*(1-i)*(.82+.18*o)*u}var Be=e=>Math.min(1,Math.max(0,e)),Ve=.116,He=(e,t)=>e<0?0:Math.exp(-e/t);function Ue(e,t,n,r){let i=e>=-.116&&e<2.4&&t>0;if(r.age=i?e:2.4,r.leader=r.returnStroke=r.impact=r.afterglow=r.bolt=r.charge=0,!i)return r;let a=(n&1)==1,o=Be((e+Ve)/Ve);if(r.leader=o*(.91+.09*o),e<0)return r.bolt=t*(.008+.041*o)*o,r.charge=t*.066*o*o,r;let s=e-(a?.143:.154),c=e-(a?.379:.307),l=He(e,.052)*1.41+He(s,.042)*(a?1.06:.86)+He(c,.064)*(a?.73:.32),u=He(e,.269)+.42*He(s,.19)+.53*He(c,.31);return r.returnStroke=Be(l)*t,r.bolt=t*Be(l+.117*u)*Be((.96-e)*4),r.impact=t*Be(1.38*He(e,.081)+.84*He(s,.068)+(a?.67:.29)*He(c,.108)),r.afterglow=t*Be((1-Math.exp(-e*39))*.82*He(e,.47)+.19*He(s,.31)+.17*He(c,.41))*Be((2.4-e)*1.8),r.charge=Be(.71*r.returnStroke+.66*r.afterglow+.12*r.impact),r}function We(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ge(e,t){let n=0,r=1/0,i=!1,a={},o={};function s(t,i){let a=We(e+11*n+7);r=t+(i?1.8+a*2.7:7+a*14),o.time=1/0}function c(t,i){if(o.time===r)return;let a=e+11*n,s=2*Math.PI*We(a+1),c=420+1590*We(a+2);o.x=(i?.x??0)+c*Math.sin(s),o.z=(i?.z??0)-c*Math.cos(s),o.y=385+We(a+3)*197,o.strength=t.storm*(.62+.38*We(a+4)),o.time=r,o.id=t.flash.id+1}function l(l,u){let d=l.flash;if(l.storm<.15){l.charge=0,d.strength=0,i=!1,r=1/0,l.strike=null;return}i||=(s(l.time,!0),!0);let f=!1;for(;r<=l.time;)c(l,u),Object.assign(d,o),n++,s(r,!1),f=!0;let p=l.time>=r-Ve;p&&c(l,u);let m=p?o:d,h=l.time-m.time;if(h<2.4&&m.strength>0){l.strike=Ue(h,m.strength,m.id-1,a),a.source=m,a.id=m.id;let t=2*Math.PI*We(e+11*m.id+5);a.cloudX=m.x+m.y*.36*Math.sin(t),a.cloudZ=m.z+m.y*.36*Math.cos(t),l.charge=p?0:a.charge}else l.charge=0,l.strike=null;f&&l.time-d.time<1.8&&t&&t({...d})}return l.reset=()=>{i=!1,r=1/0},l}var Ke=e=>Math.max(0,Math.min(1,e));function qe(e,t,n){let r=Ke((n-e)/(t-e));return r*r*(3-2*r)}var Je=(e,t,n,r,i)=>qe(e,t,i)-qe(n,r,i);function Ye(e,t,n){let r=Ke((n-e)/(t-e));return(t-e)*r*r*r*(1-.5*r)+Math.max(0,n-t)}function Xe({duration:e=30,direction:t=217,seed:n=1,origin:r={x:0,z:0},span:i=3300}={}){if(![e,t,r?.x,r?.z,i].every(Number.isFinite)||!Number.isInteger(n)||e<8||e>3600||i<30)throw RangeError(`Expected a finite storm origin, bearing, integer seed, duration in [8,3600] and span >= 30 m`);r=Object.freeze({x:r.x,z:r.z}),t=(t%360+360)%360;let a=Math.sin(t*Math.PI/180),o=-Math.cos(t*Math.PI/180),s=(Math.imul(n,2654435769)>>>0)/4294967296*2*Math.PI,c=30/i;function l(t,n,i,s,c){return Object.freeze({time:t*e/30,x:r.x+n*a-i*o,y:s,z:r.z+n*o+i*a,strength:c})}let u=Object.freeze([l(9.56+.31*Math.sin(s),-775,887+135*Math.cos(s),394,.97),l(16.81+.42*Math.cos(s),-244,614+82*Math.sin(s),369,1)]);function d(t,n=r.x,i=r.z,l={}){if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))throw TypeError(`Expected finite seconds, x and z`);let d=Ke(t/e),f=30*d,p=n-r.x,m=i-r.z,h=(-o*p+a*m)*c,g=f-(a*p+o*m)*c+.61*Math.sin(h*.68+s)+.24*Math.sin(h*2.08-s),_=Je(0,3,26,30,f),v=Je(1,3.8,24,28,f),y=v*Je(9,11.8,18.1,22.4,g),b=Je(8.35,10.7,19.5,23,g),x=Math.sin(g*2.38+h*1.41+s)+.46*Math.sin(g*4.8-h*3.1),S=_*Ke(.8*Je(3.1,5,5.6,7.45,g)+b*(.7+.23*x)),C=.32*S*Math.sin(g*1.51-h*2.2+s),w=6.2+10*b+15.2*S-4.5*Je(6.7,7.5,8,8.9,g),T=Je(2,9.75,18.8,24.3,f);l.elapsed=d*e,l.phase=f,l.progress=d,l.weight=_,l.originX=r.x,l.originZ=r.z,l.axisX=a,l.axisZ=o,l.twist=s,l.scale=c,l.local=g,l.gust=S,l.speed=w,l.windX=.45*w*(a*Math.cos(C)-o*Math.sin(C)),l.windZ=.45*w*(o*Math.cos(C)+a*Math.sin(C)),l.band=v,l.rain=y,l.spray=y*(.38+.62*S),l.storm=Je(4,9.4,18,23,f),l.clouds=.42+.45*T-.074*Je(21,24,26,30,f),l.fog=.012+.028*T+.085*y+.056*Je(19,22,23,27,g),l.travel=(7*(Ye(0,3,f)-Ye(26,30,f))+14*(Ye(4,10,f)-Ye(19,25,f)))*e/30,l.coveredTime=(Ye(0,3,f)-Ye(26,30,f))*e/30,l.event=t>=u[1].time?1:t>=u[0].time?0:-1;let E=u[l.event+1],D=E&&t>=E.time-.116?l.event+1:l.event,O=u[D];l.source=O&&t-O.time<2.4?O:null;let k=D===1?204:-87;return l.cloudX=l.source?O.x+o*k:0,l.cloudZ=l.source?O.z+a*k:0,Ue(l.source?t-O.time:2.4,O?.strength??0,D,l)}return Object.freeze({duration:e,direction:t,origin:r,span:i,seed:n,events:u,sample:d})}function Ze(e,t,n){e?(t.set(e.axisX,e.axisZ,e.originX,e.originZ),n.set(e.phase,e.weight,e.twist,e.scale)):(t.set(0,0,0,0),n.set(0,0,0,0))}var Qe=`
uniform vec4 stormAxis,stormTiming;
vec2 stormCell(vec2 positionXZ){
  vec2 rel=(positionXZ-stormAxis.zw)*stormTiming.w;
  float side=dot(rel,vec2(-stormAxis.y,stormAxis.x));
  float localPhase=stormTiming.x-dot(rel,stormAxis.xy)
    +.61*sin(side*.68+stormTiming.z)+.24*sin(side*2.08-stormTiming.z);
  return vec2(localPhase,side);
}
float stormRain(vec2 positionXZ){
  float age=stormCell(positionXZ).x;
  return smoothstep(9.,11.8,age)-smoothstep(18.1,22.4,age);
}
`,$e=Qe+`
vec2 stormBend(vec2 stem){
  if(stormTiming.y<=0.)return vec2(0.);
  vec2 cell=stormCell(stem);
  float t=cell.x;
  float gust=smoothstep(3.1,5.,t)-smoothstep(5.6,7.45,t);
  float blast=smoothstep(8.35,10.7,t)-smoothstep(19.5,23.,t);
  float curl=sin(t*2.38+cell.y*1.41+stormTiming.z)+.46*sin(t*4.8-cell.y*3.1);
  float shove=.125*gust+blast*(.122+.045*curl);
  vec2 side=vec2(-stormAxis.y,stormAxis.x);
  return stormTiming.y*shove*(stormAxis.xy+side*.37*sin(t*1.51-cell.y*2.2+stormTiming.z));
}`,et=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),tt=(e,t)=>e-t*Math.floor(e/t),nt=(e,t,n)=>e+(t-e)*n,rt=(e,t)=>-Math.expm1(-e/t),it=[`clouds`,`speed`,`rain`,`fog`,`snow`,`storm`];function at(...e){return Object.freeze(Object.fromEntries(it.map((t,n)=>[t,e[n]])))}var ot=Object.freeze({clear:at(.06,2.1,0,0,0,0),fair:at(.42,4.6,0,0,0,0),cloudy:at(.77,5.1,0,.03,0,0),fog:at(.6,1.3,0,.89,0,0),drizzle:at(.74,3.8,.22,.16,0,0),rain:at(.92,7.3,.79,.15,0,0),storm:at(.98,13.2,1,.1,0,1),snow:at(.86,2.6,0,.21,.9,0)});function st(e){if(typeof e==`string`){if(!Object.hasOwn(ot,e))throw RangeError(`Unknown weather preset: `+e);return ot[e]}if(!e||typeof e!=`object`)throw TypeError(`Expected a preset or weather controls`);let t={};for(let n of Object.keys(e)){if(!it.includes(n))throw RangeError(`Unknown weather control: `+n);if(!Number.isFinite(e[n]))throw TypeError(`Expected a finite `+n);t[n]=et(e[n],0,n===`speed`?45:1)}return t}function ct(e,t,n,r,i){return nt(t,n,rt(e,n>t?r:i))}function lt({preset:e=`fair`,hour:t=17+40/60,day:n=225,latitude:r=39,north:i=0,season:a=0,direction:o=249,seed:s=0,timeScale:c=1,forecastEvery:l=0,localRain:u=!1,transition:d=3,flashes:f=!0,onLightning:p,stormFront:m=null,rainbow:h=0}={}){if(![t,n,r,i,a,o,s,c,l,d,h].every(Number.isFinite)||Math.abs(r)>90||!Number.isInteger(a)||a<0||a>3||h<0||h>1||d<0||c<0||l<0||l>0&&l<1)throw RangeError(`Invalid climate or time settings`);let g=u?pe():null,_={...ot.fair,...st(e)},v=typeof e==`string`?e:`custom`,y=0,b=o*Math.PI/180,x=Ge(s|0,p),S=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)/2147483648),C=S(s|0)*12672,w=S(Math.imul(s|0,587))*12672,T={..._,time:0,hour:tt(t,24),day:1+tt(n-1,365),season:a,rainbow:h,flow:{x:C,y:0,z:w},airTravel:0,windX:0,windZ:0,wind:0,sun:{},moon:{},horizon:{},tint:{},passage:null,strike:null,front:_.rain,charge:0,flash:{id:0,x:0,y:0,z:0,time:-2,strength:0},wetness:_.rain,leafWater:_.rain,fabric:_.rain,snowCover:_.snow};function E(){T.wind=et(T.speed/7.5,0,2),T.windX=.45*T.speed*Math.sin(b),T.windZ=-.45*T.speed*Math.cos(b)}let D=null,O=0,k=-1,A=!1,j={},M={},N={x:0,z:0};function P(e,t){e.clouds=t.clouds,e.speed=t.speed,e.front=t.front,e.fog=t.fog,e.snow=t.snow,e.storm=t.storm}function F(e){if(e!==null&&(typeof e?.sample!=`function`||!Number.isFinite(e.duration)||e.duration<=0||!Array.isArray(e.events)))throw TypeError(`Expected a storm front or null`);return!e&&!D?T:(D&&P(T,M),D=e,O=T.time,k=-1,A=!1,T.passage=T.strike=null,T.charge=0,T.flash.strength=0,x.reset(),e&&(P(M,T),j.travel=j.coveredTime=0),H(0,N))}function I(e,t,n){P(M,T);let r=j.travel,i=j.coveredTime,a=T.passage=D.sample(T.time+e-O,t?.x,t?.z,j),o=a.weight,s=a.travel-r,c=e>0?n*et((a.coveredTime-i)/e):0;if(T.airTravel+=(s-c)*.306,T.flow.x-=1.531*(s*a.axisX-c*Math.sin(b)),T.flow.z-=1.531*(s*a.axisZ+c*Math.cos(b)),T.flow.y=-.038*T.airTravel,T.speed=nt(T.speed,a.speed,o),T.wind=et(T.speed/7.5,0,2),T.windX=nt(T.windX,a.windX,o),T.windZ=nt(T.windZ,a.windZ,o),T.front=nt(T.front,a.band,o),T.rain=nt(T.rain,a.rain,o),T.storm=nt(T.storm,a.storm,o),T.snow*=1-o,T.clouds=nt(T.clouds,a.clouds,o),T.fog=nt(T.fog,a.fog,o),!f)a.bolt=a.charge=a.leader=a.returnStroke=a.impact=a.afterglow=0,a.source=null,T.strike=null;else{if(T.charge=a.charge,a.event>k){k=a.event;let e=D.events[a.event];Object.assign(T.flash,e,{time:O+e.time,id:T.flash.id+1}),A=!0}a.id=T.flash.id+ +(a.age<0),T.strike=a.source?a:null}}function L(e,t){D&&P(T,M);let n=d===0?1:rt(e,d),r=d===0?1:rt(e,d*1.35),i=e*_.speed+d*(T.speed-_.speed)*n;T.speed=nt(T.speed,_.speed,n),T.airTravel+=i*.306,T.flow.x-=Math.sin(b)*i*1.531,T.flow.y=-.038*T.airTravel,T.flow.z+=Math.cos(b)*i*1.531,E(),T.front=nt(T.front,_.rain,r),T.snow=nt(T.snow,_.snow,r),T.storm=nt(T.storm,_.storm,r),T.clouds=nt(T.clouds,_.clouds,n),T.fog=nt(T.fog,_.fog,n),T.rain=T.front*z(t),D&&I(e,t,i);let a=1.28-.82*T.clouds;T.wetness=ct(e,T.wetness,T.rain,4.4,39/a),T.fabric=ct(e,T.fabric,T.rain,3.3,25/a),T.leafWater=ct(e,T.leafWater,T.rain,1.45,12/a),T.snowCover=ct(e,T.snowCover,T.snow,42,110/(a+T.rain*2.7)),T.time+=e;let o=T.hour+e*c/3600;T.day=1+tt(T.day-1+Math.floor(o/24),365),T.hour=tt(o,24),!D&&f&&x(T,t)}function R(e,t){let n=T.time+e;for(;D&&T.time<n;){let e=O+D.duration,r=Math.min(e,n,T.time+.1);L(r-T.time,t),T.time=r,r>=e-1e-9&&(D=null,T.passage=T.strike=null,T.charge=0,T.flash.strength=0)}(e===0||T.time<n)&&L(n-T.time,t)}function z(e){return g&&T.front>0?le(oe(g,e?.x??0,e?.z??0,T.flow,T.windX,T.windZ)):1}function B(e,{immediate:t=!1}={}){let n=st(e);return D&&F(null),V(e,n,t)}function V(e,t,n){return Object.assign(_,t),v=typeof e==`string`?e:`custom`,n&&(Object.assign(T,t),`rain`in t&&(T.front=t.rain),E(),f&&T.storm<.15&&x(T),ze(T,r,i)),T}function H(e,t){if(!Number.isFinite(e)||e<0||e>86400)throw RangeError(`dt must be 0 to 86400 seconds`);if(t&&(!Number.isFinite(t.x)||!Number.isFinite(t.z)))throw TypeError(`Expected observer.x and observer.z`);N.x=t?.x??0,N.z=t?.z??0;let n=T.time+e;for(;l>0&&(y+1)*l<=n;){R((y+1)*l-T.time,t);let e=me({season:a,hour:T.hour,day:T.day,weather:v},++y+(s|0));V(e,st(e),!1)}return R(n-T.time,t),ze(T,r,i),A&&(A=!1,D&&p&&T.time-T.flash.time<1.6&&p({...T.flash})),T}function ee(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite hour`);return T.hour=tt(e,24),ze(T,r,i),T}function U(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite bearing`);b=tt(e,360)*Math.PI/180,D?H(0,N):E()}return m===null?H(0):F(m),{state:T,set:B,setHour:ee,setDirection:U,setStormFront:F,update:H,get stormFront(){return D},get preset(){return v}}}var ut=1500;function dt(e,t){let n=e^Math.imul(t+1,2654435761);return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ft(e,t){return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function pt(e,t,n,r,i,a,o){if(n-t<2)return;let s=t+n>>1,c=e[t],l=e[n],u=(s-t)/(n-t)+.19*(o()-.5);e[s]={x:c.x+(l.x-c.x)*u+(o()-.5)*r,y:Math.max(a,c.y+(l.y-c.y)*u+(o()-.5)*r*i),z:c.z+(l.z-c.z)*u+(o()-.5)*r},pt(e,t,s,r*.505,i,a,o),pt(e,s,n,r*.505,i,a,o)}function mt(e,t=1,n=0){if(![e?.x,e?.y,e?.z,n].every(Number.isFinite)||!Number.isInteger(t))throw TypeError(`Expected finite strike and ground coordinates and an integer seed`);let{x:r,y:i,z:a,id:o=0,cloudX:s=r,cloudZ:c=a}=e;if(!Number.isFinite(s)||!Number.isFinite(c))throw TypeError(`Expected finite cloud coordinates`);if(n>=i)throw RangeError(`The ground must be below the source`);let l=i-n,u=dt(t,o),d=[],f=[[],[],[]];function p(e,t,i,o,p,m,h){let g=[e];g[i]=t;let _=ft(e,t);if(pt(g,0,i,_*(o?.32:.38),o?.48:.29,n,u),!o){let e=e=>{let t=(e.y-n)/l;return[e.x-r-(s-r)*t,e.z-a-(c-a)*t]},t=1e-5;for(let n of g)t=Math.max(t,Math.hypot(...e(n)));let o=l*(.123+.066*u())/t;for(let t=1;t<i;t++){let[n,r]=e(g[t]);g[t].x+=n*(o-1),g[t].z+=r*(o-1)}}let v=[0];for(let e=1;e<=i;e++)v.push(v[e-1]+ft(g[e-1],g[e]));let y=v.map(e=>m+(h-m)*e/v[i]);y[i]=h;for(let e=0;e<i&&d.length<1500;e++){let t=o?Math.exp(-((e/i)**2)*2.35):1;d.push({a:g[e],b:g[e+1],level:o,power:p*t,t0:y[e],t1:y[e+1]})}let b={points:g,times:y,power:p,span:_,heading:Math.atan2(t.z-e.z,t.x-e.x)};return f[o]?.push(b),b}let m=p({x:s,y:i,z:c},{x:r,y:n,z:a},168+Math.floor(u()*54),0,1,0,1);function h(e,t,r,i,a,o,s){let c=Math.round(t*(e.points.length-1)),d=e.points[c],f=e.times[c],m={x:d.x+a*Math.cos(i),z:d.z+a*Math.sin(i),y:Math.max(n+.04*(d.y-n),d.y-o)},h=ft(d,m)/l,g=f+(1-f)*Math.min(.94,h*(.88+.67*u()));p(d,m,Math.min(122,Math.ceil(3+h*(136+49*u()))),r,s,f,g)}let g=s===r&&c===a?2*Math.PI*u():m.heading,_=u()<.5?1:-1;for(let e=0;e<4;e++){let t=.082+.145*e+.103*u();h(m,t,1,g+(e%2==0?0:Math.PI)+_*(u()-.5)*1.48,l*(e<2?.36+.32*u():.115+.21*u()),l*(1-t)*(e===0?.12+.18*u():.29+.48*u()),.77+.23*u())}for(let e=0;e<9;e++){let e=.096+.84*u();h(m,e,1,u()*2*Math.PI,l*(.028+.128*u()),l*(1-e)*(.064+.186*u()),.36+.44*u())}for(let e=2;e<=3;e++)for(let t of f[e-1]){let n=Math.floor(t.span/l*(e===2?5:3.3)+u());for(let r=0;r<n&&d.length<1500;r++){let n=t.heading+(u()<.5?-1:1)*(.46+u()*1.14);h(t,.1+u()*.64,e,n,t.span*(.068+.26*u()),t.span*(.08+.28*u()),t.power*(.5+.32*u()))}}return d}var ht=e=>Math.min(1,Math.max(0,e)),gt=4,_t=ut*2+Math.ceil(ut/gt)+3;function vt(){let e=new Uint8Array(36864);for(let t=0;t<9216;t++){let n=(t%96+.5)*2/96-1,r=(Math.floor(t/96)+.5)*2/96-1,i=n*n+r*r;e.fill(255,4*t,4*t+3),e[4*t+3]=Math.round(255*Math.exp(-5.3*i)*ht(2.5*(1-i)))}let t=new n(e,96,96);return t.minFilter=t.magFilter=M,t.needsUpdate=!0,t}function yt({scene:e,seed:t=1,groundAt:n}={}){if(!e?.isObject3D)throw TypeError(`Supply a Three.js scene or group`);if(!Number.isInteger(t))throw TypeError(`The lightning seed must be an integer`);if(n!==void 0&&typeof n!=`function`)throw TypeError(`Expected groundAt(x, z)`);let i=new k,a=new j,o=vt(),u=new d({map:o,vertexColors:!0,transparent:!0,blending:2,side:2,forceSinglePass:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,fog:!1}),f=new l(a,u);i.name=`AllWeatherJS lightning`,f.name=`Lightning channel and ground contact`,i.visible=!1,f.renderOrder=2,f.raycast=()=>{},i.add(f),e.add(i);let p=new E(new Float32Array(_t*12),3),m=new E(new Float32Array(_t*12),3).setUsage(r),h=new E(new Float32Array(_t*8),2),g=new Uint16Array(_t*6);for(let e=0;e<_t;e++){let t=4*e;g.set([t,t+1,t+2,t+2,t+1,t+3],6*e)}a.setAttribute(`position`,p),a.setAttribute(`color`,m),a.setAttribute(`uv`,h),a.setIndex(new E(g,1)),a.setDrawRange(0,0),a.boundingSphere=new x;let _=new s,v=new c,y=new c,b=new c,S=new c,C=new c,w=new c,T=new c,D=new c(0,1,0),O=new c(1,0,0),A=new Float32Array(ut),M=new Float32Array(ut),N=[],P=[],F=0,I=-1,L=!1,R,z,B,V,H,ee,U;function te(e,t,n,r,i){C.copy(e).addScaledVector(S,t*n).applyMatrix4(_);let a=4*F+t*.5+.5+2*r;p.setXYZ(a,C.x,C.y,C.z),h.setXY(a,t*.5+.5,i)}function W(e,t=!1){te(v,-1,e,0,t?0:.5),te(v,1,e,0,t?0:.5),te(y,-1,e,1,t?1:.5),te(y,1,e,1,t?1:.5),F++}function G(e){e.clearUpdateRanges(),e.addUpdateRange(0,F*4*e.itemSize),e.needsUpdate=!0}function ne(r,i,o,s,c){let l=n?.(i.x,i.z),u=Number.isFinite(l)?l:0;I=o,R=i.x,z=i.y,B=i.z,V=s,H=c,ee=U=void 0,P=z>u?mt({x:R,y:z,z:B,id:o,cloudX:s,cloudZ:c},t,u):[],e.updateWorldMatrix(!0,!1),_.copy(e.matrixWorld).invert(),r.getWorldPosition(w),T.set(R,u,B).sub(w);let d=Math.min(2.7,Math.max(.58,T.length()*.00151));F=0;for(let e=0;e<P.length;e++){let t=P[e];v.copy(t.a),y.copy(t.b),b.subVectors(y,v);let n=b.length();b.normalize(),T.subVectors(v,w),S.crossVectors(b,T),S.lengthSq()<1e-10&&S.crossVectors(b,Math.abs(b.y)>.9?O:D),S.normalize();let r=d*(t.level===0?1.39:.55+t.power*.37);v.addScaledVector(b,-r*.4),y.addScaledVector(b,r*.4),W(r);let i=r*(t.level===0?8.8:5.5);b.crossVectors(T,S).normalize(),v.addScaledVector(b,-i*.83),y.addScaledVector(b,i*.83),W(i,!0),M[e]=n/(n+i*.59);let a=ht(((z-t.a.y)/Math.min(102,(z-u)*.26)-.46)/.54);A[e]=a*a*t.power*(t.level===0?1:t.level===1?.294:t.level===2?.172:.091)}N.length=0;let f=d*53;for(let e=0;e<P.length&&!P[e].level;e+=gt){let t=e;for(;t<e+gt-1&&P[t+1]?.level===0;)t++;let n=P[e],r=P[t];v.copy(n.a),y.copy(r.b),T.subVectors(v,w).normalize(),S.crossVectors(D,T).normalize(),S.lengthSq()<1e-10&&S.copy(O),b.crossVectors(T,S).normalize();let i=v.distanceTo(y)/f;N.push({t:n.t0,weight:i*A[e]}),v.lerp(y,.5),y.copy(v).addScaledVector(b,f),v.addScaledVector(b,-f),W(f,!0)}T.set(R,u,B).sub(w),S.crossVectors(D,T).normalize(),S.lengthSq()<1e-10&&S.copy(O),v.set(R,u-11,B),y.set(R,u+18,B),W(18,!0),v.y=u-27,y.y=u+37,W(62,!0),v.set(V,z-124,H),y.set(V,z+43,H),W(104,!0),a.setDrawRange(0,F*6);let m=a.boundingSphere;m.center.set(R,(z+u)*.5,B).applyMatrix4(_);let g=0;for(let e=0;e<F*4;e++)g=Math.max(g,C.fromBufferAttribute(p,e).distanceToSquared(m.center));m.radius=Math.sqrt(g)+.01,G(p),G(h)}function re(e,t,n,r,i){for(let a=4*e;a<4*e+4;a++)m.setXYZ(a,t*n,t*r,t*i)}function ie(e,t){let n=e?.age??.045;if(n===ee&&t===U)return;ee=n,U=t;let r=e?.leader??1,i=e?.returnStroke??t,a=e?.impact??t,o=.085+.915*Math.exp(-Math.max(0,n)*10);for(let e=0;e<P.length;e++){let a=P[e],s=a.level!==0,c=ht((r-a.t0)/Math.max(.003,a.t1-a.t0)),l=n<0?0:ht((n+.001-(1-a.t0)*.014)*295),u=s?o:1,d=n<0?t*(s?2.36:4.7):.023*(1-l),f=A[e]*c*(d+u*l*(1.17*t+6.85*i));re(e*2,f,.837,.893,1),re(e*2+1,f*M[e]*(s?.154:.225),.306,.448,1)}for(let e=0;e<N.length;e++){let r=N[e],a=ht((n+.001-(1-r.t)*.014)*295);re(P.length*2+e,r.weight*a*(i*.58+t*.115),.29,.38,1)}re(F-3,a*14,1,.922,.824),re(F-2,a*1.95,.49,.59,1),re(F-1,i*.51,.44,.55,1),G(m)}function ae(e,t){if(L)return;let n=t?.strike,r=n?.source??t?.flash,a=n?.id??r?.id,o=n?.bolt??t?.passage?.bolt??0;if(!(o>1e-4)||!Number.isFinite(o)||!Number.isInteger(a)||!Number.isFinite(r?.x)||!Number.isFinite(r?.y)||!Number.isFinite(r?.z)){i.visible=!1;return}let s=n?.cloudX??r.x,c=n?.cloudZ??r.z;!Number.isFinite(s)||!Number.isFinite(c)?i.visible=!1:((a!==I||R!==r.x||z!==r.y||B!==r.z||V!==s||H!==c)&&ne(e,r,a,s,c),P.length?(ie(n,ht(o)),i.visible=!0):i.visible=!1)}function oe(){L||(L=!0,i.visible=!1,i.removeFromParent(),i.clear(),a.dispose(),o.dispose(),u.dispose(),P=[],N.length=0)}return{group:i,update:ae,dispose:oe,get visible(){return i.visible},get eventId(){return I}}}var bt=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,xt=`
uniform vec4 spray,transport,optic,storm,surface,spark;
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
vec4 groundSpray(vec4 seed,vec2 uv){
  // The storm's low spray follows the same camera-local wind field as the
  // rain, but occupies a narrow strip just above a host-supplied ground.
  // Encode its instances in the spare tail of the shared seeded pool.
  float n=seed.w;
  float r=spray.z;
  float gust=max(storm.x,surface.y);
  vec3 extent=vec3(2.,1.24,2.)*r;
  vec3 drift=vec3(transport.x,-.018*n,transport.y);
  vec3 local=(fract(seed.xyz+(drift-eye)/extent)-.5)*extent;
  local.y=surface.z-eye.y+.07+.47*n*n+.065*sin(spray.x*3.1+n*23.);
  vec3 centre=eye+local;
  float tide=dot(centre,vec3(.39,.19,.25))+.77*spray.x;
  float curl=sin(tide)+.42*cos(2.12*tide-.51*spray.x);
  vec2 side=transport.zw/max(1.,length(transport.zw));
  vec2 along=vec2(-side.y,side.x);
  float spin=gust*(.038+.14*n);
  vec2 spiral=side*(.018+.12*n)+along*(spin*cos(1.7*spray.x+n*19.));
  centre+=vec3(spiral.x,0.,spiral.y+.11*gust*curl);
  float z=max(.01,-dot(centre-eye,back));
  float reach=length(local.xz)/r;
  float fade=(1.-smoothstep(.72,1.,reach))
    *(1.-smoothstep(.78,1.52,n))
    *smoothstep(.23,.82,z)*(1.-smoothstep(8.5,12.,z));
  if(fade<=.00001)return vec4(eye+back,0.);
  float size=(.055+.12*n)*(.68+.9*surface.x)*(.55+.55*gust);
  vec3 x=across*size*(.62+.42*abs(sin(tide*1.7+n*15.)));
  vec3 y=upward*size*(.38+.44*n)+vec3(side.x,0.,side.y)*size*(.42+.7*gust);
  vec3 position=centre+x*(uv.x-.5)+y*(uv.y-.5);
  float opacity=fade*surface.x*(.011+.028*n)*(.25+.75*gust);
  return vec4(position,3.+opacity);
}
vec4 fallingParticle(vec4 seed,vec2 uv){
  bool leaf=seed.w<0.;
  float n=abs(seed.w);
  float phase=n*253.71;
  float t=spray.x;
  float cold=spray.y;
  float gust=storm.x;
  if(leaf)gust=max(gust,surface.y);
  float r=spray.z;
  float mass=fract(phase*.83);
  float drag=mix(.47+.25*n,.77+.22*n,cold);
  float speed=mix(6.6+3.46*mass,.54+1.32*mass,cold);
  bool mist=mass<.013&&!leaf;
  if(mist){speed=.37+n;drag=.42+.17*n;}
  bool petal=leaf&&storm.w<0.;
  if(leaf){speed=petal?.21+mass*.46:.42+mass*1.52;drag=.37+.38*n;}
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
  if(fade<=.00001||(leaf&&storm.w==0.))return vec4(eye+back,0.);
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
    float size=(.055+.066*n)*(1.+.21*curl)*(petal?.46:1.);
    x=(across*cos(angle)+upward*sin(angle))*size*(.35+.44*abs(sin(whirl)));
    y=(upward*cos(angle)-across*sin(angle))*size;
    alpha=-.96*fade*abs(storm.w);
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
    if(spark.w>.001){
      float align=max(0.,dot(normalize(rel),spark.xyz));
      alpha*=mix(1.,.35+1.12*pow(align,14.),spark.w);
    }
    if(optic.x<1.)alpha*=.52;
  }
  float sheet=.76+.62*sin(tide+1.04*curl);
  float weight=mix(.73+.27*sheet,sheet,gust);
  vec3 position=centre+x*(uv.x-.5)+y*(uv.y-.5);
  return vec4(position,alpha*weight+(mist?2.:0.));
}
// Keep the two early-out paths in separate functions. This also avoids
// an uninitialized position warning from the D3D11 shader compiler.
vec4 positionInAir(vec4 seed,vec2 uv,float particle){
  vec4 point=vec4(eye+back,0.);
  if(particle>=surface.w)point=groundSpray(seed,uv);
  else point=fallingParticle(seed,uv);
  return point;
}
`,St=`
uniform vec4 radiance;
vec4 paintAir(vec2 coord,float alpha){
  vec2 p=coord*2.-1.;
  float a=abs(alpha);
  vec3 col=radiance.rgb;
  if(alpha>=2.99){
    a=max(0.,alpha-3.)*exp(-2.01*dot(p,p))
      *(1.-smoothstep(.72,1.,dot(p,p)));
    col*=vec3(.78,.86,.92);
  }else if(alpha>=1.99){
    a=max(0.,alpha-2.)*exp(-3.76*dot(p,p));
    col*=vec3(.69,.78,.88);
  }else if(alpha<0.){
    float size=1.-abs(p.y);
    float lobe=.73+.18*cos(p.y*11.+p.x);
    float leaf=1.-smoothstep(-.075,.075,abs(p.x)-lobe*sqrt(max(0.,size))+.15*p.y);
    float rib=1.-smoothstep(.02,.096,abs(p.x));
    if(radiance.w<0.){
      leaf=1.-smoothstep(.74,1.,p.x*p.x*(1.15+.27*p.y)+p.y*p.y);
      col*=mix(vec3(1.34,.265,.453),vec3(1.62,1.45,1.26),.54+.46*p.y);
    }else col*=mix(vec3(.33,.041,.002),vec3(.98,.35,.017),.5+.34*p.y+.16*rib);
    a*=leaf;
  }else if(radiance.w>.5){
    float d=dot(p,p);
    a*=exp(-2.01*d)*(1.-smoothstep(.49,1.,d));
  }else{
    a*=exp(-4.3*p.x*p.x)*(1.-p.y*p.y);
  }
  return vec4(col,a);
}
`;function Ct(e){return new A({uniforms:e,vertexShader:`
      attribute vec4 grain;
      varying vec3 streak;
      ${xt}
      void main(){
        vec4 q=positionInAir(grain,uv,float(gl_InstanceID));
        streak=vec3(uv,q.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz,1.);
      }`,fragmentShader:`
      varying vec3 streak;
      ${St}
      void main(){
        gl_FragColor=paintAir(streak.xy,streak.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var wt={low:31500,medium:67e3,high:119e3},Tt={low:4600,medium:8200,high:12800},Et=246,Dt=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;async function Ot(n){let r=n.isWebGPURenderer,i=r?(await L(async()=>{let{gpuSpray:e}=await import(`./squall-JxxNKozL.js`);return{gpuSpray:e}},__vite__mapDeps([5,1,2,3]),import.meta.url)).gpuSpray:Ct,a=new c,o=new c,s=new c,d=new c,f=new u,p=new u,m=new u,h=new u,g=new u,_=new u,v=new u,y=Object.fromEntries(Object.entries({eye:a,across:o,upward:s,back:d,spray:f,transport:p,optic:m,storm:h,radiance:g,surface:_,spark:v}).map(([e,t])=>[e,{value:t}])),b,x,C=0,w=0,T;function E(e){b&&x!==e&&r&&b.material.dispose(),x=e,b&&x.add(b)}function D(){let n=new t(1,1),r=new S;r.setAttribute(`position`,n.attributes.position),r.setAttribute(`uv`,n.attributes.uv),r.setIndex(n.index),n.dispose();let a=new Float32Array(4*(wt.high+Tt.high+Et)),o=bt(7103041);for(let e=0;e<a.length;e+=4)a[e]=o(),a[e+1]=o(),a[e+2]=o(),a[e+3]=(e<984?-1:1)*o();let s=new e(a,4);r.setAttribute(`grain`,s);let c=i(y,xt,St);c.name=`Windborne precipitation`,c.transparent=!0,c.depthWrite=!1,c.side=2,c.forceSinglePass=!0,b=new l(r,c),b.name=`Squalls`,b.renderOrder=4,b.frustumCulled=!1,b.raycast=()=>{},x.add(b)}function O(e,t){T!==e&&(C=w=0,T=e),C+=e.windX*t,w+=e.windZ*t}function k(e,t,r,i,c){if(!Object.hasOwn(wt,i))throw RangeError(`Unknown squall quality`);let l=t.rain,u=t.snow,y=Math.max(l,u),x=+(u>l),S=Math.min(1,Math.max(0,(y-.14)/.86)),T=t.passage,E=Number.isFinite(c?.groundY),O=!x&&l>.04&&E?Dt(T?.spray):0,k=Dt(T?.gust),A=r===`autumn`?Math.min(1,Math.max(0,t.wind-.61)*.71)*(1-u):0,j=r===`spring`&&!x&&y<.14,M=j?-.96*Dt(t.wind*4):Math.max(A,r===`autumn`?k*(1-u):0)*(1-.83*l*l),N=Math.floor(S**2*wt[i]),P=Math.floor(Tt[i]*O**1.3);if(!N&&!M&&!P){b&&(b.visible=!1);return}b||D(),b.visible=!0,b.geometry.instanceCount=Et+N+P,e.updateMatrixWorld(),a.setFromMatrixPosition(e.matrixWorld);let F=t.strike;if(F?.source){let e=F.source;v.set(.5*(e.x+(F.cloudX??e.x))-a.x,.49*e.y-a.y,.5*(e.z+(F.cloudZ??e.z))-a.z,0),v.normalize(),v.w=t.charge}else v.w=0;o.setFromMatrixColumn(e.matrixWorld,0),s.setFromMatrixColumn(e.matrixWorld,1),d.setFromMatrixColumn(e.matrixWorld,2);let I=c&&c.focus<1,L=I?4.8:c?7.3:17.2,R=.5*(c?.height??n.domElement.height)*Math.abs(e.projectionMatrix.elements[5]);m.set(c?.focus??16,c?.aperture??.004,R,2*(c?.maxRadius??11));let z=I?.36:c?.58:1;f.set(t.time,x,L,z),p.set(C,w,t.windX,t.windZ),h.set(Math.min(1,y**2+A),I?.0043:c?.0106:.018,I?.44:c?.78:1.75,M),_.set(O,k,E?c.groundY:0,Et+N);let B=(.18+.82*(1-t.night)+t.charge*.85)*(x?1.13:.76);g.set(B*.88,B*.957,B,j?-1:x)}function A(){b&&=(b.removeFromParent(),b.geometry.dispose(),b.material.dispose(),x=T=void 0)}return{advect:O,attach:E,update:k,dispose:A,get count(){return b?.visible?b.geometry.instanceCount:0}}}function kt(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function At(e=96){let t=kt(21,621),n=kt(11,1701),r=kt(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function jt(){return{daylight:Fe(),noise:At()}}function Mt({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*Pe.view*Pe.sun*Pe.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}var Nt;function Pt({worker:e=!0}={}){return!e||typeof Worker>`u`?Promise.resolve().then(jt):(Nt||=new Promise((e,t)=>{let n=new Worker(new URL(``+new URL(`bake-worker-D1eg4m_p.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.onmessage=t=>{n.terminate(),e(t.data)},n.onerror=e=>{n.terminate(),t(Error(e.message||`Sky worker unavailable`))}}).catch(()=>jt()),Nt)}function Ft(e){let t=[e],{width:n,data:r}=e;if(!Number.isInteger(n)||n<1||e.height!==n||e.depth!==n||!(r instanceof Uint8Array)||r.length!==2*n**3)throw TypeError(`Expected a cubic RG8 noise field`);for(;n>1;){let e=Math.floor(n/2),i=2*n,a=n*i,o=new Uint8Array(2*e**3),s=0;for(let t=0;t<e;t++)for(let c=0;c<e;c++)for(let l=0;l<e;l++)for(let e=0;e<2;e++){if(n===3){let t=0;for(let n=e;n<r.length;n+=2)t+=r[n];o[s++]=Math.round(t/27);continue}let u=2*(a*t+i*c+l*2)+e,d=u+a,f=r[u]+r[u+2]+r[u+i]+r[u+i+2]+r[d]+r[d+2]+r[d+i]+r[d+i+2];o[s++]=f+4>>3}t.push({data:o,width:e,height:e,depth:e}),n=e,r=o}return t}function It(e,t){if(!e.generateMipmaps)return;e.mipmaps=Ft(e.image),e.generateMipmaps=!1,e.unpackAlignment=1;let n=e.onUpdate;e.onUpdate=function(e){t(e.mipmaps),n&&n.call(this,e)}}function Lt(e,t){It(t,t=>{let n=e.getContext();for(let e=1;e<t.length;e++){let{width:r,data:i}=t[e];n.texSubImage3D(n.TEXTURE_3D,e,0,0,0,r,r,r,n.RG,n.UNSIGNED_BYTE,i)}})}function Rt(e,t){It(t,n=>{let{backend:r}=e,{texture:i}=r.get(t);for(let e=1;e<n.length;e++){let{width:t,data:a}=n[e];r.device.queue.writeTexture({texture:i,mipLevel:e},a,{bytesPerRow:t*2,rowsPerImage:t},[t,t,t])}})}function zt(e){let{view:t,sun:n,back:r}=Pe,i=new p(e,t,n,r);return i.name=`Daylight · view, sun and azimuth`,i.minFilter=i.magFilter=M,i.needsUpdate=!0,i}function Bt(e,t){let n=new p(e,t,t,t);return n.name=`Cumulus · density and convection`,n.format=m,n.wrapS=n.wrapT=n.wrapR=v,n.magFilter=M,n.minFilter=f,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Vt({daylight:e,noise:t}){let r=pe(),i=new n(r.data,r.width,r.height);i.minFilter=i.magFilter=M,i.wrapS=i.wrapT=v,i.needsUpdate=!0;let a=Bt(t,96),o=zt(e);return{volume:{value:a},daylight:{value:o},coverage:i,dispose(){i.dispose(),a.dispose(),o.dispose()}}}var Ht=42e3;function Ut(e){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);return`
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
const vec3 fieldBias=vec3(${re});
const float airRadius=${e.toFixed(5)},baseHeight=307.0,layerDepth=478.0;
const float topHeight=baseHeight+layerDepth;
${Qe}
vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${ne})*p.y)/${W}+vec2(${G});
}
float rainCell(float alpha){return smoothstep(${se},${ce},alpha);}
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
`}var Wt=Ut(Ht),Gt=`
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
  if(stormTiming.y>0.){
    // A cold outflow rolls under the growing towers. The anvil extends
    // ahead of the rain. Use the same volume for view and light rays.
    vec2 localCell=stormCell(p.xz);
    float age=localCell.x+1.67*(lift.r-.48)+.72*(billow.r-.48);
    float line=smoothstep(6.7,10.4,age)-smoothstep(17.,21.3,age);
    float wake=smoothstep(18.,22.,age);
    float curl=.25*(billow.g-.47)+.15*(lift.g-.43)+.11*(weather-.47);
    float rollAge=age-7.5+.62*sin(h*10.+2.8*billow.g);
    float roll=.22-.087*rollAge*rollAge-2.9*(h-.26)*(h-.26)+curl;
    float trunk=.23-.46*abs(h-.41)+curl+.21*(cell.g-.48)-.57*(1.-line);
    float capAge=age+1.55*(billow.g-.49);
    float anvil=.104-.84*abs(h-.794)+.58*curl
      -.48*(1.-smoothstep(2.9,6.1,capAge)+smoothstep(18.9,23.,capAge));
    float ragged=-.072+.66*(billow.r-.495)+.4*(billow.g-.46)+.34*(lift.r-.48);
    float leading=1.-smoothstep(5.4,8.2,age);
    float gap=1.-smoothstep(.18,1.34,abs(dot(p.xz-stormAxis.zw,vec2(-sunDir.z,sunDir.x))*.004
      +.21+.53*(billow.r-.47)));
    float opening=smoothstep(19.,22.7,stormTiming.x);
    float split=opening*(1.-smoothstep(24.,28.,stormTiming.x));
    float torn=mass-.24*leading-.075*wake+.095*(cell.r-.5);
    float back=.092-.59*abs(h-.27)+1.08*curl+.27*(cell.g-.48)-.32*(1.-split);
    float body=max(max(back,torn),max(roll,max(trunk,anvil)))-.48*opening*wake*gap;
    mass=mix(mass,body,stormTiming.y);
    base+=stormTiming.y*ragged*max(line,smoothstep(-.04,.15,roll));
  }
  if(mass<-.17)return 0.;
  if(fine){
    vec3 fold=q+(billow.g-.45)*92.*vec3(1.,-.7,.45);
    vec2 grit=cloudGrain((fold.yzx+flow.yzx*.09)/345.+vec3(.26,.205,.05),level*.55+.08);
    vec2 fray=cloudGrain((fold.zxy+flow.zxy*.19+28.*(grit.g-.48))/94.+vec3(.03,.61,.205),level*.96+.24);
    float erosion=(grit.r-.49)*.202+.095*(grit.g-.5);
    // Curl shreds along the edge without drilling holes in dense interiors.
    float shred=fray.r-.503+.64*(fray.g-.5);
    float curls=erosion*(.64+.79*h)+.09*shred;
    if(stormTiming.y>0.)curls*=1.+.87*stormTiming.y*(1.-smoothstep(.15,.43,h));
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
`,Kt=.0061;function qt(e,t,n){let r=t*t*(3-2*t);return e.setRGB(1,.907-.51*r,.765-.711*r).multiplyScalar((.35+.16*t)*n)}var Jt=`
uniform vec3 airSun;
uniform highp sampler3D daylightAir;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${Pe.view}.,${Pe.sun}.,${Pe.back}.);
  float v=max(0.,h),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  float day=${Pe.below}.+${Pe.sun-Pe.below-1}.*sign(s)*sqrt(abs(s));
  vec3 coord=vec3((size.x-1.)*sqrt(v),day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  vec3 single=l*l*l*${Pe.range};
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
`,Yt=`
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
`,Xt=`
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
`,Zt=`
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
`,Qt=1920,$t=`vec3(groundWind.x,0.,groundWind.y)*23.`,en=`
vec2 rainAlongGround(vec2 cell){
  if(rainFront<.001||heightASL>=baseHeight)return vec2(0.);
  vec3 start=origin+flow+fieldBias+(baseHeight-heightASL)*skyAxis-(${$t});
  vec3 leg=(sunAcross*cell.x+cross(skyAxis,sunAcross)*cell.y)*${2*Qt}.;
  float sum=0.,body=0.;
  for(int j=0;j<7;j++){
    float u=(float(j)+.5)/7.;
    vec3 p=start+leg*u;
    vec4 field=textureLod(weatherFieldMap,weatherUV(p),0.);
    float core=rainCell(field.a);
    if(stormTiming.y>0.)core=mix(core,stormRain(origin.xz+leg.xz*u),stormTiming.y);
    vec2 wisps=cloudGrain(p/784.,.79);
    float streak=.36+.64*smoothstep(.22,.62,.65*wisps.g+.35*wisps.r);
    body=core*streak;
    sum+=body;
  }
  return vec2(body,1.-exp(-.000306*sum*length(leg)))*rainFront;
}
`,tn=`
vec2 groundShower(vec3 leg){
  vec3 u=normalize(cloudAxisU);
  vec3 v=cross(vec3(0.,1.,0.),u);
  vec2 side=vec2(dot(leg,u),dot(leg,v));
  float m=length(side);
  vec2 uv=side*(.5/max(${Qt}.,m*1.013))+.5;
  return textureLod(cloudShadeMap,uv,.35).ba;
}
vec3 rainDistanceColour(vec3 horizon,float core,float air){
  return horizon*(vec3(.83,.848,.86)-vec3(.32,.288,.253)*core+.135*air);
}
`,nn=`
vec3 showerLight(vec3 background,vec3 ray,float h,float mu,float reach,float clear){
  float wet=max(rainFront,.66*snowfall);
  if(wet<.001||reach<1.||heightASL>=baseHeight)return background;
  vec3 start=origin+flow+fieldBias;
  vec3 sweep=${$t};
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
    if(stormTiming.y>0.){
      vec2 foot=origin.xz+ray.xz*d+sweep.xz*(1.-fallen);
      water=mix(water,stormRain(foot),stormTiming.y);
    }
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
`,rn=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,an=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`;function on({volume:e=Wt,intersection:t=an,shadow:n=Xt,curtain:r=nn,column:i=tn,beams:a=Zt}={}){return`
precision highp float;
varying vec2 uvSky;
uniform mat4 cameraBasis;
uniform float aspect,tanFov,jitter;
uniform vec2 pixelSize,offset;
uniform int steps,mode,lightSteps;
uniform float sampleBudget,bow;
uniform vec4 discharge;
${e}
${Gt}
${Jt}
${Yt}
${r}
${n}
${i}
${a}
${t}
// Longer intervals near the horizon sample a prefiltered version of the
// volume. The close light taps are kept tight to recover the small lobes.
vec3 lightDischarge(vec3 p,float rho,float height){
  vec3 delta=p-flashPoint;
  vec3 q=delta*vec3(.003,.004,.003);
  float nearby=dot(q,q);
  if(nearby>11.)return vec3(.016,.022,.035)*charge;
  // Two channels of scattered light. The short blue-white return
  // originates at the channel, the slower lobe fans out in the cloud.
  float age=max(0.,discharge.w);
  // Hold the charge pockets in world space while the density field moves.
  // All strokes sample the same mask, with a different intensity in time.
  vec2 wisps=cloudGrain(delta*.0024+.53,.35);
  float depth=.17+.83*smoothstep(.16,.71,wisps.x+.42*wisps.y-.25);
  float arc=exp(-nearby*5.7);
  float spread=exp(-nearby*(1.97-.85*smoothstep(.0,.47,age)));
  vec3 branch=q-vec3(.75,.31,-.23);
  vec3 pocket=q+vec3(.63,-.23,-.09);
  float reach=exp(-dot(branch,branch)*3.49);
  float fork=exp(-dot(pocket,pocket)*4.95);
  float scattered=(.088+.91*rho)*depth;
  float energy=charge*(.023+1.16*spread+3.89*arc)+discharge.x*(.38+6.6*arc)*spread;
  float flicker=(2.3*fork+reach)*discharge.x;
  vec3 glow=vec3(.318,.346,1.)*discharge.z*(1.37*spread+reach*1.72+fork*.79);
  return (vec3(.474,.564,1.)*(energy+flicker)+glow)*scattered*(1.+.32*height);
}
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
        if(stormTiming.y>0.){
          float belly=(1.-smoothstep(.09,.62,y))*stormTiming.y;
          float heavy=belly*smoothstep(.13,2.1,lightDepth+.71*ceiling);
          radiance*=mix(vec3(1.),vec3(.39,.5,.68),heavy);
        }
        if(charge>0.)radiance+=lightDischarge(p,density,y);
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
  float disk=glint(sunCos,${Kt},max(.00053,halfPixel));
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
  if(charge>.001){
    // Let the wet air in front of the deck carry light from the actual
    // strike. The angle follows the world-space source during a pan.
    vec3 channel=flashPoint-origin;
    float align=clamp(dot(ray,normalize(channel)),0.,1.);
    float corona=pow(align,83.)+.32*pow(align,19.);
    colour+=vec3(.37,.47,1.)*corona*(.27*charge+.15*discharge.z)*(.71+.29*rainfall);
  }
  // Primary bow in angular space about the antisolar direction. Falling
  // droplets are in front of the sky but behind opaque scene geometry.
  if(bow>.001&&sunCos<-.69&&h>.0){
    float radius=acos(clamp(-sunCos,.0,1.));
    vec3 channel=(vec3(.736,.719,.701)-radius)*69.;
    vec3 spectrum=exp(-channel*channel);
    vec2 drops=cloudGrain((origin+ray*1050.+flow)*.00046,1.4);
    float column=.54+.53*smoothstep(.22,.62,drops.g);
    float visible=smoothstep(.0,.072,h)*bow*column;
    float inner=1.-smoothstep(.684,.734,radius);
    colour+=visible*(spectrum*vec3(.24,.182,.194)+vec3(.035,.035,.038)*inner);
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
}`}var sn=on(),cn=1344,ln=1/(2*cn),un=`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${Wt}
${Gt}
${en}
void main(){
  vec2 uv=(uvSky-.5)*${2*cn}.;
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
}`;function dn(e,{makePass:t,target:n}){let r=n({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:b,minFilter:f}),i=new O,a=new _(-1,1,1,-1,0,1),o=new c,s=new c,l=new c,d=new c,p=new c,m=new u(0,0,0,0),h=new u(0,0,0,0),g={cloudShadeMap:{value:r.texture},cloudAxisU:{value:new c},cloudAxisV:{value:new c},cloudCentre:{value:l},cloudStrength:{value:0},cloudAir:{value:new C}},v={value:16},y=t({...e,sunAcross:{value:o},sunVertical:{value:s},shadeTaps:v},un,rn,`shadow`);i.add(y);let x=0,S=0,w=0,E=0,D=0,k=0,A=-1,j=null,M=null;return{uniforms:g,invalidate(){j=null},release(){r.dispose(),j=null},draw(t,n){let c=n===`high`?384:n===`low`?144:256,{origin:u,sunDir:f,skyAxis:_,cloud:y,flow:b,clock:C,snowfall:O,night:N,rainFront:P}=e;x++;let F=e.lightMix.value;g.cloudStrength.value=(1-N.value)*F.x*(.765+.099*y.value)+N.value*F.y*.46;let I=e.sunset.value,L=F.x*(1-N.value)*(1-.96*e.rainfall.value)*(1-.65*O.value)*(1-e.haze.value)*(1-.61*T.smoothstep(y.value,.55,.95));if(qt(g.cloudAir.value,I,L),e.stormTiming?.value.y>0){let t=e.stormTiming.value.x,n=T.smoothstep(t,20,22.5)-T.smoothstep(t,24,28);g.cloudAir.value.multiplyScalar(1+1.9*n)}if(S&&r.width===c&&j===e.cloudNoise.value&&M===e.weatherFieldMap.value&&(!e.stormTiming||m.equals(e.stormTiming.value)&&h.equals(e.stormAxis.value))&&Math.abs(P.value-D)<.009&&Math.abs(y.value-w)<.006&&Math.abs(E-O.value)<.02&&Math.abs(k-I)<.009&&d.distanceToSquared(f.value)<3e-6&&p.distanceToSquared(b.value)<.52&&l.distanceToSquared(u.value)<.56&&Math.abs(C.value-A)<.185)return;k=I,e.stormTiming&&(m.copy(e.stormTiming.value),h.copy(e.stormAxis.value)),l.copy(u.value),d.copy(f.value),o.crossVectors(_.value,d),o.lengthSq()<1e-6&&o.set(+(Math.abs(d.x)<.75),0,Math.abs(d.x)<.75?0:1).projectOnPlane(d),o.normalize(),s.crossVectors(d,o).normalize(),g.cloudAxisU.value.copy(o).multiplyScalar(ln),g.cloudAxisV.value.copy(s).multiplyScalar(ln);let R=1-T.smoothstep(Math.abs(d.dot(_.value)),.07,.42);v.value=n===`high`?26+Math.round(6*R):n===`low`?10+Math.round(4*R):17+Math.round(10*R),p.copy(b.value),w=y.value,A=C.value,E=O.value,D=P.value,r.setSize(c,c),t.setRenderTarget(r),t.render(i,a),S++,j=e.cloudNoise.value,M=e.weatherFieldMap.value},stats:()=>({width:r.width,taps:v.value,frames:x,writes:S}),dispose(){y.geometry.dispose(),y.material.dispose(),r.dispose()}}}var fn=`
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
}`;function pn(){let e=new s,t=new s,n=new s,r=0,i=0,a=!1,l=new s,d=new C,f=new c,p=new c,m=new c,h=new o,g=new c,_=new c,v=new u(0,0,0,0),y=new o,b=new u(0,0,0,0),x=new u(0,0,0,0),S=new w,T=new c,E=new w,D=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],O={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:S},oldLens:{value:h},oldOffset:{value:v},moved:{value:T},previousBasis:{value:new w},scaledView:{value:0},retention:{value:0},scale:{value:new o(1,1)}},k={first:0,reused:0,stationary:0,traced:[0,0]},A=-1,j=0,M=-1,N,P,F,I,L,R,z,B,V,H,ee;function U(o,s,c,u,C){let w=ee===C&&N===s.cloudNoise.value&&P===s.weatherFieldMap.value&&M===s.mode.value,U=s.clock.value-A,te=w?Math.max(f.distanceTo(s.sunDir.value),y.distanceTo(s.lightMix.value),Math.abs(s.cloud.value-F),Math.abs(s.night.value-L),Math.abs(s.sunset.value-R),Math.abs(s.haze.value-I),Math.abs((s.charge?.value??0)-r)*.8,Math.abs(s.rainfall.value-z),Math.abs(s.snowfall.value-B),Math.abs((s.bow?.value??0)-i),Math.abs(s.rainFront.value-V),Math.abs(s.airSpeed.value-H)*.25):1/0,W=o.projectionMatrix.elements,G=l.elements,ne=Math.max(Math.abs(W[8]-G[8]),Math.abs(W[9]-G[9]),Math.abs(W[1]-G[1]),Math.abs(W[4]-G[4]));if(w&&U===0&&te===0&&(!s.stormTiming||b.equals(s.stormTiming.value)&&x.equals(s.stormAxis.value))&&m.equals(s.flow.value)&&d.equals(s.horizonColor.value)&&o.matrixWorld.equals(n)&&ne<1e-12&&Math.abs(W[0]-G[0])<1e-12&&Math.abs(W[5]-G[5])<1e-12)return k.stationary++,`hold`;_.setFromMatrixColumn(o.matrixWorld,2),o.scaled&&_.normalize();let re=w&&M===0&&U>0&&U<.19&&te<.058&&m.distanceToSquared(s.flow.value)<9&&p.distanceToSquared(s.origin.value)<36&&_.dot(g)>.925&&ne<.25&&Math.abs(W[5]/G[5]-1)<.13&&Math.abs(W[0]/G[0]-1)<.13;if(re){E.setFromMatrix4(t),e.multiplyMatrices(t,o.matrixWorld),S.setFromMatrix4(e),o.asymmetric&&S.multiply(o.rayBasis);let r=S.elements;for(let e=0;e<3;e++)r[e]/=W[0],r[3+e]/=W[5];h.set(G[0]*.5,G[5]*.5),v.set(G[8]*.5,G[9]*.5,G[4]*.5,G[1]*.5),O.scaledView.value=+!!a,a&&O.previousBasis.value.setFromMatrix4(n),T.copy(s.origin.value).sub(p).add(s.flow.value).sub(m).applyMatrix3(E),O.retention.value=Math.max(.56,.928-te*3.1-U*.43),s.offset.value.fromArray(D[j%4]),j++,s.jitter.value=j*.61803398875%1,k.reused++}else j=0,O.retention.value=0,s.offset.value.set(0,0),s.jitter.value=0,k.first++;let ie=re?Math.ceil(c*.5):c,ae=re?Math.ceil(u*.5):u;return s.pixelSize.value.set(1/ie,1/ae),O.scale.value.set(ie/c,ae/u),k.traced[0]=ie,k.traced[1]=ae,re?`motion`:`first`}function te(e,o,s){p.copy(o.origin.value),f.copy(o.sunDir.value),m.copy(o.flow.value),y.copy(o.lightMix.value),t.copy(e.matrixWorldInverse),g.copy(_),a=e.scaled,n.copy(e.matrixWorld),l.copy(e.projectionMatrix),d.copy(o.horizonColor.value),r=o.charge?.value??0,i=o.bow?.value??0,o.stormTiming&&(b.copy(o.stormTiming.value),x.copy(o.stormAxis.value)),A=o.clock.value,M=o.mode.value,N=o.cloudNoise.value,P=o.weatherFieldMap.value,F=o.cloud.value,I=o.haze.value,L=o.night.value,R=o.sunset.value,z=o.rainfall.value,B=o.snowfall.value,V=o.rainFront.value,H=o.airSpeed.value,ee=s}return{resolve:O,stats:k,prepare:U,save:te,invalidate:()=>{ee=void 0}}}function mn(){let e={matrixWorld:new s,matrixWorldInverse:new s,projectionMatrix:new s,rayBasis:new w,asymmetric:!1,scaled:!1},t=new w,n=new s,r=new c,i=new w,a=new w,o=new c,l={value:new w},u={value:new w},d={value:new w},f={value:0};function p(s,c){e.projectionMatrix.copy(s.projectionMatrix);let p=e.projectionMatrix.elements,m=p[0],h=p[5],g=p[4],_=p[1],v=p[8],y=p[9];if(!Number.isFinite(m+h+v+y+g+_)||m<=0||h<=0||m*h<=g*_)throw RangeError(`Expected a finite perspective projection`);let b=i.setFromMatrix4(s.matrixWorld).determinant();if(!b||!Number.isFinite(b))throw RangeError(`Expected an invertible camera transform`);let x=Math.abs(b-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(s.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=x,x?e.matrixWorld.copy(s.matrixWorldInverse).invert():e.matrixWorld.copy(s.matrixWorld);let S=e.rayBasis;e.asymmetric=!!(v||y||g||_),e.asymmetric?S.set(m,g,v,_,h,y,0,0,1).invert().multiply(a.set(m,0,0,0,h,0,0,0,1)):S.identity(),x?(r.copy(c.skyAxis.value).applyMatrix3(i.setFromMatrix4(s.matrixWorldInverse)),o.copy(c.skyAxis.value).applyMatrix3(i.setFromMatrix4(e.matrixWorld).transpose())):(r.copy(c.skyAxis.value).transformDirection(s.matrixWorldInverse),o.copy(r));let{x:C,y:w,z:T}=r,{x:E,y:D,z:O}=o,k=O+E*S.elements[6]+D*S.elements[7]>0&&c.mode.value===0&&c.heightASL.value<217;k?(t.set(1-2*C*E,-2*C*D,-2*C*O,2*w*E,2*w*D-1,2*w*O,-2*T*E,-2*T*D,1-2*T*O),n.setFromMatrix3(t),x?n.invert():n.transpose(),e.matrixWorld.multiply(n),p[1]*=-1,p[4]*=-1,p[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let A=l.value.set(m*.5,p[4]*.5,(p[8]-1)*.5,p[1]*.5,h*.5,(p[9]-1)*.5,0,0,-1);if(f.value=x||e.asymmetric?1:0,f.value&&d.value.copy(A).invert().premultiply(i.setFromMatrix4(e.matrixWorld)),A.multiply(t),u.value.copy(A),c.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(u.value.multiply(S),k){let e=S.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}c.cameraBasis.value.multiply(n.setFromMatrix3(S))}return c.aspect.value=h/m,c.tanFov.value=1/h,e}return{projection:l,screen:u,skyToWorld:d,correctView:f,aim:p}}var hn=`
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
 }`,gn=`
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
 }`,_n={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function vn(e,n,r=rn){let i=new A({depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:r,fragmentShader:n}),a=new l(new t(2,2),i);return a.frustumCulled=!1,a}var yn=e=>new a(1,1,e);function bn(e){let t=new u,n=new u,r=new u,i=new u,a,o,s,c;function l(l){if(a=o=s=!1,c=e.getScissorTest?.()??!1,!e.isWebGLRenderer){c&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(i),a=!i.equals(l?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=l?.scissor??i.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();o=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(l&&c!==l.scissorTest){let t=e.getContext();s=t.isEnabled(t.SCISSOR_TEST)===c}}function d(){a&&e.setViewport(t),o&&e.setScissor(n),(s||!e.isWebGLRenderer&&c)&&e.setScissorTest(c)}return{save:l,restore:d}}function xn(e,t,n,r,a,l=null){let u=l?.makePass??vn,d=()=>(l?.target??yn)({type:i,depthBuffer:!1,stencilBuffer:!1}),f=Vt(a);l||Lt(n,f.volume.value);let p={clearDay:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:r.sunDir,moonDir:{value:new c(.45,.65,-.5).normalize()},lightMix:{value:new o(1,0)},...r,weatherFieldMap:{value:f.coverage},cloudNoise:f.volume,daylightAir:f.daylight,origin:{value:new c},skyAxis:{value:new c},heightASL:{value:0},updraft:{value:new c},cameraBasis:{value:new s},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new o},offset:{value:new o}},m=dn(p,{makePass:u,target:l?.target??yn});Object.assign(p,m.uniforms);let h=d(),g=new O,v=new _(-1,1,1,-1,0,1),y=u(p,sn,rn,`trace`);g.add(y);let b=pn(),x=new O,S=u({...b.resolve,pixelSize:p.pixelSize,offset:p.offset},fn,rn,`resolve`);x.add(S);let C=d(),w=d();b.resolve.presentFrame.value=h.texture;let T=mn(),E={skyTexture:{value:h.texture},toSky:T.projection,waterHorizon:p.horizonColor},D=u({...E,toSky:T.screen,skyToWorld:T.skyToWorld,correctView:T.correctView,aspect:p.aspect,tanFov:p.tanFov,horizonColor:p.horizonColor,night:p.night,haze:p.haze,mode:p.mode,skyAxis:p.skyAxis},gn,hn,`display`);D.name=`AllWeatherJS · Sky`,D.renderOrder=1e3,D.material.depthTest=!0,D.raycast=()=>{},e.add(D);let k=bn(n),A=()=>{b.invalidate(),m.invalidate()},j=l?null:n.domElement;return j?.addEventListener(`webglcontextrestored`,A),{uniforms:p,sky:D,shadow:m,reflection:E,invalidateHistory(e=!1){A(),e&&(m.release(),C.dispose(),w.dispose())},setCamera(e){t!==e&&(t=e,A())},render(e=`medium`){let r=_n[e]??_n.medium,i=l?.maxTextureSize??n.capabilities.maxTextureSize;t.updateWorldMatrix(!0,!1),p.origin.value.setFromMatrixPosition(t.matrixWorld),p.skyAxis.value.set(0,1,0),p.heightASL.value=p.origin.value.y;let a=T.aim(t,p),o=p.aspect.value,s=Math.abs(t.aspect-o)<1e-10?t.aspect:o,c=Math.max(1,Math.floor(Math.min(r.height*Math.min(1,Math.sqrt(2.4/s)),i/s))),u=Math.min(i,Math.max(1,Math.round(c*s))),d=p.airTravel.value;p.updraft.value.set(76*Math.sin(d*.013),48*Math.sin(d*.017),-59*Math.sin(d*.021));let f=c*65536+u,_=b.prepare(a,p,u,c,f);if(_===`hold`)return;h.setSize(u,c),C.setSize(u,c),w.setSize(u,c),h.viewport.set(0,0,...b.stats.traced),p.steps.value=_===`first`?Math.round(r.steps*1.5):r.steps,p.sampleBudget.value=r.steps,p.lightSteps.value=r.lights,b.resolve.previousFrame.value=_===`first`?null:C.texture;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.xr.enabled,j=n.getMRT?.();k.save(y),n.xr.enabled=!1;try{j&&n.setMRT(null),m.draw(n,e),n.setRenderTarget(h),n.render(g,v),n.setRenderTarget(w),n.render(x,v),[C,w]=[w,C],E.skyTexture.value=C.texture,b.save(a,p,f)}catch(e){throw A(),e}finally{n.xr.enabled=O,j&&n.setMRT(j),n.setRenderTarget(y,S,D),k.restore()}},stats:()=>({cloudTarget:[h.width,h.height],primarySteps:p.steps.value,lightSamples:p.lightSteps.value,layers:2,integration:`world-space volumetric cumulus and high cirrus`,noiseResolution:f.volume.value?.image.width,shadow:m.stats(),history:b.stats}),dispose(){j?.removeEventListener(`webglcontextrestored`,A),D.removeFromParent(),t=null;for(let e of[y,S,D])e.geometry.dispose(),e.material.dispose();h.dispose(),C.dispose(),w.dispose(),m.dispose(),f.dispose()}}}var Sn=()=>({value:new c}),Cn=()=>({value:new C}),wn=()=>({value:0}),Tn=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function En(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function Dn(){return{cloud:wn(),clock:wn(),sunset:wn(),night:wn(),haze:wn(),charge:wn(),bow:wn(),airTravel:wn(),groundWind:{value:new o},discharge:{value:new u(0,0,0,0)},stormAxis:{value:new u(0,0,0,0)},stormTiming:{value:new u(0,0,0,0)},horizonColor:Cn(),airSun:Cn(),solarDir:Sn(),sunDir:Sn(),flow:Sn(),flashPoint:Sn()}}function On(e,t){e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),e.airSun.value.copy(t.tint),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.clearDay.value=Math.max(0,1-t.clouds*1.9),e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),Ze(t.passage,e.stormAxis.value,e.stormTiming.value),e.charge.value=t.charge,e.bow.value=(t.rainbow??0)*(t.sunlight??0);let n=t.strike,r=n?.source??t.flash;e.flashPoint.value.set(n?.cloudX??r.x,r.y,n?.cloudZ??r.z),e.discharge.value.set(n?.returnStroke??0,n?.impact??0,n?.afterglow??0,n?.age??0)}async function kn({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i}={}){if(!e?.isScene||!Tn(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);En(r);let a=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await L(async()=>{let{createSkyBackend:e}=await import(`./gpu-FxgQE-h2.js`);return{createSkyBackend:e}},__vite__mapDeps([6,2,1,3]),import.meta.url);a=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i??=await Pt(),Mt(i);let o=xn(e,n,t,Dn(),i,a),s;return{sky:o.sky,shadowUniforms:o.shadow.uniforms,reflection:o.reflection,invalidateHistory(e){o?.invalidateHistory(e?.releaseTargets===!0)},stats(){return o?o.stats():s},setCamera(e){if(!o)throw Error(`Sky already disposed`);if(!Tn(e))throw TypeError(`Expected a PerspectiveCamera`);o.setCamera(e)},update(e,t=r){if(!o)throw Error(`Sky already disposed`);En(t),On(o.uniforms,e),o.render(t)},dispose(){if(!o)return;s=o.stats();let e=o;o=null,e.dispose()}}}var An=Object.freeze({low:Object.freeze({rain:640,snow:440,impacts:80,radius:13,groundRadius:6}),medium:Object.freeze({rain:1480,snow:1100,impacts:160,radius:17,groundRadius:8}),high:Object.freeze({rain:2700,snow:2100,impacts:280,radius:21,groundRadius:10})}),jn=(e,t=1)=>Math.min(t,Math.max(0,e)),Mn=(e,t)=>e-Math.floor(e/t)*t,Nn=2*Math.PI,Pn=()=>0,Fn=[`summer`,`spring`,`autumn`,`winter`];function In(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ln(e,t,n,r){let i=0;return{slots:Array.from({length:e},(e,a)=>{let o=t^Math.imul(a+1,2654435761),s=In(o),c=r?r[0]+(r[1]-r[0])*s:n?.018+.044*s:.004+.007*s,l=r?9.65-10.3*Math.exp(-600*c):n?.68+.97*s:10.8+8.2*s;return i+=l,{key:o,cycle:0,hidden:!1,x:0,y:0,z:0,vx:0,vz:0,alpha:0,angle:0,phase:Nn*In(o+1),size:c,speed:l,diameter:r||n?c:.3*c,drag:n?.77+.22*In(o+2):.49+.26*(1-s)}}),count:0,snow:n,meanSpeed:i/e}}function Rn(){return{x:0,y:0,z:0,age:0,life:0,size:0,snow:!1,dx:0,dz:0,slopeX:0,slopeZ:0,wetness:0,angle:0,margin:0}}function zn(e,t=0){if(e===void 0)return t;if(!Number.isFinite(e))throw TypeError(`Expected finite precipitation controls`);return e}function Bn({quality:e=`medium`,seed:t=1,groundAt:n=Pn,roofAt:r,volume:i,receiver:a,rainDensity:o=1,snowDensity:s=1,dropDiameters:c}={}){if(!Object.hasOwn(An,e))throw RangeError(`Unknown precipitation quality`);if(!Number.isInteger(t))throw TypeError(`The precipitation seed must be an integer`);if(typeof n!=`function`||r!=null&&typeof r!=`function`)throw TypeError(`Supply height sampling functions`);if(!Number.isFinite(o)||o<=0||o>6)throw RangeError(`Expected rainDensity in (0, 6]`);if(!Number.isFinite(s)||s<=0||s>6)throw RangeError(`Expected snowDensity in (0, 6]`);if(c!==void 0&&(!Array.isArray(c)||c.length!==2||!Number.isFinite(c[0])||!Number.isFinite(c[1])||c[0]<2e-4||c[1]>.006||c[0]>c[1]))throw RangeError(`Expected [min, max] drop diameters in metres, within 0.2–6 mm`);let l=An[e],u=o===1&&s===1?l:Object.freeze({...l,rain:Math.ceil(l.rain*o),snow:Math.ceil(l.snow*s)});if(a!==void 0&&typeof a?.intercept!=`function`)throw TypeError(`Expected a precipitation receiver with intercept()`);if(i!==void 0&&(!i||typeof i!=`object`||Array.isArray(i)))throw TypeError(`Expected a precipitation volume`);let d=zn(i?.radius,u.radius),f=d*2,p=zn(i?.above,10),m=zn(i?.below,6),h=p+m;if(d<=0||p<=0||m<=0||!Number.isFinite(f*f+h))throw RangeError(`Volume dimensions must be positive finite metres`);let g=Math.min(d,u.groundRadius)**2,_=Math.PI*g/(f*f*h),v=Math.min(1.25,m*5/24),y=Math.min(2,p/5),b=Math.min(1,d/u.radius)**2,x=.065*b,S=.95*b,C=Ln(u.rain,t,!1,c),w=c?C.meanSpeed:14.9,T=Ln(u.snow,t^1370327389,!0),E=Array.from({length:u.impacts},Rn),D={quality:e,budget:u,rain:0,snow:0,impacts:0,intercepted:0,received:0,groundSamples:0,roofSamples:0},O,k,A,j,M,N,P,F,I,L=1;function R(e,t){if(n===Pn)return 0;D.groundSamples++;let r=n(e,t);if(!Number.isFinite(r))throw TypeError(`groundAt must return a finite height`);return r}function z(e,t){if(!r)return-1/0;D.roofSamples++;let n=r(e,t);if(n===null)return-1/0;if(!Number.isFinite(n))throw TypeError(`roofAt must return a finite height or null`);return n}function B(e,t,n,i){return r&&(z(e,n)>t||z(e-i,n-i)>t||z(e+i,n-i)>t||z(e-i,n+i)>t||z(e+i,n+i)>t)}function V(e,t,n,r){if(D.impacts>=E.length||L<1&&In(e.key+Math.imul(e.cycle,1791398085)+10)>=L)return;let i=e.key^e.cycle,a=t?I?.35:.23:.29+.19*In(i+7),o=Math.max(0,(n-e.y)/e.speed);if(o>=a||o>r+.04)return;let s=e.x-e.vx*o,c=e.z-e.vz*o;if((s-k)**2+(c-j)**2>g)return;let l=R(s,c),u=.65+.55*In(i+9),d=Math.max(.105,u*(t?.086:.1035+.13*F));if(Math.abs(l-n)>.16||B(s,l,c,d))return;let f=R(s-d,c),p=R(s+d,c),m=R(s,c-d),h=R(s,c+d);if(Math.max(Math.abs(p-f),Math.abs(h-m))>1.7*d||Math.max(Math.abs(f+p-2*l),Math.abs(m+h-2*l))>.038)return;let _=E[D.impacts++];_.x=s,_.y=l,_.z=c,_.slopeX=(p-f)/(2*d),_.slopeZ=(h-m)/(2*d),_.age=o,_.life=a,_.snow=t,_.angle=In(i+8)*Nn,_.size=u,_.margin=d,_.dx=_.dz=0,_.wetness=F}function H(e){let t=0;for(let n=0;n<D.impacts;n++){let r=E[n];if(r.age+=e,r.age>=r.life||(r.x-k)**2+(r.z-j)**2>g)continue;let i=(r.snow?.095:r.age<.146?.035:0)*e;r.dx+=M*i,r.dz+=N*i;let a=r.margin+Math.max(Math.abs(r.dx),Math.abs(r.dz));B(r.x,r.y,r.z,a)||Math.abs(R(r.x,r.z)-r.y)>.03||(E[n]=E[t],E[t++]=r)}D.impacts=t}function ee(e,t,n,r,i){let o=e.x-e.vx*t,s=e.y+e.speed*t,c=e.z-e.vz*t,l=Math.max(r,i);if(s<=l)return!1;let u=e.y>=l?1:(s-l)/(e.speed*t);if(e.y<=n){let t=s-R(o,c);if(t<=0)return!1;u=Math.min(u,t/(t+(n-e.y)))}return a.intercept(o,s,c,o+e.vx*t*u,s-e.speed*t*u,c+e.vz*t*u,.5*e.diameter,u)?(D.received++,D.intercepted++,!0):!1}function U(e,t,n,r){let i=Math.min(8,Math.ceil(Math.max(Math.abs(e.vx),Math.abs(e.vz))*n/.25));for(let a=1;a<i;a++){let o=n*a/i;if(e.y+e.speed*o>=r&&t+e.speed*o<=z(e.x-e.vx*o,e.z-e.vz*o))return D.intercepted++,!0}return!1}function te(e,t,n,r,i,o){if(e.y+e.speed*n<i||o&&U(e,e.y-(t?.5*e.size:0),n,i))return;let s=z(e.x,e.z),c=R(e.x,e.z);a&&!t&&r&&ee(e,n,c,s,i)||(s>=i&&s>c?D.intercepted++:r&&c>=i&&V(e,t,c,n))}function W(e,t,n,o){let{slots:s,snow:c}=e,l=t*s.length,u=o?0:e.count;e.count=l<.5?0:Math.ceil(l);let p=A-m,g=d*d,_=O*(c?1.71:1.04),b=P*.045,C=Math.max(Math.abs(M),Math.abs(N))*(1+b),w=r&&(c?C*.99+.17:C*.75)*n>.25,T=0;for(let t=0;t<e.count;t++){let e=s[t],r=t>=u;e.alpha=0;let o=e.phase+_,m=b?e.drag*(1+b*Math.sin(o)):e.drag;e.vx=M*m,e.vz=N*m,c&&(e.vx+=.17*Math.cos(o),e.vz+=.13*Math.sin(o*1.31),e.angle=o*.71),r?(e.y=p+Mn(h*In(e.key+3)-O*e.speed,h),e.cycle=Math.floor(O*e.speed/h),e.hidden=!1):(e.x+=e.vx*n,e.z+=e.vz*n,e.y-=e.speed*n);let C=r||e.y<p||e.y>=p+h;if(C){r||((i||a)&&!e.hidden&&n>0&&e.y<p&&te(e,c,n,t+1<=l,p,w),e.y=p+Mn(e.y-p,h),e.cycle++,e.hidden=!1);let o=e.key^Math.imul(e.cycle,2246822507);e.x=k+f*(In(o+4)-.5),e.z=j+f*(In(o+5)-.5)}let E=e.x-k,P=e.z-j;if((Math.abs(E)>d||Math.abs(P)>d)&&(E=Mn(E+d,f)-d,P=Mn(P+d,f)-d,e.x=k+E,e.z=j+P,e.hidden=!1,C=!0),e.hidden)continue;let F=e.y-(c?.5*e.size:0);if(w&&!C&&U(e,F,n,p)){e.hidden=!0;continue}let I=z(e.x,e.z),L=R(e.x,e.z);if(a&&!c&&!C&&t+1<=l&&n>0&&ee(e,n,L,I,p)){e.hidden=!0;continue}if(e.y<=L||F<=I){e.hidden=!0,I>L?D.intercepted++:t+1<=l&&V(e,c,L,r?.5:n);continue}let B=e.y-A,H=E*E+P*P;if(H>=g)continue;let W=jn((g-H)/(.47*d*d))*jn((e.y-p)/v)*jn((p+h-e.y)/y)*jn((H+B*B-x)/S);W&&(e.alpha=W*Math.min(1,l-t),T++)}return T}function G(e,t={},n){let r=zn(e.x,NaN),a=zn(e.y,NaN),o=zn(e.z,NaN);if(!Number.isFinite(r+a+o))throw TypeError(`Expected a finite eye position`);let s=zn(t.time,(O??0)+zn(n)),c=zn(n,O===void 0?0:s-O),l=O===void 0||c<0||c>.25||s<O||Math.abs(s-O-c)>.5||(r-k)**2+(o-j)**2>d**2||Math.abs(a-A)>h/2;M=zn(t.windX),N=zn(t.windZ),P=jn(zn(t.wind),2);let f=jn(zn(t.rain)),p=jn(zn(t.snow));F=jn(zn(t.wetness,f));let m=typeof t.season==`string`?Fn.indexOf(t.season):zn(t.season);if(!Number.isInteger(m)||!Fn[m])throw RangeError(`Unknown season`);if(I=m===3,i){let e=_*(f*u.rain*w*.385+p*u.snow*1.165*(I?.35:.23));L=e>0?Math.min(1,.84*u.impacts/e):1}return O=s,k=r,A=a,j=o,D.groundSamples=D.roofSamples=D.intercepted=D.received=0,l?D.impacts=0:H(c),D.rain=W(C,f,c,l),D.snow=W(T,p,c,l),D}return{rain:C,snow:T,impacts:E,update:G,stats:D}}var Vn=e=>Math.min(1,Math.max(0,e)),Hn=e=>Math.exp(-e*e);function Un(e,t=!1){let r=e===`rain`?16:64,i=new Uint8Array(r*64*4),a=0;for(let n=0;n<64;n++)for(let o=0;o<r;o++){let s=(2*o+1)/r-1,c=(2*n+1)/64-1,l=Math.hypot(s,c),u=Math.atan2(c,s),d=0,f=1;if(e===`rain`){let e=.5*(c+1);d=t?Hn(s*(2.14+e*.61))*Math.sin(Math.PI*e)**.82*(1-.39*e):Hn(s*(1.66+e))*Vn(e*18)*(1-e**1.6)}else if(e===`snow`)d=Vn((.84+.09*Math.sin(6*u)+.05*Math.cos(9*u)-l)*2.8)*Hn(l*1.22);else if(e===`ring`){let e=l+.011*Math.cos(u*5)+.007*Math.sin(u*9),t=Hn((e-.82)*24),n=Hn((e-.72)*15);d=(t+.59*n+.26*Hn((e-.46)*18))*(.77+.23*Math.cos(2*u+.8)),f=1-.91*n}else{for(let e=-3;e<=3;e++){let t=.46+.35*Math.sin(8.9*e+4),n=e*(.18+.09*c);d+=Hn((s-n)*21)*(Hn((c-t)*11)+.73*Hn((c-t+.42)*3.2))}d+=.5*Hn(s*2)*Hn((c+.7)*6)}i[a++]=Math.round(228*f),i[a++]=Math.round(242*f),i[a++]=Math.round(255*f),i[a++]=Math.round(255*Vn(d))}let o=new n(i,r,64);return o.magFilter=M,o.minFilter=f,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Wn(n,i,a,o){let s=new t(1,1),c=new e(new Float32Array(a*4).fill(1),4);s.setAttribute(`color`,c.setUsage(r));let l=new d({map:Un(i),vertexColors:!0,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),u=new D(s,l,a);u.name=`Precipitation `+i,u.renderOrder=o,u.visible=u.frustumCulled=!1,u.raycast=()=>{},u.instanceMatrix.setUsage(r),u.count=0,n.add(u);function f(e,t,n,r){let i=u.count++,a=u.instanceMatrix.array,o=i*16;a[o]=t.x,a[o+1]=t.y,a[o+2]=t.z,a[o+4]=n.x,a[o+5]=n.y,a[o+6]=n.z,a[o+8]=t.y*n.z-t.z*n.y,a[o+9]=t.z*n.x-t.x*n.z,a[o+10]=t.x*n.y-t.y*n.x,a[o+12]=e.x,a[o+13]=e.y,a[o+14]=e.z,c.array[4*i+3]=r}function p(){if(u.visible=u.count>0,u.visible)for(let e of[u.instanceMatrix,c])e.clearUpdateRanges(),e.addUpdateRange(0,u.count*e.itemSize),e.needsUpdate=!0;return+!!u.visible}function m(){u.removeFromParent(),u.dispose(),l.map.dispose(),l.dispose(),s.dispose()}return{mesh:u,draw:f,finish:p,dispose:m}}function Gn(e,t){let{x:n,z:r}=t,i=t.size*(.1035+.13*t.wetness);if(!e(n,r,i))return!1;let a=i*(Math.SQRT2-1);return e(n-i,r-a,0)&&e(n-i,r+a,0)&&e(n+i,r-a,0)&&e(n+i,r+a,0)&&e(n-a,r-i,0)&&e(n+a,r-i,0)&&e(n-a,r+i,0)&&e(n+a,r+i,0)}function Kn({scene:e,quality:t,seed:n,groundAt:r,roofAt:i,volume:a,exposure:o=.015,ringAt:l,receiver:u,rainDensity:d,snowDensity:f,dropDiameters:p}={}){if(!e?.isObject3D)throw TypeError(`Supply a Three.js scene or world-space group`);if(!Number.isFinite(o)||o<=0)throw RangeError(`Expected positive exposure in seconds`);if(l!==void 0&&typeof l!=`function`)throw TypeError(`Expected a ringAt function`);let m=Bn({quality:t,seed:n,groundAt:r,roofAt:i,volume:a,receiver:u,rainDensity:d,snowDensity:f,dropDiameters:p}),{budget:h}=m.stats,_=new k;_.name=`AllWeatherJS precipitation`;let v=Wn(_,`ring`,h.impacts,1),y=Wn(_,`splash`,h.impacts,2),b=Wn(_,`snow`,h.snow+h.impacts,3),S=Wn(_,`rain`,h.rain,3),C=S.mesh.material,w=C.map,T,E=[v,y,b,S];e.add(_);let D={...m.stats,rings:0,splashes:0,powder:0,draws:0},O=new c,A=new c,j=new c,M=new c,N=new c,P=new c,F=new c,I=new s,L=new g,R=new x,z=R.center,B=!1,V,H,ee,U,te,W;function G(e){return Math.min(U*e/V,ee*Math.abs(1-e/H))}function ne(e){R.radius=.21;for(let t=0;t<m.rain.count;t++){let n=m.rain.slots[t];if(n.alpha&&(P.set(-n.vx,n.speed,-n.vz).multiplyScalar(W),W>.015&&(R.radius=.5*P.length()+.015),z.set(n.x,n.y,n.z).addScaledVector(P,.5),L.intersectsSphere(R))){if(F.subVectors(O,z),N.crossVectors(P,F),N.lengthSq()<1e-10&&N.copy(A),e){let e=F.dot(M);if(e<=0)continue;let t=n.diameter,r=G(e),i=e/V,a=Math.max(2.15*i,Math.sqrt(t*t+1.32*r*r)),o=P.length(),s=1+.83*r/o,c=.58+.31*Math.cos(n.phase+.78*n.y)+.11*Math.sin(2.3*n.phase),l=Vn(1-t/(1.72*i)),u=(t/a)**.74*(1+2.45*l)/s,d=1/(1+e*.063);N.setLength(a),P.multiplyScalar(s),S.draw(z,N,P,Vn(n.alpha*te*(.15+.72*c)*u*d))}else{let e=Math.max(n.size,F.length()*.00135);N.setLength(e),S.draw(z,N,P,n.alpha*.57*Math.sqrt(n.size/e))}}}R.radius=.08;for(let t=0;t<m.snow.count;t++){let n=m.snow.slots[t];if(!n.alpha||(z.set(n.x,n.y,n.z),!L.intersectsSphere(R)))continue;let r=n.size,i=n.alpha*.88;if(e){let e=F.subVectors(O,z).dot(M);if(e<=0)continue;let t=r*.5,n=G(e);r=Math.sqrt(t*t+n*n),i*=t*t/(r*r)*Math.min(1,te)}let a=r*Math.cos(n.angle),o=r*Math.sin(n.angle);N.copy(A).multiplyScalar(a).addScaledVector(j,o),P.copy(j).multiplyScalar(a).addScaledVector(A,-o),b.draw(z,N,P,i)}}function re(e){R.radius=.3;for(let t=0;t<m.stats.impacts;t++){let n=m.impacts[t];if(z.set(n.x,n.y+.012,n.z),!L.intersectsSphere(R))continue;let r=n.age/n.life,i=n.dx*n.slopeX+n.dz*n.slopeZ;if(n.snow){let e=n.size*(.047+r*.125);z.x+=n.dx,z.y+=i+.041*Math.sin(r*Math.PI),z.z+=n.dz,N.copy(A).multiplyScalar(e),P.copy(j).multiplyScalar(e*.47),b.draw(z,N,P,.34*(1-r)**2*(1-.67*n.wetness)),D.powder++;continue}if(n.wetness>.03&&(!l||Gn(l,n))){let e=n.size*(.047+(.16+.26*n.wetness)*(1-(1-r)**2)),t=e*Math.cos(n.angle),i=e*Math.sin(n.angle);N.set(t,n.slopeX*t+n.slopeZ*i,i),P.set(i,n.slopeX*i-n.slopeZ*t,-t),v.draw(z,N,P,.65*n.wetness*(1-r)**1.55)}let a=n.age/.146;if(a<1){let t=e?.34+.14*Math.sin(n.angle):1,r=(.038+Math.sin(Math.PI*a)*.107)*n.size*t;z.x+=n.dx,z.y+=i+r*.42,z.z+=n.dz,N.copy(A).multiplyScalar(n.size*(.055+.148*a)*t),P.copy(j).multiplyScalar(r),y.draw(z,N,P,(e?.44*te:.78)*(1-a))}}}function ie(e,t,n,r){if(B)return D;if(!e?.isCamera)throw TypeError(`Supply a Three.js camera`);if(e.getWorldPosition(O),W=r?.exposure??o,!Number.isFinite(W)||W<=0)throw RangeError(`Expected positive exposure in seconds`);if(r){let{height:n,maxRadius:i}=r;if(H=r.focus,ee=r.aperture,!e.isPerspectiveCamera||![n,i,H,ee].every(Number.isFinite)||n<=0||i<0||H<=0||ee<0)throw RangeError(`Expected perspective optics with positive height and focus, nonnegative aperture and maxRadius`);V=.5*n*Math.abs(e.projectionMatrix.elements[5]),U=2*i,M.setFromMatrixColumn(e.matrixWorld,2).normalize(),te=.17+.83*(t?.daylight??1)+.48*(t?.charge??0)}C.map=r?T??=Un(`rain`,!0):w;let i=m.update(O,t,n);for(let e of E)e.mesh.count=0;A.setFromMatrixColumn(e.matrixWorld,0).normalize(),j.setFromMatrixColumn(e.matrixWorld,1).normalize(),I.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),L.setFromProjectionMatrix(I,e.coordinateSystem,e.reversedDepth),D.powder=D.draws=0,ne(!!r),re(!!r);for(let e of E)D.draws+=e.finish();return D.rain=S.mesh.count,D.snow=b.mesh.count-D.powder,D.rings=v.mesh.count,D.splashes=y.mesh.count,D.impacts=i.impacts,D.groundSamples=i.groundSamples,D.roofSamples=i.roofSamples,D.intercepted=i.intercepted,D.received=i.received,D}function ae(){if(!B){B=!0,_.removeFromParent(),C.map=w,T?.dispose();for(let e of E)e.dispose();for(let e of Object.keys(D))typeof D[e]==`number`&&(D[e]=0)}}return{group:_,update:ie,stats:D,dispose:ae}}var qn=new WeakMap,Jn=[`summer`,`spring`,`autumn`,`winter`],Yn=[`rain`,`wind`,`storm`,`snow`,`shelter`,`drips`,`gutter`,`season`,`windPan`,`gust`],Xn=`allweather-sound-v1`;function Zn(e,t=0,n=1){if(!Number.isFinite(e))throw TypeError(`Expected a finite sound control`);return Math.max(t,Math.min(n,e))}function Qn(e,t){if(e===`windPan`)return Zn(t,-1,1);if(e===`gust`)return Zn(t);if(e===`season`){let e=typeof t==`string`?Jn.indexOf(t):t;if(!Number.isInteger(e)||!Jn[e])throw RangeError(`Unknown season`);return e}return t===null&&(e===`drips`||e===`gutter`)?null:Zn(t)}function $n(e,t){let n=qn.get(e);return n||(n=e.audioWorklet.addModule(t).catch(t=>{throw qn.delete(e),t}),qn.set(e,n)),n}function er(e,{seed:t=1,volume:n=.7,destination:r=e?.destination,workletURL:i=new URL(``+new URL(`sound-dsp-CNPxxfa_.js`,import.meta.url).href,``+import.meta.url)}={}){if(!e||!r)throw TypeError(`Supply an audio context and destination`);if(!Number.isInteger(t))throw TypeError(`The weather seed must be an integer`);n=Zn(n);let a={rain:0,wind:0,storm:0,snow:0,shelter:0,drips:null,gutter:null,season:0,windPan:0,gust:0},o={...a},s,c,l,u=!1,d=!1,f=[];function p(e={}){if(u)return;let t=!1;for(let n of Yn){let r=e[n];o[n]=r===void 0?a[n]:Qn(n,r),a[n]!==o[n]&&(t=!0)}t&&(Object.assign(a,o),s&&s.port.postMessage({weather:a}))}async function m(o){if(u)throw Error(`This weather sound has been disposed`);if(e.state===`closed`)throw Error(`The audio context is closed`);if(e.state!==`running`&&!e.startRendering)throw Error(`Resume your AudioContext from the play gesture first`);if(!e.audioWorklet||typeof AudioWorkletNode>`u`)throw Error(`Weather sound needs AudioWorklet on HTTPS or localhost`);if(p(o),s)return!0;if(l)return l;let m=$n(e,i).then(()=>{if(l!==m||u)return!1;let i=new AudioWorkletNode(e,Xn,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{seed:t,state:a}}),o=e.createGain();o.gain.value=d?0:n;try{i.connect(o),o.connect(r)}catch(e){throw h(i,o),e}return s=i,c=o,i.onprocessorerror=()=>{s===i&&g()},i.port.onmessage=()=>{s===i&&f.shift()?.(!0)},!0}).finally(()=>{l===m&&(l=void 0)});return l=m,m}function h(e,t){e.onprocessorerror=null,e.port.onmessage=null,e.port.postMessage({end:!0}),e.port.close(),e.disconnect(),t.disconnect()}function g(){l=void 0;for(let e of f.splice(0))e(!1);s&&h(s,c),s=c=void 0}function _(){if(!c)return;let t=c.gain,r=e.currentTime;if(t.cancelAndHoldAtTime)t.cancelAndHoldAtTime(r);else{let e=t.value;t.cancelScheduledValues(r),t.setValueAtTime(e,r)}t.linearRampToValueAtTime(d?0:n,r+.022)}function v({distance:t=1200,pan:n=0,strength:r=.8,at:i=e.currentTime}={}){if(!s||u||e.state===`closed`)return null;let a=Zn(t,0,1e5),o=Zn(i,0,2**53-1)+a/343;return s.port.postMessage({strike:{arrival:o,distance:a,pan:Zn(n,-1,1),strength:Zn(r)}}),o}function y(e,t,n){if(!s||u)return null;let r=e.x-(t?.x??0),i=(e.y??0)-(t?.y??0),a=e.z-(t?.z??0),o=n?.x??1,c=n?.y??0,l=n?.z??0,d=Math.hypot(r,i,a),f=d*Math.hypot(o,c,l);return v({distance:d,pan:f>0?(r*o+i*c+a*l)/f:0,strength:e.strength})}return{play:m,update:p,thunder:v,lightning:y,stop:g,flush(){return!s||e.state===`closed`?Promise.resolve(!1):new Promise(e=>{f.push(e),s.port.postMessage({flush:!0})})},mute(e=!0){d=!!e,_()},setVolume(e){n=Zn(e),_()},dispose(){u=!0,g()},get playing(){return!!s},get muted(){return d},get volume(){return n}}}var tr={summer:{season:0,day:205,hour:15+52/60,north:78,seed:2885,pitch:.23,yaw:.09,preset:`fair`,weather:{clouds:.36,speed:1.4,fog:.01}},autumn:{season:2,day:276,hour:17+7/60,north:60,seed:2026,channel:1950,pitch:.047,yaw:.24,adjust:.41,preset:`fair`,weather:{clouds:.42,speed:7.6},leafWater:.57,wetness:.28},winter:{season:3,day:355,hour:16.6,north:92,seed:2885,pitch:.028,yaw:.29,adjust:.05,preset:`snow`,weather:{clouds:.42,snow:.61,fog:.02,speed:1.2},snowCover:.94},spring:{season:1,day:107,hour:7+11/60,north:-96,seed:929,pitch:.1,yaw:.17,adjust:-.12,preset:`fair`,weather:{clouds:.27,speed:2.4,fog:.095},leafWater:.73,wetness:.29},after:{season:0,day:225,hour:17+4/60,north:255,seed:2885,pitch:.164,yaw:.24,adjust:.11,preset:`fair`,weather:{clouds:.52,speed:3.6,fog:.104},leafWater:1,wetness:.94},blue:{season:0,day:270,hour:19+37/60,north:-129,seed:929,pitch:.082,yaw:.24,adjust:.18,preset:`fair`,weather:{clouds:.17,speed:1.2,fog:.198},leafWater:.43,wetness:.39}};function nr(e){let t=rr(e),n=e.get(`season`),r=e.get(`front`);if(r!==null&&/^(?:\d{1,2}(?:\.\d{1,3})?)?$/.test(r)&&+r<30){let i=n===`summer`?`summer`:`autumn`,a=tr[i];return{view:t,season:i,preset:a.preset,curated:!0,edits:{},front:+r,hour:e.has(`time`)?or(e).hour:a.hour}}let i=[`preset`,`time`,`clouds`,`rain`,`speed`,`snow`,`fog`].some(t=>e.has(t)),a=Object.hasOwn(tr,n)?n:!n&&!i&&t===`valley`?`autumn`:null,o=tr[a],s=!e.has(`preset`)&&ar(e,`snow`).snow!==void 0,c=!!o&&!e.has(`preset`)&&(!s||o.preset===`snow`),l=or(e),u=!i&&!o&&t!==`valley`,d=c?o.preset:s?`snow`:u?`rain`:l.preset;return{view:t,season:a,preset:d,hour:e.has(`time`)?l.hour:o?.hour??(u?16+40/60:l.hour),curated:c,edits:ar(e,d)}}function rr(e){let t=e.get(`view`);return t===`grove`||t===`leaf`?t:`valley`}function ir(e,t){let n=new URL(e);return t===`valley`?n.searchParams.delete(`view`):n.searchParams.set(`view`,t),n.href}function ar(e,t){let n={};for(let r of[`clouds`,`speed`,t===`snow`?`snow`:`rain`,`fog`]){let t=e.get(r),i=r===`speed`?36:100;!t||!/^\d{1,3}(?:\.\d)?$/.test(t)||+t>i||(n[r]=r===`speed`?+t:Math.round(+t)/100)}return t===`storm`&&n.rain!==void 0&&(n.storm=n.rain),n}function or(e){let t=e.get(`preset`),n=Object.hasOwn(ot,t)?t:`fair`,r=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(e.get(`time`));return{preset:n,hour:r?Number(r[1])+Number(r[2])/60:17+40/60}}var K=e=>document.getElementById(e),q=K(`sky`),sr=K(`status`),cr,lr,ur,dr={},fr=matchMedia(`(prefers-reduced-motion: reduce)`).matches,pr=matchMedia(`(max-width: 760px)`).matches,mr=matchMedia(`(pointer: coarse), (hover: none)`).matches,hr=mr&&Math.min(innerWidth,innerHeight)<760,gr=z(K(`scope`)),_r=new URLSearchParams(location.search),vr=location.href,yr=_r.get(`quality`),br={...nr(_r),quality:[`low`,`medium`,`high`].includes(yr)?yr:pr||hr?`medium`:`high`},J,xr=br.season,Sr=br.curated,Cr=()=>tr[xr],wr=()=>(Cr()?.yaw??0)+Math.max(0,1.39-innerWidth/Math.max(1,innerHeight))*(J?.stormFront?.174:Cr()?.adjust??.266),Tr=()=>Cr()?.pitch??.19,Er=wr(),Y=br.quality,X=!fr&&!_r.has(`paused`),Dr=1,Or=!0,kr,Ar,jr=!1,Z,Mr,Nr,Pr,Q,Fr,Ir=0,Lr=!1,Rr=new O,$=new y(52,1,.08,4e4),zr=new c;$.position.set(0,52,0),$.rotation.order=`YXZ`,$.rotation.set(Tr(),Er,0,`YXZ`);var Br=e=>String(e).padStart(2,`0`);function Vr(e,t){e.getAttribute(`aria-pressed`)!==String(t)&&e.setAttribute(`aria-pressed`,String(t))}function Hr(e,t){let n=K(e);n.dataset.value=t??``;for(let e of n.querySelectorAll(`button`))Vr(e,e.dataset.value===t)}function Ur(e,t){let n=K(e);n.addEventListener(`click`,e=>{let r=e.target.closest(`button`);r&&n.contains(r)&&t(r.dataset.value)})}function Wr(e){sr.hidden=!1,sr.textContent=e,setTimeout(()=>{sr.textContent===e&&(sr.hidden=!0)},4200)}function Gr(){Or=!0}function Kr(e,t,n){let r=K(e);if(+r.value!==t&&(r.value=t),r.getAttribute(`aria-valuetext`)===n)return;(e===`hour`?r.parentNode:r).style.setProperty(`--level`,100*t/r.max+`%`),e===`hour`&&K(`play`).style.setProperty(`--day`,100*t/1440+`%`),r.setAttribute(`aria-valuetext`,n);let i=K(e+`-value`);i.value!==n&&(i.value=n)}function qr(){let e=J.state,t=e.speed.toFixed(1);K(`wind-now`).textContent!==t&&(K(`wind-now`).textContent=t);let n=Math.floor(e.hour*60+1e-5)%1440;Kr(`hour`,n,Br(Math.floor(n/60))+`:`+Br(n%60)),K(`light`).classList.toggle(`night`,e.sun.y<-.02)}var Jr=(e,t)=>e===`speed`?t.toFixed(1)+` m/s`:Math.round(t)+`%`,Yr=[`clouds`,`speed`,`rain`,`fog`],Xr=!1,Zr,Qr=new Set;function $r(e,t={}){let n={...ot[e],...Sr?Cr().weather:null,...t};Xr=e===`snow`,Zr=e,K(`phase`).textContent=Xr?`Snow`:`Rain`,Qr.clear();for(let e of Object.keys(t))e!==`storm`&&Qr.add(e);Hr(`preset`,Qr.size||Sr?null:e),Hr(`moments`,Sr&&!Qr.size?xr:null);for(let e of Yr){let t=e===`speed`?n.speed:Math.round((e===`rain`&&Xr?n.snow:n[e])*100);Kr(e,t,Jr(e,t))}Hr(`quality`,Y),qr()}function ei(e=br){ur?.dispose(),ur=void 0;let{season:t,preset:n,hour:r,edits:i={}}=e;xr=t,Sr=e.curated;let a=Cr(),o=Sr||Object.keys(i).length?{...ot[n],...Sr?a.weather:null,...i}:n,s=e.front===void 0?null:Xe({seed:a.seed}),c=!!e.front;if(J=lt({preset:o,seed:a?.seed??2885,hour:r,north:a?.north??60,stormFront:s,day:a?.day??236,transition:1.55,season:a?.season??0,timeScale:6,flashes:!fr,rainbow:xr===`after`&&Sr?1:0,onLightning:e=>{jr&&!c&&(e.y=Math.min(e.y,Math.max($.position.y,Pr?.groundAt(e.x,e.z)??0)),zr.setFromMatrixColumn($.matrixWorld,0),kr.lightning(e,$.position,zr))}}),Sr)for(let e of[`leafWater`,`wetness`,`snowCover`])a[e]!==void 0&&(e===`snowCover`||i.rain===void 0)&&(J.state[e]=a[e]);i.snow!==void 0&&(J.state.snowCover=i.snow),c&&J.update(e.front),c=!1,$r(n,i),ti()}function ti(){let e=J.state.passage,t=K(`front`);Vr(t,!!e),t.title=e?`Stop the storm front`:`Play a 30-second storm front`,t.setAttribute(`aria-label`,t.title),e&&(K(`remaining`).textContent=Math.ceil(30-e.phase)+` s`,t.style.setProperty(`--progress`,e.progress.toFixed(3)))}function ni(e){if(!e.passage){K(`front`).getAttribute(`aria-pressed`)===`true`&&(ti(),$r(Zr),ai());return}let t=Math.ceil(30-e.passage.phase)+` s`;if(K(`remaining`).textContent!==t&&(K(`remaining`).textContent=t),K(`front`).style.setProperty(`--progress`,e.passage.progress.toFixed(3)),!K(`panel`).hidden)for(let t of Yr){let n=t===`speed`?Math.round(e.speed*10)/10:Math.round(e[t]*100);Kr(t,n,Jr(t,n))}}function ri(e,t,n){let r=Xr&&!t,i=t?e.precipitation:{seed:182,volume:r?{radius:10.2,above:5.7,below:4.25}:void 0},a=Kn({scene:Rr,quality:n,groundAt:r?void 0:e.groundAt,snowDensity:Xr?6:1,...i});lr.attach(a.group),Nr?.dispose(),Nr=a}function ii(e,t){let{preset:n,hour:r}=tr[e];ei({season:e,preset:n,hour:r,curated:!0,front:t}),Q?.reset(),ri(Q??Pr,!!Q,Y),Mr.invalidateHistory(),ci(!0),hi=void 0,fi(!1),Gr(),ai()}function ai(){let e=new URL(ir(location.href,Fr)),t=e.searchParams;xr?t.set(`season`,xr):t.delete(`season`),Sr?t.delete(`preset`):t.set(`preset`,Zr);let n=J.state.passage;if(n){let e=Math.round((J.state.hour-n.phase/600+24)*60)%1440;t.set(`time`,Br(Math.floor(e/60))+`:`+Br(e%60)),t.set(`front`,Math.min(29.999,n.phase).toFixed(3))}else t.delete(`front`),t.set(`time`,K(`hour-value`).value);X?t.delete(`paused`):t.set(`paused`,``),_r.has(`quality`)||Y!==br.quality?t.set(`quality`,Y):t.delete(`quality`);for(let e of[...Yr,`snow`])t.delete(e);for(let e of Qr)t.set(e,K(e===`snow`?`rain`:e).value);history.replaceState(null,``,e)}var oi,si;function ci(e=!1){cr?.refresh();let t=Math.max(1,innerWidth),n=Math.max(1,innerHeight),r=Math.min(devicePixelRatio,Y===`high`?1.5:Y===`medium`&&!hr?1.25:1);(oi!==t||si!==n||Z.getPixelRatio()!==r)&&(Z.setDrawingBufferSize(t,n,r),oi=t,si=n);let i=wr();$.aspect=Math.max(1,innerWidth)/Math.max(1,innerHeight),Q?e?Q.position($,Fr):Q.fit($,Fr):($.near=.08,$.fov=$.aspect<1?63:52,e?($.position.set(0,52,0),$.rotation.set(Tr(),i,0,`YXZ`)):$.rotation.y+=i-Er,$.updateProjectionMatrix(),Pr?.place(xr,$,i,Y)),Er=i,Gr()}async function li(e,t,n=!1){let r=++Ir,i=e!==`valley`,a=i?!Q||t!==Y:!Pr,o=n||e!==Fr,s=i&&!!Pr,c;Hr(`view`,e),Hr(`quality`,t),q.setAttribute(`aria-busy`,`true`);try{if(a){if(i){let{createWoodland:e}=await L(async()=>{let{createWoodland:e}=await import(`./woodland-BtA5xjoe.js`);return{createWoodland:e}},__vite__mapDeps([7,2,8]),import.meta.url);if(r!==Ir)return;c=await e(Rr,Z,t)}else{let[{createValley:e},t,n,i]=await Promise.all([L(()=>import(`./valley-YqFeTU_4.js`),__vite__mapDeps([9,2,8]),import.meta.url),Z.isWebGPURenderer?L(()=>import(`./valley-gpu-Cmy3PJgp.js`),__vite__mapDeps([10,1,2,3]),import.meta.url):null,Z.isWebGPURenderer?L(()=>import(`./lens-gpu-DClzx3TA.js`),__vite__mapDeps([0,1,2,3]),import.meta.url):null,U(Z)]);if(r!==Ir)return;c=e(Rr,Mr,t?.valleyMaterial,Z,n?.gpuMaterial,i)}}if(r!==Ir){c?.dispose();return}n&&ei(),(a||n||t!==Y)&&ri(c??Q??Pr,i,t),a&&(cr?.attach?.(c.surface),Pr?.dispose(),Q?.dispose(),Pr=i?void 0:c,Q=i?c:void 0,c=void 0),Fr=e,Y=t,n&&(Hr(`quality`,Y),Q?.reset(),di(1),cr?.reset(),ui(fr||_r.has(`paused`))),Mr.invalidateHistory({releaseTargets:s&&Z.isWebGPURenderer}),ci(o),hi=void 0,q.dataset.view=Fr;let l=K(`view`).querySelector(`[aria-pressed=true]`);q.setAttribute(`aria-label`,l.title+`. Drag to look around.`),n?history.replaceState(null,``,vr):q.dataset.ready&&ai()}catch(e){if(c?.dispose(),r!==Ir)return;if(!Fr)throw e;Hr(`view`,Fr),Hr(`quality`,Y),console.error(e),Wr(`Could not load this view. Try again.`)}finally{r===Ir&&q.removeAttribute(`aria-busy`)}}function ui(e){X=!e,Vr(K(`play`),X),K(`play`).title=(X?`Pause`:`Play`)+` (space)`,K(`play`).setAttribute(`aria-label`,X?`Pause`:`Play`),jr&&kr.mute(!X),Gr()}function di(e){Dr=e,K(`rate`).textContent=e+`×`,K(`rate`).setAttribute(`aria-label`,`Playback speed `+e+`×`)}function fi(e){K(`open`).setAttribute(`aria-expanded`,String(e)),K(`panel`).hidden=!e,e&&(K(`preset`).querySelector(`[aria-pressed=true]`)??K(`preset`).querySelector(`button`)).focus({preventScroll:!0})}function pi(){return li(br.view,br.quality,!0)}function mi(){K(`front`).onclick=()=>{J.stormFront?(J.setStormFront(null),$r(Zr),ti(),Mr.invalidateHistory(),Gr(),ai()):(di(1),ui(!1),ii(xr===`summer`?`summer`:`autumn`,0))},Ur(`view`,e=>{fi(!1),li(e,K(`quality`).dataset.value)}),Ur(`quality`,e=>li(K(`view`).dataset.value,e)),Ur(`moments`,ii),Ur(`preset`,e=>{let t=Xr!==(e===`snow`);if(Sr=!1,J.state.rainbow=0,J.set(e,{immediate:!X}),ti(),!X){let{rain:t,snow:n}=ot[e];Object.assign(J.state,{wetness:t,leafWater:t,snowCover:n}),Mr.invalidateHistory(),Q?.reset()}$r(e),(t||!X)&&ri(Q??Pr,!!Q,Y),Gr(),ai()});for(let e of Yr)K(e).oninput=t=>{let n=+t.target.value;J.stormFront&&(J.setStormFront(null),$r(Zr),ti(),Mr.invalidateHistory()),Kr(e,n,Jr(e,n)),Qr.size||(Hr(`preset`,null),Hr(`moments`,null));let r=e===`rain`&&Xr?`snow`:e;Qr.add(r);let i={[r]:n/(e===`speed`?1:100)};if(e===`rain`&&!Xr&&(i.storm=ot[Zr].storm*n/100),J.set(i,{immediate:!0}),i.snow!==void 0&&(J.state.snowCover=i.snow),i.rain!==void 0){let e=J.state;e.wetness=X?Math.max(e.wetness,i.rain):i.rain,e.leafWater=X?Math.max(e.leafWater,i.rain):i.rain,X||Q?.reset()}!X&&e===`rain`&&!n&&Nr.stats.impacts&&ri(Q??Pr,!!Q,Y),Gr()};for(let e of[...Yr,`hour`])K(e).onchange=ai;K(`hour`).oninput=e=>{J.setHour(e.target.value/60),Mr.invalidateHistory(),qr(),Gr()},K(`reset`).onclick=pi,K(`open`).onclick=()=>{fi(K(`panel`).hidden),Gr()},K(`close`).onclick=()=>{fi(!1),K(`open`).focus()},K(`play`).onclick=()=>{ui(X),ai()},K(`rate`).onclick=()=>di(Dr===1?2:Dr===2?4:Dr===4?.5:1),K(`sound`).onclick=async()=>{K(`sound`).disabled=!0;try{if(Ar||=new AudioContext,await Ar.resume(),!kr){let e=er(Ar,{seed:7,volume:.72,destination:gr.output(Ar)});try{await e.play(J.state),kr=e}catch(t){throw e.dispose(),t}}jr=!jr,kr.mute(!jr||!X),Vr(K(`sound`),jr),K(`sound`).title=jr?`Mute sound`:`Enable sound`}catch{Wr(`Sound unavailable. Use HTTPS or localhost and enable audio.`)}finally{K(`sound`).disabled=!1}},document.fullscreenEnabled||(K(`full`).hidden=!0),K(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Wr(`Fullscreen is unavailable in this browser.`)}},document.addEventListener(`fullscreenchange`,()=>Vr(K(`full`),!!document.fullscreenElement));function e(e,t){$.rotation.y+=e,$.rotation.x=T.clamp($.rotation.x+t,-.66,1.43),Gr()}let t;q.addEventListener(`pointerdown`,e=>{fi(!1),e.isPrimary&&(q.setPointerCapture(e.pointerId),t={x:e.clientX,y:e.clientY})}),q.addEventListener(`pointermove`,n=>{if(!t||!q.hasPointerCapture(n.pointerId))return;let r=1.48/innerHeight*(Fr===`leaf`?$.fov/54:1);e(r*(n.clientX-t.x),r*(n.clientY-t.y)),t.x=n.clientX,t.y=n.clientY}),q.addEventListener(`lostpointercapture`,()=>{t=void 0}),window.addEventListener(`keydown`,t=>{t.key===`Escape`&&K(`open`).getAttribute(`aria-expanded`)===`true`&&(fi(!1),K(`open`).focus()),(t.target===q||t.target===document.body)&&(t.code===`Space`&&(t.preventDefault(),ui(X),ai()),t.key===`ArrowRight`&&e(-.055,0),t.key===`ArrowLeft`&&e(.055,0),t.key===`ArrowUp`&&e(0,.044),t.key===`ArrowDown`&&e(0,-.044),t.key===`Home`&&pi())}),window.addEventListener(`resize`,()=>ci()),window.visualViewport?.addEventListener(`resize`,()=>{cr?.refresh(),Gr()}),q.addEventListener(`webglcontextrestored`,()=>{Q?.sun.invalidate(),Gr()}),document.addEventListener(`visibilitychange`,()=>{jr&&kr.mute(document.hidden||!X),hi=void 0,Gr()}),window.addEventListener(`pagehide`,e=>{e.persisted||yi()})}var hi,gi;function _i(e){if(Lr)return;let t=Math.max(1,Math.ceil(e/.1)),n=e/t,r=Q?.optics(Fr);r&&(r.groundY=Q.groundAt($.position.x,$.position.z));let i;for(let e=0;e<t&&(i=J.update(n,$.position),i.passage||te(i,xr),lr.advect(i,n),e!==t-1);e++)Q?.subject.update(i,n),Nr.update($,i,n,r);if(cr?.update(i,$,e,X),gr.update(i,jr&&X),Mr.update(i,Y),Q?Q.update(i,n,xr):Pr.update(i,$,xr),Nr.update($,i,n,r),lr.update($,i,xr,Y,r),Pr&&!fr&&(i.passage||i.strike||ur&&i.storm>.15)?(ur??=yt({scene:Rr,seed:Cr()?.channel??Cr()?.seed??2885,groundAt:Pr.groundAt}),ur.update($,i)):ur&&=(ur.dispose(),void 0),kr){zr.setFromMatrixColumn($.matrixWorld,0);let e=i.passage;dr.gust=e?.gust??0,dr.windPan=e?e.weight*(i.windX*zr.x+i.windZ*zr.z)/Math.max(.001,Math.hypot(i.windX,i.windZ)):0,kr.update(Object.assign(dr,i))}Q?Q.frame($,Fr):Pr.frame($,i,xr),qr(),ni(i),Or=!1}function vi(e){if(document.hidden||Lr||!Or&&!X){hi=gi=void 0;return}if(hi!==void 0&&e<gi-.5)return;let t=hi===void 0?0:Math.min(.1,(e-hi)*.001),n=1e3/(hr&&Y!==`high`?30:60);gi=hi===void 0||e-gi>n?e+n:gi+n,hi=e,_i(X?t*Dr:0)}function yi(){Lr||(Lr=!0,Ir++,Z.setAnimationLoop(null),cr?.dispose(),gr.dispose(),ur?.dispose(),lr?.dispose(),Nr?.dispose(),Q?.dispose(),Pr?.dispose(),Mr?.dispose(),kr?.dispose(),Ar?.close(),Z.dispose())}async function bi(){if(_r.get(`renderer`)!==`webgl`&&navigator.gpu&&await navigator.gpu.requestAdapter({featureLevel:`compatibility`}).catch(()=>null)){let e;try{let{WebGPURenderer:t}=await L(async()=>{let{WebGPURenderer:e}=await import(`./three.webgpu-CaMnBwN9.js`);return{WebGPURenderer:e}},__vite__mapDeps([1,2]),import.meta.url);e=new t({canvas:q.cloneNode(),antialias:!hr}),await e.init(),e.backend.isWebGPUBackend&&(q.replaceWith(e.domElement),q=e.domElement,Z=e)}catch(e){console.warn(`Starting WebGL 2 after WebGPU initialization failed.`,e)}!Z&&e?.initialized&&e.dispose()}if(!Z){let{WebGLRenderer:e}=await L(async()=>{let{WebGLRenderer:e}=await import(`./webgl-g4PQpluz.js`);return{WebGLRenderer:e}},__vite__mapDeps([11,2]),import.meta.url);Z=new e({canvas:q,antialias:!hr,powerPreference:`high-performance`})}q.dataset.renderer=Z.isWebGPURenderer?`webgpu`:`webgl`,Z.toneMapping=4,Z.toneMappingExposure=.846,ei(),Mr=await kn({scene:Rr,renderer:Z,camera:$}),lr=await Ot(Z),_r.get(`glass`)!==`off`&&(cr=mr?B():await R(Z,document.querySelectorAll(`.pane`),Gr)),await li(br.view,Y),ui(!X),mi();for(let e of document.querySelectorAll(`button`))e.disabled=!1;_i(0),sr.hidden=!0,q.dataset.ready=`true`,Z.setAnimationLoop(vi)}for(let e of document.querySelectorAll(`button`))e.disabled=!0;bi().catch(e=>{console.error(e),sr.hidden=!1,sr.textContent=`Could not start the weather renderer. `+e.message});export{Rt as a,V as c,Xt as i,U as l,tn as n,$e as o,Zt as r,Ze as s,tr as t,L as u};