const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./squall-DANP6Di5.js","./three.webgpu-JlT9n-Db.js","./three.core-BkCwB-2w.js","./three.tsl-DNG-aDn0.js","./assemble-CWdU0xQg.js","./preparation-C1DPk082.js"])))=>i.map(i=>d[i]);
import{Co as e,Fs as t,Hn as n,Is as r,Un as i,Zi as a,Zr as o}from"./three.core-BkCwB-2w.js";import{t as s}from"./preload-helper-HclGiUj8.js";var c=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,l=`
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
  bool mist=mass<.009&&!leaf;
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
    // Wide, thin sheets. Near the lens a single one would read as a card.
    float size=r*(.27+.3*n);
    x=across*size+upward*(.16*curl*size);
    y=upward*size*(.3+.26*n);
    alpha=fade*gust*(.03+.05*n)*smoothstep(.12*r,.42*r,z);
    // Sheets that would cut through the ground below the viewer fade out.
    alpha*=smoothstep(-.24*r,-.08*r,local.y-.5*length(y));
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
  // The integer part carries a shape number for the erosion in paintAir().
  // An offset keeps interpolation away from the step to the next number.
  if(mist)return vec4(position,10.+floor(fract(n*91.7)*200.)+.05+clamp(alpha*weight,0.,.9));
  return vec4(position,alpha*weight);
}
// Keep the two early-out paths in separate functions. This also avoids
// an uninitialized position warning from the D3D11 shader compiler.
vec4 positionInAir(vec4 seed,vec2 uv,float particle){
  vec4 point=vec4(eye+back,0.);
  if(particle>=surface.w)point=groundSpray(seed,uv);
  else point=fallingParticle(seed,uv);
  return point;
}
`,u=`
uniform vec4 radiance;
float mistHash(vec2 p){
  vec3 q=fract(vec3(p.x,p.y,p.x)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float mistNoise(vec2 p){
  vec2 i=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(mistHash(i),mistHash(i+vec2(1.,0.)),f.x),
    mix(mistHash(i+vec2(0.,1.)),mistHash(i+vec2(1.,1.)),f.x),f.y);
}
// Torn vapour. Noise bends and erodes the sheet, so no outline remains.
float mistShape(vec2 p,float shape){
  vec2 q=p*vec2(1.7,1.15)+vec2(shape*7.13,shape*3.71);
  float bend=mistNoise(q*.9);
  float body=.54*mistNoise(q*1.3+bend*1.6)+.29*mistNoise(q*2.9-bend*1.1)+.17*mistNoise(q*6.1+bend);
  float edge=max(0.,1.-dot(p,p));
  return edge*edge*smoothstep(.3,.82,body+.16*edge);
}
vec4 paintAir(vec2 coord,float alpha){
  vec2 p=coord*2.-1.;
  float a=abs(alpha);
  vec3 col=radiance.rgb;
  if(alpha>=9.5){
    a=max(0.,fract(alpha)-.05)*mistShape(p,floor(alpha)-10.);
    col*=vec3(.69,.78,.88);
  }else if(alpha>=2.99){
    a=max(0.,alpha-3.)*exp(-2.01*dot(p,p))
      *(1.-smoothstep(.72,1.,dot(p,p)));
    col*=vec3(.78,.86,.92);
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
`;function d(t){return new e({uniforms:t,vertexShader:`
      attribute vec4 grain;
      varying vec3 streak;
      ${l}
      void main(){
        vec4 q=positionInAir(grain,uv,float(gl_InstanceID));
        streak=vec3(uv,q.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz,1.);
      }`,fragmentShader:`
      varying vec3 streak;
      ${u}
      void main(){
        gl_FragColor=paintAir(streak.xy,streak.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var f={low:31500,medium:67e3,high:119e3},p={low:4600,medium:8200,high:12800},m=246,h=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;async function g(e){if(!e||!e.isWebGLRenderer&&!e.isWebGPURenderer&&!e.domElement)throw TypeError(`Supply a Three.js renderer`);let g=e.isWebGPURenderer;if(g&&(await e.init?.(),e.backend&&!e.backend.isWebGPUBackend))throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let _=g?(await s(async()=>{let{gpuSpray:e}=await import(`./squall-DANP6Di5.js`);return{gpuSpray:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).gpuSpray:d,v=new t,y=new t,b=new t,x=new t,S=new r,C=new r,w=new r,T=new r,E=new r,D=new r,O=new r,k=Object.fromEntries(Object.entries({eye:v,across:y,upward:b,back:x,spray:S,transport:C,optic:w,storm:T,radiance:E,surface:D,spark:O}).map(([e,t])=>[e,{value:t}])),A,j,M=0,N=0,P,F=!1;function I(e){if(!e?.isObject3D)throw TypeError(`Supply a Three.js scene or group`);A&&j!==e&&g&&A.material.dispose(),j=e,F=!1,A&&j.add(A)}function L(){let e=new a(1,1),t=new i;t.setAttribute(`position`,e.attributes.position),t.setAttribute(`uv`,e.attributes.uv),t.setIndex(e.index),e.dispose();let r=new Float32Array(4*(f.high+p.high+m)),s=c(7103041);for(let e=0;e<r.length;e+=4)r[e]=s(),r[e+1]=s(),r[e+2]=s(),r[e+3]=(e<984?-1:1)*s();let d=new n(r,4);t.setAttribute(`grain`,d);let h=_(k,l,u);h.name=`Windborne precipitation`,h.transparent=!0,h.depthWrite=!1,h.side=2,h.forceSinglePass=!0,A=new o(t,h),A.name=`Squalls`,A.renderOrder=4,A.frustumCulled=!1,A.raycast=()=>{},j.add(A)}function R(e,t){if(!e||!Number.isFinite(e.windX)||!Number.isFinite(e.windZ))throw TypeError(`Expected a weather state with finite windX and windZ`);if(!Number.isFinite(t)||t<0)throw RangeError(`Expected non-negative seconds`);P!==e&&(M=N=0,P=e),M+=e.windX*t,N+=e.windZ*t}function z(t,n,r,i,a){if(F)return;if(!t?.isCamera)throw TypeError(`Supply a Three.js camera`);if(!n||typeof n!=`object`||![`rain`,`snow`,`wind`,`night`,`charge`,`time`,`windX`,`windZ`].every(e=>Number.isFinite(n[e])))throw TypeError(`Expected a weather state with finite rain, snow, wind, night, charge, time, windX and windZ`);if(!Object.hasOwn(f,i))throw RangeError(`Unknown squall quality`);if(a?.height!==void 0&&(!Number.isFinite(a.height)||a.height<=0))throw RangeError(`Expected a positive output height in pixels`);let o=n.rain,s=n.snow,c=Math.max(o,s),l=+(s>o),u=Math.min(1,Math.max(0,(c-.14)/.86)),d=n.passage,g=Number.isFinite(a?.groundY),_=!l&&o>.04&&g?h(d?.spray):0,k=h(d?.gust),P=r===`autumn`?Math.min(1,Math.max(0,n.wind-.61)*.71)*(1-s):0,I=r===`spring`&&!l&&c<.14,R=I?-.96*h(n.wind*4):Math.max(P,r===`autumn`?k*(1-s):0)*(1-.83*o*o),z=Math.floor(u**2*f[i]),B=Math.floor(p[i]*_**1.3);if(!z&&!R&&!B){A&&(A.visible=!1);return}if(!A){if(!j)throw Error(`Attach a scene or group before updating the squall`);L()}A.visible=!0,A.geometry.instanceCount=m+z+B,t.updateMatrixWorld(),v.setFromMatrixPosition(t.matrixWorld);let V=n.strike;if(V?.source){let e=V.source;O.set(.5*(e.x+(V.cloudX??e.x))-v.x,.49*e.y-v.y,.5*(e.z+(V.cloudZ??e.z))-v.z,0),O.normalize(),O.w=n.charge}else O.w=0;y.setFromMatrixColumn(t.matrixWorld,0),b.setFromMatrixColumn(t.matrixWorld,1),x.setFromMatrixColumn(t.matrixWorld,2);let H=a&&a.focus<1,U=H?4.8:a?7.3:17.2,W=.5*(a?.height??e.domElement.height)*Math.abs(t.projectionMatrix.elements[5]);w.set(a?.focus??16,a?.aperture??.004,W,2*(a?.maxRadius??11));let G=H?.36:a?.58:1;S.set(n.time,l,U,G),C.set(M,N,n.windX,n.windZ),T.set(Math.min(1,c**2+P),H?.0043:a?.0106:.018,H?.44:a?.78:1.75,R),D.set(_,k,g?a.groundY:0,m+z);let K=(.18+.82*(1-n.night)+n.charge*.85)*(l?1.13:.76);E.set(K*.88,K*.957,K,I?-1:l)}function B(){F=!0,j=P=void 0,A&&=(A.removeFromParent(),A.geometry.dispose(),A.material.dispose(),void 0)}return{advect:R,attach:I,update:z,dispose:B,get count(){return A?.visible?A.geometry.instanceCount:0}}}export{g as t};