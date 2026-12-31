import{n as e}from"./preparation-D_NQNBFI.js";import{t}from"./solar-DWPO8Xz8.js";var n=52428.8,r=Object.freeze([.247,.685]),i=Object.freeze([.48,-.41]),a=Object.freeze([-152,-271,44]);function*o(e,t){if(!(e instanceof Uint8Array)||!Number.isInteger(t)||t<8||e.length!==t*t*4)throw RangeError(`Expected an RGBA8 weather map`);for(let n=0;n<t;n++){n&3||(yield);let r=n*t,i=(n+t-1)%t*t,a=(n+1)%t*t,o=(n+t-2)%t*t,s=(n+2)%t*t;for(let n=0;n<t;n++){let c=(n+t-1)%t,l=(n+1)%t,u=6*e[4*(r+n)]+4*(e[4*(r+c)]+e[4*(r+l)])+4*(e[4*(i+n)]+e[4*(a+n)])+2*(e[4*(i+c)]+e[4*(a+l)]+e[4*(i+l)]+e[4*(a+c)])+e[4*(o+c)]+e[4*(s+l)];e[4*(r+n)+3]=u+16>>5}}return e}function s(e,t,a,o){let s=e.width,c=e.data,l=((t+i[0]*a)/n+r[0])*s-.5,u=((o+i[1]*a)/n+r[1])*s-.5,d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f,h=d-s*Math.floor(d/s),g=f-s*Math.floor(f/s),_=4*h+3,v=h===s-1?3:_+4,y=4*s*g,b=g===s-1?0:y+4*s;return((c[y+_]*(1-p)+c[y+v]*p)*(1-m)+(c[b+_]*(1-p)+c[b+v]*p)*m)/255}function c(e,t,n,r,i,o){return s(e,t+r.x+a[0]-i*23,307+r.y+a[1],n+r.z+a[2]-o*23)}var l=.348,u=.611;function d(e){let t=Math.min(1,Math.max(0,(e-l)/.263));return t*t*(3-2*t)}var f=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},p=(e,t,n)=>{let r=e=>e-n*Math.floor((e+n*.5)/n),i=(e,t)=>f(r(e),r(t)),a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o;return s=s*s*(3-2*s),c=c*c*(3-2*c),(i(a,o)*(1-s)+i(a+1,o)*s)*(1-c)+(i(a,o+1)*(1-s)+i(a+1,o+1)*s)*c},m;function h(t){return m??=t??e(g())}function*g(){if(m)return m;let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){n===0&&(yield);let r=(n+.5)*32-8192,i=(t+.5)*32-8192,a=(t*512+n)*4;e[a]=Math.round(255*(p(r*77/16384,i*77/16384,77)*.7+p(r*158/16384+21,i*158/16384+21,158)*.3))}yield*o(e,512);for(let t=0;t<512;t++){t&3||(yield);for(let n=0;n<512;n++){let r=(t*512+n)*4,i=e[(t*512+(n+1&511))*4]-e[(t*512+(n+511&511))*4],a=e[((t+1&511)*512+n)*4]-e[((t+511&511)*512+n)*4];e[r+1]=Math.min(255,Math.max(0,128+i)),e[r+2]=Math.min(255,Math.max(0,128+a))}}return m??={width:512,height:512,data:e}}var _=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),v=(e,t)=>_(e)&&e>0&&Number.isFinite(Math.fround(t/e));function y(e){if(e===void 0)return null;let{x:t,z:n,width:r,depth:i}=e??{};if(!_(t)||!_(n)||!v(r,2)||!v(i,2))throw RangeError(`Expected cloudscape x, z and positive width and depth`);return Object.freeze({x:t,z:n,across:2/r,along:2/i})}function b(e,t){if(e==null)return null;if(typeof e!=`object`||Array.isArray(e))throw TypeError(`Expected a cloudscape`);let{bearing:n=0,spacing:r=320,verticalScale:i=1,development:a=.35,streets:o=.3,shelf:s=0,cirrus:c=.25,ripples:l=0,stratus:u=0,green:d=0}=e;if(!v(r,320))throw RangeError(`Expected positive cloud spacing in metres`);if(!Number.isFinite(i)||i<1||i>5)throw RangeError(`Expected a cloudscape verticalScale from 1 to 5`);let f=[a,o,s,c,l,u,d];if(!Number.isFinite(n)||f.some(e=>!Number.isFinite(e)||e<0||e>1))throw RangeError(`Invalid cloudscape direction or layer weight`);let p=n%360*Math.PI/180;return Object.freeze({originX:t.x,originZ:t.z,axisX:Math.cos(p),axisZ:Math.sin(p),spacing:r,verticalScale:i,development:a,streets:o,shelf:s,cirrus:c,ripples:l,stratus:u,green:d,shower:y(e.shower),opening:y(e.opening)})}function ee(e,t,n){let r=e.cloudscape,i=r.shower,a=t+(e.flow.x-r.originX)-i.x-e.windX*23,o=n+(e.flow.z-r.originZ)-i.z-e.windZ*23,s=(a*r.axisX+o*r.axisZ)*i.across,c=(a*r.axisZ-o*r.axisX)*i.along,l=Math.max(0,Math.min(1,(1-s*s-c*c)/.84));return l*l*(3-2*l)}function x({season:e,hour:t,day:n,weather:r},i){let a=Math.imul(i+1,73244475)^Math.imul(n+23,668265261)^Math.imul(e+1,295559667);a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035);let o=((a^a>>>16)>>>0)/4294967296;if(r===`storm`||r===`rain`||r===`snow`)return`cloudy`;if(r===`fog`)return t>=7&&t<=14?`clear`:`cloudy`;let s=t<8.5||t>21?[.19,.25,.49,.32][e]??.22:0;if(o<s)return`fog`;if(r!==`cloudy`)return`cloudy`;let c=[.36,.51,.49,.46][e]??.4,l=(o-s)/(1-s);return l<c?e===3?`snow`:e===0&&l<.11?`storm`:`rain`:l>.86?`clear`:`fair`}var S=e=>Math.min(1,Math.max(0,e)),C=.116,w=(e,t)=>e<0?0:Math.exp(-e/t);function T(e,t,n,r){let i=e>=-.116&&e<2.4&&t>0;if(r.age=i?e:2.4,r.leader=r.returnStroke=r.impact=r.afterglow=r.bolt=r.charge=0,!i)return r;let a=(n&1)==1,o=S((e+C)/C);if(r.leader=o*(.91+.09*o),e<0)return r.bolt=t*(.008+.041*o)*o,r.charge=t*.066*o*o,r;let s=e-(a?.143:.154),c=e-(a?.379:.307),l=w(e,.052)*1.41+w(s,.042)*(a?1.06:.86)+w(c,.064)*(a?.73:.32),u=w(e,.269)+.42*w(s,.19)+.53*w(c,.31);return r.returnStroke=S(l)*t,r.bolt=t*S(l+.117*u)*S((.96-e)*4),r.impact=t*S(1.38*w(e,.081)+.84*w(s,.068)+(a?.67:.29)*w(c,.108)),r.afterglow=t*S((1-Math.exp(-e*39))*.82*w(e,.47)+.19*w(s,.31)+.17*w(c,.41))*S((2.4-e)*1.8),r.charge=S(.71*r.returnStroke+.66*r.afterglow+.12*r.impact),r}function E(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function D(e,t){let n=0,r=1/0,i=!1,a={},o={};function s(t,i){let a=E(e+11*n+7);r=t+(i?1.8+a*2.7:7+a*14),o.time=1/0}function c(t,i){if(o.time===r)return;let a=e+11*n,s=2*Math.PI*E(a+1),c=420+1590*E(a+2);o.x=(i?.x??0)+c*Math.sin(s),o.z=(i?.z??0)-c*Math.cos(s),o.y=385+E(a+3)*197,o.strength=t.storm*(.62+.38*E(a+4)),o.time=r,o.id=t.flash.id+1}function l(l,u){let d=l.flash;if(l.storm<.15){l.charge=0,d.strength=0,i=!1,r=1/0,l.strike=null;return}i||=(s(l.time,!0),!0);let f=!1;for(;r<=l.time;)c(l,u),Object.assign(d,o),n++,s(r,!1),f=!0;let p=l.time>=r-C;p&&c(l,u);let m=p?o:d,h=l.time-m.time;if(h<2.4&&m.strength>0){l.strike=T(h,m.strength,m.id-1,a),a.source=m,a.id=m.id;let t=2*Math.PI*E(e+11*m.id+5);a.cloudX=m.x+m.y*.36*Math.sin(t),a.cloudZ=m.z+m.y*.36*Math.cos(t),l.charge=p?0:a.charge}else l.charge=0,l.strike=null;f&&l.time-d.time<1.8&&t&&t({...d})}return l.reset=()=>{i=!1,r=1/0},l}var O=e=>Math.max(0,Math.min(1,e));function k(e,t,n){let r=O((n-e)/(t-e));return r*r*(3-2*r)}var A=(e,t,n,r,i)=>k(e,t,i)-k(n,r,i);function j(e,t,n){let r=O((n-e)/(t-e));return(t-e)*r*r*r*(1-.5*r)+Math.max(0,n-t)}function M({duration:e=30,direction:t=217,seed:n=1,origin:r={x:0,z:0},span:i=3300}={}){if(![e,t,r?.x,r?.z,i].every(Number.isFinite)||!Number.isInteger(n)||e<8||e>3600||i<30)throw RangeError(`Expected a finite storm origin, bearing, integer seed, duration in [8,3600] and span >= 30 m`);r=Object.freeze({x:r.x,z:r.z}),t=(t%360+360)%360;let a=Math.sin(t*Math.PI/180),o=-Math.cos(t*Math.PI/180),s=(Math.imul(n,2654435769)>>>0)/4294967296*2*Math.PI,c=30/i;function l(t,n,i,s,c){return Object.freeze({time:t*e/30,x:r.x+n*a-i*o,y:s,z:r.z+n*o+i*a,strength:c})}let u=Object.freeze([l(9.56+.31*Math.sin(s),-775,887+135*Math.cos(s),394,.97),l(16.81+.42*Math.cos(s),-244,614+82*Math.sin(s),369,1)]);function d(t,n=r.x,i=r.z,l={}){if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))throw TypeError(`Expected finite seconds, x and z`);let d=O(t/e),f=30*d,p=n-r.x,m=i-r.z,h=(-o*p+a*m)*c,g=f-(a*p+o*m)*c+.61*Math.sin(h*.68+s)+.24*Math.sin(h*2.08-s),_=A(0,3,26,30,f),v=A(1,3.8,24,28,f),y=v*A(9,11.8,18.1,22.4,g),b=A(8.35,10.7,19.5,23,g),ee=Math.sin(g*2.38+h*1.41+s)+.46*Math.sin(g*4.8-h*3.1),x=_*O(.8*A(3.1,5,5.6,7.45,g)+b*(.7+.23*ee)),S=.32*x*Math.sin(g*1.51-h*2.2+s),C=6.2+10*b+15.2*x-4.5*A(6.7,7.5,8,8.9,g),w=A(2,9.75,18.8,24.3,f);l.elapsed=d*e,l.phase=f,l.progress=d,l.weight=_,l.originX=r.x,l.originZ=r.z,l.axisX=a,l.axisZ=o,l.twist=s,l.scale=c,l.local=g,l.gust=x,l.speed=C,l.windX=.45*C*(a*Math.cos(S)-o*Math.sin(S)),l.windZ=.45*C*(o*Math.cos(S)+a*Math.sin(S)),l.band=v,l.rain=y,l.spray=y*(.38+.62*x),l.storm=A(4,9.4,18,23,f),l.clouds=.42+.45*w-.074*A(21,24,26,30,f),l.fog=.012+.028*w+.085*y+.056*A(19,22,23,27,g),l.travel=(7*(j(0,3,f)-j(26,30,f))+14*(j(4,10,f)-j(19,25,f)))*e/30,l.coveredTime=(j(0,3,f)-j(26,30,f))*e/30,l.event=t>=u[1].time?1:t>=u[0].time?0:-1;let E=u[l.event+1],D=E&&t>=E.time-.116?l.event+1:l.event,k=u[D];l.source=k&&t-k.time<2.4?k:null;let M=D===1?204:-87;return l.cloudX=l.source?k.x+o*M:0,l.cloudZ=l.source?k.z+a*M:0,T(l.source?t-k.time:2.4,k?.strength??0,D,l)}return Object.freeze({duration:e,direction:t,origin:r,span:i,seed:n,events:u,sample:d})}function N(e,t,n){e?(t.set(e.axisX,e.axisZ,e.originX,e.originZ),n.set(e.phase,e.weight,e.twist,e.scale)):(t.set(0,0,0,0),n.set(0,0,0,0))}var P=`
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
`,F=P+`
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
}`,I=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),L=(e,t)=>e-t*Math.floor(e/t),R=(e,t,n)=>e+(t-e)*n,z=(e,t)=>-Math.expm1(-e/t),B=[`clouds`,`speed`,`rain`,`fog`,`snow`,`storm`];function V(...e){return Object.freeze(Object.fromEntries(B.map((t,n)=>[t,e[n]])))}var H=Object.freeze({clear:V(.06,2.1,0,0,0,0),fair:V(.42,4.6,0,0,0,0),cloudy:V(.77,5.1,0,.03,0,0),fog:V(.6,1.3,0,.89,0,0),drizzle:V(.74,3.8,.22,.16,0,0),rain:V(.92,7.3,.79,.15,0,0),storm:V(.98,13.2,1,.1,0,1),snow:V(.86,2.6,0,.21,.9,0)});function U(e){if(typeof e==`string`){if(!Object.hasOwn(H,e))throw RangeError(`Unknown weather preset: `+e);return H[e]}if(!e||typeof e!=`object`)throw TypeError(`Expected a preset or weather controls`);let t={};for(let n of Object.keys(e)){if(!B.includes(n))throw RangeError(`Unknown weather control: `+n);if(!Number.isFinite(e[n]))throw TypeError(`Expected a finite `+n);t[n]=I(e[n],0,n===`speed`?45:1)}return t}function W(e,t,n,r,i){return R(t,n,z(e,n>t?r:i))}function G({preset:e=`fair`,hour:n=17+40/60,day:r=225,latitude:i=39,north:a=0,season:o=0,direction:s=249,seed:l=0,timeScale:u=1,forecastEvery:f=0,localRain:p=!1,transition:m=3,flashes:g=!0,onLightning:_,stormFront:v=null,rainbow:y=0,cloudscape:S=null}={}){if(![n,r,i,a,o,s,l,u,f,m,y].every(Number.isFinite)||Math.abs(i)>90||!Number.isInteger(o)||o<0||o>3||y<0||y>1||m<0||u<0||f<0||f>0&&f<1)throw RangeError(`Invalid climate or time settings`);let C=p?h():null,w={...H.fair,...U(e)},T=typeof e==`string`?e:`custom`,E=0,O=s*Math.PI/180,k=D(l|0,_),A=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)/2147483648),j=A(l|0)*12672,M=A(Math.imul(l|0,587))*12672,N={...w,time:0,hour:L(n,24),day:1+L(r-1,365),season:o,rainbow:y,flow:{x:j,y:0,z:M},airTravel:0,windX:0,windZ:0,wind:0,sun:{},moon:{},horizon:{},tint:{},passage:null,strike:null,front:w.rain,charge:0,flash:{id:0,x:0,y:0,z:0,time:-2,strength:0},wetness:w.rain,leafWater:w.rain,fabric:w.rain,snowCover:w.snow};S!=null&&(N.cloudscape=b(S,N.flow));function P(){N.wind=I(N.speed/7.5,0,2),N.windX=.45*N.speed*Math.sin(O),N.windZ=-.45*N.speed*Math.cos(O)}let F=null,B=0,V=-1,G=!1,K={},q={},J={x:0,z:0};function Y(e,t){e.clouds=t.clouds,e.speed=t.speed,e.front=t.front,e.fog=t.fog,e.snow=t.snow,e.storm=t.storm}function X(e){if(e!==null&&(typeof e?.sample!=`function`||!Number.isFinite(e.duration)||e.duration<=0||!Array.isArray(e.events)))throw TypeError(`Expected a storm front or null`);return!e&&!F?N:(F&&Y(N,q),F=e,B=N.time,V=-1,G=!1,N.passage=N.strike=null,N.charge=0,N.flash.strength=0,k.reset(),e&&(Y(q,N),K.travel=K.coveredTime=0),$(0,J))}function te(e,t,n){Y(q,N);let r=K.travel,i=K.coveredTime,a=N.passage=F.sample(N.time+e-B,t?.x,t?.z,K),o=a.weight,s=a.travel-r,c=e>0?n*I((a.coveredTime-i)/e):0;if(N.airTravel+=(s-c)*.306,N.flow.x-=1.531*(s*a.axisX-c*Math.sin(O)),N.flow.z-=1.531*(s*a.axisZ+c*Math.cos(O)),N.flow.y=-.038*N.airTravel,N.speed=R(N.speed,a.speed,o),N.wind=I(N.speed/7.5,0,2),N.windX=R(N.windX,a.windX,o),N.windZ=R(N.windZ,a.windZ,o),N.front=R(N.front,a.band,o),N.rain=R(N.rain,a.rain,o),N.storm=R(N.storm,a.storm,o),N.snow*=1-o,N.clouds=R(N.clouds,a.clouds,o),N.fog=R(N.fog,a.fog,o),!g)a.bolt=a.charge=a.leader=a.returnStroke=a.impact=a.afterglow=0,a.source=null,N.strike=null;else{if(N.charge=a.charge,a.event>V){V=a.event;let e=F.events[a.event];Object.assign(N.flash,e,{time:B+e.time,id:N.flash.id+1}),G=!0}a.id=N.flash.id+ +(a.age<0),N.strike=a.source?a:null}}function Z(e,t){F&&Y(N,q);let n=m===0?1:z(e,m),r=m===0?1:z(e,m*1.35),i=e*w.speed+m*(N.speed-w.speed)*n;N.speed=R(N.speed,w.speed,n),N.airTravel+=i*.306,N.flow.x-=Math.sin(O)*i*1.531,N.flow.y=-.038*N.airTravel,N.flow.z+=Math.cos(O)*i*1.531,P(),N.front=R(N.front,w.rain,r),N.snow=R(N.snow,w.snow,r),N.storm=R(N.storm,w.storm,r),N.clouds=R(N.clouds,w.clouds,n),N.fog=R(N.fog,w.fog,n),N.rain=N.front*ne(t),F&&te(e,t,i);let a=1.28-.82*N.clouds;N.wetness=W(e,N.wetness,N.rain,4.4,39/a),N.fabric=W(e,N.fabric,N.rain,3.3,25/a),N.leafWater=W(e,N.leafWater,N.rain,1.45,12/a),N.snowCover=W(e,N.snowCover,N.snow,42,110/(a+N.rain*2.7)),N.time+=e;let o=N.hour+e*u/3600;N.day=1+L(N.day-1+Math.floor(o/24),365),N.hour=L(o,24),!F&&g&&k(N,t)}function Q(e,t){let n=N.time+e;for(;F&&N.time<n;){let e=B+F.duration,r=Math.min(e,n,N.time+.1);Z(r-N.time,t),N.time=r,r>=e-1e-9&&(F=null,N.passage=N.strike=null,N.charge=0,N.flash.strength=0,N.cloudscape?.shower&&(N.rain=N.front*ne(t)))}(e===0||N.time<n)&&Z(n-N.time,t)}function ne(e){return N.cloudscape?.shower&&!F?ee(N,e?.x??0,e?.z??0):C&&N.front>0?d(c(C,e?.x??0,e?.z??0,N.flow,N.windX,N.windZ)):1}function re(e,{immediate:t=!1}={}){let n=U(e);return Object.keys(n).length?(F&&X(null),ie(e,n,t)):N}function ie(e,n,r){return Object.assign(w,n),T=typeof e==`string`?e:`custom`,r&&(Object.assign(N,n),`rain`in n&&(N.front=n.rain),P(),(C||N.cloudscape?.shower)&&(N.rain=N.front*ne(J)),g&&N.storm<.15&&k(N),t(N,i,a)),N}function $(e,n){if(!Number.isFinite(e)||e<0||e>86400)throw RangeError(`dt must be 0 to 86400 seconds`);if(n&&(!Number.isFinite(n.x)||!Number.isFinite(n.z)))throw TypeError(`Expected observer.x and observer.z`);J.x=n?.x??0,J.z=n?.z??0;let r=N.time+e;for(;f>0&&(E+1)*f<=r;){Q((E+1)*f-N.time,n);let e=x({season:o,hour:N.hour,day:N.day,weather:T},++E+(l|0));ie(e,U(e),!1)}return Q(r-N.time,n),t(N,i,a),G&&(G=!1,F&&_&&N.time-N.flash.time<1.6&&_({...N.flash})),N}function ae(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite hour`);return N.hour=L(e,24),t(N,i,a),N}function oe(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite bearing`);O=L(e,360)*Math.PI/180,F||C||N.cloudscape?.shower?$(0,J):P()}return v===null?$(0):X(v),(C||N.cloudscape?.shower)&&(N.wetness=N.leafWater=N.fabric=N.rain),{state:N,set:re,setHour:ae,setDirection:oe,setStormFront:X,update:$,get stormFront(){return F},get preset(){return T}}}var K=`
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
`,q=`
uniform vec3 cloudAir;
uniform float cloudPath;
// Integrate light through the same gaps above the foothills and in front
// of the cloud base. The sun's shadow plane is also a light-space field
// for points in the air. Stop at the actual receiver, including tree hits.
vec3 sunWindow(vec3 ro,vec3 ray,float distance,float mu){
  if(cloudAir.r<.002||distance<=34.||mu<=.46)return vec3(0.);
  if(cloudPath>0.){
    // Sample one continuous light shaft up to the first receiver. Spacing
    // grows with depth, with a matching filter footprint in the sun atlas.
    float reach=min(2550.,distance);
    vec2 grid=sunGrid(ro);
    vec2 span=sunGrid(ro+ray*reach)-grid;
    float column=0.;
    float visibility=1.;
    for(int k=0;k<20;k++){
      float f=(float(k)+.5)/20.;
      float u=f*(.74+.26*f);
      float stepLength=(.74+.52*f)/20.;
      vec2 uv=grid+span*u;
      float blur=clamp(log2(max(1.,length(span)*stepLength*355.)),.29,2.95);
      float clear=1.-cloudShade(uv,blur);
      float scatter=1.-exp(-cloudPath*reach*stepLength);
      float valid=1.-smoothstep(.43,.50,max(abs(uv.x),abs(uv.y)));
      column+=visibility*scatter*clear*valid;
      visibility*=1.-scatter;
    }
    float phase=.14*pow(mu,4.)+.7*pow(mu,12.)+.29*pow(mu,85.);
    return cloudAir*column*phase*smoothstep(34.,130.,distance);
  }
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
`,J=1920,Y=`vec3(groundWind.x,0.,groundWind.y)*23.`,X=e=>`
vec2 rainAlongGround(vec2 cell){
  if(rainFront<.001||heightASL>=baseHeight)return vec2(0.);
  vec3 start=origin+flow+fieldBias+(baseHeight-heightASL)*skyAxis-(${Y});
  vec3 leg=(sunAcross*cell.x+cross(skyAxis,sunAcross)*cell.y)*${2*J}.;
  float sum=0.,body=0.;
  for(int j=0;j<7;j++){
    float u=(float(j)+.5)/7.;
    vec3 p=start+leg*u;
    vec4 field=textureLod(weatherFieldMap,weatherUV(p),0.);
    float core=rainCell(field.a);
    ${e?`if(showerCell.z>0.)core=showerSource(origin.xz+leg.xz*u-groundWind*23.);`:``}
    if(stormTiming.y>0.)core=mix(core,stormRain(origin.xz+leg.xz*u),stormTiming.y);
    vec2 wisps=cloudGrain(p/784.,.79);
    float streak=.36+.64*smoothstep(.22,.62,.65*wisps.g+.35*wisps.r);
    body=core*streak;
    sum+=body;
  }
  return vec2(body,1.-exp(-.000306*sum*length(leg)))*rainFront;
}
`,te=`
vec2 groundShower(vec3 leg){
  vec3 u=normalize(cloudAxisU);
  vec3 v=cross(vec3(0.,1.,0.),u);
  vec2 side=vec2(dot(leg,u),dot(leg,v));
  float m=length(side);
  vec2 uv=side*(.5/max(${J}.,m*1.013))+.5;
  return textureLod(cloudShadeMap,uv,.35).ba;
}
vec3 rainDistanceColour(vec3 horizon,float core,float air){
  return horizon*(vec3(.83,.848,.86)-vec3(.32,.288,.253)*core+.135*air);
}
`,Z=`
// Intersect the actual sloping rain column first. Sampling only the chord
// keeps narrow shafts continuous without tracing the entire horizon.
vec4 localShower(vec3 ray,float h,float mu,float reach){
  if(rainFront<.001||reach<1.||heightASL>=baseHeight)return vec4(0.);
  vec2 sweep=groundWind*23.;
  vec2 foot=origin.xz-sweep*(1.-heightASL/baseHeight);
  vec2 trail=ray.xz+sweep*(h/baseHeight);
  vec2 start=cellPoint(foot,showerCell);
  vec2 path=layerAxes(trail)*showerCell.zw;
  float a=max(1.e-12,dot(path,path));
  float b=dot(start,path);
  float disc=b*b-a*(dot(start,start)-1.);
  if(disc<=0.)return vec4(0.);
  float left=max(0.,(-b-sqrt(disc))/a);
  float right=min(reach,(-b+sqrt(disc))/a);
  if(h<-.00001)right=min(right,heightASL/-h);
  if(right<=left)return vec4(0.);
  float stride=(right-left)*.125;
  // Follow a band of drops back to the same part of the parent cell,
  // including when the view only clips its upper section. A column's
  // projected width thus survives integration along many metres of rain.
  float centre=max(0.,-b/a);
  vec2 root=layerAxes(foot+trail*centre+flow.xz);
  float altitude=clamp((heightASL+h*centre)/baseHeight,0.,1.);
  vec3 uvw=vec3(root.x*.00124,root.y*.00041,.34+.024*altitude);
  vec2 band=cloudGrain(uvw,.19);
  vec2 fineBand=cloudGrain(uvw*vec3(4.713,1.702,1.38)+.031*band.g,.61);
  float shafts=smoothstep(.11,.84,.38*band.g+.27*band.r+.21*fineBand.g+.14*fineBand.r);
  float depth=0.;
  float margin=0.;
  for(int j=0;j<8;j++){
    float d=left+(float(j)+.5)*stride;
    float fall=clamp(1.-(heightASL+h*d)/baseHeight,0.,1.);
    vec2 column=foot+trail*d;
    float core=showerSource(column);
    vec2 uv=layerAxes(column+flow.xz);
    vec3 q=vec3(uv*vec2(.00161,.00054),.37+.03*fall);
    vec2 curl=cloudGrain(q,.5);
    vec2 fine=cloudGrain(q*vec3(5.3,1.78,1.47)+.044*curl.r,1.);
    float streak=.59*curl.g+.23*curl.r+.18*fine.g;
    float broken=smoothstep(.22,.7,streak+.3*core-.27*fall);
    float humidity=smoothstep(-.17,.23,core+streak*.56-.56*fall);
    float top=(heightASL+h*d-baseHeight)/layerDepth;
    float density=core*(.31+.83*broken)*humidity*(1.-smoothstep(.0,.175,top));
    depth+=density;
    margin+=density*(1.-core);
  }
  float edge=margin/max(.001,depth);
  float wet=1.-exp(-depth*stride*rainFront*(.0037+.005*shafts));
  float lit=pow(max(0.,mu),5.);
  float elevation=dot(solarDir,skyAxis);
  float dusk=smoothstep(-.117,.04,elevation)*(1.-smoothstep(.067,.234,elevation));
  float gap=1.-shafts;
  float waterLight=.38+.39*edge+.24*gap+.36*(1.-altitude);
  float daylight=smoothstep(-.043,.39,elevation);
  vec3 mist=vec3(.078,.106,.159)*waterLight;
  mist+=vec3(.121,.16,.199)*(1.-lit)*(.67+.54*edge);
  // Forward scattering keeps a translucent silver foot beneath a cold
  // deck, even when the observer stands in the rain shadow.
  float silver=pow(max(0.,mu),14.)*daylight*(1.-.76*altitude);
  mist+=vec3(.274,.241,.179)*silver*(.71+.29*gap);
  vec3 warm=vec3(.091,.059,.053)+vec3(.42,.161,.064)*
    (.55*edge+.34*gap+.42*(1.-altitude));
  mist=mix(mist,warm,dusk*lit);
  mist*=1.-.31*smoothstep(.16,1.12,altitude);
  mist+=vec3(.165,.173,.18)*midCover*daylight*(.96-.42*altitude);
  mist*=mix(vec3(1.),vec3(.8,1.13,.86),greenCast);
  mist*=1.-.94*night;
  return vec4(mist,wet);
}
`,Q=`
vec3 showerLight(vec3 background,vec3 ray,float h,float mu,float reach,float clear){
  float wet=max(rainFront,.66*snowfall);
  if(wet<.001||reach<1.||heightASL>=baseHeight)return background;
  vec3 start=origin+flow+fieldBias;
  vec3 sweep=${Y};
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
`;export{i as S,n as _,q as a,l as b,H as c,P as d,N as f,g,h,te as i,M as l,b as m,Q as n,K as o,T as p,Z as r,G as s,X as t,F as u,a as v,r as x,u as y};