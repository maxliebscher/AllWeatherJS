const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tornado-BjKAU2BM.js","./three.webgpu-CUi4BLGs.js","./three.core-RR-jROps.js","./assemble-BaEaXW7p.js"])))=>i.map(i=>d[i]);
import{i as e,n as t,r as n,t as r}from"./sky-BZskn5xL.js";import{t as i}from"./three.module-DWXMzuip.js";import{s as a}from"./curtain-CK7pHNf_.js";import{t as o}from"./directed-strikes-Cb4nyn5E.js";import{$t as s,D as c,F as l,Ft as u,Gt as d,It as f,L as p,Lr as m,Lt as h,Or as ee,Q as g,R as te,Rr as ne,St as re,T as ie,Tt as _,Vr as v,W as y,X as ae,Y as oe,Z as b,at as se,c as ce,dr as x,en as le,h as ue,l as S,nn as de,nt as fe,qn as pe,rn as C,sn as me,tr as he,ur as w,w as ge}from"./three.core-RR-jROps.js";import{t as _e}from"./preload-helper-HclGiUj8.js";var T=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),E=e=>e*e*(3-2*e),ve=9.81,D=2.3;function O(e,t,n){if(!Array.isArray(e)||!e.length)throw TypeError(`Expected `+n+` keys`);return Object.freeze(e.map((r,i)=>{if(!t.every(e=>Number.isFinite(r?.[e])))throw TypeError(n+` key `+i+` needs finite `+t.join(`, `));if(i&&r.time<=e[i-1].time)throw RangeError(n+` keys must be in increasing time`);return Object.freeze({...r})}))}function k(e,t){let n=0;for(;n<e.length-2&&t>=e[n+1].time;)n++;return n}function ye({path:e=[{time:0,x:0,z:0}],life:t=[{time:0}],groundAt:n,cloudBase:r=307,lean:i={x:0,z:0},sway:a=.5,seed:o=1}={}){let s=O(e,[`time`,`x`,`z`],`path`),c=O(Array.isArray(t)?t.map(e=>({wind:70,radius:38,moisture:1,...e})):t,[`time`,`wind`,`radius`,`moisture`],`life`);if(c.some(e=>e.wind<0||e.wind>160||e.radius<3||e.radius>600||e.moisture<.2||e.moisture>3))throw RangeError(`Wind must be 0 to 160 m/s, radius 3 to 600 m and moisture 0.2 to 3`);if(n!==void 0&&typeof n!=`function`)throw TypeError(`Expected groundAt(x, z)`);if(![r,i?.x,i?.z,a].every(Number.isFinite)||!Number.isInteger(o)||r<20||a<0)throw RangeError(`Expected a finite cloud base, lean, nonnegative sway and an integer seed`);let l=(Math.imul(o,2654435769)>>>0)/4294967296*2*Math.PI,u=(e,t)=>{let n=s[Math.max(0,e-1)],r=s[Math.min(s.length-1,e+1)];return(r[t]-n[t])/(r.time-n.time)};function d(e,t){if(s.length===1){t.x=s[0].x,t.z=s[0].z;return}let n=k(s,e),r=s[n],i=s[n+1],a=i.time-r.time,o=T((e-r.time)/a),c=o*o,l=c*o;for(let e of[`x`,`z`])t[e]=(2*l-3*c+1)*r[e]+(l-2*c+o)*a*u(n,e)+(3*c-2*l)*i[e]+(l-c)*a*u(n+1,e)}function f(e,t={}){if(!Number.isFinite(e))throw TypeError(`Expected finite seconds`);d(e,t);let o=n?.(t.x,t.z);t.y=Number.isFinite(o)?o:0;let s=k(c,e),u=c[s],f=c[s+1]??u,p=f===u?0:E(T((e-u.time)/(f.time-u.time)));for(let e of[`wind`,`radius`,`moisture`])t[e]=u[e]+(f[e]-u[e])*p;return t.time=e,t.cloudBase=r,t.leanX=i.x,t.leanZ=i.z,t.sway=a*t.radius,t.phase=l,t.dust=E(T((t.wind-24)/34)),t.tip=M(t),t}let p={};return Object.freeze({at:f,track:s,keys:c,cloudBase:r,seed:o,wind:(e,t,n,r,i)=>be(f(r,p),e,t,n,i)})}var A={};function j(e,t,n={}){let r=T(t/(e.cloudBase-e.y),0,1.4),i=r*(.35+.65*r),a=e.sway*r*(1.35-.5*r);n.x=e.x+e.leanX*i+a*Math.sin(3.1*r+.37*e.time+e.phase),n.z=e.z+e.leanZ*i+a*Math.sin(2.6*r-.29*e.time+1.7*e.phase+1.2),n.radius=e.radius*(1+1.1*r),n.wind=e.wind*(1-.22*r);let o=ve*Math.max(0,e.cloudBase-e.y-t)/e.moisture/Math.max(1e-6,n.wind*n.wind),s=o<1.5707?1/Math.sqrt(Math.max(1e-5,Math.tan(o))):0;return n.funnel=n.radius*s/Math.sqrt(1+s*s/(D*D)),n}function M(e){let t=0,n=e.cloudBase-e.y;if(j(e,0,A).funnel>0)return 0;for(let r=0;r<24;r++){let r=(t+n)/2;j(e,r,A).funnel>0?n=r:t=r}return n}function be(e,t,n,r,i={}){let a=Math.max(0,n-e.y),o=j(e,a,A),s=t-o.x,c=r-o.z,l=Math.hypot(s,c),u=l/o.radius,d=Math.SQRT2*o.wind*u/Math.sqrt(1+u**4),f=-.42*o.wind*Math.exp(-a/(.9*e.radius))*2*u/(1+u*u),p=l>1e-6?s/l:0,m=l>1e-6?c/l:0;return i.x=d*m+f*p,i.z=-d*p+f*m,i.y=.62*o.wind*Math.exp(-((u-.85)**2)*2.4)*(1-Math.exp(-a/(.5*e.radius)))*T(1.5-a/(e.cloudBase-e.y)),i.pressure=-1.15*o.wind*o.wind*(u<1e-6?Math.PI/2:Math.atan(1/(u*u))),i}function N(e,t){let n=Math.imul(e+1,2654435761)^Math.imul(t+7,2246822507);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296}var P={};function xe(e,t,n,r,i={}){let a=e.seed*7919+t,o=3.2+4.6*N(a,1),s=n/o+N(a,2),c=Math.floor(s),l=s-c,u=l*o,d=e=>N(a+104729*(c&65535),e);if(e.at(n-u,P),i.live=d(3)<P.dust,!i.live)return i;let f=d(4),p=P.radius*(.12+2.5*d(5)**2.2*(1-.6*f))*4*l*(1-l)*(1.25-.5*l),m=.75+.5*d(6)+l*l*(.5+2.6*d(7)),h=P.wind*(.82-.35*f)/P.radius*u/(1+.9*l*l),ee=2*Math.PI*d(8)+h,g=j(r,p,A),te=r.radius*m;return i.x=g.x+te*Math.cos(ee),i.z=g.z-te*Math.sin(ee),i.y=r.y+p,i.height=p,i.heavy=f,i.pick=d(9),i.size=d(10),i.spinA=d(11)*6.3+u*(2+7*d(12)),i.spinB=d(13)*6.3+u*(1+5*d(14)),i.appear=T(l*14)*T((1-l)*14),i}var Se=`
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
`,Ce=e=>new x({uniforms:e,vertexShader:`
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
    ${Se}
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
    }`});function we(e){let t=new Uint8Array(221184);for(let n=0,r=0;n<96;n++)for(let i=0;i<576;i++,r+=4){let a=(t,n,r)=>e[2*(t%96+n%96*96+9216*r)],o=Math.sin(i*12.9898+n*78.233)*43758.5453,s=(a(i/6|0,n/3|0,11)*.6+a(i/3|0,n,47)*.4)/255*1.2-.5+.6*(o-Math.floor(o));t[r]=t[r+1]=t[r+2]=255*Math.min(1,Math.max(0,s+.5-.95*n/96)),t[r+3]=255}let n=new c(t,576,96);return n.wrapS=he,n.minFilter=n.magFilter=re,n.needsUpdate=!0,n}async function F({scene:t,renderer:r,fields:i,debris:a=520,detail:o=1,density:s=1,dustColor:c=7365199,debrisColor:l=4865328,...g}={}){if(!t?.isObject3D||!(r?.isWebGLRenderer||r?.isWebGPURenderer))throw TypeError(`Supply a Three.js scene or group and its renderer`);if(!Number.isInteger(a)||a<0||a>5e3)throw RangeError(`debris must be 0 to 5000`);if(![o,s].every(e=>Number.isFinite(e)&&e>0))throw RangeError(`Expected positive detail and density`);let _=ye(g);i??=await e(),n(i);let v=new ie(i.noise,96,96,96);v.format=pe,v.type=ee,v.minFilter=v.magFilter=re,v.wrapS=v.wrapT=v.wrapR=he,v.unpackAlignment=1,v.needsUpdate=!0;let y={dustColour:{value:new ue(c)},noiseMap:{value:v},farthest:{value:1}};for(let e of[`eye`,`planeCentre`,`planeX`,`planeY`,`sunTo`])y[e]={value:new m};for(let e of[`foot`,`form`,`bend`,`bounds`,`look`,`flashAt`,`flashRadiance`])y[e]={value:new ne};for(let e of[`sunRadiance`,`skyRadiance`,`deckRadiance`,`airColour`])y[e]={value:new ue};let ae=r.isWebGPURenderer?(await _e(async()=>{let{gpuTornado:e}=await import(`./tornado-BjKAU2BM.js`);return{gpuTornado:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).gpuTornado(y,Se):Ce(y);Object.assign(ae,{transparent:!0,depthWrite:!1,depthTest:!0,side:2,forceSinglePass:!0});let b=new oe;b.name=`AllWeatherJS tornado`;let x=new f(new de(2,2),ae);x.name=`Funnel and dust`,x.renderOrder=1;let le=Math.max(1,a),S=new se(new ce(1,1,1),new d({color:l,roughness:.9,transparent:!0}),le);S.name=`Debris`,S.renderOrder=2,S.castShadow=!0,S.instanceMatrix.setUsage(p),S.instanceColor=new fe(new Float32Array(le*3),3).setUsage(p);let C=new f(new ge(1,1,1,72,28,!0),new h({colorWrite:!1,depthWrite:!1,side:2}));C.name=`Funnel shadow`,C.castShadow=!0,C.matrixAutoUpdate=!1;let w=C.geometry.attributes.position.setUsage(p),T=we(i.noise),E=new f(new ge(1,1,1,72,6,!0),new h({colorWrite:!1,depthWrite:!1,side:2,alphaMap:T,alphaTest:.5}));E.name=`Dust shadow`,E.castShadow=!0,E.matrixAutoUpdate=!1;let ve=E.geometry.attributes.position.setUsage(p);for(let e of[x,S,C,E])e.frustumCulled=e.visible=!1,e.raycast=()=>{},b.add(e);t.add(b);let D=_.at(0),O={},k={},A={},M=new m,N=new m,P=new m,F=new m,I=new m,L=new m,R=new m,z=new u,B=new u,V=new me,H=new te,U=!1,Te=e=>_.at(e,D);function W(e,t){let n=D.radius,r=D.cloudBase+n*1.4,i=n*6.6+Math.hypot(D.leanX,D.leanZ)*.5+D.sway;e.getWorldPosition(M),I.set(D.x+D.leanX*.5,0,D.z+D.leanZ*.5),N.subVectors(I,M).y=0;let a=N.length(),c=a-i,l=y.planeCentre.value,u=e.projectionMatrix.elements;if(c>i*.35&&e.isPerspectiveCamera){N.normalize(),P.set(-N.z,0,N.x);let e=i*c/Math.sqrt(a*a-i*i),t=c/(a+i),n=Math.max(r-M.y,(r-M.y)*t),o=Math.min(D.y-M.y,(D.y-M.y)*t);l.copy(M).addScaledVector(N,c).y=M.y+(n+o)/2,y.planeX.value.copy(P).multiplyScalar(e*1.01),y.planeY.value.set(0,(n-o)/2,0)}else{let t=(e.near??.1)*3;N.setFromMatrixColumn(e.matrixWorld,2).normalize().negate(),P.setFromMatrixColumn(e.matrixWorld,0).normalize(),F.setFromMatrixColumn(e.matrixWorld,1).normalize(),l.copy(M).addScaledVector(N,t).addScaledVector(P,t*u[8]/u[0]).addScaledVector(F,t*u[9]/u[5]),y.planeX.value.copy(P).multiplyScalar(t*1.02/u[0]),y.planeY.value.copy(F).multiplyScalar(t*1.02/u[5])}y.eye.value.copy(M),y.farthest.value=Math.hypot(a+i,Math.max(Math.abs(r-M.y),Math.abs(M.y-D.y))),y.foot.value.set(D.x,D.y,D.z,D.time),y.form.value.set(Math.max(.01,D.wind),n,D.moisture,D.dust),y.bend.value.set(D.leanX,D.leanZ,D.sway,D.phase),y.bounds.value.set(D.cloudBase,r,i,0),y.look.value.set(.0105*o*(38/n)**.8,s*38/n,t*.5*(e.aspect||1),t*.5)}function G(e,t){let n=e??{},r=n.sun??{x:.4,y:.3,z:.5},i=n.tint??{r:1,g:.9,b:.75},a=n.horizon??{r:.5,g:.55,b:.6},o=2.3*(n.sunlight??.6),s=n.charge??0,c=n.strike;y.sunTo.value.set(r.x,Math.max(.02,r.y),r.z).normalize(),y.sunRadiance.value.setRGB(i.r*o,i.g*o,i.b*o),y.skyRadiance.value.setRGB(a.r*.24,a.g*.245,a.b*.25),y.deckRadiance.value.setRGB(a.r*.13,a.g*.145,a.b*.17),y.airColour.value.copy(t?.color??a),y.bounds.value.w=t?.density??3e-4+.002*(n.fog??0),c?.source?(y.flashAt.value.set(c.source.x,c.source.y*.8,c.source.z,260),y.flashRadiance.value.set(.72,.82,1,2*s)):y.flashRadiance.value.w=0}function K(){b.updateWorldMatrix(!0,!1),B.copy(b.matrixWorld).invert(),N.set(D.x-M.x,0,D.z-M.z).normalize();let e=0;for(let t=0;t<a;t++){if(xe(_,t,D.time,D,O),!O.live||O.appear<=0)continue;let n=j(D,O.height,k),r=O.x-n.x,i=O.z-n.z;if(r*N.x+i*N.z>0&&Math.abs(r*N.z-i*N.x)<n.funnel*.85)continue;L.set(O.x,O.y,O.z);let a=(.35+2.6*O.size**3)*(.5+D.radius/76)*O.appear;O.pick<.45?R.set(a,a*.05,a*.45):O.pick<.75?R.set(a*1.5,a*.09,a*.09):R.setScalar(a*.36),V.setFromEuler(H.set(O.spinA,O.spinB,O.spinA*.6)),S.setMatrixAt(e,z.compose(L,V,R).premultiply(B));let o=.55+.9*O.heavy*O.pick;S.instanceColor.setXYZ(e++,o,o*(.94+.1*O.size),o*(.86+.2*O.size))}S.count=e,S.visible=e>0;for(let t of[S.instanceMatrix,S.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e*t.itemSize),t.needsUpdate=!0}function Ee(){C.visible=x.visible,C.matrix.copy(B);let e=D.cloudBase-D.y;for(let t=0,n=0;t<=28;t++){let r=e+(D.tip-e)*(t/28)**2,i=j(D,r,k);for(let e=0;e<=72;e++,n++){let t=e/72*2*Math.PI;w.setXYZ(n,i.x+i.funnel*Math.cos(t),D.y+r,i.z+i.funnel*Math.sin(t))}}if(w.needsUpdate=!0,E.visible=D.dust>.02,!E.visible)return;E.matrix.copy(B),E.material.alphaTest=1-.62*D.dust,T.offset.x=D.wind/D.radius*.6*D.time/(2*Math.PI)%1;let t=D.radius*(1.5+1.1*D.dust);for(let e=0,n=0;e<=6;e++){let r=t*(1-e/6),i=j(D,r,k),a=D.radius*1.15+.62*r;for(let e=0;e<=72;e++,n++){let t=e/72*2*Math.PI;ve.setXYZ(n,i.x+a*Math.cos(t),D.y+r,i.z+a*Math.sin(t))}}ve.needsUpdate=!0}function De(e,t,{height:n=1080,air:r}={}){if(!U){if(!e?.isCamera)throw TypeError(`Supply a Three.js camera`);e.updateWorldMatrix(!0,!1),W(e,n),G(t,r),x.visible=D.wind>8,K(),Ee()}}function Oe(e,t,n={}){Object.assign(n,e);let r=j(D,D.cloudBase-D.y,k);if(n.vortex={x:r.x,z:r.z,radius:D.radius*22,time:D.time,rate:.06,weight:Math.min(1,Math.max(0,(D.wind-8)/36))},!t)return n;let i=be(D,t.x,t.y??D.y+2,t.z,A);return n.windX=(e.windX??0)+i.x,n.windZ=(e.windZ??0)+i.z,n}function q(){if(!U){U=!0,b.removeFromParent(),x.geometry.dispose(),ae.dispose(),v.dispose();for(let e of[C,E])e.geometry.dispose(),e.material.dispose();T.dispose(),S.geometry.dispose(),S.material.dispose(),S.dispose()}}return{group:b,vortex:_,state:D,setTime:Te,update:De,applyTo:Oe,dispose:q,wind:(e,t,n,r)=>be(D,e,t,n,r)}}var I=new URLSearchParams(location.search),L=Number(I.get(`width`)??1280),R=Number(I.get(`height`)??720),z=30,B=360,V=new i({preserveDrawingBuffer:!0,powerPreference:I.has(`film`)?`high-performance`:`default`});V.setPixelRatio(1),V.setSize(L,R),V.toneMapping=4,V.shadowMap.enabled=!0,V.shadowMap.type=2,document.body.prepend(V.domElement);var H=new w,U=new le(62,L/R,.2,12e3),Te=23,W=()=>(Te=Te*16807%2147483647)/2147483647,G=(e,t)=>1.6*Math.sin(e*.006+.4)*Math.cos(t*.005)+.5*Math.sin(e*.021-t*.017),K=new de(7e3,7e3,280,280).rotateX(-Math.PI/2);{let e=K.attributes.position,t=new Float32Array(e.count*3),n=[7168568,5200428,8219715,5786163,4411434].map(e=>new ue(e));for(let r=0;r<e.count;r++){let i=e.getX(r),a=e.getZ(r);e.setY(r,G(i,a)),n[Math.abs(Math.floor(i/190)*7+Math.floor(a/260)*3)%n.length].toArray(t,3*r)}K.setAttribute(`color`,new S(t,3)),K.computeVertexNormals()}function Ee(){let e=new Uint8Array(262144);for(let t=0;t<65536;t++){let n=150+Math.round(105*W()**.7);e.set([n,n,n,255],4*t)}let t=new c(e,256,256);return t.wrapS=t.wrapT=he,t.magFilter=re,t.minFilter=_,t.generateMipmaps=!0,t.anisotropy=8,t.repeat.set(900,900),t.needsUpdate=!0,t}var De=Ee(),Oe=new f(K,new d({vertexColors:!0,roughness:1,map:De,bumpMap:De,bumpScale:1.5}));Oe.receiveShadow=!0,H.add(Oe);function q(e,t,n){let r=new se(e,new d({color:t,roughness:.9}),n.length);n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,H.add(r)}var ke=new m(0,1,0),J=(e,t,n,r,i,a,o=0)=>new u().compose(new m(e,G(e,n)+t-.1,n),new me().setFromAxisAngle(ke,o),new m(r,i,a)),Ae=[],je=[],Me=[],Ne=[];for(let e=0;e<26;e++){let t=8-e*42,n=-15-e*1.2;Ae.push(J(n,4.75,t,.34,9.5,.34),J(n,8.7,t,2.6,.18,.18))}for(let[e,t,n,r,i,a]of[[52,-150,16,11,6,.3],[84,-172,9,9,10,.1],[-120,-330,20,12,6,-.2],[150,-420,15,11,6,.5],[230,-380,11,18,7,.1],[-260,-560,18,12,6,.4]])je.push(J(e,i/2,t,n,i,r,a)),Me.push(J(e,i+i*.25,t,n*.74,i*.5,r*.74,a));for(let e=0;e<420;e++){let t=e%3,n=-900+W()*1900,r=t?-620-t*230+18*W():-160-900*W(),i=5+6*W();Math.abs(n+30)<60&&r>-300||Ne.push(new u().compose(new m(n,G(n,r)+i*.42,r),new me().setFromEuler(new te(W()*6,W()*6,0)),new m(i*.62,i*.55,i*.62)))}var Pe=new ce(1,1,1);q(Pe,3813673,Ae),q(Pe,9274744,je);var Fe=new ge(1,1,1,4,1).rotateY(Math.PI/4).toNonIndexed();for(let e=Fe.attributes.position,t=0;t<e.count;t++)e.getY(t)>0&&e.setX(t,0);Fe.computeVertexNormals(),q(Fe,5917250,Me),q(new g(1,2),2897952,Ne);var Y={...a({preset:{clouds:.88,speed:11,rain:.12,fog:.05,snow:0,storm:.8},hour:18.5,day:150,latitude:38,north:56,seed:41,direction:70,transition:0,flashes:!1}).update(0)},Ie={...Y.flow};function Le(e){let t=e*Y.speed*1.531,n=70*Math.PI/180;return{...Y,time:e,airTravel:Y.airTravel+e*Y.speed*.306,flow:{x:Ie.x-Math.sin(n)*t,y:Ie.y,z:Ie.z+Math.cos(n)*t}}}var Re=await e(),X=await F({scene:H,renderer:V,fields:Re,groundAt:G,seed:3,lean:{x:-95,z:-40},sway:.55,path:[{time:0,x:150,z:-640},{time:6,x:95,z:-560},{time:12,x:20,z:-470}],life:[{time:0,wind:26,radius:30},{time:4.5,wind:62,radius:34},{time:12,wind:84,radius:44}]}),ze=o({scene:H,groundAt:G,strikes:[{time:8.5,seed:8,ground:!0,start:{x:-330,y:335,z:-900},end:{x:-300,y:0,z:-820},branches:[{height:[40,150],bearing:270,spread:90}]}]}),Z=new l(16777215,1);Z.castShadow=!0,Z.shadow.mapSize.set(2048,2048),Object.assign(Z.shadow.camera,{left:-420,right:420,top:120,bottom:-120,near:10,far:3600}),Z.shadow.radius=4,Z.shadow.bias=-4e-4,Z.shadow.normalBias=.4;var Be=new b(16777215,4866612,1),Ve=new C(14674175,0,0,2);H.add(Z,Z.target,Be,Ve),H.fog=new y(0,42e-5);var He=await r({scene:H,camera:U,renderer:V,fields:Re,quality:I.get(`quality`)??`high`}),Ue=await t(V);Ue.attach(H);var We=Math.min(2,Math.max(1,Number(I.get(`scale`)??2))),Ge=new v(Math.round(L*We),Math.round(R*We),{type:ae}),Ke=new w,qe=new s(-1,1,1,-1,0,1);Ke.add(new f(new de(2,2),new h({map:Ge.texture,depthTest:!1,depthWrite:!1})));var Je={},Ye={},Xe={};function Ze(e){let t=e/12;U.position.set(6-10*t,3.1+.5*t,30-16*t),U.lookAt(34-38*t,120,-430),U.updateMatrixWorld(),ze.setTime(e),X.setTime(e);let n=X.applyTo(ze.applyTo(Le(e),Je),null,Xe),r=n.horizon,i=ze.lights[0];Z.target.position.set(0,0,-150),Z.position.set(n.sun.x,Math.max(.05,n.sun.y),n.sun.z).multiplyScalar(2400).add(Z.target.position),Z.target.updateMatrixWorld(),Z.color.setRGB(n.tint.r,n.tint.g,n.tint.b),Z.intensity=5*n.sunlight,Be.color.setRGB(r.r,r.g,r.b),Be.intensity=3+1.2*n.charge,Ve.position.copy(i.position),Ve.intensity=i.intensity*5e5,H.fog.color.setRGB(r.r,r.g,r.b),He.invalidateHistory(),He.update(n),Ue.advect({...X.applyTo(n,U.position,Ye)},e),Ue.update(U,Ye,null,`high`),ze.update(U,{height:R}),X.update(U,n,{height:R*We,air:H.fog}),V.setRenderTarget(Ge),V.render(H,U),V.setRenderTarget(null),V.render(Ke,qe)}var Qe=document.querySelector(`input`),$e=document.querySelector(`button`),et=document.querySelector(`output`);function Q(e){Qe.value=e,et.textContent=(e/z).toFixed(2)+` s`,Ze(e/z)}var $=!1,tt=0,nt=-1;function rt(e){if(!$)return;let t=Math.floor((e-tt)*z/1e3)%B;t!==nt&&Q(nt=t),requestAnimationFrame(rt)}$e.onclick=()=>{$=!$,$e.textContent=$?`Pause`:`Play`,nt=-1,$&&requestAnimationFrame(e=>{tt=e-Qe.value*1e3/z,rt(e)})},Qe.oninput=()=>{$=!1,$e.textContent=`Play`,Q(+Qe.value)},Q(Number(I.get(`frame`)??0)),globalThis.filmExample={render:Ze,show:Q,frames:B,fps:z,renderer:V,scene:H,camera:U,tornado:X};