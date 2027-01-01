const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lens-gpu-Cq3FUNuw.js","./three.core-BkCwB-2w.js","./three.webgpu-JlT9n-Db.js","./three.tsl-DNG-aDn0.js","./assemble-CWdU0xQg.js","./preparation-C1DPk082.js"])))=>i.map(i=>d[i]);
import{Co as e,Dr as t,Fo as n,Fs as r,Gi as i,Hn as a,Ht as o,Is as s,Jr as c,Nn as l,Ps as u,Pt as d,Qt as f,So as p,Un as m,Yr as h,Zi as g,Zr as _,et as v,jr as y,lo as b,mn as x,oo as S,pi as C}from"./three.core-BkCwB-2w.js";import{n as w}from"./plant-D9YAatg5.js";import{t as T}from"./preload-helper-HclGiUj8.js";import{a as E,c as D,i as O,n as k,o as A,r as j,s as M,t as N}from"./grain-D3UnvWZR.js";var P=(e,t=1)=>Math.max(0,Math.min(t,e)),F=()=>({x:0,y:0,z:0}),I=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,L=4,ee=6,R=.58;function z(e,t,n,r=1){e.x=(t.x-n.x)*r,e.y=(t.y-n.y)*r,e.z=(t.z-n.z)*r}function te(e,t,n){e.x=t.y*n.z-t.z*n.y,e.y=t.z*n.x-t.x*n.z,e.z=t.x*n.y-t.y*n.x}function B(e,t,n,r){if(r.x=r.y=r.z=NaN,e.surface(t,n,r),!Number.isFinite(r.x)||!Number.isFinite(r.y)||!Number.isFinite(r.z))throw TypeError(`Expected finite leaf coordinates`)}function ne(e){if(typeof e?.surface!=`function`)throw TypeError(`A leaf needs surface(u, v, out)`);if(e.area!==void 0&&!(Number.isFinite(e.area)&&e.area>0))throw RangeError(`Expected a positive leaf area in square metres`);let t=[],n=[];for(let e=0;e<=ee;e++)for(let r=0;r<=L;r++){let i=t.length;if(t.push({u:r/L,v:e/ee,...F(),dx:0,dy:0,dz:0}),!r||!e)continue;let a=t[i-L-2],o=t[i-1],s=t[i-L-1],c=t[i];n.push({a,b:o,c:s,area:0},{a:c,b:s,c:o,area:0})}return{leaf:e,vertices:t,faces:n,area:0,projected:0,frame:-2,head:-1,credit:0,rain:0}}function re(){return{id:0,leaf:-1,u:0,v:0,...F(),nx:0,ny:1,nz:0,vx:0,vy:0,vz:0,radius:0,flying:!1,speed:0,pin:0,du:0,dv:0,slope:0,age:0,source:-1,mx:0,my:0,mz:0,outlet:0}}function ie({leaves:e,seed:t=1,capacity:n=256,groundAt:r=()=>0,onImpact:i,directRain:a=!0}={}){if(!Array.isArray(e))throw TypeError(`Expected an array of leaves`);if(typeof a!=`boolean`)throw TypeError(`Expected a boolean directRain`);if(!Number.isInteger(t))throw TypeError(`Expected an integer runoff seed`);if(!Number.isInteger(n)||n<1)throw RangeError(`Expected a positive integer capacity`);if(typeof r!=`function`||i!=null&&typeof i!=`function`)throw TypeError(`Expected groundAt and onImpact functions`);let o=e.map(ne),s=Array.from({length:n},re),c=new Int32Array(n),l={count:0,attached:0,flying:0,time:0,spawned:0,merged:0,dripped:0,caught:0,landed:0,evaporated:0,escaped:0,overflow:0},u=F(),d=F(),f=F(),p=F(),m=F(),h={},g={leaf:-1,u:0,v:0,mx:0,my:0,mz:0},_,v,y,b,x,S,C;function w(){return _=Math.imul(1664525,_)+1013904223>>>0,_/4294967296}function T(){for(let e in l)l[e]=0;_=t>>>0,v=0,h.frame=-1;for(let e of o)e.frame=-2,e.head=-1,e.credit=w()}function E(e,t,n,r){return B(e,t,n,d),z(m,d,u),r*Math.sqrt(I(m,m))+m.y}function D(e,t,n){let r=.004,i=Math.max(r,Math.min(.996,n)),a=P(t-r),o=P(t+r),s=P(n-r),c=P(n+r);return B(e,o,i,u),B(e,a,i,d),z(f,u,d,1/(o-a)),B(e,t,c,u),B(e,t,s,d),z(p,u,d,1/(c-s)),te(m,f,p),I(m,m)}function O(e){let{leaf:t}=o[e.leaf],{u:n,v:r}=e,i=D(t,n,r);if(i>1e-22){let a=(m.y<0?-1:1)/Math.sqrt(i);e.nx=m.x*a,e.ny=m.y*a,e.nz=m.z*a,e.slope=Math.sqrt(e.nx*e.nx+e.nz*e.nz);let o=e.slope>1e-8?1/(i*e.slope):0,s=I(f,p);e.du=(s*p.y-I(p,p)*f.y)*o,e.dv=(s*f.y-I(f,f)*p.y)*o;let c=P((e.radius-.0026)*210);if(c>e.slope){let i=Math.sqrt(I(f,f)),a=Math.sqrt(I(p,p));if(!e.outlet){B(t,n,r,u);let i=E(t,0,r,c),a=E(t,1,r,c),o=E(t,n,0,c),s=E(t,n,1,c);e.outlet=Math.min(i,a)<Math.min(o,s)?i<a?-1:1:o<s?-2:2}e.slope=c,e.du=Math.abs(e.outlet)===1?e.outlet/i:0,e.dv=Math.abs(e.outlet)===2?e.outlet/(2*a):0}}else e.ny=1,e.nx=e.nz=e.du=e.dv=e.slope=0;B(t,n,r,u),e.x=u.x+R*e.radius*e.nx,e.y=u.y+R*e.radius*e.ny,e.z=u.z+R*e.radius*e.nz}function k(e,t,r,i=.001){if(!Number.isInteger(e)||!o[e]||!(i>0)||!Number.isFinite(i)||!Number.isFinite(t)||!Number.isFinite(r)||t<0||t>1||r<0||r>1)throw RangeError(`Invalid leaf, UV or radius`);if(l.count===n)return l.overflow++,null;let a=s[l.count];return a.leaf=e,a.u=t,a.v=r,a.radius=i,a.outlet=0,O(a),a.vx=a.vy=a.vz=a.speed=a.age=0,a.source=-1,a.flying=!1,a.pin=.78+.44*w(),a.id=++l.spawned,a.mx=a.my=a.mz=0,l.count++,l.attached++,a}function A(e){if(e.frame===v)return;let t=e.frame===v-1;e.frame=v,e.x0=e.y0=e.z0=1/0,e.x1=e.y1=e.z1=-1/0;for(let n of e.vertices){let{x:r,y:i,z:a}=n;B(e.leaf,n.u,n.v,n),n.dx=t?n.x-r:0,n.dy=t?n.y-i:0,n.dz=t?n.z-a:0,e.x0=Math.min(e.x0,n.x,n.x-n.dx),e.y0=Math.min(e.y0,n.y,n.y-n.dy),e.z0=Math.min(e.z0,n.z,n.z-n.dz),e.x1=Math.max(e.x1,n.x,n.x-n.dx),e.y1=Math.max(e.y1,n.y,n.y-n.dy),e.z1=Math.max(e.z1,n.z,n.z-n.dz)}let n=0,r=0;for(let t of e.faces){z(f,t.b,t.a),z(p,t.c,t.a),te(m,f,p);let e=Math.sqrt(I(m,m));n+=.5*e;let i=Math.abs(m.y),a=(m.x*x+m.z*S)/6;t.area=r+=.5*P(i-(m.y<0?-a:a),1.6*e)}e.area=n,e.projected=r}function j(e,t,n){if(!e.rain||!e.projected)return;let r=480*(e.leaf.area??e.area)*e.rain*e.projected/e.area;for(e.credit+=Math.min(4,r*n);e.credit>=1;){--e.credit;let n=w()*e.projected,r=0;for(;r<e.faces.length-1&&e.faces[r].area<=n;)r++;let{a:i,b:a,c:o}=e.faces[r],s=Math.sqrt(w()),c=s*w();k(t,P(i.u*(1-s)+a.u*(s-c)+o.u*c),P(i.v*(1-s)+a.v*(s-c)+o.v*c),46e-5+.00116*w()**2)}}function M(e,t,n){if(n){let t=e.x,r=e.y,i=e.z;O(e),e.mx=(e.x-t)/n,e.my=(e.y-r)/n,e.mz=(e.z-i)/n}let r=o[e.leaf].rain,i=P(e.ny-(x*e.nx+S*e.nz)/6,1.6),a=e.radius+19e-5*r*i*t,s=a*a-C*t;if(s<=0)return l.evaporated++,!1;let c=e.radius;e.radius=Math.sqrt(s);let u=e.pin*(82e-5/e.radius)**2*(1-.38*b),d=e.slope-u*(e.speed>1e-4?.57:1);e.speed=P((e.speed+t*5.4*d)/(1+t*19),.35);let f=e.x,p=e.y,m=e.z;if(e.speed)e.u=P(e.u+e.du*e.speed*t),e.v=P(e.v+e.dv*e.speed*t),O(e);else{let t=R*(e.radius-c);e.x+=t*e.nx,e.y+=t*e.ny,e.z+=t*e.nz}if(e.vx=e.mx+(e.x-f)/t,e.vy=e.my+(e.y-p)/t,e.vz=e.mz+(e.z-m)/t,e.u>0&&e.u<1&&e.v>0&&e.v<1)return e.age=0,!0;let h=(e.radius/.0011)**2/(e.pin*(1-.24*b));return e.age=Math.max(0,e.age+t*(h-1)),e.age>=.064&&(e.source=e.leaf,e.leaf=-1,e.flying=!0,e.age=0,e.vy-=.025,l.flying++,l.dripped++),!0}function N(e,t){let n=e.radius**3,r=t.radius**3,i=r/(n+r);e.u+=(t.u-e.u)*i,e.v+=(t.v-e.v)*i,e.speed+=(t.speed-e.speed)*i,e.vx+=(t.vx-e.vx)*i,e.vy+=(t.vy-e.vy)*i,e.vz+=(t.vz-e.vz)*i,e.radius=Math.cbrt(n+r),O(e),l.merged++}function ie(e,t){let n=r(e,t);if(n!==null&&!Number.isFinite(n))throw TypeError(`Invalid ground height`);return n}function ae(e,t,n,r,i,a,s){let c=o[g.leaf].leaf;for(let o=0;o<2;o++){let{u:o,v:l}=g,d=D(c,o,l),h=m.x*r+m.y*i+m.z*a;if(d<1e-22||Math.abs(h)<1e-12)return;B(c,o,l,u);let _=(m.y<0?-1:1)*R*s*Math.sqrt(d),v=((u.x-e)*m.x+(u.y-t)*m.y+(u.z-n)*m.z+_)/h;if(v<0||v>1)return;u.x=e+v*r-u.x,u.y=t+v*i-u.y,u.z=n+v*a-u.z;let y=I(f,p),b=I(u,f),x=I(u,p),S=(b*I(p,p)-x*y)/d,C=(x*I(f,f)-b*y)/d;if(Math.abs(S)>1/L||Math.abs(C)>1/ee||(g.u=P(o+S),g.v=P(l+C),S*S+C*C<1e-12))return}}function oe(e,t,n,r,i,a,s,c,l,_,y){if(h.frame!==v){h.x0=h.y0=h.z0=1/0,h.x1=h.y1=h.z1=-1/0;for(let e of o)A(e),h.x0=Math.min(h.x0,e.x0),h.y0=Math.min(h.y0,e.y0),h.z0=Math.min(h.z0,e.z0),h.x1=Math.max(h.x1,e.x1),h.y1=Math.max(h.y1,e.y1),h.z1=Math.max(h.z1,e.z1);h.frame=v}let b=Math.min(e,r)-s,x=Math.max(e,r)+s,S=Math.min(t,i)-s,C=Math.max(t,i)+s,w=Math.min(n,a)-s,T=Math.max(n,a)+s;if(C<h.y0||S>h.y1||x<h.x0||b>h.x1||T<h.z0||w>h.z1)return null;let E=r-e,D=i-t,O=a-n;g.leaf=-1;for(let r=0;r<o.length;r++){if(r===c)continue;let i=o[r];if(!(C<i.y0||S>i.y1||x<i.x0||b>i.x1||T<i.z0||w>i.z1))for(let a of i.faces){let{a:i,b:o,c}=a;z(f,o,i),z(p,c,i),te(m,f,p);let h=I(m,m);if(h<1e-22)continue;let v=(i.dx+o.dx+c.dx)/3,b=(i.dy+o.dy+c.dy)/3,x=(i.dz+o.dz+c.dz)/3;u.x=e-i.x+v*(1-l),u.y=t-i.y+b*(1-l),u.z=n-i.z+x*(1-l),d.x=E-v*(_-l),d.y=D-b*(_-l),d.z=O-x*(_-l);let S=(m.y<0?-1:1)/Math.sqrt(h),C=I(u,m)*S-R*s,w=-I(d,m)*S;if(C<0||w<=0||C>w)continue;let T=C/w;if(T>=y)continue;u.x+=T*d.x,u.y+=T*d.y,u.z+=T*d.z;let k=I(f,p),A=I(u,f),j=I(u,p),M=(A*I(p,p)-j*k)/h,N=(j*I(f,f)-A*k)/h;M<-1e-9||N<-1e-9||M+N>1+1e-9||(y=T,g.leaf=r,g.mx=v,g.my=b,g.mz=x,g.u=P(i.u+M*(o.u-i.u)+N*(c.u-i.u)),g.v=P(i.v+M*(o.v-i.v)+N*(c.v-i.v)))}}if(g.leaf<0)return null;let{mx:k,my:j,mz:M}=g,N=_-l;return ae(e+k*(1-l),t+j*(1-l),n+M*(1-l),E-k*N,D-j*N,O-M*N,s),g}function se(e,t,n,r,i,a,o=.001,s=1){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a)||!Number.isFinite(o)||o<=0||!Number.isFinite(s)||s<0||s>1)throw RangeError(`Invalid rain segment`);let c=oe(e,t,n,r,i,a,0,-1,0,s,2);return c?(k(c.leaf,c.u,c.v,o),!0):!1}function ce(e,t,n,r){e.age+=t;let a=t*P(.0011/e.radius,2);e.vx+=(x-e.vx)*a,e.vy-=9.81*t+e.vy*a,e.vz+=(S-e.vz)*a;let o=e.vx*t,s=e.vy*t,c=e.vz*t,u=e.x+o,d=e.y+s,f=e.z+c,p=e.radius,m=ie(u,f),h=2;if(m!==null&&d-p<=m){let t=ie(e.x,e.z),n=Math.max(0,e.y-p-(t??m));h=n?n/(n+(m+p-d)):0}let g=oe(e.x,e.y,e.z,u,d,f,p,e.source,n,r,h);if(g||h<=1){if(l.flying--,!g)return e.x+=h*o,e.z+=h*c,e.y=(ie(e.x,e.z)??m)+p,l.landed++,i?.(e,-1),!1;e.leaf=g.leaf,e.u=g.u,e.v=g.v,e.flying=!1,e.speed=e.age=0,e.outlet=0,e.mx=e.my=e.mz=0,O(e),l.caught++,i?.(e,g.leaf)}else if(e.x=u,e.y=d,e.z=f,e.age>4)return l.flying--,l.escaped++,!1;return!0}function le(e,t){if(!Number.isFinite(t)||t<0)throw RangeError(`Expected nonnegative seconds`);if(!t)return l;if(y=e.rain??0,b=e.leafWater??e.wetness??0,x=e.windX??0,S=e.windZ??0,!Number.isFinite(y)||!Number.isFinite(b)||!Number.isFinite(x)||!Number.isFinite(S))throw TypeError(`Expected finite runoff controls`);y=P(y),b=P(b),C=24e-9*(1-b)*(1-y)*(1+.08*Math.hypot(x,S)),v++;for(let e of o){let t=e.leaf.visibility??1;if(!Number.isFinite(t))throw TypeError(`Expected finite leaf visibility`);e.rain=y*P(t),(e.rain||!a&&y)&&A(e)}let n=Math.min(t,.1),r=Math.ceil(60*n),i=n/r;for(let e=0;e<r;e++){for(let e=0;e<o.length;e++)o[e].head=-1,a&&j(o[e],e,i);for(let t=0;t<l.count;){let a=s[t],u=a.flying?ce(a,i,e/r,(e+1)/r):M(a,i,e?0:n);if(u&&!a.flying){let e=o[a.leaf];for(let t=e.head;t>=0;t=c[t]){let e=s[t];if(!((a.x-e.x)**2+(a.y-e.y)**2+(a.z-e.z)**2>(a.radius+e.radius)**2)){N(e,a),u=!1;break}}u&&(c[t]=e.head,e.head=t)}u?t++:(s[t]=s[--l.count],s[l.count]=a)}l.time+=i}if(l.flying)for(let e of o)A(e);return l.attached=l.count-l.flying,l}return T(),{drops:s,stats:l,get count(){return l.count},reset:T,addDrop:k,intercept:se,update:le}}var ae=`
// Phase and transmittance are separate from visibility. Pass a ratio of
// visible optical depth to total optical depth, measured along this ray.
float awMistPhase(float mu){
  float g=.58;
  float d=1.+g*g-2.*g*clamp(mu,-1.,1.);
  float hg=(1.-g*g)/(d*sqrt(d));
  return .093*hg+.047+.21*pow(max(0.,mu),24.);
}
// density is measured at the eye. The analytic integral is continuous
// for a horizontal ray. Use zero falloff for a homogeneous medium.
float awMistDepth(float distanceMetres,float heightChange,float density,float falloff){
  float x=clamp(heightChange*falloff,-6.,12.);
  float mean=abs(x)<.002?1.-.5*x:(1.-exp(-x))/x;
  return max(0.,density)*max(0.,distanceMetres)*mean;
}
vec3 awAirColour(vec3 surface,vec3 ambient,vec3 beam,float mu,float depth,float visibility){
  float transmit=exp(-max(0.,depth));
  vec3 inscatter=ambient+beam*(clamp(visibility,0.,1.)*awMistPhase(mu));
  return mix(inscatter,surface,transmit);
}
`,oe=`
// All directions are in the same frame. The colour and the two incident
// radiances are linear. No framebuffer access or texture binding is needed.
float awFresnel(float cosine){
  float s=1.-clamp(cosine,0.,1.);
  return .0204+.9796*s*s*s*s*s;
}
vec3 awBeadLight(vec3 base,vec3 n,vec3 view,vec3 up,vec3 light,vec3 sun,vec3 sky){
  float facing=clamp(dot(n,view),0.,1.);
  vec3 r=reflect(-view,n);
  float zenith=dot(r,up);
  float fromSun=clamp(dot(r,light),0.,1.);
  // A water/air reflection above the horizon. Keep the low, inverted
  // image of the sky inside the bead as a distinct transmitted lobe.
  float fresnel=awFresnel(facing);
  float bright=smoothstep(.04,.69,zenith);
  float highlight=pow(fromSun,148.);
  float arch=pow(max(0.,dot(r,up)),7.);
  float focus=pow(max(0.,-zenith),7.)*(1.-fresnel);
  vec3 interior=base*(.26+.73*facing+1.94*focus)+sky*(.119*focus);
  vec3 mirror=sky*(.058+bright*1.04+arch*3.1);
  return mix(interior,mirror,fresnel)+sky*(.38*arch)+sun*(1.71*highlight+.054*bright*fromSun);
}
vec3 awCell(vec2 p){
  vec3 a=fract(vec3(p.x,p.y,p.x)*vec3(.1031,.103,.0973));
  a+=vec3(dot(a,a.yxz+vec3(33.33)));
  return fract((a.xxy+a.yzz)*a.zyx);
}
// Seeded capillary beads. Keep the whole cap inside its cell including
// the filtering margin. This makes the lookup constant work at any angle.
vec3 awCap(vec2 coord,float width,float water){
  vec3 seed=awCell(floor(coord));
  vec2 p=fract(coord)-vec2(.5)-(seed.xy-vec2(.5))*(.76-.38*seed.z);
  float size=(.051+.194*seed.z*seed.z*seed.z)*(.43+.57*sqrt(water));
  p.x+=.097*p.y*(seed.y-.5);
  p.y*=.87+.28*seed.x;
  vec2 disc=p/size;
  float d=length(disc);
  float a=clamp(.54*width/size,.009,.87);
  float coverage=fract(5.41*seed.z+seed.x*1.711);
  float mask=(1.-smoothstep(1.-a,1.+a,d))*smoothstep(.0,.146,water-1.42*coverage);
  mask*=1.-smoothstep(.86,2.1,width/size);
  return vec3(disc,mask);
}
// The metric chart is undeformed and must travel with the surface. Position
// and normal are evaluated *after* deformation, so the lens tilts in wind.
// Evaluate from uniform control flow, before alpha discard where possible.
vec3 awRainSkin(vec3 rgb,vec3 p,vec2 chart,vec3 n,vec3 view,vec3 up,
    vec3 light,vec3 sun,vec3 sky,float wetness){
  vec2 su=dFdx(chart);
  vec2 sv=dFdy(chart);
  vec3 pu=dFdx(p);
  vec3 pv=dFdy(p);
  float water=clamp(wetness,0.,1.);
  if(water<=.0001)return rgb;
  vec3 face=n*(dot(view,n)<0.?-1.:1.);
  float cosV=clamp(dot(view,face),0.,1.);
  float reflectance=awFresnel(cosV);
  vec3 r=reflect(-view,face);
  float visibleSky=smoothstep(-.21,.85,dot(r,up));
  float glint=pow(clamp(dot(r,light),0.,1.),55.);
  vec3 film=rgb*vec3(.72,.79,.78)+sky*(.023+.57*reflectance)*visibleSky+sun*(.16*glint);
  vec3 coat=mix(rgb,film,water);
  // A millimetre subtends less than a pixel outside of close focus.
  float width=sqrt(max(dot(su,su),dot(sv,sv)));
  if(width>=.0034)return coat;
  float det=su.x*sv.y-su.y*sv.x;
  if(abs(det)<1.e-16)return coat;
  vec3 cap=awCap(chart*119.,width*119.,water);
  if(width<.00127){
    vec3 fine=awCap(chart*338.+vec2(.73,.27),width*338.,water*.7);
    if(fine.z>cap.z)cap=fine;
  }
  if(cap.z<=.0001)return coat;
  vec3 ax=(pu*sv.y-pv*su.y)*sign(det);
  vec3 ay=(pv*su.x-pu*sv.x)*sign(det);
  ax-=face*dot(ax,face);
  float len=dot(ax,ax);
  if(len<=1.e-24)return coat;
  vec3 t=ax*inversesqrt(len);
  vec3 b=cross(face,t);
  b*=sign(dot(ay,b));
  vec2 h=cap.xy*.959;
  vec3 outward=t*h.x+b*h.y;
  vec3 curved=normalize(face*sqrt(max(.01,1.-dot(h,h)))+outward);
  vec3 bead=awBeadLight(coat,curved,view,up,light,sun,sky);
  return mix(coat,bead,cap.z*smoothstep(.03,.24,cosV));
}
`;function se(e,t,{focus:n,aperture:r,maxRadius:i},a,o=new s){let{near:c,far:l}=e;if(!e.isPerspectiveCamera||e.isArrayCamera||!(c>0&&l>c))throw TypeError(`The macro lens requires a single perspective camera`);if(![n,r,i,t].every(Number.isFinite)||n<=0||r<0||i<0||t<0)throw RangeError(`Expected positive focus and non-negative aperture, radius and height`);let u=.5*t*Math.abs(e.projectionMatrix.elements[5]);return o.set(n/(a?l:c),n/(a?c:l),.5*r*u/n,i)}var ce=`
  uniform sampler2D frameLight, frameDepth;
  uniform vec4 optics, pixel;
  uniform vec2 origin;
  varying vec2 uvSky;

  // Interpolate inverse depth. This avoids subtracting two distances
  // near a 40 km far plane and stays well-conditioned at the focal plane.
  vec4 sampleFrame(vec2 p) {
    vec2 q = vec2(p.x, origin.x + origin.y * p.y);
    float z = texture2D(frameDepth, q).x;
    float radius = optics.z * (1. - mix(optics.x, optics.y, z));
    return vec4(texture2D(frameLight, q).rgb, clamp(radius, -optics.w, optics.w));
  }
`,le=ce+`
  uniform vec2 pupil;
  vec4 layerAt(vec2 p) {
    vec4 point = sampleFrame(p);
    float r = max(0., point.a * pupil.x);
    // Keep squared inverse radius independent of visibility. Fading a
    // sample here would make a *smaller* blur decode as a larger disc.
    float weight = step(.4, r) / max(.16, r * r);
    return vec4(point.rgb, 1.) * weight;
  }

  void main() {
    // Separate sides of the focal plane before any bilinear sampling.
    // Thin, sharp cutouts must contribute neither bright nor dark fringes.
    vec2 p = (floor(uvSky / pixel.zw) * 2. + 1.) * pixel.xy;
    vec2 h = .5 * pixel.xy;
    vec4 a = layerAt(p - h);
    vec4 b = layerAt(p + vec2(h.x, -h.y));
    vec4 c = layerAt(p + vec2(-h.x, h.y));
    vec4 d = layerAt(p + h);
    gl_FragColor = .25 * (a + b + c + d);
  }
`,ue=`
  uniform sampler2D layer;
  uniform vec4 pixel;
  uniform vec2 tile;
  varying vec2 uvSky;

  void main() {
    vec2 grid = floor(uvSky / tile) * 20.;
    float occupied = 0.;
    for (int y = 0; y < 10; y++) {
      for (int x = 0; x < 10; x++) {
        vec2 p = grid + vec2(float(x), float(y)) * 2. + vec2(1.);
        occupied = max(occupied, texture2D(layer, p * pixel.zw).a);
      }
    }
    gl_FragColor = vec4(step(.0000001, occupied));
  }
`,de=`
  uniform sampler2D layer, mask;
  uniform vec4 pixel;
  uniform vec2 pupil, tile;
  varying vec2 uvSky;

  bool emptyTile(vec2 grid) {
    // Include the feather and bilinear support in the 40 px bound.
    if (pupil.x > 0. || pupil.y > 36.) return false;
    vec2 p = floor(grid / 20.) * tile;
    float signal = texture2D(mask, p).x + texture2D(mask, p + tile).x;
    signal += texture2D(mask, p + vec2(tile.x, 0.)).x;
    signal += texture2D(mask, p + vec2(0., tile.y)).x;
    return signal < .125;
  }

  void main() {
    // Integrate contiguous squares of source radiance. At larger openings
    // one bilinear fetch integrates four half-resolution cells exactly.
    // Anchoring the cells to the source keeps isolated lights round.
    vec2 grid = floor(uvSky / pixel.zw);
    if (emptyTile(grid)) {
      gl_FragColor = vec4(0.);
      return;
    }
    float stepPx = 2. + step(12., pupil.y) * 2.;
    vec2 shift = (stepPx - 2.) * (.5 - fract(grid * .5) * 2.);
    float feather = .61 * stepPx;
    float extent = pupil.y + feather;
    int reach = int(ceil(extent / stepPx));
    vec4 light = vec4(0.);
    for (int y = -reach; y <= reach; y++) {
      for (int x = -reach; x <= reach; x++) {
        vec2 delta = vec2(float(x), float(y)) * stepPx + shift;
        float distancePx = length(delta);
        if (distancePx <= extent) {
          vec4 tap = textureLod(layer, uvSky + delta * (.5 * pixel.zw), 0.);
          float radius = min(pupil.y, 1. / sqrt(max(tap.a, .000001)));
          float blend = smoothstep(.55, 2.25, radius);
          float cell = max(1., tap.a * .25 * stepPx * stepPx);
          light += tap * (blend / cell) * smoothstep(-feather, feather, radius - distancePx);
        }
      }
    }
    light *= stepPx * stepPx / 3.14159265;
    gl_FragColor = light / max(light.a, 1.);
  }
`,fe=e=>ce+`
  uniform sampler2D foreground, background;
  ${e?`uniform sampler2D particleLight; uniform vec2 overlay;`:``}

  vec4 behind(vec2 p, float depth) {
    vec4 point = sampleFrame(p);
    return vec4(point.rgb, 1.) * step(depth, point.a);
  }

  void main() {
    vec4 sharp = sampleFrame(uvSky);
    vec2 p = uvSky * pixel.zw / (2. * pixel.xy);
    vec2 h = pixel.zw * .44;
    vec4 a = texture2D(background, p - h);
    vec4 b = texture2D(background, p + vec2(h.x, -h.y));
    vec4 c = texture2D(background, p + vec2(-h.x, h.y));
    vec4 d = texture2D(background, p + h);
    vec4 back = .25 * (a + b + c + d);
    vec4 front = texture2D(foreground, p);
    // Recover the obscured background under small, strongly defocused
    // objects even when the background is itself on the focal plane.
    if (sharp.a < -2. && back.a < .19 && front.a < .99) {
      vec2 reach = pixel.xy * max(2., -sharp.a * .8);
      float cutoff = .4 * sharp.a;
      vec4 fill = behind(uvSky - reach, cutoff);
      fill += behind(uvSky + vec2(reach.x, -reach.y), cutoff);
      fill += behind(uvSky + vec2(-reach.x, reach.y), cutoff);
      fill += behind(uvSky + reach, cutoff);
      back += fill * (.19 - back.a);
    }
    float blur = max(smoothstep(.45, 2.15, sharp.a), smoothstep(2., 3., -sharp.a)) *
      smoothstep(.001, .19, back.a);
    vec3 surface = mix(sharp.rgb, back.rgb / max(back.a, .0001), blur);
    float cover = min(1., front.a * 1.025);
    vec3 light = mix(surface, front.rgb / max(front.a, .0001), cover);
    ${e?`
    if (overlay.x > 0.) {
      vec2 uv = vec2(uvSky.x, origin.x + origin.y * uvSky.y);
      vec4 drops = texture2D(particleLight, uv);
      light = light * (1. - drops.a) + drops.rgb;
    }`:``}
    gl_FragColor = vec4(light, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function pe(t,n){return new e({uniforms:t,vertexShader:`varying vec2 uvSky; void main(){uvSky=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:n})}async function me(e,n){e.isWebGPURenderer&&await e.init();let r=!!e.backend?.isWebGPUBackend;if(!r&&!e.isWebGLRenderer)throw TypeError(`Expected native WebGPU or WebGL2`);if(!r&&e.extensions&&!e.extensions.has(`EXT_color_buffer_float`))throw Error(`The macro lens requires renderable half-float textures`);let a=r?(await T(async()=>{let{gpuMaterial:e}=await import(`./lens-gpu-Cq3FUNuw.js`);return{gpuMaterial:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).gpuMaterial:pe,c=new o(1,1,x);c.minFilter=c.magFilter=C;let d={type:l,minFilter:t,magFilter:t},f=new b(1,1,{...d,depthTexture:c}),m=()=>new b(1,1,{...d,depthBuffer:!1}),h=m(),y=m(),S=m(),w=new b(1,1,{depthBuffer:!1}),E=new u,D=new u,O=new s,k=new s,A=new u,j=Object.fromEntries(Object.entries({frameLight:f.texture,frameDepth:c,layer:h.texture,foreground:y.texture,background:S.texture,mask:w.texture,tile:E,origin:r?new u(1,-1):new u(0,1),optics:O,pixel:k,pupil:A}).map(([e,t])=>[e,{value:t}])),M=new g(2,2),N=new i(-1,1,1,-1,0,1),P=[];function F(e,t,n=j){let r=new p,i=a(n,t,e);i.name=`Macro lens `+e,i.depthTest=i.depthWrite=!1,i.toneMapped=e===`output`,i.side=2,i.blending=0;let o=new _(M,i);return o.frustumCulled=!1,r.add(o),P.push(i),r}let I=n?.({renderer:e,uniforms:j,gpu:r,pass:(e,t,n)=>({scene:F(e,t,n),camera:N})}),L=I?{...j,frameLight:{value:I.lit.texture}}:j,ee=F(`split`,le,L),R=F(`footprint`,ue),z=F(`gather`,de),te=new u,B=new v,ne=F(`output`,fe(!!I),I?{...L,particleLight:{value:f.texture},overlay:{value:te}}:L),re=!1;function ie(t,n,r){if(re)throw Error(`The macro lens was disposed`);let i=e.getRenderTarget(),a=e.getActiveCubeFace(),o=e.getActiveMipmapLevel();i?D.set(Math.max(1,i.width>>o),Math.max(1,i.height>>o)):e.getDrawingBufferSize(D);let s=D.x,c=D.y;se(n,c,r,e.reversedDepthBuffer||e.capabilities?.reversedDepthBuffer,O);let l=Math.min(O.w,O.z*Math.max(0,r.focus/n.near-1)),u=Math.min(O.w,O.z*Math.max(0,1-r.focus/n.far)),d=I&&r.particles;if(!s||!c||Math.max(l,u)<=.45){d&&t.add(d);try{return e.render(t,n)}finally{d&&d.removeFromParent()}}let p=Math.ceil(s/2),m=Math.ceil(c/2);f.setSize(s,c);for(let e of[h,y,S])e.setSize(p,m);w.setSize(Math.ceil(p/20),Math.ceil(m/20)),E.set(1/w.width,1/w.height),k.set(1/s,1/c,1/p,1/m);let g=e.autoClear,_=e.xr.enabled,v=e.getMRT?.();try{if(e.xr.enabled=!1,v&&e.setMRT(null),e.autoClear=!0,e.setRenderTarget(f),e.render(t,n),I?.render(n,s,c,r),te.x=+!!d,d){let t=e.getClearAlpha();e.getClearColor(B);try{e.setRenderTarget(f),e.autoClear=!1,e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(d,n)}finally{e.setClearColor(B,t),e.autoClear=!0}}for(let t of[-1,1])A.set(t,t<0?l:u),e.setRenderTarget(h),e.render(ee,N),t<0&&(e.setRenderTarget(w),e.render(R,N)),e.setRenderTarget(t<0?y:S),e.render(z,N);e.setRenderTarget(i,a,o),e.autoClear=g,e.render(ne,N)}finally{e.autoClear=g,e.xr.enabled=_,v&&e.setMRT(v),e.getRenderTarget()!==i&&e.setRenderTarget(i,a,o)}}function ae(){if(!re){re=!0;for(let e of P)e.dispose();M.dispose(),I?.dispose();for(let e of[f,h,y,S,w])e.dispose()}}return{render:ie,dispose:ae,air:I,surface:{scene:ne,image:L.frameLight.value}}}var he=12,ge=-2;function _e(e){let n=e===`high`?512:256,r=n/he,i=new Uint8Array(n*n).fill(255),a=new d(i,n,n,S);a.name=`Litter · ground visibility`,a.magFilter=t,a.minFilter=y,a.generateMipmaps=!0,a.needsUpdate=!0;function o(e,t,a,o,s,c){let l=n/2+e*r-.5,u=n/2+(t-ge)*r-.5,d=Math.sin(s),f=Math.cos(s),p=a*r+.32,m=o*r+.32,h=Math.max(p,m);for(let e=Math.max(0,Math.ceil(u-h));e<=Math.min(u+h,n-1);e++)for(let t=Math.max(0,Math.ceil(l-h));t<=Math.min(l+h,n-1);t++){let r=t-l,a=e-u,o=((f*r+d*a)/p)**2+((d*r-f*a)/m)**2;o<1&&(i[e*n+t]*=1-c*(1-o)**2)}}return{texture:a,shade:o}}var ve=`
uniform sampler2D groundVisibility;
float groundLight(vec3 site,float footprint){
  vec2 p=(site.xz-vec2(0.,${ge}.))/${he}.;
  float inside=1.-smoothstep(.405,.498,max(abs(p.x),abs(p.y)));
  float lod=max(0.,log2(max(.01,footprint*42.67)));
  return mix(1.,textureLod(groundVisibility,p+vec2(.5),lod).r,inside);
}
`,ye=36,V=128,be=V/ye;function xe(e){let n=new Float32Array(65536);for(let t of e){let e=t.attributes.position.array,r=t.attributes.dye.array,i=t.index.array;for(let t=0;t<i.length;t+=3){if(r[i[t]*4+3]!==1)continue;let a=i[t]*3,o=i[t+1]*3,s=i[t+2]*3,c=(e[a+1]+e[o+1]+e[s+1])/3;if(c<.54)continue;let l=Math.floor(V*.5+be*(e[a]+e[o]+e[s])/3),u=Math.floor(V*.5+be*(e[a+2]+e[o+2]+e[s+2])/3);if(l<0||l>=V||u<0||u>=V)continue;let d=Math.abs((e[o]-e[a])*(e[s+2]-e[a+2])-(e[s]-e[a])*(e[o+2]-e[a+2])),f=c<2.4?0:c<6?1:c<12?2:3;n[4*(u*V+l)+f]+=d*.5*be*be}}let r=new Uint8Array(n.length);for(let e=0;e<r.length;e+=4){let t=0;for(let i=3;i>=0;i--)t+=n[e+i],r[e+i]=Math.round(255*Math.exp(-.86*t))}let i=new d(r,V,V);return i.name=`Canopy · diffuse transmission`,i.magFilter=t,i.minFilter=y,i.generateMipmaps=!0,i.needsUpdate=!0,i}var Se=`
uniform sampler2D canopy;
float skylight(vec3 p){
  vec2 uv=p.xz/${ye}.+vec2(.5);
  vec4 t=textureLod(canopy,uv,1.35);
  float lower=mix(t.r,t.g,smoothstep(.54,2.4,p.y));
  float upper=mix(t.b,t.a,smoothstep(6.,12.,p.y));
  float value=mix(lower,upper,smoothstep(2.4,6.,p.y));
  return mix(value,1.,smoothstep(12.,18.,p.y));
}
`,Ce=`
uniform vec3 sunOrigin,sunAcross,sunRise,sunDepth;
vec3 projectGrove(vec3 p){
  vec3 q=p-sunOrigin;
  return vec3(dot(q,sunAcross),dot(q,sunRise),dot(q,sunDepth))+vec3(.5);
}
`,we=Ce+`
void main(){
  float z=clamp(projectGrove(site).z,.0,1.)*255.;
  gl_FragColor=vec4(floor(z)/255.,fract(z),1.,1.);
}
`,Te=Ce+Se+`
uniform vec3 eyePoint;
uniform sampler2D groveMap;
uniform vec3 keyDir,beam,dome,skyMist,shaft;
uniform vec4 climate,breeze,season;
uniform float texel;

float groveTap(vec2 t,float z){
  vec2 value=textureLod(groveMap,t,0.).rg;
  return step(z,dot(value,vec2(1.,.00392156863)));
}
float available(vec3 s){
  return 1.-smoothstep(.428,.495,max(abs(s.x-.5),abs(s.y-.5)));
}
float surfaceSun(vec3 p,vec3 n){
  vec3 s=projectGrove(p);
  float cosine=abs(dot(keyDir,n));
  float slope=sqrt(max(0.,1.-cosine*cosine))/max(.19,cosine);
  float z=s.z-.000071-texel*(.27+.79*slope);
  // Filter the visibility tests, never interpolated packed depths.
  // Sub-texel motion matters most on the few centimetres of a macro leaf.
  vec2 grid=s.xy/texel-vec2(.5);
  vec2 at=(floor(grid)+vec2(.5))*texel;
  vec2 w=fract(grid);
  float a=mix(groveTap(at,z),groveTap(at+vec2(texel,0.),z),w.x);
  float b=mix(groveTap(at+vec2(0.,texel),z),groveTap(at+vec2(texel),z),w.x);
  return mix(.12,mix(a,b,w.y),available(s));
}
float interlace(vec2 coord){
  return fract(52.982*fract(dot(floor(coord),vec2(.06711056,.00583715))));
}
`+ae,H=e=>({value:e}),U=()=>H(new r),W=new r(0,5,-4),Ee=34,De=64;function Oe(e,n,a,o){let c={sunAcross:U(),sunRise:U(),sunDepth:U(),sunOrigin:H(W),keyDir:U(),shaft:U(),beam:U(),dome:U(),skyMist:U(),climate:H(new s),breeze:H(new s),season:H(new s),texel:H(0),groveMap:H(null)},l=new i(-17,Ee/2,Ee/2,-17,.01,De),u=new b(1,1,{minFilter:t,magFilter:C,colorSpace:``,depthBuffer:!0});u.texture.name=`Canopy · solar distance`,c.groveMap.value=u.texture;let d=a(`occlusion`,we,c);function f(e){let t=e===`high`?2048:e===`medium`?1280:768;u.setSize(t,t),c.texel.value=1/t,p=void 0}let p,m,h,g;f(o);let _=new v,y=new r;function x(t,r){let i=c.keyDir.value;i.copy(t.night>.7?t.moon:t.sun).normalize(),i.y<.03&&(i.y=.03,i.normalize());let a=t.charge,o=1-Math.min(1,Math.max(0,(t.clouds-.49)/.29)),s=(2.65+.54*o)*t.sunlight+.33*t.moonlight;c.beam.value.set(t.tint.r,t.tint.g,t.tint.b).multiplyScalar(s),t.night>.7&&c.beam.value.set(.136,.205,.384).multiplyScalar(t.moonlight);let f=t.strike,v=f?.returnStroke??0;if(v>.025){let e=f.source;Ae.set((f.cloudX??e.x)-W.x,e.y-W.y,(f.cloudZ??e.z)-W.z).normalize(),i.lerp(Ae,Math.min(1,v*2)).normalize(),c.beam.value.multiplyScalar(1-v).addScaledVector(ke,v*3.48)}let b=1-t.wetness;c.dome.value.set(.79+.12*b,.96,1.08).multiplyScalar(t.ambient*(1.43+.82*t.rain+.58*t.storm)),c.dome.value.addScaledVector(ke,a),c.shaft.value.copy(c.beam.value).multiplyScalar(1.31*o*o);let x=o*t.daylight;c.skyMist.value.set(t.horizon.r*(.81+.22*x),t.horizon.g*.99,t.horizon.b*(.94-.3*x)),c.skyMist.value.addScaledVector(c.dome.value,.087+.078*t.storm),c.skyMist.value.addScaledVector(ke,.64*a);let S=t.sunset*o*(1-t.night),C=c.season.value;if(C.set(+(r===`spring`),+(r===`autumn`),+(r===`winter`),S),r===`autumn`){let{dome:e,skyMist:t,beam:n,shaft:r}=c;e.value.x*=1+.44*S,e.value.y*=1-.15*S,e.value.z*=1-.18*S,n.value.x*=1+.54*S,n.value.z*=1-.48*S,r.value.copy(n.value).multiplyScalar(o*o*1.65),t.value.lerp(Me,S*.9)}else r===`winter`?(c.dome.value.multiply(Ne),c.skyMist.value.multiply(Pe),c.skyMist.value.lerp(Fe,.25*S)):r===`spring`?(c.skyMist.value.lerp(Ie,.32*t.sunlight),c.dome.value.x*=1.13):r===`summer`?(c.beam.value.multiplyScalar(1.12),c.dome.value.multiply(Le)):(r===`after`||r===`blue`)&&(C.x=-1,r===`blue`&&(c.skyMist.value.addScaledVector(je,t.moonlight),c.dome.value.addScaledVector(je,.68*t.moonlight),c.shaft.value.copy(c.beam.value).multiplyScalar(1.62*o)));let w=.041+.145*t.fog+.104*t.rain+.033*t.snow+.101*t.snow**3+.057*t.rain**4+.016*C.y*S;if(c.climate.value.set(t.leafWater,w,Math.max(t.snow*.58,t.snowCover),t.wetness),c.breeze.value.set(t.time,t.windX,t.windZ,t.rain),p===t.time&&y.distanceToSquared(i)<1e-12&&m===t.windX&&h===t.windZ&&g===t.leafWater)return;p=t.time,y.copy(i),m=t.windX,h=t.windZ,g=t.leafWater,l.position.copy(W).addScaledVector(i,De*.5),l.lookAt(W),l.updateMatrixWorld(),c.sunAcross.value.setFromMatrixColumn(l.matrixWorld,0).divideScalar(Ee),c.sunRise.value.setFromMatrixColumn(l.matrixWorld,1).multiplyScalar((e.isWebGPURenderer?-1:1)/Ee),c.sunDepth.value.copy(i).multiplyScalar(-1/De);let T=e.getRenderTarget(),E=e.getClearAlpha(),D=e.toneMapping,O=n.overrideMaterial,k=e.autoClear;e.getClearColor(_);try{n.overrideMaterial=d,e.autoClear=!0,e.toneMapping=0,e.setRenderTarget(u),e.setClearColor(16777215,1),e.render(n,l)}finally{e.setRenderTarget(T),e.setClearColor(_,E),n.overrideMaterial=O,e.toneMapping=D,e.autoClear=k}}return{u:c,update:x,detail:f,invalidate(){p=void 0},dispose(){u.dispose(),d.dispose()}}}var ke=new r(.69,.85,1.18),Ae=new r,je=new r(.036,.09,.19),Me=new r(1,.43,.107),Ne=new r(.54,.72,1.37),Pe=new r(.55,.74,1.41),Fe=new r(.94,.38,.54),Ie=new r(.83,.71,.67),Le=new r(1.13,1.06,1.02),Re=Te+`
varying vec2 uvSky;
uniform sampler2D frameDepth;
uniform vec2 origin,clipDepth;
uniform vec4 pixel,grid,history;
uniform mat3 toRay;
float eyeDepth(vec2 p){
  vec2 q=vec2(p.x,origin.x+origin.y*p.y);
  float z=texture2D(frameDepth,q).x;
  return 1./max(.000025,mix(clipDepth.x,clipDepth.y,z));
}
float thickness(vec3 delta){
  float distanceMetres=length(delta);
  float density=climate.y;
  if(season.x<0.){
    vec3 parcel=eyePoint+delta*.63;
    float folds=sin(.91*parcel.x+.51*parcel.z+breeze.x*.42)
      +.43*sin(1.43*parcel.z-2.37*parcel.y-breeze.x*.23);
    float drift=smoothstep(-.81,1.3,folds-.28*parcel.y);
    density+=drift*.096*smoothstep(1.5,10.,distanceMetres);
  }
  return awMistDepth(distanceMetres,delta.y,density,.078)*(.24+.76*smoothstep(.64,9.,distanceMetres));
}
`,ze=(e,t=`directVisibility`)=>`
float ${t}(vec2 uv,float z,float depth,float jitter){
  float seen=0.;
  float total=.00001;
  if(depth>.002&&shaft.r>.003){
    vec3 delta=(toRay*vec3(uv*2.-1.,1.))*z;
    vec3 a=projectGrove(eyePoint);
    vec3 end=projectGrove(eyePoint+delta);
    for(int i=0;i<${e};i++){
      float t=(float(i)+jitter)/${e}.;
      vec3 s=mix(a,end,t);
      float weight=exp(-t*(depth+delta.y*.078));
      float lit=groveTap(s.xy,s.z-.000071);
      seen+=weight*mix(.19,lit,available(s));
      total+=weight;
    }
  }
  return seen/total;
}
`,Be=e=>Re+ze(e)+`
uniform mat4 previousClip;
uniform sampler2D previousLight;
void main(){
  vec2 cell=floor(uvSky/grid.xy);
  vec2 uv=(grid.z*cell+vec2(.5))*pixel.xy;
  float z=min(48.,eyeDepth(uv));
  vec3 delta=(toRay*vec3(uv*2.-1.,1.))*z;
  float depth=thickness(delta);
  // Use source-resolution pixel coordinates so half/full traces share phase.
  float jitter=.03+.94*fract(interlace(floor(uv/pixel.xy))+history.y);
  float current=directVisibility(uv,z,depth,jitter);
  vec4 last=previousClip*vec4(eyePoint+delta,1.);
  vec2 project=.5+.5*last.xy/max(.001,last.w);
  vec2 bound=abs(project-.5);
  float weight=0.;
  if(history.x>.0&&max(bound.x,bound.y)<.5&&last.w>.0){
    vec2 sampleUV=(floor((project/pixel.xy-vec2(.5))/grid.z+.5)+vec2(.5))*grid.xy;
    vec2 old=textureLod(previousLight,sampleUV,0.).rg;
    float dz=abs(last.w-old.g)/max(.18,last.w);
    weight=history.x*(1.-smoothstep(.007,.032,dz))*(1.-smoothstep(.06,.24,abs(current-old.r)));
    current=mix(current,clamp(old.r,current-.12,current+.12),weight);
  }
  gl_FragColor=vec4(current,z,weight,1.);
}
`,Ve=e=>Re+ze(Math.min(12,e),`thinVisibility`)+`
uniform sampler2D sunField,frameLight;
vec2 guided(vec2 uv,float z,float spatial){
  vec2 sampleValue=textureLod(sunField,uv,0.).rg;
  float d=abs(sampleValue.g-z)/max(.04,z);
  float weight=spatial/(1.+2700.*d*d);
  return vec2(sampleValue.r,1.)*weight;
}
vec2 reconstruct(vec2 uv,float z){
  vec2 cell=(uv/pixel.xy-vec2(.5))/grid.z;
  vec2 f=fract(cell);
  vec2 a=(floor(cell)+vec2(.5))*grid.xy;
  vec2 sum=guided(a,z,(1.-f.x)*(1.-f.y));
  sum+=guided(a+vec2(grid.x,0.),z,f.x*(1.-f.y));
  sum+=guided(a+vec2(0.,grid.y),z,(1.-f.x)*f.y);
  sum+=guided(a+grid.xy,z,f.x*f.y);
  return vec2(sum.x/max(.075,sum.y),sum.y);
}
void main(){
  vec2 p=uvSky;
  vec2 q=vec2(p.x,origin.x+origin.y*p.y);
  vec3 rgb=texture2D(frameLight,q).rgb;
  float z=min(48.,eyeDepth(p));
  vec3 delta=(toRay*vec3(p*2.-1.,1.))*z;
  float path=max(.00001,length(delta));
  float mu=dot(delta,keyDir)/path;
  float high=smoothstep(.03,.61,delta.y/path);
  float depth=thickness(delta);
  float opening=skylight(eyePoint+delta*min(.61,10./path));
  float seen=0.;
  if(shaft.r>.003){
    vec2 fieldValue=reconstruct(p,z);
    seen=fieldValue.x;
    // Trace unsupported pixels directly so thin foreground branches do not darken.
    if(grid.z>1.&&fieldValue.y<.075&&depth>.002){
      float jitter=.03+.94*fract(interlace(floor(p/pixel.xy))+history.y);
      seen=thinVisibility(p,z,depth,jitter);
    }
  }
  vec3 ambient=skyMist*(.36+.56*opening+.26*high);
  vec3 colour=awAirColour(rgb,ambient,shaft,mu,depth,seen);
  if(grid.w==1.)colour=vec3(seen);
  if(grid.w==2.)colour=vec3(opening);
  if(grid.w==3.)colour=vec3(textureLod(sunField,p,0.).b);
  if(grid.w==4.)colour=vec3(1.-exp(-depth));
  gl_FragColor=vec4(colour,1.);
}
`;function He({renderer:e,pass:t,uniforms:n,gpu:i},a,o){let d=()=>new b(1,1,{depthBuffer:!1,type:l}),f=[d(),d()],p=new b(1,1,{depthBuffer:!1,type:l}),m=new r,g=new u,_=new s,v=new s,y=new c,x=new c,S=new h,C=new h,w=new r,T=new r,E={...n,...a};for(let[e,t]of Object.entries({eyePoint:m,clipDepth:g,grid:_,history:v,toRay:y,previousClip:S}))E[e]={value:t};let D=f.map((e,n)=>{let r={...E,previousLight:{value:f[1-n].texture},sunField:{value:e.texture}};return{measure:t(`visibility`,Be(o),r),resolve:t(`air`,Ve(o),r)}}),O={width:0,height:0,passes:0,reused:0,history:!1},k=0,A,j=0;function M(){A=void 0,j=0}function N(t,n,r,i){let o=i.fullAir?1:2,s=Math.ceil(n/o),c=Math.ceil(r/o);if(s!==O.width||c!==O.height||p.width!==n||p.height!==r){p.setSize(n,r);for(let t of f)t.setSize(s,c),e.initRenderTarget(t);O.width=s,O.height=c,M()}let l=t.projectionMatrix.elements,u=e.reversedDepthBuffer||e.capabilities?.reversedDepthBuffer;g.set(1/(u?t.far:t.near),1/(u?t.near:t.far)),m.setFromMatrixPosition(t.matrixWorld),y.setFromMatrix4(t.matrixWorld).multiply(x.set(1/l[0],0,l[8]/l[0],0,1/l[5],l[9]/l[5],0,0,-1)),C.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let d=a.breeze.value.x,h=a.keyDir.value,b=d-A;if(_.set(1/s,1/c,o,i.debugAir||0),a.shaft.value.x>.003){if(b===0&&w.equals(h)&&S.equals(C))O.reused++;else{let t=b>0&&b<.12&&T.distanceToSquared(m)<.25&&w.dot(h)>.99995;j=t?j+1:0,v.set(t?Math.exp(-b*13):0,j*.61803398875%1,0,0),k=1-k,e.setRenderTarget(f[k]),e.render(D[k].measure.scene,D[k].measure.camera),S.copy(C),w.copy(h),T.copy(m),A=d,O.history=t,O.passes++}}else M(),O.history=!1;e.setRenderTarget(p),e.render(D[k].resolve.scene,D[k].resolve.camera)}return{render:N,lit:p,invalidate:M,stats:O,dispose(){p.dispose();for(let e of f)e.dispose()}}}function Ue(e,t,n,r,i,a,o,s,c,l=1){let u=e.count,d=r.normalize(),f=D().crossVectors(d,i).normalize(),p=D().crossVectors(f,d).normalize(),m=D(),h=D(),g=D(),_=2.41*s;for(let t=0;t<=96;t++){let r=t/96,i=Math.sin(r*Math.PI),l=i*(.069+.027*Math.sin(_))-.031*r*r,u=Math.sin(6.5*r+_)*i;h.copy(n).addScaledVector(d,r*a).addScaledVector(p,l*a).addScaledVector(f,a*(.029*u+.024*Math.sin(_)*r));let v=(r-.23)*(.38*Math.sin(_)-.17)+.049*u;for(let n=0;n<=12;n++){let l=n*2/12-1,y=Math.abs(l),b=(t+ +(l<0))%6,x=(b===4?.062:b===3?.035:b===5?-.024:0)*(.76+.25*Math.sin(_+Math.floor(t/6)*2.051+Math.sign(l))),S=(.009+Math.max(0,i)**.704*(1.12-.29*r))*(1+.047*Math.sin(_+12*r+l)+(.021*Math.sin(47*r+_+3*l)+.018*Math.cos(63*r-2*l)+x)*y**6),C=o*l*S,w=o*y*S,T=(.029*Math.sin(32*Math.PI*r-5.77*y)+.05*u)*y,E=.294+.13*Math.sin(7.7*r+_)+T-.085*y;m.copy(h).addScaledVector(f,C).addScaledVector(p,v*C-w*E),g.copy(p).addScaledVector(f,Math.sign(l)*(E-.042*y)-v).addScaledVector(d,-.249*Math.cos(Math.PI*r)+.06*r).normalize();let D=e.vertex(m,g,.5+.5*l,r,c,1,C,a*r,s);n<12&&t<96&&e.cell(D,13)}}let v=e.count,y=new Float32Array(v-u),b=y.slice();for(let e=0;e<y.length;e++){let t=Math.floor(e/13)/96;y[e]=a*t*(.24+.76*t),b[e]=o*2*(e%13/12-.5)*t*(1-t)}let x;t.push({visibility:l,colour:c,bend(e,t){let n=e.rest,r=e.restNormals;x=e.attributes.position.array;let i=e.attributes.normal.array,o=t.time,s=.013+.032*t.wind,c=1.86*o+_*.168,l=s*(Math.sin(c)+.23*Math.sin(c*2.7+_))-.045*t.leafWater,m=s*(2.62*Math.sin(3.41*o+_)+1.2*Math.sin(c)),h=s*.72*Math.sin(c*1.41+.34*_);for(let e=u,t=0;e<v;e++,t++){let o=y[t]*l+b[t]*m,s=y[t]*h,c=y[t]/a,u=e*3;x[u]=n[u]+o*p.x+s*f.x,x[u+1]=n[u+1]+o*p.y+s*f.y,x[u+2]=n[u+2]+o*p.z+s*f.z,i[u]=r[u]-c*(1.68*d.x*l+f.x*m),i[u+1]=r[u+1]-c*(1.68*d.y*l+f.y*m),i[u+2]=r[u+2]-c*(1.68*d.z*l+f.z*m)}},surface(e,t,n){let r=Math.max(0,Math.min(1,e))*12,i=Math.max(0,Math.min(1,t))*96,a=Math.min(11,Math.floor(r)),o=Math.min(95,Math.floor(i)),s=3*(u+o*13+a),c=r-a,l=i-o,d=3,f=s;c+l>1&&(c=1-c,l=1-l,f+=42,d=-3);let p=f+d,m=f+13*d,h=x;n.x=(1-c-l)*h[f]+c*h[p]+l*h[m],n.y=(1-c-l)*h[f+1]+c*h[p+1]+l*h[m+1],n.z=(1-c-l)*h[f+2]+c*h[p+2]+l*h[m+2]}})}function We(e,t){let r=new n(1,24,16),i=new m;for(let e of[`position`,`normal`,`uv`])i.setAttribute(e,r.attributes[e]);i.setIndex(r.index);for(let t of[`centre`,`axis`,`dye`,`bio`]){let n=new a(new Float32Array(e*4),4);n.setUsage(f),i.setAttribute(t,n)}r.dispose();let o=new _(i,t);return o.name=`Rain · lenses and free drops`,o.frustumCulled=!1,i.instanceCount=0,o}function Ge(e,t,n,r,i,a){let o=[],s=new k,c=[t.anchor,D(-1.25,1.62,-.912),D(-.94,1.66,-.71),D(-.53,1.595,-.564),D(-.32,1.524,-.551),D(-.207,1.476,-.511),D(-.113,1.424,-.475)],l=[.139,.067,.028];j(t,c,[.071,.034,.012,.008,.006,.0038,.0023],l,1.94,9,.036);let u=[[.054,.151,.014],[.052,.152,.025],[.112,.229,.025],[.075,.183,.017],[.081,.21,.019],[.099,.185,.021],[.055,.128,.024]];c.push(D(-.151,1.321,-.416)),j(t,[c[4],D(-.23,1.411,-.463),c[7]],[.0038,.0027,.00164],l,2.4,8,.04);function d(e,n,r,i,a,d,f){let p=D(...n);j(t,[c[e+2],p],[.00159,.00104],l,f+.51,7),Ue(s,o,p,D(...r),D(...i),a,d,f,u[f%u.length])}d(4,[-.101,1.415,-.47],[.96,-.24,.039],[.024,.94,.76],.209,.041,1),d(4,[-.103,1.431,-.486],[.54,.21,-.61],[-.3,1,.53],.184,.037,2),d(4,[-.113,1.411,-.472],[.038,-.81,-.21],[.6,.38,.94],.186,.038,3),d(3,[-.185,1.472,-.506],[.83,.24,.3],[.08,.67,.95],.183,.041,4),d(3,[-.212,1.46,-.501],[-.19,-.49,.62],[.16,.83,.44],.177,.038,5),d(3,[-.204,1.464,-.524],[.36,-.61,-.95],[.81,.59,-.3],.204,.039,6),d(2,[-.307,1.512,-.54],[.66,-.68,.37],[.15,.85,.67],.185,.043,7),d(2,[-.318,1.511,-.563],[-.26,-.32,-.82],[.04,1,-.12],.214,.043,8),d(5,[-.128,1.306,-.414],[.97,.055,-.24],[.14,.91,.58],.233,.039,6);let p=s.geometry();p.rest=p.attributes.position.array.slice(),p.restNormals=p.attributes.normal.array.slice(),p.attributes.position.setUsage(f),p.attributes.normal.setUsage(f);let m=new _(p,n);m.name=`Chestnut · wind and wet cuticle`,e.add(m);let h=a===`low`?116:256,g=ie({leaves:o,capacity:h,seed:37,groundAt:i}),v=We(h,r);e.add(v);let{centre:y,axis:b,dye:x,bio:S}=v.geometry.attributes,C=[.12,.205,.135],w=D(),T=!0;function E(){g.reset(),T=!0}function O(e,t){if(T||t!==0){for(let t of o)t.bend(p,e);if(p.attributes.position.needsUpdate=p.attributes.normal.needsUpdate=!0,T&&e.rain>.01)for(let t=0;t<64;t++)g.update(e,.1);T=!1,g.update(e,t)}}function A(){for(let e=0;e<g.count;e++){let t=g.drops[e],n=t.flying?C:o[t.leaf].colour,r=t.radius,i=!t.flying&&(t.u===0||t.u===1||t.v===0||t.v===1),a=0;if(t.flying){let n=Math.hypot(t.vx,t.vy,t.vz)||1,i=Math.max(0,1-t.age/.032),o=1+Math.min(.9,.06*n*n)+.34*i,s=.58*r*i;y.setXYZW(e,t.x-t.nx*s,t.y-t.ny*s-1.39*r*i,t.z-t.nz*s,r/Math.cbrt(o)),i>.5?(b.setXYZW(e,0,1,0,o),a=.48*i):b.setXYZW(e,t.vx/n,t.vy/n,t.vz/n,o)}else if(i){let n=1.27+Math.min(.61,t.age*9.5);o[t.leaf].surface(t.u,t.v,w);let i=r/Math.cbrt(n);y.setXYZW(e,w.x,w.y+.14*r-i*n,w.z,i),b.setXYZW(e,0,1,0,n),a=1}else y.setXYZW(e,t.x,t.y,t.z,r*1.14),b.setXYZW(e,t.nx,t.ny,t.nz,.76);x.setXYZW(e,n[0],n[1],n[2],+!!t.flying),S.setXYZW(e,t.radius,t.age,a,0)}for(let e of[y,b,x,S])e.clearUpdateRanges(),g.count&&(e.addUpdateRange(0,g.count*4),e.needsUpdate=!0);v.geometry.instanceCount=g.count,v.visible=g.count>0}return{leaves:o,sim:g,leaf:m,shells:v,reset:E,update:O,sync:A}}function Ke(e,t){let n=e+1.23+1.13*Math.sin(.51*t+.3),r=Math.min(1,Math.max(0,Math.abs(n)-.18));return .027*Math.sin(e*5+.42*t)+.127*Math.sin(.52*e+1.17*t)+.104*Math.sin(t*.61-.236*e)+.176*r+.044*r*Math.sin(1.63*e+.26*t)+.064*Math.max(0,Math.hypot(e,t*.84)-5)+Math.min(8,Math.max(0,Math.hypot(e,t*.84)-8)**1.12*(.21+.09*Math.sin(e*.43+t*.14)+.057*Math.sin(.82*e-.56*t)))}var G=127,K=128,q=Float32Array.from({length:K},(e,t)=>{let n=t/G*2-1;return 6*n+28*n**3}),J=Float32Array.from({length:16384},(e,t)=>Ke(q[t%K],q[Math.floor(t/K)])),qe=new Uint8Array(1088);for(let e=0,t=0;e<qe.length;e++){let n=e/16-34;for(;q[t+1]<=n;)t++;qe[e]=t}function Je(e){let t=qe[Math.floor((e+34)*16)];return e>=q[t+1]?t+1:t}function Y(e,t){if(e<=-34||e>=34||t<=-34||t>=34)return Ke(e,t);let n=Je(e),r=Je(t),i=(e-q[n])/(q[n+1]-q[n]),a=(t-q[r])/(q[r+1]-q[r]),o=n+K*r,s=o+K+1;return i+a<=1?J[o]*(1-i-a)+J[o+1]*i+J[o+K]*a:J[s]*(i+a-1)+J[s-1]*(1-i)+J[s-K]*(1-a)}var X=D(),Z=D(),Q=D(),$=D(),Ye=D(),Xe=D();function Ze(e,t,n,r,i,a,o,s=.064,c=0){$.copy(n).normalize(),Q.set(Math.cos(a),.37*Math.sin(4.23*a),Math.sin(a)).projectOnPlane($).normalize(),Z.crossVectors(Q,$).normalize(),Z.y<0&&Z.negate();let l=n.length(),u=t.x*t.x+t.z*t.z;if(u<3.12&&t.y<2.34&&l>.055||u<13.7&&t.y<2.54&&l>.138){let d=u<2&&l>.05&&r>.009?10:4,f=Math.sin(a*13.39),p=Q.clone().multiplyScalar(r*.199*f),m=Z.clone();for(let u=0;u<=d;u++){let h=u/d,g=Math.sin(h*Math.PI),_=r*(.006+g**.72*(1.15-.32*h+.1*Math.cos(4.5*h+a))*(u%2?.963:1.034)),v=4*s*h*(1-h)-.097*h*h,y=Ye.copy(t).addScaledVector(n,h).addScaledVector(Z,l*v).addScaledVector(p,g),b=4*s*(1-2*h)-.194*h;for(let t=-1;t<=1;t++){let n=Math.abs(t);X.copy(y).addScaledVector(Q,t*_).addScaledVector(Z,_*(.17*n+.41*t*(h-.37)*f+.08*n*Math.sin(16*h+t))),m.copy(Z).addScaledVector($,-b).addScaledVector(Q,-t*.31-.41*(h-.37)*f).normalize();let r=e.vertex(X,m,t*.5+.5,h,i,1,t*_,h*l,a,c+o*h*h);u<d&&t<1&&e.cell(r,3)}}return}let d=e.vertex(t,Xe.copy(Z).addScaledVector($,-.27),.5,0,i,1,0,0,a,c),f=Math.sin(3.21*a);for(let u=0;u<2;u++){let d=u?.678+.056*f:.287+.041*f,p=r*(u?.83-.07*f:.91+.085*f),m=s*l*4*d*(1-d);Ye.copy(t).addScaledVector(n,d).addScaledVector(Z,m).addScaledVector(Q,f*.19*p);for(let t=-1;t<=1;t+=2)X.copy(Ye).addScaledVector(Q,p*t).addScaledVector(Z,p*(.12+t*f*(d-.46))),Xe.copy(Z).addScaledVector(Q,-t*.36).addScaledVector($,(d-.44)*.81),e.vertex(X,Xe,t*.5+.5,d,i,1,p*t,d*l,a,c+o*d*d)}X.copy(t).add(n).addScaledVector(Z,-l*.093),e.vertex(X,Xe.copy(Z).addScaledVector($,.37),.5,1,i,1,0,l,a,c+o),e.face(d,d+1,d+2),e.face(d+1,d+3,d+2),e.face(d+2,d+3,d+4),e.face(d+3,d+5,d+4)}function Qe(e,t,n){for(let n=0;n<=G;n++)for(let r=0;r<=G;r++){let i=r/G*2-1,a=n/G*2-1,o=q[r],s=q[n],c=J[n*K+r];Z.set(Y(o-.05,s)-Y(o+.05,s),.1,Y(o,s-.05)-Y(o,s+.05)).normalize();let l=Math.abs(o+1.23+1.13*Math.sin(.51*s+.3)),u=Math.max(0,Math.min(1,(l-.47)*1.62+t()*.49)),d=[.147-.109*u,.074+.007*u,.032-.02*u],f=e.vertex(Ye.set(o,c,s),Z,i,a,d,3,o,s,0,0);r<G&&n<G&&e.cell(f,128)}for(let r=0;r<536;r++){let r=t()*A,i=t()**.59*10,a=Math.sin(r)*i,o=Math.cos(r)*i-2.6,s=.017+t()**4*.164,c=D(a,Y(a,o)-s*.186,o);n(a,o,s*1.86,s*1.47,0,.93),E(e,c,D(s,s*(.42+.4*t()),s*.73),[.105,.112,.085],4,t(),i<5?12:6,.147)}for(let r=0;r<590;r++){let r=1.1-t()*8.6,i=-1.23-1.13*Math.sin(.51*r+.3)+(t()-.5)*2.34,a=.008+.041*t()**2.8,o=a*(.23+.46*t()),s=t(),c=D(i,Y(i,r)-o*.23,r),l=[.053+.114*s,.052+.08*s,.047+.044*s];n(i,r,1.42*a,1.31*a,0,.69),E(e,c,D(a,o,a*(.47+.41*t())),l,4,t(),6,.229)}}function $e(e,t,n,r,i){let a=i?13:7,o=i?13:8,s=r()*A;for(let c=0;c<a;c++){let l=s+2.397*c,u=.47+.61*c/a,d=D(Math.cos(l),0,Math.sin(l)),f=D(-d.z,0,d.x),p=.68+.71*r(),m=[.046*p,.146*p,.013*p],h=n*(.68+.54*r()),g=[];for(let n=0;n<=o;n++){let i=n/o,a=t.clone().addScaledVector(d,u*(.16*i+.69*i**1.63)*h);if(a.y+=i*h*(1.46-.97*u*i),g.push(a),i>.16){let t=h*Math.sin(Math.PI*(i-.12)*1.08)**.72*(1.41-i)*.167;for(let n of[-1,1]){let o=d.clone().multiplyScalar(t*(.38+.75*i)).addScaledVector(f,n*t);o.y=t*(.51-.69*i+.29*r()),Ze(e,a,o,h*(.012+.017*(1-i)),m,l+(n<0?.65:-.65),.003*i,.04,.006*i)}}}j(e,g,g.map((e,t)=>n*(.0038-.0034*t/o)),[.165,.228,.043],s,i?4:3,0,.006)}}function et(e,t,n){let r=()=>[17*t()-8.5,5-16*t()];for(let i=0;i<164;i++){let[a,o]=r();if(Math.abs(a+1.23+1.13*Math.sin(.51*o+.3))<1.17||Math.hypot(a,o)<.68)continue;let s=D(a,Y(a,o),o),c=Math.hypot(a,o)<4,l=.36+.64*t();n(a,o,.63*l,.52*l,i,.61),$e(e,s,l,t,c)}for(let i=0;i<2990;i++){let[a,o]=r(),s=Math.abs(a+1.23+1.13*Math.sin(.51*o+.3)),c=i<330;if(!c&&s<.69+t()*.25)continue;let l=.049+t()**1.7*.26,u=D(a,Y(a,o)-.003,o),d=.49+t()*.84,f=c?[.181,.065,.012]:[.052*d,.114*d,.015*d],p=c?1:6;for(let r=0;r<p;r++){let s=i+2.4*r,d=D(Math.cos(s),c?.077:.29+.69*t(),Math.sin(s)).multiplyScalar(l),p=e.count;if(Ze(e,u,d,l*(c?.31:.087+.28*t()),f,1.5+s+.21*t(),c?0:.003),c?n(a+.51*d.x,o+.51*d.z,l*.66,l*.41,s,.84):r||n(a,o,l*1.14,l*.92,s,.47),c)for(let t=p;t<e.count;t++){let n=Math.abs(e.uv[t*2]-.5)*2,r=e.uv[t*2+1],i=l*(.042*n*n+.08*r**6);e.p[t*3+1]=Y(e.p[t*3],e.p[t*3+2])+.001+i}}}}function tt(e,t){let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return e[r].clone().lerp(e[r+1],n-r)}function nt(e,t,n,r,i,a){let o=[.116,.086,.061],s=i()*A,c=a?25:10,l=t.clone(),u=[],d=[];l.y-=.16;let f=D(i()-.5,0,i()-.5).multiplyScalar(n*.22);for(let e=0;e<=c;e++){let t=e/c,i=l.clone().addScaledVector(M,n*t).addScaledVector(f,t);i.x+=r*.36*Math.sin(3*t+s),i.z+=r*.29*Math.sin(t*7+s),u.push(i),d.push(r*(1.07-.96*t+.59*Math.exp(-32*t)))}if(j(e,u,d,o,s,a?29:8,.127),a)for(let t=0;t<7;t++){let n=A*t/7+s,a=D(Math.sin(n),0,Math.cos(n)),c=(3.63+i()*3.24)*r,d=[u[1]],f=[.56*r];for(let e=1;e<=5;e++){let t=e/5,i=l.clone().addScaledVector(a,c*t);i.z+=Math.sin(n*1.36+e)*r*.23,i.y=Y(i.x,i.z)+.48*r*Math.exp(-7*t)-.03,d.push(i),f.push(r*(.68*(1-t)**1.62+.016))}j(e,d,f,o,s,7,.074)}let p=a?18:9;for(let t=0;t<p;t++){let r=Math.min(c-1,Math.ceil(c*((a?.202:.176)+.735*t/p))),l=u[r],f=s+2.399*t,m=D(Math.sin(f),0,Math.cos(f)),h=n*(.17+.12*i())*(1-.41*t/p),g=.18+.49*i(),_=m.clone().multiplyScalar(h);_.y=h*g;let v=(i()-.47)*.44,y=d[r]*.386,b=[],x=[],S=a?9:5,C=D(m.z,0,-m.x);for(let e=0;e<=S;e++){let t=e/S,n=t*(1-t),r=n*(.126*Math.sin(f+4.8*t)+.16*Math.sin(s+2.6*t)),i=l.clone().addScaledVector(_,t).addScaledVector(C,h*r);i.y+=h*n*(v+.123*Math.cos(4.21*t+f)),b.push(i),x.push(y*(.047+(1-t)**1.17+.28*Math.exp(-t*14)))}j(e,b,x,o,s+t,a?8:5,.072);let w=a?7:4;for(let t=0;t<w;t++){let n=f+(i()-.5)*2.71,r=tt(b,.32+.65*i()),c=D(Math.sin(n),.59+i()*.42,Math.cos(n)).multiplyScalar(.82+i()*1.23),l=r.clone().add(c),u=r.clone().lerp(l,.5).addScaledVector(C,.094*Math.sin(s*3+t));u.y+=.13*Math.sin(s+2.39*t);let d=[r,u,l];j(e,d,[y*.27,y*.157,.0035],o,s+t,4);let p=a?21:8,m=.58+i()*.82,h=[.067*m,.156*m,.017*m];for(let t=0;t<p;t++){let r=tt(d,1-.77*i()),a=2.4*t+n;Ze(e,r,D(Math.sin(a),i()-.34,Math.cos(a)).multiplyScalar(.173+.283*i()),.061+i()*.074,h,a+1.26,.007+i()*.01,.21*i())}}}return e=>{let t=Math.max(0,Math.min(c-1e-4,(e-l.y)*c/n)),r=Math.floor(t);return u[r].clone().lerp(u[r+1],t-r)}}function rt(e,t,n,r){let i=[.139,.058,.018],a=[.039,.016,.005],o=D(-1.29,Y(-1.29,.69)-.1,.69),s=o.clone().lerp(t,.47);s.y+=.21;let c=[],l=[];for(let e=0;e<=12;e++){let n=e/12,r=o.clone().lerp(s,n).lerp(s.clone().lerp(t,n),n);r.y+=.023*Math.sin(n*9.42),r.z+=.039*Math.sin(n*12.566),c.push(r),l.push(.0085-.0066*n)}j(e,c,l,i,n,9,.069);for(let t=2;t<=12;t++){let o=c[t],s=t*2.39+n*1.7,l=D(.003+.129*Math.cos(s),.045+.109*r(),.144*Math.sin(s)),u=o.clone().add(l),d=o.clone().lerp(u,.58).addScaledVector(M,.025);j(e,[o,d,u],[.00159,.00104,54e-5],i,n,6);for(let t=0;t<5;t++){let n=t===4?0:t%2?1:-1,i=t===4?1:t<2?.37:.69,a=i<.58?o.clone().lerp(d,i/.58):d.clone().lerp(u,(i-.58)/.42),c=D(.77*Math.cos(s)-n*Math.sin(s),.22*r()-.22,.77*Math.sin(s)+n*Math.cos(s)).normalize().multiplyScalar(.059+.038*r()),l=.54+.67*r();Ze(e,a,c.multiplyScalar(1.13),.022+.014*r(),[.059*l,.161*l,.021*l],Math.atan2(-c.x,c.z)+.31*r(),.0025,.102)}let f=o.clone().add(D(-.011,-.014,.012*Math.cos(s)));j(e,[o,f],[.0035,9e-5],a,n,5)}for(let o=0;o<6;o++){let s=2.397*o+.17*n,c=o===0?.009:.041+.028*r(),l=t.clone().add(D(c*Math.cos(s),-.063-.061*r(),c*Math.sin(s))),u=.0011+63e-5*Math.cos(s),d=[],f=[];for(let e=0;e<=6;e++){let n=e/6,r=t.clone().lerp(l,n);r.y+=.067*n*(1-n),r.x+=.025*n*(1-n)*Math.cos(s),r.z+=.032*n*(1-n)*Math.sin(s),d.push(r),f.push(.00144-88e-5*n+74e-5*n**7)}j(e,d,f,i,n,6,.037,u);let p=.014+.006*r(),m=p*(1.025+.26*r()),h=[.275+.27*r(),.019+.039*r()+(o===3?.057:0),.009+.016*r()];E(e,l,D(p,m,p*.986),h,2,r(),28,.049,u),l.y-=m*.974,E(e,l,D(.0039,.0042,.0038),a,0,r(),7,.18,u);for(let t=0;t<5;t++){let r=t*A/5,i=l.clone().add(D(Math.sin(r)*.0042,-.0056,Math.cos(r)*.0045));j(e,[l,i],[.00138,19e-5],a,n,4,.087,0,u)}}}function it(e,t,n,r,i){let a=D().subVectors(n,t),o=[.085,.057,.032],s=a.length(),c=a.clone().set(-a.z,0,a.x).normalize(),l=[],u=[],d=i?9:5;for(let e=0;e<=d;e++){let n=e/d,r=t.clone().addScaledVector(a,n).addScaledVector(c,.074*s*Math.sin(n*5.63));r.y+=.17*s*Math.sin(n*3.65),l.push(r),u.push(s*(.003+.021*(1-n)))}j(e,l,u,o,2.1,i?8:5,.063);for(let t=2;t<=d;t++){let n=l[t],u=t%2?1:-1,d=a.clone().multiplyScalar(.154+.22*r()).addScaledVector(c,u*s*(.16+.2*r()));d.y+=s*(.03-r()*.192);let f=n.clone().addScaledVector(d,.63);f.y+=s*.057;let p=n.clone().add(d);j(e,[n,f,p],[s*.0086,s*.0052,s*.0014],o,r(),5,.033);for(let a=0;a<4;a++){let c=(a===0?n:f).clone().lerp(a===0?f:p,r()),l=2.4*a+t,u=D(Math.cos(l),r()*.86-.29,Math.sin(l)).multiplyScalar(s*(.13+.162*r())),d=c.clone().add(u),m=.55+.94*r(),h=[.064*m,.146*m,.017*m],g=i?14:9,_=(i?.119:.176)*(.83+.57*r()),v=D(-u.z,0,u.x).normalize(),y=u.clone().normalize(),b=.57+r()*.61,x=i?.003:0;j(e,[c,d],[s*.0028,s*78e-5],o,6.1,i?4:3,0,x);for(let t=0;t<g;t++){let n=.23+t/g*.72+.054*r(),i=c.clone().addScaledVector(u,n),a=y.clone().multiplyScalar(.4+.56*n).addScaledVector(v,(t%2?1:-1)*b).addScaledVector(M,.77*r()-.29*n).normalize().multiplyScalar(_*(.72+.65*r())),o=Math.atan2(a.x,-a.z)+.68*r()-.34;Ze(e,i,a,_*(.196+.18*r()),h,o,.003+.005*n,.09,x*n)}}}}function at(e,t,n,r){for(let[n,i,a,o,s]of[[0,2.45,-.12,2.74,-1.13],[0,2.45,-1.29,1.86,-.914],[1,2.71,.86,2.33,-1.22],[1,3.54,.22,3.27,-3.04],[1,2.033,1.19,.67,-.818],[4,2.89,-1.15,3.12,-3.98],[4,2.89,-2.61,1.94,-4.22],[5,1.68,1.83,1.26,-4.601]])it(e,r[n](i),D(a,o,s),t,!0);let i=O(8621);it(e,r[4](2.47),D(-.29,2.74,-4.39),i,!1),it(e,r[5](2.8),D(.86,2.4,-3.28),i,!1),it(e,r[0](1.64),D(-1.72,1.82,-2.72),i,!0);for(let[t,n,r]of[[.98,-.78,1.06],[.69,-1.52,.62],[-1.28,-1.67,.66]])$e(e,D(t,Y(t,n)-.014,n),r,i,!0);for(let r=0;r<(n?36:89);r++){let n=r*2.39,i=2.46+t()**.88*13,a=Math.sin(n)*i,o=Math.cos(n)*i;if(Math.abs(a+1.23+1.13*Math.sin(.51*o+.3))<1.14)continue;let s=D(a,Y(a,o)-.13,o),c=i<7?3:2,l=(.79+t()**2*2.46)*(i>8?1.27:1);for(let r=0;r<c;r++)it(e,s,s.clone().add(D(Math.sin(n+r*1.67)*1.12,l*(.78+.49*t()),Math.cos(n+r*1.67)*1.12)),t,i<5.64)}}function ot(e,t){let n=O(3741397862),r=new k(t===`low`?344e3:436e3),{texture:i,shade:a}=_e(t);Qe(r,O(324),a);let o=[[-2.35,-1.7,12.4,.33],[1.84,-1.4,11.44,.38],[-1.49,1.77,14.2,.35],[1.73,2.1,14.2,.33],[-1.81,-4.23,13.3,.27],[2.67,-4.61,12.8,.26],[-4.3,-4.2,15.1,.42],[-3.61,-6.11,14.2,.26]];for(let e=0;e<92;e++){let e=n()*A,t=5.28+n()**.67*27,r=t*Math.cos(e),i=t*Math.sin(e);o.some(e=>(e[0]-r)**2+(e[1]-i)**2<3.36)||o.push([r,i,8.1+9.4*n(),.12+.31*n()])}let s=[];for(let[e,i,c,l]of o){if(t===`low`&&Math.hypot(e,i)>25)continue;let o=Math.hypot(e,i)<5.4,u=nt(r,D(e,Y(e,i),i),c,l,n,o),d=u(Y(e,i));a(d.x,d.z,l*2.9,l*2.9,0,.94),s.length<6&&s.push(u)}let c=new k(t===`low`?482e3:705e3);et(c,O(72934),a),at(c,O(172357),t===`low`,s),e.anchor=s[0](1.14);let l=O(2387679);rt(e,D(-.265,1.12,.159),2,l),rt(e,D(-.072,.917,.19),9,l);let u=O(7382);for(let[e,t,n,i]of[[-3.63,-9.41,12.1,.37],[.12,-11.3,14,.32],[2.78,-12.1,13.3,.28],[-.6,-7.42,9.33,.21],[1.75,-10.07,8.75,.31],[-5.7,-8.4,11.3,.25]])nt(r,D(e,Y(e,t),t),n,i,u,!1);return{meshes:[r.geometry(),c.geometry()],groundVisibility:{value:i}}}var st=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ct=`
uniform sampler2D patina;
vec4 pores(vec2 uvMetres,float width){
  float lod=clamp(log2(max(.001,222.*width)),0.,7.);
  return textureLod(patina,uvMetres,lod);
}
float aaStripe(float distanceToLine,float halfWidth,float aa){
  float edge=max(.00001,aa*.68);
  return (1.-smoothstep(halfWidth-edge,halfWidth+edge,abs(distanceToLine)))*
    clamp(1.59*halfWidth/edge,.0,1.);
}
vec3 gradientNormal(vec3 n,vec2 uvHere,vec2 gradient){
  vec3 px=dFdx(site);
  vec3 py=dFdy(site);
  vec2 du=dFdx(uvHere);
  vec2 dv=dFdy(uvHere);
  vec3 t=px*dv.y-py*du.y;
  vec3 b=py*du.x-px*dv.x;
  vec3 x=t*inversesqrt(max(1.e-23,dot(t,t)));
  vec3 y=b*inversesqrt(max(1.e-23,dot(b,b)));
  return normalize(n+(x*gradient.x+y*gradient.y)*sign(du.x*dv.y-du.y*dv.x));
}
vec3 foliage(vec3 base,vec3 norm,vec3 view,float light,float occlusion){
  float nv=dot(norm,view);
  vec3 face=norm*(nv<0.?-1.:1.);
  float skyward=face.y*.5+.5;
  float delta=dot(face,keyDir);
  float through=clamp(-delta,0.,1.);
  float mu=clamp(-dot(view,keyDir),0.,1.);
  float hue=.5+.5*sin(tissue.z*2.35+site.x*.38+site.z*.81);
  if(season.y>.5){
    float turn=smoothstep(.02,.53,hue+.19*chart.y);
    vec3 fall=mix(vec3(.74,.37,.017),vec3(.417,.038,.007),hue);
    float dye=dot(base,vec3(.27,.58,.15));
    base=mix(base,fall*(.125+4.41*dye),turn);
  }
  if(season.z>.5)base=mix(base,vec3(.071,.061,.041),.34+.42*hue);
  if(season.x>.5)base*=vec3(1.46,1.43,1.08);
  float back=through*(.92+.64*mu*mu);
  vec3 wax=mix(vec3(.82,1.,.66),vec3(1.44,1.12,.51),mu);
  vec3 direct=beam*light*(vec3(max(.0,delta))+wax*back);
  float lifted=.43+.53*skyward+.26*abs(norm.y)+through*(.14+.26*climate.x);
  vec3 ambient=dome*lifted*occlusion;
  ambient+=season.y*season.w*occlusion*vec3(.44,.153,.022)*(.46+through+mu);
  float gloss=pow(clamp(dot(reflect(-view,face),keyDir),0.,1.),46.);
  float grazing=pow(1.-clamp(abs(nv),0.,1.),3.);
  return base*(ambient+direct)+beam*gloss*light*.046+dome*(.004+.028*grazing)*occlusion;
}
// Upward area catches flakes. A gust deposits on the lee side of
// a ridge, while the crown gates the supply over each small patch.
float powder(vec3 p,vec3 n,float grain){
  if(climate.z<.001||n.y<=.08)return 0.;
  vec2 drift=breeze.yz*inversesqrt(1.+.14*dot(breeze.yz,breeze.yz));
  float access=skylight(p-vec3(drift.x,0.,drift.y)*.48);
  float slope=smoothstep(.12,.83,n.y-.12*dot(n.xz,drift));
  float drifted=.29*smoothstep(.55,1.,climate.z);
  float deposit=climate.z*(.46+.76*access+drifted)*slope+.64*(grain-.47);
  return smoothstep(.27,.83,deposit)*smoothstep(.09,.31,n.y);
}
`,lt=Te+ct+oe+`
void main(){
  vec3 view=normalize(eyePoint-site);
  float a=chart.x*2.-1.;
  float t=chart.y;
  float x=abs(a);
  float f=fwidth(a);
  float width=length(fwidth(tissue.xy));
  vec4 pore=pores(tissue.xy*vec2(16.1,14.2)+vec2(.043*tissue.z),width*17.);
  vec4 cortex=pores(tissue.xy*vec2(3.1,2.4)+vec2(.721*tissue.z),width*3.1);
  float phase=t*16.-.75*x-.233*x*x+.084*sin(29.*t+tissue.z)+.17*sign(a);
  phase+=x*(.065*sin(t*53.+4.8*x+tissue.z)+.107*(cortex.r-.51)+.041*(pore.r-.49));
  float h=fract(phase+.5)-.5;
  // Finer cross veins emerge from each primary rib. Use the continuous
  // phase for derivatives so the seams don't flicker during a gust.
  float span=abs(tissue.x)*228.+.18*sin(phase*6.283)+1.62*cortex.r+.65*pore.r;
  float stem=fract(span+.5)-.5;
  float crossVein=aaStripe(stem,.046,fwidth(span))*(1.-smoothstep(.15,.55,abs(h)));
  float crease=(1.-t*.71);
  float mid=aaStripe(a,.022*crease,f);
  float rib=aaStripe(h,.021-.013*x,fwidth(phase))*smoothstep(.0,.062,x);
  float edge=aaStripe(1.-x,.008,f);
  float fade=1.-smoothstep(.004,.027,width);
  float mould=(.4-cortex.r)*.88+(.49-pore.r)*.91;
  float folded=sin(6.28318*h)*(.058+.095*cortex.r)+sign(h)*rib*.21;
  vec2 bend=vec2(-.18*mid*sign(a)+.075*sign(a)*cos(6.283*h),folded);
  bend.x+=.048*crossVein*sign(stem*a);
  bend+=(pore.ba-vec2(.5))*.358+(cortex.ba-vec2(.5))*.29;
  vec3 norm=gradientNormal(normalize(orientation),tissue.xy,bend*fade);
  float glimmer=surfaceSun(site,normalize(orientation));
  vec3 base=ink.rgb*(1.08+1.12*mould+.061*sin(6.28*h))*(1.-.24*climate.x);
  base*=mix(vec3(.58,.88,1.31),vec3(1.17,1.21,.68),smoothstep(.21,.72,cortex.r));
  float fleck=smoothstep(.71,.81,.59*cortex.r+.57*pore.r);
  base=mix(base,vec3(.196,.065,.012),fleck*(.23+.72*x));
  base*=1.-.28*smoothstep(.79,.86,pore.r+edge*.11);
  vec3 sap=mix(vec3(.18,.24,.046),vec3(.51,.428,.079),pore.r);
  base=mix(base,sap,.136*pore.g+.095*cortex.g+.33*edge+.16*crossVein);
  base=mix(base,sap,.76*mid+.45*rib);
  vec3 rgb=foliage(base,norm,view,glimmer,.66+.33*skylight(site));
  float age=smoothstep(.87,1.,t)*smoothstep(.54,.65,cortex.r);
  rgb*=vec3(1.+age,1.-.52*age,1.-.71*age);
  float left=climate.x*smoothstep(-.19,.46,norm.y);
  float rubbed=smoothstep(.33,.56,pore.r+.49*(cortex.r-.51));
  left*=.59+.41*rubbed;
  vec3 refl=reflect(-view,norm);
  float lightwell=pow(max(0.,dot(refl,normalize(vec3(-.31,.84,-.46)))),23.);
  vec2 opening=site.xz*.39+refl.xz*(.41/(.34+max(0.,refl.y)));
  vec4 gap=pores(opening,width*13.);
  float catchLight=smoothstep(.45,.72,gap.r+.161*gap.g);
  rgb+=dome*left*(.29+1.05*catchLight)*(lightwell*(.085+.39*pore.r)+.048*pow(max(0.,refl.y),3.));
  rgb=awRainSkin(rgb,site,tissue.xy+vec2(.158,.33)*tissue.z,norm,view,vec3(0.,1.,0.),
    keyDir,beam*glimmer,dome*1.55,left);
  // Catch snow on the blade's slope. Cuticle normals can sparkle but
  // their sub-millimetre ridges do not support separate banks of snow.
  vec3 slope=normalize(orientation);
  float grain=clamp(1.37*cortex.r+1.22*pore.r-.73-.13*pore.g,.0,1.);
  float snow=powder(site,slope,grain);
  vec3 ice=(dome*(.31+.23*norm.y)+beam*.27*glimmer)*(.59+.57*pore.r+.19*grain);
  ice+=dome*.23*smoothstep(.72,.79,pore.r+.136*pore.g);
  gl_FragColor=vec4(mix(rgb*(1.-.86*snow*(1.-snow)),ice,snow),1.);
`+st,ut=Te+oe+`
uniform sampler2D patina;
// Approximate the second interface with an osculating sphere. Use the
// actual canopy transmission in both lobes, with finer leaf silhouettes
// from the shared grain texture. No additional scene capture.
vec3 clearing(vec3 ray){
  vec2 q=ray.xz/(abs(ray.y)+.41);
  float opening=skylight(site+vec3(q.x,1.3,q.y)*2.1);
  vec4 twig=textureLod(patina,q*.39+site.xz*.31,1.3);
  float gap=smoothstep(.33,.56,.85*twig.r+.11*twig.g+.19*opening);
  float above=smoothstep(-.44,.32,ray.y);
  vec3 land=vec3(.071,.13,.033)*dome*(.57+.64*twig.r);
  vec3 sky=mix(skyMist,dome,.57)*(.23+.88*gap+.67*above);
  return mix(land,sky,above*(.27+.73*gap));
}
void main(){
  vec3 view=normalize(eyePoint-site);
  vec3 n=normalize(orientation);
  n*=dot(view,n)<0.?-1.:1.;
  float lit=surfaceSun(site,n);
  vec3 interior=ink.rgb*(dome*.74+beam*(.17*lit));
  if(season.y>.5)interior*=vec3(2.07,.63,.24);
  vec3 r=reflect(-view,n);
  float mu=clamp(dot(n,view),0.,1.);
  float bend=sqrt(.4375+.5625*mu*mu);
  vec3 ray=-.75*view+n*(.75*mu-bend);
  vec3 outlet=normalize(n+2.*bend*ray);
  vec3 through=1.333333*ray+(mu-1.333333*bend)*outlet;
  float free=max(ink.a,tissue.z);
  float fresnel=awFresnel(mu);
  vec3 clear=clearing(through);
  vec3 under=mix(interior*.58+clear*.26,clear,.71*free);
  vec3 rgb=mix(under,clearing(r)*2.53,fresnel);
  rgb+=beam*lit*(1.9*pow(max(0.,dot(r,keyDir)),147.));
  rgb+=dome*(.34*pow(max(0.,r.y),8.)+.22*pow(max(0.,-r.y),9.));
  float window=pow(max(0.,dot(r,normalize(vec3(-.52,.68,.45)))),34.);
  float edge=pow(max(0.,dot(r,normalize(vec3(.34,-.79,.52)))),22.);
  rgb+=dome*(2.5*window+.49*edge);
  float rim=1.-mu;
  float mist=ink.a*(.07+.16*rim);
  gl_FragColor=vec4(mix(rgb,dome,mist),1.);
`+st,dt=Te+ve+ct+oe+`
void main(){
  vec3 n=normalize(orientation);
  vec3 view=normalize(eyePoint-site);
  float kind=ink.a;
  vec2 metric=tissue.xy;
  float width=length(fwidth(metric));
  vec4 patternCoarse=pores(metric*.68+vec2(tissue.z),width*.68);
  vec2 small=metric*vec2(7.8,5.3);
  vec4 flake=pores(small,width*7.8);
  vec3 base=ink.rgb;
  vec3 face=n*(dot(view,n)<0.?-1.:1.);
  float sun=surfaceSun(site,n);
  float wet=kind>.5&&kind<1.5?climate.x:climate.w;
  vec3 rgb=vec3(0.);
  float range=length(eyePoint-site);
  float nearDetail=1.-smoothstep(3.,16.,range);
  float pool=0.;
  float waxiness=0.;
  if(kind<.5){
    // Grain stretches along the branch. Anisotropic ridges break and
    // reconnect at two scales instead of repeating around the trunk.
    vec2 wood=metric*vec2(3.14,.61)+vec2(.122*tissue.z,.39*tissue.z);
    wood.x+=.45*patternCoarse.r+.066*flake.r;
    vec4 fibres=pores(wood,width*2.);
    vec4 seam=pores(wood*vec2(1.71,1.56)+vec2(fibres.r*.19,.22),width*3.1);
    float ridge=smoothstep(.28,.65,.76*fibres.r+.38*seam.r-.19*seam.g);
    float crack=smoothstep(.45,.7,.84*seam.g+.31*flake.g+.24*fibres.g);
    float treeBase=1.-smoothstep(.21,2.52,site.y);
    float spot=patternCoarse.r*.76+.36*seam.r+.32*flake.r+.176*treeBase+.068*n.y;
    float lichen=smoothstep(.871,1.008,spot+.066*flake.g);
    vec3 crust=mix(vec3(.258,.264,.198),vec3(.082,.154,.027),treeBase*.74+.26*flake.r);
    float seamDepth=.6*crack+.26*(1.-smoothstep(.26,.55,fibres.r));
    base*=vec3((.46+.91*ridge+.69*flake.r+.27*patternCoarse.r)*(1.-seamDepth));
    base=mix(base,crust*(.32+1.53*seam.r-.44*flake.g),lichen);
    vec3 tangent=normalize(vec3(face.z,0.,.0001-face.x));
    float relief=(fibres.b-.5)*1.48+(seam.b-.5)*1.19;
    face=normalize(face+tangent*relief+(vec3(flake.b,seam.a,flake.a)-vec3(.5))*.98);
    waxiness=(.28+.57*ridge)*(1.-.64*lichen)*(1.-.68*crack);
  }
  if(kind>2.5){
    vec4 dust=pores(2.4*small,width*16.);
    float grains=.22+patternCoarse.r*.91+flake.r*.81;
    float soft=clamp(1.3*patternCoarse.r+.57*dust.r-.51*flake.g-.22,.19,1.1);
    base*=grains*(.43+.75*dust.r+.41*flake.g);
    vec3 grit=vec3(dust.b,flake.b,dust.a)-vec3(.5);
    face=normalize(face+grit*.76);
    if(kind<3.5){
      float track=abs(site.x+1.23+1.13*sin(.51*site.z+.3));
      float margin=1.-smoothstep(.18,.95,track+.31*(patternCoarse.r-.5));
      float pore=smoothstep(.29,.72,patternCoarse.r+.33*flake.r-.16*dust.r);
      float compression=margin*pore;
      float tread=smoothstep(.1,.33,track)*(1.-smoothstep(.21,.6,track));
      float water=wet+.61*compression+.21*tread;
      pool=margin*smoothstep(1.24,1.64,water+.33*(dust.r-.5)-.24*flake.g);
      float moss=smoothstep(.31,.77,soft)*(.88-.86*margin);
      base=mix(base,vec3(.068,.137,.026)*grains*soft,moss);
      base*=(1.03-.47*compression)*(.61+.84*flake.r-.24*dust.g);
      face=normalize(mix(face,vec3(.0,1.,.0)+grit*.068,pool));
    }
    waxiness=mix(.09+.26*soft,1.02,pool);
  }
  float skyUp=clamp(face.y*.5+.5,0.,1.);
  float direct=max(0.,dot(face,keyDir));
  float canopyLight=skylight(site);
  float ao=(.65+.35*smoothstep(.0,1.54,site.y))*(.72+.57*canopyLight);
  float contact=kind>2.5&&kind<3.5?mix(groundLight(site,width),1.,.04+.56*climate.z):1.;
  ao*=contact;
  if(kind>.5&&kind<1.5){
    float edge=abs(chart.x-.5)*2.;
    float scale=1.-smoothstep(.0008,.0032,width);
    float twig=1.-smoothstep(.014,.093,edge);
    float cell=fract(10.2*chart.y-2.8*edge+1.2*edge*edge);
    float vein=1.-smoothstep(.012,.103,abs(cell-.5));
    float growth=.5+.5*sin(tissue.z*3.92);
    base*=mix(vec3(.74,.87,1.29),vec3(1.46,1.18,.74),growth);
    base*=.54+.74*patternCoarse.r+.59*flake.r+.39*twig+.25*vein*scale-.06*edge;
    base=mix(base,vec3(.224,.241,.069),scale*(.41*twig+.17*vein));
    waxiness=.53+.63*nearDetail;
    rgb=foliage(base,face,view,sun,ao);
  }else{
    float sideLight=.5+.5*dot(face,normalize(vec3(-.71,.56,-.44)));
    rgb=base*(dome*(.27+.54*skyUp+.46*sideLight)*ao+beam*sun*(.04+direct));
  }
  vec3 r=reflect(-view,face);
  float coat=wet;
  if(kind>1.5&&kind<2.5){
    float facing=clamp(dot(face,view),0.,1.);
    float velvet=.49+.51*sqrt(facing);
    if(season.x>.5)rgb*=vec3(.71,2.1,1.57);
    if(season.z>.5)rgb*=vec3(.81,.66,.82);
    vec4 skin=pores(metric*vec2(23.,31.)+vec2(tissue.z),width*17.);
    float freckle=smoothstep(.61,.77,skin.r+.28*skin.g);
    float colour=(.39+.32*patternCoarse.r+.71*flake.r+.24*skin.r)*(1.-.57*freckle);
    float bloom=pow(max(0.,dot(r,normalize(vec3(-.69,.75,.12)))),17.);
    float dew=pow(max(0.,dot(r,normalize(vec3(.29,.83,-.4)))),54.);
    coat=.29+.5*wet;
    waxiness=.64;
    rgb*=velvet*colour;
    float blush=smoothstep(.24,.83,chart.y+.26*(flake.r-.5));
    rgb+=base*dome*vec3(1.,1.24,.97)*(.37+.64*max(0.,face.y)+.37*(1.-facing));
    rgb*=mix(vec3(1.09,1.26,.91),vec3(.68,.53,.74),blush);
    rgb+=dome*(.16+.61*wet)*(bloom+.71*dew)*(.37+1.24*skin.r);
  }
  float openSky=smoothstep(.19,.89,r.y);
  float glare=pow(max(0.,dot(r,normalize(vec3(-.28,.762,-.549)))),10.);
  float reflection=.023+.41*pow(1.-clamp(dot(face,view),0.,1.),4.);
  vec3 sheen=dome*(contact*(openSky+1.39*glare)*reflection)+beam*(.31*sun*pow(max(0.,dot(keyDir,r)),55.));
  float eyeHeight=clamp(r.y,0.,1.);
  vec2 opening=site.xz+r.xz*(2.68/(.21+eyeHeight));
  vec4 screenLeaf=pores(opening*.29,width*1.5);
  float leafLight=smoothstep(.35,.68,screenLeaf.r+.146*screenLeaf.g);
  sheen*=waxiness*(.57+2.32*leafLight);
  vec3 gleam=skyMist*contact*(.16+1.84*leafLight)*(.37+.93*glare);
  rgb=mix(rgb,rgb*vec3(.81,.87,.91)+sheen*(.4+.68*canopyLight),coat);
  rgb=mix(rgb,gleam,pool*(.09+.37*smoothstep(0.,.82,1.-dot(view,face))));
  float droplets=kind>.5&&kind<2.5?wet*(1.-smoothstep(1.2,2.4,range)):0.;
  rgb=awRainSkin(rgb,site,metric+vec2(tissue.z),face,view,vec3(0.,1.,0.),
    keyDir,beam*sun,dome*1.24,droplets);
  float snowAmount=powder(site,n,.56*patternCoarse.r+.44*flake.r);
  vec3 ice=(dome*(.22+.44*skyUp)*ao+sun*beam*direct*.51)*(.49+.76*flake.r);
  rgb=mix(rgb,ice,snowAmount);
  gl_FragColor=vec4(rgb,1.);
`+st;async function ft(e,t,n=`high`){let r=new p,i=new p;r.name=`Woodland`,i.name=`Woodland precipitation`;let a=await w(t),o=Oe(t,r,a,n),s=new k,{meshes:c,groundVisibility:l}=ot(s,n),d={...o.u,patina:{value:N()},canopy:{value:xe(c)},groundVisibility:l},f=n===`high`?24:n===`medium`?14:8,m=await me(t,e=>He(e,d,f)),h=Ge(r,s,a(`chestnut`,lt,d),a(`rainPearl`,ut,d,!0),Y,n),g=a(`woodland`,dt,d);c.push(s.geometry());for(let e of c)r.add(new _(e,g));e.add(r);function v(e,t,n){h.update(e,t);let r=h.shells.visible;h.shells.visible=!1;try{o.update(e,n)}finally{h.shells.visible=r}}let y=new u,b={leaf:{focus:.471,aperture:.0086,maxRadius:32,exposure:.0048},grove:{focus:1.46,aperture:.0044,maxRadius:10,exposure:.0093}};function x(e){let n=b[e];return n.height=t.getDrawingBufferSize(y).y,n}function S(t,n=`leaf`,r={}){h.sync();let a=i.children.some(e=>e.visible&&e.children.some(e=>e.visible));m.render(e,t,{...b[n],particles:a?i:null,...r})}function C(e,t=`leaf`){m.air.invalidate(),t===`leaf`?(e.position.set(.007,1.383,0),e.rotation.set(-.017,0,0,`YXZ`)):(e.position.set(.296,.991,.793),e.rotation.set(.046,.254,0,`YXZ`)),T(e,t)}function T(e,t){e.near=.023,e.fov=t===`leaf`?Math.min(69,Math.max(24.5,29/e.aspect)):e.aspect<1?68:54,e.updateProjectionMatrix(),e.updateMatrixWorld()}function E(){r.removeFromParent(),o.dispose(),d.patina.value.dispose(),d.canopy.value.dispose(),l.value.dispose(),m.dispose();let e=new Set;for(let t of r.children)t.geometry.dispose(),e.add(t.material);for(let t of e)t.dispose()}let D={scene:i,seed:441,volume:{radius:6.3,above:4.15,below:1.7},dropDiameters:[.0011,.0032],rainDensity:n===`high`?5:n===`medium`?4:3,receiver:h.sim,ringAt:()=>!1};function O(){h.reset(),o.invalidate(),m.air.invalidate()}return{position:C,fit:T,frame:S,update:v,dispose:E,group:r,groundAt:Y,subject:h,sun:o,precipitation:D,reset:O,air:m.air,optics:x,surface:m.surface}}export{ft as createWoodland};