const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gpu-Dgc6ONQ9.js","./three.core-BkCwB-2w.js","./three.webgpu-JlT9n-Db.js","./three.tsl-DNG-aDn0.js","./assemble-CWdU0xQg.js","./preparation-C1DPk082.js","./volume-m-r5A2WY.js"])))=>i.map(i=>d[i]);
import{Co as e,Dr as t,Fs as n,Gi as r,Is as i,Jr as a,Kr as o,Mt as s,Nn as c,No as l,Ps as u,Pt as d,So as f,Us as p,Yr as m,Zi as h,Zr as g,ba as _,do as v,eo as y,et as b,jr as x,mn as S,oo as C,pi as w}from"./three.core-BkCwB-2w.js";import{C as T,S as E,_ as D,a as O,b as k,d as A,f as j,h as M,i as N,m as P,n as F,o as I,r as L,t as R,v as z,w as B,x as ee,y as V}from"./curtain-BgiKbys_.js";import{a as H,i as te,n as U,r as ne,t as W}from"./volume-m-r5A2WY.js";import{i as re,n as G,r as K,t as q}from"./preparation-C1DPk082.js";import{a as J,i as ie,o as ae,r as Y}from"./solar-BioBB3F6.js";import{c as oe,d as se,n as ce,r as X,s as Z,t as le,u as ue}from"./atmosphere-BKxsRR4s.js";import{a as de,n as fe,t as pe}from"./atmosphere-Dr5XpXNv.js";import{t as me}from"./preload-helper-HclGiUj8.js";function*he(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;f===1&&(a&7)==1&&(yield),o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){n===0&&!(t&7)&&(yield);let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function*ge(e=96){let t=yield*he(21,621),n=yield*he(11,1701),r=yield*he(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){l===0&&!(c&1)&&(yield);let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function*_e(e,t=!0){let{turbidity:n,groundAlbedo:r}=oe(e);return{daylight:yield*J(e),coverage:t?yield*z():null,turbidity:n,groundAlbedo:r}}function*ve(){let e=yield*ge();return yield*U({data:e,width:96,height:96,depth:96})}function ye({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*Y.view*Y.sun*Y.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}function be({beam:e,bounce:t}){let n=([e,t])=>4*e*t;if(!(e instanceof Float32Array)||e.length!==n(ce.beam)||!(t instanceof Float32Array)||t.length!==n(ce.bounce))throw TypeError(`Expected atmosphere:true or the tables from prepareAtmosphere()`)}function xe(e){let t;return({worker:n=!0,...r}={})=>{let{turbidity:i,groundAlbedo:a}=oe(r),o=n&&typeof Worker<`u`;if(t&&t.turbidity===i&&t.groundAlbedo===a&&t.useWorker===o)return t.task;let s=e({turbidity:i,groundAlbedo:a},o);return t={turbidity:i,groundAlbedo:a,useWorker:o,task:s},s.catch(()=>{t?.task===s&&(t=null)}),s}}var Se=xe((e,t)=>{let n=()=>X(e);return t?q(()=>new Worker(new URL(``+new URL(`atmosphere-worker-B_lyy159.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),n,e):K(n())}),Ce,we=!1,Te=xe(async(e,t)=>{let n=!we,r=()=>_e(e,n),{coverage:i,...a}=t?await q(()=>new Worker(new URL(``+new URL(`bake-worker-BKB3B5yg.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`air`}),r,{...e,withCoverage:n}):await K(r());return i&&(D(i),we=!0),a}),Ee=xe(async(e,t)=>{let n=Te({...e,worker:t});Ce??=(t?q(()=>new Worker(new URL(``+new URL(`bake-worker-BKB3B5yg.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`grain`}),ve):K(ve())).catch(e=>{throw Ce=null,e});let[r,i]=await Promise.all([n,Ce]);return H(i),{...r,noise:i[0].data}});async function De(e,t){ye(e);let n=oe(e);return e.turbidity===void 0||e.groundAlbedo===void 0||n.turbidity!==t.turbidity||n.groundAlbedo!==t.groundAlbedo?e={...await Te(t),noise:e.noise}:we||=(await K(z()),!0),await W(e.noise,96),e}var Q=127;function*Oe(e,t){let n=128/e,r=new Float32Array(2097152);function i(){return t=Math.imul(t,1103515245)+12345>>>0,t/4294967296}for(let t=0;t<e;t++)for(let a=0;a<e;a++)for(let o=0;o<e;o++){(n>8||!(o&7))&&(yield);let e=(o+.13+.74*i())*n,s=(a+.13+.74*i())*n,c=(t+.13+.74*i())*n,l=(.866+.253*i())*n,u=1/(l*l);for(let t=Math.ceil(c-l);t<=c+l;t++)for(let i=Math.ceil(s-l);i<=s+l;i++){n>16&&i===Math.ceil(s-l)&&(yield);let a=128*((i&Q)+128*(t&Q)),o=1-u*((i-s)**2+(t-c)**2);if(!(o<=0))for(let t=Math.ceil(e-l);t<=e+l;t++){let n=o-u*(t-e)*(t-e),i=a+(t&Q);n>0&&(r[i]=Math.max(r[i],n*n))}}}return r}function ke(e,t,n,r){let i=Math.floor(t),a=Math.floor(n),o=Math.floor(r);t-=i,n-=a,r-=o;let s=i&Q,c=i+1&Q,l=(a&Q)*128,u=(a+1&Q)*128,d=(o&Q)*16384,f=(o+1&Q)*16384;return(1-r)*((1-n)*((1-t)*e[s+l+d]+t*e[c+l+d])+n*((1-t)*e[s+u+d]+t*e[c+u+d]))+r*((1-n)*((1-t)*e[s+l+f]+t*e[c+l+f])+n*((1-t)*e[s+u+f]+t*e[c+u+f]))}var Ae,je=()=>Ae??=G(Me());function*Me(){if(Ae)return Ae;let e=yield*Oe(5,404),t=yield*Oe(12,982),n=yield*Oe(31,3137),r=new Uint8Array(4*128**3),i=new Float32Array(128);for(let e=0;e<128;e++)i[e]=Math.sin(e*2*Math.PI/128);let a=0;for(let o=0;o<128;o++)for(let s=0;s<128;s++)for(let c=0;c<128;c++,a++){c===0&&!(s&1)&&(yield);let l=c+6.9*i[2*s-2*o&Q]+2.48*i[5*o+7*s&Q],u=s+8.1*i[2*o+3*c&Q]+3.14*i[4*c-7*o&Q],d=o+7.7*i[3*c-s&Q]+2.73*i[6*s-3*c&Q],f=ke(e,l,u,d),p=ke(t,l,u,d),m=ke(n,l,u,d),h=ke(e,c+.23*(l-c),s+.23*(u-s),o+.23*(d-o));r[4*a]=Math.round(255*(.7*h+.22*t[a]+.08*n[a])),r[4*a+1]=Math.round(255*(.59*t[a]+.41*n[a])),r[4*a+2]=Math.round(255*(1-.69*f-.31*p)),r[4*a+3]=Math.round(255*(1-.45*p-.55*m))}return r}function*Ne(){let e=yield*Me();return yield*U({data:e,width:128,height:128,depth:128})}var Pe;function Fe(e){return Ae||(Pe||=(e&&typeof Worker<`u`?q(()=>new Worker(new URL(``+new URL(`form-worker-DYmtIk_V.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Ne):K(Ne())).then(e=>(H(e),Ae=e[0].data)),Pe)}var Ie=.052,Le=e=>Math.min(255,Math.round(255/16*Math.log2(1+64*e))),Re=e=>Math.min(1,Math.max(0,e)),ze=e=>e*e*(3-2*e);function Be(e,t,n,r,i){return 27*e[t]+9*(e[t+n]+e[t+r]+e[t+i])+3*(e[t+n+r]+e[t+n+i]+e[t+r+i])+e[t+n+r+i]}function*Ve({volume:e,grain:t,scale:n,density:r},i,a,o){let{data:s,material:c,width:l,height:u,depth:d}=e,f=je(),p=new Float32Array(i*a*o),m=t.x*128/l,h=t.y*128/u,g=t.z*128/d,_=c&&new Uint16Array(c.length);if(c)for(let e=0;e<c.length;e++){e&2047||(yield);let t=c[e];_[e]=(t&240)<<6|t&15}let v=new Float64Array(l);for(let e=0;e<l;e++){let n=Math.max(0,(e+.5)/l-.43);v[e]=(e+.5-l/2-l*t.w*n*n/(.098+n))*m}let y=0;for(let e=0;e<d;e++)for(let t=0;t<u;t++){t&1||(yield);let r=(e+.5-d/2)*g,c=(t+.5-u/2)*h,m=_?((e>>1)*a+(t>>1))*i:(Math.floor((e+.5)*o/d)*a+Math.floor((t+.5)*a/u))*i,b=t===0||t===u-1?0:t&1?i:-i,x=e===0||e===d-1?0:e&1?i*a:-i*a;for(let e=0;e<l;e++,y++){if(!s[y])continue;let t=m+(_?e>>1:Math.floor((e+.5)*i/l)),a=1,o=1;if(_){let n=Be(_,t,e===0||e===l-1?0:e&1?1:-1,b,x);a=(n&1023)/960,o=(n>>10)/960}let u=s[y]/255,d=ze(Re((Math.sqrt(Math.sqrt(u))-.53)/.45)),h=v[e],g=4*((Math.floor(.83*h+.47*r-.35*c)&127)+128*((Math.floor(.72*c+.64*h+.21*r)&127)+128*(Math.floor(.87*r-.45*h+.33*c)&127))),S=f[g]+d*(f[g+1]-f[g]),C=f[g+2]+(.29+.57*d)*(f[g+3]-f[g+2]),w=(C+o*(S-C))/255,T=n.w*Math.min(.68,Math.max(.091,(1-w)*(.64-.21*o)+.026));u>T&&(p[t]+=a*((u-T)/(1-T)*a)**(.3+.3*a))}}let b=Ie*r*i*a*o/s.length;for(let e=0;e<p.length;e++)e&2047||(yield),p[e]*=b;return p}function He(e,t,n,r,i,a=0,o=e.length/r){let s=1/(2*i+1);for(let c=a;c<o;c++){let a=c%n,o=(c-a)*r+a,l=i;for(let t=0;t<=i;t++)l+=e[o+t*n];let u=o;for(let a=0;a<r;a++,u+=n)t[u]=l*s,l+=(a+i+1<r?e[u+(i+1)*n]:1)-(a>=i?e[u-i*n]:1)}}function*Ue(e,t,n,r,i){let a=e.length/r,o=Math.max(1,Math.floor(2048/r));for(let s=0;s<a;s+=o)He(e,t,n,r,i,s,Math.min(a,s+o)),yield}function*We(e,t,n,r,i){let a=new Float32Array(e.length),o=new Float32Array(a.length);for(let t=0;t<a.length;t++)t&2047||(yield),a[t]=Re(.47+(e[t]-110)/24);for(let e of[5,6])yield*Ue(a,o,1,t,Math.min(t-1,e)),yield*Ue(o,a,t,n,Math.min(n-1,e));yield*Ue(a,o,t*n,r,Math.min(r-1,5)),yield*Ue(o,a,t*n,r,Math.min(r-1,6));for(let e=0;e<a.length;e++){e&2047||(yield);let r=Math.floor(e/t)%n,o=r?a[e-t]:1,s=r<n-1?a[e+t]:1;i[4*e+3]=Math.round(255*Re(.5+3.3*(s-o)))}}function*Ge(e,t,n,r,i){let a=yield*Ve(e,t,n,r),o=a.length,s=new Float32Array(o),c=new Float32Array(o),l=new Float32Array(o),u=new Uint8Array(4*o),d=[t,n,r],f=[1,t,t*n],p=[1/(t*e.scale.x),1/(n*e.scale.y),1/(r*e.scale.z)],m=e=>p.map((t,n)=>Math.min(d[n]-1,Math.max(0,Math.round(e/t)))),h=m(89),g=m(390),_=[0,0,0],v=new Float32Array((2*Math.max(t,n,r)+2)**2),y=.25;for(let e=0;e<r;e++)for(let r=0;r<t;r++){r&31||(yield);let i=0;for(let o=n-1;o>=0;o--){let s=r+t*(o+n*e),c=a[s]*p[1];u[4*s+3]=Le(i+.5*c),i+=c}}let b,x,S,C,w,T,E,D;function O(t){let n=e.turn.x,r=e.turn.y;_[0]=(t.x*n+t.z*r)/p[0],_[1]=t.y/p[1],_[2]=(t.z*n-t.x*r)/p[2],b=+(Math.abs(_[1])>Math.abs(_[0])),Math.abs(_[2])>Math.abs(_[b])&&(b=2),x=(b+1)%3,S=(b+2)%3,C=1/Math.max(1e-12,Math.abs(_[b])),w=_[x]*C,T=_[S]*C,D=_[b]>0,E=d[b]+d[x]+1,v.fill(y)}function k(e,t,n,r){let i=d[b],o=d[x],c=f[x],l=f[S],p=(D?i-1-e:e)*f[b],m=(w<0?i:0)+e*w,h=(T<0?i:0)+e*T,g=Math.floor(m),_=Math.floor(h),O=m-g,k=h-_,A=(1-O)*(1-k),j=O*(1-k),M=(1-O)*k,N=O*k;for(let e=n;e<r;e++){let n=p+e*l,r=g+(_+e)*E;if(t)for(let e=0;e<o;e++,n+=c,r++){if(!a[n])continue;let e=C*a[n];v[r]+=e*A,v[r+1]+=e*j,v[r+E]+=e*M,v[r+E+1]+=e*N}else for(let e=0;e<o;e++,n+=c,r++){let e=A/v[r]+j/v[r+1]+M/v[r+E]+N/v[r+E+1],t=(e<1/y-1e-7?1/e-y:0)+.5*C*a[n];u[4*n]=t?Le(t):0,s[n]=t?Math.exp(-t):1}}}function A(e,i){if(e===0&&O(i),e<4){let t=Math.floor((e+1)*d[b]/4);for(let n=Math.floor(e*d[b]/4);n<t;n++)k(n,!1,0,d[S]),k(n,!0,0,d[S]);return}let a=e<6?h:g;e%2==0?(He(s,c,1,t,a[0]),He(c,l,t,n,a[1])):(He(l,c,t*n,r,a[2]),j(e===5?1:2,0,o))}function j(e,t,n){for(let r=t;r<n;r++)u[4*r+e]=Math.round(255*c[r])}if(i){O(i);let e=Math.max(1,Math.floor(1024/d[x]));for(let t=0;t<d[b];t++)for(let n=0;n<2;n++)for(let r=0;r<d[S];r+=e)k(t,n===1,r,Math.min(r+e,d[S])),yield;for(let e of[h,g]){yield*Ue(s,c,1,t,e[0]),yield*Ue(c,l,t,n,e[1]),yield*Ue(l,c,t*n,r,e[2]);for(let t=0;t<o;t+=4096)j(e===h?1:2,t,Math.min(o,t+4096)),yield}}return{step:A,output:u,w:t,h:n,d:r}}var Ke=e=>G(qe(e));function*qe(e,r){let i=0,a=0,o=0,c=[];for(let t of e){let{volume:e}=t,n=e.width>>1,s=e.height>>1,l=e.depth>>1;i=Math.max(i,n),a=Math.max(a,s),o+=l,c.push(yield*Ge(t,n,s,l,r))}let l=new Uint8Array(4*i*a*o),u=new s(l,i,a,o);u.name=`Cloud · solar depth, local and broad visibility, sky depth`,u.minFilter=u.magFilter=t;let d=new n,f=new n,p=0,m=0,h=!1;function g({output:e,w:t,h:n},r,o,s){let c=o*t*4;for(let u=o;u<s;u++){let o=r+4*i*(u%n+a*Math.floor(u/n));for(let n=0;n<t*4;n++)l[o++]=e[c++]}}function _(){let e=0;for(let t=0;t<c.length;t++){let{output:n,w:r,h:o,d:s}=c[t];r===i&&o===a?l.set(n,e):g(c[t],e,0,o*s),e+=4*i*a*s}d.copy(f),u.needsUpdate=!0,m++}if(r){let e=0;for(let t of c){let n=t.h*t.d;for(let r=0;r<n;r+=32)g(t,e,r,Math.min(n,r+32)),yield;e+=4*i*a*t.d}d.copy(r),u.needsUpdate=!0,m=1}function v(e,t=!1){if(!p&&m&&(t?e.equals(d):e.distanceToSquared(d)<1e-8))return h=!1,!1;let n=t||!m||e.distanceToSquared(d)>.068;n&&(p=0),p||f.copy(e);do{for(let e=0;e<c.length;e++)c[e].step(p,f);if(++p===8)return _(),p=0,h=e.distanceToSquared(d)>=1e-8,!0}while(n);return!1}return{advance:v,texture:u,bricks:c,get pending(){return p?8-p:h?8:0},get writes(){return m}}}var Je={congestus:new URL(``+new URL(`congestus-Bll2adjQ.bin`,import.meta.url).href,``+import.meta.url),supercell:new URL(``+new URL(`supercell-M7KwDGu9.bin`,import.meta.url).href,``+import.meta.url),lenticular:new URL(``+new URL(`lenticular-CYos-Ox_.bin`,import.meta.url).href,``+import.meta.url),"kelvin-helmholtz":new URL(``+new URL(`kelvin-helmholtz-Ce3Lngrb.bin`,import.meta.url).href,``+import.meta.url),mammatus:new URL(``+new URL(`mammatus-Ddn_cAsP.bin`,import.meta.url).href,``+import.meta.url)},Ye=Object.freeze(Object.keys(Je));async function Xe(e){let t=await fetch(e);if(!t.ok)throw Error(`Cloud form request failed (`+t.status+`): `+e);return new Uint8Array(await t.arrayBuffer())}async function Ze(e,{load:t=Xe,worker:n=!0}={}){let r=Ye.indexOf(e);if(r<0)throw RangeError(`Unknown cloud form: `+e);let i=new Uint8Array(await t(new URL(Je[e])));if(i[0]===31&&i[1]===139){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream(`gzip`));i=new Uint8Array(await new Response(e).arrayBuffer())}let[a,o,s,c,l,u,d,f]=i,p=u*d*f,m=c===2&&!(u%2||d%2||f%2);if(a!==65||o!==87||s!==70||!m&&c!==1||l!==r||Math.min(u,d,f)<2||i.length!==8+p+(m?p/4:0))throw TypeError(`Invalid `+e+` density volume`);await Fe(n);let h={kind:e,width:u,height:d,depth:f,data:i.subarray(8,8+p)};return m&&(h.distance=i.subarray(8+p,8+p+p/8),h.material=i.subarray(8+p+p/8)),Object.freeze(h)}var Qe=Symbol(`formSunLoss`),$e=4,et={congestus:1,supercell:.93,lenticular:.43,"kelvin-helmholtz":.81,mammatus:.48},tt=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),nt=e=>tt(e?.x)&&tt(e.y)&&tt(e.z);function rt(e){if(!Array.isArray(e))throw TypeError(`Expected an array of cloud forms`);if(e.length>$e)throw RangeError(`At most four cloud forms per sky`);return Array.from(e,e=>{let{volume:t,position:n,size:r,bearing:a=0,density:o=1,drift:s=1,edge:c=0}=e??{},{kind:l,data:d,width:f,height:p,depth:m}=t??{};if(!Ye.includes(l)||!(d instanceof Uint8Array)||![f,p,m].every(e=>Number.isInteger(e)&&e>=2&&e<=255)||d.length!==f*p*m||(t.distance!=null||t.material!=null)&&(f%2||p%2||m%2||!(t.distance instanceof Uint8Array)||!(t.material instanceof Uint8Array)||t.distance.length!==d.length/8||t.material.length!==d.length/8))throw TypeError(`Expected a volume from prepareCloudForm()`);if(!nt(n)||!nt(r)||![r.x,r.y,r.z].every(e=>e>0&&tt(1/e))||!tt(a)||!tt(o)||o<0||o>4||!tt(s)||s<0||s>1||!tt(c)||c<0||c>.25)throw RangeError(`Expected finite cloud position, positive size, bearing, density 0–4, drift 0–1 and edge 0–0.25`);let h=a%360*Math.PI/180,g=Math.cbrt(r.x/f*(r.y/p)*(r.z/m)),_=Math.min(512,Math.max(32,g*(l===`congestus`?8.21:10.4))),v=new i(r.x/_,r.y/_,r.z/_,l===`supercell`?.89:0);return l===`lenticular`&&(v.x*=.296,v.z*=.751),{volume:t,grain:v,sunLoss:e[Qe]??0,cells:new i(f,p,m,_),x:n.x,y:n.y,z:n.z,density:o,drift:s,edge:c,turn:new u(Math.cos(h),Math.sin(h)),scale:new i(1/r.x,1/r.y,1/r.z,et[l])}}).filter(e=>e.density>0)}function it({kind:e,data:n,width:r,height:i,depth:a}){let o=new s(n,r,i,a);return o.name=`Cloud · `+e,o.format=C,o.minFilter=o.magFilter=t,o.needsUpdate=!0,o}function at(){let e=new s(je(),128,128,128);return e.name=`Cloud · billows and filaments`,e.wrapS=e.wrapT=e.wrapR=v,e.magFilter=t,e.minFilter=x,e.generateMipmaps=!0,e.needsUpdate=!0,e}var ot=e=>G(st(e));function*st({distance:e,material:t,width:n,height:r,depth:i}){if(!e)return{data:new Uint8Array([0,255,255,128]),width:1,height:1,depth:1};let a=new Uint8Array(4*e.length),o=n/2;for(let n=0;n<e.length;n++)n&4095||(yield),a[n*4]=e[n],a[n*4+1]=(t[n]>>4)*17,a[n*4+2]=(t[n]&15)*17;return yield*We(e,o,r/2,i/2,a),{data:a,width:o,height:r/2,depth:i/2}}function ct(e,n){let r=it(e),{data:i,width:a,height:o,depth:c}=n??ot(e),l=new s(i,a,o,c);return l.name=`Cloud · distance and material`,l.minFilter=l.magFilter=t,l.needsUpdate=!0,{profile:r,bounds:l,dispose(){r.dispose(),l.dispose()}}}function lt(e,t,r){let a=e.formNoise={value:null},o=e.formLightGrid={value:null},s=e.formAtlas={value:new i},c=e.formSunLoss={value:new i(0,0,0,0)},l=e.formFade={value:new i(1,1,1,1)},d=e.formEdge={value:new i(0,0,0,0)},f=e.formRelief={value:0},p=[],m=t,h=new Map,g=null,_=0,v=null,y=new Set;function b(e,t=null){_++,v?.lights?.texture.dispose(),v=t,m=e}async function x(e,t,r){let i=rt(e);if(!nt(t))throw TypeError(`Expected a finite light direction`);let a=new n().copy(t);if(Math.abs(a.lengthSq()-1)>.001)throw RangeError(`Expected a unit light direction`);return S(i,a,r)}async function S(e,t,n){let r=++_,i=()=>r===_,a=new Map;if(e.length){await Fe(!0);for(let{volume:t}of e){if(!i())return!1;a.has(t)||a.set(t,await K(st(t),n,i))}}let o=e.length?await K(qe(e,t),n,i):null;return i()?(b(e,{lights:o,support:a}),!0):(o?.texture.dispose(),!1)}for(let t=0;t<$e;t++)e[`formData`+t]={value:null},e[`formBounds`+t]={value:null},e[`formCells`+t]={value:new i},e[`formGrain`+t]={value:new i},e[`formMap`+t]={value:new i},e[`formCentre`+t]={value:new i},e[`formTurn`+t]={value:new u},e[`formScale`+t]={value:new i};let C=0,w=0;return{get count(){return p.length},get attenuated(){return c.value.lengthSq()>0},get pending(){return g?.pending??0},get writes(){return g?.writes??0},finish(){return g?.advance(e.sunDir.value,!0)},prepare:x,initialize:()=>S(t),replace(e){b(rt(e))},fade(e,t=0){if(!Array.isArray(e)||e.length>$e||e.some(e=>!tt(e)||e<0||e>1))throw RangeError(`Expected up to four weights from 0 to 1`);if(!tt(t)||t<0||t>3)throw RangeError(`Expected a detail from 0 to 3`);f.value=t;for(let t=0;t<$e;t++)l.value.setComponent(t,e[t]??1)},hold(e){y=new Set(e)},sync(t){if(m){let n=!!v||p.length!==m.length||m.some((e,t)=>{let n=p[t];return e.volume!==n.volume||e.density!==n.density||!e.turn.equals(n.turn)||!e.scale.equals(n.scale)});p=m,m=null,C=t.x,w=t.z,p.length&&!a.value?(a.value=at(),r.isWebGLRenderer?te(r,a.value):ne(r,a.value)):!p.length&&a.value&&(a.value.dispose(),a.value=null);let i=new Map;c.value.set(0,0,0,0);for(let t=0;t<$e;t++){let n=p[t],r=e[`formData`+t],a=e[`formBounds`+t];if(d.value.setComponent(t,n?.edge??0),!n){r.value=a.value=null;continue}c.value.setComponent(t,n.sunLoss*n.density);let{volume:o,turn:s,scale:l,grain:u,cells:f}=n,m=i.get(o)??h.get(o)??ct(o,v?.support.get(o));i.set(o,m),r.value=m.profile,a.value=m.bounds,e[`formCells`+t].value.copy(f),e[`formGrain`+t].value.copy(u),e[`formTurn`+t].value.copy(s),e[`formScale`+t].value.copy(l)}for(let[e,t]of h)i.has(e)||(y.has(e)?i.set(e,t):t.dispose());if(h=i,n&&(g?.texture.dispose(),g=v?v.lights:p.length?Ke(p):null,o.value=g?.texture??null,g)){let{width:t,height:n,depth:r}=o.value.image;s.value.set(1/t,1/n,1/r,0);let i=0;for(let t=0;t<p.length;t++){let{w:n,h:r,d:a}=g.bricks[t];e[`formMap`+t].value.set(n,r,a,i),i+=a}}v=null}for(let n=0;n<p.length;n++){let{x:r,y:i,z:a,drift:o,density:s}=p[n];e[`formCentre`+n].value.set(r+(C-t.x)*o,i,a+(w-t.z)*o,s*l.value.getComponent(n))}return g?.advance(e.sunDir.value)},dispose(){for(let e of h.values())e.dispose();a.value?.dispose(),a.value=null,g?.texture.dispose(),g=null,o.value=null,h.clear(),p=[],b(null)}}}function ut(e){let{view:n,sun:r,back:i}=Y,a=new s(e,n,r,i);return a.name=`Daylight · view, sun and azimuth`,a.minFilter=a.magFilter=t,a.needsUpdate=!0,a}function dt(e,n){let r=new s(e,n,n,n);return r.name=`Cumulus · density and convection`,r.format=y,r.wrapS=r.wrapT=r.wrapR=v,r.magFilter=t,r.minFilter=x,r.generateMipmaps=!0,r.needsUpdate=!0,r}function ft({daylight:e,noise:n}){let r=D(),i=new d(r.data,r.width,r.height);i.minFilter=i.magFilter=t,i.wrapS=i.wrapT=v,i.needsUpdate=!0;let a=dt(n,96),o=ut(e);return{volume:{value:a},daylight:{value:o},coverage:i,dispose(){i.dispose(),a.dispose(),o.dispose()}}}var pt=e=>`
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
`,mt=.85*Z.g,ht=`
uniform vec3 middleBeam;
uniform mat3 midPaths;
uniform float sheetDepth;
// At sunset the distant, sunward part of a sheet may still be lit
// above the shadow. Its excess radiance reaches the near air from a
// low band of sky (0-10 degrees, about .087 of the full sphere).
vec3 sheetGlow(float h,float mu){
  if(sheetDepth<=0.)return vec3(0.);
  vec2 area=vec2(.65*aloft.w,.22*aloft.z);
  vec3 remote=area.x*max(vec3(0.),midPaths[1]-middleBeam)
    +area.y*max(vec3(0.),icePaths[1]-iceBeam);
  float q=inversesqrt(${1+mt**2}-${2*mt}*mu);
  float phase=${1-mt**2}*q*q*q;
  float path=sheetDepth*inversesqrt(h*h+.00026);
  // Probability of two or more events. The direct and forward terms
  // are already present in the sheet-to-eye transfer.
  float scatter=1.-(1.+path)*exp(-path);
  return scatter*(.087*phase*remote+1.5*(area.x+area.y)*skyDiffuse);
}
// RGB is premultiplied light, W is the fraction transmitted. A sample
// can be in front of both sheets, between them or behind both.
mat4 upperSky(vec3 background,vec3 ray,float rise,float mu,float pixelAngle){
  vec4 iceLight=vec4(0.,0.,0.,1.),midLight=iceLight;
  float stretch=1.-1./layerScale;
  // Stretch the ice deck further than the middle layer. Preserve the
  // angular scale of its wind streaks while breaking up parallel lines.
  float middle=sheetHeights.x;
  float iceHeight=sheetHeights.y;
  if((rise<=0.&&heightASL<=middle)||(rise>=0.&&heightASL>=iceHeight))
    return mat4(vec4(background,1.),iceLight,midLight,vec4(1.e7));
  float h=abs(rise);
  float elevation=dot(solarDir,skyAxis);
  float facing=max(.0,mu);
  float daylight=smoothstep(-.144,.057,elevation);
  float dusk=smoothstep(-.145,-.057,elevation)*(1.-smoothstep(.026,.191,elevation));
  float blueHour=1.-smoothstep(-.079,-.016,elevation);
  // A clear gap transmits the sky unchanged, even at civil twilight.
  float reach=pow(facing,4.);
  float low=exp(-h*5.4);
  float bright=pow(facing,38.);
  vec3 col=background;
  float highLight=pow(.5+.5*mu,3.);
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
    float blur=clamp(log2(1.+distance*(1550./iceHeight)*filterWidth*.0011),.01,2.7);
    vec3 brush=fibre*vec3(4.1+2.6*stretch,1.82+2.8*stretch,2.33)+(.04+.29*stretch)*longWave.g;
    vec2 wisp=cloudGrain(brush,blur*(.69-.57*stretch));
    float veil=.33*bend.g+.41*longWave.g+.18*wisp.g+.08*wisp.r;
    veil+=stretch*(.137*(wisp.g-longWave.g)+.12*(wisp.r-longWave.g)+.01);
    veil+=stretch*(.32*(bend.r-.54)+.21*(longWave.r-.55));
    float ice=smoothstep(.57-.23*aloft.z,.81-.12*aloft.z,veil);
    vec3 direct=sheetSun(iceBeam,icePaths,iceHeight,distance,mu,0.);
    vec3 lit=skyDiffuse+direct*(1.15+.72*highLight+bright)+vec3(.014,.02,.05)*night;
    lit=throughAir(background,lit,icePaths[2],iceHeight,distance);
    float opacity=ice*aloft.z*(.33+.36*bend.g)*smoothstep(.016,.17,h);
    iceLight=vec4(lit*opacity,1.-opacity);
  }else iceAt=1.e7;
  if(aloft.w>.0||midCover>.0)midAt=sheetDistance(rise,middle);
  if(midAt>0.&&midAt<1.e7){
    float distance=midAt;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*1.52)*(1050./middle);
    vec3 band=vec3(uv.x*.00036,uv.y*.000185,.61+flow.y*.00037);
    vec2 curl=cloudGrain(band,0.);
    vec2 warp=cloudGrain(band*2.7+.17*curl.r,0.);
    vec3 q=vec3(uv.x*.00254,uv.y*.00232,.23+curl.g*.13);
    q+=vec3(curl.g-.49,warp.g-.51,curl.r-.5)*.381;
    float blur=clamp(log2(1.+distance*(1050./middle)*filterWidth*.00142),.03,3.);
    vec2 flock=cloudGrain(q,blur*.32);
    vec2 grain=cloudGrain(q.zxy*vec3(1.73,3.8,2.64)+.11*flock.g,blur*.74);
    float width=.17*curl.g+.24*warp.g+.28*flock.r+.16*flock.g+.15*grain.r;
    float lay=smoothstep(.596-.23*aloft.w,.809-.193*aloft.w,width);
    float crown=smoothstep(.32,.68,.33*warp.r+.41*flock.r+.26*grain.r);
    float rim=(1.-lay)*(.51+.49*crown);
    float back=pow(facing,8.);
    // Corrugated tops and troughs enter the shadow at different times.
    float relief=.23*(.7*crown+.3*warp.g-.5);
    vec3 direct=sheetSun(middleBeam,midPaths,middle,distance,mu,relief);
    vec3 top=skyDiffuse+direct*(1.15+.72*highLight)+vec3(.014,.02,.05)*night;
    float lobe=inversesqrt(1.4489-1.34*mu);
    vec3 underside=skyDiffuse+direct*(.92+.19*lobe*lobe*lobe)+vec3(.014,.02,.05)*night;
    vec3 lit=top*(.533+.6*crown+rim*(.52+.5*back));
    lit+=direct*strata.z*pow(facing,22.)*1.8*(.41+rim);
    vec3 shade=skyDiffuse*(.62+.38*low)+vec3(.012,.017,.041)*night;
    vec3 sunlit=underside*(.45+.37*crown+.68*rim);
    float exposed=smoothstep(.16,.88,low*.56+.53*highLight+.77*(warp.g-.58)-h*.61+.11*grain.g+.23*blueHour);
    lit=mix(lit,mix(shade,sunlit,exposed),dusk);
    float cover=lay*aloft.w*.96*smoothstep(.009,.108,h);
    lit=throughAir(background,lit,midPaths[2],middle,distance);
    midLight=vec4(lit*cover,1.-cover);
    if(midCover>.0){
      // When cells merge, a broader, flatter sheet obscures the blue
      // gaps. Its underside receives diffuse light from the whole vault.
      float weight=.48*curl.g+.27*warp.g+.16*curl.r+.09*grain.r;
      float layer=smoothstep(.67-.61*midCover,.93-.65*midCover,weight);
      float pearl=.36+.67*(1.-weight)+.21*flock.r;
      vec3 grey=skyDiffuse*(.6+.75*pearl*pearl)+direct*(.54*pearl*pearl);
      grey+=direct*pow(facing,14.)*(.67+1.26*rim);
      vec3 sheet=grey+vec3(.012,.017,.041)*night;
      sheet=throughAir(background,sheet,midPaths[2],middle,distance);
      midLight=mix(midLight,vec4(sheet,0.),layer*midCover);
    }
  }else midAt=1.e7;
  vec4 first=midLight,last=iceLight;
  if(iceAt<midAt){first=iceLight;last=midLight;}
  vec4 both=vec4(first.rgb+first.a*last.rgb,first.a*last.a);
  vec4 distances=vec4(min(iceAt,midAt),max(iceAt,midAt),0.,0.);
  if(rise<0.)return mat4(vec4(background*both.a+both.rgb,1.),first,both,distances);
  col=col*both.a+both.rgb;
  if(greenCast>0.){
    // Sunlight that has crossed kilometres of water and ice keeps its
    // green. It fills the gap between the storm and the horizon.
    float grey=dot(col,vec3(.25,.6,.15));
    vec3 murk=grey*vec3(.86,1.06,.83)*(.78+.2*low);
    col=mix(col,murk,greenCast*daylight*(1.-.55*smoothstep(.12,.7,h)));
  }
  float moisture=strata.z*smoothstep(.37,.69,cloud);
  float path=moisture*(1.-smoothstep(.10,.39,h));
  // The illuminated rain skirt sees the same low sun as the bank.
  vec3 skirt=.85*skyDiffuse+broadBeam+1.5*baseBeam;
  vec3 hazeColour=mix(vec3(.17,.218,.268),skirt,dusk*reach);
  col=mix(col,hazeColour*daylight+vec3(.013,.023,.042)*night,.79*path);
  return mat4(vec4(col,1.),first,both,distances);
}
`,gt=42e3;function _t(e,t=!1,n=t){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);let r=t?`uniform float layerScale,airRadius,baseHeight,layerDepth,topHeight;`:`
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
uniform float heightASL,cloud,night,haze,sunset,rainfall,snowfall,clock;
uniform float rainFront,airSpeed;
uniform vec4 vortexDisc,vortexTurn;
const vec3 fieldBias=vec3(${k});
${r}
${A}
vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${B})*p.y)/${V}+vec2(${T});
}
float rainCell(float alpha){return smoothstep(${E},${ee},alpha);}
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
  if(cosine*(shell-heightASL)<=0.)return -1.;
  // The upper sheets can be tens of kilometres away. Use the Earth's
  // curvature here, independent of the shortened horizon of the bank.
  float b=(${Z.radius*1e3}.+heightASL)*cosine;
  float k=(shell-heightASL)*(${Z.radius*2e3}.+shell+heightASL);
  float disc=b*b+k;
  if(disc<0.)return -1.;
  return k/(b+sign(cosine)*sqrt(disc));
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
`}var vt=_t(gt),yt=_t(gt,!1,!0),bt=_t(gt,!0),xt=(e,t)=>t?e?bt:yt:vt,St=e=>`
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
`,Ct=`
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
`,wt=(e,t)=>(e?pt(t):St(t))+Ct,Tt=.0061,Et=Object.freeze({stop:126,extinction:.06,broad:.098}),Dt=[.009,.015,.037],Ot=[.003,.0075,.026],kt=Math.PI*Tt*Tt,At=le(null,-.19);function jt(e,t,n,r,i){if(t>.15)return 1;let a=Math.min(Z.top,Math.max(0,e*.001)),o=Math.sqrt(a*(2*Z.radius+a))/(Z.radius+a),s=Math.min(1,(t+o)/Tt);if(s<=-1)return 0;let c=Math.sqrt(1-s*s),l=Math.acos(-s)+s*c,u=t+2*Tt*c**3/(3*l);return ue(a,u,48,i,0,r),l/Math.PI*Math.min(1,n*i[0]/(kt*21))}var Mt=.012,Nt=(.75*Math.PI/180)**2,Pt=1-Z.scatteringAlbedo*Z.g**2,Ft=Z.g/(1+Z.g),It=3*Ft,Lt=2.5*Ft*Ft;function Rt(e,t,n,r,i){ue(t,n,48,e,0,i);for(let t=0;t<3;t++)e[t]*=r/(4*Math.PI)}function zt(e,t,n,r,i,a){Rt(e,n,r,i,a);for(let o=0;o<2;o++){let s=3*o;if(r>-.13&&r<.25){let e=Mt*Math.min(1,(.25-r)*10);ue(n,r+(o?e:-e),48,t,s,a);for(let e=0;e<3;e++)t[s+e]*=i/(4*Math.PI)}else t.set(e,s)}}function Bt(e){return e<=25?Math.max(0,e-10)**2/30:15-Math.max(0,40-e)**2/30}function Vt(e,t,n,r,i,a){let o=Math.min(n,r),s=Math.abs(r-n),c=-8*Math.exp(-o/8)*Math.expm1(-s/8),l=-1.2*Math.exp(-o/1.2)*Math.expm1(-s/1.2),u=Math.abs(Bt(n)-Bt(r));for(let r=0;r<3;r++){let o=c*Z.rayleigh[r]+u*Z.ozone[r];a?e[t+r]=o+Pt*l*i.extinction[r]:s>1e-6?e[t+r]=.001*(o+l*i.extinction[r])/s:e[t+r]=.001*(Z.rayleigh[r]*Math.exp(-n/8)+i.extinction[r]*Math.exp(-n/1.2))}}var Ht=[Math.sqrt(1/6),Math.sqrt(.5),Math.sqrt(5/6)],Ut=[.92387953,.38268343,-.38268343,-.92387953],Wt=[1.474,1.8504,1.91198].map(e=>e/1.553),Gt=[3,1,2],Kt=[...Z.rayleigh,Z.rayleigh[0]*(630/680)**4],qt=[...Z.ozone,65e-5];function Jt(e,t){e.fraction=Math.exp(-.785*t/8);for(let t=0;t<3;t++){let n=8*e.fraction*Kt[Gt[t]],r=e=>Math.exp(-.5*n/e);e.escape[t]=.17392742*(r(.06943184)+r(.93056816))+.32607258*(r(.33000948)+r(.66999052)),e.back[t]=.5*(1-Math.exp(-2*n))}}var Yt=Array.from({length:12},(e,t)=>{let n=(t+.5)/12,r=-8*Math.log(1-n);return{z:r,molecules:8*n,dust:1.2*(1-Math.exp(-r/1.2)),ozone:Bt(r)}});function Xt(e,t,n,r,i){e.fill(0);for(let{z:n,molecules:a,dust:o,ozone:s}of Yt){ue(n,t,32,i,0,r);for(let t=0;t<4;t++){let n=r.rayleigh[t],c=n*i[t];e[t]+=c,e[t+4]+=c*(a*n+o*r.extinction[t]+s*r.ozone[t])}}for(let t=0;t<4;t++)e[t+4]/=e[t]||1,e[t]*=8/Yt.length*n*3/(16*Math.PI)}function Zt(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var Qt=Math.log(1-Z.g),$t={escape:[],back:[]};Jt($t,0);var en=e=>Zt(.06,.53,e),tn=e=>Math.log(Math.max(.001,1-e));function nn(e,t,n,r,i){let{profile:a,sky:o,clear:s,moments:c,upper:l,gas:u,surface:d}=i,{diffuse:f,screen:p,column:m,crest:h,fairDay:g,returnDepth:_,aerosol:v}=e,y=en(r),b=Zt(0,1-Pt,y),x=1-b,S=b*y*(.75-a.groundAlbedo),C=1-g,w=1.2*(1-Math.exp(-n/1.2));p[1]=1/Math.max(.15,t),p[2]=Zt(-.02,.04,t),p[0]=tn(y)+x*p[2]*Qt;let T=p[2]*(1-Math.exp(p[0]*(p[1]+1.5)));for(let e=0;e<3;e++){if(f[e]=s[e],!T){m[e]=m[e+3]=m[e+6]=v[e]=0,_[e]=8*Z.rayleigh[e];continue}let n=S*(.5*o[e]+2*Math.max(t,0)*h[e]),r=.5*(1-Math.exp(-16*Z.rayleigh[e])),i=Math.fround(Math.max(0,s[e]+n)/(1-S*r)),p=Gt[e],y=Wt[e],E=s[e]*(b+x/$t.escape[e])+n*l.fraction/l.escape[e],D=Math.max(0,E)/(1-S*l.back[e]);m[e]=C*c[e]+g*y*c[p],m[e+3]=C*c[e+4]+g*c[p+4];let O=x*1.2*(C*a.extinction[e]+g*u.extinction[p]),k=8*(C*Z.rayleigh[e]+g*Kt[p])+O*Pt,A=1-O*(1-Z.scatteringAlbedo)/k;m[e+6]=(C*i+g*y*D)*A,_[e]=k;let j=C*d[e]+g*y*d[p],M=O*Z.scatteringAlbedo*(1-Z.g**2);v[e]=Math.min(m[e+6],j*M/k);let N=b*c[e]+x*m[e],P=b*i+x*m[e+6],F=b*8*Z.rayleigh[e]+x*k,I=Math.max(0,b*c[4+e]+x*m[e+3]-w*a.extinction[e]),L=0;for(let n of Ht){let r=1/Math.sqrt(n*n+.0025),i=n*n*t*t+.5*(1-n*n)*(1-t*t),a=It*n*t+Lt*(3*i-1),o=P+x*v[e]*a;L+=N*(1+i)*r*Math.exp(-I*r)+o*(1-Math.exp(-F*r))}f[e]+=T*(L/Ht.length-s[e])}}function rn(e){let t=oe(e),n={extinction:t.extinction.map(e=>Pt*e)},r={rayleigh:Kt,ozone:qt,extinction:[...t.extinction,t.extinction[0]*(630/680)**1.3]},i={fraction:1,escape:[1,1,1],back:[0,0,0]},a=new Float32Array(8),o=Z.rayleigh.map(e=>8*e),s=[0,0,0],c=[0,0,0],l=[0,0,0],u=[0,0,0],d=[0,0,0],f=[0,0,0,0],p=[0,0,0],m=[0,0,0],h=[0,0,0],g=new Float32Array(9),_=new Float32Array(9),v=new Float32Array(9),y=[0,0,0],b=[0,0,0,0],x=[0,0,0],S=[0,0,0],C=[0,0,0,0],w=[0,0,0],T={profile:t,sky:x,clear:S,moments:a,upper:i,gas:r,surface:C},E={fairDay:0,aureole:310,returnDepth:o,aerosol:w,column:v,eyeLoss:y,screen:b,beam:s,broad:p,base:m,crest:h,middle:c,ice:l,midPaths:g,icePaths:_,diffuse:u,horizon:d,gain:0,loss:0,disc:0,nightGain:0,sheetDepth:0},D,O,k,A,j,N,F,I;return function(o,u,v,w=!1,L,R=0,z=0,B=0){let ee=Zt(0,.15,z),V=Math.max(Zt(.5,.64,R),ee),H=V===1?R:B+(R-B)*V,te=E.fairDay;E.fairDay=Zt(.12,.32,o)*(1-Zt(.4,.64,H))*(1-ee);let U=Nt*(1+4*(Z.scatteringAlbedo*1.2*t.extinction[1]/Math.max(.15,o)));E.aureole=1/((1-E.fairDay)/310+.5*E.fairDay*U);let ne=L?.x??M(u),W=L?.y??P(u),re=.55*u,G=Math.max(0,v*.001),K=o!==D||O!==u,q=k!==v;o!==D&&(E.gain=le(null,o));let J=E.gain;if(o!==D||q){E.disc=jt(v,o,J,t,f);let e=Math.sqrt(G*(2*Z.radius+G))/(Z.radius+G),n=Zt(-.0061,Tt,-o-e);E.sheetDepth=n*Z.scatteringAlbedo*t.extinction[1]*1.2*Math.exp(-G/1.2)}if(O!==u&&Jt(i,u),(q||O!==u)&&(Vt(y,0,re,G,t,!1),E.loss=y[1],k=v),w?(o===D&&A&&j===ne||zt(c,g,ne*.001,o,J,t),(q||!A||j!==ne)&&Vt(g,6,ne*.001,G,t,!0)):A&&(c.fill(0),g.fill(0)),(o!==D||N!==W)&&zt(l,_,W*.001,o,J,t),(q||N!==W)&&Vt(_,6,W*.001,G,t,!0),A=w,j=ne,N=W,K&&(Rt(s,re,o,J,t),Rt(p,re,o,J,n),Rt(m,.307*u,o,J,t),Rt(h,.785*u,o,J,t),O=u),o!==D){D=o,o>-.02&&Xt(a,o,J,r,f),E.nightGain=Math.min(1,J/At),ie(e.daylight,0,o,0,d),x.fill(0);for(let t of Ht)for(let n of Ut){ie(e.daylight,t,o,n,f);for(let e=0;e<3;e++)x[e]+=f[e]}ue(0,o,48,f,0,r);for(let e=0;e<4;e++)C[e]=f[e]*J/(4*Math.PI);for(let e=0;e<3;e++){x[e]*=J/(Ht.length*Ut.length);let n=t.groundAlbedo*(x[e]+J*f[e]*Math.max(0,o)/Math.PI);S[e]=.5*(x[e]+n),d[e]*=J}}if((K||I!==H||te!==E.fairDay)&&(I=H,nn(E,o,re,H,T)),K||F!==R){F=R;let e=tn(en(R));b[3]=b[2]*(1-Math.exp(e*(b[1]+1.5)))}return E}}var an=`
vec3 nightAir(float h,float above){
  return mix(vec3(${Dt}),vec3(${Ot}),max(above,smoothstep(.0,.16,h)))*airNight;
}
float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
vec3 beamColour(){
  return airSun;
}
float glint(float angleCos,float radius,float blur){
  return smoothstep(cos(radius+blur),cos(max(.0004,radius-blur)),angleCos);
}
// High ice fibres stretch across whole weather systems. Two slightly
// different shears prevent a rigid stripe from sliding over the cumulus.
float iceVeil(vec3 ray,float h,float t){
  if(t<=0.)return 0.;
  // Scale the world position, including observer motion, so the
  // pattern stays anchored to the sheet as the camera moves.
  vec3 p=(origin+ray*t+flow*2.16)*(.00024*1550./sheetHeights.y);
  vec2 bend=cloudGrain(p*.48,0.);
  vec3 u=vec3(.69*p.x+.58*p.z,p.z-.37*p.x,.38*p.y);
  u.y+=bend.g*.047+.018*bend.r;
  u.z+=bend.g*.04;
  vec2 threads=cloudGrain(u*vec3(.87,4.7,2.8),.05);
  vec2 ripples=cloudGrain(u*vec3(2.31,13.4,6.41),.37);
  float folds=.42*bend.g+.32*threads.g+.26*ripples.r;
  return smoothstep(.504,.751,folds)*smoothstep(.338,.624,bend.g)*smoothstep(.02,.43,h);
}
`,on=`  if(h>0.&&night>.01){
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
`,sn=`
uniform vec3 cloudBeam,broadBeam,baseBeam,crestBeam,iceBeam,skyDiffuse;
uniform mat3 icePaths;
uniform vec2 sheetHeights;
uniform float airNight,fairDay,aureole;
uniform mat3 airColumn;
uniform vec3 returnDepth,aerosolReturn;
uniform vec4 bankScreen;
float bankShade(){return bankScreen.w*(1.-smoothstep(baseHeight,topHeight,heightASL));}
// Apply the same angular response to the ground table and altitude
// solver. The local cloud march later composites water over this sky.
vec3 directionalSky(vec3 full,float h,float mu){
  if(bankScreen.z<=0.||h<=0.||heightASL>=topHeight)return full;
  float path=inversesqrt(h*h+.0025);
  float exposed=exp(bankScreen.x*min(10.,bankScreen.y+path));
  float cone=inversesqrt(1.+aureole*max(0.,1.-mu));
  float overlap=cone*cone*cone;
  float shade=bankScreen.z*(1.-exposed)*(1.-exp(-23.*h))*
    (1.-smoothstep(baseHeight,topHeight,heightASL));
  float square=mu*mu;
  vec3 single=airColumn[0]*((1.+square)*path)*exp(-airColumn[1]*path);
  float phase=${It}*mu+${Lt}*(3.*square-1.);
  vec3 bounce=(airColumn[2]+aerosolReturn*phase)*(1.-exp(-returnDepth*path));
  // A shared opening admits extra forward scatter. In very clean air
  // the clear column can be dimmer than the cloud return. Keep that
  // diffuse source across the solar direction to avoid a dark ring.
  vec3 gap=single+bounce;
  vec3 diffuse=max(gap-full,vec3(0.));
  return mix(full,gap,shade*(1.-overlap))+diffuse*(shade*fairDay*overlap);
}
vec3 sheetSun(vec3 centre,mat3 paths,float altitude,float distance,float mu,float relief){
  float s=dot(solarDir,skyAxis);
  if(s>=.25||s<=-.13)return centre;
  float r=${Z.radius*1e3}.+altitude;
  float delta=(distance*mu+(heightASL-altitude)*s)/r;
  float dip=sqrt(altitude*(${2*Z.radius*1e3}.+altitude))/r;
  // To first order, a fractional height change shifts the tangent
  // by half as much in angular units (dip is proportional to sqrt(z)).
  delta+=.5*relief*dip;
  float visible=smoothstep(-.0046,.0046,s+delta+dip);
  vec3 lateral=delta>0.?paths[1]:paths[0];
  // Square-root interpolation follows the steep extinction around
  // the shadow and keeps blocked beams exactly zero.
  vec3 beam=mix(sqrt(centre),sqrt(lateral),min(1.,abs(delta)/${Mt}));
  return visible*beam*beam;
}
vec3 throughAir(vec3 background,vec3 source,vec3 depth,float altitude,float distance){
  float mass=distance/max(1.,abs(altitude-heightASL));
  return mix(background,source,exp(-mass*depth));
}
`,cn=`
vec4 highIce(vec3 ray,float h,float t,float mu,vec3 background){
  if(h>.02&&cloud>0.){
    float wisps=iceVeil(ray,h,t);
    vec3 beam=sheetSun(iceBeam,icePaths,sheetHeights.y,t,mu,0.);
    vec3 shine=skyDiffuse+beam*1.65+vec3(.024,.039,.079)*night;
    shine=throughAir(background,shine,icePaths[2],sheetHeights.y,t);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    return vec4(shine,wisps*strength*smoothstep(.0,.06,cloud)*(1.-.88*smoothstep(.5,.96,cloud)));
  }
  return vec4(0.);
}
`,ln=`
uniform highp sampler3D daylightAir;
uniform float airGain;
uniform vec3 clearLoss;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${Y.view}.,${Y.sun}.,${Y.back}.);
  float v=clamp(h,0.,1.),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  vec2 sine=vec2(v,abs(s));
  vec2 root=sqrt(sine);
  vec2 p=root/(root+sqrt(vec2(1.)-sine));
  float day=${Y.below}.+${Y.sun-Y.below-1}.*sign(s)*p.y;
  vec3 coord=vec3((size.x-1.)*p.x,day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  return l*l*l*(${Y.range.toFixed(2)}*airGain);
}
`,un=`  float above=0.;
  vec3 col=clearAir(h,mu,s);
`,dn=`  float z=max(.0005,heightASL*.001);
  float above=smoothstep(.5,1.2,z);
  vec2 finish=airEnd(z,h);
  vec3 col=airGlow(z,h,s,mu,0.,finish.x,32);
  if(finish.y>.5){
    // Bare ground of the planet, for views past the host's terrain.
    float rise=(${Z.radius}.*s+finish.x*mu)/${Z.radius}.;
    col+=airPass(z,h,finish.x)*airGain*groundAlbedo*
      (airSunAt(0.,rise)*max(0.,rise)*.31830989+airSoftAt(0.,rise));
  }
`;function fn(e,t){let n=e?fe:ln,r=e?`airUnderDeck(col,rain*.85,above)`:`mix(col,vec3(.164,.204,.295)*(1.-night),rain*.85)`,i=t?e?`  if(finish.y<.5)col+=sheetGlow(h,mu);
`:`  col+=sheetGlow(h,mu);
`:``;return sn+(t?ht:``)+`
uniform vec3 airSun;
${n}${an}
vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float rain=smoothstep(.5,.96,cloud);
  float s=dot(solarDir,skyAxis);
${e?dn:un}  col=directionalSky(col,h,mu);
  col=${r};
  col+=nightAir(h,above);
  col=mix(col,horizonColor,rain*(1.-above)*(1.-smoothstep(-.062,.156,h)));
${i}${on}  return col;
}
`+(t?``:cn)}var pn=`
vec4 cloudPhase(float mu){
  float forward=max(0.,mu),squared=forward*forward;
  // A photon already deflected by haze has a wider distribution at
  // its first water droplet. Convolve the two angular distributions.
  float halo=.87*cloudLobe(mu,${.765*Z.g})+.13*cloudLobe(mu,${-.295*Z.g});
  return vec4(firstPhase(mu),squared*squared*squared,squared,halo);
}
`,mn=e=>`
vec3 lightCloud(float depth,float density,float h,vec4 phase,float front,float sunGain,float ceiling){
  float body=smoothstep(.0,.56,density);
  vec3 penetration=exp(-depth*vec3(1.,${e?`(.493-.095*body)*(1.-.216*phase.z)`:`.376`},${Et.broad}));
  float rim=phase.y*(1.55-.76*density);
  float spread=(1.68+.72*rim)*body+.65*(1.-penetration.x);
  vec3 beam=mix(baseBeam,crestBeam,clamp(h,0.,1.));
  vec3 first=beam*(phase.x*penetration.x)+(broadBeam-cloudBeam)*(phase.w*penetration.y);
  vec3 deep=mix(broadBeam,skyDiffuse,.5*(1.-penetration.y));
  vec3 scattered=first+broadBeam*(spread*penetration.y)+deep*(.36*body*penetration.z);
  float open=smoothstep(.026,.68,h);
  float shadow=1.-.42*smoothstep(.15,.83,ceiling);
  vec3 ambient=skyDiffuse*mix(1.,.51+.74*open,body)*shadow;
  vec3 light=ambient*(1.-front*.24)+scattered*sunGain;
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`,hn=(e,t)=>`
vec3 lightCloud(float depth,float density,float h,vec4 phase,float front,float sunGain,float ceiling${t?`,float skyWeight`:``}){
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float dusk=1.-smoothstep(.0,.25,dot(solarDir,skyAxis));
  float profile=smoothstep(.0,.56,density);
  float stretch=${e?`1.-1./layerScale`:`0.`};
  depth*=1.+.67*stretch;
  float soft=exp(-depth*(.443-.122*profile)*(1.-.27*phase.z));
  float through=exp(-depth);
  float rim=phase.y*(1.48-.88*density);
  float spread=(1.85+rim*(.87-.43*strata.z))*profile+.65*(1.-through);
  float body=1.-.81*bank*(.43+.57*lid);
  ${t?`// A remote shadow still receives light from other directions.
  // Approximate the lower hemisphere with the ground return. Split
  // the upper one between the horizon, open sky and sunlit neighbours.
  // The broader order still penetrates according to the local column.
  vec3 fill=skyDiffuse;
  if(skyWeight<1.){
    vec3 ground=(baseBeam*(4.*max(0.,dot(solarDir,skyAxis)))+.54*skyDiffuse)*groundAlbedo;
    float skyView=(1.-lid)*(.42+.58*floorLight);
    vec3 overhead=mix(.5*broadBeam,skyDiffuse,skyView);
    vec3 shade=.5*ground+.25*horizonColor+.125*overhead+broadBeam*(.15+.115*soft);
    fill=mix(shade,skyDiffuse,skyWeight);
  }
  vec3 ambient=fill`:`vec3 ambient=skyDiffuse`}*mix(1.,.51+.82*floorLight,profile);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid);
  vec3 sun=mix(baseBeam,crestBeam,clamp(h,0.,1.));
  float gain=sunGain*(1.23-.43*bank-.33*stretch)*(.89+.11*density-.23*stretch*(1.-profile));
  vec3 first=sun*(phase.x*through)+(broadBeam-cloudBeam)*(phase.w*soft);
  vec3 deep=mix(broadBeam,skyDiffuse,.5*(1.-soft));
  vec3 beam=(first+broadBeam*(soft*spread)+deep*(.36*profile*exp(-.14*depth)))*gain*mix(.53,1.,body);
  beam*=mix(vec3(1.),vec3(1.,.735,.234),.89*bank*(1.-dusk));
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=skyDiffuse*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);${e?`
  if(greenCast>0.){
    // The bright strip along the horizon reaches the lowest folds only.
    // This is what models the underside of a dark shelf.
    float low=1.-smoothstep(.02,.27,h);
    lit*=1.-.45*greenCast*bank*(1.-low)*(1.-floorLight);
    lit+=greenCast*bank*horizonColor*low*low*(.3+1.05*(1.-profile))*(1.-.5*lid);
    lit*=mix(vec3(1.),vec3(.84,1.09,.8),greenCast);
  }`:``}
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`,gn=(e,t,n=0)=>pn+(e?hn(t,n):mn(t)),_n=`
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
`,vn=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),yn=`
float bankVisibility(vec3 q,vec3 dims,vec3 scale,float wide){
  vec3 radius=min(dims-1.,floor(390.*scale*dims+.5));
  vec3 cell=clamp(q*dims-.5,vec3(0.),dims-1.);
  vec3 weight=(1.+min(cell,radius)+min(dims-1.-cell,radius))/(1.+radius*2.);
  return max(0.,1.-(1.-wide)/(weight.x*weight.y*weight.z));
}
`;function bn(e,t=!1,n=!1,r=!1){return e?`
uniform highp sampler3D formLightGrid;
uniform vec4 formAtlas,formFade;
${t?``:`uniform vec4 formEdge;
uniform float formRelief;
`}${vn(e,e=>`${t?``:`uniform highp sampler3D formData${e};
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
// A placement that is still forming casts only its share of the shadow.
vec4 formFaded(vec4 v,float fade){
  return vec4(v.r*fade,mix(vec2(1.),v.gb,fade),v.a*fade);
}
${t?`
// Ground receivers see the complete column in either direction along
// the projection, clipped at ground height.
float formColumn(vec3 p){
  float optical=0.;
  ${vn(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  if(sunDir.y>.00001)hit${e}.x=max(hit${e}.x,-p.y/sunDir.y);
  if(sunDir.y<-.00001)hit${e}.y=min(hit${e}.y,-p.y/sunDir.y);
  if(hit${e}.y>hit${e}.x)optical+=formGrid(pos${e}+dir${e}*hit${e}.x,formMap${e}).x*formFade.${`xyzw`[e]};
  `)}
  return optical;
}
`:`
${_n}${n?yn:``}
// A form can reach the sides of its box. Fray it there, so that a visitor
// who comes round the side does not see where the volume ends.
float formFray(vec3 q,float edge){
  vec2 rim=min(q.xz,1.-q.xz);
  float room=min(rim.x,rim.y);
  if(room>=edge*2.2)return 1.;
  vec4 wide=textureLod(formNoise,q.zxy*vec3(1.9,.7,1.3)+.23,0.);
  vec4 fine=textureLod(formNoise,q.yzx*vec3(3.1,5.3,2.3)+.61,1.);
  float cut=edge*(.12+1.55*smoothstep(.3,.72,.62*wide.r+.38*fine.b));
  return smoothstep(cut,cut+.3*edge,room);
}
// Evaporation at the supercell's base leaves a low veil between scraps
// of denser water. Shear the noise in box space so it moves with the wall.
float formSkirt(vec3 q,float range){
  if(range>=1.08)return 1.;
  vec3 uv=vec3(q.x*4.43+q.z*.38-q.y*2.7,q.z*2.05,q.y*4.38+q.x*.47);
  vec4 eddy=textureLod(formNoise,uv,1.);
  float billow=.65*eddy.x+.35*eddy.y;
  float level=(q.y-.08)*5.4+billow+.62*(eddy.w-.44);
  float water=.001+.006*billow+.4*smoothstep(.65,1.02,level);
  // Fade optical thickness gradually as the box recedes past one width.
  float weight=(1.-smoothstep(.95,1.08,range))*(1.-smoothstep(.112,.165,q.y));
  return pow(water,weight);
}
// The first part of the solar path is marched with detail. The lookup
// starts *after* that part to avoid counting the first two samples twice.
// Other boxes intercept the light even when the point lies outside them.
vec4 formLighting(vec3 p,float footprint,float eye,vec4 centreWater){
  vec4 light=vec4(0.,1.,1.,0.);
  ${vn(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  vec4 sky${e}=vec4(0.,1.,1.,0.);
  if(pos${e}.y<1.&&pos${e}.x>0.&&pos${e}.x<1.&&pos${e}.z>0.&&pos${e}.z<1.){
    sky${e}=formFaded(formGrid(pos${e},formMap${e}),formFade.${`xyzw`[e]});
    light.a+=sky${e}.a;
  }
  if(hit${e}.y>max(0.,hit${e}.x)){
    float end=max(0.,hit${e}.x);
    vec4 farLight=vec4(0.,1.,1.,0.);
    float variation=0.;
    ${r?``:`if(hit${e}.x<=0.){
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
      light.r+=mass*end*${Ie}*formCentre${e}.w;
    }`}
    if(end<hit${e}.y)farLight=formFaded(formGrid(pos${e}+dir${e}*end,formMap${e}),formFade.${`xyzw`[e]});
    // Exponentiating a filtered column underestimates transmission at
    // a grazing boundary. Limit this correction to varying densities
    // and partially transmitting columns. Preserve solid shadows.
    light.r+=farLight.r*(1.-.30*variation*max(0.,1.-.25*farLight.r));
    vec2 spread=hit${e}.x<=0.?sky${e}.gb:farLight.gb;${n&&!r?`
    if(spread.y>0.&&spread.y<1.&&dot(centreWater,vec4(1.))==0.){
      vec3 entry=pos${e}+dir${e}*max(0.,hit${e}.x);
      spread.y=bankVisibility(entry,formMap${e}.xyz,formScale${e}.xyz,spread.y);
    }`:``}
    light.g*=spread.x;
    light.b*=spread.y;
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
`:``}var xn=3.5;function Sn(e,t=!1){return`
    vec2 bank=bounds.xy;
    if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)bank.y=bank.x;
    float bankRate=1./max(.0001,span);
    float limit=groundLimit(h);
    ${vn(e,e=>`
    vec3 localRay${e}=formLocal(ray,formTurn${e},formScale${e}.xyz);
    vec3 localEye${e}=formLocal(origin-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
    vec2 box${e}=formInterval(localEye${e},localRay${e});
    box${e}.x=max(0.,box${e}.x);
    box${e}.y=formFade.${`xyzw`[e]}>0.?min(limit,box${e}.y):-1.;
    float metres${e}=1./max(.0000001,length(localRay${e}*formCells${e}.xyz));`)}
    // How deep the eye itself sits in a cloud. It starts a little outside,
    // so that a wall opens into shreds on the approach.
    float within=0.;
    ${vn(e,e=>`if(box${e}.y>0.&&box${e}.x<=0.){
      float gap=(textureLod(formBounds${e},localEye${e},0.).r*255.-110.)*.25/(formScale${e}.x*formCells${e}.x);
      within=max(within,(1.-smoothstep(-90.,210.,gap))*formFade.${`xyzw`[e]});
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
      ${vn(e,e=>`edge=formEvent(cursor,box${e},edge);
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
      float bankLeft=bankStep;${t?`
      // Bring in the longest cells first on a climb or a grazing ray.
      // Never rewind a span that contains a placed volume.
      float bankDetail=inBank&&!inForm&&layerScale>1.?overBank*smoothstep(.05,.15,-h):0.;
      float dryWidth=0.,fineStride=0.;`:``}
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
      ${vn(e,e=>`bool activeBox${e}=start>=box${e}.x&&start<box${e}.y;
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
        }${t?`else if(fineStride>0.)stepSize=min(stepSize,fineStride);`:``}
        stepSize=min(stepSize,cursor-frontEdge);
        float nearby=1.-smoothstep(70.,150.,frontEdge);
        float close=formRelief*(1.-smoothstep(120.,1100.,frontEdge));
        float phase=fract(n+jitter*max(roam,nearby));
        ${t?`if(fineStride==0.)`:``}phase=.054+.892*phase;
        float distance=frontEdge+stepSize*phase;
        vec4 local=vec4(0.);
        vec4 centreWater=vec4(0.);
        if(inForm){
          float skip=cursor-frontEdge;
          ${vn(e,e=>`
          if(activeBox${e}){
            vec3 q=localEye${e}+localRay${e}*distance;
            vec4 block=textureLod(formBounds${e},q,0.);
            float signedVoxels=(block.r*255.-110.)*.25;
            float sdf=signedVoxels-${xn};
            skip=min(skip,sdf*metres${e});
            if(sdf<0.){
              float profile=textureLod(formData${e},q,0.).r;
              if(formEdge.${`xyzw`[e]}>0.)profile*=formFray(q,formEdge.${`xyzw`[e]});
              if(profile>.091*formScale${e}.w){
                float mip=max(0.,log2(max(.001,distance*halfPixel*128./formCells${e}.w)));
                float water=formSample(q,formGrain${e},formScale${e}.w,profile,block,mip,nearby+close);
                // Only supercells have a downwind stretch (grain.w).
                if(formGrain${e}.w>0.&&q.y<.165&&water>0.){
                  water*=formSkirt(q,length(origin-formCentre${e}.xyz)*formScale${e}.x);
                }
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
            bankLeft=bankStep;${t?`fineStride=0.;`:``}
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
            float opacity=1.-exp(-stepSize*local.x*${Ie});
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
        }`}var Cn=`
float cloudLobe(float cosine,float g){
  float v=1.+g*g-2.*g*cosine;
  return (1.-g*g)/(v*sqrt(v));
}
float firstPhase(float cosine){
  return .87*cloudLobe(cosine,.765)+.13*cloudLobe(cosine,-.295);
}
`,wn=Cn+`
float formDirect(float phase,float optical){
  return .995*phase*exp(-optical);
}
`,Tn=wn+`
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
`;function En(e,t){return`
${e?``:`uniform float groundAlbedo;`}
vec3 lightForm(vec3 p,vec4 physical,vec4 light,float mu,float phase,float rise,float h,float sunGain${e&&t?`,float lowerView`:``}){
  float direct=formDirect(phase,light.x);
  vec2 response=formIndirect(physical,light,mu,rise,h);
  ${e?`float z=clamp(p.y*.001,0.,80.);
  float solarUp=dot(solarDir,skyAxis);
  vec3 beam=airSunAt(z,solarUp)*(airGain*.07957747);
  vec3 diffuse=airSoftAt(z,solarUp)*airGain+skyDiffuse*.5;`:`vec3 beam=cloudBeam;
  vec3 diffuse=skyDiffuse;`}
  float energy=sunGain${t?`*exp(-2.36*midCover)`:``};
  // Convert the directional term into radiance using the incident
  // beam. The downward-facing surface sees reflected irradiance from
  // the ground as well as the sky through the surrounding cloud.
  float down=smoothstep(.04,.77,-physical.z);
  float exposed=down*(1.-exp(-light.a*.32));
  vec3 reflected=(beam*(energy*4.*max(0.,rise))+.54*diffuse)*groundAlbedo;${e&&t?`
  if(lowerView>0.){
    // A shadowed wall sees more than the open sky. The broad beam
    // estimates light scattered back from nearby sunlit cloud. Distance
    // must not enter here: only the air in between depends on it.
    vec3 fill=.5*reflected+.25*horizonColor+.25*broadBeam;
    diffuse=mix(diffuse,fill,.12*lowerView*smoothstep(1.,6.,light.r));
  }`:``}
  vec3 lit=beam*(energy*(direct+response.x)*.75)+diffuse*(response.y*(1.-.24*exposed));
  lit+=reflected*(.36*exposed);
  vec3 lunar=horizonColor*response.y+vec3(.024,.037,.067)*lightMix.y*(direct+response.x);
  return mix(lit,lunar,night);
}
`}function Dn(){let e={matrixWorld:new m,matrixWorldInverse:new m,projectionMatrix:new m,rayBasis:new a,asymmetric:!1,scaled:!1},t=new a,r=new m,i=new n,o=new a,s=new a,c=new n,l={value:new a},u={value:new a},d={value:new a},f={value:0};function p(n,a,p=!0){e.projectionMatrix.copy(n.projectionMatrix);let m=e.projectionMatrix.elements,h=m[0],g=m[5],_=m[4],v=m[1],y=m[8],b=m[9];if(!Number.isFinite(h+g+y+b+_+v)||h<=0||g<=0||h*g<=_*v)throw RangeError(`Expected a finite perspective projection`);let x=o.setFromMatrix4(n.matrixWorld).determinant();if(!x||!Number.isFinite(x))throw RangeError(`Expected an invertible camera transform`);let S=Math.abs(x-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(i.setFromMatrixColumn(n.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=S,S?e.matrixWorld.copy(n.matrixWorldInverse).invert():e.matrixWorld.copy(n.matrixWorld);let C=e.rayBasis;e.asymmetric=!!(y||b||_||v),e.asymmetric?C.set(h,_,y,v,g,b,0,0,1).invert().multiply(s.set(h,0,0,0,g,0,0,0,1)):C.identity(),S?(i.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(n.matrixWorldInverse)),c.copy(a.skyAxis.value).applyMatrix3(o.setFromMatrix4(e.matrixWorld).transpose())):(i.copy(a.skyAxis.value).transformDirection(n.matrixWorldInverse),c.copy(i));let{x:w,y:T,z:E}=i,{x:D,y:O,z:k}=c,A=p&&k+D*C.elements[6]+O*C.elements[7]>0&&a.mode.value===0&&a.heightASL.value<217;A?(t.set(1-2*w*D,-2*w*O,-2*w*k,2*T*D,2*T*O-1,2*T*k,-2*E*D,-2*E*O,1-2*E*k),r.setFromMatrix3(t),S?r.invert():r.transpose(),e.matrixWorld.multiply(r),m[1]*=-1,m[4]*=-1,m[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let j=l.value.set(h*.5,m[4]*.5,(m[8]-1)*.5,m[1]*.5,g*.5,(m[9]-1)*.5,0,0,-1);if(f.value=S||e.asymmetric?1:0,f.value&&d.value.copy(j).invert().premultiply(o.setFromMatrix4(e.matrixWorld)),j.multiply(t),u.value.copy(j),a.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(u.value.multiply(C),A){let e=C.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}a.cameraBasis.value.multiply(r.setFromMatrix3(C))}return a.aspect.value=g/h,a.tanFov.value=1/g,e}return{projection:l,screen:u,skyToWorld:d,correctView:f,aim:p}}var On=`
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
 }`,kn=(e=!1)=>`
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
`,An=`
 varying vec3 skyCoord,worldRay;
 uniform sampler2D skyTexture;
 uniform vec3 horizonColor,skyAxis;
 uniform float night,haze,layerScale;
 uniform int mode;
 uniform mat3 skyToWorld;
 uniform int correctView,skyDither;
 ${kn()}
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
 }`,jn=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Mn=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`,Nn=`
uniform sampler2D landRange;
uniform vec3 landGrid;
float landDistance(){
  if(landGrid.z<0.)return 0.;
  vec2 at=vec2(uvSky.x,mix(uvSky.y,1.-uvSky.y,landGrid.z));
  return textureLod(landRange,(floor(at*landGrid.xy)+.5)/landGrid.xy,0.).r;
}
float groundLimit(float h){
  float sea=h<-.00001?max(0.,heightASL)/-h:1.e7,land=landDistance();
  return land>0.?min(land,sea):sea;
}`,Pn=Symbol(`terrainMatte`),Fn=Object.freeze({near:750,clear:12e3,inner:24500,outer:29e3,rim:.03,ridgeStart:24e3,ridgeEnd:46e3,fadeStart:3500,fadeEnd:11200}),{near:In,clear:Ln,inner:Rn,outer:zn,rim:Bn,ridgeStart:Vn,ridgeEnd:Hn,fadeStart:Un,fadeEnd:Wn}=Fn,Gn=`
uniform vec4 terrain;
float valleyRadius(vec3 dir){
  if(dir.y>=0.)return 1.e7;
  return length(terrain.xy+dir.xz*(terrain.w/max(.00001,-dir.y)));
}
float valleyCover(float radius){
  // Seen from low down the whole rim is a few rows of pixels. Keep it at
  // least ${(Math.atan(Bn)*180/Math.PI).toFixed(1)} degrees wide, or the sky beside it bleeds into the land.
  float begin=min(${Rn}.,terrain.w/(terrain.w/${zn}.+${Bn}));
  return terrain.z*(1.-smoothstep(begin,${zn}.,radius));
}`,Kn=`
  float radius=valleyRadius(ray);
  float coverGround=valleyCover(radius);
  vec3 sky=vec3(0.);
  // The valley already supplies the air behind these clouds. The bare
  // planet integral is needed only outside it or behind an upper sheet.
  if(coverGround<1.||heightASL>sheetHeights.x)sky=skyLight(ray,h,sunCos,halfPixel);`,qn=`
  float depth=distanceSum+trans*${Ln}.*layerScale;
  // The march stops short of zero. Nothing bright may show through that.
  trans=max(0.,trans-.008)/.992;
  float background=1.;
  if(terrain.z>0.&&landDistance()>0.){
    // One encoding for all land. Towards the skyline closed cloud keeps its
    // own distance, as it does against the sky. A change of it would draw
    // the horizon or the ridges across the clouds in front.
    // Inside a cloud the eye sees closed walls close by. They keep
    // their own distance, which the receiver also reads as closed. The
    // common plane would make the depth jump along the horizon and leave a
    // line there in the history.
    float enclosed=(1.-smoothstep(1000.,2400.,depth))*(1.-smoothstep(0.,.02,trans));
    float plane=mix(min(depth,${Un}.*layerScale),${In}.*layerScale,coverGround);
    depth=mix(mix(plane,${Ln}.*layerScale,trans),min(depth,${In}.*layerScale),enclosed);
    // At the distant ridges hand back to the original depth fade. Its
    // remaining sky weight is 1 - (1 - coverGround) * fade. Only the
    // uncovered part of that weight may contain the bare planet.
    float fade=smoothstep(${Un}.,${Wn}.,depth/layerScale)*(1.-smoothstep(${Vn}.,${Hn}.,radius));
    float open=(1.-coverGround)*(1.-fade);
    if(coverGround>0.)background=open/(open+coverGround);
  }
  colour+=sky*(trans*background);`,Jn=(e,t,n,r)=>`if(trans<${e?`.997`:`.99999`}){
    float distance=distanceSum/(1.-trans);
    float airShadow=bankShade();
    // The short cloud shell saves march steps. Only the air path needs
    // the true chord to the same altitude. Reprojection keeps the original
    // depth and the ground hit stays a separate geometric edge.
    if(fairDay>0.&&heightASL<baseHeight${t?`&&bankWeight>0.`:``}){
      float slopeAir=max(.00001,h);
      float shortPath=${t?`bankDistance/bankWeight`:`distance`};
      float level=cloudLevel(shortPath,slopeAir,heightASL);
      float chord=sheetDistance(slopeAir,baseHeight+layerDepth*clamp(level,0.,1.));
      float restore=fairDay*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL));
      float extra=restore*max(0.,chord-shortPath)${t?`*min(1.,bankWeight/(1.-trans))`:``};
      // The local shadow occupies only its fraction of the longer column.
      airShadow*=distance/max(.001,distance+extra);
      distance+=extra;
    }
    ${r?`// The longer path to the real shell still ends at the land.
    float solid=landDistance();
    if(solid>0.)distance=min(distance,solid);
    `:``}float cover=smoothstep(.43,.93,cloud);
    float water=.000086*cover+.00112*bankMist;
    vec3 veil=horizonColor*vec3(.68,.75,.9);${e?`
    colour=mix(veil*(1.-trans),colour,exp(-distance*water));
    float eyeKm=max(.0005,heightASL*.001);
    float cloudKm=.001*distance;
    float above=smoothstep(.5,1.2,eyeKm);
    vec3 front=airGlow(eyeKm,h,dot(solarDir,skyAxis),sunCos,0.,cloudKm,10);
    front=airUnderDeck(front,.85*smoothstep(.5,.96,cloud),above);
    vec3 passAir=airPass(eyeKm,h,cloudKm);
    // Air in shadow sees the diffuse field. Solar in-scattering
    // vanishes at night, but the moonlit air remains.
    ${n?`if(lowerView>0.){
      // The mean light on low air comes from the bright horizon and the
      // ground as well as the zenith. The wavelength dependence of the
      // scattering is already in passAir, so blue incident light would
      // count it twice. This holds for every cloud at any distance.
      vec3 incident=mix(skyDiffuse,horizonColor,.56*lowerView);
      // The part above the deck still receives sunlight. Weight its
      // contribution by the transmission back to the eye.
      float openPath=max(0.,1.-(topHeight-heightASL)/max(1.,h*distance));
      float available=lowerView*openPath*passAir.g;
      front=mix(front,incident*(1.-passAir),airShadow*(1.-available));
      // The remote side of the curved bank can fall between probes.
      // As its green-band transmission vanishes, converge to the same
      // radiance as a clear tangent ray, including at a partial hit.
      float tangent=1.-smoothstep(.02,.085,abs(h));
      float veilWeight=lowerView*tangent*smoothstep(.40,.85,1.-passAir.g);
      front=mix(front,${r?`mix(sky,horizonColor,coverGround)`:`sky`},veilWeight);
      passAir*=1.-veilWeight;
    }else `:``}front=mix(front,skyDiffuse*(1.-passAir),airShadow);
    front+=nightAir(h,above)*(1.-passAir);
    colour=colour*passAir+front*(1.-trans);`:`
    vec3 source=mix(mix(sky,skyDiffuse,airShadow),veil,cover);
    colour=mix(source*(1.-trans),colour,exp(-distance*(clearLoss+water)));`}
  }
  `,Yn=`if(stormTiming.y>0.){
          float belly=(1.-smoothstep(.09,.62,y))*stormTiming.y;
          float heavy=belly*smoothstep(.13,2.1,lightDepth+.71*ceiling);
          radiance*=mix(vec3(1.),vec3(.39,.5,.68),heavy);
        }
        if(vortexDisc.w>0.){
          // The thick turning deck lets less light through its base.
          radiance*=mix(vec3(1.),vec3(.3,.36,.45),min(1.,vortexShade(p.xz))*(1.-smoothstep(.2,.8,y)));
        }
        if(charge>0.)radiance+=lightDischarge(p,density,y);`,Xn=(e,t)=>`if(span>0.){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=1.-.63*front;
    vec4 phaseLight=cloudPhase(mu);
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
    for(int i=0;i<${t?320:128};i++){
      if(i>=steps||trans<.008)break;
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float density=cloudDensity(p,y,filterLevel,true);
      if(density>.002){
        float mass=1.-exp(-density*stepSize*absorb);
        float solarRise=slope+distance*(mu-h*slope)/airRadius;
        vec2 probes=sunlight(p,y,solarRise,density,lightSteps>=4);
        float lightDepth=probes.x;
        float ceiling=lightSteps<4?density:probes.y;
        ${e?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        vec3 radiance=lightCloud(lightDepth,density,y,phaseLight,front,sunGain,ceiling);
        ${Yn}
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      distance+=stepSize;
    }
  }`;function Zn({volume:e,intersection:t=Mn,shadow:n=I,terrain:r=!1,curtain:i=F,column:a=N,beams:o=O,atmosphere:s=!1,layered:c=!1,forms:l=0,raised:u=l>0,panorama:d=!1,network:f=``,attenuated:p=!1,calm:m=!1,quick:h=!1}={}){let g=r&&s&&l>0&&!d,_=s&&c&&l>0,v=`
precision highp float;
varying vec2 uvSky;
${d?`uniform vec2 stripe;`:`uniform mat4 cameraBasis;
uniform float aspect,tanFov;
uniform vec2 offset;`}
uniform float jitter;
uniform vec2 pixelSize;
uniform int steps,mode,lightSteps;
uniform float sampleBudget,bow;
uniform float flashScale;
uniform vec4 discharge;${p?`
uniform vec4 formSunLoss;`:``}
${e??xt(c,u)}
${wt(c,u)}
${bn(l,!1,c,h)}
${fn(s,c)}
${l?(f?wn+f:Tn)+En(s,c):Cn}
${gn(c,u,l)}
${i}
${c?L:``}
${n}
${a}
${o}
${g?Nn+Gn:t}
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
  float scattered=(.088+.91*rho)*depth${l?`*exp(-rho*(1.15+nearby))`:``};
  float energy=charge*(.023+1.16*spread+3.89*arc)+discharge.x*(.38+6.6*arc)*spread;
  float flicker=(2.3*fork+reach)*discharge.x;
  vec3 glow=vec3(.318,.346,1.)*discharge.z*(1.37*spread+reach*1.72+fork*.79);
  return (vec3(.474,.564,1.)*(energy+flicker)+glow)*scattered*(1.+.32*height);
}
// x is the optical path towards the sun, y the density a little higher up.
// Both come out of one loop: a Direct3D driver copies the density function
// into the shader at every call, and optimising the copies takes seconds.
vec2 sunlight(vec3 p,float h,float solarRise,float density,bool roof){
  float tau=1.27*density;
  ${l?`if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)return vec2(0.);
  // An isolated form may lie entirely below the ordinary bank.
  float entry=0.;
  if(h<0.&&solarRise>.00001)entry=-h*layerDepth/solarRise;
  if(h>1.&&solarRise<-.00001)entry=(1.-h)*layerDepth/solarRise;`:``}
  float d=6.4;
  // xy advance the probe distance and zw weight the optical path in metres.
  vec4 stride=vec4(1.81,6.,.835,6.);
  float lod=.0,lodStep=.445;
  ${c?`${u?`int firstTap=0;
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
    ${u?`// Interpolate the 6.4 m probe between the primary density and
    // the 18.48 m probe. Split its 11.584 m weight in that ratio.
    // The form chord has its own integral and must not enter twice.
    tau+=7.572*density;
    extra=4.012;
    d=18.48;
    firstTap=1;`:``}
  }`:``}
  float above=0.;
  for(int i=-1;i<6;i++){
    if(i>=lightSteps)break;
    bool up=i<0;
    if(up&&!roof)continue;
    ${c&&u?`if(!up&&i<firstTap)continue;`:``}
    float probe=d*layerScale;
    vec3 at=p+skyAxis*(33.*layerScale);
    float y=h+33.*layerScale/layerDepth,detail=.83;
    if(!up){
      y=h+${l?`(entry+probe)`:`probe`}*solarRise/layerDepth;
      if(y>=1.||y<0.)break;
      at=p+sunDir*${l?`(entry+probe)`:`probe`};
      detail=float(i)*lodStep+lod;
    }
    float mass=cloudDensity(at,y,detail,!up&&${u?`i==0`:`i<2`}&&lightSteps>3);
    if(up){
      above=mass;
      continue;
    }
    tau+=mass*(d*stride.z+stride.w${c&&u?`+extra`:``});
    ${c&&u?`extra=0.;`:``}
    if(tau>${Et.stop}.)break;
    d=stride.x*d+stride.y;
  }
  // A ray just short of the cutoff picks up one more long interval.
  // Make both paths converge before the exit. At the cutoff direct
  // light is spent but the broadest order still transmits almost half.
  float opaque=fairDay*smoothstep(${Et.stop/2}.,${Et.stop}.,tau);
  return vec2(mix(${Et.extinction}*tau,1./${Et.broad},opaque),above);
}
${u?`// Uniform steps in reciprocal distance keep the first kilometres
// stable on a long horizon ray. The metric width of a cell grows
// towards the far end. One division, no extra volume taps.
float projectedStride(float depth,float unit){
  float f=depth*unit;
  return depth*f/max(.00001,1.-f);
}`:``}
vec4 trace(vec3 ray){
  float h=dot(skyAxis,ray),mu=dot(sunDir,ray),sunCos=dot(solarDir,ray);
  float halfPixel=pixelSize.y*${d?`1.570796327`:`tanFov*1.4`};
  ${s||l?``:`if(mode==0&&h< -halfPixel&&heightASL<baseHeight-90.${c?`&&showerCell.z<=0.`:``})return vec4(horizonColor,12000.);`}
  vec3 bounds=cloudRange(heightASL,h,groundLimit(h));${s?`
  // The shortened cloud shell must not project over the real planet.
  if(h<0.&&heightASL<baseHeight&&airEnd(max(.0005,heightASL*.001),h).y>.5)bounds.y=bounds.x;`:``}
  ${g?Kn:`vec3 sky=skyLight(ray,h,sunCos,halfPixel);`}
  ${c?u?`mat4 sheets=upperSky(sky,ray,h,sunCos,halfPixel);
  sky=sheets[0].rgb;`:`if(h>0.)sky=upperSky(sky,ray,h,sunCos,halfPixel)[0].rgb;`:`float iceAt=sheetDistance(h,sheetHeights.y);
  vec4 ice=highIce(ray,${u?`abs(h)`:`h`},iceAt,sunCos,sky);
  ${l?`ice.a*=smoothstep(.0,.11,cloud);`:``}
  sky=mix(sky,ice.rgb,ice.a);`}
  // Light surface mist is confined to the low exponential layer.
  // Thick fog and the night veil can also fill the whole bank.
  float bankMist=haze*max(night,smoothstep(.06,.38,haze));
  float trans=1.,distanceSum=0.;${l?`
  float bankWeight=0.,bankDistance=0.;`:``}${_?`
  // The sides still see the lower hemisphere halfway up the layer.
  // Fade out before overBank starts lighting the upper faces.
  float lowerView=layerScale>1.?fairDay*(1.-smoothstep(.60,.735,(heightASL-baseHeight)/layerDepth)):0.;`:``}
  vec3 colour=vec3(0.);
  float span=bounds.y-bounds.x;
  vec2 texel=${d?`vec2(min(uvSky.x,1.-uvSky.x),stripe.x+uvSky.y*stripe.y)/pixelSize`:`gl_FragCoord.xy`};
  vec3 rnd=fract(texel.xyx*vec3(.1031,.103,.0973));
  rnd+=dot(rnd,rnd.yzx+33.33);
  float noise=fract((rnd.x+rnd.y)*rnd.z);
  ${u?d?`// The panorama has no spatial resolve pass.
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
  float far=${c?`layerScale>1.?1.:`:``}step(1.,jitter);`:`// Scramble the first sample across rows in a layered sky. Thin, oblique
  // decks otherwise expose the interleaved pattern at a camera cut.
  float n=fract(52.9829*fract(dot(texel,vec2(.06711056,.00583715)))+jitter);${c?`
  n=fract(n+noise);`:``}`}
  ${u?`if(${l?`groundLimit(h)>0.`:`span>0.&&(cloud>0.||stormTiming.y>0.||vortexDisc.w>0.)`}){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=1.-.63*front;
    float absorb=cloudExtinction();
    vec4 phaseLight=cloudPhase(mu);
    // Keep the bank's filter continuous across the sides of each box.
    // A cut spends more samples but should preserve the physical spectrum.
    // Use the continuous footprint of the outer shell, even where an
    // empty gap opens up at the base. Close cells have tighter spacing.
    float filterSpan=bounds.z-bounds.x;
    float lateral=halfPixel*(bounds.x+filterSpan*.245);
    float focus=.94*(1.-smoothstep(0.,170.*layerScale*layerScale,bounds.x));
    float lod=log2(max(.001,max(filterSpan/(sampleBudget*14.),lateral*.57)/layerScale));
    float filterLevel=clamp(lod*.55,0.,2.77);
    filterLevel=mix(filterLevel,clamp((lod+.64)*${c?`1.19`:`.98`},0.,5.6),focus);
    float fineAtEye=.42*focus*filterLevel;
    ${c?`// Prefilter wide cells on grazing rays. A single bank footprint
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
    // Towards the horizon give some of the near cells to the far end. The
    // last ones would otherwise be longer than a cloud and cut it in slabs.
    float anchor=mix(7550.,16000.,smoothstep(12000.,30000.,span))+.58*bounds.x;
    float reach=span*(1.+3.*smoothstep(1000.,3800.,span));
    float endRange=max(span,clamp(reach,0.,40000.));
    float unit=endRange/((anchor+endRange)*anchor*float(steps));
    ${l&&c?`// Keep the underside lighting on the climb. The upper faces
    // come into view across the last quarter of the bank.
    float overBank=smoothstep(topHeight-.25*layerDepth,topHeight,heightASL);
    // Looking down, forward scatter also carries light up from
    // below a self-shadowed fold. Ease in over six degrees at the horizon.
    float groundView=.88*overBank*smoothstep(0.,.1045,-h);
    float bankDepth=0.,bankSun=1.,bankSky=1.;`:``}
    ${l?Sn(l,c):`float start=bounds.x,width=span;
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
    for(int i=0;i<${d?320:128};i++){
      if(i>=countHere||trans<.008)break;`}
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float level=filterLevel-fineAtEye*max(0.,1.-distance*.00076/layerScale);
      ${c?`level=max(level,focus*.5*log2(max(1.,(distance-bounds.x)*cone)));
      // In an elevated field a single ray can run to the horizon.
      // Limit its near filter by distance to this sample, especially
      // while crossing the outer shell in a climb.
      if(layerScale>1.)level=min(level,max(.72,log2(1.54+distance*.00131/layerScale))+grazing);`:``}
      ${l?`float bankDensity=0.;
      if(inBank)bankDensity=cloudDensity(p,y,level,true);${c&&!h?`
      // A dense cell over 1.44 optical depths can hide its whole leading
      // edge between two probes. Replay only this interval and the last
      // empty one, before committing any extinction. The cap prevents a
      // retry from splitting again. Resume at the original cell boundary.
      if(stepSize*bankDetail>32.*layerScale){
        if(bankDensity>.002){
          bankLeft=stepSize+dryWidth;
          frontEdge-=bankLeft;
          fineStride=min(32.*layerScale,.25*stepSize);
          dryWidth=0.;
          continue;
        }
        dryWidth=stepSize;
      }`:``}
      float formDensity=local.x*${Ie}/absorb;
      float density=bankDensity+formDensity;`:`float density=cloudDensity(p,y,level,true);`}
      if(${l?`!inBank||`:``}density>.002){
        float mass=${l?`!inBank?formMass:`:``}1.-exp(-density*stepSize*absorb);
        // A form group always gets a fresh light probe. The bank may
        // share probes in the opaque tail, within the same span.
        ${l?`float profile=local.y/max(.000001,local.x);
        if(!inBank||trans>.25||distance-litAt>38.||(local.x>0.&&abs(sampledLight.a-profile)>.13)){`:`if(trans>.25||distance-litAt>38.){`}
          ${l?`float roomLight=1.;`:``}
          float solarRise=slope+distance*(mu-h*slope)/airRadius;
          bool roof=lightSteps>=4${l?`&&inBank`:``};
          vec2 probes=sunlight(p,y,solarRise,${l?`bankDensity`:`density`},roof);
          lightDepth=probes.x;
          if(roof)ceiling=probes.y;
          ${l?`else ceiling=bankDensity;`:``}
          ${l?`vec4 formSun=formLighting(p,distance*halfPixel,nearby,centreWater);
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
          ${c?`if(inBank){
            // Separate self-shadow from the penumbra cast by a placement.
            bankDepth=lightDepth+(1.-overBank)*formSun.r;
            bankSun=mix(1.,smoothstep(0.,1.,formSun.b),overBank);
            bankSky=bankSun*(1.-groundView*smoothstep(2.,7.,bankDepth));${_?`
            // From below the exposed sides still see the ground and
            // neighbouring clouds when their own column hides the sun.
            if(lowerView>0.)bankSky*=1.-.66*lowerView*smoothstep(1.,6.,bankDepth);`:``}
          }`:``}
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
            ${p?`// The same density weights as the medium mixture. Shield
            // folds more than exposed caps; leave sky fill and bank light alone.
            float loss=dot(centreWater,formSunLoss)/local.x;
            float gain=sunGain*(1.-loss*(1.-.5*formSun.g));
            `:``}sampledLight=vec4(lightForm(p,physical,formSun,mu,phaseLight.x,slope,h,${p?`gain`:`sunGain`}${_?`,lowerView`:``}),profile);
            sampledLight.rgb*=mix(vec3(.8,.92,1.1)*roomLight,vec3(roomLight),smoothstep(.1,.8,roomLight));
          }`:``}
          litAt=distance;
        }
        ${l?``:`if(lightSteps<4)ceiling=density;`}
        ${l?`float fraction=formDensity/density;
        // Placed volumes already use real distances.
        float bankMass=trans*mass*(1.-fraction);
        bankWeight+=bankMass;
        bankDistance+=bankMass*distance;
        if(!inBank)ceiling=0.;
        ceiling=clamp(ceiling,0.,1.);`:``}
        ${c?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        ${l?`vec3 radiance=vec3(0.);
        if(bankDensity>.0)radiance=${c?`lightCloud(bankDepth,bankDensity,y,phaseLight,front,sunGain*bankSun,ceiling,bankSky)`:`lightCloud(lightDepth,bankDensity,y,phaseLight,front,sunGain,ceiling)`};
        if(local.x>.0){
          radiance=mix(radiance,sampledLight.rgb,fraction);
          y=clamp(mix(y,profile,fraction),0.,1.);
        }`:`vec3 radiance=lightCloud(lightDepth,density,y,phaseLight,front,sunGain,ceiling);`}
        ${l&&c?`// Applying a sheet to every contribution behind it, including
        // the sky, gives the same weights as splitting the integral there.
        if(distance>sheets[3].x){
          vec4 sheet=sheets[1];
          if(distance>sheets[3].y)sheet=sheets[2];
          radiance=radiance*sheet.a+sheet.rgb;
        }`:l?`if(distance>iceAt)radiance=mix(radiance,ice.rgb,ice.a);`:``}
        ${Yn}
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      ${l?``:`if(layerScale>1.){
        start+=stepSize;
        if(start>=bounds.y)break;
        stepSize=min(bounds.y-start,projectedStride(anchor+(start-bounds.x),unit));
        distance=start+stepSize*phase;
      }else{
        distance+=stepSize+phase*growth;
        stepSize+=growth;
      }`}
    }
    ${l?`}`:``}
  }`:Xn(c,d)}
  ${l||!u?``:c?`// The entire ordinary bank lies below the sheets.
  if(heightASL>sheetHeights.x&&h<0.)colour=colour*sheets[2].a+sheets[2].rgb*(1.-trans);`:`if(heightASL>sheetHeights.y&&h<0.)colour=mix(colour,ice.rgb*(1.-trans),ice.a);`}
  ${Jn(s,l,_,g)}${g?qn:`colour+=sky*trans;`}
  ${l?`// Shreds blur the disc before thicker cloud leaves only its glow.
  // A wider image of the same light is dimmer.
  float smear=.0105*(1.-smoothstep(.45,.98,trans));
  float seen=smoothstep(.12,.7,trans)*pow(${Tt}/(${Tt}+smear),2.);
  float disk=glint(sunCos,${Tt},max(.00053,halfPixel)+smear);`:`float seen=smoothstep(.011,.09,trans);
  float disk=glint(sunCos,${Tt},max(.00053,halfPixel));`}
  vec3 core=beamColour();
  colour+=core*disk*sunPower()*21.*trans*seen${c?`*exp(-5.3*midCover)`:``};
  ${c?`if(showerCell.z<=0.)`:``}colour=showerLight(colour,ray,h,sunCos,bounds.x,trans);
  // The unbroken solar column is already in the sky integral.
  if(heightASL<baseHeight&&span>0.&&cloud>.06){
    float roof=${c?`distanceSum+trans*bounds.y`:`bounds.x`};
    // Ordinary open sky already includes direct aerosol scattering.
    // The localised shaft model also traces beams through dry slots.
    float receiver=cloudPath>0.?1.:1.-trans;
    if(receiver>.001)colour+=sunWindow(origin,ray,roof,mu)*smoothstep(.06,.42,cloud)*receiver;
  }
  // A ground hit is a geometric edge. The height-aware solver already
  // stops at the planet. Filter the flat fallback over one pixel only.
  float aerial=${s?`0.`:`(1.-smoothstep(-halfPixel,halfPixel,h))*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL))`};
  ${l?`aerial*=trans;`:``}
  // The storm is viewed through the same low, wet valley as the distant
  // terrain. Integrate two exponential layers up to open sky. At grazing
  // angles the curvature of the atmosphere limits the effective path.
  float height=max(0.,heightASL-12.);
  float wetColumn=(.070*rainfall+.109*snowfall)*exp(-height/118.);
  float fogColumn=.315*haze*exp(-height/9.);
  float lowAir=wetColumn*inversesqrt(max(h,0.)*max(h,0.)+.0032)
    +fogColumn*inversesqrt(max(h,0.)*max(h,0.)+.00026);
  aerial=1.-(1.-aerial)*exp(-lowAir);
  colour=mix(colour,horizonColor,max(aerial,bankMist*.71));
  float droplets=1.;
  ${c?`if(showerCell.z>0.){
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
  if(bow>.001&&sunCos<${c?`-.57&&h>-.075`:`-.69&&h>.0`}){
    float radius=acos(clamp(-sunCos,.0,1.));
    vec3 channel=(vec3(.736,.719,.701)-radius)*${c?`58.`:`69.`};
    vec3 spectrum=exp(-channel*channel);
    vec2 drops=cloudGrain((origin+ray*1050.+flow)*.00046,1.4);
    float column=.54+.53*smoothstep(.22,.62,drops.g);
    float visible=smoothstep(${c?`-.056,.014`:`0.,.072`},h)*bow*column*droplets${c?`*.66`:``};
    float inner=1.-smoothstep(.684,.734,radius);
    colour+=visible*(spectrum*vec3(.24,.182,.194)+vec3(.035,.035,.038)*inner);
    ${c?`vec3 outer=(vec3(.876,.903,.929)-radius)*44.;
    colour+=visible*exp(-outer*outer)*vec3(.027,.021,.022);`:``}
  }
  if(mode==1)colour=vec3(1.-trans);
  if(mode==2)colour=vec3(weatherAt(origin+ray*800.+flow));
  // A grazing ray through a raised bank may exceed the finite range
  // of the reflection and history targets' half-float depth channel.
  ${g?`depth=min(65504.,depth);`:`float depth=min(65504.,distanceSum+trans*12000.*layerScale);`}
  return vec4(max(colour,vec3(0.)),depth);
}
${d?kn(!0)+`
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
}`}`;return m?$n(v):v}var Qn=[`charge`,`discharge`,`bow`,`mode`,`rainfall`,`snowfall`,`rainFront`,`greenCast`,`showerCell`,`stormAxis`,`stormTiming`,`vortexDisc`,`vortexTurn`];function $n(e){let t=[];return e.replace(/uniform (int|float|vec4) ([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>!Qn.includes(e));if(a.length===i.length)return e;for(let e of i)a.includes(e)||t.push(`const ${n} ${e}=${n===`int`?`0`:n===`float`?`0.`:e===`vortexDisc`?`vec4(0.,0.,1.,0.)`:`vec4(0.)`};`);return a.length?`uniform ${n} ${a.join(`,`)};`:``}).replace(/(float cloudDensity\(vec3 p,float h,float level,bool fine\)\{)[\s\S]*?\n\}/,`$1
  return cloudVolume(p,h,level,fine,0.);
}`).replace(`varying vec2 uvSky;
`,e=>e+t.join(`
`)+`
`)}var er=e=>Qn.every(t=>{let n=e[t]?.value??0;return t===`stormAxis`||t===`vortexTurn`?!0:t===`stormTiming`?n.y===0:t===`vortexDisc`?n.w===0:t===`showerCell`?n.z===0:n.isVector4?n.lengthSq()===0:n===0}),tr=Zn(),nr=128;function rr(e,t,n,r,i){let a=[],o=[],s=[],c,l=(e,t,n,r,i,a)=>(a?nr:0)+t*16+(i?8:0)+(r?4:0)+(e?2:0)+ +!!n;function u(e,t,n,a,o,s=!1){return{pass:i+(e?`Layers`:``)+(t?`Forms`+t:o?`Raised`:``)+(n?`Attenuated`:``)+(a?`Calm`:``)+(s?`Quick`:``),source:r(e,t,n,a,o,s)}}function d(e,r,i,o,s,c){let d=l(e,r,i,o,s,c);if(!a[d]){let l=u(e,r,i,o,s,c);a[d]=t(n,l.source,jn,l.pass)}return a[d]}return{describe:u,compile(e,t,n,r,i,a=t>0,u=!1){let p=l(e,t,n,r,a,u);return o[p]??=(async()=>{let o=d(e,t,n,r,a,u);if(o!==c){let e=new f;e.add(o),await i(e)}s[p]=!0})().catch(e=>{throw o[p]=null,e})},select(t,n=0,r=!1,i=!1,o=n>0){let u=l(t,n,r,i,o),f=!s[u]&&s[u+nr]?a[u+nr]:d(t,n,r,i,o);c!==f&&(c?.removeFromParent(),e.add(f),c=f)},dispose(){for(let e of a)e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose())}}}var ir=1344,ar=(e,t=0,n=!1,r=!1,i=t>0)=>`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${t?`uniform float shadeWidth;`:``}
${xt(e,i)}
${wt(e,i)}
${bn(t,!0)}
${R(e)}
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
}`;function or(e,{makePass:t,target:a}){let s=a({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:_,minFilter:x}),c=new f,l=new r(-1,1,1,-1,0,1),d=new n,p=new n,m=new n,h=new n,g=new n,v=new u,y=new i(0,0,0,0),S=new i(0,0,0,0),C=new i(0,0,0,0),w={cloudShadeMap:{value:s.texture},cloudAxisU:{value:new n},cloudAxisV:{value:new n},cloudCentre:{value:m},cloudStrength:{value:0},cloudAir:{value:new b},cloudPath:{value:0}},T={value:16},E={value:2*ir},D=new n,O=rr(c,t,{...e,sunAcross:{value:d},sunVertical:{value:p},shadeTaps:T,shadeWidth:E},ar,`shadow`),k=0,A=0,j=0,M=0,N=0,P=0,F=-1,I=null,L=null;return{uniforms:w,describe:O.describe,target:s,compile:O.compile,invalidate(){I=null},release(){s.dispose(),I=null},draw(t,n,r=0,i=r>0){let a=n===`high`?384:n===`low`?144:256,{origin:u,sunDir:f,skyAxis:_,cloud:b,flow:x,clock:R,snowfall:z,night:B,rainFront:ee}=e;k++;let V=e.lightMix.value;w.cloudStrength.value=(1-B.value)*V.x*(.765+.099*b.value)+B.value*V.y*.46;let H=e.sunset.value,te=V.x*(1-B.value)*(1-.96*e.rainfall.value)*(1-.65*z.value)*(1-e.haze.value)*(1-.61*o.smoothstep(b.value,.55,.95));if(w.cloudAir.value.copy(e.cloudBeam.value).multiplyScalar(.8*te),w.cloudPath.value=0,e.strata.value.w){let t=e.drySlot.value.z>0,n=e.strata.value.z*o.smoothstep(b.value,.42,.71),r=t?(.23+4.22*n*n)*(1-.967*H*H):.21;w.cloudPath.value=89e-5+.001*e.haze.value,w.cloudAir.value.multiplyScalar(2.8*r*Math.exp(-2.36*e.midCover.value))}if(e.stormTiming?.value.y>0){let t=e.stormTiming.value.x,n=o.smoothstep(t,20,22.5)-o.smoothstep(t,24,28);w.cloudAir.value.multiplyScalar(1+1.9*n)}if(A&&s.width===a&&I===e.cloudNoise.value&&L===e.weatherFieldMap.value&&(e.showerCell.value.z<=0||v.distanceToSquared(e.groundWind.value)<4e-4)&&(!e.vortexDisc||Math.hypot(C.x-e.vortexDisc.value.x,C.y-e.vortexDisc.value.y,C.z-e.vortexDisc.value.z)<6&&Math.abs(C.w-e.vortexDisc.value.w)<.02)&&(!e.stormTiming||y.equals(e.stormTiming.value)&&S.equals(e.stormAxis.value))&&Math.abs(ee.value-N)<.009&&Math.abs(b.value-j)<.006&&Math.abs(M-z.value)<.02&&Math.abs(P-H)<.009&&h.distanceToSquared(f.value)<3e-6&&g.distanceToSquared(x.value)<.52&&m.distanceToSquared(u.value)<.56&&Math.abs(R.value-F)<.185)return;P=H,v.copy(e.groundWind.value),e.vortexDisc&&C.copy(e.vortexDisc.value),e.stormTiming&&(y.copy(e.stormTiming.value),S.copy(e.stormAxis.value)),m.copy(u.value),h.copy(f.value),d.crossVectors(_.value,h),d.lengthSq()<1e-6&&d.set(+(Math.abs(h.x)<.75),0,Math.abs(h.x)<.75?0:1).projectOnPlane(h),d.normalize(),p.crossVectors(h,d).normalize();let U=ir;for(let t=0;t<r;t++){let n=e[`formCentre`+t].value,r=e[`formScale`+t].value;D.set(n.x,n.y,n.z).sub(m);let i=Math.max(Math.abs(D.dot(d)),Math.abs(D.dot(p))),a=.5*Math.hypot(1/r.x,1/r.y,1/r.z);U=Math.max(U,(i+a)/.85)}E.value=2*U;let ne=1/E.value;w.cloudAxisU.value.copy(d).multiplyScalar(ne),w.cloudAxisV.value.copy(p).multiplyScalar(ne);let W=1-o.smoothstep(Math.abs(h.dot(_.value)),.07,.42);T.value=n===`high`?26+Math.round(6*W):n===`low`?10+Math.round(4*W):17+Math.round(10*W),g.copy(x.value),j=b.value,F=R.value,M=z.value,N=ee.value,s.setSize(a,a),O.select(e.strata.value.w>0,r,!1,!1,i),t.setRenderTarget(s),t.render(c,l),A++,I=e.cloudNoise.value,L=e.weatherFieldMap.value},stats:()=>({width:s.width,taps:T.value,frames:k,writes:A}),dispose(){O.dispose(),s.dispose()}}}var sr=`
precision highp float;
varying vec2 uvSky;
uniform sampler2D presentFrame,previousFrame;
uniform mat3 toPrevious,previousBasis;
uniform int scaledView;
uniform vec3 moved;
uniform vec2 oldLens,pixelSize,offset,scale;
uniform vec4 oldOffset;
uniform float retention,cloud,tracking,settle,wide,raised,soft;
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
  // Inside a cloud every ray is random and nothing has an outline.
  if(soft>0.){
    vec4 round=enlarged(p)*.2;
    for(int k=0;k<8;k++){
      float a=float(k)*.7853982+.39;
      round+=.1*tap(p+pixelSize*(k%2==0?1.9:3.7)*vec2(cos(a),sin(a)));
    }
    now=mix(now,round,soft);
    filtered=mix(filtered,now,soft);
    s0=mix(s0,enlarged(p+ds*2.),soft);s1=mix(s1,enlarged(p+vec2(-ds.x,ds.y)*2.),soft);
    s2=mix(s2,enlarged(p-ds*2.),soft);s3=mix(s3,enlarged(p+vec2(ds.x,-ds.y)*2.),soft);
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
  if(max(tracking,soft)>0.){
    float change=abs(history.a-now.a)/max(1.,max(now.a,history.a));
    reuse*=1.-max(.72*tracking,.5*soft)*smoothstep(.055,.4,change);
  }
  // Where a flash or a new edge leaves no history, hide the strata.
  float bare=bank*(1.-smoothstep(.3,.66,reuse));
  if(bare>0.)now.rgb=mix(now.rgb,enlarged(p).rgb,bare);
  float depth=mix(now.a,history.a,clamp(reuse,0.,.77));
  gl_FragColor=vec4(mix(now.rgb,limited,reuse),depth);
}`;function cr(e=0){let t={index:0,count:1},r=null,s=0,c=!1,l=Math.max(1,Math.round(e*.618)),d=(e,t)=>t?d(t,e%t):e;for(;d(l,e)>1;)l++;let f=new m,p=new m,h=new m,g=0,_=0,v=!1,y=new m,x=new b,S=new n,C=new n,w=new n,T=new u,E=new n,D=new n,O=new i(0,0,0,0),k=new u,A=new u,j=new i(0,0,0,0),M=new i(0,0,0,0),N=new i(0,0,0,0),P=new i(0,0,0,0),F=new a,I=new n,L=new a,R=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],z={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:F},oldLens:{value:T},oldOffset:{value:O},moved:{value:I},previousBasis:{value:new a},scaledView:{value:0},retention:{value:0},tracking:{value:0},settle:{value:0},wide:{value:0},raised:{value:0},soft:{value:0},scale:{value:new u(1,1)}},B={first:0,reused:0,stationary:0,settling:0,traced:[0,0]},ee=-1,V=0,H=-1,te,U,ne,W,re,G,K,q,J,ie,ae;function Y(n,i,a,u,d,m=!1){let b=ae===d&&te===i.cloudNoise.value&&U===i.weatherFieldMap.value&&H===i.mode.value,Y=i.showerCell?.value.z>0?A.distanceTo(i.groundWind.value):0,oe=i.clock.value-ee,se=b?Math.max(S.distanceTo(i.sunDir.value),k.distanceTo(i.lightMix.value),Math.abs(i.cloud.value-ne),Math.abs(i.night.value-re),Math.abs(i.sunset.value-G),Math.abs(i.haze.value-W),Math.min((i.flashScale?.value??1)>1?.05:1,Math.abs((i.charge?.value??0)-g)*.8),Math.abs(i.rainfall.value-K),Math.abs(i.snowfall.value-q),Math.abs((i.bow?.value??0)-_),Math.abs(i.rainFront.value-J),Math.abs(i.airSpeed.value-ie)*.25,Y*.15):1/0,ce=n.projectionMatrix.elements,X=y.elements,Z=Math.max(Math.abs(ce[8]-X[8]),Math.abs(ce[9]-X[9]),Math.abs(ce[1]-X[1]),Math.abs(ce[4]-X[4]));if(b&&oe===0&&se===0&&(!i.stormTiming||j.equals(i.stormTiming.value)&&M.equals(i.stormAxis.value))&&(!i.vortexDisc||N.equals(i.vortexDisc.value)&&P.equals(i.vortexTurn.value))&&w.equals(i.flow.value)&&x.equals(i.horizonColor.value)&&n.matrixWorld.equals(h)&&Z<1e-12&&Math.abs(ce[0]-X[0])<1e-12&&Math.abs(ce[5]-X[5])<1e-12&&(!m||e&&H===0)){if(m&&(s=0,c=!1),c&&t.index+1<t.count)return t.index++,B.settling--,`settle`;if(c=!1,s>=e||H!==0)return B.settling=0,B.stationary++,`hold`;t.index=0,t.count=Math.max(1,Math.min(8,Math.round(a*u/21e4))),c=!0;let n=++s;return B.settling=(e-n+1)*t.count-1,i.offset.value.set((.5+n*.7548776662)%1-.5,(.5+n*.569840291)%1-.5),i.jitter.value=1+n*l%e/e,z.settle.value=n,z.retention.value=z.tracking.value=0,i.pixelSize.value.set(1/a,1/u),z.scale.value.set(1,1),B.traced[0]=a,B.traced[1]=u,`settle`}s=0,c=!1,B.settling=e,t.index=0,t.count=1,z.wide.value=(i.layerScale?.value??1)>1?.75:0,z.settle.value=0,D.setFromMatrixColumn(n.matrixWorld,2),n.scaled&&D.normalize();let le=C.distanceToSquared(i.origin.value),ue=6+12*((i.layerScale?.value??1)-1),de=b&&H===0&&oe>0&&oe<.19&&se<.058&&w.distanceToSquared(i.flow.value)<9&&le<ue*ue&&D.dot(E)>.925&&Z<.25&&Math.abs(ce[5]/X[5]-1)<.13&&Math.abs(ce[0]/X[0]-1)<.13;if(de){L.setFromMatrix4(p),f.multiplyMatrices(p,n.matrixWorld),F.setFromMatrix4(f),n.asymmetric&&F.multiply(n.rayBasis);let e=F.elements;for(let t=0;t<3;t++)e[t]/=ce[0],e[3+t]/=ce[5];T.set(X[0]*.5,X[5]*.5),O.set(X[8]*.5,X[9]*.5,X[4]*.5,X[1]*.5),z.scaledView.value=+!!v,v&&z.previousBasis.value.setFromMatrix4(h),I.copy(i.origin.value).sub(C).add(i.flow.value).sub(w).applyMatrix3(L),z.retention.value=Math.max(.56,.928-se*3.1-oe*.43-.11*o.smoothstep(le,36,900)),i.offset.value.fromArray(R[V%4]),V++,i.jitter.value=V*.61803398875%1,B.reused++}else V=0,z.retention.value=0,i.offset.value.set(0,0),i.jitter.value=e?1e-5:0,B.first++;let fe=de&&le>=36;z.tracking.value=fe?o.smoothstep(le,36,103):0;let pe=de?r??(fe?.6:.5):e&&i.mode.value===0?.6:1,me=Math.ceil(a*pe),he=Math.ceil(u*pe);return i.pixelSize.value.set(1/me,1/he),z.scale.value.set(me/a,he/u),B.traced[0]=me,B.traced[1]=he,de?fe&&r===null?`rapid`:`motion`:`first`}function oe(e,t,n){C.copy(t.origin.value),S.copy(t.sunDir.value),w.copy(t.flow.value),k.copy(t.lightMix.value),t.groundWind&&A.copy(t.groundWind.value),p.copy(e.matrixWorldInverse),E.copy(D),v=e.scaled,h.copy(e.matrixWorld),y.copy(e.projectionMatrix),x.copy(t.horizonColor.value),g=t.charge?.value??0,_=t.bow?.value??0,t.vortexDisc&&(N.copy(t.vortexDisc.value),P.copy(t.vortexTurn.value)),t.stormTiming&&(j.copy(t.stormTiming.value),M.copy(t.stormAxis.value)),ee=t.clock.value,H=t.mode.value,te=t.cloudNoise.value,U=t.weatherFieldMap.value,ne=t.cloud.value,W=t.haze.value,re=t.night.value,G=t.sunset.value,K=t.rainfall.value,q=t.snowfall.value,J=t.rainFront.value,ie=t.airSpeed.value,ae=n}return{resolve:z,stats:B,strip:t,prepare:Y,save:oe,set scale(e){r=e},invalidate:()=>{ae=void 0}}}function lr(e,t){if(!Number.isSafeInteger(e)||e<=0)throw RangeError(`${t} must be a positive safe integer`)}function ur(e,t,n,r,i){let a=Math.max(n,r,i),o=t*4;if(a===0){e[o]=0,e[o+1]=0,e[o+2]=0,e[o+3]=0;return}let s=Math.floor(Math.log2(a))+1,c=2**s;a>=c?s++:a<c/2&&s--,s=Math.max(-127,Math.min(127,s));let l=2**(8-s);e[o]=Math.min(255,Math.floor(n*l)),e[o+1]=Math.min(255,Math.floor(r*l)),e[o+2]=Math.min(255,Math.floor(i*l)),e[o+3]=s+128}function dr(e,t,n,r){let i=e[n*4+t],a=n+1,o=Math.min(r,n+127);for(;a<o&&e[a*4+t]===i;)a++;return a-n}function fr(e,t,n,r,i){let a=0;for(;a<n;){let o=dr(e,t,a,n);if(o>=4){r[i++]=128+o,r[i++]=e[a*4+t],a+=o;continue}let s=a;for(a+=o;a<n&&a-s<128;){let r=dr(e,t,a,n);if(r>=4)break;let i=Math.min(r,128-(a-s));if(a+=i,i<r)break}let c=a-s;r[i++]=c;for(let n=s;n<a;n++)r[i++]=e[n*4+t]}return i}function pr(e,t,n,r){let i=new Uint8Array(t*4);for(let a=0;a<t;a++){let t=r+a*n;ur(i,a,Math.max(0,e[t]),Math.max(0,e[t+1]),Math.max(0,e[t+2]))}if(t<8||t>32767)return i;let a=4+4*(t+Math.ceil(t/128)),o=new Uint8Array(a);o[0]=2,o[1]=2,o[2]=t>>8,o[3]=t&255;let s=4;for(let e=0;e<4;e++)s=fr(i,e,t,o,s);return s===o.length?o:o.slice(0,s)}function mr(e,t){if(lr(e,`width`),lr(t,`height`),!Number.isSafeInteger(e*4))throw RangeError(`width is too large`);let n=`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${t} +X ${e}\n`,r=new TextEncoder().encode(n),i=[],a=0,o=r.length,s;return{writeRow(n,r=4,c=0){if(s)throw TypeError(`cannot write after finish()`);if(a>=t)throw RangeError(`all image rows have already been written`);if(!(n instanceof Float32Array))throw TypeError(`row must be a Float32Array`);if(r!==3&&r!==4)throw RangeError(`stride must be 3 or 4`);if(!Number.isSafeInteger(c)||c<0)throw RangeError(`offset must be a non-negative safe integer`);let l=c+e*r-1;if(!Number.isSafeInteger(l)||l>=n.length)throw RangeError(`row does not contain enough RGB components`);for(let t=0;t<e;t++){let e=c+t*r;if(!Number.isFinite(n[e])||!Number.isFinite(n[e+1])||!Number.isFinite(n[e+2]))throw RangeError(`row RGB components must be finite`)}let u=pr(n,e,r,c);i.push(u),o+=u.length,a++},finish(){if(s)return s;if(a!==t)throw RangeError(`expected ${t} rows, received ${a}`);s=new Uint8Array(o),s.set(r);let e=r.length;for(let t of i)s.set(t,e),e+=t.length;return i.length=0,s}}}function hr(e,t,n){let r={};for(let[i,{value:a}]of Object.entries(t))if(i.startsWith(`form`)&&a?.isTexture){if(!n.has(a)){let t=a.clone();t.wrapR=a.wrapR;let r=a.image;t.source=new l(i===`formLightGrid`?{...r,data:r.data.slice()}:r),i===`formNoise`&&(t.generateMipmaps=!0,e.isWebGLRenderer&&te(e,t)),t.needsUpdate=!0,n.set(a,t)}r[i]={value:n.get(a)}}else r[i]={value:a?.isTexture?a:a?.clone?.()??a};return r}async function gr(e,t,{width:n,forms:i,raised:a=i>0,atmosphere:o,settings:s,makePass:c,target:l,offscreen:d,disposed:p,network:m}){let h=n/2,g=32768/n,_=mr(n,h),v=e.isWebGLRenderer?new Float32Array(4*g*n):null,y=new r(-1,1,1,-1,0,1),b=new f,x=new Map,C,T,E;try{let r=hr(e,t,x),f=r.strata.value.w>0;r.stripe={value:new u(0,g/h)},r.pixelSize.value.set(1/n,1/h),r.steps.value=s.steps*4,r.sampleBudget.value=s.steps,r.lightSteps.value=s.lights,r.jitter.value=r.mode.value=0,C=or(r,{makePass:c,target:l}),Object.assign(r,C.uniforms),T=c(r,Zn({atmosphere:o,layered:f,forms:i,raised:a,panorama:!0,network:m}),jn,`panorama`+(o?`Air`:``)+(f?`Layers`:``)+i+(a&&!i?`Raised`:``)+(m?`Neural`:``)),T.material.toneMapped=!1,b.add(T),E=l({type:S,minFilter:w,magFilter:w,depthBuffer:!1,stencilBuffer:!1}),E.setSize(n,g);for(let t=0;t<h;t+=g){r.stripe.value.x=t/h;let o=await d(()=>(t===0&&C.draw(e,`high`,i,a),e.setRenderTarget(E),e.render(b,y),v?e.readRenderTargetPixelsAsync(E,0,0,n,g,v):e.readRenderTargetPixelsAsync(E,0,0,n,g)));if(p())throw Error(`Sky disposed during export`);if(!(o instanceof Float32Array)||o.length!==n*g*4)throw Error(`Expected linear RGBA float pixels from sky export`);for(let e=0;e<g;e++)_.writeRow(o,4,e*n*4)}return _.finish()}finally{T?.geometry.dispose(),T?.material.dispose(),E?.dispose(),C?.dispose();for(let e of x.values())e.dispose()}}var _r={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function vr(t,n,r=jn){let i=new e({depthWrite:!1,depthTest:!1,uniforms:t,vertexShader:r,fragmentShader:n}),a=new g(new h(2,2),i);return a.frustumCulled=!1,a}function yr(e,t){let n=vr({},Zn(t)),i=new f,a=br({type:c,depthBuffer:!1});i.add(n);let o=e.getRenderTarget();e.setRenderTarget(a);let s=e.compileAsync(i,new r(-1,1,1,-1,0,1));return e.setRenderTarget(o),{ready:s,dispose(){n.geometry.dispose(),n.material.dispose(),a.dispose()}}}var br=e=>new p(1,1,e);function xr(e){let t=new i,n=new i,r=new i,a=new i,o,s,c,l;function u(i){if(o=s=c=!1,l=e.getScissorTest?.()??!1,!e.isWebGLRenderer){l&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(a),o=!a.equals(i?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=i?.scissor??a.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();s=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(i&&l!==i.scissorTest){let t=e.getContext();c=t.isEnabled(t.SCISSOR_TEST)===l}}function d(){o&&e.setViewport(t),s&&e.setScissor(n),(c||!e.isWebGLRenderer&&l)&&e.setScissorTest(l)}return function(t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),a=e.xr.enabled,o=e.getMRT?.();u(n),e.xr.enabled=!1;try{return o&&e.setMRT(null),t()}finally{e.xr.enabled=a,o&&e.setMRT(o),e.setRenderTarget(n,r,i),d()}}}async function Sr(e,t,s,l,d,p=null,h=null,g=[],_=``,v=0,y=!1){let x=p?.makePass??vr,S=()=>(p?.target??br)({type:c,depthBuffer:!1,stencilBuffer:!1}),C=ft(d),w=rn(d),T=new b,E=new b().fromArray(Dt);p||te(s,C.volume.value);let D={broadBeam:{value:new b},baseBeam:{value:new b},crestBeam:{value:new b},airColumn:{value:new a},returnDepth:{value:new n},bankScreen:{value:new i},aerosolReturn:{value:new n},midPaths:{value:new a},icePaths:{value:new a},cloudBeam:{value:new b},middleBeam:{value:new b},iceBeam:{value:new b},skyDiffuse:{value:new b},groundAlbedo:{value:d.groundAlbedo},fairDay:{value:0},aureole:{value:310},sheetDepth:{value:0},clearLoss:{value:new n},airGain:{value:1},airNight:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:l.sunDir,moonDir:{value:new n(.45,.65,-.5).normalize()},lightMix:{value:new u(1,0)},...l,weatherFieldMap:{value:C.coverage},cloudNoise:C.volume,daylightAir:C.daylight,origin:{value:new n},skyAxis:{value:new n},heightASL:{value:0},updraft:{value:new n},cameraBasis:{value:new m},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new u},offset:{value:new u}},O=lt(D,g,s);g.length&&await O.initialize();let k=or(D,{makePass:x,target:p?.target??br});Object.assign(D,k.uniforms);let A=S(),j=new f,M=new r(-1,1,1,-1,0,1),N=rr(j,x,D,(e,t,n,r,i,a)=>!e&&!h&&!t&&!r&&!i?tr:Zn({atmosphere:!!h,layered:e,forms:t,raised:i,network:_,attenuated:n,calm:r,quick:a,terrain:!!l.terrain}),(h?`traceAir`:`trace`)+(_?`Neural`:``));if(p){let e=g.length,t=e>0,n=[{pass:`resolve`,source:sr},{pass:`display`,source:An},k.describe(!1,e,!1,!1,t),N.describe(!1,e,g.some(e=>e.sunLoss>0),y,t)];h&&n.push({pass:`air`,source:pe}),await p.prepare(n),await re()}let P=h&&await de(h,{makePass:x,target:p?.target??br,uniforms:D,vertex:`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`});P&&Object.assign(D,P.uniforms);let F=cr(v),I=new f,L=x({...F.resolve,pixelSize:D.pixelSize,offset:D.offset,cloud:D.cloud},sr,jn,`resolve`);I.add(L);let R=S(),z=S();F.resolve.presentFrame.value=A.texture;let B=Dn(),ee={skyTexture:{value:A.texture},toSky:B.projection,waterHorizon:D.horizonColor},V=()=>O.count>0||D.layerScale.value>1||D.greenCast.value>0,H={value:0};p&&await re();let U=x({skyDither:H,...ee,toSky:B.screen,skyToWorld:B.skyToWorld,correctView:B.correctView,aspect:D.aspect,tanFov:D.tanFov,horizonColor:D.horizonColor,night:D.night,haze:D.haze,mode:D.mode,layerScale:D.layerScale,skyAxis:D.skyAxis},An,On,`display`),ne=U.onBeforeRender;U.onBeforeRender=function(){let e=s.getRenderTarget(),t=p?(!e||e.isPostProcessingRenderTarget)&&!s.getOutputRenderTarget?.():!e;H.value=t&&V()?p?2:1:0,ne.apply(this,arguments)},U.name=`AllWeatherJS · Sky`,U.renderOrder=1e3,U.material.depthTest=!0,U.material.fog=!1,U.raycast=()=>{},e.add(U);let W=xr(s),G=!1,K=!1,q=!1,J=null,ie=()=>{G=!1,F.invalidate(),k.invalidate(),P?.invalidate()},ae=p?null:s.domElement;return ae?.addEventListener(`webglcontextrestored`,ie),{uniforms:D,sky:U,shadow:k,reflection:ee,air:P,setCloudForms(e){O.replace(e),ie()},async prepareCloudForms(e,t,n,{keepHistory:r=!1,hold:i}={}){return i&&O.hold(i),!await O.prepare(e,t,n)||K?!1:(r?k.invalidate():ie(),!0)},fadeCloudForms(e,t){O.fade(e,t)},setMotionScale(e){F.scale=e},setMotionFilter(e){F.resolve.soft.value=e},async compile({layered:e=!1,forms:t=0,storms:n=!1,raised:r=!1,quick:i=!1}={}){if(!Number.isInteger(t)||t<0||t>4)throw RangeError(`Expected 0 to 4 cloud forms`);if(p&&(await p.prepare([k.describe(!!e,t,!1,!1,r||t>0),N.describe(!!e,t,!1,y&&!n,r||t>0)]),K))throw Error(`Sky already disposed`);let a=e=>t=>{let n;return W(()=>{s.setRenderTarget(e),n=s.compileAsync(t,M)}),n};await Promise.all([N.compile(!!e,t,!1,y&&!n,a(A),r||t>0,i&&!p&&t>0),p?null:k.compile(!!e,t,!1,!1,a(k.target),r||t>0),p?null:J??=a(z)(I)])},async exportHDR({width:e=2048}={}){if(e!==2048&&e!==4096)throw RangeError(`Expected an HDR width of 2048 or 4096`);if(!G)throw Error(`Call sky.update before exporting`);if(q)throw Error(`Sky export already in progress`);if(e>(p?.maxTextureSize??s.capabilities.maxTextureSize))throw RangeError(`HDR width exceeds the device texture limit`);q=!0;try{return O.finish()&&(F.invalidate(),k.invalidate()),await gr(s,D,{width:e,forms:O.count,raised:V(),atmosphere:!!P,settings:_r.high,offscreen:W,network:_,makePass:x,target:p?.target??br,disposed:()=>K})}finally{q=!1}},invalidateHistory(e=!1){ie(),e&&(k.release(),P?.release(),R.dispose(),z.dispose())},setCamera(e){t!==e&&(t=e,ie())},render(e=`medium`,n){G=!1;let r=_r[e]??_r.medium,i=p?.maxTextureSize??s.capabilities.maxTextureSize;t.updateWorldMatrix(!0,!1),D.origin.value.setFromMatrixPosition(t.matrixWorld),D.skyAxis.value.set(0,1,0),D.heightASL.value=D.origin.value.y;let a=O.sync(D.flow.value);a&&k.invalidate();let c=D.aloft.value.w>0||D.midCover.value>0,l=w(D.solarDir.value.y,D.layerScale.value,D.heightASL.value,c,D.sheetHeights.value,D.cloud.value,Math.max(D.rainFront.value,D.rainfall.value,D.snowfall.value,D.stormTiming.value.y),n);D.fairDay.value=l.fairDay,D.aureole.value=l.aureole,D.airColumn.value.fromArray(l.column),D.returnDepth.value.fromArray(l.returnDepth),D.aerosolReturn.value.fromArray(l.aerosol),D.bankScreen.value.fromArray(l.screen),D.airGain.value=l.gain,D.airNight.value=D.night.value*l.nightGain,D.airSun.value.multiplyScalar(l.disc),D.cloudBeam.value.fromArray(l.beam),D.broadBeam.value.fromArray(l.broad),D.baseBeam.value.fromArray(l.base),D.crestBeam.value.fromArray(l.crest),D.midPaths.value.fromArray(l.midPaths),D.icePaths.value.fromArray(l.icePaths),D.middleBeam.value.fromArray(l.middle),D.iceBeam.value.fromArray(l.ice),D.skyDiffuse.value.fromArray(l.diffuse),D.clearLoss.value.fromArray(l.eyeLoss),D.sheetDepth.value=l.sheetDepth;let u=Math.max(o.smoothstep(D.cloud.value,.5,.9),D.haze.value,D.snowfall.value,D.rainfall.value);T.copy(E).multiplyScalar(D.airNight.value),T.r+=l.horizon[0],T.g+=l.horizon[1],T.b+=l.horizon[2],D.horizonColor.value.lerp(T,1-u);let d=B.aim(t,D,O.count===0),f=D.aspect.value,m=Math.abs(t.aspect-f)<1e-10?t.aspect:f,h=Math.max(1,Math.floor(Math.min(r.height*Math.min(1,Math.sqrt(2.4/m)),i/m))),g=Math.min(i,Math.max(1,Math.round(h*m))),_=D.airTravel.value;D.updraft.value.set(76*Math.sin(_*.013),48*Math.sin(_*.017),-59*Math.sin(_*.021));let v=h*65536+g,b=F.prepare(d,D,g,h,v,a);if(b===`hold`){G=!0;return}A.setSize(g,h),R.setSize(g,h),z.setSize(g,h),A.viewport.set(0,0,...F.stats.traced);let x=V();F.resolve.raised.value=+!!x;let{index:S,count:C}=F.strip,L=b===`settle`&&C>1;if(A.scissorTest=L,L){let e=Math.floor(h*S/C);A.scissor.set(0,e,g,Math.floor(h*(S+1)/C)-e)}else A.scissor.set(0,0,g,h);D.steps.value=b===`motion`||b===`first`&&F.stats.traced[1]<h?r.steps:Math.round(r.steps*1.5),D.sampleBudget.value=r.steps,D.lightSteps.value=r.lights,F.resolve.previousFrame.value=b===`first`?null:R.texture;try{if(W(()=>{k.draw(s,e,O.count,x),P?.draw(s,t),N.select(D.strata.value.w>0,O.count,O.attenuated,y&&er(D),x),s.setRenderTarget(A);let n=s.autoClear,r=L&&!s.isWebGLRenderer;s.autoClear=n&&!L;let i=r&&s.getScissorTest();r&&s.setScissorTest(!0);try{s.render(j,M)}finally{s.autoClear=n,r&&s.setScissorTest(i)}L&&S+1<C||(s.setRenderTarget(z),s.render(I,M))}),L&&S+1<C){G=!0;return}[R,z]=[z,R],ee.skyTexture.value=R.texture,F.save(d,D,v),G=!0}catch(e){throw ie(),e}},stats:()=>({cloudTarget:[A.width,A.height],primarySteps:D.steps.value,lightSamples:D.lightSteps.value,layers:D.strata.value.w?3:2,integration:D.strata.value.w?`world-space cloud bank, altocumulus and cirrus`:`world-space volumetric cumulus and high cirrus`,noiseResolution:C.volume.value?.image.width,cloudForms:O.count,shadow:k.stats(),history:F.stats,formLighting:{mode:_?`neural`:`analytic`,pending:O.pending,writes:O.writes}}),dispose(){K=!0,ae?.removeEventListener(`webglcontextrestored`,ie),U.removeFromParent(),t=null,N.dispose(),O.dispose();for(let e of[L,U])e.geometry.dispose(),e.material.dispose();A.dispose(),R.dispose(),z.dispose(),k.dispose(),P?.dispose(),C.dispose()}}}var Cr=()=>({value:new n}),wr=()=>({value:new b}),$=()=>({value:0}),Tr=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function Er(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function Dr(){return{cloud:$(),clock:$(),sunset:$(),night:$(),haze:$(),charge:$(),bow:$(),airTravel:$(),groundWind:{value:new u},discharge:{value:new i(0,0,0,0)},flashScale:{value:1},layerScale:{value:1},airRadius:$(),baseHeight:$(),layerDepth:$(),topHeight:$(),strata:{value:new i(0,0,0,0)},aloft:{value:new i(1,0,0,0)},midCover:$(),greenCast:$(),sheetHeights:{value:new u(M(1),P(1))},drySlot:{value:new i(0,0,0,0)},showerCell:{value:new i(0,0,0,0)},vortexDisc:{value:new i(0,0,0,0)},vortexTurn:{value:new i(0,0,0,0)},stormAxis:{value:new i(0,0,0,0)},stormTiming:{value:new i(0,0,0,0)},horizonColor:wr(),airSun:wr(),solarDir:Cr(),sunDir:Cr(),flow:Cr(),flashPoint:Cr()}}function Or(e,t,n,r){t?e.set(t.x-n,t.z-r,t.across,t.along):e.set(0,0,0,0)}function kr(e,t,n,r){if(n){let r=n.verticalScale??1;e.layerScale.value=r,e.sheetHeights.value.set(n.middleHeight??M(r),n.cirrusHeight??P(r)),e.airRadius.value=Math.min(Z.radius*1e3,gt*r**3),e.baseHeight.value=307*r,e.layerDepth.value=478*r,e.topHeight.value=785*r,e.strata.value.set(n.development,n.streets,n.shelf,320/n.spacing);let i=Math.min(1,t.clouds/.15);e.aloft.value.set(n.axisX,n.axisZ,n.cirrus*i,n.ripples*i),e.midCover.value=n.stratus*i,e.greenCast.value=(n.green??0)*i;let a=t.flow.x-n.originX,o=t.flow.z-n.originZ;Or(e.drySlot.value,n.opening,a,o),Or(e.showerCell.value,n.shower,a,o)}else e.strata.value.w&&(e.layerScale.value=1,e.sheetHeights.value.set(M(1),P(1)),e.strata.value.set(0,0,0,0),e.aloft.value.set(1,0,0,0),e.midCover.value=e.greenCast.value=0,e.drySlot.value.set(0,0,0,0),e.showerCell.value.set(0,0,0,0));e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),r.turbidity===se.turbidity?e.airSun.value.copy(t.tint):ae(e.airSun.value,t.sun.y,r),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),j(t.passage,e.stormAxis.value,e.stormTiming.value);let i=t.vortex;e.vortexDisc.value.set(i?.x??0,i?.z??0,i?.radius??0,i?.weight??0),e.vortexTurn.value.set(i?.time??0,i?.rate??0,0,0),e.charge.value=t.charge,e.bow.value=(t.rainbow??0)*(t.sunlight??0);let a=t.strike,o=a?.source??t.flash;e.flashScale.value=o.spread??1,e.flashPoint.value.set(a?.cloudX??o.x,o.y,a?.cloudZ??o.z),e.discharge.value.set(a?.returnStroke??0,a?.impact??0,a?.afterglow??0,a?.age??0)}async function Ar({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i,atmosphere:a=!1,turbidity:o=a?.turbidity??i?.turbidity,groundAlbedo:s=a?.groundAlbedo??i?.groundAlbedo,cloudForms:c=[],cloudFormLighting:l=`analytic`,settle:u=0,staged:d=!1,[Pn]:f}={}){if(!e?.isScene||!Tr(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);Er(r);let p=oe({turbidity:o,groundAlbedo:s});if(a&&a!==!0){be(a);let e=oe(a);if(a.turbidity===void 0||a.groundAlbedo===void 0)a=!0;else if(e.turbidity!==p.turbidity||e.groundAlbedo!==p.groundAlbedo)throw RangeError(`Atmosphere tables must match sky turbidity and groundAlbedo`)}if(!Number.isInteger(u)||u<0||u>64)throw RangeError(`Expected settle from 0 to 64 frames`);let m=rt(c);if(l!==`analytic`&&l!==`neural`)throw RangeError(`Expected analytic or neural cloud form lighting`);let h=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await me(async()=>{let{createSkyBackend:e}=await import(`./gpu-Dgc6ONQ9.js`);return{createSkyBackend:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);h=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i=i==null?await Ee(p):await De(i,p);let g=a===!0?await Se(p):a||null,_=l===`neural`?(await me(async()=>{let{formNetwork:e}=await import(`./form-network-DZfVe-Oe.js`);return{formNetwork:e}},[],import.meta.url)).formNetwork:``,v=Dr();f&&Object.assign(v,{terrain:{value:f.plane},landRange:f.range,landGrid:f.grid});let y=await Sr(e,n,t,v,i,h,g,m,_,u,d===!0),b,x=null,S;return{sky:y.sky,shadowUniforms:y.shadow.uniforms,reflection:y.reflection,airUniforms:y.air?.host??null,invalidateHistory(e){y?.invalidateHistory(e?.releaseTargets===!0)},stats(){return y?y.stats():b},async exportHDR(e){if(!y)throw Error(`Sky already disposed`);return y.exportHDR(e)},setCloudForms(e){if(!y)throw Error(`Sky already disposed`);y.setCloudForms(e)},async prepareCloudForms(e,t,n,r){if(!y)throw Error(`Sky already disposed`);return y.prepareCloudForms(e,t,n,r)},fadeCloudForms(e,t=0){if(!y)throw Error(`Sky already disposed`);y.fadeCloudForms(e,t)},setMotionFilter(e=0){if(!Number.isFinite(e)||e<0||e>1)throw RangeError(`Expected a motion filter from 0 to 1`);y.setMotionFilter(e)},setMotionScale(e=null){if(!y)throw Error(`Sky already disposed`);if(e!==null&&!(e>=.25&&e<=1))throw RangeError(`Expected a motion scale from 0.25 to 1 or null`);y.setMotionScale(e)},async compile(e){if(!y)throw Error(`Sky already disposed`);return y.compile(e)},setCamera(e){if(!y)throw Error(`Sky already disposed`);if(!Tr(e))throw TypeError(`Expected a PerspectiveCamera`);y.setCamera(e)},update(e,t=r){if(!y)throw Error(`Sky already disposed`);Er(t);let n=e.passage?null:e.cloudscape??null,i=e.ambientCover;(n!==x||S!==i)&&(y.invalidateHistory(),x=n,S=i);try{kr(y.uniforms,e,n,p)}catch(e){throw y.invalidateHistory(),e}y.render(t,i)},dispose(){if(!y)return;b=y.stats();let e=y;y=null,e.dispose()}}}export{Gn as a,ye as c,he as d,Fn as i,Se as l,yr as n,Qe as o,Pn as r,Ze as s,Ar as t,Ee as u};