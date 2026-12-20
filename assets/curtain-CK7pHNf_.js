var e=52428.8,t=Object.freeze([.247,.685]),n=Object.freeze([.48,-.41]),r=Object.freeze([-152,-271,44]);function i(e,t){if(!(e instanceof Uint8Array)||!Number.isInteger(t)||t<8||e.length!==t*t*4)throw RangeError(`Expected an RGBA8 weather map`);for(let n=0;n<t;n++){let r=n*t,i=(n+t-1)%t*t,a=(n+1)%t*t,o=(n+t-2)%t*t,s=(n+2)%t*t;for(let n=0;n<t;n++){let c=(n+t-1)%t,l=(n+1)%t,u=6*e[4*(r+n)]+4*(e[4*(r+c)]+e[4*(r+l)])+4*(e[4*(i+n)]+e[4*(a+n)])+2*(e[4*(i+c)]+e[4*(a+l)]+e[4*(i+l)]+e[4*(a+c)])+e[4*(o+c)]+e[4*(s+l)];e[4*(r+n)+3]=u+16>>5}}return e}function a(r,i,a,o){let s=r.width,c=r.data,l=((i+n[0]*a)/e+t[0])*s-.5,u=((o+n[1]*a)/e+t[1])*s-.5,d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f,h=d-s*Math.floor(d/s),g=f-s*Math.floor(f/s),_=4*h+3,v=h===s-1?3:_+4,y=4*s*g,b=g===s-1?0:y+4*s;return((c[y+_]*(1-p)+c[y+v]*p)*(1-m)+(c[b+_]*(1-p)+c[b+v]*p)*m)/255}function o(e,t,n,i,o,s){return a(e,t+i.x+r[0]-o*23,307+i.y+r[1],n+i.z+r[2]-s*23)}var s=.348,c=.611;function l(e){let t=Math.min(1,Math.max(0,(e-s)/.263));return t*t*(3-2*t)}var u=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},d=(e,t,n)=>{let r=e=>e-n*Math.floor((e+n*.5)/n),i=(e,t)=>u(r(e),r(t)),a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o;return s=s*s*(3-2*s),c=c*c*(3-2*c),(i(a,o)*(1-s)+i(a+1,o)*s)*(1-c)+(i(a,o+1)*(1-s)+i(a+1,o+1)*s)*c},f;function p(){if(f)return f;let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(n+.5)*32-8192,i=(t+.5)*32-8192,a=(t*512+n)*4;e[a]=Math.round(255*(d(r*77/16384,i*77/16384,77)*.7+d(r*158/16384+21,i*158/16384+21,158)*.3))}i(e,512);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(t*512+n)*4,i=e[(t*512+(n+1&511))*4]-e[(t*512+(n+511&511))*4],a=e[((t+1&511)*512+n)*4]-e[((t+511&511)*512+n)*4];e[r+1]=Math.min(255,Math.max(0,128+i)),e[r+2]=Math.min(255,Math.max(0,128+a))}return f={width:512,height:512,data:e},f}var m=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),h=(e,t)=>m(e)&&e>0&&Number.isFinite(Math.fround(t/e));function g(e){if(e===void 0)return null;let{x:t,z:n,width:r,depth:i}=e??{};if(!m(t)||!m(n)||!h(r,2)||!h(i,2))throw RangeError(`Expected cloudscape x, z and positive width and depth`);return Object.freeze({x:t,z:n,across:2/r,along:2/i})}function _(e,t){if(e==null)return null;if(typeof e!=`object`||Array.isArray(e))throw TypeError(`Expected a cloudscape`);let{bearing:n=0,spacing:r=320,development:i=.35,streets:a=.3,shelf:o=0,cirrus:s=.25,ripples:c=0,stratus:l=0}=e;if(!h(r,320))throw RangeError(`Expected positive cloud spacing in metres`);let u=[i,a,o,s,c,l];if(!Number.isFinite(n)||u.some(e=>!Number.isFinite(e)||e<0||e>1))throw RangeError(`Invalid cloudscape direction or layer weight`);let d=n%360*Math.PI/180;return Object.freeze({originX:t.x,originZ:t.z,axisX:Math.cos(d),axisZ:Math.sin(d),spacing:r,development:i,streets:a,shelf:o,cirrus:s,ripples:c,stratus:l,shower:g(e.shower),opening:g(e.opening)})}function v(e,t,n){let r=e.cloudscape,i=r.shower,a=t+(e.flow.x-r.originX)-i.x-e.windX*23,o=n+(e.flow.z-r.originZ)-i.z-e.windZ*23,s=(a*r.axisX+o*r.axisZ)*i.across,c=(a*r.axisZ-o*r.axisX)*i.along,l=Math.max(0,Math.min(1,(1-s*s-c*c)/.84));return l*l*(3-2*l)}function y({season:e,hour:t,day:n,weather:r},i){let a=Math.imul(i+1,73244475)^Math.imul(n+23,668265261)^Math.imul(e+1,295559667);a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035);let o=((a^a>>>16)>>>0)/4294967296;if(r===`storm`||r===`rain`||r===`snow`)return`cloudy`;if(r===`fog`)return t>=7&&t<=14?`clear`:`cloudy`;let s=t<8.5||t>21?[.19,.25,.49,.32][e]??.22:0;if(o<s)return`fog`;if(r!==`cloudy`)return`cloudy`;let c=[.36,.51,.49,.46][e]??.4,l=(o-s)/(1-s);return l<c?e===3?`snow`:e===0&&l<.11?`storm`:`rain`:l>.86?`clear`:`fair`}var b=6360,x=6460,S=[.005802,.013558,.0331],C=[65e-5,.001881,85e-6],w=.003996,T=.00444,E=e=>e*e,D=e=>Math.max(0,Math.min(1,e));function O(e){return[Math.exp(-e/8),Math.exp(-e/1.2),Math.max(0,1-Math.abs(e-25)/15)]}function k(e,t){let n=x*x-e*e,r=e*t;return Math.sqrt(r*r+n)-r}function ee(e,t,n){return Math.sqrt(e*e+n*(n+2*e*t))-b}function te(e){return Math.sqrt(1-E(b/e))}function A(e,t,n=64){let r=b+e;if(t<-te(r))return[0,0,0];let i=k(r,t),a=Math.max(0,-t*r),o=0,s=0,c=0;function l(e,l){if(e<=0)return;let u=Math.ceil(n*e/i);for(let n=0;n<u;n++){let i=e*(2*n+1)/(u*u),d=a+l*(e*E(n/u)+i*.5),[f,p,m]=O(ee(r,t,d));o+=f*i,s+=p*i,c+=m*i}}return l(a,-1),l(i-a,1),S.map((e,t)=>Math.exp(-o*e-s*T-c*C[t]))}var j;function M(e,t){if(!j){j=new Float32Array(82);for(let e=0;e<41;e++){let[t,n,r]=A(.42,E(e/40),96);j[e*2]=n/t,j[e*2+1]=r/t}}let n=Math.sqrt(D(t))*40,r=Math.min(39,Math.floor(n)),i=r*2,a=n-r;return e.r=1,e.g=j[i]*(1-a)+j[i+2]*a,e.b=j[i+1]*(1-a)+j[i+3]*a,e}function N(e,t){let n=[],r=k(b,e),i=[1,1,1];for(let a=0;a<t;a++){let o=r*(2*a+1)/(t*t),s=r*E(a/t)+o*.5,c=ee(b,e,s),[l,u,d]=O(c),f={height:c,t:s,ratio:1/(c+b),shadow:-te(c+b),source:[]};for(let e=0;e<3;e++){let t=l*S[e],n=t+u*T+d*C[e],r=-Math.expm1(-o*n),a=i[e]*r/n;f.source.push(t*a,u*w*a),i[e]*=1-r}n.push(f)}return n}function P(e){for(let t of e){t.grid=new Float64Array(294),t.scale=9216/(1-t.shadow);for(let e=0;e<=96;e++){let n=e*e/t.scale+t.shadow;t.grid.set(A(t.height,n,48),3*e)}}}function F(e,t,n){let r=3*(1+n*n)/(16*Math.PI),i=.78,a=r*2*(1-i*i)/(2.6084*(1.6084-2*i*n)**1.5),o=[0,0,0];for(let i of e){let e=(b*t+i.t*n)*i.ratio;if(e<i.shadow)continue;let s=i.source;if(i.grid){let t=Math.sqrt((e-i.shadow)*i.scale),n=Math.floor(t),c=t-n,l=1-c;for(let e=0;e<3;e++){let t=3*n+e;o[e]+=(l*i.grid[t]+c*i.grid[t+3])*(s[2*e]*r+s[2*e+1]*a)}}else{let t=A(i.height,e,128);for(let e=0;e<3;e++)o[e]+=t[e]*(s[2*e]*r+s[2*e+1]*a)}}return o}var I=(e,t,n)=>e*t+Math.sqrt(Math.max(0,(1-e*e)*(1-t*t)))*n,L=Object.freeze({view:40,sun:45,back:16,below:12,range:.5});function R(){let{view:e,sun:t,back:n,below:r,range:i}=L,a=new Uint8Array(e*t*n*4);for(let o=0;o<e;o++){let s=E(o/(e-1)),c=N(s,40);P(c);for(let l=0;l<t;l++){let u=(l-r)/(t-r-1),d=u*Math.abs(u);for(let r=0;r<n;r++){let u=1-2*E(r/(n-1)),f=4*(o+e*(l+t*r)),p=F(c,d,I(s,d,u));for(let e=0;e<3;e++)a[f+e]=Math.round(255*Math.cbrt(D(p[e]/i)));a[f+3]=255}}}return a}var z=Math.PI/180,B=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function ne(e,t=225,n=39,r=0,i={}){let a=23.44*z*Math.sin(2*Math.PI*(t-81)/365),o=n*z,s=(e-12)*Math.PI/12,c=r*z,l=-Math.cos(a)*Math.sin(s),u=Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.sin(o)*Math.cos(s);return i.x=Math.cos(c)*l+Math.sin(c)*u,i.z=Math.sin(c)*l-Math.cos(c)*u,i.y=Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(o)*Math.cos(s),i}function re(e,t,n){let r=ne(e.hour,e.day,t,n,e.sun);ne(e.hour+11.47,e.day+172,t,n,e.moon);let i=1-B(-.19,.051,r.y),a=(1-B(.055,.52,r.y))*B(-.175,.017,r.y),o=B(-.053,.104,r.y),s=B(-.01,.22,e.moon.y)*i,c=B(.52,.98,e.clouds);e.night=i,e.sunset=a,e.daylight=o,e.moonlight=s,M(e.tint,r.y);let l=1-(1-c*.63)*(1-e.fog)*(1-.59*e.rain)*(1-.42*e.snow),u=1-.46*e.rain-.23*e.storm+.23*e.snow,d=(1-i)*u,f=d*(.6-.15*c),{horizon:p}=e;if(p.r=.009+d*(.232+.331*a)*(1-l)+f*l*.934,p.g=.015+d*(.356+.001*a)*(1-l)+f*l,p.b=.037+d*(.631-.247*a)*(1-l)+f*l*1.091,e.sunlight=o*(1-.82*c)*(1-.88*e.rain)*(1-.77*e.snow)*(1-.92*e.fog),e.ambient=.065+.51*(1-i)*(.82+.18*o)*u,e.cloudscape&&!e.passage){let t=e.cloudscape.shelf*B(.28,.74,e.clouds),n=1-(1-(1-.85*t)*(.33+.67*B(-.04,.23,r.y)))*(1-i);p.r*=n,p.g*=n,p.b*=n,e.ambient*=n;let a=e.cloudscape.stratus*Math.min(1,e.clouds/.15);e.sunlight*=B(-.029,.146,r.y)*Math.exp(-2.36*a),e.ambient+=.082*a*o*(1-t)}}var V=e=>Math.min(1,Math.max(0,e)),H=.116,U=(e,t)=>e<0?0:Math.exp(-e/t);function ie(e,t,n,r){let i=e>=-.116&&e<2.4&&t>0;if(r.age=i?e:2.4,r.leader=r.returnStroke=r.impact=r.afterglow=r.bolt=r.charge=0,!i)return r;let a=(n&1)==1,o=V((e+H)/H);if(r.leader=o*(.91+.09*o),e<0)return r.bolt=t*(.008+.041*o)*o,r.charge=t*.066*o*o,r;let s=e-(a?.143:.154),c=e-(a?.379:.307),l=U(e,.052)*1.41+U(s,.042)*(a?1.06:.86)+U(c,.064)*(a?.73:.32),u=U(e,.269)+.42*U(s,.19)+.53*U(c,.31);return r.returnStroke=V(l)*t,r.bolt=t*V(l+.117*u)*V((.96-e)*4),r.impact=t*V(1.38*U(e,.081)+.84*U(s,.068)+(a?.67:.29)*U(c,.108)),r.afterglow=t*V((1-Math.exp(-e*39))*.82*U(e,.47)+.19*U(s,.31)+.17*U(c,.41))*V((2.4-e)*1.8),r.charge=V(.71*r.returnStroke+.66*r.afterglow+.12*r.impact),r}function W(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function ae(e,t){let n=0,r=1/0,i=!1,a={},o={};function s(t,i){let a=W(e+11*n+7);r=t+(i?1.8+a*2.7:7+a*14),o.time=1/0}function c(t,i){if(o.time===r)return;let a=e+11*n,s=2*Math.PI*W(a+1),c=420+1590*W(a+2);o.x=(i?.x??0)+c*Math.sin(s),o.z=(i?.z??0)-c*Math.cos(s),o.y=385+W(a+3)*197,o.strength=t.storm*(.62+.38*W(a+4)),o.time=r,o.id=t.flash.id+1}function l(l,u){let d=l.flash;if(l.storm<.15){l.charge=0,d.strength=0,i=!1,r=1/0,l.strike=null;return}i||=(s(l.time,!0),!0);let f=!1;for(;r<=l.time;)c(l,u),Object.assign(d,o),n++,s(r,!1),f=!0;let p=l.time>=r-H;p&&c(l,u);let m=p?o:d,h=l.time-m.time;if(h<2.4&&m.strength>0){l.strike=ie(h,m.strength,m.id-1,a),a.source=m,a.id=m.id;let t=2*Math.PI*W(e+11*m.id+5);a.cloudX=m.x+m.y*.36*Math.sin(t),a.cloudZ=m.z+m.y*.36*Math.cos(t),l.charge=p?0:a.charge}else l.charge=0,l.strike=null;f&&l.time-d.time<1.8&&t&&t({...d})}return l.reset=()=>{i=!1,r=1/0},l}var G=e=>Math.max(0,Math.min(1,e));function oe(e,t,n){let r=G((n-e)/(t-e));return r*r*(3-2*r)}var K=(e,t,n,r,i)=>oe(e,t,i)-oe(n,r,i);function q(e,t,n){let r=G((n-e)/(t-e));return(t-e)*r*r*r*(1-.5*r)+Math.max(0,n-t)}function se({duration:e=30,direction:t=217,seed:n=1,origin:r={x:0,z:0},span:i=3300}={}){if(![e,t,r?.x,r?.z,i].every(Number.isFinite)||!Number.isInteger(n)||e<8||e>3600||i<30)throw RangeError(`Expected a finite storm origin, bearing, integer seed, duration in [8,3600] and span >= 30 m`);r=Object.freeze({x:r.x,z:r.z}),t=(t%360+360)%360;let a=Math.sin(t*Math.PI/180),o=-Math.cos(t*Math.PI/180),s=(Math.imul(n,2654435769)>>>0)/4294967296*2*Math.PI,c=30/i;function l(t,n,i,s,c){return Object.freeze({time:t*e/30,x:r.x+n*a-i*o,y:s,z:r.z+n*o+i*a,strength:c})}let u=Object.freeze([l(9.56+.31*Math.sin(s),-775,887+135*Math.cos(s),394,.97),l(16.81+.42*Math.cos(s),-244,614+82*Math.sin(s),369,1)]);function d(t,n=r.x,i=r.z,l={}){if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))throw TypeError(`Expected finite seconds, x and z`);let d=G(t/e),f=30*d,p=n-r.x,m=i-r.z,h=(-o*p+a*m)*c,g=f-(a*p+o*m)*c+.61*Math.sin(h*.68+s)+.24*Math.sin(h*2.08-s),_=K(0,3,26,30,f),v=K(1,3.8,24,28,f),y=v*K(9,11.8,18.1,22.4,g),b=K(8.35,10.7,19.5,23,g),x=Math.sin(g*2.38+h*1.41+s)+.46*Math.sin(g*4.8-h*3.1),S=_*G(.8*K(3.1,5,5.6,7.45,g)+b*(.7+.23*x)),C=.32*S*Math.sin(g*1.51-h*2.2+s),w=6.2+10*b+15.2*S-4.5*K(6.7,7.5,8,8.9,g),T=K(2,9.75,18.8,24.3,f);l.elapsed=d*e,l.phase=f,l.progress=d,l.weight=_,l.originX=r.x,l.originZ=r.z,l.axisX=a,l.axisZ=o,l.twist=s,l.scale=c,l.local=g,l.gust=S,l.speed=w,l.windX=.45*w*(a*Math.cos(C)-o*Math.sin(C)),l.windZ=.45*w*(o*Math.cos(C)+a*Math.sin(C)),l.band=v,l.rain=y,l.spray=y*(.38+.62*S),l.storm=K(4,9.4,18,23,f),l.clouds=.42+.45*T-.074*K(21,24,26,30,f),l.fog=.012+.028*T+.085*y+.056*K(19,22,23,27,g),l.travel=(7*(q(0,3,f)-q(26,30,f))+14*(q(4,10,f)-q(19,25,f)))*e/30,l.coveredTime=(q(0,3,f)-q(26,30,f))*e/30,l.event=t>=u[1].time?1:t>=u[0].time?0:-1;let E=u[l.event+1],D=E&&t>=E.time-.116?l.event+1:l.event,O=u[D];l.source=O&&t-O.time<2.4?O:null;let k=D===1?204:-87;return l.cloudX=l.source?O.x+o*k:0,l.cloudZ=l.source?O.z+a*k:0,ie(l.source?t-O.time:2.4,O?.strength??0,D,l)}return Object.freeze({duration:e,direction:t,origin:r,span:i,seed:n,events:u,sample:d})}function ce(e,t,n){e?(t.set(e.axisX,e.axisZ,e.originX,e.originZ),n.set(e.phase,e.weight,e.twist,e.scale)):(t.set(0,0,0,0),n.set(0,0,0,0))}var le=`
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
`,ue=le+`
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
}`,J=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Y=(e,t)=>e-t*Math.floor(e/t),X=(e,t,n)=>e+(t-e)*n,de=(e,t)=>-Math.expm1(-e/t),fe=[`clouds`,`speed`,`rain`,`fog`,`snow`,`storm`];function Z(...e){return Object.freeze(Object.fromEntries(fe.map((t,n)=>[t,e[n]])))}var Q=Object.freeze({clear:Z(.06,2.1,0,0,0,0),fair:Z(.42,4.6,0,0,0,0),cloudy:Z(.77,5.1,0,.03,0,0),fog:Z(.6,1.3,0,.89,0,0),drizzle:Z(.74,3.8,.22,.16,0,0),rain:Z(.92,7.3,.79,.15,0,0),storm:Z(.98,13.2,1,.1,0,1),snow:Z(.86,2.6,0,.21,.9,0)});function pe(e){if(typeof e==`string`){if(!Object.hasOwn(Q,e))throw RangeError(`Unknown weather preset: `+e);return Q[e]}if(!e||typeof e!=`object`)throw TypeError(`Expected a preset or weather controls`);let t={};for(let n of Object.keys(e)){if(!fe.includes(n))throw RangeError(`Unknown weather control: `+n);if(!Number.isFinite(e[n]))throw TypeError(`Expected a finite `+n);t[n]=J(e[n],0,n===`speed`?45:1)}return t}function $(e,t,n,r,i){return X(t,n,de(e,n>t?r:i))}function me({preset:e=`fair`,hour:t=17+40/60,day:n=225,latitude:r=39,north:i=0,season:a=0,direction:s=249,seed:c=0,timeScale:u=1,forecastEvery:d=0,localRain:f=!1,transition:m=3,flashes:h=!0,onLightning:g,stormFront:b=null,rainbow:x=0,cloudscape:S=null}={}){if(![t,n,r,i,a,s,c,u,d,m,x].every(Number.isFinite)||Math.abs(r)>90||!Number.isInteger(a)||a<0||a>3||x<0||x>1||m<0||u<0||d<0||d>0&&d<1)throw RangeError(`Invalid climate or time settings`);let C=f?p():null,w={...Q.fair,...pe(e)},T=typeof e==`string`?e:`custom`,E=0,D=s*Math.PI/180,O=ae(c|0,g),k=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)/2147483648),ee=k(c|0)*12672,te=k(Math.imul(c|0,587))*12672,A={...w,time:0,hour:Y(t,24),day:1+Y(n-1,365),season:a,rainbow:x,flow:{x:ee,y:0,z:te},airTravel:0,windX:0,windZ:0,wind:0,sun:{},moon:{},horizon:{},tint:{},passage:null,strike:null,front:w.rain,charge:0,flash:{id:0,x:0,y:0,z:0,time:-2,strength:0},wetness:w.rain,leafWater:w.rain,fabric:w.rain,snowCover:w.snow};S!=null&&(A.cloudscape=_(S,A.flow));function j(){A.wind=J(A.speed/7.5,0,2),A.windX=.45*A.speed*Math.sin(D),A.windZ=-.45*A.speed*Math.cos(D)}let M=null,N=0,P=-1,F=!1,I={},L={},R={x:0,z:0};function z(e,t){e.clouds=t.clouds,e.speed=t.speed,e.front=t.front,e.fog=t.fog,e.snow=t.snow,e.storm=t.storm}function B(e){if(e!==null&&(typeof e?.sample!=`function`||!Number.isFinite(e.duration)||e.duration<=0||!Array.isArray(e.events)))throw TypeError(`Expected a storm front or null`);return!e&&!M?A:(M&&z(A,L),M=e,N=A.time,P=-1,F=!1,A.passage=A.strike=null,A.charge=0,A.flash.strength=0,O.reset(),e&&(z(L,A),I.travel=I.coveredTime=0),G(0,R))}function ne(e,t,n){z(L,A);let r=I.travel,i=I.coveredTime,a=A.passage=M.sample(A.time+e-N,t?.x,t?.z,I),o=a.weight,s=a.travel-r,c=e>0?n*J((a.coveredTime-i)/e):0;if(A.airTravel+=(s-c)*.306,A.flow.x-=1.531*(s*a.axisX-c*Math.sin(D)),A.flow.z-=1.531*(s*a.axisZ+c*Math.cos(D)),A.flow.y=-.038*A.airTravel,A.speed=X(A.speed,a.speed,o),A.wind=J(A.speed/7.5,0,2),A.windX=X(A.windX,a.windX,o),A.windZ=X(A.windZ,a.windZ,o),A.front=X(A.front,a.band,o),A.rain=X(A.rain,a.rain,o),A.storm=X(A.storm,a.storm,o),A.snow*=1-o,A.clouds=X(A.clouds,a.clouds,o),A.fog=X(A.fog,a.fog,o),!h)a.bolt=a.charge=a.leader=a.returnStroke=a.impact=a.afterglow=0,a.source=null,A.strike=null;else{if(A.charge=a.charge,a.event>P){P=a.event;let e=M.events[a.event];Object.assign(A.flash,e,{time:N+e.time,id:A.flash.id+1}),F=!0}a.id=A.flash.id+ +(a.age<0),A.strike=a.source?a:null}}function V(e,t){M&&z(A,L);let n=m===0?1:de(e,m),r=m===0?1:de(e,m*1.35),i=e*w.speed+m*(A.speed-w.speed)*n;A.speed=X(A.speed,w.speed,n),A.airTravel+=i*.306,A.flow.x-=Math.sin(D)*i*1.531,A.flow.y=-.038*A.airTravel,A.flow.z+=Math.cos(D)*i*1.531,j(),A.front=X(A.front,w.rain,r),A.snow=X(A.snow,w.snow,r),A.storm=X(A.storm,w.storm,r),A.clouds=X(A.clouds,w.clouds,n),A.fog=X(A.fog,w.fog,n),A.rain=A.front*U(t),M&&ne(e,t,i);let a=1.28-.82*A.clouds;A.wetness=$(e,A.wetness,A.rain,4.4,39/a),A.fabric=$(e,A.fabric,A.rain,3.3,25/a),A.leafWater=$(e,A.leafWater,A.rain,1.45,12/a),A.snowCover=$(e,A.snowCover,A.snow,42,110/(a+A.rain*2.7)),A.time+=e;let o=A.hour+e*u/3600;A.day=1+Y(A.day-1+Math.floor(o/24),365),A.hour=Y(o,24),!M&&h&&O(A,t)}function H(e,t){let n=A.time+e;for(;M&&A.time<n;){let e=N+M.duration,r=Math.min(e,n,A.time+.1);V(r-A.time,t),A.time=r,r>=e-1e-9&&(M=null,A.passage=A.strike=null,A.charge=0,A.flash.strength=0,A.cloudscape?.shower&&(A.rain=A.front*U(t)))}(e===0||A.time<n)&&V(n-A.time,t)}function U(e){return A.cloudscape?.shower&&!M?v(A,e?.x??0,e?.z??0):C&&A.front>0?l(o(C,e?.x??0,e?.z??0,A.flow,A.windX,A.windZ)):1}function ie(e,{immediate:t=!1}={}){let n=pe(e);return M&&B(null),W(e,n,t)}function W(e,t,n){return Object.assign(w,t),T=typeof e==`string`?e:`custom`,n&&(Object.assign(A,t),`rain`in t&&(A.front=t.rain),j(),A.cloudscape?.shower&&(A.rain=A.front*U(R)),h&&A.storm<.15&&O(A),re(A,r,i)),A}function G(e,t){if(!Number.isFinite(e)||e<0||e>86400)throw RangeError(`dt must be 0 to 86400 seconds`);if(t&&(!Number.isFinite(t.x)||!Number.isFinite(t.z)))throw TypeError(`Expected observer.x and observer.z`);R.x=t?.x??0,R.z=t?.z??0;let n=A.time+e;for(;d>0&&(E+1)*d<=n;){H((E+1)*d-A.time,t);let e=y({season:a,hour:A.hour,day:A.day,weather:T},++E+(c|0));W(e,pe(e),!1)}return H(n-A.time,t),re(A,r,i),F&&(F=!1,M&&g&&A.time-A.flash.time<1.6&&g({...A.flash})),A}function oe(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite hour`);return A.hour=Y(e,24),re(A,r,i),A}function K(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite bearing`);D=Y(e,360)*Math.PI/180,M||A.cloudscape?.shower?G(0,R):j()}return b===null?G(0):B(b),A.cloudscape?.shower&&(A.wetness=A.leafWater=A.fabric=A.rain),{state:A,set:ie,setHour:oe,setDirection:K,setStormFront:B,update:G,get stormFront(){return M},get preset(){return T}}}var he=`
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
`,ge=`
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
`,_e=1920,ve=`vec3(groundWind.x,0.,groundWind.y)*23.`,ye=e=>`
vec2 rainAlongGround(vec2 cell){
  if(rainFront<.001||heightASL>=baseHeight)return vec2(0.);
  vec3 start=origin+flow+fieldBias+(baseHeight-heightASL)*skyAxis-(${ve});
  vec3 leg=(sunAcross*cell.x+cross(skyAxis,sunAcross)*cell.y)*${2*_e}.;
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
`,be=`
vec2 groundShower(vec3 leg){
  vec3 u=normalize(cloudAxisU);
  vec3 v=cross(vec3(0.,1.,0.),u);
  vec2 side=vec2(dot(leg,u),dot(leg,v));
  float m=length(side);
  vec2 uv=side*(.5/max(${_e}.,m*1.013))+.5;
  return textureLod(cloudShadeMap,uv,.35).ba;
}
vec3 rainDistanceColour(vec3 horizon,float core,float air){
  return horizon*(vec3(.83,.848,.86)-vec3(.32,.288,.253)*core+.135*air);
}
`,xe=`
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
  mist*=1.-.94*night;
  return vec4(mist,wet);
}
`,Se=`
vec3 showerLight(vec3 background,vec3 ray,float h,float mu,float reach,float clear){
  float wet=max(rainFront,.66*snowfall);
  if(wet<.001||reach<1.||heightASL>=baseHeight)return background;
  vec3 start=origin+flow+fieldBias;
  vec3 sweep=${ve};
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
`;export{n as S,e as _,ge as a,s as b,Q as c,le as d,ce as f,p as g,A as h,be as i,se as l,R as m,Se as n,he as o,L as p,xe as r,me as s,ye as t,ue as u,r as v,t as x,c as y};