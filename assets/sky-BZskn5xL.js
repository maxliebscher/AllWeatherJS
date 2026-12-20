const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./squall-C7BNMsRN.js","./three.webgpu-CUi4BLGs.js","./three.core-RR-jROps.js","./assemble-BaEaXW7p.js","./gpu-BllYVAqv.js","./volume-Xsf_t85t.js"])))=>i.map(i=>d[i]);
import{$t as e,D as t,Ft as n,Ir as r,It as i,Lr as a,Mt as o,O as s,Pt as c,Rr as l,St as u,T as d,Tt as f,Vr as p,X as m,dr as h,h as g,hn as _,nn as v,nt as y,qn as b,rt as x,tr as S,ur as C}from"./three.core-RR-jROps.js";import{t as w}from"./preload-helper-HclGiUj8.js";import{S as T,_ as E,a as D,b as O,d as k,f as A,g as j,h as M,i as N,m as P,n as F,o as I,p as L,r as R,t as z,v as B,x as V,y as ee}from"./curtain-CK7pHNf_.js";import{n as te}from"./volume-Xsf_t85t.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ne=1500;function re(e,t){let n=e^Math.imul(t+1,2654435761);return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function H(e,t){return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function ie(e,t,n,r,i,a,o){if(n-t<2)return;let s=t+n>>1,c=e[t],l=e[n],u=(s-t)/(n-t)+.19*(o()-.5);e[s]={x:c.x+(l.x-c.x)*u+(o()-.5)*r,y:Math.max(a,c.y+(l.y-c.y)*u+(o()-.5)*r*i),z:c.z+(l.z-c.z)*u+(o()-.5)*r},ie(e,t,s,r*.505,i,a,o),ie(e,s,n,r*.505,i,a,o)}function ae(e,t=1,n=0){if(![e?.x,e?.y,e?.z,n].every(Number.isFinite)||!Number.isInteger(t))throw TypeError(`Expected finite strike and ground coordinates and an integer seed`);let{x:r,y:i,z:a,id:o=0,cloudX:s=r,cloudZ:c=a}=e;if(!Number.isFinite(s)||!Number.isFinite(c))throw TypeError(`Expected finite cloud coordinates`);if(n>=i)throw RangeError(`The ground must be below the source`);let l=i-n,u=re(t,o),d=[],f=[[],[],[]];function p(e,t,i,o,p,m,h){let g=[e];g[i]=t;let _=H(e,t);if(ie(g,0,i,_*(o?.32:.38),o?.48:.29,n,u),!o){let e=e=>{let t=(e.y-n)/l;return[e.x-r-(s-r)*t,e.z-a-(c-a)*t]},t=1e-5;for(let n of g)t=Math.max(t,Math.hypot(...e(n)));let o=l*(.123+.066*u())/t;for(let t=1;t<i;t++){let[n,r]=e(g[t]);g[t].x+=n*(o-1),g[t].z+=r*(o-1)}}let v=[0];for(let e=1;e<=i;e++)v.push(v[e-1]+H(g[e-1],g[e]));let y=v.map(e=>m+(h-m)*e/v[i]);y[i]=h;for(let e=0;e<i&&d.length<1500;e++){let t=o?Math.exp(-((e/i)**2)*2.35):1;d.push({a:g[e],b:g[e+1],level:o,power:p*t,t0:y[e],t1:y[e+1]})}let b={points:g,times:y,power:p,span:_,heading:Math.atan2(t.z-e.z,t.x-e.x)};return f[o]?.push(b),b}let m=p({x:s,y:i,z:c},{x:r,y:n,z:a},168+Math.floor(u()*54),0,1,0,1);function h(e,t,r,i,a,o,s){let c=Math.round(t*(e.points.length-1)),d=e.points[c],f=e.times[c],m={x:d.x+a*Math.cos(i),z:d.z+a*Math.sin(i),y:Math.max(n+.04*(d.y-n),d.y-o)},h=H(d,m)/l,g=f+(1-f)*Math.min(.94,h*(.88+.67*u()));p(d,m,Math.min(122,Math.ceil(3+h*(136+49*u()))),r,s,f,g)}let g=s===r&&c===a?2*Math.PI*u():m.heading,_=u()<.5?1:-1;for(let e=0;e<4;e++){let t=.082+.145*e+.103*u();h(m,t,1,g+(e%2==0?0:Math.PI)+_*(u()-.5)*1.48,l*(e<2?.36+.32*u():.115+.21*u()),l*(1-t)*(e===0?.12+.18*u():.29+.48*u()),.77+.23*u())}for(let e=0;e<9;e++){let e=.096+.84*u();h(m,e,1,u()*2*Math.PI,l*(.028+.128*u()),l*(1-e)*(.064+.186*u()),.36+.44*u())}for(let e=2;e<=3;e++)for(let t of f[e-1]){let n=Math.floor(t.span/l*(e===2?5:3.3)+u());for(let r=0;r<n&&d.length<1500;r++){let n=t.heading+(u()<.5?-1:1)*(.46+u()*1.14);h(t,.1+u()*.64,e,n,t.span*(.068+.26*u()),t.span*(.08+.28*u()),t.power*(.5+.32*u()))}}return d}var U=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),W=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n}),G=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z;function K(e){let t=Math.hypot(e.x,e.y,e.z);return{x:e.x/t,y:e.y/t,z:e.z/t}}var q=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function oe(e,t,n){let r=[e[0]];for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i],s=H(a,o),c=K(U(o,a)),l=K(q(c,Math.abs(c.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0})),u=q(c,l),d=(o,f,p,m,h,g,_)=>{let v=(f-o)*s,y=o+(f-o)*(.5+.3*(n()-.5)),b=i>1?y*s:1/0,x=i<e.length-1?(1-y)*s:1/0,S=Math.min(b,x);if(_>10||v<Math.max(.22,Math.min(2.2,S*.07))||v<Math.min(5,S*.2)&&n()<.2)return;let C=Math.min(t*s,.12+.11*S),w=Math.min(v*.2,C)*(.45+.55*n()),T=2*Math.PI*n(),E=p+(h-p)*(y-o)/(f-o)+w*Math.cos(T),D=m+(g-m)*(y-o)/(f-o)+w*Math.sin(T),O=Math.hypot(E,D);O>C&&(E*=C/O,D*=C/O),d(o,y,p,m,E,D,_+1),r.push(W(W(W(a,c,y*s),l,E),u,D)),d(y,f,E,D,h,g,_+1)};d(0,1,0,0,0,0,0),r.push(o)}return r}function se({start:e,end:t,via:n=[],branches:r=[],seed:i=1,forks:a=5,sway:o=.07,ground:s=!1,groundAt:c}){let l=[e,...n,t],u=re(i,7919),d=l.slice(1).reduce((e,t,n)=>e+H(l[n],t),0),f=Math.min(...l.map(e=>e.y)),p=[];function m(e,{level:t,t0:n,t1:r,thick:i,tip:a,power:o,random:s,n:c=48}){let l=[0],u=e.length-1;for(let t=1;t<=u;t++)l.push(l[t-1]+H(e[t-1],e[t]));let d=Array.from({length:Math.ceil(c/9)+2},()=>s()),f={level:t,points:e,length:l[u],times:[],thick:[],power:[],cooling:[]};for(let e=0;e<=u;e++){let s=l[e]/l[u],p=s*c/9,m=Math.floor(p),h=p-m,g=h*h*(3-2*h);f.times.push(n+(r-n)*s),f.thick.push(i+(a-i)*s**(t?.8:1)),f.power.push(o*(t?(1-s**2.2)*.96+.04:1)),f.cooling.push(d[m]*(1-g)+d[m+1]*g)}return p.push(f),f}function h(e,t,{n,level:r,t0:i,t1:a,thick:o,tip:s,power:c,rough:l,wander:d,through:p=[]}){let h=H(e,t),g=K(U(t,e)),_=[e];if(p.length){_=oe([e,...p,t],d,u);for(let e of _)e.y=Math.max(f,e.y)}else{_[n]=t,ie(_,0,n,h*l,1,r?f:-1/0,u);let i=_.map(t=>{let n=U(t,e);return W(n,g,-G(n,g))}),a=Math.max(1e-9,...i.slice(1,n).map(e=>Math.hypot(e.x,e.y,e.z))),o=Math.min(1,d*h/a)-1;for(let e=1;e<n;e++)_[e]=W(_[e],i[e],o)}return m(_,{level:r,t0:i,t1:a,thick:o,tip:s,power:c,random:u,n})}let g=h({...e},{...t},{n:d>700?512:d>90?256:128,level:0,through:n.map(e=>({...e})),t0:0,t1:1,thick:1,tip:s?.72:.3,power:1,rough:.26,wander:o*(.85+.3*u())});function _(e,t,n,r,i,a,o,s){let c=e.times[0]+(e.times.at(-1)-e.times[0])*t,l=e.points.length-1,u=Math.max(1,e.times.findIndex(e=>e>=c)),p=e.points[u],m=K(U(e.points[Math.min(l,u+12)],e.points[Math.max(0,u-12)])),g=K(q(m,Math.abs(m.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0})),_=q(m,g),v={x:0,y:0,z:0};for(let e of[`x`,`y`,`z`])v[e]=g[e]*Math.cos(r)+_[e]*Math.sin(r);let y=W(p,W({x:m.x*Math.cos(n),y:m.y*Math.cos(n),z:m.z*Math.cos(n)},v,Math.sin(n)),i);y.y=Math.max(f+.05*Math.max(0,p.y-f),y.y);let b=e.times[u];return h(p,y,{n:a===1?80:28,level:a,t0:b,t1:b+(1-b)*Math.min(.95,.25+2*i/d),thick:o,tip:o*.16,power:s,rough:.34,wander:.11})}let v=u()*2*Math.PI;for(let e=0;e<a;e++){let t=.13+.62*(e+.2+.6*u())/a,n=d*(.17+.2*u())*(1.12-.62*t),r=.56+.2*u(),i=_(g,t,.48+.34*u(),v,n,1,.5*r+.1,r);v+=2.39996+.5*(u()-.5);let o=n>d*.2?2:1;for(let e=0;e<o;e++)_(i,.26+.2*e+.2*u(),.5+.4*u(),u()*2*Math.PI,n*(.22+.2*u()),2,.17,r*.6)}if(s){let e=u()*2*Math.PI;for(let n=0;n<5;n++){let r=e+(n+.6*u())*2*Math.PI/5,i=Math.min(9,d*(.012+.022*u())),a=h({...t},{x:t.x+i*Math.cos(r),y:t.y,z:t.z+i*Math.sin(r)},{n:24,level:3,t0:1,t1:1,thick:.3,tip:.04,power:.6,rough:.4,wander:.16});for(let e=1;e<a.points.length;e++){let n=a.points[e],r=c?.(n.x,n.z);n.y=(Number.isFinite(r)?r:t.y)+.02+2e-4*d}}}let y=re(i,104729);for(let{height:[e,n],bearing:i,spread:a=(n-e)*.9,strength:o=.8}of r){let r=g.points.findIndex(e=>e.y<=n);g.points[0].y<t.y&&(r=g.points.findLastIndex(e=>e.y<=n));let s=g.points[r],c=i===void 0?2*Math.PI*y():i*Math.PI/180,l=Math.sin(c),u=-Math.cos(c),d=(e,t,n)=>({x:e.x+t*l,y:n,z:e.z+t*u}),f=(t,r,i,a,o,s)=>{let c=oe([t,r],.07,y);for(let t of c)t.y=Math.min(n,Math.max(e,t.y));return m(c,{level:a,t0:i,t1:i+(1-i)*.8,thick:o,tip:o*.2,power:s,random:y})},p=f(s,d(s,a,e),g.times[r],1,.62*o+.06,o);for(let t of[.3+.12*y(),.58+.12*y()]){let n=Math.round(t*(p.points.length-1)),r=p.points[n],i=r.y-e,s=d(r,a*(t<.5?.12:.42),e+i*(t<.5?.15:.55));s.x+=u*a*.12*(y()-.5),s.z-=l*a*.12*(y()-.5),f(r,s,p.times[n],2,.24*o,o*.65)}}return{length:d,paths:p}}function ce(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function le(e=96){let t=ce(21,621),n=ce(11,1701),r=ce(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function ue(){return{daylight:P(),noise:le()}}var J=Object.freeze({radius:6360,top:100,rayleigh:[.005802,.013558,.0331],ozone:[65e-5,.001881,85e-6],aerosol:.003996,extinction:.00444,albedo:.3}),Y=Object.freeze({beam:[256,64],bounce:[32,32]}),{radius:X,top:Z,rayleigh:de,ozone:fe,aerosol:pe,extinction:me,albedo:he}=J,ge=Math.sqrt(Z*(2*X+Z)),_e=e=>Math.max(0,Math.min(1,e));function ve(e,t){let n=Math.exp(-e/8),r=Math.exp(-e/1.2),i=Math.max(0,1-Math.abs(e-25)/15);for(let e=0;e<3;e++)t[e]=n*de[e]+r*pe,t[e+3]=n*de[e]+r*me+i*fe[e];return t}var ye=e=>-Math.sqrt(e*(2*X+e))/(X+e);function be(e,t){let n=(X+e)*t;return Math.sqrt(n*n+(Z-e)*(2*X+Z+e))-n}function xe(e,t){let n=(X+e)*t,r=n*n-e*(2*X+e);return t<0&&r>=0?e*(2*X+e)/(-n+Math.sqrt(r)):-1}function Se(){let[e,t]=Y.beam,n=new Float32Array(4*e*t);for(let r=0,i=0;r<t;r++){let a=r/(t-1)*ge,o=Math.sqrt(X*X+a*a)-X,s=Z-o,c=a+ge;for(let t=0;t<e;t++,i+=4){let r=s+t/(e-1)*(c-s),a=r<=1e-6?1:((Z-o)*(2*X+Z+o)-r*r)/(2*(X+o)*r),l=o>=Z?[1,1,1]:M(o,Math.max(ye(o)+1e-12,Math.min(1,a)),48);n[i]=l[0],n[i+1]=l[1],n[i+2]=l[2],n[i+3]=1}}return n}function Ce(e,t,n,r){let[i,a]=Y.beam,o=ye(t),s=_e((n-o+.0046)/.0092);if(s<=0)return r[0]=r[1]=r[2]=0,r;let c=Math.sqrt(t*(2*X+t)),l=Z-t,u=_e((be(t,Math.max(n,o))-l)/(c+ge-l))*(i-1),d=_e(c/ge)*(a-1),f=Math.min(i-2,Math.floor(u)),p=Math.min(a-2,Math.floor(d)),m=u-f,h=d-p,g=4*(f+i*p),_=s*s*(3-2*s);for(let t=0;t<3;t++){let n=e[g+t]*(1-m)+e[g+4+t]*m,a=e[g+4*i+t]*(1-m)+e[g+4*i+4+t]*m;r[t]=_*(n*(1-h)+a*h)}return r}function we(e){let[t,n]=Y.bounce,r=new Float32Array(4*t*n),i=new Float64Array(6),a=new Float64Array(3);for(let o=0,s=0;o<n;o++){let c=.001+(Z-.002)*(o/(n-1))**2;for(let n=0;n<t;n++,s+=4){let o=-1+2*n/(t-1),l=Math.sqrt(Math.max(0,1-o*o)),u=[0,0,0],d=[0,0,0];for(let t=0;t<8;t++)for(let n=0;n<8;n++){let r=-1+2*(t+.5)/8,s=Math.sqrt(1-r*r),f=r*o+s*l*Math.cos(2*Math.PI*(n+.5)/8),p=xe(c,r),m=p>0?p:be(c,r),h=[1,1,1];for(let t=0;t<24;t++){let n=m*(2*t+1)/576,s=m*(t/24)**2+n*.5,l=Math.sqrt((X+c)**2+s*s+2*(X+c)*s*r),p=Math.max(0,l-X);ve(p,i),Ce(e,p,((X+c)*o+s*f)/l,a);for(let e=0;e<3;e++){let t=-Math.expm1(-i[e+3]*n),r=h[e]*i[e]*t/i[e+3];u[e]+=r*a[e]/(4*Math.PI),d[e]+=r,h[e]*=1-t}}if(p>0){let t=((X+c)*o+p*f)/X;Ce(e,0,t,a);for(let e=0;e<3;e++)u[e]+=h[e]*a[e]*Math.max(0,t)*he/Math.PI}}for(let e=0;e<3;e++)r[s+e]=u[e]/64/(1-d[e]/64);r[s+3]=1}}return r}function Te(e,t,n,r){let[i,a]=Y.bounce,o=_e(.5+.5*n)*(i-1),s=Math.sqrt(_e(t/Z))*(a-1),c=Math.min(i-2,Math.floor(o)),l=Math.min(a-2,Math.floor(s)),u=o-c,d=s-l,f=4*(c+i*l);for(let t=0;t<3;t++)r[t]=(e[f+t]*(1-u)+e[f+4+t]*u)*(1-d)+(e[f+4*i+t]*(1-u)+e[f+4*i+4+t]*u)*d;return r}function Ee(){let e=Se();return{beam:e,bounce:we(e)}}function De(e,t){let n=t=>{let n=Te(e.bounce,0,t,[0,0,0]),r=Ce(e.beam,0,t,[0,0,0]);return .2126*n[0]+.7152*n[1]+.0722*n[2]+.02*(.2126*r[0]+.7152*r[1]+.0722*r[2])+1e-6};return 7.5*Math.min(16,(n(.75)/n(t))**.48)}function Oe({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*L.view*L.sun*L.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}function ke({beam:e,bounce:t}){let n=([e,t])=>4*e*t;if(!(e instanceof Float32Array)||e.length!==n(Y.beam)||!(t instanceof Float32Array)||t.length!==n(Y.bounce))throw TypeError(`Expected atmosphere:true or the tables from prepareAtmosphere()`)}var Ae;function je({worker:e=!0}={}){return!e||typeof Worker>`u`?Promise.resolve().then(Ee):(Ae||=new Promise((e,t)=>{let n=new Worker(new URL(``+new URL(`atmosphere-worker-DVE1eWyX.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.onmessage=t=>{n.terminate(),e(t.data)},n.onerror=e=>{n.terminate(),t(Error(e.message||`Atmosphere worker unavailable`))}}).catch(()=>Ee()),Ae)}var Me;function Ne({worker:e=!0}={}){return!e||typeof Worker>`u`?Promise.resolve().then(ue):(Me||=new Promise((e,t)=>{let n=new Worker(new URL(``+new URL(`bake-worker-D1eg4m_p.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.onmessage=t=>{n.terminate(),e(t.data)},n.onerror=e=>{n.terminate(),t(Error(e.message||`Sky worker unavailable`))}}).catch(()=>ue()),Me)}var Pe=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,Fe=`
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
`,Ie=`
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
`;function Le(e){return new h({uniforms:e,vertexShader:`
      attribute vec4 grain;
      varying vec3 streak;
      ${Fe}
      void main(){
        vec4 q=positionInAir(grain,uv,float(gl_InstanceID));
        streak=vec3(uv,q.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz,1.);
      }`,fragmentShader:`
      varying vec3 streak;
      ${Ie}
      void main(){
        gl_FragColor=paintAir(streak.xy,streak.z);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var Re={low:31500,medium:67e3,high:119e3},ze={low:4600,medium:8200,high:12800},Be=246,Ve=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;async function He(e){let t=e.isWebGPURenderer,n=t?(await w(async()=>{let{gpuSpray:e}=await import(`./squall-C7BNMsRN.js`);return{gpuSpray:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).gpuSpray:Le,r=new a,o=new a,s=new a,c=new a,u=new l,d=new l,f=new l,p=new l,m=new l,h=new l,g=new l,_=Object.fromEntries(Object.entries({eye:r,across:o,upward:s,back:c,spray:u,transport:d,optic:f,storm:p,radiance:m,surface:h,spark:g}).map(([e,t])=>[e,{value:t}])),b,S,C=0,T=0,E;function D(e){b&&S!==e&&t&&b.material.dispose(),S=e,b&&S.add(b)}function O(){let e=new v(1,1),t=new x;t.setAttribute(`position`,e.attributes.position),t.setAttribute(`uv`,e.attributes.uv),t.setIndex(e.index),e.dispose();let r=new Float32Array(4*(Re.high+ze.high+Be)),a=Pe(7103041);for(let e=0;e<r.length;e+=4)r[e]=a(),r[e+1]=a(),r[e+2]=a(),r[e+3]=(e<984?-1:1)*a();let o=new y(r,4);t.setAttribute(`grain`,o);let s=n(_,Fe,Ie);s.name=`Windborne precipitation`,s.transparent=!0,s.depthWrite=!1,s.side=2,s.forceSinglePass=!0,b=new i(t,s),b.name=`Squalls`,b.renderOrder=4,b.frustumCulled=!1,b.raycast=()=>{},S.add(b)}function k(e,t){E!==e&&(C=T=0,E=e),C+=e.windX*t,T+=e.windZ*t}function A(t,n,i,a,l){if(!Object.hasOwn(Re,a))throw RangeError(`Unknown squall quality`);let _=n.rain,v=n.snow,y=Math.max(_,v),x=+(v>_),S=Math.min(1,Math.max(0,(y-.14)/.86)),w=n.passage,E=Number.isFinite(l?.groundY),D=!x&&_>.04&&E?Ve(w?.spray):0,k=Ve(w?.gust),A=i===`autumn`?Math.min(1,Math.max(0,n.wind-.61)*.71)*(1-v):0,j=i===`spring`&&!x&&y<.14,M=j?-.96*Ve(n.wind*4):Math.max(A,i===`autumn`?k*(1-v):0)*(1-.83*_*_),N=Math.floor(S**2*Re[a]),P=Math.floor(ze[a]*D**1.3);if(!N&&!M&&!P){b&&(b.visible=!1);return}b||O(),b.visible=!0,b.geometry.instanceCount=Be+N+P,t.updateMatrixWorld(),r.setFromMatrixPosition(t.matrixWorld);let F=n.strike;if(F?.source){let e=F.source;g.set(.5*(e.x+(F.cloudX??e.x))-r.x,.49*e.y-r.y,.5*(e.z+(F.cloudZ??e.z))-r.z,0),g.normalize(),g.w=n.charge}else g.w=0;o.setFromMatrixColumn(t.matrixWorld,0),s.setFromMatrixColumn(t.matrixWorld,1),c.setFromMatrixColumn(t.matrixWorld,2);let I=l&&l.focus<1,L=I?4.8:l?7.3:17.2,R=.5*(l?.height??e.domElement.height)*Math.abs(t.projectionMatrix.elements[5]);f.set(l?.focus??16,l?.aperture??.004,R,2*(l?.maxRadius??11));let z=I?.36:l?.58:1;u.set(n.time,x,L,z),d.set(C,T,n.windX,n.windZ),p.set(Math.min(1,y**2+A),I?.0043:l?.0106:.018,I?.44:l?.78:1.75,M),h.set(D,k,E?l.groundY:0,Be+N);let B=(.18+.82*(1-n.night)+n.charge*.85)*(x?1.13:.76);m.set(B*.88,B*.957,B,j?-1:x)}function j(){b&&=(b.removeFromParent(),b.geometry.dispose(),b.material.dispose(),S=E=void 0)}return{advect:k,attach:D,update:A,dispose:j,get count(){return b?.visible?b.geometry.instanceCount:0}}}function Ue(e){let{view:t,sun:n,back:r}=L,i=new d(e,t,n,r);return i.name=`Daylight · view, sun and azimuth`,i.minFilter=i.magFilter=u,i.needsUpdate=!0,i}function We(e,t){let n=new d(e,t,t,t);return n.name=`Cumulus · density and convection`,n.format=b,n.wrapS=n.wrapT=n.wrapR=S,n.magFilter=u,n.minFilter=f,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Ge({daylight:e,noise:n}){let r=j(),i=new t(r.data,r.width,r.height);i.minFilter=i.magFilter=u,i.wrapS=i.wrapT=S,i.needsUpdate=!0;let a=We(n,96),o=Ue(e);return{volume:{value:a},daylight:{value:o},coverage:i,dispose(){i.dispose(),a.dispose(),o.dispose()}}}var Ke=`
uniform vec4 strata,aloft,drySlot,showerCell;
uniform float midCover;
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
  if(h<0.||h>1.||cloud<.001)return 0.;
  float growth=strata.x,rows=strata.y,bank=strata.z;
  vec3 adv=p+flow+fieldBias;
  vec2 lane=layerAxes(adv.xz)*strata.w;
  // A slow horizontal modulation breaks the cloud streets into families.
  vec2 air=cloudGrain(vec3(lane.x*.00029,lane.y*.00017,adv.y*.00014),0.);
  float shear=(air.g-.5)*113.+h*(updraft.x+54.);
  float across=lane.x+shear;
  float along=lane.y+74.*(air.r-.5)+h*updraft.z;
  float height=h*layerDepth;
  vec3 q=vec3(across,along,height+flow.y);
  vec2 bend=cloudGrain(q*vec3(.00089,.00052,.00063)+.17,0.);
  float belt=rows*(bend.g-.5);
  q+=vec3(bend.r-.49,bend.g-.5,0.)*51.;
  // The footprint persists up the column. Its condensation level has
  // little relief. Above it, distinct turrets expand at unequal rates.
  vec2 roots=cloudGrain(vec3(q.xy*vec2(.00061,.00067-.00017*rows),.267+flow.y*.0008),level*.55);
  float moisture=.57*(roots.g-.49)+.44*(roots.r-.47)+.25*(air.g-.49)+.31*belt;
  float supply=moisture+.69*(cloud-.43);
  float base=.127+.043*(bend.g-.49)+.029*(air.r-.48);
  float tower=.051+growth*.177+(.143+1.23*growth)*max(0.,moisture);
  float u=(h-base)/max(.08,tower);
  vec2 heads=cloudGrain(q*vec3(.00211,.00187,.00247)+vec3(.47,.13,.61),level*.83);
  float relief=.36*(heads.r-.48)+.22*(heads.g-.5);
  float mass=supply-.118+relief*(.54+.89*h)+.088*u-.251*u*u;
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
    gap.y-=(h-.16)*layerDepth*2.35*drySlot.w;
    gap.x+=.52*(bend.g-.5)+.56*(air.r-.5);
    gap.y+=.84*(bend.r-.5)+.43*(air.g-.5)-.27*gap.x;
    float ragged=1.15*(bend.r-.47)+.78*(heads.g-.49)+.54*(air.g-.52);
    float opening=1.-smoothstep(.04,1.71,dot(gap,gap)+ragged);
    mass-=opening*(.379+.21*growth);
    if(opening>.0){
      // Narrow streamers crossing an opening split the sunlight below.
      vec2 scud=cloudGrain(q*vec3(.00317,.00123,.00536)+.41,.4+level*.38);
      float rift=.37*(scud.g-.48)+.19*(scud.r-.51)+.25*(bend.g-.5);
      float remnant=rift+.027-1.42*abs(h-.285-.089*(heads.r-.5))-.31*(1.-bank);
      mass=max(mass,remnant-.36*(1.-opening));
    }
  }
  mass+=swell-.51*(1.-smoothstep(.0,.21,cloud));
  if(mass<-.11||foot<-.032)return 0.;
  if(fine){
    // Erode lobes in a separate, advected coordinate frame. Thin
    // edges fray, while the undersides of small fair cells stay flat.
    vec3 fold=q+vec3(heads.g,heads.r,bend.g)*46.;
    vec2 grit=cloudGrain(fold/202.+.19,level*.64+.05);
    vec2 eddy=cloudGrain((fold.zxy+12.*grit.g+flow.zxy*.067)/69.,level+.16);
    float shred=.17*(grit.r-.47)+.098*(grit.g-.5)+.086*(eddy.r-.48)+.044*(eddy.g-.5);
    mass+=shred*(.84+.81*h-.26*bank);
    foot+=shred*(.11+.22*bank);
  }
  return smoothstep(-.019,.129,mass)*smoothstep(-.008,.022+.023*bank,foot)*(1.-smoothstep(.88,1.,h));
}
`,qe=`
vec3 upperSky(vec3 background,vec3 ray,float h,float mu,float pixelAngle){
  if(h<=.0||heightASL>=1550.)return background;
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
  col+=vec3(.057,.129,.19)*daylight*(1.-dusk)*(.48+1.21*low);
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
  if(aloft.z>.0){
    float distance=airRoots(heightASL,h,1550.).y;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*2.37);
    vec3 warp=vec3(uv*.000106,flow.y*.00024+.137);
    vec2 bend=cloudGrain(warp,0.);
    vec3 fibre=vec3(uv.x*.00061,uv.y*.000169,warp.z+.074*bend.g);
    fibre.x+=.26*bend.g+.16*bend.r;
    vec2 longWave=cloudGrain(fibre,.12);
    float blur=clamp(log2(1.+distance*filterWidth*.0011),.01,2.7);
    vec2 wisp=cloudGrain(fibre*vec3(4.1,1.82,2.33)+.04*longWave.g,blur*.69);
    float veil=.33*bend.g+.41*longWave.g+.18*wisp.g+.08*wisp.r;
    float ice=smoothstep(.57-.23*aloft.z,.81-.12*aloft.z,veil);
    vec3 lit=mix(silver+vec3(.43,.4,.32)*bright*daylight,rose,warmth);
    col=mix(col,lit,ice*aloft.z*(.33+.36*bend.g)*smoothstep(.016,.17,h));
  }
  if((aloft.w>.0||midCover>.0)&&heightASL<1050.){
    float distance=airRoots(heightASL,h,1050.).y;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*1.52);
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
    col=mix(col,lit,cover);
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
      col=mix(col,sheet,layer*midCover);
    }
  }
  // At grazing sun angles the long path through the lower air filters
  // the bright, forward-facing part of the upper sky much more strongly.
  float pathLight=smoothstep(-.045,.017,elevation)*(1.-smoothstep(.064,.163,elevation));
  float glare=pathLight*reach*exp(-h*4.6);
  col*=exp(-vec3(.49,1.54,2.67)*glare);
  col+=pathLight*pow(facing,732.)*vec3(2.8,.672,.071);
  float moisture=strata.z*smoothstep(.37,.69,cloud);
  float path=moisture*(1.-smoothstep(.10,.39,h));
  vec3 hazeColour=mix(vec3(.17,.218,.268),vec3(.481,.238,.14),dusk*reach);
  col=mix(col,hazeColour*daylight+vec3(.013,.023,.042)*night,.79*path);
  return col;
}
`,Je=42e3;function Ye(e){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);return`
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
const vec3 fieldBias=vec3(${B});
const float airRadius=${e.toFixed(5)},baseHeight=307.0,layerDepth=478.0;
const float topHeight=baseHeight+layerDepth;
${k}
vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${T})*p.y)/${E}+vec2(${V});
}
float rainCell(float alpha){return smoothstep(${O},${ee},alpha);}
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
`}var Xe=Ye(Je),Ze=`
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
`,Qe=`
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
`,$e=Ze+Qe,et=Ke+Qe,[tt,nt]=Y.beam,[rt,it]=Y.bounce,at=e=>e.map(e=>e.toFixed(6)).join(`,`),ot=`
uniform sampler2D airBeam,airBounce;
uniform float airGain;
vec2 airCell(vec2 p,vec2 size){
  return (clamp(p,vec2(0.),vec2(1.))*(size-1.)+.5)/size;
}
// Sunlight left at height z. The edge of the planet's shadow has the
// width of the solar disc.
vec3 airSunAt(float z,float mu){
  const float R=${J.radius}.;
  float rho=sqrt(max(0.,z*(2.*R+z)));
  float edge=-rho/(R+z);
  float b=(R+z)*max(mu,edge);
  float room=(${J.top}.-z)*(2.*R+${J.top}.+z);
  float way=sqrt(b*b+room)-b;
  float low=${J.top}.-z;
  float far=rho+${Math.sqrt(J.top*(2*J.radius+J.top)).toFixed(4)};
  vec2 p=vec2((way-low)/max(.001,far-low),rho/${Math.sqrt(J.top*(2*J.radius+J.top)).toFixed(4)});
  return smoothstep(-.0046,.0046,mu-edge)*textureLod(airBeam,airCell(p,vec2(${tt}.,${nt}.)),0.).rgb;
}
vec3 airSoftAt(float z,float mu){
  vec2 p=vec2(.5+.5*mu,sqrt(clamp(z/${J.top}.,0.,1.)));
  return .01*textureLod(airBounce,airCell(p,vec2(${rt}.,${it}.)),0.).rgb;
}
float airRise(float z,float h,float t){
  float r=${J.radius}.+z;
  float k=t*(t+2.*r*h);
  return max(0.,z+k/(sqrt(max(0.,r*r+k))+r));
}
vec3 airLoss(float z){
  return vec3(${at(J.rayleigh)})*exp(-z*.125)+vec3(${J.extinction})*exp(-z*.8333333)
    +vec3(${at(J.ozone)})*max(0.,1.-abs(z-25.)*.0666667);
}
// Distance to the ground, or to the top of the atmosphere.
vec2 airEnd(float z,float h){
  float r=${J.radius}.+z;
  float b=r*h;
  float down=z*(${2*J.radius}.+z);
  float k=b*b-down;
  if(h<0.&&k>=0.)return vec2(down/(sqrt(k)-b),1.);
  return vec2(sqrt(b*b+(${J.top}.-z)*(${2*J.radius+J.top}.+z))-b,0.);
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
  float r=${J.radius}.+z;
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
    float sunUp=(r*s+t*mu)/(${J.radius}.+y);
    vec3 clean=vec3(${at(J.rayleigh)})*exp(-y*.125);
    float dust=${J.aerosol}*exp(-y*.8333333);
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
`,{size:st,slices:Q,far:ct}=Object.freeze({size:32,slices:24,far:120}),lt=`
precision highp float;
varying vec2 uvSky;
uniform mat4 airUnproject;
uniform vec3 solarDir,skyAxis,airForward;
uniform float heightASL,cloud;
${ot}
void main(){
  float column=uvSky.x*${Q}.;
  float layer=floor(column);
  vec2 p=(vec2(fract(column),uvSky.y)*${st}.-.5)/${st-1}.;
  vec4 q=airUnproject*vec4(p*2.-1.,.5,1.);
  vec3 ray=normalize(q.xyz/q.w);
  float z=max(.0005,heightASL*.001);
  float h=dot(skyAxis,ray);
  float part=(layer+1.)/${Q}.;
  float slant=1./max(.01,dot(ray,airForward));
  float span=min(part*part*${ct}.*slant,airEnd(z,h).x);
  vec3 glow=airGlow(z,h,dot(skyAxis,solarDir),dot(solarDir,ray),0.,span,14);
  glow=airUnderDeck(glow,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,z));
  gl_FragColor=vec4(glow,dot(airPass(z,h,span),vec3(.3333333)));
}`;`${(.001/ct).toExponential(8)}${Q}${Q}`,st-1,`${st}${Q}${Q}`;function ut(e,[n,r],i){let a=new Uint16Array(e.length);for(let t=0;t<e.length;t++)a[t]=s.toHalfFloat(t%4==3?1:e[t]*i);let o=new t(a,n,r,_,m);return o.minFilter=o.magFilter=u,o.needsUpdate=!0,o}function dt(t,{makePass:r,target:i,uniforms:o,vertex:s}){let c=ut(t.beam,Y.beam,1),l=ut(t.bounce,Y.bounce,100),d=i({type:m,depthBuffer:!1,stencilBuffer:!1,minFilter:u,magFilter:u});d.setSize(st*Q,st);let f=new n,p=new n,h=new n,g=new a,_=new a,v={airBeam:{value:c},airBounce:{value:l},airGain:{value:1}},y=r({...o,...v,airUnproject:{value:f},airForward:{value:_}},lt,s,`air`),b=new C,x=new e(-1,1,1,-1,0,1);b.add(y);let S=NaN,w=NaN,T=NaN;return{uniforms:v,host:{airVolume:{value:d.texture}},invalidate(){S=NaN},release(){d.dispose(),S=NaN},draw(e,t){h.copy(t.matrixWorldInverse).invert().setPosition(0,0,0),f.multiplyMatrices(h,t.projectionMatrixInverse),_.setFromMatrixColumn(h,2).normalize().negate();let n=o;S===n.heightASL.value&&w===n.cloud.value&&T===v.airGain.value&&p.equals(f)&&g.equals(n.solarDir.value)||(e.setRenderTarget(d),e.render(b,x),S=n.heightASL.value,w=n.cloud.value,T=v.airGain.value,p.copy(f),g.copy(n.solarDir.value))},dispose(){y.geometry.dispose(),y.material.dispose(),d.dispose(),c.dispose(),l.dispose()}}}var ft=.0061;function pt(e,t,n){let r=t*t*(3-2*t);return e.setRGB(1,.907-.51*r,.765-.711*r).multiplyScalar((.35+.16*t)*n)}var mt=`float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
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
`,ht=`  if(h>0.&&night>.01){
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
`,gt=`
  if(h>.02){
    float wisps=iceVeil(ray,h);
    vec3 shine=mix(vec3(1.41,1.30,1.27),vec3(2.12,.85,.53),sunset);
    shine=mix(shine,vec3(.024,.039,.079),night);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    col=mix(col,shine,wisps*strength*(1.-.88*rain));
  }
  return col;
}
`,_t=`
uniform vec3 airSun;
uniform highp sampler3D daylightAir;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${L.view}.,${L.sun}.,${L.back}.);
  float v=max(0.,h),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  float day=${L.below}.+${L.sun-L.below-1}.*sign(s)*sqrt(abs(s));
  vec3 coord=vec3((size.x-1.)*sqrt(v),day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  vec3 single=l*l*l*${L.range};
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
`+mt+`vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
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
`,vt=`
uniform vec3 airSun;
${ot}`+mt+`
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
    float rise=(${J.radius}.*s+finish.x*mu)/${J.radius}.;
    col+=airPass(z,h,finish.x)*airGain*vec3(.052,.06,.048)*
      (airSunAt(0.,rise)*max(0.,rise)+3.14*airSoftAt(0.,rise));
  }
  col=airUnderDeck(col,rain*.85,above);
  col=mix(col,horizonColor,rain*(1.-above)*(1.-smoothstep(-.062,.156,h)));
  col+=vec3(.003,.0075,.026)*night;
  float halo=pow(facing,286.)*.1+pow(facing,1484.)*1.04;
  col+=beamColour()*halo*(1.-rain*.9)*(.72+sunset*.54)*sunPower()*smoothstep(-.02,.01,h);
`;function yt(e,t){return(t?qe:``)+(e?vt:_t)+ht+(t?`  return upperSky(col,ray,h,mu,pixelAngle);
}
`:gt)}var bt=e=>`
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
  float behind=smoothstep(.2,-.8,mu);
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
`,xt=bt(!1),St=bt(!0),Ct=`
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
`,wt=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Tt=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`,Et=`if(trans<.997){
    float eyeKm=max(.0005,heightASL*.001);
    float cloudKm=.001*distanceSum/(1.-trans);
    vec3 front=airGlow(eyeKm,h,dot(solarDir,skyAxis),sunCos,0.,cloudKm,10);
    front=airUnderDeck(front,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,eyeKm));
    colour=colour*airPass(eyeKm,h,cloudKm)+front*(1.-trans);
  }
  `;function Dt({volume:e=Xe,intersection:t=Tt,shadow:n=I,curtain:r=F,column:i=N,beams:a=D,atmosphere:o=!1,layered:s=!1}={}){return`
precision highp float;
varying vec2 uvSky;
uniform mat4 cameraBasis;
uniform float aspect,tanFov,jitter;
uniform vec2 pixelSize,offset;
uniform int steps,mode,lightSteps;
uniform float sampleBudget,bow;
uniform vec4 discharge;
${e}
${s?et:$e}
${yt(o,s)}
${s?Ct:o?St:xt}
${r}
${s?R:``}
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
  // xy advance the probe distance and zw weight the optical path in metres.
  vec4 stride=vec4(1.81,6.,.835,6.);
  float lod=.0,lodStep=.445;
  ${s?`// Truncating the high-quality sequence reaches only 38 m at
  // low and 141 m at medium. Spread the same taps across the bank
  // so even the three-tap path checks the far side (~257 m).
  if(lightSteps<4){
    d=13.;stride=vec4(3.9,12.,1.45,17.);
    lod=.245;lodStep=.91;
  }else if(lightSteps<6){
    stride=vec4(2.2,4.4,.935,5.6);
    lodStep=.53;
  }`:``}
  for(int i=0;i<6;i++){
    if(i>=lightSteps)break;
    float y=h+d*solarRise/layerDepth;
    if(y>=1.||y<0.)break;
    float mass=cloudDensity(p+sunDir*d,y,float(i)*lodStep+lod,i<2&&lightSteps>3);
    tau+=mass*(d*stride.z+stride.w);
    if(tau>126.)break;
    d=stride.x*d+stride.y;
  }
  return .060*tau;
}
vec4 trace(vec3 ray){
  float h=dot(skyAxis,ray),mu=dot(sunDir,ray),sunCos=dot(solarDir,ray);
  ${o?``:`if(mode==0&&h<-.075&&heightASL<baseHeight-90.${s?`&&showerCell.z<=0.`:``})return vec4(horizonColor,12000.);`}
  vec2 bounds=cloudRange(heightASL,h,groundLimit(h));
  float halfPixel=pixelSize.y*tanFov*1.4;
  vec3 sky=skyLight(ray,h,sunCos,halfPixel);
  float trans=1.,distanceSum=0.;
  vec3 colour=vec3(0.);
  float span=bounds.y-bounds.x;
  float n=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+jitter);
  ${s?`// Scramble the first sample across rows. Thin, oblique decks
  // otherwise expose the repeating interleaved pattern at a camera cut.
  vec2 texel=gl_FragCoord.xy;
  vec3 rnd=fract(texel.xyx*vec3(.1031,.103,.0973));
  rnd+=dot(rnd,rnd.yzx+33.33);
  n=fract(n+(rnd.x+rnd.y)*rnd.z);`:``}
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
        ${s?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        vec3 radiance=lightCloud(lightDepth,density,y,mu,front,sunGain,ceiling);
        if(stormTiming.y>0.){
          float belly=(1.-smoothstep(.09,.62,y))*stormTiming.y;
          float heavy=belly*smoothstep(.13,2.1,lightDepth+.71*ceiling);
          radiance*=mix(vec3(1.),vec3(.39,.5,.68),heavy);
        }
        if(vortexDisc.w>0.){
          // The thick turning deck lets less light through its base.
          radiance*=mix(vec3(1.),vec3(.3,.36,.45),min(1.,vortexShade(p.xz))*(1.-smoothstep(.2,.8,y)));
        }
        if(charge>0.)radiance+=lightDischarge(p,density,y);
        float air=exp(-distance*(${o?`.000086*front+.00112*haze`:`.000059+.000086*front+.00112*haze+.000056*(1.-smoothstep(.023,.16,h))`}));
        radiance=mix(horizonColor*vec3(.58,.68,.87),radiance,air);
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      distance+=stepSize;
    }
  }
  ${o?Et:``}colour+=sky*trans;
  float disk=glint(sunCos,${ft},max(.00053,halfPixel));
  vec3 core=mix(beamColour(),vec3(1.,.945,.755),.53);
  colour+=core*disk*sunPower()*21.*trans*smoothstep(.011,.09,trans)${s?`*exp(-5.3*midCover)`:``};
  ${s?`if(showerCell.z<=0.)`:``}colour=showerLight(colour,ray,h,sunCos,bounds.x,trans);
  if(heightASL<baseHeight&&span>0.){
    float roof=${s?`distanceSum+trans*bounds.y`:`bounds.x`};
    colour+=sunWindow(origin,ray,roof,mu);
  }
  float aerial=(1.-smoothstep(-.046,.044,h))*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL))${o?`*smoothstep(.5,.96,cloud)`:``};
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
    colour+=vec3(.37,.47,1.)*corona*(.27*charge+.15*discharge.z)*(.71+.29*rainfall);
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
  float depth=distanceSum+trans*12000.;
  return vec4(max(colour,vec3(0.)),depth);
}
void main(){
  vec2 screen=(uvSky+pixelSize*offset)*2.-1.;
  vec3 ray=normalize(mat3(cameraBasis)*vec3(screen*vec2(aspect,1.)*tanFov,-1.));
  gl_FragColor=trace(ray);
}`}var Ot=Dt();function kt(e,t,n,r,i){let a=[],o;return{select(s){let c=+!!s,l=a[c]??=t(n,r(s),wt,i+(s?`Layers`:``));o!==l&&(o?.removeFromParent(),e.add(l),o=l)},dispose(){for(let e of a)e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose())}}}var At=1344,jt=1/(2*At),Mt=e=>`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${Xe}
${e?et:$e}
${z(e)}
void main(){
  vec2 uv=(uvSky-.5)*${2*At}.;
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
}`;function Nt(t,{makePass:n,target:i}){let s=i({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:_,minFilter:f}),c=new C,u=new e(-1,1,1,-1,0,1),d=new a,p=new a,m=new a,h=new a,v=new a,y=new r,b=new l(0,0,0,0),x=new l(0,0,0,0),S=new l(0,0,0,0),w={cloudShadeMap:{value:s.texture},cloudAxisU:{value:new a},cloudAxisV:{value:new a},cloudCentre:{value:m},cloudStrength:{value:0},cloudAir:{value:new g},cloudPath:{value:0}},T={value:16},E=kt(c,n,{...t,sunAcross:{value:d},sunVertical:{value:p},shadeTaps:T},Mt,`shadow`),D=0,O=0,k=0,A=0,j=0,M=0,N=-1,P=null,F=null;return{uniforms:w,invalidate(){P=null},release(){s.dispose(),P=null},draw(e,n){let r=n===`high`?384:n===`low`?144:256,{origin:i,sunDir:a,skyAxis:l,cloud:f,flow:g,clock:_,snowfall:C,night:I,rainFront:L}=t;D++;let R=t.lightMix.value;w.cloudStrength.value=(1-I.value)*R.x*(.765+.099*f.value)+I.value*R.y*.46;let z=t.sunset.value,B=R.x*(1-I.value)*(1-.96*t.rainfall.value)*(1-.65*C.value)*(1-t.haze.value)*(1-.61*o.smoothstep(f.value,.55,.95));if(pt(w.cloudAir.value,z,B),w.cloudPath.value=0,t.strata.value.w){let e=t.drySlot.value.z>0,n=t.strata.value.z*o.smoothstep(f.value,.42,.71),r=e?(.23+4.22*n*n)*(1-.967*z*z):.21;w.cloudPath.value=89e-5+.001*t.haze.value,w.cloudAir.value.setRGB(1,.895-.215*z,.53-.34*z).multiplyScalar(r*B*Math.exp(-2.36*t.midCover.value))}if(t.stormTiming?.value.y>0){let e=t.stormTiming.value.x,n=o.smoothstep(e,20,22.5)-o.smoothstep(e,24,28);w.cloudAir.value.multiplyScalar(1+1.9*n)}if(O&&s.width===r&&P===t.cloudNoise.value&&F===t.weatherFieldMap.value&&(t.showerCell.value.z<=0||y.distanceToSquared(t.groundWind.value)<4e-4)&&(!t.vortexDisc||Math.hypot(S.x-t.vortexDisc.value.x,S.y-t.vortexDisc.value.y,S.z-t.vortexDisc.value.z)<6&&Math.abs(S.w-t.vortexDisc.value.w)<.02)&&(!t.stormTiming||b.equals(t.stormTiming.value)&&x.equals(t.stormAxis.value))&&Math.abs(L.value-j)<.009&&Math.abs(f.value-k)<.006&&Math.abs(A-C.value)<.02&&Math.abs(M-z)<.009&&h.distanceToSquared(a.value)<3e-6&&v.distanceToSquared(g.value)<.52&&m.distanceToSquared(i.value)<.56&&Math.abs(_.value-N)<.185)return;M=z,y.copy(t.groundWind.value),t.vortexDisc&&S.copy(t.vortexDisc.value),t.stormTiming&&(b.copy(t.stormTiming.value),x.copy(t.stormAxis.value)),m.copy(i.value),h.copy(a.value),d.crossVectors(l.value,h),d.lengthSq()<1e-6&&d.set(+(Math.abs(h.x)<.75),0,Math.abs(h.x)<.75?0:1).projectOnPlane(h),d.normalize(),p.crossVectors(h,d).normalize(),w.cloudAxisU.value.copy(d).multiplyScalar(jt),w.cloudAxisV.value.copy(p).multiplyScalar(jt);let V=1-o.smoothstep(Math.abs(h.dot(l.value)),.07,.42);T.value=n===`high`?26+Math.round(6*V):n===`low`?10+Math.round(4*V):17+Math.round(10*V),v.copy(g.value),k=f.value,N=_.value,A=C.value,j=L.value,s.setSize(r,r),E.select(t.strata.value.w>0),e.setRenderTarget(s),e.render(c,u),O++,P=t.cloudNoise.value,F=t.weatherFieldMap.value},stats:()=>({width:s.width,taps:T.value,frames:D,writes:O}),dispose(){E.dispose(),s.dispose()}}}var Pt=`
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
}`;function Ft(){let e=new n,t=new n,i=new n,o=0,s=0,u=!1,d=new n,f=new g,p=new a,m=new a,h=new a,_=new r,v=new a,y=new a,b=new l(0,0,0,0),x=new r,S=new r,C=new l(0,0,0,0),w=new l(0,0,0,0),T=new l(0,0,0,0),E=new l(0,0,0,0),D=new c,O=new a,k=new c,A=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],j={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:D},oldLens:{value:_},oldOffset:{value:b},moved:{value:O},previousBasis:{value:new c},scaledView:{value:0},retention:{value:0},scale:{value:new r(1,1)}},M={first:0,reused:0,stationary:0,traced:[0,0]},N=-1,P=0,F=-1,I,L,R,z,B,V,ee,te,ne,re,H;function ie(n,r,a,c,l){let g=H===l&&I===r.cloudNoise.value&&L===r.weatherFieldMap.value&&F===r.mode.value,ie=r.showerCell?.value.z>0?S.distanceTo(r.groundWind.value):0,ae=r.clock.value-N,U=g?Math.max(p.distanceTo(r.sunDir.value),x.distanceTo(r.lightMix.value),Math.abs(r.cloud.value-R),Math.abs(r.night.value-B),Math.abs(r.sunset.value-V),Math.abs(r.haze.value-z),Math.abs((r.charge?.value??0)-o)*.8,Math.abs(r.rainfall.value-ee),Math.abs(r.snowfall.value-te),Math.abs((r.bow?.value??0)-s),Math.abs(r.rainFront.value-ne),Math.abs(r.airSpeed.value-re)*.25,ie*.15):1/0,W=n.projectionMatrix.elements,G=d.elements,K=Math.max(Math.abs(W[8]-G[8]),Math.abs(W[9]-G[9]),Math.abs(W[1]-G[1]),Math.abs(W[4]-G[4]));if(g&&ae===0&&U===0&&(!r.stormTiming||C.equals(r.stormTiming.value)&&w.equals(r.stormAxis.value))&&(!r.vortexDisc||T.equals(r.vortexDisc.value)&&E.equals(r.vortexTurn.value))&&h.equals(r.flow.value)&&f.equals(r.horizonColor.value)&&n.matrixWorld.equals(i)&&K<1e-12&&Math.abs(W[0]-G[0])<1e-12&&Math.abs(W[5]-G[5])<1e-12)return M.stationary++,`hold`;y.setFromMatrixColumn(n.matrixWorld,2),n.scaled&&y.normalize();let q=g&&F===0&&ae>0&&ae<.19&&U<.058&&h.distanceToSquared(r.flow.value)<9&&m.distanceToSquared(r.origin.value)<36&&y.dot(v)>.925&&K<.25&&Math.abs(W[5]/G[5]-1)<.13&&Math.abs(W[0]/G[0]-1)<.13;if(q){k.setFromMatrix4(t),e.multiplyMatrices(t,n.matrixWorld),D.setFromMatrix4(e),n.asymmetric&&D.multiply(n.rayBasis);let a=D.elements;for(let e=0;e<3;e++)a[e]/=W[0],a[3+e]/=W[5];_.set(G[0]*.5,G[5]*.5),b.set(G[8]*.5,G[9]*.5,G[4]*.5,G[1]*.5),j.scaledView.value=+!!u,u&&j.previousBasis.value.setFromMatrix4(i),O.copy(r.origin.value).sub(m).add(r.flow.value).sub(h).applyMatrix3(k),j.retention.value=Math.max(.56,.928-U*3.1-ae*.43),r.offset.value.fromArray(A[P%4]),P++,r.jitter.value=P*.61803398875%1,M.reused++}else P=0,j.retention.value=0,r.offset.value.set(0,0),r.jitter.value=0,M.first++;let oe=q?Math.ceil(a*.5):a,se=q?Math.ceil(c*.5):c;return r.pixelSize.value.set(1/oe,1/se),j.scale.value.set(oe/a,se/c),M.traced[0]=oe,M.traced[1]=se,q?`motion`:`first`}function ae(e,n,r){m.copy(n.origin.value),p.copy(n.sunDir.value),h.copy(n.flow.value),x.copy(n.lightMix.value),n.groundWind&&S.copy(n.groundWind.value),t.copy(e.matrixWorldInverse),v.copy(y),u=e.scaled,i.copy(e.matrixWorld),d.copy(e.projectionMatrix),f.copy(n.horizonColor.value),o=n.charge?.value??0,s=n.bow?.value??0,n.vortexDisc&&(T.copy(n.vortexDisc.value),E.copy(n.vortexTurn.value)),n.stormTiming&&(C.copy(n.stormTiming.value),w.copy(n.stormAxis.value)),N=n.clock.value,F=n.mode.value,I=n.cloudNoise.value,L=n.weatherFieldMap.value,R=n.cloud.value,z=n.haze.value,B=n.night.value,V=n.sunset.value,ee=n.rainfall.value,te=n.snowfall.value,ne=n.rainFront.value,re=n.airSpeed.value,H=r}return{resolve:j,stats:M,prepare:ie,save:ae,invalidate:()=>{H=void 0}}}function It(){let e={matrixWorld:new n,matrixWorldInverse:new n,projectionMatrix:new n,rayBasis:new c,asymmetric:!1,scaled:!1},t=new c,r=new n,i=new a,o=new c,s=new c,l=new a,u={value:new c},d={value:new c},f={value:new c},p={value:0};function m(n,a){e.projectionMatrix.copy(n.projectionMatrix);let c=e.projectionMatrix.elements,m=c[0],h=c[5],g=c[4],_=c[1],v=c[8],y=c[9];if(!Number.isFinite(m+h+v+y+g+_)||m<=0||h<=0||m*h<=g*_)throw RangeError(`Expected a finite perspective projection`);let b=o.setFromMatrix4(n.matrixWorld).determinant();if(!b||!Number.isFinite(b))throw RangeError(`Expected an invertible camera transform`);let x=Math.abs(b-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=x,x?e.matrixWorld.copy(n.matrixWorldInverse).invert():e.matrixWorld.copy(n.matrixWorld);let S=e.rayBasis;e.asymmetric=!!(v||y||g||_),e.asymmetric?S.set(m,g,v,_,h,y,0,0,1).invert().multiply(s.set(m,0,0,0,h,0,0,0,1)):S.identity(),x?(i.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(n.matrixWorldInverse)),l.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(e.matrixWorld).transpose())):(i.copy(a.skyAxis.value).transformDirection(n.matrixWorldInverse),l.copy(i));let{x:C,y:w,z:T}=i,{x:E,y:D,z:O}=l,k=O+E*S.elements[6]+D*S.elements[7]>0&&a.mode.value===0&&a.heightASL.value<217;k?(t.set(1-2*C*E,-2*C*D,-2*C*O,2*w*E,2*w*D-1,2*w*O,-2*T*E,-2*T*D,1-2*T*O),r.setFromMatrix3(t),x?r.invert():r.transpose(),e.matrixWorld.multiply(r),c[1]*=-1,c[4]*=-1,c[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let A=u.value.set(m*.5,c[4]*.5,(c[8]-1)*.5,c[1]*.5,h*.5,(c[9]-1)*.5,0,0,-1);if(p.value=x||e.asymmetric?1:0,p.value&&f.value.copy(A).invert().premultiply(o.setFromMatrix4(e.matrixWorld)),A.multiply(t),d.value.copy(A),a.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(d.value.multiply(S),k){let e=S.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}a.cameraBasis.value.multiply(r.setFromMatrix3(S))}return a.aspect.value=h/m,a.tanFov.value=1/h,e}return{projection:u,screen:d,skyToWorld:f,correctView:p,aim:m}}var Lt=`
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
 }`,Rt=`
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
 }`,zt={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function Bt(e,t,n=wt){let r=new h({depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:n,fragmentShader:t}),a=new i(new v(2,2),r);return a.frustumCulled=!1,a}var Vt=e=>new p(1,1,e);function Ht(e){let t=new l,n=new l,r=new l,i=new l,a,o,s,c;function u(l){if(a=o=s=!1,c=e.getScissorTest?.()??!1,!e.isWebGLRenderer){c&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(i),a=!i.equals(l?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=l?.scissor??i.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();o=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(l&&c!==l.scissorTest){let t=e.getContext();s=t.isEnabled(t.SCISSOR_TEST)===c}}function d(){a&&e.setViewport(t),o&&e.setScissor(n),(s||!e.isWebGLRenderer&&c)&&e.setScissorTest(c)}return{save:u,restore:d}}function Ut(t,i,o,s,c,l=null,u=null){let d=l?.makePass??Bt,f=()=>(l?.target??Vt)({type:m,depthBuffer:!1,stencilBuffer:!1}),p=Ge(c);l||te(o,p.volume.value);let h={clearDay:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:s.sunDir,moonDir:{value:new a(.45,.65,-.5).normalize()},lightMix:{value:new r(1,0)},...s,weatherFieldMap:{value:p.coverage},cloudNoise:p.volume,daylightAir:p.daylight,origin:{value:new a},skyAxis:{value:new a},heightASL:{value:0},updraft:{value:new a},cameraBasis:{value:new n},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new r},offset:{value:new r}},g=Nt(h,{makePass:d,target:l?.target??Vt});Object.assign(h,g.uniforms);let _=u&&dt(u,{makePass:d,target:l?.target??Vt,uniforms:h,vertex:`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`});_&&Object.assign(h,_.uniforms);let v=f(),y=new C,b=new e(-1,1,1,-1,0,1),x=kt(y,d,h,e=>!e&&!_?Ot:Dt({atmosphere:!!_,layered:e}),_?`traceAir`:`trace`),S=Ft(),w=new C,T=d({...S.resolve,pixelSize:h.pixelSize,offset:h.offset},Pt,wt,`resolve`);w.add(T);let E=f(),D=f();S.resolve.presentFrame.value=v.texture;let O=It(),k={skyTexture:{value:v.texture},toSky:O.projection,waterHorizon:h.horizonColor},A=d({...k,toSky:O.screen,skyToWorld:O.skyToWorld,correctView:O.correctView,aspect:h.aspect,tanFov:h.tanFov,horizonColor:h.horizonColor,night:h.night,haze:h.haze,mode:h.mode,skyAxis:h.skyAxis},Rt,Lt,`display`);A.name=`AllWeatherJS · Sky`,A.renderOrder=1e3,A.material.depthTest=!0,A.raycast=()=>{},t.add(A);let j=Ht(o),M=()=>{S.invalidate(),g.invalidate(),_?.invalidate()},N=l?null:o.domElement;return N?.addEventListener(`webglcontextrestored`,M),{uniforms:h,sky:A,shadow:g,reflection:k,air:_,invalidateHistory(e=!1){M(),e&&(g.release(),_?.release(),E.dispose(),D.dispose())},setCamera(e){i!==e&&(i=e,M())},render(e=`medium`){let t=zt[e]??zt.medium,n=l?.maxTextureSize??o.capabilities.maxTextureSize;i.updateWorldMatrix(!0,!1),h.origin.value.setFromMatrixPosition(i.matrixWorld),h.skyAxis.value.set(0,1,0),h.heightASL.value=h.origin.value.y,_&&(_.uniforms.airGain.value=De(u,h.solarDir.value.y));let r=O.aim(i,h),a=h.aspect.value,s=Math.abs(i.aspect-a)<1e-10?i.aspect:a,c=Math.max(1,Math.floor(Math.min(t.height*Math.min(1,Math.sqrt(2.4/s)),n/s))),d=Math.min(n,Math.max(1,Math.round(c*s))),f=h.airTravel.value;h.updraft.value.set(76*Math.sin(f*.013),48*Math.sin(f*.017),-59*Math.sin(f*.021));let p=c*65536+d,m=S.prepare(r,h,d,c,p);if(m===`hold`)return;v.setSize(d,c),E.setSize(d,c),D.setSize(d,c),v.viewport.set(0,0,...S.stats.traced),h.steps.value=m===`first`?Math.round(t.steps*1.5):t.steps,h.sampleBudget.value=t.steps,h.lightSteps.value=t.lights,S.resolve.previousFrame.value=m===`first`?null:E.texture;let C=o.getRenderTarget(),T=o.getActiveCubeFace(),A=o.getActiveMipmapLevel(),N=o.xr.enabled,P=o.getMRT?.();j.save(C),o.xr.enabled=!1;try{P&&o.setMRT(null),g.draw(o,e),_?.draw(o,i),x.select(h.strata.value.w>0),o.setRenderTarget(v),o.render(y,b),o.setRenderTarget(D),o.render(w,b),[E,D]=[D,E],k.skyTexture.value=E.texture,S.save(r,h,p)}catch(e){throw M(),e}finally{o.xr.enabled=N,P&&o.setMRT(P),o.setRenderTarget(C,T,A),j.restore()}},stats:()=>({cloudTarget:[v.width,v.height],primarySteps:h.steps.value,lightSamples:h.lightSteps.value,layers:h.strata.value.w?3:2,integration:h.strata.value.w?`world-space cloud bank, altocumulus and cirrus`:`world-space volumetric cumulus and high cirrus`,noiseResolution:p.volume.value?.image.width,shadow:g.stats(),history:S.stats}),dispose(){N?.removeEventListener(`webglcontextrestored`,M),A.removeFromParent(),i=null,x.dispose();for(let e of[T,A])e.geometry.dispose(),e.material.dispose();v.dispose(),E.dispose(),D.dispose(),g.dispose(),_?.dispose(),p.dispose()}}}var Wt=()=>({value:new a}),Gt=()=>({value:new g}),$=()=>({value:0}),Kt=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function qt(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function Jt(){return{cloud:$(),clock:$(),sunset:$(),night:$(),haze:$(),charge:$(),bow:$(),airTravel:$(),groundWind:{value:new r},discharge:{value:new l(0,0,0,0)},strata:{value:new l(0,0,0,0)},aloft:{value:new l(1,0,0,0)},midCover:$(),drySlot:{value:new l(0,0,0,0)},showerCell:{value:new l(0,0,0,0)},vortexDisc:{value:new l(0,0,0,0)},vortexTurn:{value:new l(0,0,0,0)},stormAxis:{value:new l(0,0,0,0)},stormTiming:{value:new l(0,0,0,0)},horizonColor:Gt(),airSun:Gt(),solarDir:Wt(),sunDir:Wt(),flow:Wt(),flashPoint:Wt()}}function Yt(e,t,n,r){t?e.set(t.x-n,t.z-r,t.across,t.along):e.set(0,0,0,0)}function Xt(e,t,n){if(n){e.strata.value.set(n.development,n.streets,n.shelf,320/n.spacing);let r=Math.min(1,t.clouds/.15);e.aloft.value.set(n.axisX,n.axisZ,n.cirrus*r,n.ripples*r),e.midCover.value=n.stratus*r;let i=t.flow.x-n.originX,a=t.flow.z-n.originZ;Yt(e.drySlot.value,n.opening,i,a),Yt(e.showerCell.value,n.shower,i,a)}else e.strata.value.w&&(e.strata.value.set(0,0,0,0),e.aloft.value.set(1,0,0,0),e.midCover.value=0,e.drySlot.value.set(0,0,0,0),e.showerCell.value.set(0,0,0,0));e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),e.airSun.value.copy(t.tint),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.clearDay.value=Math.max(0,1-t.clouds*1.9),e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),A(t.passage,e.stormAxis.value,e.stormTiming.value);let r=t.vortex;e.vortexDisc.value.set(r?.x??0,r?.z??0,r?.radius??0,r?.weight??0),e.vortexTurn.value.set(r?.time??0,r?.rate??0,0,0),e.charge.value=t.charge,e.bow.value=(t.rainbow??0)*(t.sunlight??0);let i=t.strike,a=i?.source??t.flash;e.flashPoint.value.set(i?.cloudX??a.x,a.y,i?.cloudZ??a.z),e.discharge.value.set(i?.returnStroke??0,i?.impact??0,i?.afterglow??0,i?.age??0)}async function Zt({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i,atmosphere:a=!1}={}){if(!e?.isScene||!Kt(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);qt(r);let o=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await w(async()=>{let{createSkyBackend:e}=await import(`./gpu-BllYVAqv.js`);return{createSkyBackend:e}},__vite__mapDeps([4,2,1,3,5]),import.meta.url);o=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i??=await Ne(),Oe(i);let s=a?a===!0?await je():a:null;s&&ke(s);let c=Ut(e,n,t,Jt(),i,o,s),l,u=null;return{sky:c.sky,shadowUniforms:c.shadow.uniforms,reflection:c.reflection,airUniforms:c.air?.host??null,invalidateHistory(e){c?.invalidateHistory(e?.releaseTargets===!0)},stats(){return c?c.stats():l},setCamera(e){if(!c)throw Error(`Sky already disposed`);if(!Kt(e))throw TypeError(`Expected a PerspectiveCamera`);c.setCamera(e)},update(e,t=r){if(!c)throw Error(`Sky already disposed`);qt(t);let n=e.passage?null:e.cloudscape??null;n!==u&&(c.invalidateHistory(),u=n),Xt(c.uniforms,e,n),c.render(t)},dispose(){if(!c)return;l=c.stats();let e=c;c=null,e.dispose()}}}export{ae as a,Ne as i,He as n,se as o,Oe as r,ne as s,Zt as t};