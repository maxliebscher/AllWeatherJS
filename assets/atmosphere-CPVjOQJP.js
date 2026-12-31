import{Dr as e,Fs as t,Gi as n,It as r,Nn as i,Pt as a,So as o,Yr as s,ba as c}from"./three.core-BkCwB-2w.js";import{i as l}from"./solar-air-Bjd3jApp.js";var u=Object.freeze({radius:6360,top:100,rayleigh:[.005802,.013558,.0331],ozone:[65e-5,.001881,85e-6],aerosol:.003996,extinction:.00444,albedo:.3}),d=Object.freeze({beam:[256,64],bounce:[32,32]}),{radius:f,top:p,rayleigh:m,ozone:h,aerosol:g,extinction:_,albedo:v}=u,y=Math.sqrt(p*(2*f+p)),b=e=>Math.max(0,Math.min(1,e));function x(e,t){let n=Math.exp(-e/8),r=Math.exp(-e/1.2),i=Math.max(0,1-Math.abs(e-25)/15);for(let e=0;e<3;e++)t[e]=n*m[e]+r*g,t[e+3]=n*m[e]+r*_+i*h[e];return t}var S=e=>-Math.sqrt(e*(2*f+e))/(f+e);function C(e,t){let n=(f+e)*t;return Math.sqrt(n*n+(p-e)*(2*f+p+e))-n}function w(e,t){let n=(f+e)*t,r=n*n-e*(2*f+e);return t<0&&r>=0?e*(2*f+e)/(-n+Math.sqrt(r)):-1}function*T(){let[e,t]=d.beam,n=new Float32Array(4*e*t);for(let r=0,i=0;r<t;r++){let a=r/(t-1)*y,o=Math.sqrt(f*f+a*a)-f,s=p-o,c=a+y;for(let t=0;t<e;t++,i+=4){t&31||(yield);let r=s+t/(e-1)*(c-s),a=r<=1e-6?1:((p-o)*(2*f+p+o)-r*r)/(2*(f+o)*r);o>=p?n[i]=n[i+1]=n[i+2]=1:l(o,Math.max(S(o)+1e-12,Math.min(1,a)),48,n,i),n[i+3]=1}}return n}function E(e,t,n,r){let[i,a]=d.beam,o=S(t),s=b((n-o+.0046)/.0092);if(s<=0)return r[0]=r[1]=r[2]=0,r;let c=Math.sqrt(t*(2*f+t)),l=p-t,u=b((C(t,Math.max(n,o))-l)/(c+y-l))*(i-1),m=b(c/y)*(a-1),h=Math.min(i-2,Math.floor(u)),g=Math.min(a-2,Math.floor(m)),_=u-h,v=m-g,x=4*(h+i*g),w=s*s*(3-2*s);for(let t=0;t<3;t++){let n=e[x+t]*(1-_)+e[x+4+t]*_,a=e[x+4*i+t]*(1-_)+e[x+4*i+4+t]*_;r[t]=w*(n*(1-v)+a*v)}return r}function*D(e){let[t,n]=d.bounce,r=new Float32Array(4*t*n),i=new Float64Array(6),a=new Float64Array(3),o=[0,0,0],s=[0,0,0],c=[1,1,1];for(let l=0,u=0;l<n;l++){let d=.001+(p-.002)*(l/(n-1))**2;for(let n=0;n<t;n++,u+=4){let l=-1+2*n/(t-1),p=Math.sqrt(Math.max(0,1-l*l));o.fill(0),s.fill(0);for(let t=0;t<8;t++)for(let n=0;n<8;n++){n===0&&!(t&1)&&(yield),c.fill(1);let r=-1+2*(t+.5)/8,u=Math.sqrt(1-r*r),m=r*l+u*p*Math.cos(2*Math.PI*(n+.5)/8),h=w(d,r),g=h>0?h:C(d,r);for(let t=0;t<24;t++){let n=g*(2*t+1)/576,u=g*(t/24)**2+n*.5,p=Math.sqrt((f+d)**2+u*u+2*(f+d)*u*r),h=Math.max(0,p-f);x(h,i),E(e,h,((f+d)*l+u*m)/p,a);for(let e=0;e<3;e++){let t=-Math.expm1(-i[e+3]*n),r=c[e]*i[e]*t/i[e+3];o[e]+=r*a[e]/(4*Math.PI),s[e]+=r,c[e]*=1-t}}if(h>0){let t=((f+d)*l+h*m)/f;E(e,0,t,a);for(let e=0;e<3;e++)o[e]+=c[e]*a[e]*Math.max(0,t)*v/Math.PI}}for(let e=0;e<3;e++)r[u+e]=o[e]/64/(1-s[e]/64);r[u+3]=1}}return r}function O(e,t,n,r){let[i,a]=d.bounce,o=b(.5+.5*n)*(i-1),s=Math.sqrt(b(t/p))*(a-1),c=Math.min(i-2,Math.floor(o)),l=Math.min(a-2,Math.floor(s)),u=o-c,f=s-l,m=4*(c+i*l);for(let t=0;t<3;t++)r[t]=(e[m+t]*(1-u)+e[m+4+t]*u)*(1-f)+(e[m+4*i+t]*(1-u)+e[m+4*i+4+t]*u)*f;return r}function*k(){let e=yield*T();return{beam:e,bounce:yield*D(e)}}function A(e,t){return 7.5*Math.min(16,(N(e,.75)/N(e,t))**.48)}var j=[0,0,0],M=[0,0,0];function N(e,t){let n=O(e.bounce,0,t,j),r=E(e.beam,0,t,M);return .2126*n[0]+.7152*n[1]+.0722*n[2]+.02*(.2126*r[0]+.7152*r[1]+.0722*r[2])+1e-6}var[P,F]=d.beam,[I,L]=d.bounce,R=e=>e.map(e=>e.toFixed(6)).join(`,`),z=`
uniform sampler2D airBeam,airBounce;
uniform float airGain;
vec2 airCell(vec2 p,vec2 size){
  return (clamp(p,vec2(0.),vec2(1.))*(size-1.)+.5)/size;
}
// Sunlight left at height z. The edge of the planet's shadow has the
// width of the solar disc.
vec3 airSunAt(float z,float mu){
  const float R=${u.radius}.;
  float rho=sqrt(max(0.,z*(2.*R+z)));
  float edge=-rho/(R+z);
  float b=(R+z)*max(mu,edge);
  float room=(${u.top}.-z)*(2.*R+${u.top}.+z);
  float way=sqrt(b*b+room)-b;
  float low=${u.top}.-z;
  float far=rho+${Math.sqrt(u.top*(2*u.radius+u.top)).toFixed(4)};
  vec2 p=vec2((way-low)/max(.001,far-low),rho/${Math.sqrt(u.top*(2*u.radius+u.top)).toFixed(4)});
  return smoothstep(-.0046,.0046,mu-edge)*textureLod(airBeam,airCell(p,vec2(${P}.,${F}.)),0.).rgb;
}
vec3 airSoftAt(float z,float mu){
  vec2 p=vec2(.5+.5*mu,sqrt(clamp(z/${u.top}.,0.,1.)));
  return .01*textureLod(airBounce,airCell(p,vec2(${I}.,${L}.)),0.).rgb;
}
float airRise(float z,float h,float t){
  float r=${u.radius}.+z;
  float k=t*(t+2.*r*h);
  return max(0.,z+k/(sqrt(max(0.,r*r+k))+r));
}
vec3 airLoss(float z){
  return vec3(${R(u.rayleigh)})*exp(-z*.125)+vec3(${u.extinction})*exp(-z*.8333333)
    +vec3(${R(u.ozone)})*max(0.,1.-abs(z-25.)*.0666667);
}
// Distance to the ground, or to the top of the atmosphere.
vec2 airEnd(float z,float h){
  float r=${u.radius}.+z;
  float b=r*h;
  float down=z*(${2*u.radius}.+z);
  float k=b*b-down;
  if(h<0.&&k>=0.)return vec2(down/(sqrt(k)-b),1.);
  return vec2(sqrt(b*b+(${u.top}.-z)*(${2*u.radius+u.top}.+z))-b,0.);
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
  const float g=.8;
  float ray=.0596831*(1.+mu*mu);
  float mie=ray*2.*(1.-g*g)/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
  float r=${u.radius}.+z;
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
    float sunUp=(r*s+t*mu)/(${u.radius}.+y);
    vec3 clean=vec3(${R(u.rayleigh)})*exp(-y*.125);
    float dust=${u.aerosol}*exp(-y*.8333333);
    vec3 loss=airLoss(y);
    vec3 kept=exp(-loss*dt);
    vec3 light=(clean*ray+vec3(dust*mie))*airSunAt(y,sunUp)+(clean+vec3(dust))*airSoftAt(y,sunUp);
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
`,B=Object.freeze({size:32,slices:24,far:120}),{size:V,slices:H,far:U}=B,W=`
precision highp float;
varying vec2 uvSky;
uniform mat4 airUnproject;
uniform vec3 solarDir,skyAxis,airForward;
uniform float heightASL,cloud;
${z}
void main(){
  float column=uvSky.x*${H}.;
  float layer=floor(column);
  vec2 p=(vec2(fract(column),uvSky.y)*${V}.-.5)/${V-1}.;
  vec4 q=airUnproject*vec4(p*2.-1.,.5,1.);
  vec3 ray=normalize(q.xyz/q.w);
  float z=max(.0005,heightASL*.001);
  float h=dot(skyAxis,ray);
  float part=(layer+1.)/${H}.;
  float slant=1./max(.01,dot(ray,airForward));
  float span=min(part*part*${U}.*slant,airEnd(z,h).x);
  vec3 glow=airGlow(z,h,dot(skyAxis,solarDir),dot(solarDir,ray),0.,span,14);
  glow=airUnderDeck(glow,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,z));
  gl_FragColor=vec4(glow,dot(airPass(z,h,span),vec3(.3333333)));
}`,G=`
uniform sampler2D airVolume;
vec4 awAir(vec2 screen,float depthMetres){
  float w=sqrt(clamp(depthMetres*${(.001/U).toExponential(8)},0.,1.))*${H}.;
  float upper=clamp(ceil(w),1.,${H}.);
  // Near the camera the light grows in proportion to the depth.
  float t=clamp((w*w-(upper-1.)*(upper-1.))/(2.*upper-1.),0.,1.);
  vec2 cell=(clamp(screen,0.,1.)*${V-1}.+.5)/${V}.;
  vec4 b=texture2D(airVolume,vec2((cell.x+upper-1.)/${H}.,cell.y));
  vec4 a=vec4(0.,0.,0.,1.);
  if(upper>1.5)a=texture2D(airVolume,vec2((cell.x+upper-2.)/${H}.,cell.y));
  return mix(a,b,t);
}
vec3 awAerial(vec3 surface,vec2 screen,float depthMetres){
  vec4 air=awAir(screen,depthMetres);
  return surface*air.a+air.rgb;
}
`;function K(t,[n,o],s){let l=new Uint16Array(t.length);for(let e=0;e<t.length;e++)l[e]=r.toHalfFloat(e%4==3?1:t[e]*s);let u=new a(l,n,o,c,i);return u.minFilter=u.magFilter=e,u.needsUpdate=!0,u}function q(r,{makePass:a,target:c,uniforms:l,vertex:u}){let f=K(r.beam,d.beam,1),p=K(r.bounce,d.bounce,100),m=c({type:i,depthBuffer:!1,stencilBuffer:!1,minFilter:e,magFilter:e});m.setSize(V*H,V);let h=new s,g=new s,_=new s,v=new t,y=new t,b={airBeam:{value:f},airBounce:{value:p},airGain:{value:1}},x=a({...l,...b,airUnproject:{value:h},airForward:{value:y}},W,u,`air`),S=new o,C=new n(-1,1,1,-1,0,1);S.add(x);let w=NaN,T=NaN,E=NaN;return{uniforms:b,host:{airVolume:{value:m.texture}},invalidate(){w=NaN},release(){m.dispose(),w=NaN},draw(e,t){_.copy(t.matrixWorldInverse).invert().setPosition(0,0,0),h.multiplyMatrices(_,t.projectionMatrixInverse),y.setFromMatrixColumn(_,2).normalize().negate();let n=l;w===n.heightASL.value&&T===n.cloud.value&&E===b.airGain.value&&g.equals(h)&&v.equals(n.solarDir.value)||(e.setRenderTarget(m),e.render(S,C),w=n.heightASL.value,T=n.cloud.value,E=b.airGain.value,g.copy(h),v.copy(n.solarDir.value))},dispose(){x.geometry.dispose(),x.material.dispose(),m.dispose(),f.dispose(),p.dispose()}}}export{A as a,u as c,q as i,G as n,d as o,B as r,k as s,z as t};