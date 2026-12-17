import{i as e,n as t,o as n,r,s as i,t as a}from"./index-DxrhKsA0.js";import{$ as o,$t as s,D as c,J as l,L as u,Mr as d,Mt as f,Nr as p,Nt as m,Pr as h,Pt as g,St as _,Un as v,V as y,Xn as b,Xt as x,et as S,h as C,jt as w,kt as T,nt as E,or as ee,p as D,q as te,sr as O,u as ne,yt as k}from"./three.core-BOU1Kzv_.js";import{a as A,c as j,i as re,n as ie,o as M,r as N,s as P,t as F}from"./grain-DgRRk-9i.js";function I(e,t=0,n={}){return n.x=t,n.y=118e-6+43e-6*e.clouds,n.z=15e-6+.013*e.fog*e.fog,n.w=.00123*e.rain+.00187*e.snow,n}var L=`
float weatherLayerPath(float distanceM,float y0,float y1,float base,float height){
  float span=abs(y1-y0)/height;
  float density=exp(min(5.,(base-min(y0,y1))/height));
  float scale=span<.002?1.-.5*span:(1.-exp(-span))/max(span,.000001);
  return distanceM*density*scale;
}
float weatherTransmission(vec4 profile,float distanceM,float y0,float y1){
  vec3 air=vec3(weatherLayerPath(distanceM,y0,y1,profile.x,867.),
    weatherLayerPath(distanceM,y0,y1,profile.x,89.),
    weatherLayerPath(distanceM,y0,y1,profile.x,270.));
  return exp(-dot(profile.yzw,air));
}
vec3 weatherAir(vec3 surface,vec3 horizon,vec3 cool,vec3 warm,
                float visibility,float facing,float light,float fog){
  float scatter=1.-visibility;
  float veil=mix(scatter,1.,fog);
  float nearSun=pow(max(0.,facing),9.);
  vec3 air=mix(cool,horizon,veil*veil);
  air+=warm*(light*nearSun*(1.-veil)*.46);
  return mix(surface,air,scatter);
}
`;function R(e){let t=new Uint8Array(40960),n=Float32Array.from({length:4096},e);function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n[(r&63)+64*(i&63)],c=n[(r+1&63)+64*(i&63)],l=n[(r&63)+64*(i+1&63)],u=n[(r+1&63)+64*(i+1&63)];return(s+a*(c-s))*(1-o)+(l+a*(u-l))*o}for(let e=0;e<10240;e++){let n=(e%160+.5)/160,i=(Math.floor(e/160)+.5)/64,a=r(n*7,i*3),o=r(n*17+a,i*8+a),s=r(n*44+o,i*16+o),c=(n-.5)*2,l=(i-.5)*2+.48*(o-.5)+.42*(a-.5),u=Math.max(0,1-c*c-l*l);t[4*e]=t[4*e+1]=t[4*e+2]=255,t[4*e+3]=Math.min(255,255*u*u*(.23+.82*a+.34*o+.27*s))}let i=new c(t,160,64);return i.minFilter=i.magFilter=k,i.needsUpdate=!0,i}function ae({scene:e,groundAt:t,origin:n={x:0,z:0},radius:r=880,count:i=192,seed:a=1}={}){if(!e?.isObject3D||typeof t!=`function`)throw TypeError(`Expected a scene and groundAt(x,z)`);if(!Number.isFinite(r)||r<=0||!Number.isInteger(i)||i<1||i>4096||!Number.isInteger(a)||!Number.isFinite(n?.x)||!Number.isFinite(n?.z))throw RangeError(`Invalid mist patch`);let o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=[];for(let e=0;e<i;e++){let e=o()*2*Math.PI,i=r*(.07+.93*o()),a=n.x+i*Math.cos(e),s=n.z+i*Math.sin(e),l=t(a,s);if(!Number.isFinite(l))continue;let u=r*(.11+.18*o());c.push({x:a,y:l,z:s,w:u,h:u*(.12+.19*o()),phase:o()*Math.PI*2})}let l=R(o),u=new g({map:l,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,fog:!1,opacity:0}),d=new E(new s(1,1),u,Math.max(1,c.length));d.count=c.length,d.visible=d.frustumCulled=!1,d.name=`AllWeatherJS · mist`,d.renderOrder=1,d.raycast=()=>{};let p=new f;e.add(d);let m=!1,h,_,v;function y(e,t,n=0){if(m)return;let r=Number.isFinite(n)?Math.min(1,Math.max(0,n)):0;if(d.visible=d.count>0&&r>.001,!d.visible)return;let i=t.night;u.color.setRGB(.79-.69*i,.752-.525*i,.71-.284*i),u.opacity=r*(.32+.045*i),e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,o=Math.atan2(-a[2],a[0]);if(h===t.time&&_===o&&v===t.speed)return;h=t.time,_=o,v=t.speed;let s=1+Math.min(3,v*.14);for(let e=0;e<c.length;e++){let t=c[e],n=t.phase+.084*h,r=.51+.29*Math.sin(n*1.72),i=t.w*(1+.14*Math.sin(n)),a=t.h*(.92+.19*Math.sin(1.43*n)),l=.031*t.w*s;p.makeRotationY(o);let u=p.elements;u[0]*=i,u[2]*=i,u[5]=a,p.setPosition(t.x+l*Math.cos(n),t.y+a*r,t.z+l*Math.sin(n)),d.setMatrixAt(e,p)}d.instanceMatrix.needsUpdate=!0}function b(){m||(m=!0,d.visible=!1,d.removeFromParent(),d.dispose(),d.geometry.dispose(),u.dispose(),l.dispose())}return{mesh:d,update:y,dispose:b}}var z=`
uniform mat3 toSky;
uniform vec3 waterHorizon;
uniform sampler2D skyTexture;
vec3 weatherReflection(vec3 reflectedViewRay){
  vec3 q=toSky*reflectedViewRay;
  vec2 p=q.xy/max(.0001,q.z);
  vec2 edge=min(p,1.-p);
  float mask=smoothstep(.002,.066,min(edge.x,edge.y))*smoothstep(0.,.024,q.z);
  vec3 sky=textureLod(skyTexture,clamp(p,vec2(0.),vec2(1.)),0.).rgb;
  return mix(waterHorizon,sky,mask);
}
`;function oe(){let e=new Uint8Array(1835008),t=new Float32Array(114688),n=873109,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;for(let n=0;n<4;n++){t.fill(-1e3);let i=(r()-.5)*23,a=e=>112+i*e*e+Math.sin(7*e+n)*2.1;function o(r,i,a,o,s,c,l){let u=Math.max(0,Math.floor(r-o)),d=Math.min(223,Math.ceil(r+o)),f=Math.max(0,Math.floor(i-o)),p=Math.min(511,Math.ceil(i+o));for(let m=f;m<=p;m++)for(let f=u;f<=d;f++){let u=(f-r)*(f-r)+(m-i)*(m-i),d=m*224+f;if(u>o*o||a<t[d])continue;t[d]=a;let p=(m*896+n*224+f)*4;e[p]=Math.min(255,255*s),e[p+1]=Math.min(255,Math.max(0,127.5+126*c)),e[p+2]=Math.min(255,Math.max(0,127.5+126*l)),e[p+3]=255}}for(let e=0;e<507;e++){let t=e/512;o(a(t),e,0,3.8-3.1*t,.14,.02,.08)}let s=.107+.105*r(),c=1.1;for(let e=512*s;e<506;e+=6.4+r()*8){let t=e/512,n=(.048+.911*(1-t)**.77)*(.77+.22*r())*224*.48,i=3+Math.floor(r()*5);for(let s=0;s<i;s++){c+=2.4+r()*.63;let i=n*(.81+.22*r()),s=Math.cos(c),l=Math.sin(c),u=.23+.38*r()-.48*t,d=.12+.34*r(),f=e+6*(r()-.5);for(let e=0;e<=i;e+=.92){let n=e/i,c=a(t)+e*s,p=l*e,m=f-e*(u-n*d),h=.23+.39*n+.16*t+.14*l;o(c,m,p,1.3,h,s,.19);let g=r()>.5?1:-1,_=.34*s+.62*l*g,v=.34*l-.62*s*g,y=2+(.18-.116*n)*i*(.55+.58*r()),b=.82*r()-.53+.27*t,x=.74+r()*.45;for(let e=0;e<=y;e+=.91){let t=e/y;o(c+e*_,m+e*(b+.39*t)+r()*2.2,p+e*v,1.71-.78*t,(.75+.4*r())*x*(h+.18*t),s*.7+_*.33,b+.54*t)}}}}}let i=new c(e,896,512);return i.minFilter=_,i.magFilter=k,i.generateMipmaps=!0,i.needsUpdate=!0,i}var B=-106,V=Math.sin,H=Math.cos,U=Math.PI,W=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},G=(e,t,n)=>e+(t-e)*n;function K(e,t){let n=Math.imul(e,11927)^Math.imul(t,35771);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function q(e,t,n){e=e/n+17.1,t=t/n+33.7;let r=Math.floor(e),i=Math.floor(t),a=W(0,1,e-r),o=W(0,1,t-i);return G(G(K(r,i),K(r+1,i),a),G(K(r,i+1),K(r+1,i+1),a),o)-.5}function J(e,t){let n=Math.hypot(e,t);if(n===0)return 47;let r=-t,i=r*(.306+.076*H(r*.0049)),a=Math.abs(e+i+36*V(.011*r)),o=q(e,t,108)*23+q(e,t,51)*9+q(e,t,21)*3+q(e,t,7)*1.6,s=W(.03,.94,a/(n+12)),c=W(.19,.62,a/(n+12)),l=46-n*(.426-.245*s-.039*c)+o*(.41+W(20,390,n))-.014*e,u=-142+82*W(930,1540,n)+(.89+.55*q(e,t,460))*Math.min(393,Math.max(0,a-43))*.74;l=G(l,u+o+63*q(e,t,387),W(228,795,n));let d=q(e,t,1730)*.112+q(e,t,541)*.04+q(e,t,286)*.024+q(e,t,120)*.009,f=-42+n*(-.005+d*.63+.021*V(n*.0041+d*16))+o,p=W(730,1650,n)*Math.min(1,a/(n*.78))*(.21+.53*q(e,t,700));l=G(l,f+p*235,W(610,1540,n)*(.23+.77*W(.08,.54,a/Math.max(1,n)))),l=G(l,f,W(1390,2250,n));let m=218*W(210,398,n)*(1-W(400,795,n));l+=m*(.336+.24*q(e,t,245)+.275*W(.08,.41,e/Math.max(1,n))-.012*W(.36,.73,-e/Math.max(1,n))),l+=84*W(1182,1681,n)*(1-W(1800,2480,n))*(.53+q(e,t,560));let h=W(979,1450,Math.hypot(e,t+405));return l=G(l,Math.max(l,-72+q(e,t,825)*44),h),l-=36*W(87,380,n)*(1-W(453,898,n))*W(.05,.42,e/Math.max(1,n)),n<12&&(l=G(47,l,W(4,12,n))),l+Math.min(1,n/1420)*q(e,t,48)*6}function se(){let e=[],t=[];for(let n=0;n<=215;n++){let r=10*(Math.exp(n*.034)-1)+.01;for(let i=0;i<706;i++){let a=i*2*U/706,o=r*V(a),s=r*H(a);if(e.push(o,J(o,s),s),n===0)continue;let c=i+n*706,l=(i+1)%706+n*706;t.push(c-706,c,l,l,l-706,c-706)}}let n=new ne;return n.setAttribute(`position`,new y(e,3)),n.setIndex(t),n.computeVertexNormals(),n.computeBoundingSphere(),n}function Y(e=!1){let t=new S,n=[],r=[],i=[],a=[],s=[],c=e?2:3;for(let e=0;e<c;e++){let t=U*e/c,a=.249*H(t),o=.249*V(t),s=n.length/3;for(let e of[0,1])n.push(-a,e,-o,a,e,o),r.push(.008,e,.992,e);i.push(s,s+1,s+3,s,s+3,s+2)}let l=e?176:31,u=e?1900:176,d=e?93800:5300;for(let t=0;t<d;t++){let n=K(t,181)*2*U,r=G(l,u,K(t,102)**(e?.99:.65)),i=r*V(n),o=r*H(n),c=J(i,o);if(c<-107.6)continue;let d=G(6.8,15.2,K(t,3))*(1+.4*q(i,o,37));r<62&&c+d-49>-r*.116||(a.push(i,c-d*.05,o,d),s.push(K(84,t),K(33,t),K(137,t)))}return t.setAttribute(`position`,new y(n,3)),t.setAttribute(`uv`,new y(r,2)),t.setAttribute(`root`,new o(new Float32Array(a),4)),t.setAttribute(`grain`,new o(new Float32Array(s),3)),t.setIndex(i),t.instanceCount=a.length/4,t}function ce(...e){let t=1024,n=new Uint8Array(2*t*t),r=e=>t*(.5+.67*e/(310+Math.abs(e)))-.5;for(let i of e){let e=i.attributes.root.array;for(let i=0;i<e.length;i+=4){let a=e[i],o=e[i+2],s=e[i+3];if(a*a+o*o>518400)continue;let c=r(a),l=r(o),u=Math.max(.82,r(a+.29*s)-c),d=Math.max(.82,r(o+.29*s)-l);for(let e=Math.ceil(l-d);e<=l+d;e++)for(let r=Math.ceil(c-u);r<=c+u;r++){let i=((e-l)/d)**2+((r-c)/u)**2;if(i>1)continue;let a=2*(e*t+r),o=(1-i)*(1-i);n[a]=255-(255-n[a])*(1-.94*o),n[a+1]=Math.max(n[a+1],Math.min(255,12.75*s*(1-i)))}}}let i=new c(n,t,t,v);return i.magFilter=i.minFilter=k,i.needsUpdate=!0,i}var X=`
varying vec2 uvSky;
uniform sampler2D plate;
uniform vec2 flip,texel;
uniform vec4 calendar;
uniform vec4 shimmer;
uniform mat3 toRay;
uniform vec3 sunlight;
vec3 develop(vec3 rgb,vec3 ray){
  float key=calendar.x;
  float dusk=calendar.y;
  float front=calendar.z;
  float day=1.-calendar.w;
  float mu=max(0.,dot(ray,sunlight));
  float luma=dot(rgb,vec3(.22,.69,.09));
  float warm=max(0.,rgb.r-.71*rgb.b);
  vec3 colour=rgb;
  if(key==2.){
    float gold=dusk*day*(1.-.84*front);
    float bright=smoothstep(.15,.83,luma);
    vec3 neutral=mix(vec3(luma),rgb,.74);
    vec3 shade=neutral*vec3(.56,.51,.6);
    vec3 brass=rgb*vec3(1.58,1.02,.37);
    vec3 lit=mix(shade,brass,smoothstep(.028,.337,warm+.31*luma));
    float glow=pow(mu,18.)*(.46+1.94*bright);
    lit+=vec3(1.,.352,.027)*glow*(.087*luma+warm*1.38);
    lit+=vec3(.42,.17,.025)*warm*warm;
    colour=mix(rgb,lit,gold);
  }else if(key==3.){
    float sunset=dusk*(1.-front*.38);
    float afterglow=pow(mu,11.)+max(0.,1.-abs(ray.y)*5.)*.36;
    float horizon=exp(-abs(ray.y-.067)*6.);
    vec3 blue=rgb*vec3(.36,.563,.81);
    vec3 ice=vec3(.051,.091,.171)*luma;
    vec3 polar=blue+ice+vec3(1.94,.497,.26)*warm*(.81+afterglow);
    polar+=vec3(.35,.076,.065)*max(0.,luma-.09)*horizon*afterglow;
    colour=mix(rgb*vec3(.84,.9,1.14),polar,sunset);
  }else if(key==1.){
    vec3 mint=mix(vec3(luma),rgb,.97)*vec3(1.05,1.22,.93);
    float silk=pow(mu,6.)*smoothstep(.0,.58,luma);
    float pollen=pow(mu,29.)*(1.-front*.8);
    colour=mix(rgb,mint+vec3(.3,.159,.079)*silk+vec3(.086,.042,.016)*pollen,day);
  }else{
    vec3 azure=mix(vec3(luma),rgb,1.13);
    colour=mix(rgb,azure*vec3(1.1,1.25,1.17),day*(1.-.68*front));
  }
  return max(colour,vec3(0.));
}
void main(){
  vec2 p=vec2(uvSky.x,flip.x+flip.y*uvSky.y);
  vec3 ray=normalize(toRay*vec3(uvSky*2.-1.,1.));
  if(shimmer.y>.001){
    // Narrow layers of rising warm air displace distant silhouettes
    // most at grazing angles. The UI is composited afterwards.
    float lift=ray.y*280.-shimmer.x*4.9;
    float lane=ray.x*115.+ray.z*76.;
    float plume=sin(lane+sin(lift*.47))+.6*sin(2.31*lane-.44*lift);
    float fade=1.-smoothstep(.0,.187,abs(ray.y+.042));
    p+=vec2(.00039*plume,.00135*sin(lift+plume*1.76))*fade*shimmer.y;
  }
  vec3 rgb=texture2D(plate,p).rgb;
  if(calendar.x>=0.)rgb=develop(rgb,ray);
  if(shimmer.z>.001){
    float dusk=exp(-abs(ray.y-.025)*6.1);
    float openSky=smoothstep(-.088,.167,ray.y);
    vec3 lastLight=mix(vec3(.025,.051,.15),vec3(.11,.072,.149),dusk);
    rgb+=shimmer.z*lastLight*(.12+.79*openSky)*(.26+.82*dusk);
  }
  if(shimmer.w>.001){
    float glow=smoothstep(.13,.74,dot(rgb,vec3(.22,.69,.09)));
    rgb*=mix(vec3(1.),mix(vec3(.89,.97,1.14),vec3(1.13,1.02,.91),glow),shimmer.w);
  }
  vec2 xy=uvSky-.5;
  float vignette=1.-step(0.,calendar.x)*.24*dot(xy,xy);
  gl_FragColor=vec4(rgb*vignette,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Z(e,t){let n=new ee,r=new x(-1,1,1,-1,0,1),i=new b(1,1,{type:l,depthBuffer:!0}),a=e.isWebGPURenderer,o=a?new d(1,-1):new d(0,1),c=new d,u=new h,f=new w,g=new w,_=new p,v=new d,y=new h,S=Object.fromEntries(Object.entries({plate:i.texture,flip:o,calendar:u,toRay:f,sunlight:_,texel:v,shimmer:y}).map(([e,t])=>[e,{value:t}])),C=a?t(S,X,`season`):new O({uniforms:S,fragmentShader:X,vertexShader:`varying vec2 uvSky;void main(){uvSky=uv;gl_Position=vec4(position.xy,0.,1.);}`});C.depthTest=C.depthWrite=!1,C.name=`Seasons · colour`;let T=new m(new s(2,2),C);n.add(T);function E(t,a,o,s){e.getDrawingBufferSize(c),i.setSize(c.x,c.y),v.set(1/c.x,1/c.y),u.set(s?o.season:-1,o.sunset,Math.max(o.rain,o.charge*.73),o.night),y.set(o.time%4096,s===`summer`?o.sunlight*(1-o.rain):0,s===`blue`?o.night:0,s===`after`?o.sunlight:0),_.copy(o.sun);let l=a.projectionMatrix.elements;f.setFromMatrix4(a.matrixWorld).multiply(g.set(1/l[0],0,l[8]/l[0],0,1/l[5],l[9]/l[5],0,0,-1));let d=e.getRenderTarget();try{e.setRenderTarget(i),e.render(t,a)}finally{e.setRenderTarget(d)}e.render(n,r)}function D(){i.dispose(),C.dispose(),T.geometry.dispose()}return{render:E,dispose:D,surface:{scene:n,image:i.texture}}}function le(e,t,n,r,i){let o=a[e].pitch,s=new u(o,r,0,`YXZ`),c=Math.tan(n*Math.PI/360),l=(e,n,r)=>j((2*e-1)*c*t,(1-2*n)*c,-1).multiplyScalar(r).applyEuler(s).add(j(0,52,0)),d=new ie(40960),f=re(657),p=()=>f()*2-1,m=(e,t)=>j(Math.cos(e)*t,0,Math.sin(e)*t),h=[.096,.04,.021],g=e===`spring`,_=e===`summer`||e===`after`||e===`blue`,v=i===`low`;function y(e,t,n,r,i,a,o,s,c){let l=t.normalize(),u=j().crossVectors(l,n).normalize(),f=j().crossVectors(u,l).normalize(),m=j(),h=j(),g=o===2,_=g?4:6,y=g&&!v?4:2,b=p();for(let t=0;t<=_;t++){let n=t/_,p=Math.sin(Math.PI*n),v=g?.13+.86*Math.sin(n*2.35):.01+p**.69*(1.12-.31*n),x=g?.36*n*n:.11*p-.18*n*n;for(let p=0;p<=y;p++){let S=p*2/y-1,C=S*v*i,w=g?n**3*(.076*(1-S*S)-.12*S**4):0,T=i*v*(g?.34*S*S:-.27*Math.abs(S));h.copy(e).addScaledVector(l,(n+w)*r).addScaledVector(u,C).addScaledVector(f,x*r+T+C*n*.31*b),m.copy(f).addScaledVector(l,g?-.7*n:.31*n-.28*Math.cos(n*Math.PI)).addScaledVector(u,(g?-.69:.31)*S-n*.31*b).normalize();let E=d.vertex(h,m,.5+S*.5,n,s,o,C,n*r,c,a+.055*r*n);t<_&&p<y&&d.cell(E,y+1)}}}function b(e,t,n){let r=j(p()*.96,p()*.91,.42+.78*f()).normalize().applyEuler(s),i=j().crossVectors(r,P).normalize(),a=j().crossVectors(i,r),o=f(),c=o*M,l=f(),u=[.99,.23+.56*l,.39+.47*l],m=e.clone().addScaledVector(r,t*.17);for(let s=0;s<5;s++){let l=c+M*s/5+.066*p();y(e,i.clone().multiplyScalar(Math.cos(l)).addScaledVector(a,Math.sin(l)).addScaledVector(r,(s%2?.15:-.07)+.11*p()),r,t*(1+.11*p()),t*.51,n,2,u,o)}A(d,m,j(.24,.23,.22).multiplyScalar(t),[.96,.28,.021],3,o,6,.05,n);for(let e=0;e<(v?3:7);e++){let s=c+M*e/7,l=m.clone().addScaledVector(i,t*.27*Math.cos(s)).addScaledVector(a,t*.27*Math.sin(s)).addScaledVector(r,t*(.33+.21*p()));N(d,[m,l],[.024*t,.018*t],[.65,.23,.043],o,3,0,0,n),A(d,l,j(.061,.08,.066).multiplyScalar(t),[1,.52,.07],3,o,4,0,n)}}function x(e,t,n,r,i,a){let o=M*f(),c=m(o,1),l=j(i*Math.cos(t),Math.sin(t),p()*.8).normalize().applyEuler(s).multiplyScalar(n),u=e.clone().add(l),v=e.clone().addScaledVector(l,.53).addScaledVector(P,-n*.127),x=.018*n;N(d,[e,v,u],[.0042,.0027,.0011],h,f(),5,0,x,r);for(let t=1;t<=a;t++){let n=t/a,i=v.clone().lerp(n<.5?e:u,Math.abs(2*n-1)),s=r+x*n,l=m(o+t*2.4,.69+.26*f()).addScaledVector(P,.78*p()-.24),h=(g?.079:.16)*(.59+.7*f()),S=g?[.071,.19,.018]:_?[.046,.145,.022]:[.41,.03+.119*f(),.015];if(y(i,l,c.clone().addScaledVector(P,1.67),h,.31*h,s,1,S,f()),!g||t<a-1&&f()>.09)continue;let C=j(.023*p(),.019*p(),.022*p()),w=i.clone().add(C);N(d,[i,w],[.0013,9e-4],[.137,.086,.013],0,4,0,0,s),t===a||f()>.34?b(w,.017+.016*f(),s):A(d,w,j(.007,.012,.008),[.91,.094,.156],2,f(),7,.04,s)}}function S(e,t,n,r){let i=new D(e.map(e=>l(...e))).getPoints(28),a=.0066,o=i[0].clone();o.y=J(o.x,o.z)-.09;let s=o.clone().lerp(i[0],.85);s.x-=r*.18,N(d,[o,s,i[0]],[.16,.098,t],h,1.61,10,.072),N(d,i,i.map((e,n)=>t*(1-.98*n/28)**.8),h,3.98,9,.074,a);for(let e=0;e<n;e++){let t=Math.round(4+24*(e+f())/n),o=.32+(e%2?1.06:-1.12)+p()*.68,s=(g?.129:.18)*(.56+.76*f());x(i[t],o,s,a*t/28,r,v?3:5)}}function C(e,t,n,i){let a=l(e,t,n),o=a.clone();o.y=J(o.x,o.z)-.28;let s=(a.y-o.y)*(.216+.04*f());for(let e=0;e<4;e++){let t=e*Math.PI/4+r+p()*.18,n=m(t+Math.PI*.5,1),c=d.count;for(let e=0;e<2;e++)for(let r=0;r<2;r++){let c=(e?a:o).clone().add(m(t,(r*2-1)*s)),l=(i+.008+.984*r)*.25;d.vertex(c,n,l,e,[.028,.074,.041],4,r,e,i,e*.016)}d.cell(c,2)}}return g?(S([[1.18,.73,1.26],[1.04,.34,1.24],[.9,.18,1.11],[.73,.14,1.04],[.61,.268,.92]],.049,27,-1),S([[1.14,.36,1.43],[.914,.13,1.53],[.86,.016,1.4],[.63,-.04,1.31]],.034,19,-1),S([[-.16,1.08,1.72],[-.045,.65,1.43],[.081,.57,1.33],[.137,.408,1.48]],.048,19,1)):_?(S([[1.16,.45,1.72],[.99,.186,1.46],[.93,.031,1.83],[.72,-.034,1.51]],.056,23,-1),S([[-.32,1.13,1.41],[-.09,.84,1.56],[.018,.815,1.51],[.147,.752,1.41]],.051,15,1)):e===`winter`?(C(.987,.033,11.4,1),C(.881,.32,16.3,0),C(-.017,.233,9.3,2),C(.082,.492,13.2,3)):S([[1.19,.73,1.81],[1.06,.233,1.65],[.947,.123,1.58],[.845,-.017,1.5]],.052,19,-1),d.geometry()}var ue=`
uniform vec3 sun,beam,stroke;
uniform vec3 eyePoint;
uniform float snow,night,glow,power,wet;
uniform sampler2D firAtlas,patina;
`+e+`
void main(){
  float kind=floor(ink.a+.5);
  vec3 view=normalize(eyePoint-site);
  vec3 n=normalize(orientation);
  vec4 tuft=vec4(0.);
  if(kind==4.){
    tuft=textureLod(firAtlas,chart.xy,0.);
    if(tuft.a<.42)discard;
    tuft/=tuft.a;
    vec3 side=vec3(n.z,0.,-n.x);
    vec3 front=n*sign(dot(view,n));
    float nx=2.*tuft.g-1.;
    n=normalize(side*nx+front*sqrt(max(.02,1.-nx*nx))+vec3(0.,2.*tuft.b-.54,0.));
  }
  vec2 grainScale=kind==0.?vec2(4.3,.77):vec2(5.4,4.7);
  vec2 cut=tissue.xy*grainScale+vec2(tissue.z);
  float level=clamp(log2(max(.01,256.*length(fwidth(cut)))),0.,6.);
  vec4 pattern=textureLod(patina,cut,level);
  vec4 pore=textureLod(patina,cut*4.74,level+2.2);
  if(kind!=4.)n=normalize(n+(vec3(pore.ba,pattern.a)-.5)*(kind==0.?.49:.136));
  vec3 face=n*(dot(view,n)<0.?-1.:1.);
  float light=dot(face,sun);
  float through=max(-light,0.);
  float direct=max(light,0.);
  float key=power*(1.-cloudShadow(site));
  float rim=pow(max(.0,-dot(view,sun)),4.);
  vec3 front=beam*(key*2.7);
  float upness=.54+.43*face.y;
  vec3 dome=mix(vec3(.4,.55,.82),vec3(.039,.075,.19),night)*upness;
  vec3 base=ink.rgb;
  if(kind<.5){
    float ridges=pattern.r+.42*pore.r-.39*pattern.g;
    base*=.42+.77*ridges+.41*pore.b;
    base+=vec3(.11,.076,.031)*smoothstep(.72,.86,ridges);
  }
  if(kind==1.){
    float a=abs(chart.x-.5)*2.;
    base*=.43+.58*pattern.r+.49*pore.r+.24*pattern.g;
    float scar=smoothstep(.81,.94,.51*pattern.r+.67*pore.r+.08*a);
    base=mix(base,vec3(.21,.036,.009),scar);
    float rib=abs(fract(chart.y*9.-1.61*a)-.5);
    float line=1.-smoothstep(.0,.08,min(a,rib));
    base*=.44+.42*chart.y+.51*tissue.z+.17*line;
    base+=vec3(.053,.046,.006)*(1.-smoothstep(.0,.036,a));
    front*=vec3(1.,.94,.81);
    direct+=through*(.77+.77*rim);
  }
  if(kind==2.){
    float centre=1.-smoothstep(.06,.68,chart.y);
    base=mix(base,vec3(.73,.034,.152),centre*.87);
    base*=.73+.25*chart.y+.08*sin(chart.x*32.+chart.y)+.24*pore.r;
    dome+=vec3(.34,.146,.135)*(1.-night);
    direct+=.93*through;
  }
  if(kind==3.)direct+=.75;
  if(kind==4.)base*=.16+.86*tuft.r;
  float sheen=pow(max(0.,dot(reflect(-view,face),sun)),47.);
  vec3 colour=(front*direct+dome)*base;
  colour+=front*sheen*(.029+.13*wet);
  float deposit=smoothstep(.31,1.05,snow*(.41+.42*n.y+.42*pattern.r+.21*pore.r));
  vec3 ice=vec3(.62,.72,.95)*(dome*(.57+.33*upness)+front*direct*.46);
  ice+=vec3(.048,.084,.11)*(1.-night);
  ice*=.37+.68*pattern.r+.5*pore.r;
  if(kind==4.){
    float cover=smoothstep(.43,.88,tuft.r*.51+tuft.b*.43+.34*pattern.r);
    deposit=cover*min(1.,snow*1.35);
    float sideLight=max(0.,dot(face,normalize(vec3(-.72,.51,-.47))));
    ice*=.36+.76*tuft.r+.58*sideLight;
    ice+=vec3(.89,.37,.22)*(.023+.24*sideLight)*(1.-night);
  }
  colour=mix(colour,ice,deposit);
  vec3 towards=normalize(stroke-site+vec3(0.,185.,0.));
  float veinLight=.48+.71*abs(dot(face,towards));
  float glint=pow(max(0.,dot(reflect(-view,face),towards)),18.);
  colour+=vec3(.48,.7,1.)*glow*(base*veinLight*.94+.056*upness+wet*glint*.74);
  gl_FragColor=vec4(colour,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function de(e,t,n){let r,i,a,o=new h;function s(s,c,l,u){if(r&&(r.visible=!!s),!s)return;let d=Math.round(c.aspect*20)/20,f=[s,d,u].join(`:`);if(i===f)return;let p=le(s,d,c.fov,l,u);r?(r.geometry.dispose(),r.geometry=p):(a=F(),r=new m(p,n(`crown`,ue,{...t,breeze:{value:o},patina:{value:a}})),r.name=`Overlook · near branches`,e.add(r)),i=f}return{frame:s,dispose(){a?.dispose()},update(e){o.set(e.time,e.windX,e.windZ,e.rain)}}}var fe=`
#ifdef FIR
attribute vec4 root;
attribute vec3 grain;
varying vec2 tile;
uniform vec2 wind;
uniform float time;
${n}
#endif
varying vec3 site,n;
varying float green;
void main(){
  site=position;
  green=1.;
  n=normal;
  #ifdef FIR
    float a=6.28*grain.x+position.y*grain.z*.085;
    vec2 side=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz;
    float sway=sin(dot(root.xz,vec2(.17,.14))+time*1.7);
    site.xz=side*(.76+grain.z*.58)+(wind*.0023*sway+stormBend(root.xz))*position.y*position.y;
    n=normalize(vec3(side.x,0.,side.y))*sign(uv.x-.5);
    site=site*root.w+root.xyz;
    green=.63+grain.y*.68;
    tile=vec2((uv.x+floor(grain.x*4.))*.25,uv.y);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(site,1.);
}`,Q=`
varying vec3 site,n;
varying float green;
uniform float time,night,wet,mist,snow,flurry,glow,power;
uniform float foliage;
uniform vec3 sun,beam,horizon;
uniform vec4 layers;
#ifdef WATER
  uniform mat3 toView;
  ${z}
#else
  uniform mat3 toView;
  ${z}
  uniform sampler2D stands;
  vec2 canopyAt(vec2 xz){
    return textureLod(stands,vec2(.5)+.67*xz/(310.+abs(xz)),0.).rg;
  }
#endif
#ifdef FIR
  varying vec2 tile;
  uniform sampler2D firAtlas;
#endif
${L}
${e}
${r}
#ifdef WATER
#else
  uniform float passing;
  uniform vec3 stroke,channelAxis;
  uniform vec4 discharge;
  ${t}
#endif
float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.0832,.0973));
  r+=dot(r,r.yxz+25.37);
  return fract((r.x+r.z)*r.y);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
  vec3 ray=site-cameraPosition;
  float d=length(ray);
  ray/=max(d,.001);
  vec3 N=normalize(n);
  #ifdef FIR
    vec4 tuft=texture2D(firAtlas,tile);
    float threshold=mix(.39,.21,smoothstep(115.,670.,d));
    if(tuft.a<threshold)discard;
    vec3 profile=tuft.rgb/max(.03,tuft.a);
    vec3 plane=normalize(vec3(-n.z,0.,n.x))*sign(dot(vec3(n.z,0.,-n.x),ray));
    float nx=2.*profile.g-1.;
    N=normalize(N*nx+plane*sqrt(max(.02,1.-nx*nx))+vec3(0.,2.*profile.b-.76,0.));
  #endif
  float thick=1.-cloudShadow(site);
  float forward=max(0.,dot(ray,sun));
  float facing=max(0.,dot(N,sun));
  float solar=power*thick;
  float sunlit=solar*(.16+1.94*facing);
  vec3 light=mix(vec3(.39,.55,.98),vec3(.102,.13,.29),night);
  vec3 ll=beam*vec3(1.,.98,.86);
  vec3 col;
  #ifdef WATER
    vec2 x=site.xz;
    float chop=noise(vec2(x.x*.98,x.y*3.1-time))-.5;
    float ripples=noise(vec2(x.x*.57-.34*time,x.y*2.7+time*.9))-.5;
    N=normalize(vec3(chop*.182,1.,.082*ripples));
    vec3 R=reflect(ray,N);
    float h=max(0.,dot(R,sun));
    vec3 reflected=weatherReflection(toView*R);
    float fresnel=.026+.974*pow(1.-clamp(-dot(ray,N),0.,1.),5.);
    float shore=smoothstep(.003,.128,R.y);
    vec3 body=horizon*vec3(.064,.102,.136)*(.72+.28*thick);
    vec3 surface=min(reflected,vec3(3.))*vec3(.65,.78,.966);
    col=mix(body,surface,fresnel*shore)*(.95+.22*chop+.18*ripples);
    col+=ll*solar*(pow(h,98.)*.47+pow(h,796.)*5.2+pow(h,3310.)*27.);
  #else
    float field=noise(site.xz*.08);
    float patches=noise(site.zx*.027+field*.43);
    float detail=noise(site.xz*.634);
    float soil=field*.31+patches*.43+detail*.26;
    vec3 albedo=mix(vec3(.009,.028,.017),vec3(.052,.073,.021),soil);
    #ifdef FIR
      float crown=profile.r*(.79+.41*detail);
      albedo=mix(vec3(.022,.054,.038),vec3(.176,.207,.061),smoothstep(.21,.98,soil));
      albedo*=green*(.205+.925*crown*crown);
      sunlit+=solar*(1.11*pow(forward,6.)+.78)*(1.-facing)*smoothstep(.48,.92,crown);
      light*=.245+.67*crown+.085*N.y;
    #else
      float relief=noise(site.xz*.272+patches);
      albedo*=.32+1.1*smoothstep(.24,.83,relief);
      light*=.56+.51*N.y;
      sunlit*=.6+.58*soil;
      if(foliage>=0.&&d<720.){
        float veil=1.-smoothstep(425.,720.,d);
        float contact=canopyAt(site.xz).r;
        float shade=contact;
        for(int i=1;i<=5;i++){
          float p=float(i);
          float stepM=(.96+.38*p)*p/(.39+max(0.,sun.y)*.59);
          float height=canopyAt(site.xz+sun.xz*stepM).g*20.;
          shade=max(shade,smoothstep(.4,4.,height-sun.y*stepM)*(1.-.058*p));
        }
        light*=1.-.6*contact*veil;
        sunlit*=1.-.91*shade*veil;
      }
    #endif
    if(foliage==2.){
      float stand=smoothstep(.33,.63,.36*noise(site.xz*.011)+.46*patches+.18*field);
      float red=smoothstep(.24,.77,.71*field+.29*detail);
      vec3 oak=mix(vec3(.62,.226,.03),vec3(.297,.048,.009),red);
      albedo=mix(albedo,oak*(.09+3.46*albedo.g),stand);
      sunlit+=solar*stand*pow(forward,4.)*.88;
    }else if(foliage==1.){
      albedo*=vec3(1.51,1.7,1.48);
      sunlit+=solar*pow(forward,3.)*.52;
    }else if(foliage==0.)albedo*=vec3(1.32,1.37,1.18);
    float cap=smoothstep(.08,.81,snow*(N.y+.45+.33*detail));
    if(foliage==3.){
      cap=smoothstep(.3,1.19,snow*(N.y+.19+.45*detail));
      light*=.47+.48*patches+.41*field;
      #ifdef FIR
        light*=.39+.68*crown;
      #endif
    }
    col=mix(albedo*(1.-wet*.41),vec3(.59,.66,.82),cap);
    col*=light+ll*sunlit*1.26;
    if(passing>0.){
      vec2 veil=groundShower(site-cameraPosition);
      col*=1.-passing*veil.x*.34;
      col=mix(col,rainDistanceColour(horizon,veil.x,veil.y),passing*.65*veil.y);
    }
    if(glow>.0001){
      vec3 foot=stroke-site;
      float along=clamp(-dot(foot,channelAxis)/max(1.,dot(channelAxis,channelAxis)),.064,1.);
      vec3 path=foot+channelAxis*along;
      float incidence=max(0.,dot(N,normalize(path)));
      float near=1./(1.+.000112*dot(path,path));
      float pool=1./(1.+.00321*dot(foot,foot));
      float skyFill=(.26+.73*max(0.,N.y))*glow;
      float backlit=pow(max(0.,dot(normalize(path),ray)),4.);
      float energy=(.12+incidence+.29*backlit)*(9.8*discharge.x+1.6*discharge.z)*near;
      vec3 strike=vec3(.39,.584,1.)*(skyFill*.78+energy*2.85);
      col+=(albedo+.005)*strike;
      col+=vec3(.787,.858,1.)*pool*discharge.y*(.54+9.3*incidence);
    }
  #endif
  float tr=weatherTransmission(layers,d,cameraPosition.y,site.y);
  vec3 cool=mix(vec3(.061,.13,.255),vec3(.017,.028,.049),night);
  col=weatherAir(col,horizon,cool,ll,tr,forward,power,mist);
  #ifdef WATER
  #else
    if(glow>.001){
      vec3 toFoot=stroke-cameraPosition;
      float t=clamp(dot(toFoot,ray),0.,d);
      vec3 rel=ray*t-toFoot;
      float localMist=exp(-dot(rel,rel)*.000039);
      float reach=smoothstep(.0,.87,t/max(1.,length(toFoot)));
      vec2 offset=rel.xz-channelAxis.xz*clamp(rel.y/discharge.w,0.,1.);
      float shaft=exp(-dot(offset,offset)*.00009)*smoothstep(-2.,110.,rel.y);
      col+=vec3(.318,.439,1.)*reach*(.29*discharge.y*localMist+.268*glow*shaft);
    }
    // Through a rain curtain the most distant ridge approaches the same
    // scattered sky radiance as the ray just above it.
    if(passing>.001&&d>1230.){
      float aerial=passing*smoothstep(1230.,2740.,d)*(.36+.62*(1.-tr));
      col=mix(col,weatherReflection(toView*ray),aerial);
    }
  #endif
  col+=sunWindow(cameraPosition,ray,d,forward)*.338;
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,$=e=>({value:e});function pe(e,t,n,r,a,o){let c,l,u=oe(),f=Y(!0),g=Y(),_=ce(g,f),v={...t.reflection,toView:$(new w),layers:$(new h),firAtlas:$(u),stands:$(_),...t.shadowUniforms,time:$(0),wind:$(new d),stroke:$(new p),stormAxis:$(new h),stormTiming:$(new h),passing:$(0),discharge:$(new h(0,0,0,1)),channelAxis:$(new p),wet:$(0),night:$(0),mist:$(0),flurry:$(0),snow:$(0),glow:$(0),sun:$(new p),power:$(0),foliage:$(-1),beam:$(new C),horizon:$(new C)},y=new te,b=o&&de(y,v,o);e.add(y);function x(e,t,r){let i=n?n(Q,v,r):new O({vertexShader:fe,fragmentShader:Q,uniforms:v,defines:r,side:2}),a=new m(t,i);a.name=e,a.frustumCulled=!1,y.add(a)}return x(`Watershed`,se(),{}),x(`Reservoir`,new s(2970,3290).rotateX(-Math.PI*.5).translate(0,B,-630),{WATER:1}),x(`Far stand`,f,{FIR:1}),x(`Near stand`,g,{FIR:1}),{groundAt(e,t){return Math.max(J(e,t),B)},place(e,t,n,r){b?.frame(e,t,n,r)},update(e,t,n){b?.update(e),v.foliage.value=n?e.season:-1,v.toView.value.setFromMatrix4(t.matrixWorldInverse),I(e,0,v.layers.value),v.layers.value.y*=2.16,v.layers.value.w+=.0064*e.snow**3+(.0054-.0051*(e.passage?.weight??0))*e.rain**3;let r=e.strike,a=r?.source??e.flash;v.stroke.value.copy(a),r&&(v.stroke.value.y=Math.max(B,J(a.x,a.z))),v.channelAxis.value.set(r?.cloudX??a.x,a.y,r?.cloudZ??a.z).sub(v.stroke.value),v.discharge.value.set(r?.returnStroke??0,r?.impact??0,r?.afterglow??0,Math.max(40,a.y-v.stroke.value.y)),v.time.value=e.time,v.wind.value.set(e.windX,e.windZ),i(e.passage,v.stormAxis.value,v.stormTiming.value),v.passing.value=e.passage?.weight??0;let o=e.passage?.phase??0,s=(n===`after`?.4:n===`blue`?.76:.33*T.smoothstep(o,19.5,23)*(1-T.smoothstep(o,26,30)))*(1-e.rain);s>.001&&(l??=ae({scene:y,seed:313,count:248,groundAt(e,t){let n=J(e,t);return n>-103?n:null}})),l?.update(t,e,s),v.night.value=e.night,v.wet.value=e.wetness,v.mist.value=e.fog,v.snow.value=Math.max(e.snowCover,e.snow*.59),v.flurry.value=e.snow,v.glow.value=e.charge,v.sun.value.copy(e.sun),v.power.value=e.sunlight,v.horizon.value.copy(e.horizon),v.beam.value.copy(e.tint),n===`blue`&&e.moonlight>0&&(v.sun.value.copy(e.moon),v.power.value+=.3*e.moonlight,v.beam.value.setRGB(.34,.54,.99))},get surface(){return c??=Z(r,a),c.surface},frame(t,n,i){if(!i&&!c)return r.render(e,t);c??=Z(r,a),c.render(e,t,n,i)},dispose(){c?.dispose(),l?.dispose(),b?.dispose(),y.removeFromParent(),u.dispose(),_.dispose();for(let e of y.children)e.geometry.dispose(),e.material.dispose()}}}export{pe as createValley};