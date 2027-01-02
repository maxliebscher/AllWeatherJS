const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tornado-2MZJ2qna.js","./three.webgpu-JlT9n-Db.js","./three.core-BkCwB-2w.js","./three.tsl-DNG-aDn0.js","./assemble-CWdU0xQg.js","./preparation-C1DPk082.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-P2Xu9kJm.js";import{t as e}from"./three.module-DLzBCfvk.js";import{s as t}from"./curtain-BgiKbys_.js";import{l as n,s as r,t as i}from"./sky-Bam_iKHq.js";import{t as a}from"./squall-FjiE_pFg.js";import{n as o,r as s,t as c}from"./bar-ChQneISd.js";import{$i as l,At as u,B as d,Co as f,Dr as p,Fs as m,Gi as h,Gn as g,Hn as ee,In as _,Is as te,Mt as ne,Nn as v,Pn as y,Pt as b,Qr as re,Qt as x,R as ie,So as S,Ts as ae,Us as C,Wt as w,Yi as oe,Yr as T,Zi as se,Zr as E,do as ce,eo as le,et as ue,gn as D,jn as de,jr as O,oi as fe,sn as pe,ua as me}from"./three.core-BkCwB-2w.js";import{t as he}from"./preload-helper-HclGiUj8.js";var k=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),A=e=>e*e*(3-2*e),j=9.81,M=2.3,ge=[`x`,`z`],N=[`wind`,`radius`,`moisture`];function P(e,t,n){if(!Array.isArray(e)||!e.length)throw TypeError(`Expected `+n+` keys`);return Object.freeze(e.map((r,i)=>{if(!t.every(e=>Number.isFinite(r?.[e])))throw TypeError(n+` key `+i+` needs finite `+t.join(`, `));if(i&&r.time<=e[i-1].time)throw RangeError(n+` keys must be in increasing time`);return Object.freeze({...r})}))}function F(e,t){let n=0;for(;n<e.length-2&&t>=e[n+1].time;)n++;return n}function _e({path:e=[{time:0,x:0,z:0}],life:t=[{time:0}],groundAt:n,cloudBase:r=307,lean:i={x:0,z:0},sway:a=.5,seed:o=1}={}){let s=P(e,[`time`,`x`,`z`],`path`),c=P(Array.isArray(t)?t.map(e=>({wind:70,radius:38,moisture:1,...e})):t,[`time`,`wind`,`radius`,`moisture`],`life`);if(c.some(e=>e.wind<0||e.wind>160||e.radius<3||e.radius>600||e.moisture<.2||e.moisture>3))throw RangeError(`Wind must be 0 to 160 m/s, radius 3 to 600 m and moisture 0.2 to 3`);if(n!==void 0&&typeof n!=`function`)throw TypeError(`Expected groundAt(x, z)`);if(![r,i?.x,i?.z,a].every(Number.isFinite)||!Number.isInteger(o)||r<20||a<0)throw RangeError(`Expected a finite cloud base, lean, nonnegative sway and an integer seed`);let l=(Math.imul(o,2654435769)>>>0)/4294967296*2*Math.PI,u=(e,t)=>{let n=s[Math.max(0,e-1)],r=s[Math.min(s.length-1,e+1)];return(r[t]-n[t])/(r.time-n.time)};function d(e,t){if(s.length===1){t.x=s[0].x,t.z=s[0].z;return}let n=F(s,e),r=s[n],i=s[n+1],a=i.time-r.time,o=k((e-r.time)/a),c=o*o,l=c*o;for(let e=0;e<ge.length;e++){let s=ge[e];t[s]=(2*l-3*c+1)*r[s]+(l-2*c+o)*a*u(n,s)+(3*c-2*l)*i[s]+(l-c)*a*u(n+1,s)}}function f(e,t={}){if(!Number.isFinite(e))throw TypeError(`Expected finite seconds`);d(e,t);let o=n?.(t.x,t.z);t.y=Number.isFinite(o)?o:0;let s=F(c,e),u=c[s],f=c[s+1]??u,p=f===u?0:A(k((e-u.time)/(f.time-u.time)));for(let e=0;e<N.length;e++){let n=N[e];t[n]=u[n]+(f[n]-u[n])*p}return t.time=e,t.cloudBase=r,t.leanX=i.x,t.leanZ=i.z,t.sway=a*t.radius,t.phase=l,t.dust=A(k((t.wind-24)/34)),t.tip=ve(t),t}let p={};return Object.freeze({at:f,track:s,keys:c,cloudBase:r,seed:o,wind:(e,t,n,r,i)=>ye(f(r,p),e,t,n,i)})}var I={};function L(e,t,n={}){let r=k(t/(e.cloudBase-e.y),0,1.4),i=r*(.35+.65*r),a=e.sway*r*(1.35-.5*r);n.x=e.x+e.leanX*i+a*Math.sin(3.1*r+.37*e.time+e.phase),n.z=e.z+e.leanZ*i+a*Math.sin(2.6*r-.29*e.time+1.7*e.phase+1.2),n.radius=e.radius*(1+1.1*r),n.wind=e.wind*(1-.22*r);let o=j*Math.max(0,e.cloudBase-e.y-t)/e.moisture/Math.max(1e-6,n.wind*n.wind),s=o<1.5707?1/Math.sqrt(Math.max(1e-5,Math.tan(o))):0;return n.funnel=n.radius*s/Math.sqrt(1+s*s/(M*M)),n}function ve(e){let t=0,n=e.cloudBase-e.y;if(L(e,0,I).funnel>0)return 0;for(let r=0;r<24;r++){let r=(t+n)/2;L(e,r,I).funnel>0?n=r:t=r}return n}function ye(e,t,n,r,i={}){let a=Math.max(0,n-e.y),o=L(e,a,I),s=t-o.x,c=r-o.z,l=Math.hypot(s,c),u=l/o.radius,d=Math.SQRT2*o.wind*u/Math.sqrt(1+u**4),f=-.42*o.wind*Math.exp(-a/(.9*e.radius))*2*u/(1+u*u),p=l>1e-6?s/l:0,m=l>1e-6?c/l:0;return i.x=d*m+f*p,i.z=-d*p+f*m,i.y=.62*o.wind*Math.exp(-((u-.85)**2)*2.4)*(1-Math.exp(-a/(.5*e.radius)))*k(1.5-a/(e.cloudBase-e.y)),i.pressure=-1.15*o.wind*o.wind*(u<1e-6?Math.PI/2:Math.atan(1/(u*u))),i}function R(e,t){let n=Math.imul(e+1,2654435761)^Math.imul(t+7,2246822507);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296}var z={},B=(e,t,n)=>R(e+104729*(t&65535),n);function be(e,t,n,r,i={}){let a=e.seed*7919+t,o=3.2+4.6*R(a,1),s=n/o+R(a,2),c=Math.floor(s),l=s-c,u=l*o;if(e.at(n-u,z),i.live=B(a,c,3)<z.dust,!i.live)return i;let d=B(a,c,4),f=z.radius*(.12+2.5*B(a,c,5)**2.2*(1-.6*d))*4*l*(1-l)*(1.25-.5*l),p=.75+.5*B(a,c,6)+l*l*(.5+2.6*B(a,c,7)),m=z.wind*(.82-.35*d)/z.radius*u/(1+.9*l*l),h=2*Math.PI*B(a,c,8)+m,g=L(r,f,I),ee=r.radius*p;return i.x=g.x+ee*Math.cos(h),i.z=g.z-ee*Math.sin(h),i.y=r.y+f,i.height=f,i.heavy=d,i.pick=B(a,c,9),i.size=B(a,c,10),i.spinA=B(a,c,11)*6.3+u*(2+7*B(a,c,12)),i.spinB=B(a,c,13)*6.3+u*(1+5*B(a,c,14)),i.appear=k(l*14)*k((1-l)*14),i}var xe=`
uniform vec3 eye,planeCentre,planeX,planeY;
uniform vec4 foot,form,bend,bounds;
uniform vec3 sunTo,sunRadiance,skyRadiance,deckRadiance,airColour,dustColour;
uniform vec4 flashAt,flashRadiance,look;
uniform float farthest;
uniform sampler3D noiseMap;
const float flare=2.3;
// xz of the bent axis, radius of strongest wind, radius of condensation.
vec4 columnAt(float h){
  float span=bounds.x-foot.y;
  float s=clamp(h/span,0.,1.4);
  float bow=s*(.35+.65*s);
  float swing=bend.z*s*(1.35-.5*s);
  float x=foot.x+bend.x*bow+swing*sin(3.1*s+.37*foot.w+bend.w);
  float z=foot.z+bend.y*bow+swing*sin(2.6*s-.29*foot.w+1.7*bend.w+1.2);
  float radius=form.y*(1.+1.1*s);
  float wind=form.x*(1.-.22*s);
  float angle=9.81*max(0.,span-h)/form.z/max(.000001,wind*wind);
  float q=0.;
  if(angle<1.5707){q=1./sqrt(max(.00001,tan(angle)));}
  return vec4(x,z,radius,radius*q/sqrt(1.+q*q/(flare*flare)));
}
// Detail turns with the local wind. Two copies restart in alternation and
// hide each other's reset, so the shear never winds up without limit.
vec2 turning(vec2 rel,float h,float rate,float age,float shape,float scale){
  // Stretch the detail along rising helices.
  float a=rate*age+h*.75/form.y;
  float c=cos(a);
  float s=sin(a);
  vec3 p=vec3(rel.x*c-rel.y*s,h*.3-age*5.,rel.x*s+rel.y*c)*scale+vec3(shape*.37,shape*.71,shape*.13);
  vec2 low=textureLod(noiseMap,p,0.).rg;
  vec2 high=textureLod(noiseMap,p*3.1+.37,0.).rg;
  return low*.68+high*.32;
}
vec2 swirl(vec2 rel,float h,float rate,float scale){
  float period=4.6;
  float t=foot.w/period;
  float f=fract(t);
  float g=fract(t+.5);
  float w=1.-abs(2.*f-1.);
  vec2 a=turning(rel,h,rate,(f-.5)*period,floor(t)*3.7,scale);
  vec2 b=turning(rel,h,rate,(g-.5)*period,floor(t+.5)*3.7+51.3,scale);
  // Averaging two fields lowers their contrast. Restore it.
  float gain=1./sqrt(w*w+(1.-w)*(1.-w));
  return (mix(b,a,w)-.5)*gain+.5;
}
// Length of a ray inside a circle, from a point inside or outside it.
float chord(vec2 rel,vec2 toward,float radius){
  float b=dot(rel,toward);
  float d=radius*radius-dot(rel,rel)+b*b;
  if(d<=0.){return 0.;}
  float edge=sqrt(d);
  return min(2.*edge,max(0.,edge-b));
}
// Colour, and one number holding the mean visible distance in 1023 steps and
// the opacity as its fraction. The WebGPU path can return only four values.
vec4 march(vec2 screen){
  vec3 aim=planeCentre+planeX*screen.x+planeY*screen.y;
  vec3 ray=normalize(aim-eye);
  float start=0.;
  float stop=100000.;
  // Slab between ground and deck, then a vertical bounding cylinder.
  if(abs(ray.y)>.00001){
    float ta=(foot.y-eye.y)/ray.y;
    float tb=(bounds.y-eye.y)/ray.y;
    start=max(start,min(ta,tb));
    stop=min(stop,max(ta,tb));
  }
  vec2 side=eye.xz-bend.xy*.5-foot.xz;
  float aa=dot(ray.xz,ray.xz);
  float bb=dot(side,ray.xz);
  float cc=dot(side,side)-bounds.z*bounds.z;
  float disc=bb*bb-aa*cc;
  if(disc<=0.||aa<.0000001){return vec4(0.);}
  start=max(start,(-bb-sqrt(disc))/aa);
  stop=min(stop,(-bb+sqrt(disc))/aa);
  if(stop<=start){return vec4(0.);}
  float fine=form.y*.085;
  float grain=fract(52.9829189*fract(dot(floor(screen*look.zw),vec2(.06711056,.00583715))));
  float t=start+fine*grain;
  float clear=1.;
  float reach=0.;
  vec3 light=vec3(0.);
  float span=bounds.x-foot.y;
  // Seen from inside, the sinking air along the axis clears a hollow core.
  vec4 home=columnAt(max(0.,eye.y-foot.y));
  float within=1.-smoothstep(.55,.95,length(eye.xz-home.xy)/max(1.,home.w));
  vec2 sunFlat=normalize(sunTo.xz+vec2(.00001,0.));
  float sunSlant=1./max(.25,length(sunTo.xz));
  for(int i=0;i<150;i++){
    if(t>=stop||clear<.012){break;}
    vec3 p=eye+ray*t;
    float h=max(0.,p.y-foot.y);
    vec4 axis=columnAt(h);
    vec2 rel=p.xz-axis.xy;
    float r=length(rel);
    float s=h/span;
    float soft=form.y*(.16+.5*smoothstep(.45,1.,s));
    float dustTop=form.y*(1.5+1.1*form.w);
    float dustRing=form.y*(1.05+.62*h/form.y);
    float skirt=form.y*(1.6+3.4*exp(-h/(form.y*.3)));
    float outerDust=0.;
    if(h<dustTop*1.7&&form.w>.001){outerDust=max(dustRing*1.75,skirt);}
    float lid=form.y*6.5*smoothstep(.62,.9,s);
    float edge=max(max(axis.w+soft,lid),outerDust);
    float gap=r-edge;
    // Vary the approach per pixel, or the first samples line up in bands.
    float stride=max(fine,gap*.55)*(.7+.3*grain);
    // Short steps and finer grain close to the lens.
    float close=clamp(1.-t/(form.y*3.),0.,1.);
    float pace=fine*(1.-.8*close);
    if(gap<0.){
      float q=max(.2,r/axis.z);
      float rate=form.x/axis.z*1.4142*(1.-.22*min(1.,s))/sqrt(1.+q*q*q*q);
      vec2 n=swirl(rel,h,rate,look.x);
      float ragged=n.x*.62+n.y*.38;
      // Funnel: solid core, torn and striated rim.
      float body=smoothstep(0.,soft,axis.w-r+soft*(1.9*ragged-.75))*step(.01,axis.w);
      // Wall cloud: hangs unevenly below the deck.
      vec2 wide=textureLod(noiseMap,vec3(rel.x,h*1.4,rel.y)*look.x*.34+vec3(foot.w*.002,0.,.4),0.).rg;
      float far=r/(form.y*6.5);
      float hang=smoothstep(.68+.24*far,.98,s+.5*(wide.y-.5)+.2*(ragged-.5));
      float wall=hang*(1.-smoothstep(.2,.95,far+.7*(wide.x-.5)))*smoothstep(.3,.62,wide.x*.6+ragged*.4+.1);
      float cloud=max(body*(1.-smoothstep(.9,1.1,s+.3*(wide.y-.5))),wall*.4);
      cloud*=1.-smoothstep(1.,1.2,s);
      // Dust: a hollow lifted ring and a low skirt drawn inwards.
      float dust=0.;
      if(outerDust>0.){
        float g=r/dustRing;
        float ring=exp(-5.2*(g-.95)*(g-.95))+.4*(1.-smoothstep(.4,1.1,g));
        float lift=exp(-1.5*(h/dustTop)*(h/dustTop));
        float low=exp(-h/(form.y*.16))*(1.-smoothstep(.35,1.,r/skirt));
        dust=(ring*lift+.8*low)*smoothstep(.43,.68,ragged+.12*lift)*form.w;
      }
      float hollow=1.;
      if(within>0.){hollow=mix(1.,smoothstep(.5,.95,r/max(1.,axis.w)+.5*(ragged-.5)),within);}
      if(close>0.&&dust+cloud>0.){
        float a=rate*(foot.w-floor(foot.w/60.)*60.);
        vec2 turned=vec2(rel.x*cos(a)-rel.y*sin(a),rel.x*sin(a)+rel.y*cos(a));
        vec2 grit=textureLod(noiseMap,vec3(turned.x,h*.8-foot.w*1.7,turned.y)*look.x*2.6+ragged*.5,0.).rg;
        float gust=smoothstep(.36,.64,grit.x*.55+grit.y*.45);
        dust*=mix(1.,.05+2.3*gust,close);
        ragged=mix(ragged,ragged*(.3+1.35*gust),close);
      }
      float kc=cloud*.075*look.y*hollow;
      float kd=dust*.085*look.y*hollow;
      float k=kc+kd;
      if(k>.00002){
        // Analytic depth of the column towards the light. No extra samples.
        float through=chord(rel,sunFlat,max(1.,axis.w))*sunSlant;
        float veil=chord(rel,sunFlat,dustRing*1.2)*sunSlant*form.w*exp(-h/dustTop);
        float direct=exp(-through*.045-veil*.012)+.1*exp(-through*.009);
        // The deck overhead shades the lowered cloud.
        direct*=1.-.8*smoothstep(.6,.95,s);
        float forward=max(0.,dot(ray,sunTo));
        float phaseGain=.62+1.5*pow(forward,7.);
        float inside=clamp((axis.w-r)/form.y,0.,1.);
        float open=(.3+.7*exp(-3.*inside))*(.08+3.4*ragged*ragged);
        vec3 ambient=mix(skyRadiance,deckRadiance,smoothstep(.1,1.,s))*open;
        vec3 spark=vec3(0.);
        if(flashRadiance.w>.0005){
          vec3 toFlash=flashAt.xyz-p;
          float m=length(toFlash);
          vec2 flashFlat=normalize(toFlash.xz+vec2(.00001,0.));
          float block=chord(rel,flashFlat,max(1.,axis.w));
          spark=flashRadiance.xyz*flashRadiance.w*(exp(-block*.03)+.12)*(.3+1.3*ragged)/(1.+m*m/(flashAt.w*flashAt.w));
        }
        vec3 bright=sunRadiance*direct*phaseGain+spark;
        vec3 white=ambient+bright*.8;
        vec3 earth=dustColour*(ambient*3.+bright);
        vec3 col=(white*kc+earth*kd)/k;
        float take=1.-exp(-k*pace);
        light+=col*(clear*take);
        reach+=clear*take*t;
        clear*=1.-take;
      }
      stride=pace;
    }
    t+=stride;
  }
  float alpha=1.-clear;
  if(alpha<.002){return vec4(0.);}
  // Same law as FogExp2, at the mean visible depth.
  float air=reach/alpha*bounds.w;
  float haze=1.-exp(-air*air);
  float steps=floor(1023.*clamp(reach/alpha/farthest,0.,1.));
  return vec4(mix(light/alpha,airColour,haze),steps+.999*min(1.,alpha));
}
`,Se=e=>new f({uniforms:e,vertexShader:`
    uniform vec3 planeCentre,planeX,planeY;
    varying vec2 corner;
    void main(){
      corner=uv*2.-1.;
      gl_Position=projectionMatrix*viewMatrix*vec4(planeCentre+planeX*corner.x+planeY*corner.y,1.);
    }`,fragmentShader:`
    precision highp float;
    precision highp sampler3D;
    uniform mat4 projectionMatrix;
    varying vec2 corner;
    ${xe}
    void main(){
      vec4 seen=march(corner);
      float alpha=fract(seen.a)/.999;
      if(alpha<=0.)discard;
      // Test the scene against the visible part of the storm, per pixel.
      vec3 ray=normalize(planeCentre+planeX*corner.x+planeY*corner.y-eye);
      vec4 clip=projectionMatrix*viewMatrix*vec4(eye+ray*floor(seen.a)/1023.*farthest,1.);
      #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_FragDepth=clamp(clip.z/clip.w,0.,1.);
      #else
        gl_FragDepth=clamp(clip.z/clip.w*.5+.5,0.,1.);
      #endif
      gl_FragColor=vec4(seen.rgb,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function Ce(e){let t=new Uint8Array(221184);for(let n=0,r=0;n<96;n++)for(let i=0;i<576;i++,r+=4){let a=(t,n,r)=>e[2*(t%96+n%96*96+9216*r)],o=Math.sin(i*12.9898+n*78.233)*43758.5453,s=(a(i/6|0,n/3|0,11)*.6+a(i/3|0,n,47)*.4)/255*1.2-.5+.6*(o-Math.floor(o));t[r]=t[r+1]=t[r+2]=255*Math.min(1,Math.max(0,s+.5-.95*n/96)),t[r+3]=255}let n=new b(t,576,96);return n.wrapS=ce,n.minFilter=n.magFilter=p,n.needsUpdate=!0,n}async function V({scene:e,renderer:t,fields:i,debris:a=520,detail:o=1,density:s=1,dustColor:c=7365199,debrisColor:l=4865328,...d}={}){if(!e?.isObject3D||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Supply a Three.js scene or group and its renderer`);if(!Number.isInteger(a)||a<0||a>5e3)throw RangeError(`debris must be 0 to 5000`);if(![o,s].every(e=>Number.isFinite(e)&&e>0))throw RangeError(`Expected positive detail and density`);if(t.isWebGPURenderer&&(await t.init?.(),t.backend&&!t.backend.isWebGPUBackend))throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let f=_e(d);i??=await n(),r(i);let h=new ne(i.noise,96,96,96);h.format=le,h.type=ae,h.minFilter=h.magFilter=p,h.wrapS=h.wrapT=h.wrapR=ce,h.unpackAlignment=1,h.needsUpdate=!0;let _={dustColour:{value:new ue(c)},noiseMap:{value:h},farthest:{value:1}};for(let e of[`eye`,`planeCentre`,`planeX`,`planeY`,`sunTo`])_[e]={value:new m};for(let e of[`foot`,`form`,`bend`,`bounds`,`look`,`flashAt`,`flashRadiance`])_[e]={value:new te};for(let e of[`sunRadiance`,`skyRadiance`,`deckRadiance`,`airColour`])_[e]={value:new ue};let v=t.isWebGPURenderer?(await he(async()=>{let{gpuTornado:e}=await import(`./tornado-2MZJ2qna.js`);return{gpuTornado:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).gpuTornado(_,xe):Se(_);Object.assign(v,{transparent:!0,depthWrite:!1,depthTest:!0,side:2,forceSinglePass:!0});let y=new de;y.name=`AllWeatherJS tornado`;let b=new E(new se(2,2),v);b.name=`Funnel and dust`,b.renderOrder=1;let S=Math.max(1,a),C=new g(new ie(1,1,1),new fe({color:l,roughness:.9,transparent:!0}),S);C.name=`Debris`,C.renderOrder=2,C.castShadow=!0,C.instanceMatrix.setUsage(x),C.instanceColor=new ee(new Float32Array(S*3),3).setUsage(x);let w=new E(new u(1,1,1,72,28,!0),new re({colorWrite:!1,depthWrite:!1,side:2}));w.name=`Funnel shadow`,w.castShadow=!0,w.matrixAutoUpdate=!1;let oe=w.geometry.attributes.position.setUsage(x),D=Ce(i.noise),O=new E(new u(1,1,1,72,6,!0),new re({colorWrite:!1,depthWrite:!1,side:2,alphaMap:D,alphaTest:.5}));O.name=`Dust shadow`,O.castShadow=!0,O.matrixAutoUpdate=!1;let k=O.geometry.attributes.position.setUsage(x);for(let e of[b,C,w,O])e.frustumCulled=e.visible=!1,e.raycast=()=>{},y.add(e);e.add(y);let A=f.at(0),j={},M={},ge={},N=new m,P=new m,F=new m,I=new m,ve=new m,R=new m,z=new m,B=new T,V=new T,H=new me,we=new pe,U=!1,W=e=>f.at(e,A);function Te(e,t){let n=A.radius,r=A.cloudBase+n*1.4,i=n*6.6+Math.hypot(A.leanX,A.leanZ)*.5+A.sway;e.getWorldPosition(N),ve.set(A.x+A.leanX*.5,0,A.z+A.leanZ*.5),P.subVectors(ve,N).y=0;let a=P.length(),c=a-i,l=_.planeCentre.value,u=e.projectionMatrix.elements;if(c>i*.35&&e.isPerspectiveCamera){P.normalize(),F.set(-P.z,0,P.x);let e=i*c/Math.sqrt(a*a-i*i),t=c/(a+i),n=Math.max(r-N.y,(r-N.y)*t),o=Math.min(A.y-N.y,(A.y-N.y)*t);l.copy(N).addScaledVector(P,c).y=N.y+(n+o)/2,_.planeX.value.copy(F).multiplyScalar(e*1.01),_.planeY.value.set(0,(n-o)/2,0)}else{let t=(e.near??.1)*3;P.setFromMatrixColumn(e.matrixWorld,2).normalize().negate(),F.setFromMatrixColumn(e.matrixWorld,0).normalize(),I.setFromMatrixColumn(e.matrixWorld,1).normalize(),l.copy(N).addScaledVector(P,t).addScaledVector(F,t*u[8]/u[0]).addScaledVector(I,t*u[9]/u[5]),_.planeX.value.copy(F).multiplyScalar(t*1.02/u[0]),_.planeY.value.copy(I).multiplyScalar(t*1.02/u[5])}_.eye.value.copy(N),_.farthest.value=Math.hypot(a+i,Math.max(Math.abs(r-N.y),Math.abs(N.y-A.y))),_.foot.value.set(A.x,A.y,A.z,A.time),_.form.value.set(Math.max(.01,A.wind),n,A.moisture,A.dust),_.bend.value.set(A.leanX,A.leanZ,A.sway,A.phase),_.bounds.value.set(A.cloudBase,r,i,0),_.look.value.set(.0105*o*(38/n)**.8,s*38/n,t*.5*(e.aspect||1),t*.5)}function Ee(e,t){let n=e??{},r=n.sun??{x:.4,y:.3,z:.5},i=n.tint??{r:1,g:.9,b:.75},a=n.horizon??{r:.5,g:.55,b:.6},o=2.3*(n.sunlight??.6),s=n.charge??0,c=n.strike;_.sunTo.value.set(r.x,Math.max(.02,r.y),r.z).normalize(),_.sunRadiance.value.setRGB(i.r*o,i.g*o,i.b*o),_.skyRadiance.value.setRGB(a.r*.24,a.g*.245,a.b*.25),_.deckRadiance.value.setRGB(a.r*.13,a.g*.145,a.b*.17),_.airColour.value.copy(t?.color??a),_.bounds.value.w=t?.density??3e-4+.002*(n.fog??0),c?.source?(_.flashAt.value.set(c.source.x,c.source.y*.8,c.source.z,260),_.flashRadiance.value.set(.72,.82,1,2*s)):_.flashRadiance.value.w=0}function G(){y.updateWorldMatrix(!0,!1),V.copy(y.matrixWorld).invert(),P.set(A.x-N.x,0,A.z-N.z).normalize();let e=0;for(let t=0;t<a;t++){if(be(f,t,A.time,A,j),!j.live||j.appear<=0)continue;let n=L(A,j.height,M),r=j.x-n.x,i=j.z-n.z;if(r*P.x+i*P.z>0&&Math.abs(r*P.z-i*P.x)<n.funnel*.85)continue;R.set(j.x,j.y,j.z);let a=(.35+2.6*j.size**3)*(.5+A.radius/76)*j.appear;j.pick<.45?z.set(a,a*.05,a*.45):j.pick<.75?z.set(a*1.5,a*.09,a*.09):z.setScalar(a*.36),H.setFromEuler(we.set(j.spinA,j.spinB,j.spinA*.6)),C.setMatrixAt(e,B.compose(R,H,z).premultiply(V));let o=.55+.9*j.heavy*j.pick;C.instanceColor.setXYZ(e++,o,o*(.94+.1*j.size),o*(.86+.2*j.size))}C.count=e,C.visible=e>0,K(C.instanceMatrix,e),K(C.instanceColor,e)}function K(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}function q(){w.visible=b.visible,w.matrix.copy(V);let e=A.cloudBase-A.y;for(let t=0,n=0;t<=28;t++){let r=e+(A.tip-e)*(t/28)**2,i=L(A,r,M);for(let e=0;e<=72;e++,n++){let t=e/72*2*Math.PI;oe.setXYZ(n,i.x+i.funnel*Math.cos(t),A.y+r,i.z+i.funnel*Math.sin(t))}}if(oe.needsUpdate=!0,O.visible=A.dust>.02,!O.visible)return;O.matrix.copy(V),O.material.alphaTest=1-.62*A.dust,D.offset.x=A.wind/A.radius*.6*A.time/(2*Math.PI)%1;let t=A.radius*(1.5+1.1*A.dust);for(let e=0,n=0;e<=6;e++){let r=t*(1-e/6),i=L(A,r,M),a=A.radius*1.15+.62*r;for(let e=0;e<=72;e++,n++){let t=e/72*2*Math.PI;k.setXYZ(n,i.x+a*Math.cos(t),A.y+r,i.z+a*Math.sin(t))}}k.needsUpdate=!0}function De(e,t,{height:n=1080,air:r}={}){if(!U){if(!e?.isCamera)throw TypeError(`Supply a Three.js camera`);if(!Number.isFinite(n)||n<=0)throw RangeError(`Expected a positive output height in pixels`);e.updateWorldMatrix(!0,!1),Te(e,n),Ee(t,r),b.visible=A.wind>8,G(),q()}}function J(e,t,n={}){Object.assign(n,e);let r=L(A,A.cloudBase-A.y,M);if(n.vortex={x:r.x,z:r.z,radius:A.radius*22,time:A.time,rate:.06,weight:Math.min(1,Math.max(0,(A.wind-8)/36))},!t)return n;let i=ye(A,t.x,t.y??A.y+2,t.z,ge);return n.windX=(e.windX??0)+i.x,n.windZ=(e.windZ??0)+i.z,n}function Y(){if(!U){U=!0,y.removeFromParent(),b.geometry.dispose(),v.dispose(),h.dispose();for(let e of[w,O])e.geometry.dispose(),e.material.dispose();D.dispose(),C.geometry.dispose(),C.material.dispose(),C.dispose()}}return{group:y,vortex:f,state:A,setTime:W,update:De,applyTo:J,dispose:Y,wind:(e,t,n,r)=>ye(A,e,t,n,r)}}var H=new URLSearchParams(location.search),we=o(),U=Number(H.get(`width`)??1280),W=Number(H.get(`height`)??720),Te=30,Ee=360,G=new e({preserveDrawingBuffer:!0,powerPreference:H.has(`film`)?`high-performance`:`default`});G.setPixelRatio(1),G.setSize(U,W),G.toneMapping=4,G.shadowMap.enabled=!0,G.shadowMap.type=2,document.body.prepend(G.domElement);var K=new S,q=new oe(62,U/W,.2,12e3),De=23,J=()=>(De=De*16807%2147483647)/2147483647,Y=(e,t)=>1.6*Math.sin(e*.006+.4)*Math.cos(t*.005)+.5*Math.sin(e*.021-t*.017),Oe=new se(7e3,7e3,280,280).rotateX(-Math.PI/2);{let e=Oe.attributes.position,t=new Float32Array(e.count*3),n=[7168568,5200428,8219715,5786163,4411434].map(e=>new ue(e));for(let r=0;r<e.count;r++){let i=e.getX(r),a=e.getZ(r);e.setY(r,Y(i,a)),n[Math.abs(Math.floor(i/190)*7+Math.floor(a/260)*3)%n.length].toArray(t,3*r)}Oe.setAttribute(`color`,new d(t,3)),Oe.computeVertexNormals()}function ke(){let e=new Uint8Array(262144);for(let t=0;t<65536;t++){let n=150+Math.round(105*J()**.7);e.set([n,n,n,255],4*t)}let t=new b(e,256,256);return t.wrapS=t.wrapT=ce,t.magFilter=p,t.minFilter=O,t.generateMipmaps=!0,t.anisotropy=8,t.repeat.set(900,900),t.needsUpdate=!0,t}var Ae=ke(),je=new E(Oe,new fe({vertexColors:!0,roughness:1,map:Ae,bumpMap:Ae,bumpScale:1.5}));je.receiveShadow=!0,K.add(je);function Me(e,t,n){let r=new g(e,new fe({color:t,roughness:.9}),n.length);n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,K.add(r)}var Ne=new m(0,1,0),Pe=(e,t,n,r,i,a,o=0)=>new T().compose(new m(e,Y(e,n)+t-.1,n),new me().setFromAxisAngle(Ne,o),new m(r,i,a)),Fe=[],Ie=[],Le=[],Re=[];for(let e=0;e<26;e++){let t=8-e*42,n=-15-e*1.2;Fe.push(Pe(n,4.75,t,.34,9.5,.34),Pe(n,8.7,t,2.6,.18,.18))}for(let[e,t,n,r,i,a]of[[52,-150,16,11,6,.3],[84,-172,9,9,10,.1],[-120,-330,20,12,6,-.2],[150,-420,15,11,6,.5],[230,-380,11,18,7,.1],[-260,-560,18,12,6,.4]])Ie.push(Pe(e,i/2,t,n,i,r,a)),Le.push(Pe(e,i+i*.25,t,n*.74,i*.5,r*.74,a));for(let e=0;e<420;e++){let t=e%3,n=-900+J()*1900,r=t?-620-t*230+18*J():-160-900*J(),i=5+6*J();Math.abs(n+30)<60&&r>-300||Re.push(new T().compose(new m(n,Y(n,r)+i*.42,r),new me().setFromEuler(new pe(J()*6,J()*6,0)),new m(i*.62,i*.55,i*.62)))}var ze=new ie(1,1,1);Me(ze,3813673,Fe),Me(ze,9274744,Ie);var Be=new u(1,1,1,4,1).rotateY(Math.PI/4).toNonIndexed();for(let e=Be.attributes.position,t=0;t<e.count;t++)e.getY(t)>0&&e.setX(t,0);Be.computeVertexNormals(),Me(Be,5917250,Le),Me(new _(1,2),2897952,Re);var X={...t({preset:{clouds:.88,speed:11,rain:.12,fog:.05,snow:0,storm:.8},hour:18.5,day:150,latitude:38,north:56,seed:41,direction:70,transition:0,flashes:!1}).update(0)},Ve={...X.flow};function He(e){let t=e*X.speed*1.531,n=70*Math.PI/180;return{...X,time:e,airTravel:X.airTravel+e*X.speed*.306,flow:{x:Ve.x-Math.sin(n)*t,y:Ve.y,z:Ve.z+Math.cos(n)*t}}}var Ue=await n(),Z=await V({scene:K,renderer:G,fields:Ue,groundAt:Y,seed:3,lean:{x:-95,z:-40},sway:.55,path:[{time:0,x:150,z:-640},{time:6,x:95,z:-560},{time:12,x:20,z:-470}],life:[{time:0,wind:26,radius:30},{time:4.5,wind:62,radius:34},{time:12,wind:84,radius:44}]}),Q=s({scene:K,groundAt:Y,strikes:[{time:8.5,seed:8,ground:!0,start:{x:-330,y:335,z:-900},end:{x:-300,y:0,z:-820},branches:[{height:[40,150],bearing:270,spread:90}]}]}),$=new w(16777215,1);$.castShadow=!0,$.shadow.mapSize.set(2048,2048),Object.assign($.shadow.camera,{left:-420,right:420,top:120,bottom:-120,near:10,far:3600}),$.shadow.radius=4,$.shadow.bias=-4e-4,$.shadow.normalBias=.4;var We=new y(16777215,4866612,1),Ge=new l(14674175,0,0,2);K.add($,$.target,We,Ge),K.fog=new D(0,42e-5);var Ke=await i({scene:K,camera:q,renderer:G,fields:Ue,quality:H.get(`quality`)??`high`}),qe=await a(G);qe.attach(K);var Je=Math.min(2,Math.max(1,Number(H.get(`scale`)??2))),Ye=new C(Math.round(U*Je),Math.round(W*Je),{type:v}),Xe=new S,Ze=new h(-1,1,1,-1,0,1);Xe.add(new E(new se(2,2),new re({map:Ye.texture,depthTest:!1,depthWrite:!1})));var Qe={},$e={},et={};function tt(e){let t=e/12;q.position.set(6-10*t,3.1+.5*t,30-16*t),q.lookAt(34-38*t,120,-430),q.updateMatrixWorld(),we.apply(q),Q.setTime(e),Z.setTime(e);let n=Z.applyTo(Q.applyTo(He(e),Qe),null,et),r=n.horizon,i=Q.lights[0];$.target.position.set(0,0,-150),$.position.set(n.sun.x,Math.max(.05,n.sun.y),n.sun.z).multiplyScalar(2400).add($.target.position),$.target.updateMatrixWorld(),$.color.setRGB(n.tint.r,n.tint.g,n.tint.b),$.intensity=5*n.sunlight,We.color.setRGB(r.r,r.g,r.b),We.intensity=3+1.2*n.charge,Ge.position.copy(i.position),Ge.intensity=i.intensity*5e5,K.fog.color.setRGB(r.r,r.g,r.b),Ke.invalidateHistory(),Ke.update(n),qe.advect({...Z.applyTo(n,q.position,$e)},e),qe.update(q,$e,null,`high`),Q.update(q,{height:W}),Z.update(q,n,{height:W*Je,air:K.fog}),G.setRenderTarget(Ye),G.render(K,q),G.setRenderTarget(null),G.render(Xe,Ze)}var nt=c({page:`tornado`,canvas:G.domElement,show:tt,fps:Te,frames:Ee,look:we,poster:240,auto:!1,hintText:`Click to start (bright flashes), drag to look around`});globalThis.filmExample={render:tt,show:nt,frames:Ee,fps:Te,renderer:G,scene:K,camera:q,tornado:Z};