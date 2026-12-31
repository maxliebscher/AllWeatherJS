const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gpu-CS-U9tC4.js","./three.core-BkCwB-2w.js","./three.webgpu-JlT9n-Db.js","./three.tsl-DNG-aDn0.js","./assemble-T54KzWWl.js","./volume-DCzkZKyU.js","./preparation-D_NQNBFI.js"])))=>i.map(i=>d[i]);
import{Co as e,Dr as t,Fs as n,Gi as r,Is as i,Jr as a,Kr as o,Mt as s,Nn as c,No as l,Ps as u,Pt as d,So as f,Us as p,Yr as m,Zi as h,Zr as g,ba as _,do as v,eo as y,et as b,jr as x,mn as S,oo as C,pi as w}from"./three.core-BkCwB-2w.js";import{t as T}from"./preload-helper-HclGiUj8.js";import{n as E,r as D,t as O}from"./preparation-D_NQNBFI.js";import{S as k,_ as A,a as j,b as M,d as N,f as P,g as F,h as I,i as L,n as R,o as z,r as B,t as V,v as H,x as U,y as ee}from"./curtain-Bl2RvArP.js";import{n as te,t as W}from"./solar-air-Bjd3jApp.js";import{i as ne,n as re,r as ie,t as ae}from"./volume-DCzkZKyU.js";import{a as oe,c as se,i as ce,o as le,s as ue,t as de}from"./atmosphere-CPVjOQJP.js";var G=1500;function K(e,t){let n=e^Math.imul(t+1,2654435761);return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function q(e,t){return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function J(e,t,n,r,i,a,o){if(n-t<2)return;let s=t+n>>1,c=e[t],l=e[n],u=(s-t)/(n-t)+.19*(o()-.5);e[s]={x:c.x+(l.x-c.x)*u+(o()-.5)*r,y:Math.max(a,c.y+(l.y-c.y)*u+(o()-.5)*r*i),z:c.z+(l.z-c.z)*u+(o()-.5)*r},J(e,t,s,r*.505,i,a,o),J(e,s,n,r*.505,i,a,o)}function fe(e,t=1,n=0){if(![e?.x,e?.y,e?.z,n].every(Number.isFinite)||!Number.isInteger(t))throw TypeError(`Expected finite strike and ground coordinates and an integer seed`);let{x:r,y:i,z:a,id:o=0,cloudX:s=r,cloudZ:c=a}=e;if(!Number.isFinite(s)||!Number.isFinite(c))throw TypeError(`Expected finite cloud coordinates`);if(n>=i)throw RangeError(`The ground must be below the source`);let l=i-n,u=K(t,o),d=[],f=[[],[],[]];function p(e,t,i,o,p,m,h){let g=[e];g[i]=t;let _=q(e,t);if(J(g,0,i,_*(o?.32:.38),o?.48:.29,n,u),!o){let e=e=>{let t=(e.y-n)/l;return[e.x-r-(s-r)*t,e.z-a-(c-a)*t]},t=1e-5;for(let n of g)t=Math.max(t,Math.hypot(...e(n)));let o=l*(.123+.066*u())/t;for(let t=1;t<i;t++){let[n,r]=e(g[t]);g[t].x+=n*(o-1),g[t].z+=r*(o-1)}}let v=[0];for(let e=1;e<=i;e++)v.push(v[e-1]+q(g[e-1],g[e]));let y=v.map(e=>m+(h-m)*e/v[i]);y[i]=h;for(let e=0;e<i&&d.length<1500;e++){let t=o?Math.exp(-((e/i)**2)*2.35):1;d.push({a:g[e],b:g[e+1],level:o,power:p*t,t0:y[e],t1:y[e+1]})}let b={points:g,times:y,power:p,span:_,heading:Math.atan2(t.z-e.z,t.x-e.x)};return f[o]?.push(b),b}let m=p({x:s,y:i,z:c},{x:r,y:n,z:a},168+Math.floor(u()*54),0,1,0,1);function h(e,t,r,i,a,o,s){let c=Math.round(t*(e.points.length-1)),d=e.points[c],f=e.times[c],m={x:d.x+a*Math.cos(i),z:d.z+a*Math.sin(i),y:Math.max(n+.04*(d.y-n),d.y-o)},h=q(d,m)/l,g=f+(1-f)*Math.min(.94,h*(.88+.67*u()));p(d,m,Math.min(122,Math.ceil(3+h*(136+49*u()))),r,s,f,g)}let g=s===r&&c===a?2*Math.PI*u():m.heading,_=u()<.5?1:-1;for(let e=0;e<4;e++){let t=.082+.145*e+.103*u();h(m,t,1,g+(e%2==0?0:Math.PI)+_*(u()-.5)*1.48,l*(e<2?.36+.32*u():.115+.21*u()),l*(1-t)*(e===0?.12+.18*u():.29+.48*u()),.77+.23*u())}for(let e=0;e<9;e++){let e=.096+.84*u();h(m,e,1,u()*2*Math.PI,l*(.028+.128*u()),l*(1-e)*(.064+.186*u()),.36+.44*u())}for(let e=2;e<=3;e++)for(let t of f[e-1]){let n=Math.floor(t.span/l*(e===2?5:3.3)+u());for(let r=0;r<n&&d.length<1500;r++){let n=t.heading+(u()<.5?-1:1)*(.46+u()*1.14);h(t,.1+u()*.64,e,n,t.span*(.068+.26*u()),t.span*(.08+.28*u()),t.power*(.5+.32*u()))}}return d}var Y=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),X=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n}),pe=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z;function Z(e){let t=Math.hypot(e.x,e.y,e.z);return{x:e.x/t,y:e.y/t,z:e.z/t}}var me=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function he(e,t,n){let r=[e[0]];for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i],s=q(a,o),c=Z(Y(o,a)),l=Z(me(c,Math.abs(c.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0})),u=me(c,l),d=(o,f,p,m,h,g,_)=>{let v=(f-o)*s,y=o+(f-o)*(.5+.3*(n()-.5)),b=i>1?y*s:1/0,x=i<e.length-1?(1-y)*s:1/0,S=Math.min(b,x);if(_>10||v<Math.max(.22,Math.min(2.2,S*.07))||v<Math.min(5,S*.2)&&n()<.2)return;let C=Math.min(t*s,.12+.11*S),w=Math.min(v*.2,C)*(.45+.55*n()),T=2*Math.PI*n(),E=p+(h-p)*(y-o)/(f-o)+w*Math.cos(T),D=m+(g-m)*(y-o)/(f-o)+w*Math.sin(T),O=Math.hypot(E,D);O>C&&(E*=C/O,D*=C/O),d(o,y,p,m,E,D,_+1),r.push(X(X(X(a,c,y*s),l,E),u,D)),d(y,f,E,D,h,g,_+1)};d(0,1,0,0,0,0,0),r.push(o)}return r}function ge({start:e,end:t,via:n=[],branches:r=[],seed:i=1,forks:a=5,sway:o=.07,ground:s=!1,groundAt:c}){let l=[e,...n,t],u=K(i,7919),d=l.slice(1).reduce((e,t,n)=>e+q(l[n],t),0),f=Math.min(...l.map(e=>e.y)),p=[];function m(e,{level:t,t0:n,t1:r,thick:i,tip:a,power:o,random:s,n:c=48}){let l=[0],u=e.length-1;for(let t=1;t<=u;t++)l.push(l[t-1]+q(e[t-1],e[t]));let d=Array.from({length:Math.ceil(c/9)+2},()=>s()),f={level:t,points:e,length:l[u],times:[],thick:[],power:[],cooling:[]};for(let e=0;e<=u;e++){let s=l[e]/l[u],p=s*c/9,m=Math.floor(p),h=p-m,g=h*h*(3-2*h);f.times.push(n+(r-n)*s),f.thick.push(i+(a-i)*s**(t?.8:1)),f.power.push(o*(t?(1-s**2.2)*.96+.04:1)),f.cooling.push(d[m]*(1-g)+d[m+1]*g)}return p.push(f),f}function h(e,t,{n,level:r,t0:i,t1:a,thick:o,tip:s,power:c,rough:l,wander:d,through:p=[]}){let h=q(e,t),g=Z(Y(t,e)),_=[e];if(p.length){_=he([e,...p,t],d,u);for(let e of _)e.y=Math.max(f,e.y)}else{_[n]=t,J(_,0,n,h*l,1,r?f:-1/0,u);let i=_.map(t=>{let n=Y(t,e);return X(n,g,-pe(n,g))}),a=Math.max(1e-9,...i.slice(1,n).map(e=>Math.hypot(e.x,e.y,e.z))),o=Math.min(1,d*h/a)-1;for(let e=1;e<n;e++)_[e]=X(_[e],i[e],o)}return m(_,{level:r,t0:i,t1:a,thick:o,tip:s,power:c,random:u,n})}let g=h({...e},{...t},{n:d>700?512:d>90?256:128,level:0,through:n.map(e=>({...e})),t0:0,t1:1,thick:1,tip:s?.72:.3,power:1,rough:.26,wander:o*(.85+.3*u())});function _(e,t,n,r,i,a,o,s){let c=e.times[0]+(e.times.at(-1)-e.times[0])*t,l=e.points.length-1,u=Math.max(1,e.times.findIndex(e=>e>=c)),p=e.points[u],m=Z(Y(e.points[Math.min(l,u+12)],e.points[Math.max(0,u-12)])),g=Z(me(m,Math.abs(m.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0})),_=me(m,g),v={x:0,y:0,z:0};for(let e of[`x`,`y`,`z`])v[e]=g[e]*Math.cos(r)+_[e]*Math.sin(r);let y=X(p,X({x:m.x*Math.cos(n),y:m.y*Math.cos(n),z:m.z*Math.cos(n)},v,Math.sin(n)),i);y.y=Math.max(f+.05*Math.max(0,p.y-f),y.y);let b=e.times[u];return h(p,y,{n:a===1?80:28,level:a,t0:b,t1:b+(1-b)*Math.min(.95,.25+2*i/d),thick:o,tip:o*.16,power:s,rough:.34,wander:.11})}let v=u()*2*Math.PI;for(let e=0;e<a;e++){let t=.13+.62*(e+.2+.6*u())/a,n=d*(.17+.2*u())*(1.12-.62*t),r=.56+.2*u(),i=_(g,t,.48+.34*u(),v,n,1,.5*r+.1,r);v+=2.39996+.5*(u()-.5);let o=n>d*.2?2:1;for(let e=0;e<o;e++)_(i,.26+.2*e+.2*u(),.5+.4*u(),u()*2*Math.PI,n*(.22+.2*u()),2,.17,r*.6)}if(s){let e=u()*2*Math.PI;for(let n=0;n<5;n++){let r=e+(n+.6*u())*2*Math.PI/5,i=Math.min(9,d*(.012+.022*u())),a=h({...t},{x:t.x+i*Math.cos(r),y:t.y,z:t.z+i*Math.sin(r)},{n:24,level:3,t0:1,t1:1,thick:.3,tip:.04,power:.6,rough:.4,wander:.16});for(let e=1;e<a.points.length;e++){let n=a.points[e],r=c?.(n.x,n.z);n.y=(Number.isFinite(r)?r:t.y)+.02+2e-4*d}}}let y=K(i,104729);for(let{height:[e,n],bearing:i,spread:a=(n-e)*.9,strength:o=.8}of r){let r=g.points.findIndex(e=>e.y<=n);g.points[0].y<t.y&&(r=g.points.findLastIndex(e=>e.y<=n));let s=g.points[r];if(s.y<e){let e=g.points[g.points[0].y<t.y?r+1:r-1];if(e?.y>n){let t=(n-s.y)/(e.y-s.y);s={x:s.x+(e.x-s.x)*t,y:n,z:s.z+(e.z-s.z)*t}}else s={...s}}let c=i===void 0?2*Math.PI*y():i*Math.PI/180,l=Math.sin(c),u=-Math.cos(c),d=(e,t,n)=>({x:e.x+t*l,y:n,z:e.z+t*u}),f=(t,r,i,a,o,s)=>{let c=he([t,r],.07,y);for(let t of c)t.y=Math.min(n,Math.max(e,t.y));return m(c,{level:a,t0:i,t1:i+(1-i)*.8,thick:o,tip:o*.2,power:s,random:y})},p=f(s,d(s,a,e),g.times[r],1,.62*o+.06,o);for(let t of[.3+.12*y(),.58+.12*y()]){let n=Math.round(t*(p.points.length-1)),r=p.points[n],i=r.y-e,s=d(r,a*(t<.5?.12:.42),e+i*(t<.5?.15:.55));s.x+=u*a*.12*(y()-.5),s.z-=l*a*.12*(y()-.5),f(r,s,p.times[n],2,.24*o,o*.65)}}return{length:d,paths:p}}function*_e(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;f===1&&(a&7)==1&&(yield),o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){n===0&&!(t&7)&&(yield);let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function*ve(e=96){let t=yield*_e(21,621),n=yield*_e(11,1701),r=yield*_e(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){l===0&&!(c&1)&&(yield);let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function*ye(){return{daylight:yield*te(),coverage:yield*F()}}function*be(){let e=yield*ve();return yield*ae({data:e,width:96,height:96,depth:96})}var xe=({daylight:e,coverage:t},n)=>({fields:{daylight:e,noise:n[0].data},coverage:t,levels:n});function*Se(){return xe(yield*ye(),yield*be())}function Ce({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*W.view*W.sun*W.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}function we({beam:e,bounce:t}){let n=([e,t])=>4*e*t;if(!(e instanceof Float32Array)||e.length!==n(le.beam)||!(t instanceof Float32Array)||t.length!==n(le.bounce))throw TypeError(`Expected atmosphere:true or the tables from prepareAtmosphere()`)}var Te;function Ee({worker:e=!0}={}){return!e||typeof Worker>`u`?D(ue()):Te??=O(()=>new Worker(new URL(``+new URL(`atmosphere-worker-nZrMUEro.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),ue)}var De;function Oe({fields:e,levels:t,coverage:n}){return I(n),ne(t),e}function ke({worker:e=!0}={}){return!e||typeof Worker>`u`?D(Se()).then(Oe):De??=Promise.all([O(()=>new Worker(new URL(``+new URL(`bake-worker-FLpPIhox.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`air`}),ye),O(()=>new Worker(new URL(``+new URL(`bake-worker-FLpPIhox.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`grain`}),be)]).then(([e,t])=>Oe(xe(e,t)))}var Q=127;function*Ae(e,t){let n=128/e,r=new Float32Array(2097152);function i(){return t=Math.imul(t,1103515245)+12345>>>0,t/4294967296}for(let t=0;t<e;t++)for(let a=0;a<e;a++)for(let o=0;o<e;o++){(n>8||!(o&7))&&(yield);let e=(o+.13+.74*i())*n,s=(a+.13+.74*i())*n,c=(t+.13+.74*i())*n,l=(.866+.253*i())*n,u=1/(l*l);for(let t=Math.ceil(c-l);t<=c+l;t++)for(let i=Math.ceil(s-l);i<=s+l;i++){n>16&&i===Math.ceil(s-l)&&(yield);let a=128*((i&Q)+128*(t&Q)),o=1-u*((i-s)**2+(t-c)**2);if(!(o<=0))for(let t=Math.ceil(e-l);t<=e+l;t++){let n=o-u*(t-e)*(t-e),i=a+(t&Q);n>0&&(r[i]=Math.max(r[i],n*n))}}}return r}function je(e,t,n,r){let i=Math.floor(t),a=Math.floor(n),o=Math.floor(r);t-=i,n-=a,r-=o;let s=i&Q,c=i+1&Q,l=(a&Q)*128,u=(a+1&Q)*128,d=(o&Q)*16384,f=(o+1&Q)*16384;return(1-r)*((1-n)*((1-t)*e[s+l+d]+t*e[c+l+d])+n*((1-t)*e[s+u+d]+t*e[c+u+d]))+r*((1-n)*((1-t)*e[s+l+f]+t*e[c+l+f])+n*((1-t)*e[s+u+f]+t*e[c+u+f]))}var Me,Ne=()=>Me??=E(Pe());function*Pe(){if(Me)return Me;let e=yield*Ae(5,404),t=yield*Ae(12,982),n=yield*Ae(31,3137),r=new Uint8Array(4*128**3),i=new Float32Array(128);for(let e=0;e<128;e++)i[e]=Math.sin(e*2*Math.PI/128);let a=0;for(let o=0;o<128;o++)for(let s=0;s<128;s++)for(let c=0;c<128;c++,a++){c===0&&!(s&1)&&(yield);let l=c+6.9*i[2*s-2*o&Q]+2.48*i[5*o+7*s&Q],u=s+8.1*i[2*o+3*c&Q]+3.14*i[4*c-7*o&Q],d=o+7.7*i[3*c-s&Q]+2.73*i[6*s-3*c&Q],f=je(e,l,u,d),p=je(t,l,u,d),m=je(n,l,u,d),h=je(e,c+.23*(l-c),s+.23*(u-s),o+.23*(d-o));r[4*a]=Math.round(255*(.7*h+.22*t[a]+.08*n[a])),r[4*a+1]=Math.round(255*(.59*t[a]+.41*n[a])),r[4*a+2]=Math.round(255*(1-.69*f-.31*p)),r[4*a+3]=Math.round(255*(1-.45*p-.55*m))}return r}function*Fe(){let e=yield*Pe();return yield*ae({data:e,width:128,height:128,depth:128})}var Ie;function Le(e){return Me||(Ie||=(e&&typeof Worker<`u`?O(()=>new Worker(new URL(``+new URL(`form-worker-DYmtIk_V.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Fe):D(Fe())).then(e=>(ne(e),Me=e[0].data)),Ie)}var Re=.052,ze=e=>Math.min(255,Math.round(255/16*Math.log2(1+64*e))),Be=e=>Math.min(1,Math.max(0,e)),Ve=e=>e*e*(3-2*e);function He(e,t,n,r,i){return 27*e[t]+9*(e[t+n]+e[t+r]+e[t+i])+3*(e[t+n+r]+e[t+n+i]+e[t+r+i])+e[t+n+r+i]}function*Ue({volume:e,grain:t,scale:n,density:r},i,a,o){let{data:s,material:c,width:l,height:u,depth:d}=e,f=Ne(),p=new Float32Array(i*a*o),m=t.x*128/l,h=t.y*128/u,g=t.z*128/d,_=c&&new Uint16Array(c.length);if(c)for(let e=0;e<c.length;e++){e&2047||(yield);let t=c[e];_[e]=(t&240)<<6|t&15}let v=new Float64Array(l);for(let e=0;e<l;e++){let n=Math.max(0,(e+.5)/l-.43);v[e]=(e+.5-l/2-l*t.w*n*n/(.098+n))*m}let y=0;for(let e=0;e<d;e++)for(let t=0;t<u;t++){t&1||(yield);let r=(e+.5-d/2)*g,c=(t+.5-u/2)*h,m=_?((e>>1)*a+(t>>1))*i:(Math.floor((e+.5)*o/d)*a+Math.floor((t+.5)*a/u))*i,b=t===0||t===u-1?0:t&1?i:-i,x=e===0||e===d-1?0:e&1?i*a:-i*a;for(let e=0;e<l;e++,y++){if(!s[y])continue;let t=m+(_?e>>1:Math.floor((e+.5)*i/l)),a=1,o=1;if(_){let n=He(_,t,e===0||e===l-1?0:e&1?1:-1,b,x);a=(n&1023)/960,o=(n>>10)/960}let u=s[y]/255,d=Ve(Be((Math.sqrt(Math.sqrt(u))-.53)/.45)),h=v[e],g=4*((Math.floor(.83*h+.47*r-.35*c)&127)+128*((Math.floor(.72*c+.64*h+.21*r)&127)+128*(Math.floor(.87*r-.45*h+.33*c)&127))),S=f[g]+d*(f[g+1]-f[g]),C=f[g+2]+(.29+.57*d)*(f[g+3]-f[g+2]),w=(C+o*(S-C))/255,T=n.w*Math.min(.68,Math.max(.091,(1-w)*(.64-.21*o)+.026));u>T&&(p[t]+=a*((u-T)/(1-T)*a)**(.3+.3*a))}}let b=Re*r*i*a*o/s.length;for(let e=0;e<p.length;e++)e&2047||(yield),p[e]*=b;return p}function We(e,t,n,r,i,a=0,o=e.length/r){let s=1/(2*i+1);for(let c=a;c<o;c++){let a=c%n,o=(c-a)*r+a,l=i;for(let t=0;t<=i;t++)l+=e[o+t*n];let u=o;for(let a=0;a<r;a++,u+=n)t[u]=l*s,l+=(a+i+1<r?e[u+(i+1)*n]:1)-(a>=i?e[u-i*n]:1)}}function*Ge(e,t,n,r,i){let a=e.length/r,o=Math.max(1,Math.floor(2048/r));for(let s=0;s<a;s+=o)We(e,t,n,r,i,s,Math.min(a,s+o)),yield}function*Ke(e,t,n,r,i){let a=new Float32Array(e.length),o=new Float32Array(a.length);for(let t=0;t<a.length;t++)t&2047||(yield),a[t]=Be(.47+(e[t]-110)/24);for(let e of[5,6])yield*Ge(a,o,1,t,Math.min(t-1,e)),yield*Ge(o,a,t,n,Math.min(n-1,e));yield*Ge(a,o,t*n,r,Math.min(r-1,5)),yield*Ge(o,a,t*n,r,Math.min(r-1,6));for(let e=0;e<a.length;e++){e&2047||(yield);let r=Math.floor(e/t)%n,o=r?a[e-t]:1,s=r<n-1?a[e+t]:1;i[4*e+3]=Math.round(255*Be(.5+3.3*(s-o)))}}function*qe(e,t,n,r,i){let a=yield*Ue(e,t,n,r),o=a.length,s=new Float32Array(o),c=new Float32Array(o),l=new Float32Array(o),u=new Uint8Array(4*o),d=[t,n,r],f=[1,t,t*n],p=[1/(t*e.scale.x),1/(n*e.scale.y),1/(r*e.scale.z)],m=e=>p.map((t,n)=>Math.min(d[n]-1,Math.max(0,Math.round(e/t)))),h=m(89),g=m(390),_=[0,0,0],v=new Float32Array((2*Math.max(t,n,r)+2)**2),y=.25;for(let e=0;e<r;e++)for(let r=0;r<t;r++){r&31||(yield);let i=0;for(let o=n-1;o>=0;o--){let s=r+t*(o+n*e),c=a[s]*p[1];u[4*s+3]=ze(i+.5*c),i+=c}}let b,x,S,C,w,T,E,D;function O(t){let n=e.turn.x,r=e.turn.y;_[0]=(t.x*n+t.z*r)/p[0],_[1]=t.y/p[1],_[2]=(t.z*n-t.x*r)/p[2],b=+(Math.abs(_[1])>Math.abs(_[0])),Math.abs(_[2])>Math.abs(_[b])&&(b=2),x=(b+1)%3,S=(b+2)%3,C=1/Math.max(1e-12,Math.abs(_[b])),w=_[x]*C,T=_[S]*C,D=_[b]>0,E=d[b]+d[x]+1,v.fill(y)}function k(e,t,n,r){let i=d[b],o=d[x],c=f[x],l=f[S],p=(D?i-1-e:e)*f[b],m=(w<0?i:0)+e*w,h=(T<0?i:0)+e*T,g=Math.floor(m),_=Math.floor(h),O=m-g,k=h-_,A=(1-O)*(1-k),j=O*(1-k),M=(1-O)*k,N=O*k;for(let e=n;e<r;e++){let n=p+e*l,r=g+(_+e)*E;if(t)for(let e=0;e<o;e++,n+=c,r++){if(!a[n])continue;let e=C*a[n];v[r]+=e*A,v[r+1]+=e*j,v[r+E]+=e*M,v[r+E+1]+=e*N}else for(let e=0;e<o;e++,n+=c,r++){let e=A/v[r]+j/v[r+1]+M/v[r+E]+N/v[r+E+1],t=(e<1/y-1e-7?1/e-y:0)+.5*C*a[n];u[4*n]=t?ze(t):0,s[n]=t?Math.exp(-t):1}}}function A(e,i){if(e===0&&O(i),e<4){let t=Math.floor((e+1)*d[b]/4);for(let n=Math.floor(e*d[b]/4);n<t;n++)k(n,!1,0,d[S]),k(n,!0,0,d[S]);return}let a=e<6?h:g;e%2==0?(We(s,c,1,t,a[0]),We(c,l,t,n,a[1])):(We(l,c,t*n,r,a[2]),j(e===5?1:2,0,o))}function j(e,t,n){for(let r=t;r<n;r++)u[4*r+e]=Math.round(255*c[r])}if(i){O(i);let e=Math.max(1,Math.floor(1024/d[x]));for(let t=0;t<d[b];t++)for(let n=0;n<2;n++)for(let r=0;r<d[S];r+=e)k(t,n===1,r,Math.min(r+e,d[S])),yield;for(let e of[h,g]){yield*Ge(s,c,1,t,e[0]),yield*Ge(c,l,t,n,e[1]),yield*Ge(l,c,t*n,r,e[2]);for(let t=0;t<o;t+=4096)j(e===h?1:2,t,Math.min(o,t+4096)),yield}}return{step:A,output:u,w:t,h:n,d:r}}var Je=e=>E(Ye(e));function*Ye(e,r){let i=0,a=0,o=0,c=[];for(let t of e){let{volume:e}=t,n=e.width>>1,s=e.height>>1,l=e.depth>>1;i=Math.max(i,n),a=Math.max(a,s),o+=l,c.push(yield*qe(t,n,s,l,r))}let l=new Uint8Array(4*i*a*o),u=new s(l,i,a,o);u.name=`Cloud · solar depth, local and broad visibility, sky depth`,u.minFilter=u.magFilter=t;let d=new n,f=new n,p=0,m=0,h=!1;function g({output:e,w:t,h:n},r,o,s){let c=o*t*4;for(let u=o;u<s;u++){let o=r+4*i*(u%n+a*Math.floor(u/n));for(let n=0;n<t*4;n++)l[o++]=e[c++]}}function _(){let e=0;for(let t=0;t<c.length;t++){let{output:n,w:r,h:o,d:s}=c[t];r===i&&o===a?l.set(n,e):g(c[t],e,0,o*s),e+=4*i*a*s}d.copy(f),u.needsUpdate=!0,m++}if(r){let e=0;for(let t of c){let n=t.h*t.d;for(let r=0;r<n;r+=32)g(t,e,r,Math.min(n,r+32)),yield;e+=4*i*a*t.d}d.copy(r),u.needsUpdate=!0,m=1}function v(e,t=!1){if(!p&&m&&(t?e.equals(d):e.distanceToSquared(d)<1e-8))return h=!1,!1;let n=t||!m||e.distanceToSquared(d)>.068;n&&(p=0),p||f.copy(e);do{for(let e=0;e<c.length;e++)c[e].step(p,f);if(++p===8)return _(),p=0,h=e.distanceToSquared(d)>=1e-8,!0}while(n);return!1}return{advance:v,texture:u,bricks:c,get pending(){return p?8-p:h?8:0},get writes(){return m}}}var Xe={congestus:new URL(``+new URL(`congestus-Bll2adjQ.bin`,import.meta.url).href,``+import.meta.url),supercell:new URL(``+new URL(`supercell-M7KwDGu9.bin`,import.meta.url).href,``+import.meta.url),lenticular:new URL(``+new URL(`lenticular-CYos-Ox_.bin`,import.meta.url).href,``+import.meta.url),"kelvin-helmholtz":new URL(``+new URL(`kelvin-helmholtz-Ce3Lngrb.bin`,import.meta.url).href,``+import.meta.url),mammatus:new URL(``+new URL(`mammatus-Ddn_cAsP.bin`,import.meta.url).href,``+import.meta.url)},Ze=Object.freeze(Object.keys(Xe));async function Qe(e){let t=await fetch(e);if(!t.ok)throw Error(`Cloud form request failed (`+t.status+`): `+e);return new Uint8Array(await t.arrayBuffer())}async function $e(e,{load:t=Qe,worker:n=!0}={}){let r=Ze.indexOf(e);if(r<0)throw RangeError(`Unknown cloud form: `+e);let i=new Uint8Array(await t(new URL(Xe[e])));if(i[0]===31&&i[1]===139){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream(`gzip`));i=new Uint8Array(await new Response(e).arrayBuffer())}let[a,o,s,c,l,u,d,f]=i,p=u*d*f,m=c===2&&!(u%2||d%2||f%2);if(a!==65||o!==87||s!==70||!m&&c!==1||l!==r||Math.min(u,d,f)<2||i.length!==8+p+(m?p/4:0))throw TypeError(`Invalid `+e+` density volume`);await Le(n);let h={kind:e,width:u,height:d,depth:f,data:i.subarray(8,8+p)};return m&&(h.distance=i.subarray(8+p,8+p+p/8),h.material=i.subarray(8+p+p/8)),Object.freeze(h)}var et=Symbol(`formSunLoss`),tt=4,nt={congestus:1,supercell:.93,lenticular:.43,"kelvin-helmholtz":.81,mammatus:.48},rt=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),it=e=>rt(e?.x)&&rt(e.y)&&rt(e.z);function at(e){if(!Array.isArray(e))throw TypeError(`Expected an array of cloud forms`);if(e.length>tt)throw RangeError(`At most four cloud forms per sky`);return Array.from(e,e=>{let{volume:t,position:n,size:r,bearing:a=0,density:o=1,drift:s=1}=e??{},{kind:c,data:l,width:d,height:f,depth:p}=t??{};if(!Ze.includes(c)||!(l instanceof Uint8Array)||![d,f,p].every(e=>Number.isInteger(e)&&e>=2&&e<=255)||l.length!==d*f*p||(t.distance!=null||t.material!=null)&&(d%2||f%2||p%2||!(t.distance instanceof Uint8Array)||!(t.material instanceof Uint8Array)||t.distance.length!==l.length/8||t.material.length!==l.length/8))throw TypeError(`Expected a volume from prepareCloudForm()`);if(!it(n)||!it(r)||![r.x,r.y,r.z].every(e=>e>0&&rt(1/e))||!rt(a)||!rt(o)||o<0||o>4||!rt(s)||s<0||s>1)throw RangeError(`Expected finite cloud position, positive size, bearing, density 0–4 and drift 0–1`);let m=a%360*Math.PI/180,h=Math.cbrt(r.x/d*(r.y/f)*(r.z/p)),g=Math.min(512,Math.max(32,h*(c===`congestus`?8.21:10.4))),_=new i(r.x/g,r.y/g,r.z/g,c===`supercell`?.89:0);return c===`lenticular`&&(_.x*=.296,_.z*=.751),{volume:t,grain:_,sunLoss:e[et]??0,cells:new i(d,f,p,g),x:n.x,y:n.y,z:n.z,density:o,drift:s,turn:new u(Math.cos(m),Math.sin(m)),scale:new i(1/r.x,1/r.y,1/r.z,nt[c])}}).filter(e=>e.density>0)}function ot({kind:e,data:n,width:r,height:i,depth:a}){let o=new s(n,r,i,a);return o.name=`Cloud · `+e,o.format=C,o.minFilter=o.magFilter=t,o.needsUpdate=!0,o}function st(){let e=new s(Ne(),128,128,128);return e.name=`Cloud · billows and filaments`,e.wrapS=e.wrapT=e.wrapR=v,e.magFilter=t,e.minFilter=x,e.generateMipmaps=!0,e.needsUpdate=!0,e}var ct=e=>E(lt(e));function*lt({distance:e,material:t,width:n,height:r,depth:i}){if(!e)return{data:new Uint8Array([0,255,255,128]),width:1,height:1,depth:1};let a=new Uint8Array(4*e.length),o=n/2;for(let n=0;n<e.length;n++)n&4095||(yield),a[n*4]=e[n],a[n*4+1]=(t[n]>>4)*17,a[n*4+2]=(t[n]&15)*17;return yield*Ke(e,o,r/2,i/2,a),{data:a,width:o,height:r/2,depth:i/2}}function ut(e,n){let r=ot(e),{data:i,width:a,height:o,depth:c}=n??ct(e),l=new s(i,a,o,c);return l.name=`Cloud · distance and material`,l.minFilter=l.magFilter=t,l.needsUpdate=!0,{profile:r,bounds:l,dispose(){r.dispose(),l.dispose()}}}function dt(e,t,r){let a=e.formNoise={value:null},o=e.formLightGrid={value:null},s=e.formAtlas={value:new i},c=e.formSunLoss={value:new i(0,0,0,0)},l=[],d=t,f=new Map,p=null,m=0,h=null;function g(e,t=null){m++,h?.lights?.texture.dispose(),h=t,d=e}async function _(e,t,r){let i=at(e);if(!it(t))throw TypeError(`Expected a finite light direction`);let a=new n().copy(t);if(Math.abs(a.lengthSq()-1)>.001)throw RangeError(`Expected a unit light direction`);let o=++m,s=()=>o===m,c=new Map;if(i.length){await Le(!0);for(let{volume:e}of i){if(!s())return!1;c.has(e)||c.set(e,await D(lt(e),r,s))}}let l=i.length?await D(Ye(i,a),r,s):null;return s()?(g(i,{lights:l,support:c}),!0):(l?.texture.dispose(),!1)}for(let t=0;t<tt;t++)e[`formData`+t]={value:null},e[`formBounds`+t]={value:null},e[`formCells`+t]={value:new i},e[`formGrain`+t]={value:new i},e[`formMap`+t]={value:new i},e[`formCentre`+t]={value:new i},e[`formTurn`+t]={value:new u},e[`formScale`+t]={value:new i};let v=0,y=0;return{get count(){return l.length},get attenuated(){return c.value.lengthSq()>0},get pending(){return p?.pending??0},get writes(){return p?.writes??0},finish(){return p?.advance(e.sunDir.value,!0)},prepare:_,replace(e){g(at(e))},sync(t){if(d){let n=!!h||l.length!==d.length||d.some((e,t)=>{let n=l[t];return e.volume!==n.volume||e.density!==n.density||!e.turn.equals(n.turn)||!e.scale.equals(n.scale)});l=d,d=null,v=t.x,y=t.z,l.length&&!a.value?(a.value=st(),r.isWebGLRenderer?ie(r,a.value):re(r,a.value)):!l.length&&a.value&&(a.value.dispose(),a.value=null);let i=new Map;c.value.set(0,0,0,0);for(let t=0;t<tt;t++){let n=l[t],r=e[`formData`+t],a=e[`formBounds`+t];if(!n){r.value=a.value=null;continue}c.value.setComponent(t,n.sunLoss*n.density);let{volume:o,turn:s,scale:u,grain:d,cells:p}=n,m=i.get(o)??f.get(o)??ut(o,h?.support.get(o));i.set(o,m),r.value=m.profile,a.value=m.bounds,e[`formCells`+t].value.copy(p),e[`formGrain`+t].value.copy(d),e[`formTurn`+t].value.copy(s),e[`formScale`+t].value.copy(u)}for(let[e,t]of f)i.has(e)||t.dispose();if(f=i,n&&(p?.texture.dispose(),p=h?h.lights:l.length?Je(l):null,o.value=p?.texture??null,p)){let{width:t,height:n,depth:r}=o.value.image;s.value.set(1/t,1/n,1/r,0);let i=0;for(let t=0;t<l.length;t++){let{w:n,h:r,d:a}=p.bricks[t];e[`formMap`+t].value.set(n,r,a,i),i+=a}}h=null}for(let n=0;n<l.length;n++){let{x:r,y:i,z:a,drift:o,density:s}=l[n];e[`formCentre`+n].value.set(r+(v-t.x)*o,i,a+(y-t.z)*o,s)}return p?.advance(e.sunDir.value)},dispose(){for(let e of f.values())e.dispose();a.value?.dispose(),a.value=null,p?.texture.dispose(),p=null,o.value=null,f.clear(),l=[],g(null)}}}function ft(e){let{view:n,sun:r,back:i}=W,a=new s(e,n,r,i);return a.name=`Daylight · view, sun and azimuth`,a.minFilter=a.magFilter=t,a.needsUpdate=!0,a}function pt(e,n){let r=new s(e,n,n,n);return r.name=`Cumulus · density and convection`,r.format=y,r.wrapS=r.wrapT=r.wrapR=v,r.magFilter=t,r.minFilter=x,r.generateMipmaps=!0,r.needsUpdate=!0,r}function mt({daylight:e,noise:n}){let r=I(),i=new d(r.data,r.width,r.height);i.minFilter=i.magFilter=t,i.wrapS=i.wrapT=v,i.needsUpdate=!0;let a=pt(n,96),o=ft(e);return{volume:{value:a},daylight:{value:o},coverage:i,dispose(){i.dispose(),a.dispose(),o.dispose()}}}var ht=e=>`
uniform vec4 strata,aloft,drySlot,showerCell;
uniform float midCover,greenCast;
vec2 layerAxes(vec2 p){
  return vec2(dot(p,aloft.xy),p.x*aloft.y-p.y*aloft.x);
}
vec2 cellPoint(vec2 p,vec4 cell){
  return layerAxes(p-cell.xy)*cell.zw;
}
float showerSource(vec2 p){
  vec2 q=cellPoint(p,showerCell);
  return 1.-smoothstep(.16,1.,dot(q,q));
}
float cloudVolume(vec3 p,float h,float level,bool fine,float swell){
  // Without a shelf the foot cannot reach the first 4% (bounds below).
  if(h<(strata.z>0.?0.:.04)||h>1.||cloud<.001)return 0.;
  float stretch=1.-1./layerScale;
  float growth=strata.x,rows=strata.y,bank=strata.z;
  vec3 adv=p+flow+fieldBias;
  vec2 lane=layerAxes(adv.xz)*strata.w;
  // A slow horizontal modulation breaks the cloud streets into families.
  vec2 air=cloudGrain(vec3(lane.x*.00029,lane.y*.00017,adv.y*.00014),0.);
  float shear=(air.g-.5)*113.+h*(updraft.x+54.);
  float across=lane.x+shear;
  float along=lane.y+74.*(air.r-.5)+h*updraft.z;
  float height=h*(layerDepth/layerScale);
  vec3 q=vec3(across,along,height+flow.y);
  vec2 bend=cloudGrain(q*vec3(.00089,.00052,.00063)+.17,0.);
  float belt=rows*(bend.g-.5);
  q+=vec3(bend.r-.49,bend.g-.5,0.)*51.;
  // As the field grows taller its feeding column tilts less than
  // its billows. Keep the raised crowns attached to their own base.
  vec2 stem=mix(q.xy,lane,.77*stretch);
  vec2 roots=cloudGrain(vec3(stem*vec2(.00061,.00067-.00017*rows),.267+flow.y*.0008),level*.55);
  float moisture=.57*(roots.g-.49)+.44*(roots.r-.47)+.25*(air.g-.49)+.31*belt;
  float supply=moisture+.69*(cloud-.43);
  float base=.127+.043*(bend.g-.49)+.029*(air.r-.48);
  float tower=.051+growth*.177+(.143+1.23*growth)*max(0.,moisture);
  float u=(h-base)/max(.08,tower);
  // Even the largest RG8 billow and erosion cannot bridge these gaps.
  // Maximum relief is .2972. It lifts the foot by .0203, with another
  // .0227 from the shred term and .008 from the condensation ramp.
  float core=supply-.118+.088*u-.251*u*u;
  float dry=(1.-bank)*(1.-smoothstep(-.052,.124,core));
  float erosion=stretch*(.004+.103*h-.175*(roots.g-.5)+.08*(bend.g-air.g)+.083*dry);
  float reliefGain=(.54+.89*h)*(1.-.29*stretch);
  // A remnant adds at most .1275 + .31*bank before evaporation.
  // Subtracting erosion adds at most .1635*stretch back to it.
  bool scudPossible=drySlot.z>0.&&.13+.31*bank+swell-.5*stretch>=-.11;
  if(bank<=0.&&showerCell.z<=0.&&
     (h<base-.051||(!scudPossible&&core+swell-erosion+.298*reliefGain<-.11)))return 0.;
  vec2 heads=cloudGrain(q*vec3(.00211,.00187,.00247)+vec3(.47,.13,.61),level*.83);
  float relief=.36*(heads.r-.48)+.22*(heads.g-.5);
  float mass=core+relief*reliefGain;
  float foot=h-base+.068*relief;
  float feed=0.;
  float reach=0.;
  if(showerCell.z>0.){
    vec2 uv=cellPoint(p.xz,showerCell);
    reach=dot(uv,uv);
    feed=1.-smoothstep(.25,2.54,reach);
    // Lifting a finite moisture source can produce a single tall
    // cumulus even before the first drops reach the ground.
    float rise=(h-base)/(.122+.76*growth);
    vec2 tilt=uv+vec2(.47*(bend.g-.5)+.26*rise,.42*(air.r-.48)-.19*rise);
    float plume=.379-.418*dot(tilt,tilt)-.46*rise*rise+.135*rise;
    float puff=.47*(bend.r-.5)+.4*(roots.g-.5)+relief*(.84+1.4*h);
    float apron=.12-.143*reach+.28*(roots.r-.47)+.4*(bend.g-.46)-.78*abs(h-.211);
    mass=max(mass,max(plume+puff,apron)-.74*bank);
  }
  if(bank>.0){
    // A broad stratiform layer with a curling leading lip and a deeper
    // convective mass above the supply of the local shower.
    float edge=0.,arc=0.;
    if(showerCell.z>0.){
      arc=sqrt(reach+.01)-1.08+.31*(bend.g-.5)+.086*sin(15.*h);
      edge=1.-smoothstep(.0,.56,abs(arc));
    }
    float curl=.48*(air.g-.5)+.32*(bend.g-.46)+.24*(bend.r-.5)+.39*relief;
    float under=.216-.104*feed-.095*edge+.41*curl+.18*(air.r-.52);
    float span=.167+.233*growth+.188*feed;
    float t=(h-under)/span;
    float cover=.151+.53*(cloud-.61)+curl+.19*feed+.071*edge-.67*(t-.42)*(t-.42);
    if(showerCell.z>0.)cover-=.43*smoothstep(1.3,4.9,sqrt(reach));
    cover-=.48*(1.-bank);
    mass-=.389*bank;
    float gather=smoothstep(-.08,.044,cover-mass);
    foot=mix(foot,h-under+.027*relief,gather);
    mass=max(mass,cover);
    if(showerCell.z>0.&&bank>.45&&abs(arc)<.73){
      // Cold air at the moving boundary lifts a broken roll below the
      // deck. Its leading face curls back into the parent cloud.
      float curlHeight=h-.136+.054*(air.g-.52)-.082*arc;
      float rim=arc-.16+.17*sin(12.*h+1.6*bend.g);
      float roll=.228-1.83*rim*rim-7.9*curlHeight*curlHeight;
      roll+=.71*relief+.29*(bend.r-.483)+.26*(bend.g-.48)-.66*(1.-bank);
      float fringe=smoothstep(-.07,.049,roll-mass);
      foot=mix(foot,h-.029+.12*relief+.04*(heads.r-.5),fringe);
      mass=max(mass,roll);
    }
  }
  if(drySlot.z>0.){
    // Sloping dry air cuts through the whole bank. Its broken rim
    // filters the actual sunlight rays, including those hitting terrain.
    vec2 gap=cellPoint(p.xz,drySlot);
    // Keep an open corridor under a high broken ceiling. The tilted
    // edges still cast shadows into the gap.
    float gapCore=dot(gap,gap);
    gap.y-=(h-.16)*layerDepth*2.35*drySlot.w;
    gap.x+=.52*(bend.g-.5)+.56*(air.r-.5);
    gap.y+=.84*(bend.r-.5)+.43*(air.g-.5)-.27*gap.x;
    float ragged=1.15*(bend.r-.47)+.78*(heads.g-.49)+.54*(air.g-.52);
    float opening=1.-smoothstep(.04,1.71,dot(gap,gap)+ragged);
    opening=max(opening,(1.-smoothstep(.24,1.08,gapCore))*stretch);
    mass-=opening*(.379+.21*growth+.32*stretch);
    if(opening>.0&&scudPossible){
      // Narrow streamers crossing an opening split the sunlight below.
      vec2 scud=cloudGrain(q*vec3(.00317,.00123,.00536)+.41,.4+level*.38);
      float rift=.37*(scud.g-.48)+.19*(scud.r-.51)+.25*(bend.g-.5);
      float remnant=rift+.027-1.42*abs(h-.285-.089*(heads.r-.5))-.31*(1.-bank);
      mass=max(mass,remnant-.36*(1.-opening)-.67*stretch);
    }
  }
  mass-=erosion;
  mass+=swell-.51*(1.-smoothstep(.0,.21,cloud));
  if(mass<-.11||foot<-.032)return 0.;
  // At worst the shred removes .1922 * 1.65 from mass and .1922 * .33
  // from the foot. Skip it where both ramps will remain saturated.
  if(fine&&level<4.6&&(mass<.447||foot<.109)){
    // Erode lobes in a separate, advected coordinate frame. Thin
    // edges fray, while the undersides of small fair cells stay flat.
    vec3 fold=q+vec3(heads.g,heads.r,bend.g)*46.;
    vec2 grit=cloudGrain(fold/202.+.19,${e?`max(level*.64+.05,level*1.83-2.31)`:`level*.64+.05`});
    vec2 eddy=cloudGrain((fold.zxy+12.*grit.g+flow.zxy*.067)/69.,level+.16);
    float grain=.086*(eddy.r-.48)+.044*(eddy.g-.5);
    float shred=.17*(grit.r-.47)+.098*(grit.g-.5)+grain${e?`*(.32+.68*smoothstep(-.03,.12,mass))`:``};
    mass+=shred*(.84+.81*h-.26*bank-.196*stretch);
    mass+=stretch*(.008+.11*shred);
    foot+=shred*(.11+.22*bank);
  }
  return ${e?`smoothstep(-.011,.115-.028*stretch,mass)`:`smoothstep(-.019,.129,mass)`}*smoothstep(-.008,.022+.023*bank,foot)*(1.-smoothstep(.88,1.,h));
}
`,gt=`
// RGB is premultiplied light, W is the fraction transmitted. A sample
// can be in front of both sheets, between them or behind both.
mat4 upperSky(vec3 background,vec3 ray,float rise,float mu,float pixelAngle){
  vec4 iceLight=vec4(0.,0.,0.,1.),midLight=iceLight;
  float stretch=1.-1./layerScale;
  // Stretch the ice deck further than the middle layer. Preserve the
  // angular scale of its wind streaks while breaking up parallel lines.
  float middle=1050.*layerScale;
  float iceHeight=1550.*layerScale+1800.*max(0.,layerScale-1.);
  if((rise<=0.&&heightASL<=middle)||(rise>=0.&&heightASL>=iceHeight))
    return mat4(vec4(background,1.),iceLight,midLight,vec4(1.e7));
  float h=abs(rise);
  float elevation=dot(solarDir,skyAxis);
  float facing=max(.0,mu);
  float daylight=smoothstep(-.144,.057,elevation);
  float dusk=smoothstep(-.145,-.057,elevation)*(1.-smoothstep(.026,.191,elevation));
  float blueHour=1.-smoothstep(-.079,-.016,elevation);
  float inside=smoothstep(-.031,.066,elevation);
  float reach=pow(facing,4.);
  float low=exp(-max(.0,h)*5.4);
  float bright=pow(facing,38.);
  float gold=pow(facing,16.)*exp(-h*8.6);
  vec3 col=background;
  col+=vec3(.057,.129,.19)*(1.-stretch)*daylight*(1.-dusk)*(.48+1.21*low);
  float veilLight=clamp(.24*aloft.z+.63*haze,.0,.55)*daylight;
  col=mix(col,vec3(.38,.47,.588)+vec3(.73,.65,.56)*bright,veilLight);
  // The upper layer sees the sun after it has left the lower bank.
  // The high blue band falls into the Earth's shadow before the horizon.
  vec3 zenith=mix(vec3(.061,.155,.38),vec3(.049,.024,.126),blueHour);
  vec3 horizon=mix(vec3(.438,.357,.293),vec3(.358,.053,.092),blueHour);
  vec3 twilight=mix(zenith,horizon,low);
  vec3 firelight=mix(vec3(1.53,.469,.074),vec3(.71,.117,.086),blueHour);
  twilight+=firelight*(gold*1.51+.39*reach*low);
  twilight+=vec3(1.,.382,.063)*bright*inside*(.39+low);
  twilight+=vec3(2.42,.97,.193)*pow(facing,487.)*inside;
  col=mix(col,twilight,dusk*.975);
  float highLight=pow(.5+.5*mu,3.);
  float warmth=dusk*(.28+.72*highLight);
  vec3 silver=vec3(.87,.916,1.)*daylight+vec3(.014,.02,.05)*night;
  vec3 rose=mix(vec3(.42,.131,.162),vec3(1.62,.501,.187),low);
  rose=mix(rose,vec3(.584,.069,.178)*(.54+1.8*low),blueHour);
  rose=mix(rose,vec3(1.17,.668,.394)+vec3(.429,.169,.034)*bright,inside*.76);
  float filterWidth=clamp(pixelAngle*128.,.13,1.6);
  float iceAt=1.e7,midAt=1.e7;
  if(aloft.z>.0)iceAt=sheetDistance(rise,iceHeight);
  if(iceAt>0.&&iceAt<1.e7){
    float distance=iceAt;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*2.37)*(1550./iceHeight);
    vec3 warp=vec3(uv*.000106,flow.y*.00024+.137);
    vec2 bend=cloudGrain(warp,0.);
    vec3 fibre=vec3(uv.x*.00061,uv.y*(.000169+.000115*stretch),warp.z+.074*bend.g);
    fibre.x+=.26*bend.g+.16*bend.r;
    fibre.y+=stretch*(.2*bend.r+.17*bend.g);
    fibre.z+=stretch*(.32*bend.g+.12*bend.r);
    vec2 longWave=cloudGrain(fibre,.12);
    float blur=clamp(log2(1.+distance*filterWidth*.0011),.01,2.7);
    vec3 brush=fibre*vec3(4.1+2.6*stretch,1.82+2.8*stretch,2.33)+(.04+.29*stretch)*longWave.g;
    vec2 wisp=cloudGrain(brush,blur*(.69-.57*stretch));
    float veil=.33*bend.g+.41*longWave.g+.18*wisp.g+.08*wisp.r;
    veil+=stretch*(.137*(wisp.g-longWave.g)+.12*(wisp.r-longWave.g)+.01);
    veil+=stretch*(.32*(bend.r-.54)+.21*(longWave.r-.55));
    float ice=smoothstep(.57-.23*aloft.z,.81-.12*aloft.z,veil);
    vec3 lit=mix(silver+vec3(.43,.4,.32)*bright*daylight,rose,warmth);
    float opacity=ice*aloft.z*(.33+.36*bend.g)*smoothstep(.016,.17,h);
    iceLight=vec4(lit*opacity,1.-opacity);
  }else iceAt=1.e7;
  if(aloft.w>.0||midCover>.0)midAt=sheetDistance(rise,middle);
  if(midAt>0.&&midAt<1.e7){
    float distance=midAt;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*1.52)/layerScale;
    vec3 band=vec3(uv.x*.00036,uv.y*.000185,.61+flow.y*.00037);
    vec2 curl=cloudGrain(band,0.);
    vec2 warp=cloudGrain(band*2.7+.17*curl.r,0.);
    vec3 q=vec3(uv.x*.00254,uv.y*.00232,.23+curl.g*.13);
    q+=vec3(curl.g-.49,warp.g-.51,curl.r-.5)*.381;
    float blur=clamp(log2(1.+distance*filterWidth*.00142),.03,3.);
    vec2 flock=cloudGrain(q,blur*.32);
    vec2 grain=cloudGrain(q.zxy*vec3(1.73,3.8,2.64)+.11*flock.g,blur*.74);
    float width=.17*curl.g+.24*warp.g+.28*flock.r+.16*flock.g+.15*grain.r;
    float lay=smoothstep(.596-.23*aloft.w,.809-.193*aloft.w,width);
    float crown=smoothstep(.32,.68,.33*warp.r+.41*flock.r+.26*grain.r);
    float rim=(1.-lay)*(.51+.49*crown);
    float back=pow(facing,8.);
    vec3 lit=silver*(.533+.6*crown+rim*(.52+.5*back));
    lit+=daylight*strata.z*pow(facing,22.)*vec3(1.12,.69,.17)*(.41+rim);
    vec3 shade=mix(vec3(.054,.093,.222),vec3(.196,.115,.213),low);
    shade=mix(shade,vec3(.047,.021,.12),blueHour);
    vec3 ember=rose*(.45+.37*crown+.68*rim);
    float fire=smoothstep(.27,.96,low*.56+.53*highLight+.77*(warp.g-.58)-h*.61+.11*grain.g+.23*blueHour);
    lit=mix(lit,mix(shade,ember,fire),dusk);
    float cover=lay*aloft.w*.96*smoothstep(.009,.108,h);
    midLight=vec4(lit*cover,1.-cover);
    if(midCover>.0){
      // When cells merge, a broader, flatter sheet obscures the blue
      // gaps. Its underside receives diffuse light from the whole vault.
      float weight=.48*curl.g+.27*warp.g+.16*curl.r+.09*grain.r;
      float layer=smoothstep(.67-.61*midCover,.93-.65*midCover,weight);
      float pearl=.36+.67*(1.-weight)+.21*flock.r;
      vec3 grey=mix(vec3(.176,.206,.268),vec3(.686,.694,.724),pearl*pearl);
      grey*=.46+.64*smoothstep(.069,.599,elevation);
      grey+=vec3(.68,.638,.53)*pow(facing,14.)*(.46+.87*rim);
      grey=mix(grey,grey*vec3(1.,.72,.69)+.089*rose,.73*dusk);
      vec3 sheet=grey*daylight+vec3(.012,.017,.041)*night;
      midLight=mix(midLight,vec4(sheet,0.),layer*midCover);
    }
  }else midAt=1.e7;
  vec4 first=midLight,last=iceLight;
  if(iceAt<midAt){first=iceLight;last=midLight;}
  vec4 both=vec4(first.rgb+first.a*last.rgb,first.a*last.a);
  vec4 distances=vec4(min(iceAt,midAt),max(iceAt,midAt),0.,0.);
  if(rise<0.)return mat4(vec4(background*both.a+both.rgb,1.),first,both,distances);
  col=mix(col,background,min(1.,stretch*1.5)*(1.-smoothstep(.0,.118,h)));
  col=col*both.a+both.rgb;
  // At grazing sun angles the long path through the lower air filters
  // the bright, forward-facing part of the upper sky much more strongly.
  float pathLight=smoothstep(-.045,.017,elevation)*(1.-smoothstep(.064,.163,elevation));
  // Below the horizon the ray returns before any of this. From a raised
  // eye those rays are in view, so bring these terms in from zero.
  float open=mix(1.,smoothstep(0.,.118,h),min(1.,stretch*1.5));
  float glare=pathLight*reach*exp(-h*4.6)*open;
  col*=exp(-vec3(.49,1.54,2.67)*glare);
  col+=open*pathLight*pow(facing,732.)*vec3(2.8,.672,.071);
  if(greenCast>0.){
    // Sunlight that has crossed kilometres of water and ice keeps its
    // green. It fills the gap between the storm and the horizon.
    float grey=dot(col,vec3(.25,.6,.15));
    vec3 murk=grey*vec3(.86,1.06,.83)*(.78+.2*low);
    col=mix(col,murk,greenCast*daylight*(1.-.55*smoothstep(.12,.7,h)));
  }
  float moisture=strata.z*smoothstep(.37,.69,cloud);
  float path=moisture*(1.-smoothstep(.10,.39,h));
  vec3 hazeColour=mix(vec3(.17,.218,.268),vec3(.481,.238,.14),dusk*reach);
  col=mix(col,hazeColour*daylight+vec3(.013,.023,.042)*night,.79*path);
  return mat4(vec4(col,1.),first,both,distances);
}
`,_t=42e3;function vt(e,t=!1,n=t){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);let r=t?`uniform float layerScale,airRadius,baseHeight,layerDepth,topHeight;`:`
const float layerScale=1.,airRadius=${e.toFixed(5)},baseHeight=307.0,layerDepth=478.0;
const float topHeight=baseHeight+layerDepth;`;return`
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
uniform vec4 vortexDisc,vortexTurn;
const vec3 fieldBias=vec3(${H});
${r}
${N}
vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${k})*p.y)/${A}+vec2(${U});
}
float rainCell(float alpha){return smoothstep(${M},${ee},alpha);}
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
// A sheet is seen on the outgoing branch from below, and on the
// incoming branch from above. Ignore the far side of the planet.
float sheetDistance(float cosine,float shell){
  if(cosine>0.&&heightASL<shell)return airRoots(heightASL,cosine,shell).y;
  if(cosine<0.&&heightASL>shell)return airRoots(heightASL,cosine,shell).x;
  return -1.;
}
${n?`// The ground plane can cut a grazing ray beyond the second crossing of
// the cloud base. Keep both pieces in that case. Once the second one is
// below ground, shorten the empty tail gradually to keep LOD continuous.`:`// First connected volume segment. Preserve upward, tangent and descending
// views, including a camera inside the layer or above the highest tower.`}
vec3 cloudRange(float alt,float cosine,float limit){
  vec2 outer=airRoots(alt,cosine,topHeight);
  vec2 inner=airRoots(alt,cosine,baseHeight);
  float start=max(0.,outer.x),end=min(limit,outer.y);
  float fullEnd=end;
  if(inner.x>start)${n?`{
    float tail=smoothstep(end,end+max(1.,end-start),inner.y);
    end=mix(end,min(end,inner.x),tail);
  }`:`end=min(end,inner.x);`}
  else if(inner.y>start)start=inner.y;
  return vec3(start,end,fullEnd);
}
float cloudLevel(float d,float cosine,float altitude){
  float r=airRadius+altitude;
  float y=d*(d+2.*r*cosine);
  float rise=y/(sqrt(max(0.,r*r+y))+r);
  return (altitude+rise-baseHeight)/layerDepth;
}
float cloudExtinction(){
  return (.045/layerScale)*(1.+.21*smoothstep(.43,.93,cloud));
}
`}var yt=vt(_t),bt=vt(_t,!1,!0),xt=vt(_t,!0),St=(e,t)=>t?e?xt:bt:yt,Ct=e=>`
// The top billows drift across the column faster than the nearly flat
// condensation base. Low and high frequency erosion advance independently.
float cloudVolume(vec3 p,float h,float level,bool fine,float swell){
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
  mass+=swell;base+=.3*swell;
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
  if(fine${e?`&&level<5.`:``}){
    vec3 fold=q+(billow.g-.45)*92.*vec3(1.,-.7,.45);
    vec2 grit=cloudGrain((fold.yzx+flow.yzx*.09)/345.+vec3(.26,.205,.05),${e?`max(level*.55+.08,1.9*level-3.46)`:`level*.55+.08`});
    vec2 fray=cloudGrain((fold.zxy+flow.zxy*.19+28.*(grit.g-.48))/94.+vec3(.03,.61,.205),level*.96+.24);
    float erosion=(grit.r-.49)*.202+.095*(grit.g-.5);
    // Curl shreds along the edge without drilling holes in dense interiors.
    float shred=fray.r-.503+.64*(fray.g-.5);
    float curls=erosion*(.64+.79*h)+${e?`mix(.037,.09,smoothstep(-.06,.14,mass))`:`.09`}*shred;
    if(stormTiming.y>0.)curls*=1.+.87*stormTiming.y*(1.-smoothstep(.15,.43,h));
    base+=.49*curls;
    mass+=1.01*curls;
    if(${e?`level<3.7&&(mass<.115||base<.078)`:`mass<.115||base<.078`}){
      vec2 fringe=cloudGrain((fold+flow*.092+9.*shred)/34.,level);
      float fineEdge=(fringe.r-.48)*.061+(fringe.g-.53)*.028;
      mass+=fineEdge*.53;base+=.485*fineEdge;
    }
  }
  float body=${e?`smoothstep(-.014,.158,mass)`:`smoothstep(-.02,.177,mass)`};
  return body*smoothstep(-.033,.088,base)*(1.-smoothstep(.9,1.,h));
}
`,wt=`
vec3 aroundVortex(vec3 p,vec2 rel,float angle){
  float c=cos(angle);
  float s=sin(angle);
  return vec3(vortexDisc.x+rel.x*c-rel.y*s,p.y,vortexDisc.y+rel.x*s+rel.y*c);
}
// Two inflow arms, strongest between the core and the rim.
float vortexArms(vec2 rel,float far){
  // sin(2 angle + turn) without atan, whose two-argument form WGSL lacks.
  float turn=9.*far+2.*vortexTurn.x*vortexTurn.y;
  vec2 unit=rel/max(1.,length(rel));
  float twice=2.*unit.x*unit.y*cos(turn)+(unit.x*unit.x-unit.y*unit.y)*sin(turn);
  return twice*smoothstep(.04,.2,far);
}
float vortexShade(vec2 spot){
  vec2 rel=spot-vortexDisc.xy;
  float far=length(rel)/vortexDisc.z;
  if(far>=1.)return 0.;
  return vortexDisc.w*(1.-far*far)*(.8+.35*vortexArms(rel,far));
}
// vortexDisc = centre.xz, radius, weight. vortexTurn = seconds, rate.
// The deck turns faster towards the centre. Two copies take turns and start
// over while hidden, so the spiral never winds up without limit.
float cloudDensity(vec3 p,float h,float level,bool fine){
  vec2 rel=p.xz-vortexDisc.xy;
  float share=1.,swell=0.;
  vec3 first=p,second=p;
  int copies=1;
  if(vortexDisc.w>0.&&dot(rel,rel)<vortexDisc.z*vortexDisc.z){
    float far=length(rel)/vortexDisc.z;
    float fall=(1.-far*far)*(1.-far*far);
    swell=vortexDisc.w*fall*(.24+.2*vortexArms(rel,far));
    float period=44.;
    float beat=vortexTurn.x/period;
    float phase=fract(beat);
    share=smoothstep(0.,1.,1.-abs(2.*phase-1.));
    float rate=vortexTurn.y*period*fall;
    float coil=1.5*fall;
    first=aroundVortex(p,rel,vortexDisc.w*(coil+(phase-.5)*rate));
    if(share<.99){
      second=aroundVortex(p,rel,vortexDisc.w*(coil+(fract(beat+.5)-.5)*rate));
      copies=2;
    }
  }
  // Keep one call site for the density kernel. D3D shader compilers can
  // otherwise inline four copies at every light and primary sample.
  float sum=0.;
  for(int j=0;j<copies;j++){
    float weight=j==0?share:1.-share;
    if(weight>.01)sum+=weight*cloudVolume(j==0?first:second,h,level,fine,swell);
  }
  return sum;
}
`,Tt=(e,t)=>(e?ht(t):Ct(t))+wt,Et=.0061;function Dt(e,t,n){let r=t*t*(3-2*t);return e.setRGB(1,.907-.51*r,.765-.711*r).multiplyScalar((.35+.16*t)*n)}var Ot=`float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
vec3 beamColour(){
  vec3 amber=airSun*vec3(1.,.649,.385);
  return mix(vec3(1.,.95,.86),mix(airSun,amber,sunset),.969);
}
float glint(float angleCos,float radius,float blur){
  return smoothstep(cos(radius+blur),cos(max(.0004,radius-blur)),angleCos);
}
// High ice fibres stretch across whole weather systems. Two slightly
// different shears prevent a rigid stripe from sliding over the cumulus.
float iceVeil(vec3 ray,float h,float t){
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
`,kt=`  if(h>0.&&night>.01){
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
`,At=`
vec4 highIce(vec3 ray,float h,float t){
  if(h>.02){
    float wisps=iceVeil(ray,h,t);
    vec3 shine=mix(vec3(1.41,1.30,1.27),vec3(2.12,.85,.53),sunset);
    shine=mix(shine,vec3(.024,.039,.079),night);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    return vec4(shine,wisps*strength*(1.-.88*smoothstep(.5,.96,cloud)));
  }
  return vec4(0.);
}
`,jt=`
uniform vec3 airSun;
uniform highp sampler3D daylightAir;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${W.view}.,${W.sun}.,${W.back}.);
  float v=max(0.,h),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  float day=${W.below}.+${W.sun-W.below-1}.*sign(s)*sqrt(abs(s));
  vec3 coord=vec3((size.x-1.)*sqrt(v),day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  vec3 single=l*l*l*${W.range};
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
`+Ot+`vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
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
`,Mt=`
uniform vec3 airSun;
${de}`+Ot+`
vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float facing=max(0.,mu);
  float rain=smoothstep(.5,.96,cloud);
  float z=max(.0005,heightASL*.001);
  float above=smoothstep(.5,1.2,z);
  float s=dot(solarDir,skyAxis);
  vec2 finish=airEnd(z,h);
  vec3 col=airGlow(z,h,s,mu,0.,finish.x,32);
  if(finish.y>.5){
    // Bare ground of the planet, for views past the host's terrain.
    float rise=(${se.radius}.*s+finish.x*mu)/${se.radius}.;
    col+=airPass(z,h,finish.x)*airGain*vec3(.052,.06,.048)*
      (airSunAt(0.,rise)*max(0.,rise)+3.14*airSoftAt(0.,rise));
  }
  col=airUnderDeck(col,rain*.85,above);
  col=mix(col,horizonColor,rain*(1.-above)*(1.-smoothstep(-.062,.156,h)));
  col+=vec3(.003,.0075,.026)*night;
  float halo=pow(facing,286.)*.1+pow(facing,1484.)*1.04;
  col+=beamColour()*halo*(1.-rain*.9)*(.72+sunset*.54)*sunPower()*smoothstep(-.02,.01,h);
`;function Nt(e,t){return(t?gt:``)+(e?Mt:jt)+kt+`  return col;
}
`+(t?``:At)}var Pt=e=>`
// Three orders of scattering. Transport through thick cloud cools to the
// light from the sky. A much stronger forward lobe is confined to thin
// sunward edges, allowing small bright gaps even under a dark front.
vec3 lightCloud(float depth,float localDensity,float h,float mu,float front,float sunGain,float ceiling){
  float facing=max(mu,0.);
  vec3 direct=beamColour();
  vec3 penetration=exp(-depth*vec3(1.06,.376,.098));
  float rim=pow(facing,11.)*.455+pow(facing,132.)*1.52+pow(facing,690.)*1.67;
  float lobe=.74+.135*mu*mu+rim;${e?`
  // A second, backward lobe gives relief to clouds opposite the sun.
  float behind=1.-smoothstep(-.8,.2,mu);
  lobe+=.5*max(0.,.91/pow(1.09+.6*mu,1.5)-1.);`:``}
  float scatter=dot(penetration,vec3(2.1*lobe,.59+.224*rim,.095));
  float softened=.78+.22*smoothstep(.0,.48,localDensity);
  float veil=(1.-ceiling)*(.24+.76*localDensity);
  vec3 ambient=mix(vec3(.061,.08,.157),vec3(.276,.305,.525),smoothstep(.026,.68,h));
  ambient+=vec3(.081,.096,.142)*veil;
  ambient+=.467*direct*exp(-.302*depth)*sunGain*localDensity;
  ambient=mix(ambient,ambient*vec3(.846,.965,1.061),sunset);
  float shadow=1.-.392*smoothstep(.15,.83,ceiling);
  vec3 glow=direct*mix(vec3(1.),vec3(1.13,.683,.31),sunset);
  vec3 light=ambient*shadow*(1.-front*.24)+glow*scatter*sunGain*softened;${e?`
  light*=1.-.28*behind;`:``}
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`,Ft=`
vec3 lightCloud(float depth,float density,float h,float mu,float front,float sunGain,float ceiling){
  float facing=max(0.,mu);
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float elevated=dot(solarDir,skyAxis);
  float dusk=1.-smoothstep(.0,.25,elevated);
  float soft=exp(-.31*depth);
  float through=exp(-1.04*depth);
  float rim=pow(facing,14.)*.61+pow(facing,134.)*2.7+pow(facing,612.)*3.1;
  float scatter=through*(1.71+rim*(3.2-2.03*strata.z))+soft*(.47+.31*rim)+.107*exp(-.14*depth);
  float body=1.-.81*bank*(.43+.57*lid);
  vec3 ambient=mix(vec3(.092,.123,.179),vec3(.39,.451,.56),floorLight);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid)*(1.-.48*dusk);
  ambient+=vec3(.029,.049,.067)*(.31+.69*floorLight)*(1.-.76*bank);
  vec3 sun=mix(vec3(1.,.959,.911),airSun,.53+.4*dusk);
  sun=mix(sun,vec3(1.,.452,.192),.51*dusk);
  sun=mix(sun,vec3(1.,.735,.234),.89*bank*(1.-dusk));
  float gain=sunGain*(1.23-.43*bank)*(.89+.11*density);
  vec3 beam=sun*scatter*gain*mix(.53,1.,body);
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=vec3(.162,.191,.261)*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`,It=`
vec3 cloudPhase(float mu){
  float forward=max(0.,mu),squared=forward*forward;
  return vec3(firstPhase(mu),squared*squared*squared,squared);
}
`,Lt=It+`
vec3 lightCloud(float depth,float localDensity,float h,vec3 phase,float front,float sunGain,float ceiling){
  vec3 direct=beamColour();
  // Reuse the density ramp as a profile and the existing upward probe
  // as a cover estimate. No new fields, probes or layer passes.
  float body=smoothstep(.0,.56,localDensity);
  float decay=(.493-.095*body)*(1.-.216*phase.z);
  vec3 penetration=exp(-depth*vec3(1.,decay,.098));
  float rim=phase.y*(1.55-.76*localDensity);
  float scatter=dot(penetration,vec3(.74+.54*phase.x,(.87+.56*rim)*(.57+.5*body),.088));
  float veil=(1.-ceiling)*sqrt(max(0.,1.-localDensity));
  vec3 ambient=mix(vec3(.061,.08,.157),vec3(.276,.305,.525),smoothstep(.026,.68,h));
  ambient+=vec3(.081,.096,.142)*veil;
  // Reuse two orders of scattering to lift deep, skylit bases.
  ambient+=.39*direct*mix(penetration.y,penetration.z,.15)*sunGain*localDensity;
  ambient=mix(ambient,ambient*vec3(.846,.965,1.061),sunset);
  float shadow=1.-.42*smoothstep(.15,.83,ceiling);
  vec3 glow=direct*mix(vec3(1.),vec3(1.13,.683,.31),sunset);
  vec3 light=(ambient*shadow*(1.-front*.24)+glow*scatter*sunGain);
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`,Rt=e=>It+`
vec3 lightCloud(float depth,float density,float h,vec3 phase,float front,float sunGain,float ceiling){
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float elevated=dot(solarDir,skyAxis);
  float dusk=1.-smoothstep(.0,.25,elevated);
  float profile=smoothstep(.0,.56,density);
  // Keep the sign on a scalar. Three r185 misparses the negation of
  // a parenthesised difference when translating GLSL into WGSL.
  float decay=(.443-.122*profile)*(1.-.27*phase.z);
  float stretch=1.-1./layerScale;
  depth*=1.+.67*stretch;
  float soft=exp(-depth*decay);
  float through=exp(-depth);
  float rim=phase.y*(1.48-.88*density);
  float scatter=through*(.37+phase.x*(.62-.29*strata.z))+
    soft*(1.24+rim*(.87-.43*strata.z))*(.45+.56*profile)+.107*exp(-.14*depth);
  float body=1.-.81*bank*(.43+.57*lid);
  vec3 ambient=mix(vec3(.092,.123,.179),vec3(.39,.451,.56),floorLight);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid)*(1.-.48*dusk);${e?`
  if(dusk>0.){
    // Share the fading light of the dome with the placed forms, so that
    // low cumulus and the towers above them darken and redden together.
    float z=(baseHeight+h*layerDepth)*.001;
    vec3 dome=airSoftAt(z,elevated)*airGain+horizonColor*.435;
    ambient=mix(ambient,dome*(.2+.4*floorLight)*body*(1.-.42*lid),dusk);
  }`:``}
  ambient+=vec3(.029,.049,.067)*sqrt(max(0.,1.-density))*(1.-.76*bank)*(1.-.7*lid);
  vec3 sun=mix(vec3(1.,.959,.911),airSun,.53+.4*dusk);
  sun=mix(sun,vec3(1.,.452,.192),.51*dusk);
  sun=mix(sun,vec3(1.,.735,.234),.89*bank*(1.-dusk));
  float gain=sunGain*(1.23-.43*bank-.33*stretch)*(.89+.11*density-.23*stretch*(1.-profile));
  vec3 beam=sun*scatter*gain*mix(.53,1.,body);
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=vec3(.162,.191,.261)*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);
  if(greenCast>0.){
    // The bright strip along the horizon reaches the lowest folds only.
    // This is what models the underside of a dark shelf.
    float low=1.-smoothstep(.02,.27,h);
    lit*=1.-.45*greenCast*bank*(1.-low)*(1.-floorLight);
    lit+=greenCast*bank*horizonColor*low*low*(.3+1.05*(1.-profile))*(1.-.5*lid);
    lit*=mix(vec3(1.),vec3(.84,1.09,.8),greenCast);
  }
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`,zt=(e,t,n)=>n?e?Rt(t):Lt:e?Ft:Pt(t),Bt=`
uniform highp sampler3D formNoise;
vec3 grainPosition(vec3 q,vec4 tiles){
  vec3 uv=(q-.5)*tiles.xyz;
  // Stretch downwind of the updraft. Varying the horizontal scale with
  // height instead would flatten the noise at the top of a tall tower.
  float wake=max(0.,q.x-.43);
  uv.x-=tiles.x*tiles.w*wake*wake/(.098+wake);
  return vec3(.83*uv.x+.47*uv.z-.35*uv.y,.72*uv.y+.64*uv.x+.21*uv.z,
    .87*uv.z-.45*uv.x+.33*uv.y);
}
float formErosion(float profile,vec4 block,float amount,vec4 grain,float nearWeight){
  // Let the outermost caps keep their curvature. Introduce the short
  // wavelengths in the interior, not at every change of silhouette.
  float inside=sqrt(sqrt(profile));
  float high=smoothstep(.53,.98,inside);
  float roundness=mix(grain.x,grain.y,high);
  float fibres=mix(grain.z,grain.w,.29+.57*high);
  float keep=mix(fibres,roundness,block.y);
  float fold=abs(2.*abs(2.*keep-1.)-1.);
  keep+=nearWeight*.115*(fold-.5);
  float cut=amount*clamp((1.-keep)*mix(.64,.43,block.y)+.026,.091,.68);
  float remapped=clamp((profile-cut)/(1.-cut),0.,1.);
  // Thin ice has a sharp optical boundary but less material per metre.
  float scale=block.z;
  return scale*pow(remapped*scale,.30+.30*scale);
}
float formSample(vec3 q,vec4 tiles,float amount,float profile,vec4 block,float level,float nearWeight){
  vec4 grain=textureLod(formNoise,grainPosition(q,tiles),level);
  return formErosion(profile,block,amount,grain,nearWeight);
}
`,Vt=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``);function Ht(e,t=!1){return e?`
uniform highp sampler3D formLightGrid;
uniform vec4 formAtlas;
${Vt(e,e=>`${t?``:`uniform highp sampler3D formData${e};
uniform highp sampler3D formBounds${e};
uniform vec4 formGrain${e},formCells${e};
`}uniform vec4 formCentre${e},formScale${e},formMap${e};
uniform vec2 formTurn${e};
`)}
// Bearing is clockwise from -Z. Do not normalize the transformed ray:
// the slab parameters must remain world metres under non-uniform scale.
vec3 formLocal(vec3 p,vec2 turn,vec3 scale){
  return vec3(dot(p.xz,turn),p.y,p.z*turn.x-p.x*turn.y)*scale;
}
vec2 formInterval(vec3 p,vec3 dir){
  vec3 safe=mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))/max(abs(dir),vec3(1.e-12));
  vec3 a=-p*safe;
  vec3 b=(vec3(1.)-p)*safe;
  vec3 lo=min(a,b),hi=max(a,b);
  return vec2(max(lo.x,max(lo.y,lo.z)),min(hi.x,min(hi.y,hi.z)));
}
vec4 formGrid(vec3 q,vec4 box){
  vec3 cell=clamp(q*box.xyz,vec3(.5),box.xyz-.5);
  cell.z+=box.w;
  vec4 v=textureLod(formLightGrid,cell*formAtlas.xyz,0.);
  return vec4((exp2(v.r*16.)-1.)/64.,v.g,v.b,(exp2(v.a*16.)-1.)/64.);
}
${t?`
// Ground receivers see the complete column in either direction along
// the projection, clipped at ground height.
float formColumn(vec3 p){
  float optical=0.;
  ${Vt(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  if(sunDir.y>.00001)hit${e}.x=max(hit${e}.x,-p.y/sunDir.y);
  if(sunDir.y<-.00001)hit${e}.y=min(hit${e}.y,-p.y/sunDir.y);
  if(hit${e}.y>hit${e}.x)optical+=formGrid(pos${e}+dir${e}*hit${e}.x,formMap${e}).x;
  `)}
  return optical;
}
`:`
${Bt}
// The first part of the solar path is marched with detail. The lookup
// starts *after* that part to avoid counting the first two samples twice.
// Other boxes intercept the light even when the point lies outside them.
vec4 formLighting(vec3 p,float footprint,float eye,vec4 centreWater){
  vec4 light=vec4(0.,1.,1.,0.);
  ${Vt(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  vec4 sky${e}=vec4(0.,1.,1.,0.);
  if(pos${e}.y<1.&&pos${e}.x>0.&&pos${e}.x<1.&&pos${e}.z>0.&&pos${e}.z<1.){
    sky${e}=formGrid(pos${e},formMap${e});
    light.a+=sky${e}.a;
  }
  if(hit${e}.y>max(0.,hit${e}.x)){
    float end=max(0.,hit${e}.x);
    vec4 farLight=vec4(0.,1.,1.,0.);
    float variation=0.;
    if(hit${e}.x<=0.){
      // Reuse the primary density, then take just two more probes.
      // The weights sum to one, with a first moment of half the chord.
      end=min(hit${e}.y,min(297.5,3.5/length(dir${e}*formCells${e}.xyz)));
      float mip=max(0.,log2(max(.001,footprint*128./formCells${e}.w)));
      float startMass=centreWater.${`xyzw`[e]};
      float mass=.08*startMass;
      for(int tap=0;tap<2;tap++){
        float f=tap==0?.25:.70;
        vec3 q=pos${e}+dir${e}*(end*f);
        vec4 block=textureLod(formBounds${e},q,0.);
        if(block.x<.50196){
          float profile=textureLod(formData${e},q,0.).x;
          if(profile>.001){
            float amount=formSample(q,formGrain${e},formScale${e}.w,profile,block,mip,eye);
            mass+=(tap==0?.32:.60)*amount;
          }
        }
      }
      variation=min(1.,24.*abs(startMass-mass));
      light.r+=mass*end*${Re}*formCentre${e}.w;
    }
    if(end<hit${e}.y)farLight=formGrid(pos${e}+dir${e}*end,formMap${e});
    // Exponentiating a filtered column underestimates transmission at
    // a grazing boundary. Limit this correction to varying densities
    // and partially transmitting columns. Preserve solid shadows.
    light.r+=farLight.r*(1.-.30*variation*max(0.,1.-.25*farLight.r));
    if(hit${e}.x<=0.){
      light.g*=sky${e}.g;
      light.b*=sky${e}.b;
    }else{
      light.g*=farLight.g;
      light.b*=farLight.b;
    }
  }
  `)}
  return light;
}
// A saturated core seen from within is an even grey. Real towers are
// stirred by dry air, so open rooms, walls and passing shreds around an
// eye inside one. The outside view never samples this field.
float formFold(vec3 p,bool fine,float level){
  vec4 wide=textureLod(formNoise,p.xzy/1390.+.31,0.);
  float wall=.64*wide.r+.36*wide.b;
  if(fine){
    vec4 fold=textureLod(formNoise,p.zxy/431.+.19*wide.gba,max(0.,level-1.));
    vec4 thread=textureLod(formNoise,p.yzx/113.+.23*fold.gbr,level+.1);
    wall+=.21*(fold.b-.46)+.1*(fold.r-.54)+.15*(thread.a-.46);
  }
  return wall;
}
float formShred(vec3 p,float level){
  vec4 bend=textureLod(formNoise,p/610.,0.);
  vec4 thread=textureLod(formNoise,p.yzx*vec3(2.1,1.,1.)/217.+.31*bend.rgb,level);
  return smoothstep(.5,.78,.5*thread.a+.5*bend.b);
}
// A span ends at the next entry or exit, including across nested boxes.
vec2 formEvent(float cursor,vec2 interval,vec2 state){
  if(interval.y<=interval.x||cursor>=interval.y)return state;
  if(cursor<interval.x)return vec2(min(state.x,interval.x),state.y);
  return vec2(min(state.x,interval.y),state.y+1.);
}
`}
`:``}var Ut=3.5;function Wt(e){return`
    vec2 bank=bounds.xy;
    if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)bank.y=bank.x;
    float bankRate=1./max(.0001,span);
    float limit=groundLimit(h);
    ${Vt(e,e=>`
    vec3 localRay${e}=formLocal(ray,formTurn${e},formScale${e}.xyz);
    vec3 localEye${e}=formLocal(origin-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
    vec2 box${e}=formInterval(localEye${e},localRay${e});
    box${e}.x=max(0.,box${e}.x);
    box${e}.y=min(limit,box${e}.y);
    float metres${e}=1./max(.0000001,length(localRay${e}*formCells${e}.xyz));`)}
    // How deep the eye itself sits in a cloud, 0 outside.
    float within=0.;
    ${Vt(e,e=>`if(box${e}.y>0.&&box${e}.x<=0.){
      within=max(within,smoothstep(.45,.98,textureLod(formData${e},localEye${e},0.).r));
    }
    `)}
    float cursor=0.;
    // Both reduced targets use subpixel jitter. Cuts and exports set
    // jitter to zero and keep metre-scale strides throughout.
    float coneSpacing=jitter>0.&&jitter<1.?halfPixel*1.43:0.;
    float qualityStep=1.+.42*max(0.,6.-float(lightSteps));
    for(int part=0;part<${2*e+2};part++){
      if(trans<.008)break;
      vec2 edge=formEvent(cursor,bank,vec2(limit,0.));
      ${Vt(e,e=>`edge=formEvent(cursor,box${e},edge);
      `)}
      float start=cursor;
      cursor=edge.x;
      if(cursor<=start)break;
      if(edge.y<=0.)continue;
      float width=cursor-start;
      bool inBank=start>=bank.x&&start<bank.y;
      bool inForm=!inBank||edge.y>1.5;
      float cell=width,nearEye=0.,samples=1.;
      if(inBank&&layerScale<=1.){
        float portion=sqrt((cursor-bank.x)*bankRate)-sqrt((start-bank.x)*bankRate);
        samples=max(1.,ceil(mix(width*bankRate,portion,focus)*float(steps)));
        cell=width/samples;
        nearEye=.94*(1.-smoothstep(0.,170.,start));
      }
      float growth=2.*nearEye*cell/samples;
      float bankStep=cell*(1.-nearEye)+.5*growth;
      if(inBank&&layerScale>1.){
        // Count cells in the same reciprocal coordinates used by the
        // unsplit bank. Re-entering after a form keeps its local rate.
        float depth=anchor+(start-bank.x);
        samples=max(1.,ceil(width/(unit*depth*(depth+width))));
        bankStep=projectedStride(depth,unit);
      }
      float bankLeft=bankStep;
      // Keep one last step for each remaining bank cell.
      float reserve=inBank?samples-1.:0.;
      float frontEdge=start;
      // Only the coarse bank cells move on in motion. The fine steps of a
      // form have no visible pattern, and moving them would shimmer.
      float roam=step(1.,jitter);
      if(inBank)roam=max(roam,far);
      if(within>0.)roam=1.;
      float litAt=-100.,lightDepth=0.,ceiling=0.;
      vec4 sampledLight=vec4(0.,0.,0.,-1.);
      float denseStep=1.;
      vec4 weighted=vec4(0.),waterSum=vec4(0.);
      float sumWeight=0.,atLight=0.,formMass=0.;
      ${Vt(e,e=>`bool activeBox${e}=start>=box${e}.x&&start<box${e}.y;
      `)}
      for(int i=0;i<1536;i++){
        if(frontEdge>=cursor||trans<.008)break;
        float stepSize=bankLeft;
        if(inForm){
          float adaptive=max(qualityStep*max(1.,.08*sqrt(frontEdge)),min(14.,coneSpacing*frontEdge));
          // A saturated interior has no moving silhouette. Take longer
          // steps there, keeping the minimum rate at all interfaces.
          float budget=(cursor-frontEdge)/max(1.,float(1536-i)-reserve);
          stepSize=min(bankLeft,max(budget,max(adaptive,denseStep)));
        }
        stepSize=min(stepSize,cursor-frontEdge);
        float nearby=1.-smoothstep(70.,150.,frontEdge);
        float phase=.054+.892*fract(n+jitter*max(roam,nearby));
        float distance=frontEdge+stepSize*phase;
        vec4 local=vec4(0.);
        vec4 centreWater=vec4(0.);
        if(inForm){
          float skip=cursor-frontEdge;
          ${Vt(e,e=>`
          if(activeBox${e}){
            vec3 q=localEye${e}+localRay${e}*distance;
            vec4 block=textureLod(formBounds${e},q,0.);
            float signedVoxels=(block.r*255.-110.)*.25;
            float sdf=signedVoxels-${Ut};
            skip=min(skip,sdf*metres${e});
            if(sdf<0.){
              float profile=textureLod(formData${e},q,0.).r;
              if(profile>.091*formScale${e}.w){
                float mip=max(0.,log2(max(.001,distance*halfPixel*128./formCells${e}.w)));
                float water=formSample(q,formGrain${e},formScale${e}.w,profile,block,mip,nearby);
                centreWater.${`xyzw`[e]}=water;
                local+=water*formCentre${e}.w*vec4(1.,profile,2.*block.a-1.,max(0.,-signedVoxels));
              }
            }
          }`)}
          if(within>0.&&local.x>0.){
            float open=within*(1.-smoothstep(420.,1250.,distance));
            vec3 place=origin+flow+ray*distance;
            float level=log2(1.+distance*.011);
            float wall=smoothstep(.54,.645,formFold(place,true,level));
            float thin=mix(1.,.0006+.015*formShred(place,level)+.4*wall*wall,open);
            local*=thin;centreWater*=thin;
          }
          // Measured at a jittered point within the cell. The whole
          // proposed wider interval lies inside the safe radius.
          // Never average light across the gap left by a jump.
          if(skip>stepSize&&sumWeight==0.){
            stepSize=min(skip+stepSize*phase,min(cursor-frontEdge,bankLeft));
            distance=frontEdge+stepSize*phase;
          }
        }
        frontEdge+=stepSize;
        // A form can split one bank interval into many short
        // steps. Grow the next interval only after consuming this one.
        if(inBank){
          bankLeft-=stepSize;
          if(bankLeft<.005){
            reserve=max(0.,reserve-1.);
            if(layerScale>1.)bankStep=projectedStride(anchor+(frontEdge-bank.x),unit);
            else bankStep+=growth;
            bankLeft=bankStep;
          }
        }
        denseStep=(1.+4.*smoothstep(.65,.97,local.y))*(1.+1.6*within);
        if(within>0.)denseStep=max(denseStep,5.*within);
        // Outside a bank, combine up to four adjacent primary samples.
        // Each keeps its exact Beer weight. Evaluate the light once at
        // their opacity-weighted centre and flush at the span boundary.
        // Bank overlaps still integrate the two sources at every step.
        if(!inBank){
          if(local.x>.002){
            float opacity=1.-exp(-stepSize*local.x*${Re});
            float piece=(1.-sumWeight)*opacity;
            weighted+=vec4(local.x,local.yzw/local.x)*piece;
            atLight+=distance*piece;
            sumWeight+=piece;
            waterSum+=centreWater*piece;
          }
          if(i%4!=3&&frontEdge<cursor&&i<1535)continue;
          if(sumWeight<=0.)continue;
          float invPiece=1./sumWeight;
          local=weighted*invPiece;
          local.yzw*=local.x;
          distance=atLight*invPiece;
          nearby=1.-smoothstep(70.,150.,distance);
          centreWater=waterSum*invPiece;
          formMass=sumWeight;
          sumWeight=0.;
          weighted=vec4(0.);
          waterSum=vec4(0.);
          atLight=0.;
        }`}var Gt=`
float cloudLobe(float cosine,float g){
  float v=1.+g*g-2.*g*cosine;
  return (1.-g*g)/(v*sqrt(v));
}
float firstPhase(float cosine){
  return .87*cloudLobe(cosine,.765)+.13*cloudLobe(cosine,-.295);
}
`,Kt=Gt+`
float formDirect(float phase,float optical){
  return .995*phase*exp(-optical);
}
`,qt=Kt+`
vec2 formIndirect(vec4 physical,vec4 light,float cosine,float elevation,float up){
  float profile=physical.y;
  float slope=physical.z;
  float depth=light.r;
  float narrow=light.g;
  float broad=light.b;
  float roof=light.a;
  float forward=max(cosine,0.);
  float inner=profile*(.64+.36*smoothstep(0.,2.8,physical.w));
  // Angular spreading with successive collisions lets forward-scattered
  // light reach the observer even through an optically thick sunward core.
  float gain=1.-.30*forward*forward;
  float reach=exp(-depth*gain*.288*(1.-.429*inner));
  float probability=1.-exp(-14.*profile);
  // Illumination from a neighbouring head requires both a bright
  // neighbourhood and scattering material along the local light path.
  float scatter=1.-narrow;
  float supply=.369+2.07*physical.x+1.024*(1.-broad)+.084*up+
    elevation*(.495*slope+.516*scatter);
  float local=probability*max(.04,supply)*(1.+.858*pow(forward,7.42))*reach;
  float neighbours=.307*broad*scatter;
  float exposed=.5+.5*slope;
  float sky=sqrt(max(0.,1.-profile))*exp(-.205*roof);
  float ambient=(.176+.558*exposed+.096*broad+.025*up)*exp(-.0063*roof)+sky*.13*(1.+up);
  return vec2(local+neighbours,ambient);
}
`;function Jt(e,t){return`
vec3 lightForm(vec3 p,vec4 physical,vec4 light,float mu,float phase,float rise,float h,float sunGain){
  float direct=formDirect(phase,light.x);
  vec2 response=formIndirect(physical,light,mu,rise,h);
  ${e?`float z=clamp(p.y*.001,0.,80.);
  vec3 beam=airSunAt(z,rise)*(airGain*.07957747);
  vec3 diffuse=airSoftAt(z,rise)*airGain+horizonColor*.435;`:`vec3 beam=airSun*.58;
  vec3 diffuse=horizonColor*.78;`}
  float energy=sunGain${t?`*exp(-2.36*midCover)`:``};
  // Convert the directional term into radiance using the incident
  // beam. The downward-facing surface sees reflected irradiance from
  // the ground as well as the sky through the surrounding cloud.
  float down=smoothstep(.04,.77,-physical.z);
  float exposed=down*(1.-exp(-light.a*.32));
  vec3 reflected=(beam*(energy*4.*max(0.,rise))+.54*diffuse)*vec3(.19,.132,.068);
  vec3 lit=beam*(energy*(direct+response.x)*.75)+diffuse*(response.y*(1.-.24*exposed));
  lit+=reflected*(.36*exposed);
  vec3 lunar=horizonColor*response.y+vec3(.024,.037,.067)*lightMix.y*(direct+response.x);
  return mix(lit,lunar,night);
}
`}function Yt(){let e={matrixWorld:new m,matrixWorldInverse:new m,projectionMatrix:new m,rayBasis:new a,asymmetric:!1,scaled:!1},t=new a,r=new m,i=new n,o=new a,s=new a,c=new n,l={value:new a},u={value:new a},d={value:new a},f={value:0};function p(n,a,p=!0){e.projectionMatrix.copy(n.projectionMatrix);let m=e.projectionMatrix.elements,h=m[0],g=m[5],_=m[4],v=m[1],y=m[8],b=m[9];if(!Number.isFinite(h+g+y+b+_+v)||h<=0||g<=0||h*g<=_*v)throw RangeError(`Expected a finite perspective projection`);let x=o.setFromMatrix4(n.matrixWorld).determinant();if(!x||!Number.isFinite(x))throw RangeError(`Expected an invertible camera transform`);let S=Math.abs(x-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=S,S?e.matrixWorld.copy(n.matrixWorldInverse).invert():e.matrixWorld.copy(n.matrixWorld);let C=e.rayBasis;e.asymmetric=!!(y||b||_||v),e.asymmetric?C.set(h,_,y,v,g,b,0,0,1).invert().multiply(s.set(h,0,0,0,g,0,0,0,1)):C.identity(),S?(i.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(n.matrixWorldInverse)),c.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(e.matrixWorld).transpose())):(i.copy(a.skyAxis.value).transformDirection(n.matrixWorldInverse),c.copy(i));let{x:w,y:T,z:E}=i,{x:D,y:O,z:k}=c,A=p&&k+D*C.elements[6]+O*C.elements[7]>0&&a.mode.value===0&&a.heightASL.value<217;A?(t.set(1-2*w*D,-2*w*O,-2*w*k,2*T*D,2*T*O-1,2*T*k,-2*E*D,-2*E*O,1-2*E*k),r.setFromMatrix3(t),S?r.invert():r.transpose(),e.matrixWorld.multiply(r),m[1]*=-1,m[4]*=-1,m[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let j=l.value.set(h*.5,m[4]*.5,(m[8]-1)*.5,m[1]*.5,g*.5,(m[9]-1)*.5,0,0,-1);if(f.value=S||e.asymmetric?1:0,f.value&&d.value.copy(j).invert().premultiply(o.setFromMatrix4(e.matrixWorld)),j.multiply(t),u.value.copy(j),a.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(u.value.multiply(C),A){let e=C.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}a.cameraBasis.value.multiply(r.setFromMatrix3(C))}return a.aspect.value=g/h,a.tanFov.value=1/g,e}return{projection:l,screen:u,skyToWorld:d,correctView:f,aim:p}}var Xt=`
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
 }`,Zt=(e=!1)=>`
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
   ${e?`// The longitude footprint contracts towards the pole.
   float pitch=78.*3.14159265359*pixelSize.y;
   float spread=size*size+.125*pitch*pitch*(2.-ray.y*ray.y);`:`vec3 dx=dFdx(grid),dy=dFdy(grid);
   float spread=size*size+.125*(dot(dx,dx)+dot(dy,dy));`}
   float k=exp2(-max(0.,dsq-axial*axial)/spread)*size*size/spread;
   float lum=seed.y*seed.y;
   return mix(vec3(.62,.78,1.),vec3(1.,.79,.52),seed.x)*k*fall*lum*lum*1.72;
 }
 vec3 visibleStars(vec4 sky,vec3 r){
   float clear=clamp((sky.a-2350.)/(12000.*layerScale-2350.),0.,1.)*smoothstep(.054,.26,dot(r,skyAxis));
   float dark=1.-smoothstep(.017,.153,dot(sky.rgb,vec3(.213,.715,.072)));
   return starlight(r)*clear*smoothstep(.67,.996,night)*dark*(1.-haze);
 }
`,Qt=`
 varying vec3 skyCoord,worldRay;
 uniform sampler2D skyTexture;
 uniform vec3 horizonColor,skyAxis;
 uniform float night,haze,layerScale;
 uniform int mode;
 uniform mat3 skyToWorld;
 uniform int correctView,skyDither;
 ${Zt()}
 void main(){
   vec2 p=skyCoord.xy/max(.0001,skyCoord.z);
   vec4 sky=texture2D(skyTexture,p);
   vec3 radiance=sky.rgb;
   if(night>.61&&mode==0){
     vec3 r=normalize(worldRay);
     if(correctView!=0)r=normalize(skyToWorld*skyCoord);
     radiance+=visibleStars(sky,r);
   }
   vec2 edge=min(p,1.-p);
   if(skyCoord.z<=0.||min(edge.x,edge.y)<0.)radiance=horizonColor;
   gl_FragColor=vec4(radiance,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   // Static interleaved gradient noise. WebGL outputs display values
   // here. WebGPU maps its linear framebuffer later, so approximate
   // one display code step from the local scene radiance.
   if(skyDither>0&&mode==0){
     float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
     vec3 outputRGB=gl_FragColor.rgb;
     vec3 quant=vec3(1.);
     if(skyDither==2)quant=min(vec3(3.25),.221+outputRGB*(3.08+outputRGB));
     gl_FragColor=vec4(max(vec3(0.),outputRGB+grain*quant*(1.12/255.)),1.);
   }
 }`,$t=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,en=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`,tn=`if(trans<.997){
    float eyeKm=max(.0005,heightASL*.001);
    float cloudKm=.001*distanceSum/(1.-trans);
    vec3 front=airGlow(eyeKm,h,dot(solarDir,skyAxis),sunCos,0.,cloudKm,10);
    front=airUnderDeck(front,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,eyeKm));
    colour=colour*airPass(eyeKm,h,cloudKm)+front*(1.-trans);
  }
  `,nn=`if(stormTiming.y>0.){
          float belly=(1.-smoothstep(.09,.62,y))*stormTiming.y;
          float heavy=belly*smoothstep(.13,2.1,lightDepth+.71*ceiling);
          radiance*=mix(vec3(1.),vec3(.39,.5,.68),heavy);
        }
        if(vortexDisc.w>0.){
          // The thick turning deck lets less light through its base.
          radiance*=mix(vec3(1.),vec3(.3,.36,.45),min(1.,vortexShade(p.xz))*(1.-smoothstep(.2,.8,y)));
        }
        if(charge>0.)radiance+=lightDischarge(p,density,y);`,rn=(e,t,n)=>`if(span>0.){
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
    for(int i=0;i<${n?320:128};i++){
      if(i>=steps||trans<.008)break;
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float density=cloudDensity(p,y,filterLevel,true);
      if(density>.002){
        float mass=1.-exp(-density*stepSize*absorb);
        float solarRise=slope+distance*(mu-h*slope)/airRadius;
        float lightDepth=sunlight(p,y,solarRise,density);
        float ceiling=lightSteps<4?density:cloudDensity(p+skyAxis*33.,y+33./layerDepth,.83,false);
        ${e?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        vec3 radiance=lightCloud(lightDepth,density,y,mu,front,sunGain,ceiling);
        ${nn}
        float air=exp(-distance*(${t?`.000086*front+.00112*haze`:`.000059+.000086*front+.00112*haze+.000056*(1.-smoothstep(.023,.16,h))`}));
        radiance=mix(horizonColor*vec3(.58,.68,.87),radiance,air);
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      distance+=stepSize;
    }
  }`;function an({volume:e,intersection:t=en,shadow:n=z,curtain:r=R,column:i=L,beams:a=j,atmosphere:o=!1,layered:s=!1,forms:c=0,raised:l=c>0,panorama:u=!1,network:d=``,attenuated:f=!1,calm:p=!1}={}){let m=`
precision highp float;
varying vec2 uvSky;
${u?`uniform vec2 stripe;`:`uniform mat4 cameraBasis;
uniform float aspect,tanFov;
uniform vec2 offset;`}
uniform float jitter;
uniform vec2 pixelSize;
uniform int steps,mode,lightSteps;
uniform float sampleBudget,bow;
uniform float flashScale;
uniform vec4 discharge;${f?`
uniform vec4 formSunLoss;`:``}
${e??St(s,l)}
${Tt(s,l)}
${Ht(c)}
${Nt(o,s)}
${c?(d?Kt+d:qt)+Jt(o,s):l?Gt:``}
${zt(s,o,l)}
${r}
${s?B:``}
${n}
${i}
${a}
${t}
// Longer intervals near the horizon sample a prefiltered version of the
// volume. The close light taps are kept tight to recover the small lobes.
vec3 lightDischarge(vec3 p,float rho,float height){
  vec3 delta=(p-flashPoint)/flashScale;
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
  float scattered=(.088+.91*rho)*depth${c?`*exp(-rho*(1.15+nearby))`:``};
  float energy=charge*(.023+1.16*spread+3.89*arc)+discharge.x*(.38+6.6*arc)*spread;
  float flicker=(2.3*fork+reach)*discharge.x;
  vec3 glow=vec3(.318,.346,1.)*discharge.z*(1.37*spread+reach*1.72+fork*.79);
  return (vec3(.474,.564,1.)*(energy+flicker)+glow)*scattered*(1.+.32*height);
}
float sunlight(vec3 p,float h,float solarRise,float density){
  float tau=1.27*density;
  ${c?`if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)return 0.;
  // An isolated form may lie entirely below the ordinary bank.
  float entry=0.;
  if(h<0.&&solarRise>.00001)entry=-h*layerDepth/solarRise;
  if(h>1.&&solarRise<-.00001)entry=(1.-h)*layerDepth/solarRise;`:``}
  float d=6.4;
  // xy advance the probe distance and zw weight the optical path in metres.
  vec4 stride=vec4(1.81,6.,.835,6.);
  float lod=.0,lodStep=.445;
  ${s?`${l?`int firstTap=0;
  float extra=0.;`:``}
  // Truncating the high-quality sequence reaches only 38 m at
  // low and 141 m at medium. Spread the same taps across the bank
  // so even the three-tap path checks the far side (~257 m).
  if(lightSteps<4){
    d=13.;stride=vec4(3.9,12.,1.45,17.);
    lod=.245;lodStep=.91;
  }else if(lightSteps<6){
    stride=vec4(2.2,4.4,.935,5.6);
    lodStep=.53;
    ${l?`// Interpolate the 6.4 m probe between the primary density and
    // the 18.48 m probe. Split its 11.584 m weight in that ratio.
    // The form chord has its own integral and must not enter twice.
    tau+=7.572*density;
    extra=4.012;
    d=18.48;
    firstTap=1;`:``}
  }`:``}
  for(int i=${s&&l?`firstTap`:`0`};i<6;i++){
    if(i>=lightSteps)break;
    float probe=d*layerScale;
    float y=h+${c?`(entry+probe)`:`probe`}*solarRise/layerDepth;
    if(y>=1.||y<0.)break;
    float mass=cloudDensity(p+sunDir*${c?`(entry+probe)`:`probe`},y,float(i)*lodStep+lod,${l?`i==0`:`i<2`}&&lightSteps>3);
    tau+=mass*(d*stride.z+stride.w${s&&l?`+extra`:``});
    ${s&&l?`extra=0.;`:``}
    if(tau>126.)break;
    d=stride.x*d+stride.y;
  }
  return .060*tau;
}
${l?`// Uniform steps in reciprocal distance keep the first kilometres
// stable on a long horizon ray. The metric width of a cell grows
// towards the far end. One division, no extra volume taps.
float projectedStride(float depth,float unit){
  float f=depth*unit;
  return depth*f/max(.00001,1.-f);
}`:``}
vec4 trace(vec3 ray){
  float h=dot(skyAxis,ray),mu=dot(sunDir,ray),sunCos=dot(solarDir,ray);
  ${o||c?``:`if(mode==0&&h<-.075&&heightASL<baseHeight-90.${s?`&&showerCell.z<=0.`:``})return vec4(horizonColor,12000.);`}
  vec3 bounds=cloudRange(heightASL,h,groundLimit(h));
  float halfPixel=pixelSize.y*${u?`1.570796327`:`tanFov*1.4`};
  vec3 sky=skyLight(ray,h,sunCos,halfPixel);
  ${s?l?`mat4 sheets=upperSky(sky,ray,h,sunCos,halfPixel);
  sky=sheets[0].rgb;`:`if(h>0.)sky=upperSky(sky,ray,h,sunCos,halfPixel)[0].rgb;`:`float iceAt=sheetDistance(h,1550.);
  vec4 ice=highIce(ray,${l?`abs(h)`:`h`},iceAt);
  ${c?`ice.a*=smoothstep(.0,.11,cloud);`:``}
  sky=mix(sky,ice.rgb,ice.a);`}
  float trans=1.,distanceSum=0.;
  vec3 colour=vec3(0.);
  float span=bounds.y-bounds.x;
  vec2 texel=${u?`vec2(min(uvSky.x,1.-uvSky.x),stripe.x+uvSky.y*stripe.y)/pixelSize`:`gl_FragCoord.xy`};
  vec3 rnd=fract(texel.xyx*vec3(.1031,.103,.0973));
  rnd+=dot(rnd,rnd.yzx+33.33);
  float noise=fract((rnd.x+rnd.y)*rnd.z);
  ${l?u?`// The panorama has no spatial resolve pass.
  float n=fract(52.9829*fract(dot(texel,vec2(.06711056,.00583715)))+noise);
  float far=0.;`:`// Each 3 x 3 neighbourhood visits all nine strata once. Randomise
  // inside the stratum so thin oblique decks do not develop bands.
  float stratum=dot(floor(texel),vec2(3.,2.));
  float n=fract((stratum+(layerScale>1.?mix(noise,.5,.35):noise))/9.);
  // Nine strata leave nine faint contours per cell. A settling view has
  // time for a stratified average at each pixel, from a random start.
  if(jitter>=1.)n=noise;
  // In motion move the whole ray on, so that the history averages the
  // strata of a distant bank instead of keeping them on the screen.
  float far=${s?`layerScale>1.?1.:`:``}step(1.,jitter);`:`// Scramble the first sample across rows in a layered sky. Thin, oblique
  // decks otherwise expose the interleaved pattern at a camera cut.
  float n=fract(52.9829*fract(dot(texel,vec2(.06711056,.00583715)))+jitter);${s?`
  n=fract(n+noise);`:``}`}
  ${l?`if(${c?`groundLimit(h)>0.`:`span>0.&&(cloud>0.||stormTiming.y>0.||vortexDisc.w>0.)`}){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=(1.-.63*front)*(.92+.18*slope)*lightMix.x;
    float absorb=cloudExtinction();
    vec3 phaseLight=cloudPhase(mu);
    float falloff=${o?`.000086*front+.00112*haze`:`.000059+.000086*front+.00112*haze+.000056*(1.-smoothstep(.023,.16,h))`};
    // Let distant edges pick up the sky along this ray. Cap the aureole
    // so the sun cannot turn a whole column of haze into a second disc.
    vec3 veilTint=mix(horizonColor*vec3(.68,.75,.9),min(sky,horizonColor*1.4),.48*(1.-front));
    // Keep the bank's filter continuous across the sides of each box.
    // A cut spends more samples but should preserve the physical spectrum.
    // Use the continuous footprint of the outer shell, even where an
    // empty gap opens up at the base. Close cells have tighter spacing.
    float filterSpan=bounds.z-bounds.x;
    float lateral=halfPixel*(bounds.x+filterSpan*.245);
    float focus=.94*(1.-smoothstep(0.,170.*layerScale*layerScale,bounds.x));
    float lod=log2(max(.001,max(filterSpan/(sampleBudget*14.),lateral*.57)/layerScale));
    float filterLevel=clamp(lod*.55,0.,2.77);
    filterLevel=mix(filterLevel,clamp((lod+.64)*${s?`1.19`:`.98`},0.,5.6),focus);
    float fineAtEye=.42*focus*filterLevel;
    ${s?`// Prefilter wide cells on grazing rays. A single bank footprint
    // prevents a change of mip where a box clips the integration range.
    filterLevel=max(filterLevel,clamp((lod+.73)*(1.-focus),0.,3.7));
    // The squared spacing of the near-eye quadratic sequence grows
    // linearly with distance. Prefilter the fine layer at that footprint,
    // independent of how many form boundaries split the ray.
    float cone=.36*filterSpan/(sampleBudget*sampleBudget*layerScale*layerScale);
    filterLevel=max(0.,filterLevel-1.11*(1.-1./layerScale));
    float grazing=.65*focus*smoothstep(22000.,85000.,filterSpan);`:``}
    // Anchor the near samples when the far edge moves rapidly on a
    // tangent ray. Short paths retain the full budget. The integral
    // always stops at the actual bank boundary.
    float anchor=7550.+.58*bounds.x;
    float reach=span*(1.+3.*smoothstep(1000.,3800.,span));
    float endRange=max(span,clamp(reach,0.,40000.));
    float unit=endRange/((anchor+endRange)*anchor*float(steps));
    ${c?Wt(c):`float start=bounds.x,width=span;
    int countHere=steps;
    // A linear progression of cell widths gives a quadratic distribution
    // near the lens. Their sum is exactly width, even on a jittered ray.
    float cell=width/float(countHere);
    float nearEye=focus;
    float growth=2.*nearEye*cell/float(countHere);
    float stepSize=cell*(1.-nearEye)+.5*growth;
    if(layerScale>1.)stepSize=min(width,projectedStride(anchor,unit));
    float phase=.054+.892*fract(n+jitter*max(far,1.-smoothstep(70.,150.,start)));
    float distance=start+stepSize*phase;
    float litAt=-100.,lightDepth=0.,ceiling=0.;
    for(int i=0;i<${u?320:128};i++){
      if(i>=countHere||trans<.008)break;`}
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float level=filterLevel-fineAtEye*max(0.,1.-distance*.00076/layerScale);
      ${s?`level=max(level,focus*.5*log2(max(1.,(distance-bounds.x)*cone)));
      // In an elevated field a single ray can run to the horizon.
      // Limit its near filter by distance to this sample, especially
      // while crossing the outer shell in a climb.
      if(layerScale>1.)level=min(level,max(.72,log2(1.54+distance*.00131/layerScale))+grazing);`:``}
      ${c?`float bankDensity=0.;
      if(inBank)bankDensity=cloudDensity(p,y,level,true);
      float formDensity=local.x*${Re}/absorb;
      float density=bankDensity+formDensity;`:`float density=cloudDensity(p,y,level,true);`}
      if(${c?`!inBank||`:``}density>.002){
        float mass=${c?`!inBank?formMass:`:``}1.-exp(-density*stepSize*absorb);
        // A form group always gets a fresh light probe. The bank may
        // share probes in the opaque tail, within the same span.
        ${c?`float profile=local.y/max(.000001,local.x);
        if(!inBank||trans>.25||distance-litAt>38.||(local.x>0.&&abs(sampledLight.a-profile)>.13)){`:`if(trans>.25||distance-litAt>38.){`}
          ${c?`float roomLight=1.;`:``}
          float solarRise=slope+distance*(mu-h*slope)/airRadius;
          lightDepth=sunlight(p,y,solarRise,${c?`bankDensity`:`density`});
          if(lightSteps>=4${c?`&&inBank`:``}){
            ceiling=cloudDensity(p+skyAxis*(33.*layerScale),y+33.*layerScale/layerDepth,.83,false);
          }${c?`else ceiling=bankDensity;`:``}
          ${c?`vec4 formSun=formLighting(p,distance*halfPixel,nearby,centreWater);
          if(within>0.){
            // The same rooms let the sun in from its side.
            float open=within*(1.-smoothstep(420.,1250.,distance));
            vec3 to=p+flow+sunDir*24.;
            vec3 folds=vec3(formFold(to,true,.8),formFold(to+sunDir*62.,true,1.4),formFold(to+sunDir*190.,false,0.));
            float shade=dot(smoothstep(vec3(.485),vec3(.625),folds),vec3(.4,.35,.25));
            formSun.r=mix(formSun.r,.15+.04*min(formSun.r,20.)+30.*shade*shade,open);
            formSun.gb=mix(formSun.gb,vec2(1.-shade,1.-.8*shade),open);
            formSun.a=mix(formSun.a,2.+45.*shade,open);
            // Beyond the rooms the cloud closes. It glows towards the sun
            // and falls off to a dark blue grey on the other side.
            float towards=max(0.,mu);
            float glow=.5+.55*pow(towards,3.)+.7*pow(towards,14.);
            float lit=(1.-shade)*(1.-shade)*(.3+.7*towards*towards);
            roomLight=mix(1.,mix(glow,.4+1.6*lit,open),within);
          }
          formSun.r+=lightDepth;
          formSun.gb*=exp(-lightDepth*vec2(.73,.38));
          lightDepth=formSun.r;
          // Share vertical cover in both directions. The bank contributes
          // its existing 33 m probe and the placements their full columns.
          float bankCover=ceiling;
          if(inBank)ceiling=max(ceiling,1.-exp(-.39*formSun.a));
          formSun.a+=1.98*bankCover;
          sampledLight.a=-1.;
          if(local.x>.0){
            vec4 physical=vec4(min(1.,local.x),local.yzw/local.x);
            ${f?`// The same density weights as the medium mixture. Shield
            // folds more than exposed caps; leave sky fill and bank light alone.
            float loss=dot(centreWater,formSunLoss)/local.x;
            float gain=sunGain*(1.-loss*(1.-.5*formSun.g));
            `:``}sampledLight=vec4(lightForm(p,physical,formSun,mu,phaseLight.x,slope,h,${f?`gain`:`sunGain`}),profile);
            sampledLight.rgb*=mix(vec3(.8,.92,1.1)*roomLight,vec3(roomLight),smoothstep(.1,.8,roomLight));
          }`:``}
          litAt=distance;
        }
        ${c?``:`if(lightSteps<4)ceiling=density;`}
        ${c?`float fraction=formDensity/density;
        if(!inBank)ceiling=0.;
        ceiling=clamp(ceiling,0.,1.);`:``}
        ${s?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        ${c?`vec3 radiance=vec3(0.);
        if(bankDensity>.0)radiance=lightCloud(lightDepth,bankDensity,y,phaseLight,front,sunGain,ceiling);
        if(local.x>.0){
          radiance=mix(radiance,sampledLight.rgb,fraction);
          y=clamp(mix(y,profile,fraction),0.,1.);
        }`:`vec3 radiance=lightCloud(lightDepth,density,y,phaseLight,front,sunGain,ceiling);`}
        ${c&&s?`// Applying a sheet to every contribution behind it, including
        // the sky, gives the same weights as splitting the integral there.
        if(distance>sheets[3].x){
          vec4 sheet=sheets[1];
          if(distance>sheets[3].y)sheet=sheets[2];
          radiance=radiance*sheet.a+sheet.rgb;
        }`:c?`if(distance>iceAt)radiance=mix(radiance,ice.rgb,ice.a);`:``}
        ${nn}
        radiance=mix(veilTint,radiance,exp(-distance*falloff));
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      ${c?``:`if(layerScale>1.){
        start+=stepSize;
        if(start>=bounds.y)break;
        stepSize=min(bounds.y-start,projectedStride(anchor+(start-bounds.x),unit));
        distance=start+stepSize*phase;
      }else{
        distance+=stepSize+phase*growth;
        stepSize+=growth;
      }`}
    }
    ${c?`}`:``}
  }`:rn(s,o,u)}
  ${c||!l?``:s?`// The entire ordinary bank lies below the sheets.
  if(heightASL>1050.*layerScale&&h<0.)colour=colour*sheets[2].a+sheets[2].rgb*(1.-trans);`:`if(heightASL>1550.&&h<0.)colour=mix(colour,ice.rgb*(1.-trans),ice.a);`}
  ${o?tn:``}colour+=sky*trans;
  ${c?`// Shreds blur the disc before thicker cloud leaves only its glow.
  // A wider image of the same light is dimmer.
  float smear=.0105*(1.-smoothstep(.45,.98,trans));
  float seen=smoothstep(.12,.7,trans)*pow(${Et}/(${Et}+smear),2.);
  float disk=glint(sunCos,${Et},max(.00053,halfPixel)+smear);`:`float seen=smoothstep(.011,.09,trans);
  float disk=glint(sunCos,${Et},max(.00053,halfPixel));`}
  vec3 core=mix(beamColour(),vec3(1.,.945,.755),.53);
  colour+=core*disk*sunPower()*21.*trans*seen${s?`*exp(-5.3*midCover)`:``};
  ${s?`if(showerCell.z<=0.)`:``}colour=showerLight(colour,ray,h,sunCos,bounds.x,trans);
  if(heightASL<baseHeight&&span>0.){
    float roof=${s?`distanceSum+trans*bounds.y`:`bounds.x`};
    colour+=sunWindow(origin,ray,roof,mu);
  }
  float aerial=(1.-smoothstep(-.046,.044,h))*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL))${o?`*smoothstep(.5,.96,cloud)`:``};
  ${c?`aerial*=trans;`:``}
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
  float droplets=1.;
  ${s?`if(showerCell.z>0.){
    float reach=min(bounds.x*1.35,distanceSum+trans*12000.);
    vec4 veil=localShower(ray,h,sunCos,reach);
    droplets=veil.a;
    colour=mix(colour,veil.rgb,droplets);
  }else `:``}if(rainFront>.001&&h<.40&&heightASL<baseHeight){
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
    colour+=vec3(.37,.47,1.)*corona/flashScale*(.27*charge+.15*discharge.z)*(.71+.29*rainfall);
  }
  // Primary bow in angular space about the antisolar direction. Falling
  // droplets are in front of the sky but behind opaque scene geometry.
  if(bow>.001&&sunCos<${s?`-.57&&h>-.075`:`-.69&&h>.0`}){
    float radius=acos(clamp(-sunCos,.0,1.));
    vec3 channel=(vec3(.736,.719,.701)-radius)*${s?`58.`:`69.`};
    vec3 spectrum=exp(-channel*channel);
    vec2 drops=cloudGrain((origin+ray*1050.+flow)*.00046,1.4);
    float column=.54+.53*smoothstep(.22,.62,drops.g);
    float visible=smoothstep(${s?`-.056,.014`:`0.,.072`},h)*bow*column*droplets${s?`*.66`:``};
    float inner=1.-smoothstep(.684,.734,radius);
    colour+=visible*(spectrum*vec3(.24,.182,.194)+vec3(.035,.035,.038)*inner);
    ${s?`vec3 outer=(vec3(.876,.903,.929)-radius)*44.;
    colour+=visible*exp(-outer*outer)*vec3(.027,.021,.022);`:``}
  }
  if(mode==1)colour=vec3(1.-trans);
  if(mode==2)colour=vec3(weatherAt(origin+ray*800.+flow));
  // A grazing ray through a raised bank may exceed the finite range
  // of the reflection and history targets' half-float depth channel.
  float depth=min(65504.,distanceSum+trans*12000.*layerScale);
  return vec4(max(colour,vec3(0.)),depth);
}
${u?Zt(!0)+`
// Inverse of Three's equirectUv. UV zero addresses the first downloaded
// row on both backends. Radiance -Y writes the north pole first.
void main(){
  float az=(uvSky.x-.5)*6.28318530718;
  float elevation=(.5-stripe.x-uvSky.y*stripe.y)*3.14159265359;
  float ring=cos(elevation);
  vec3 ray=vec3(ring*cos(az),sin(elevation),ring*sin(az));
  vec4 sky=trace(ray);
  vec3 radiance=sky.rgb;
  if(night>.61)radiance+=visibleStars(sky,ray);
  gl_FragColor=vec4(radiance,1.);
}`:`void main(){
  vec2 screen=(uvSky+pixelSize*offset)*2.-1.;
  vec3 ray=normalize(mat3(cameraBasis)*vec3(screen*vec2(aspect,1.)*tanFov,-1.));
  gl_FragColor=trace(ray);
}`}`;return p?sn(m):m}var on=[`charge`,`discharge`,`bow`,`mode`,`rainfall`,`snowfall`,`rainFront`,`greenCast`,`showerCell`,`stormAxis`,`stormTiming`,`vortexDisc`,`vortexTurn`];function sn(e){let t=[];return e.replace(/uniform (int|float|vec4) ([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>!on.includes(e));if(a.length===i.length)return e;for(let e of i)a.includes(e)||t.push(`const ${n} ${e}=${n===`int`?`0`:n===`float`?`0.`:e===`vortexDisc`?`vec4(0.,0.,1.,0.)`:`vec4(0.)`};`);return a.length?`uniform ${n} ${a.join(`,`)};`:``}).replace(`varying vec2 uvSky;
`,e=>e+t.join(`
`)+`
`)}var cn=e=>on.every(t=>{let n=e[t]?.value??0;return t===`stormAxis`||t===`vortexTurn`?!0:t===`stormTiming`?n.y===0:t===`vortexDisc`?n.w===0:t===`showerCell`?n.z===0:n.isVector4?n.lengthSq()===0:n===0}),ln=an();function un(e,t,n,r,i){let a=[],o=[],s,c=(e,t,n,r,i)=>t*16+(i?8:0)+(r?4:0)+(e?2:0)+ +!!n;function l(e,o,s,l,u){let d=i+(e?`Layers`:``)+(o?`Forms`+o:u?`Raised`:``)+(s?`Attenuated`:``)+(l?`Calm`:``);return a[c(e,o,s,l,u)]??=t(n,r(e,o,s,l,u),$t,d)}return{compile(e,t,n,r,i,a=t>0){let u=c(e,t,n,r,a);return o[u]??=(async()=>{let o=l(e,t,n,r,a);if(o===s)return;let c=new f;c.add(o),await i(c)})().catch(e=>{throw o[u]=null,e})},select(t,n=0,r=!1,i=!1,a=n>0){let o=l(t,n,r,i,a);s!==o&&(s?.removeFromParent(),e.add(o),s=o)},dispose(){for(let e of a)e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose())}}}var dn=1344,fn=(e,t=0,n=!1,r=!1,i=t>0)=>`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${t?`uniform float shadeWidth;`:``}
${St(e,i)}
${Tt(e,i)}
${Ht(t,!0)}
${V(e)}
void main(){
  vec2 uv=(uvSky-.5)*${t?`shadeWidth`:`2688.`};
  vec3 plane=sunAcross*uv.x+sunVertical*uv.y;
  // The axis is the sunlight direction, so the linear term in the shell
  // intersection is constant across the whole map.
  float r=airRadius+heightASL;
  float b=dot(sunDir,skyAxis)*r;
  float d=b*b-dot(plane,plane)-2.*r*dot(skyAxis,plane);
  float nearD=d-(heightASL-baseHeight)*(r+airRadius+baseHeight);
  float farD=d-(heightASL-topHeight)*(r+airRadius+topHeight);
  vec2 rainPath=rainAlongGround(uvSky-.5);
  float extinction=cloudExtinction();
  float thick=${t?`formColumn(origin+plane)`:`0.`};
  if(farD<=0.${t?`||(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)`:``}){
    gl_FragColor=vec4(${t?`1.-exp(-thick)`:`0.`},0.,rainPath);return;
  }
  float entry=sqrt(max(nearD,0.))-b;
  float stride=(sqrt(farD)-b-entry)/float(shadeTaps);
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
}`;function pn(e,{makePass:t,target:a}){let s=a({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:_,minFilter:x}),c=new f,l=new r(-1,1,1,-1,0,1),d=new n,p=new n,m=new n,h=new n,g=new n,v=new u,y=new i(0,0,0,0),S=new i(0,0,0,0),C=new i(0,0,0,0),w={cloudShadeMap:{value:s.texture},cloudAxisU:{value:new n},cloudAxisV:{value:new n},cloudCentre:{value:m},cloudStrength:{value:0},cloudAir:{value:new b},cloudPath:{value:0}},T={value:16},E={value:2*dn},D=new n,O=un(c,t,{...e,sunAcross:{value:d},sunVertical:{value:p},shadeTaps:T,shadeWidth:E},fn,`shadow`),k=0,A=0,j=0,M=0,N=0,P=0,F=-1,I=null,L=null;return{uniforms:w,invalidate(){I=null},release(){s.dispose(),I=null},draw(t,n,r=0,i=r>0){let a=n===`high`?384:n===`low`?144:256,{origin:u,sunDir:f,skyAxis:_,cloud:b,flow:x,clock:R,snowfall:z,night:B,rainFront:V}=e;k++;let H=e.lightMix.value;w.cloudStrength.value=(1-B.value)*H.x*(.765+.099*b.value)+B.value*H.y*.46;let U=e.sunset.value,ee=H.x*(1-B.value)*(1-.96*e.rainfall.value)*(1-.65*z.value)*(1-e.haze.value)*(1-.61*o.smoothstep(b.value,.55,.95));if(Dt(w.cloudAir.value,U,ee),w.cloudPath.value=0,e.strata.value.w){let t=e.drySlot.value.z>0,n=e.strata.value.z*o.smoothstep(b.value,.42,.71),r=t?(.23+4.22*n*n)*(1-.967*U*U):.21;w.cloudPath.value=89e-5+.001*e.haze.value,w.cloudAir.value.setRGB(1,.895-.215*U,.53-.34*U).multiplyScalar(r*ee*Math.exp(-2.36*e.midCover.value))}if(e.stormTiming?.value.y>0){let t=e.stormTiming.value.x,n=o.smoothstep(t,20,22.5)-o.smoothstep(t,24,28);w.cloudAir.value.multiplyScalar(1+1.9*n)}if(A&&s.width===a&&I===e.cloudNoise.value&&L===e.weatherFieldMap.value&&(e.showerCell.value.z<=0||v.distanceToSquared(e.groundWind.value)<4e-4)&&(!e.vortexDisc||Math.hypot(C.x-e.vortexDisc.value.x,C.y-e.vortexDisc.value.y,C.z-e.vortexDisc.value.z)<6&&Math.abs(C.w-e.vortexDisc.value.w)<.02)&&(!e.stormTiming||y.equals(e.stormTiming.value)&&S.equals(e.stormAxis.value))&&Math.abs(V.value-N)<.009&&Math.abs(b.value-j)<.006&&Math.abs(M-z.value)<.02&&Math.abs(P-U)<.009&&h.distanceToSquared(f.value)<3e-6&&g.distanceToSquared(x.value)<.52&&m.distanceToSquared(u.value)<.56&&Math.abs(R.value-F)<.185)return;P=U,v.copy(e.groundWind.value),e.vortexDisc&&C.copy(e.vortexDisc.value),e.stormTiming&&(y.copy(e.stormTiming.value),S.copy(e.stormAxis.value)),m.copy(u.value),h.copy(f.value),d.crossVectors(_.value,h),d.lengthSq()<1e-6&&d.set(+(Math.abs(h.x)<.75),0,Math.abs(h.x)<.75?0:1).projectOnPlane(h),d.normalize(),p.crossVectors(h,d).normalize();let te=dn;for(let t=0;t<r;t++){let n=e[`formCentre`+t].value,r=e[`formScale`+t].value;D.set(n.x,n.y,n.z).sub(m);let i=Math.max(Math.abs(D.dot(d)),Math.abs(D.dot(p))),a=.5*Math.hypot(1/r.x,1/r.y,1/r.z);te=Math.max(te,(i+a)/.85)}E.value=2*te;let W=1/E.value;w.cloudAxisU.value.copy(d).multiplyScalar(W),w.cloudAxisV.value.copy(p).multiplyScalar(W);let ne=1-o.smoothstep(Math.abs(h.dot(_.value)),.07,.42);T.value=n===`high`?26+Math.round(6*ne):n===`low`?10+Math.round(4*ne):17+Math.round(10*ne),g.copy(x.value),j=b.value,F=R.value,M=z.value,N=V.value,s.setSize(a,a),O.select(e.strata.value.w>0,r,!1,!1,i),t.setRenderTarget(s),t.render(c,l),A++,I=e.cloudNoise.value,L=e.weatherFieldMap.value},stats:()=>({width:s.width,taps:T.value,frames:k,writes:A}),dispose(){O.dispose(),s.dispose()}}}var mn=`
precision highp float;
varying vec2 uvSky;
uniform sampler2D presentFrame,previousFrame;
uniform mat3 toPrevious,previousBasis;
uniform int scaledView;
uniform vec3 moved;
uniform vec2 oldLens,pixelSize,offset,scale;
uniform vec4 oldOffset;
uniform float retention,cloud,tracking,settle,wide,raised;
vec4 tap(vec2 p){
  return texture2D(presentFrame,scale*clamp(p,pixelSize*.5,1.-pixelSize*.5));
}
// Average all nine strata around a traced pixel, then interpolate between
// pixel centres. In an enlarged target the plain taps fall between them
// and leave a comb.
vec4 strata(vec2 c){
  vec2 d=pixelSize*.6666667,p=(c+.5)*pixelSize;
  return .25*(tap(p+d)+tap(p-d)+tap(p+vec2(d.x,-d.y))+tap(p-vec2(d.x,-d.y)));
}
vec4 enlarged(vec2 p){
  vec2 g=p/pixelSize-.5,c=floor(g),f=g-c;
  return mix(mix(strata(c),strata(c+vec2(1.,0.)),f.x),
    mix(strata(c+vec2(0.,1.)),strata(c+1.),f.x),f.y);
}
void main(){
  // A still view averages subpixel samples in place. Undoing their
  // offset would blur the edges that this pass is here to clean up.
  vec2 p=uvSky-offset*pixelSize*(1.-step(.5,settle));
  vec4 now=tap(p);
  // Four bilinear taps at +/- 2/3 pixel average nine strata on a cut.
  // Widen the footprint during fast travel too. Otherwise the pattern
  // can show through the thin, backlit edge of a moving bank. Tall banks
  // are marched in long cells and need it at any speed.
  float bank=raised*smoothstep(.02,.23,cloud)*(retention<=0.?1.:max(tracking,wide));
  vec2 ds=pixelSize*(.5+bank/6.);
  vec4 s0=tap(p+vec2(ds.x,ds.y));
  vec4 s1=tap(p+vec2(-ds.x,ds.y));
  vec4 s2=tap(p-vec2(ds.x,ds.y));
  vec4 s3=tap(p-vec2(-ds.x,ds.y));
  // Transport the same footprint to a terrain receiver using depth.
  vec4 filtered=(s0+s1+s2+s3)*.25;
  if(settle>.5){
    // Start from the filtered frame and sharpen as the average fills up.
    // The first pass replaces the reduced picture that filled the wait.
    vec4 fresh=mix(filtered,now,min(1.,settle*.2));
    gl_FragColor=settle<1.5?fresh:mix(texture2D(previousFrame,uvSky),fresh,1./settle);
    return;
  }
  if(retention<=0.){
    vec4 cut=mix(now,scale.y<.99?enlarged(p):filtered,.38+.62*bank);
    gl_FragColor=vec4(cut.rgb,mix(now.a,cut.a,raised));
    return;
  }
  // Use the wider average on uncertain depth and distant cells.
  // Keep the detail on the face of a solid head.
  if(bank>0.){
    float highDepth=max(max(s0.a,s1.a),max(s2.a,s3.a));
    float lowDepth=min(min(s0.a,s1.a),min(s2.a,s3.a));
    float contrast=(highDepth-lowDepth)/max(500.,filtered.a);
    float scatter=max(smoothstep(.003,.084,contrast),.77*smoothstep(3600.,6000.,filtered.a));
    now=mix(now,filtered,bank*scatter);
  }
  vec3 mean=filtered.rgb;
  vec3 low=min(min(s0.rgb,s1.rgb),min(s2.rgb,s3.rgb));
  vec3 high=max(max(s0.rgb,s1.rgb),max(s2.rgb,s3.rgb));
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
  // A soft edge seen against a different background has unreliable
  // parallax. Reject its history in proportion to the depth change.
  if(tracking>0.){
    float change=abs(history.a-now.a)/max(1.,max(now.a,history.a));
    reuse*=1.-.72*tracking*smoothstep(.055,.4,change);
  }
  // Where a flash or a new edge leaves no history, hide the strata.
  float bare=bank*(1.-smoothstep(.3,.66,reuse));
  if(bare>0.)now.rgb=mix(now.rgb,enlarged(p).rgb,bare);
  float depth=mix(now.a,history.a,clamp(reuse,0.,.77));
  gl_FragColor=vec4(mix(now.rgb,limited,reuse),depth);
}`;function hn(e=0){let t={index:0,count:1},r=0,s=!1,c=Math.max(1,Math.round(e*.618)),l=(e,t)=>t?l(t,e%t):e;for(;l(c,e)>1;)c++;let d=new m,f=new m,p=new m,h=0,g=0,_=!1,v=new m,y=new b,x=new n,S=new n,C=new n,w=new u,T=new n,E=new n,D=new i(0,0,0,0),O=new u,k=new u,A=new i(0,0,0,0),j=new i(0,0,0,0),M=new i(0,0,0,0),N=new i(0,0,0,0),P=new a,F=new n,I=new a,L=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],R={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:P},oldLens:{value:w},oldOffset:{value:D},moved:{value:F},previousBasis:{value:new a},scaledView:{value:0},retention:{value:0},tracking:{value:0},settle:{value:0},wide:{value:0},raised:{value:0},scale:{value:new u(1,1)}},z={first:0,reused:0,stationary:0,settling:0,traced:[0,0]},B=-1,V=0,H=-1,U,ee,te,W,ne,re,ie,ae,oe,se,ce;function le(n,i,a,l,u,m=!1){let b=ce===u&&U===i.cloudNoise.value&&ee===i.weatherFieldMap.value&&H===i.mode.value,le=i.showerCell?.value.z>0?k.distanceTo(i.groundWind.value):0,ue=i.clock.value-B,de=b?Math.max(x.distanceTo(i.sunDir.value),O.distanceTo(i.lightMix.value),Math.abs(i.cloud.value-te),Math.abs(i.night.value-ne),Math.abs(i.sunset.value-re),Math.abs(i.haze.value-W),Math.min((i.flashScale?.value??1)>1?.05:1,Math.abs((i.charge?.value??0)-h)*.8),Math.abs(i.rainfall.value-ie),Math.abs(i.snowfall.value-ae),Math.abs((i.bow?.value??0)-g),Math.abs(i.rainFront.value-oe),Math.abs(i.airSpeed.value-se)*.25,le*.15):1/0,G=n.projectionMatrix.elements,K=v.elements,q=Math.max(Math.abs(G[8]-K[8]),Math.abs(G[9]-K[9]),Math.abs(G[1]-K[1]),Math.abs(G[4]-K[4]));if(b&&ue===0&&de===0&&(!i.stormTiming||A.equals(i.stormTiming.value)&&j.equals(i.stormAxis.value))&&(!i.vortexDisc||M.equals(i.vortexDisc.value)&&N.equals(i.vortexTurn.value))&&C.equals(i.flow.value)&&y.equals(i.horizonColor.value)&&n.matrixWorld.equals(p)&&q<1e-12&&Math.abs(G[0]-K[0])<1e-12&&Math.abs(G[5]-K[5])<1e-12&&(!m||e&&H===0)){if(m&&(r=0,s=!1),s&&t.index+1<t.count)return t.index++,z.settling--,`settle`;if(s=!1,r>=e||H!==0)return z.settling=0,z.stationary++,`hold`;t.index=0,t.count=Math.max(1,Math.min(8,Math.round(a*l/21e4))),s=!0;let n=++r;return z.settling=(e-n+1)*t.count-1,i.offset.value.set((.5+n*.7548776662)%1-.5,(.5+n*.569840291)%1-.5),i.jitter.value=1+n*c%e/e,R.settle.value=n,R.retention.value=R.tracking.value=0,i.pixelSize.value.set(1/a,1/l),R.scale.value.set(1,1),z.traced[0]=a,z.traced[1]=l,`settle`}r=0,s=!1,z.settling=e,t.index=0,t.count=1,R.wide.value=(i.layerScale?.value??1)>1?.75:0,R.settle.value=0,E.setFromMatrixColumn(n.matrixWorld,2),n.scaled&&E.normalize();let J=S.distanceToSquared(i.origin.value),fe=6+12*((i.layerScale?.value??1)-1),Y=b&&H===0&&ue>0&&ue<.19&&de<.058&&C.distanceToSquared(i.flow.value)<9&&J<fe*fe&&E.dot(T)>.925&&q<.25&&Math.abs(G[5]/K[5]-1)<.13&&Math.abs(G[0]/K[0]-1)<.13;if(Y){I.setFromMatrix4(f),d.multiplyMatrices(f,n.matrixWorld),P.setFromMatrix4(d),n.asymmetric&&P.multiply(n.rayBasis);let e=P.elements;for(let t=0;t<3;t++)e[t]/=G[0],e[3+t]/=G[5];w.set(K[0]*.5,K[5]*.5),D.set(K[8]*.5,K[9]*.5,K[4]*.5,K[1]*.5),R.scaledView.value=+!!_,_&&R.previousBasis.value.setFromMatrix4(p),F.copy(i.origin.value).sub(S).add(i.flow.value).sub(C).applyMatrix3(I),R.retention.value=Math.max(.56,.928-de*3.1-ue*.43-.11*o.smoothstep(J,36,900)),i.offset.value.fromArray(L[V%4]),V++,i.jitter.value=V*.61803398875%1,z.reused++}else V=0,R.retention.value=0,i.offset.value.set(0,0),i.jitter.value=e?1e-5:0,z.first++;let X=Y&&J>=36;R.tracking.value=X?o.smoothstep(J,36,103):0;let pe=Y?X?.6:.5:e&&i.mode.value===0?.6:1,Z=Math.ceil(a*pe),me=Math.ceil(l*pe);return i.pixelSize.value.set(1/Z,1/me),R.scale.value.set(Z/a,me/l),z.traced[0]=Z,z.traced[1]=me,Y?X?`rapid`:`motion`:`first`}function ue(e,t,n){S.copy(t.origin.value),x.copy(t.sunDir.value),C.copy(t.flow.value),O.copy(t.lightMix.value),t.groundWind&&k.copy(t.groundWind.value),f.copy(e.matrixWorldInverse),T.copy(E),_=e.scaled,p.copy(e.matrixWorld),v.copy(e.projectionMatrix),y.copy(t.horizonColor.value),h=t.charge?.value??0,g=t.bow?.value??0,t.vortexDisc&&(M.copy(t.vortexDisc.value),N.copy(t.vortexTurn.value)),t.stormTiming&&(A.copy(t.stormTiming.value),j.copy(t.stormAxis.value)),B=t.clock.value,H=t.mode.value,U=t.cloudNoise.value,ee=t.weatherFieldMap.value,te=t.cloud.value,W=t.haze.value,ne=t.night.value,re=t.sunset.value,ie=t.rainfall.value,ae=t.snowfall.value,oe=t.rainFront.value,se=t.airSpeed.value,ce=n}return{resolve:R,stats:z,strip:t,prepare:le,save:ue,invalidate:()=>{ce=void 0}}}function gn(e,t){if(!Number.isSafeInteger(e)||e<=0)throw RangeError(`${t} must be a positive safe integer`)}function _n(e,t,n,r,i){let a=Math.max(n,r,i),o=t*4;if(a===0){e[o]=0,e[o+1]=0,e[o+2]=0,e[o+3]=0;return}let s=Math.floor(Math.log2(a))+1,c=2**s;a>=c?s++:a<c/2&&s--,s=Math.max(-127,Math.min(127,s));let l=2**(8-s);e[o]=Math.min(255,Math.floor(n*l)),e[o+1]=Math.min(255,Math.floor(r*l)),e[o+2]=Math.min(255,Math.floor(i*l)),e[o+3]=s+128}function vn(e,t,n,r){let i=e[n*4+t],a=n+1,o=Math.min(r,n+127);for(;a<o&&e[a*4+t]===i;)a++;return a-n}function yn(e,t,n,r,i){let a=0;for(;a<n;){let o=vn(e,t,a,n);if(o>=4){r[i++]=128+o,r[i++]=e[a*4+t],a+=o;continue}let s=a;for(a+=o;a<n&&a-s<128;){let r=vn(e,t,a,n);if(r>=4)break;let i=Math.min(r,128-(a-s));if(a+=i,i<r)break}let c=a-s;r[i++]=c;for(let n=s;n<a;n++)r[i++]=e[n*4+t]}return i}function bn(e,t,n,r){let i=new Uint8Array(t*4);for(let a=0;a<t;a++){let t=r+a*n;_n(i,a,Math.max(0,e[t]),Math.max(0,e[t+1]),Math.max(0,e[t+2]))}if(t<8||t>32767)return i;let a=4+4*(t+Math.ceil(t/128)),o=new Uint8Array(a);o[0]=2,o[1]=2,o[2]=t>>8,o[3]=t&255;let s=4;for(let e=0;e<4;e++)s=yn(i,e,t,o,s);return s===o.length?o:o.slice(0,s)}function xn(e,t){if(gn(e,`width`),gn(t,`height`),!Number.isSafeInteger(e*4))throw RangeError(`width is too large`);let n=`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${t} +X ${e}\n`,r=new TextEncoder().encode(n),i=[],a=0,o=r.length,s;return{writeRow(n,r=4,c=0){if(s)throw TypeError(`cannot write after finish()`);if(a>=t)throw RangeError(`all image rows have already been written`);if(!(n instanceof Float32Array))throw TypeError(`row must be a Float32Array`);if(r!==3&&r!==4)throw RangeError(`stride must be 3 or 4`);if(!Number.isSafeInteger(c)||c<0)throw RangeError(`offset must be a non-negative safe integer`);let l=c+e*r-1;if(!Number.isSafeInteger(l)||l>=n.length)throw RangeError(`row does not contain enough RGB components`);for(let t=0;t<e;t++){let e=c+t*r;if(!Number.isFinite(n[e])||!Number.isFinite(n[e+1])||!Number.isFinite(n[e+2]))throw RangeError(`row RGB components must be finite`)}let u=bn(n,e,r,c);i.push(u),o+=u.length,a++},finish(){if(s)return s;if(a!==t)throw RangeError(`expected ${t} rows, received ${a}`);s=new Uint8Array(o),s.set(r);let e=r.length;for(let t of i)s.set(t,e),e+=t.length;return i.length=0,s}}}function Sn(e,t,n){let r={};for(let[i,{value:a}]of Object.entries(t))if(i.startsWith(`form`)&&a?.isTexture){if(!n.has(a)){let t=a.clone();t.wrapR=a.wrapR;let r=a.image;t.source=new l(i===`formLightGrid`?{...r,data:r.data.slice()}:r),i===`formNoise`&&(t.generateMipmaps=!0,e.isWebGLRenderer&&ie(e,t)),t.needsUpdate=!0,n.set(a,t)}r[i]={value:n.get(a)}}else r[i]={value:a?.isTexture?a:a?.clone?.()??a};return r}async function Cn(e,t,{width:n,forms:i,raised:a=i>0,atmosphere:o,settings:s,makePass:c,target:l,offscreen:d,disposed:p,network:m}){let h=n/2,g=32768/n,_=xn(n,h),v=e.isWebGLRenderer?new Float32Array(4*g*n):null,y=new r(-1,1,1,-1,0,1),b=new f,x=new Map,C,T,E;try{let r=Sn(e,t,x),f=r.strata.value.w>0;r.stripe={value:new u(0,g/h)},r.pixelSize.value.set(1/n,1/h),r.steps.value=s.steps*4,r.sampleBudget.value=s.steps,r.lightSteps.value=s.lights,r.jitter.value=r.mode.value=0,C=pn(r,{makePass:c,target:l}),Object.assign(r,C.uniforms),T=c(r,an({atmosphere:o,layered:f,forms:i,raised:a,panorama:!0,network:m}),$t,`panorama`+(o?`Air`:``)+(f?`Layers`:``)+i+(a&&!i?`Raised`:``)+(m?`Neural`:``)),T.material.toneMapped=!1,b.add(T),E=l({type:S,minFilter:w,magFilter:w,depthBuffer:!1,stencilBuffer:!1}),E.setSize(n,g);for(let t=0;t<h;t+=g){r.stripe.value.x=t/h;let o=await d(()=>(t===0&&C.draw(e,`high`,i,a),e.setRenderTarget(E),e.render(b,y),v?e.readRenderTargetPixelsAsync(E,0,0,n,g,v):e.readRenderTargetPixelsAsync(E,0,0,n,g)));if(p())throw Error(`Sky disposed during export`);if(!(o instanceof Float32Array)||o.length!==n*g*4)throw Error(`Expected linear RGBA float pixels from sky export`);for(let e=0;e<g;e++)_.writeRow(o,4,e*n*4)}return _.finish()}finally{T?.geometry.dispose(),T?.material.dispose(),E?.dispose(),C?.dispose();for(let e of x.values())e.dispose()}}var wn={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function Tn(t,n,r=$t){let i=new e({depthWrite:!1,depthTest:!1,uniforms:t,vertexShader:r,fragmentShader:n}),a=new g(new h(2,2),i);return a.frustumCulled=!1,a}var En=e=>new p(1,1,e);function Dn(e){let t=new i,n=new i,r=new i,a=new i,o,s,c,l;function u(i){if(o=s=c=!1,l=e.getScissorTest?.()??!1,!e.isWebGLRenderer){l&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(a),o=!a.equals(i?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=i?.scissor??a.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();s=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(i&&l!==i.scissorTest){let t=e.getContext();c=t.isEnabled(t.SCISSOR_TEST)===l}}function d(){o&&e.setViewport(t),s&&e.setScissor(n),(c||!e.isWebGLRenderer&&l)&&e.setScissorTest(l)}return function(t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),a=e.xr.enabled,o=e.getMRT?.();u(n),e.xr.enabled=!1;try{return o&&e.setMRT(null),t()}finally{e.xr.enabled=a,o&&e.setMRT(o),e.setRenderTarget(n,r,i),d()}}}function On(e,t,i,a,o,s=null,l=null,d=[],p=``,h=0,g=!1){let _=s?.makePass??Tn,v=()=>(s?.target??En)({type:c,depthBuffer:!1,stencilBuffer:!1}),y=mt(o);s||ie(i,y.volume.value);let b={clearDay:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:a.sunDir,moonDir:{value:new n(.45,.65,-.5).normalize()},lightMix:{value:new u(1,0)},...a,weatherFieldMap:{value:y.coverage},cloudNoise:y.volume,daylightAir:y.daylight,origin:{value:new n},skyAxis:{value:new n},heightASL:{value:0},updraft:{value:new n},cameraBasis:{value:new m},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new u},offset:{value:new u}},x=dt(b,d,i),S=pn(b,{makePass:_,target:s?.target??En});Object.assign(b,S.uniforms);let C=l&&ce(l,{makePass:_,target:s?.target??En,uniforms:b,vertex:`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`});C&&Object.assign(b,C.uniforms);let w=v(),T=new f,E=new r(-1,1,1,-1,0,1),D=un(T,_,b,(e,t,n,r,i)=>!e&&!C&&!t&&!r&&!i?ln:an({atmosphere:!!C,layered:e,forms:t,raised:i,network:p,attenuated:n,calm:r}),(C?`traceAir`:`trace`)+(p?`Neural`:``)),O=hn(h),k=new f,A=_({...O.resolve,pixelSize:b.pixelSize,offset:b.offset,cloud:b.cloud},mn,$t,`resolve`);k.add(A);let j=v(),M=v();O.resolve.presentFrame.value=w.texture;let N=Yt(),P={skyTexture:{value:w.texture},toSky:N.projection,waterHorizon:b.horizonColor},F=()=>x.count>0||b.layerScale.value>1||b.greenCast.value>0,I={value:0},L=_({skyDither:I,...P,toSky:N.screen,skyToWorld:N.skyToWorld,correctView:N.correctView,aspect:b.aspect,tanFov:b.tanFov,horizonColor:b.horizonColor,night:b.night,haze:b.haze,mode:b.mode,layerScale:b.layerScale,skyAxis:b.skyAxis},Qt,Xt,`display`),R=L.onBeforeRender;L.onBeforeRender=function(){let e=i.getRenderTarget(),t=s?(!e||e.isPostProcessingRenderTarget)&&!i.getOutputRenderTarget?.():!e;I.value=t&&F()?s?2:1:0,R.apply(this,arguments)},L.name=`AllWeatherJS · Sky`,L.renderOrder=1e3,L.material.depthTest=!0,L.material.fog=!1,L.raycast=()=>{},e.add(L);let z=Dn(i),B=!1,V=!1,H=!1,U=()=>{B=!1,O.invalidate(),S.invalidate(),C?.invalidate()},ee=s?null:i.domElement;return ee?.addEventListener(`webglcontextrestored`,U),{uniforms:b,sky:L,shadow:S,reflection:P,air:C,setCloudForms(e){x.replace(e),U()},async prepareCloudForms(e,t,n){return!await x.prepare(e,t,n)||V?!1:(U(),!0)},async compile({layered:e=!1,forms:t=0,storms:n=!1,raised:r=!1}={}){if(!Number.isInteger(t)||t<0||t>4)throw RangeError(`Expected 0 to 4 cloud forms`);await D.compile(!!e,t,!1,g&&!n,e=>{let t;return z(()=>{i.setRenderTarget(w),t=i.compileAsync(e,E)}),t},r||t>0)},async exportHDR({width:e=2048}={}){if(e!==2048&&e!==4096)throw RangeError(`Expected an HDR width of 2048 or 4096`);if(!B)throw Error(`Call sky.update before exporting`);if(H)throw Error(`Sky export already in progress`);if(e>(s?.maxTextureSize??i.capabilities.maxTextureSize))throw RangeError(`HDR width exceeds the device texture limit`);H=!0;try{return x.finish()&&(O.invalidate(),S.invalidate()),await Cn(i,b,{width:e,forms:x.count,raised:F(),atmosphere:!!C,settings:wn.high,offscreen:z,network:p,makePass:_,target:s?.target??En,disposed:()=>V})}finally{H=!1}},invalidateHistory(e=!1){U(),e&&(S.release(),C?.release(),j.dispose(),M.dispose())},setCamera(e){t!==e&&(t=e,U())},render(e=`medium`){B=!1;let n=wn[e]??wn.medium,r=s?.maxTextureSize??i.capabilities.maxTextureSize;t.updateWorldMatrix(!0,!1),b.origin.value.setFromMatrixPosition(t.matrixWorld),b.skyAxis.value.set(0,1,0),b.heightASL.value=b.origin.value.y;let a=x.sync(b.flow.value);a&&S.invalidate(),C&&(C.uniforms.airGain.value=oe(l,b.solarDir.value.y));let o=N.aim(t,b,x.count===0),c=b.aspect.value,u=Math.abs(t.aspect-c)<1e-10?t.aspect:c,d=Math.max(1,Math.floor(Math.min(n.height*Math.min(1,Math.sqrt(2.4/u)),r/u))),f=Math.min(r,Math.max(1,Math.round(d*u))),p=b.airTravel.value;b.updraft.value.set(76*Math.sin(p*.013),48*Math.sin(p*.017),-59*Math.sin(p*.021));let m=d*65536+f,h=O.prepare(o,b,f,d,m,a);if(h===`hold`){B=!0;return}w.setSize(f,d),j.setSize(f,d),M.setSize(f,d),w.viewport.set(0,0,...O.stats.traced);let _=F();O.resolve.raised.value=+!!_;let{index:v,count:y}=O.strip,A=h===`settle`&&y>1;if(w.scissorTest=A,A){let e=Math.floor(d*v/y);w.scissor.set(0,e,f,Math.floor(d*(v+1)/y)-e)}else w.scissor.set(0,0,f,d);b.steps.value=h===`motion`||h===`first`&&O.stats.traced[1]<d?n.steps:Math.round(n.steps*1.5),b.sampleBudget.value=n.steps,b.lightSteps.value=n.lights,O.resolve.previousFrame.value=h===`first`?null:j.texture;try{if(z(()=>{S.draw(i,e,x.count,_),C?.draw(i,t),D.select(b.strata.value.w>0,x.count,x.attenuated,g&&cn(b),_),i.setRenderTarget(w);let n=i.autoClear,r=A&&!i.isWebGLRenderer;i.autoClear=n&&!A;let a=r&&i.getScissorTest();r&&i.setScissorTest(!0);try{i.render(T,E)}finally{i.autoClear=n,r&&i.setScissorTest(a)}A&&v+1<y||(i.setRenderTarget(M),i.render(k,E))}),A&&v+1<y){B=!0;return}[j,M]=[M,j],P.skyTexture.value=j.texture,O.save(o,b,m),B=!0}catch(e){throw U(),e}},stats:()=>({cloudTarget:[w.width,w.height],primarySteps:b.steps.value,lightSamples:b.lightSteps.value,layers:b.strata.value.w?3:2,integration:b.strata.value.w?`world-space cloud bank, altocumulus and cirrus`:`world-space volumetric cumulus and high cirrus`,noiseResolution:y.volume.value?.image.width,cloudForms:x.count,shadow:S.stats(),history:O.stats,formLighting:{mode:p?`neural`:`analytic`,pending:x.pending,writes:x.writes}}),dispose(){V=!0,ee?.removeEventListener(`webglcontextrestored`,U),L.removeFromParent(),t=null,D.dispose(),x.dispose();for(let e of[A,L])e.geometry.dispose(),e.material.dispose();w.dispose(),j.dispose(),M.dispose(),S.dispose(),C?.dispose(),y.dispose()}}}var kn=()=>({value:new n}),An=()=>({value:new b}),$=()=>({value:0}),jn=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function Mn(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function Nn(){return{cloud:$(),clock:$(),sunset:$(),night:$(),haze:$(),charge:$(),bow:$(),airTravel:$(),groundWind:{value:new u},discharge:{value:new i(0,0,0,0)},flashScale:{value:1},layerScale:{value:1},airRadius:$(),baseHeight:$(),layerDepth:$(),topHeight:$(),strata:{value:new i(0,0,0,0)},aloft:{value:new i(1,0,0,0)},midCover:$(),greenCast:$(),drySlot:{value:new i(0,0,0,0)},showerCell:{value:new i(0,0,0,0)},vortexDisc:{value:new i(0,0,0,0)},vortexTurn:{value:new i(0,0,0,0)},stormAxis:{value:new i(0,0,0,0)},stormTiming:{value:new i(0,0,0,0)},horizonColor:An(),airSun:An(),solarDir:kn(),sunDir:kn(),flow:kn(),flashPoint:kn()}}function Pn(e,t,n,r){t?e.set(t.x-n,t.z-r,t.across,t.along):e.set(0,0,0,0)}function Fn(e,t,n){if(n){let r=n.verticalScale??1;e.layerScale.value=r,e.airRadius.value=Math.min(se.radius*1e3,_t*r**3),e.baseHeight.value=307*r,e.layerDepth.value=478*r,e.topHeight.value=785*r,e.strata.value.set(n.development,n.streets,n.shelf,320/n.spacing);let i=Math.min(1,t.clouds/.15);e.aloft.value.set(n.axisX,n.axisZ,n.cirrus*i,n.ripples*i),e.midCover.value=n.stratus*i,e.greenCast.value=(n.green??0)*i;let a=t.flow.x-n.originX,o=t.flow.z-n.originZ;Pn(e.drySlot.value,n.opening,a,o),Pn(e.showerCell.value,n.shower,a,o)}else e.strata.value.w&&(e.layerScale.value=1,e.strata.value.set(0,0,0,0),e.aloft.value.set(1,0,0,0),e.midCover.value=e.greenCast.value=0,e.drySlot.value.set(0,0,0,0),e.showerCell.value.set(0,0,0,0));e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),e.airSun.value.copy(t.tint),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.clearDay.value=Math.max(0,1-t.clouds*1.9),e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),P(t.passage,e.stormAxis.value,e.stormTiming.value);let r=t.vortex;e.vortexDisc.value.set(r?.x??0,r?.z??0,r?.radius??0,r?.weight??0),e.vortexTurn.value.set(r?.time??0,r?.rate??0,0,0),e.charge.value=t.charge,e.bow.value=(t.rainbow??0)*(t.sunlight??0);let i=t.strike,a=i?.source??t.flash;e.flashScale.value=a.spread??1,e.flashPoint.value.set(i?.cloudX??a.x,a.y,i?.cloudZ??a.z),e.discharge.value.set(i?.returnStroke??0,i?.impact??0,i?.afterglow??0,i?.age??0)}async function In({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i,atmosphere:a=!1,cloudForms:o=[],cloudFormLighting:s=`analytic`,settle:c=0,staged:l=!1}={}){if(!e?.isScene||!jn(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);if(Mn(r),!Number.isInteger(c)||c<0||c>64)throw RangeError(`Expected settle from 0 to 64 frames`);let u=at(o);if(s!==`analytic`&&s!==`neural`)throw RangeError(`Expected analytic or neural cloud form lighting`);let d=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await T(async()=>{let{createSkyBackend:e}=await import(`./gpu-CS-U9tC4.js`);return{createSkyBackend:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);d=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i??=await ke(),Ce(i);let f=a?a===!0?await Ee():a:null;f&&we(f);let p=s===`neural`?(await T(async()=>{let{formNetwork:e}=await import(`./form-network-DZfVe-Oe.js`);return{formNetwork:e}},[],import.meta.url)).formNetwork:``,m=On(e,n,t,Nn(),i,d,f,u,p,c,l===!0),h,g=null;return{sky:m.sky,shadowUniforms:m.shadow.uniforms,reflection:m.reflection,airUniforms:m.air?.host??null,invalidateHistory(e){m?.invalidateHistory(e?.releaseTargets===!0)},stats(){return m?m.stats():h},async exportHDR(e){if(!m)throw Error(`Sky already disposed`);return m.exportHDR(e)},setCloudForms(e){if(!m)throw Error(`Sky already disposed`);m.setCloudForms(e)},async prepareCloudForms(e,t,n){if(!m)throw Error(`Sky already disposed`);return m.prepareCloudForms(e,t,n)},async compile(e){if(!m)throw Error(`Sky already disposed`);return m.compile(e)},setCamera(e){if(!m)throw Error(`Sky already disposed`);if(!jn(e))throw TypeError(`Expected a PerspectiveCamera`);m.setCamera(e)},update(e,t=r){if(!m)throw Error(`Sky already disposed`);Mn(t);let n=e.passage?null:e.cloudscape??null;n!==g&&(m.invalidateHistory(),g=n);try{Fn(m.uniforms,e,n)}catch(e){throw m.invalidateHistory(),e}m.render(t)},dispose(){if(!m)return;h=m.stats();let e=m;m=null,e.dispose()}}}export{Ee as a,fe as c,Ce as i,ge as l,et as n,ke as o,$e as r,_e as s,In as t,G as u};