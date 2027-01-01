import{Dr as e,Fs as t,Gi as n,It as r,Nn as i,Pt as a,So as o,Yr as s,ba as c}from"./three.core-BkCwB-2w.js";import{r as l}from"./preparation-C1DPk082.js";import{c as u,n as d,s as f}from"./atmosphere-BKxsRR4s.js";var[p,m]=d.beam,[h,g]=d.bounce,_=e=>e.map(e=>e.toFixed(6)).join(`,`),v=`
uniform sampler2D airBeam,airBounce;
uniform float airGain,groundAlbedo;
uniform vec3 aerosolLoss;
vec2 airCell(vec2 p,vec2 size){
  return (clamp(p,vec2(0.),vec2(1.))*(size-1.)+.5)/size;
}
// Sunlight left at height z. The edge of the planet's shadow has the
// width of the solar disc.
vec3 airSunAt(float z,float mu){
  const float R=${f.radius}.;
  float rho=sqrt(max(0.,z*(2.*R+z)));
  float edge=-rho/(R+z);
  float b=(R+z)*max(mu,edge);
  float room=(${f.top}.-z)*(2.*R+${f.top}.+z);
  float way=sqrt(b*b+room)-b;
  float low=${f.top}.-z;
  float far=rho+${Math.sqrt(f.top*(2*f.radius+f.top)).toFixed(4)};
  vec2 p=vec2((way-low)/max(.001,far-low),rho/${Math.sqrt(f.top*(2*f.radius+f.top)).toFixed(4)});
  return smoothstep(-.0046,.0046,mu-edge)*textureLod(airBeam,airCell(p,vec2(${p}.,${m}.)),0.).rgb;
}
vec3 airSoftAt(float z,float mu){
  vec2 p=vec2(.5+.5*sign(mu)*sqrt(abs(mu)),sqrt(clamp(z/${f.top}.,0.,1.)));
  return .01*textureLod(airBounce,airCell(p,vec2(${h}.,${g}.)),0.).rgb;
}
float airRise(float z,float h,float t){
  float r=${f.radius}.+z;
  float k=t*(t+2.*r*h);
  return max(0.,z+k/(sqrt(max(0.,r*r+k))+r));
}
vec3 airLoss(float z){
  return vec3(${_(f.rayleigh)})*exp(-z*.125)+aerosolLoss*exp(-z*.8333333)
    +vec3(${_(f.ozone)})*max(0.,1.-abs(z-25.)*.0666667);
}
// Distance to the ground, or to the top of the atmosphere.
vec2 airEnd(float z,float h){
  float r=${f.radius}.+z;
  float b=r*h;
  float down=z*(${2*f.radius}.+z);
  float k=b*b-down;
  if(h<0.&&k>=0.)return vec2(down/(sqrt(k)-b),1.);
  return vec2(sqrt(b*b+(${f.top}.-z)*(${2*f.radius+f.top}.+z))-b,0.);
}
vec3 airPass(float z,float h,float span){
  vec3 depth=vec3(0.);
  for(int i=0;i<8;i++){
    float u=(float(i)+.5)*.125;
    depth+=airLoss(airRise(z,h,span*u*u))*(u*.25*span);
  }
  return exp(-depth);
}
// Light scattered towards the eye between two distances on a ray. h, s and
// mu are the cosines up-view, up-sun and view-sun.
vec3 airGlow(float z,float h,float s,float mu,float begin,float finish,int count){
  const float g=${f.g};
  float ray=.0596831*(1.+mu*mu);
  float mie=.07957747*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);
  float r=${f.radius}.+z;
  vec3 total=vec3(0.);
  vec3 through=vec3(1.);
  if(begin>0.)through=airPass(z,h,begin);
  for(int i=0;i<40;i++){
    if(i>=count)break;
    float a=float(i)/float(count);
    float b=float(i+1)/float(count);
    float dt=(finish-begin)*(b*b-a*a);
    float t=begin+(finish-begin)*a*a+.5*dt;
    float y=airRise(z,h,t);
    float sunUp=(r*s+t*mu)/(${f.radius}.+y);
    vec3 clean=vec3(${_(f.rayleigh)})*exp(-y*.125);
    vec3 dust=aerosolLoss*exp(-y*.8333333);
    vec3 loss=clean+dust+vec3(${_(f.ozone)})*max(0.,1.-abs(y-25.)*.0666667);
    dust*=${f.scatteringAlbedo};
    vec3 kept=exp(-loss*dt);
    vec3 light=(clean*ray+dust*mie)*airSunAt(y,sunUp)+(clean+dust)*airSoftAt(y,sunUp);
    total+=through*light*(vec3(1.)-kept)/loss;
    through*=kept;
  }
  return total*airGain;
}
// A closed deck removes the direct light below it. What is left is dim and
// nearly colourless. Above the deck the air is clear again.
vec3 airUnderDeck(vec3 light,float cover,float above){
  float grey=dot(light,vec3(.2126,.7152,.0722));
  return mix(light,grey*vec3(.46,.5,.58),cover*(1.-above));
}
`,y=Object.freeze({size:32,slices:24,far:120}),{size:b,slices:x,far:S}=y,C=`
precision highp float;
varying vec2 uvSky;
uniform mat4 airUnproject;
uniform vec3 solarDir,skyAxis,airForward;
uniform float heightASL,cloud;
${v}
void main(){
  float column=uvSky.x*${x}.;
  float layer=floor(column);
  vec2 p=(vec2(fract(column),uvSky.y)*${b}.-.5)/${b-1}.;
  vec4 q=airUnproject*vec4(p*2.-1.,.5,1.);
  vec3 ray=normalize(q.xyz/q.w);
  float z=max(.0005,heightASL*.001);
  float h=dot(skyAxis,ray);
  float part=(layer+1.)/${x}.;
  float slant=1./max(.01,dot(ray,airForward));
  float span=min(part*part*${S}.*slant,airEnd(z,h).x);
  vec3 glow=airGlow(z,h,dot(skyAxis,solarDir),dot(solarDir,ray),0.,span,14);
  glow=airUnderDeck(glow,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,z));
  gl_FragColor=vec4(glow,dot(airPass(z,h,span),vec3(.3333333)));
}`,w=`
uniform sampler2D airVolume;
vec4 awAir(vec2 screen,float depthMetres){
  float w=sqrt(clamp(depthMetres*${(.001/S).toExponential(8)},0.,1.))*${x}.;
  float upper=clamp(ceil(w),1.,${x}.);
  // Near the camera the light grows in proportion to the depth.
  float t=clamp((w*w-(upper-1.)*(upper-1.))/(2.*upper-1.),0.,1.);
  vec2 cell=(clamp(screen,0.,1.)*${b-1}.+.5)/${b}.;
  vec4 b=texture2D(airVolume,vec2((cell.x+upper-1.)/${x}.,cell.y));
  vec4 a=vec4(0.,0.,0.,1.);
  if(upper>1.5)a=texture2D(airVolume,vec2((cell.x+upper-2.)/${x}.,cell.y));
  return mix(a,b,t);
}
vec3 awAerial(vec3 surface,vec2 screen,float depthMetres){
  vec4 air=awAir(screen,depthMetres);
  return surface*air.a+air.rgb;
}
`;function*T(t,[n,o],s){let l=new Uint16Array(t.length);for(let e=0;e<t.length;e++)e&1023||(yield),l[e]=r.toHalfFloat(e%4==3?1:t[e]*s);let u=new a(l,n,o,c,i);return u.minFilter=u.magFilter=e,u.needsUpdate=!0,u}async function E(r,{makePass:a,target:c,uniforms:f,vertex:p}){let m=await l(T(r.beam,d.beam,1)),h=await l(T(r.bounce,d.bounce,100)),g=c({type:i,depthBuffer:!1,stencilBuffer:!1,minFilter:e,magFilter:e});g.setSize(b*x,b);let _=new s,v=new s,y=new s,S=new t,w=new t,E=u(r),D={airBeam:{value:m},airBounce:{value:h},airGain:f.airGain,aerosolLoss:{value:new t().fromArray(E.extinction)},groundAlbedo:{value:E.groundAlbedo}},O=a({...f,...D,airUnproject:{value:_},airForward:{value:w}},C,p,`air`),k=new o,A=new n(-1,1,1,-1,0,1);k.add(O);let j=NaN,M=NaN,N=NaN;return{uniforms:D,host:{airVolume:{value:g.texture}},invalidate(){j=NaN},release(){g.dispose(),j=NaN},draw(e,t){y.copy(t.matrixWorldInverse).invert().setPosition(0,0,0),_.multiplyMatrices(y,t.projectionMatrixInverse),w.setFromMatrixColumn(y,2).normalize().negate();let n=f;j===n.heightASL.value&&M===n.cloud.value&&N===D.airGain.value&&v.equals(_)&&S.equals(n.solarDir.value)||(e.setRenderTarget(g),e.render(k,A),j=n.heightASL.value,M=n.cloud.value,N=D.airGain.value,v.copy(_),S.copy(n.solarDir.value))},dispose(){O.geometry.dispose(),O.material.dispose(),g.dispose(),m.dispose(),h.dispose()}}}export{E as a,y as i,v as n,w as r,C as t};