import{a as e,c as t,d as n,l as r,n as i,o as a,r as o,s,t as c,u as l}from"./index-D_Jolaht.js";import{$ as u,$t as d,D as f,J as p,L as m,Mr as h,Nr as g,Nt as _,Pr as v,St as y,Un as b,V as x,Xn as S,Xt as C,et as w,h as T,jt as E,or as D,p as O,q as k,sr as A,u as j,yt as M}from"./three.core-BOU1Kzv_.js";import{t as N}from"./grain-XNuRjFiz.js";function P(e,t=0,n={}){return n.x=t,n.y=118e-6+43e-6*e.clouds,n.z=15e-6+.013*e.fog*e.fog,n.w=.00123*e.rain+.00187*e.snow,n}var F=`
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
`,ee=`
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
`;function I(){let e=new Uint8Array(1835008),t=new Float32Array(114688),n=873109,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;for(let n=0;n<4;n++){t.fill(-1e3);let i=(r()-.5)*23,a=e=>112+i*e*e+Math.sin(7*e+n)*2.1;function o(r,i,a,o,s,c,l){let u=Math.max(0,Math.floor(r-o)),d=Math.min(223,Math.ceil(r+o)),f=Math.max(0,Math.floor(i-o)),p=Math.min(511,Math.ceil(i+o));for(let m=f;m<=p;m++)for(let f=u;f<=d;f++){let u=(f-r)*(f-r)+(m-i)*(m-i),d=m*224+f;if(u>o*o||a<t[d])continue;t[d]=a;let p=(m*896+n*224+f)*4;e[p]=Math.min(255,255*s),e[p+1]=Math.min(255,Math.max(0,127.5+126*c)),e[p+2]=Math.min(255,Math.max(0,127.5+126*l)),e[p+3]=255}}for(let e=0;e<507;e++){let t=e/512;o(a(t),e,0,3.8-3.1*t,.14,.02,.08)}let s=.107+.105*r(),c=1.1;for(let e=512*s;e<506;e+=6.4+r()*8){let t=e/512,n=(.048+.911*(1-t)**.77)*(.77+.22*r())*224*.48,i=3+Math.floor(r()*5);for(let s=0;s<i;s++){c+=2.4+r()*.63;let i=n*(.81+.22*r()),s=Math.cos(c),l=Math.sin(c),u=.23+.38*r()-.48*t,d=.12+.34*r(),f=e+6*(r()-.5);for(let e=0;e<=i;e+=.92){let n=e/i,c=a(t)+e*s,p=l*e,m=f-e*(u-n*d),h=.23+.39*n+.16*t+.14*l;o(c,m,p,1.3,h,s,.19);let g=r()>.5?1:-1,_=.34*s+.62*l*g,v=.34*l-.62*s*g,y=2+(.18-.116*n)*i*(.55+.58*r()),b=.82*r()-.53+.27*t,x=.74+r()*.45;for(let e=0;e<=y;e+=.91){let t=e/y;o(c+e*_,m+e*(b+.39*t)+r()*2.2,p+e*v,1.71-.78*t,(.75+.4*r())*x*(h+.18*t),s*.7+_*.33,b+.54*t)}}}}}let i=new f(e,896,512);return i.minFilter=y,i.magFilter=M,i.generateMipmaps=!0,i.needsUpdate=!0,i}var L=-106,R=Math.sin,z=Math.cos,B=Math.PI,V=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},H=(e,t,n)=>e+(t-e)*n;function U(e,t){let n=Math.imul(e,11927)^Math.imul(t,35771);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function W(e,t,n){e=e/n+17.1,t=t/n+33.7;let r=Math.floor(e),i=Math.floor(t),a=V(0,1,e-r),o=V(0,1,t-i);return H(H(U(r,i),U(r+1,i),a),H(U(r,i+1),U(r+1,i+1),a),o)-.5}function G(e,t){let n=Math.hypot(e,t);if(n===0)return 47;let r=-t,i=r*(.306+.076*z(r*.0049)),a=Math.abs(e+i+36*R(.011*r)),o=W(e,t,108)*23+W(e,t,51)*9+W(e,t,21)*3+W(e,t,7)*1.6,s=V(.03,.94,a/(n+12)),c=V(.19,.62,a/(n+12)),l=46-n*(.426-.245*s-.039*c)+o*(.41+V(20,390,n))-.014*e,u=-142+82*V(930,1540,n)+(.89+.55*W(e,t,460))*Math.min(393,Math.max(0,a-43))*.74;l=H(l,u+o+63*W(e,t,387),V(228,795,n));let d=W(e,t,1730)*.112+W(e,t,541)*.04+W(e,t,286)*.024+W(e,t,120)*.009,f=-42+n*(-.005+d*.63+.021*R(n*.0041+d*16))+o,p=V(730,1650,n)*Math.min(1,a/(n*.78))*(.21+.53*W(e,t,700));l=H(l,f+p*235,V(610,1540,n)*(.23+.77*V(.08,.54,a/Math.max(1,n)))),l=H(l,f,V(1390,2250,n));let m=218*V(210,398,n)*(1-V(400,795,n));l+=m*(.336+.24*W(e,t,245)+.275*V(.08,.41,e/Math.max(1,n))-.012*V(.36,.73,-e/Math.max(1,n))),l+=84*V(1182,1681,n)*(1-V(1800,2480,n))*(.53+W(e,t,560));let h=V(979,1450,Math.hypot(e,t+405));return l=H(l,Math.max(l,-72+W(e,t,825)*44),h),l-=36*V(87,380,n)*(1-V(453,898,n))*V(.05,.42,e/Math.max(1,n)),n<12&&(l=H(47,l,V(4,12,n))),l+Math.min(1,n/1420)*W(e,t,48)*6}function K(){let e=[],t=[];for(let n=0;n<=215;n++){let r=10*(Math.exp(n*.034)-1)+.01;for(let i=0;i<706;i++){let a=i*2*B/706,o=r*R(a),s=r*z(a);if(e.push(o,G(o,s),s),n===0)continue;let c=i+n*706,l=(i+1)%706+n*706;t.push(c-706,c,l,l,l-706,c-706)}}let n=new j;return n.setAttribute(`position`,new x(e,3)),n.setIndex(t),n.computeVertexNormals(),n.computeBoundingSphere(),n}function q(e=!1){let t=new w,n=[],r=[],i=[],a=[],o=[],s=e?2:3;for(let e=0;e<s;e++){let t=B*e/s,a=.249*z(t),o=.249*R(t),c=n.length/3;for(let e of[0,1])n.push(-a,e,-o,a,e,o),r.push(.008,e,.992,e);i.push(c,c+1,c+3,c,c+3,c+2)}let c=e?176:31,l=e?1900:176,d=e?93800:5300;for(let t=0;t<d;t++){let n=U(t,181)*2*B,r=H(c,l,U(t,102)**(e?.99:.65)),i=r*R(n),s=r*z(n),u=G(i,s);if(u<-107.6)continue;let d=H(6.8,15.2,U(t,3))*(1+.4*W(i,s,37));r<62&&u+d-49>-r*.116||(a.push(i,u-d*.05,s,d),o.push(U(84,t),U(33,t),U(137,t)))}return t.setAttribute(`position`,new x(n,3)),t.setAttribute(`uv`,new x(r,2)),t.setAttribute(`root`,new u(new Float32Array(a),4)),t.setAttribute(`grain`,new u(new Float32Array(o),3)),t.setIndex(i),t.instanceCount=a.length/4,t}function J(...e){let t=1024,n=new Uint8Array(2*t*t),r=e=>t*(.5+.67*e/(310+Math.abs(e)))-.5;for(let i of e){let e=i.attributes.root.array;for(let i=0;i<e.length;i+=4){let a=e[i],o=e[i+2],s=e[i+3];if(a*a+o*o>518400)continue;let c=r(a),l=r(o),u=Math.max(.82,r(a+.29*s)-c),d=Math.max(.82,r(o+.29*s)-l);for(let e=Math.ceil(l-d);e<=l+d;e++)for(let r=Math.ceil(c-u);r<=c+u;r++){let i=((e-l)/d)**2+((r-c)/u)**2;if(i>1)continue;let a=2*(e*t+r),o=(1-i)*(1-i);n[a]=255-(255-n[a])*(1-.94*o),n[a+1]=Math.max(n[a+1],Math.min(255,12.75*s*(1-i)))}}}let i=new f(n,t,t,b);return i.magFilter=i.minFilter=M,i.needsUpdate=!0,i}var Y=`
varying vec2 uvSky;
uniform sampler2D plate;
uniform vec2 flip,texel;
uniform vec4 calendar;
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
  vec3 rgb=texture2D(plate,p).rgb;
  vec3 ray=normalize(toRay*vec3(uvSky*2.-1.,1.));
  if(calendar.x>=0.)rgb=develop(rgb,ray);
  vec2 xy=uvSky-.5;
  float vignette=1.-step(0.,calendar.x)*.24*dot(xy,xy);
  gl_FragColor=vec4(rgb*vignette,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function X(e,t){let n=new D,r=new C(-1,1,1,-1,0,1),i=new S(1,1,{type:p,depthBuffer:!0}),a=e.isWebGPURenderer,o=a?new h(1,-1):new h(0,1),s=new h,c=new v,l=new E,u=new E,f=new g,m=new h,y=Object.fromEntries(Object.entries({plate:i.texture,flip:o,calendar:c,toRay:l,sunlight:f,texel:m}).map(([e,t])=>[e,{value:t}])),b=a?t(y,Y,`season`):new A({uniforms:y,fragmentShader:Y,vertexShader:`varying vec2 uvSky;void main(){uvSky=uv;gl_Position=vec4(position.xy,0.,1.);}`});b.depthTest=b.depthWrite=!1,b.name=`Seasons · colour`;let x=new _(new d(2,2),b);n.add(x);function w(t,a,o,d){e.getDrawingBufferSize(s),i.setSize(s.x,s.y),m.set(1/s.x,1/s.y),c.set(d?o.season:-1,o.sunset,o.rain,o.night),f.copy(o.sun);let p=a.projectionMatrix.elements;l.setFromMatrix4(a.matrixWorld).multiply(u.set(1/p[0],0,p[8]/p[0],0,1/p[5],p[9]/p[5],0,0,-1));let h=e.getRenderTarget();try{e.setRenderTarget(i),e.render(t,a)}finally{e.setRenderTarget(h)}e.render(n,r)}function T(){i.dispose(),b.dispose(),x.geometry.dispose()}return{render:w,dispose:T,surface:{scene:n,image:i.texture}}}function Z(i,o,u,d,f){let p=c[i].pitch,h=new m(p,d,0,`YXZ`),g=Math.tan(u*Math.PI/360),_=(e,t,r)=>n((2*e-1)*g*o,(1-2*t)*g,-1).multiplyScalar(r).applyEuler(h).add(n(0,52,0)),v=new e(40960),y=s(657),b=()=>y()*2-1,x=(e,t)=>n(Math.cos(e)*t,0,Math.sin(e)*t),S=[.096,.04,.021],C=i===`spring`,w=i===`summer`,T=f===`low`;function E(e,t,r,i,a,o,s,c,l){let u=t.normalize(),d=n().crossVectors(u,r).normalize(),f=n().crossVectors(d,u).normalize(),p=n(),m=n(),h=s===2,g=h?4:6,_=h&&!T?4:2,y=b();for(let t=0;t<=g;t++){let n=t/g,r=Math.sin(Math.PI*n),b=h?.13+.86*Math.sin(n*2.35):.01+r**.69*(1.12-.31*n),x=h?.36*n*n:.11*r-.18*n*n;for(let r=0;r<=_;r++){let S=r*2/_-1,C=S*b*a,w=h?n**3*(.076*(1-S*S)-.12*S**4):0,T=a*b*(h?.34*S*S:-.27*Math.abs(S));m.copy(e).addScaledVector(u,(n+w)*i).addScaledVector(d,C).addScaledVector(f,x*i+T+C*n*.31*y),p.copy(f).addScaledVector(u,h?-.7*n:.31*n-.28*Math.cos(n*Math.PI)).addScaledVector(d,(h?-.69:.31)*S-n*.31*y).normalize();let E=v.vertex(m,p,.5+S*.5,n,c,s,C,n*i,l,o+.055*i*n);t<g&&r<_&&v.cell(E,_+1)}}}function D(e,i,o){let s=n(b()*.96,b()*.91,.42+.78*y()).normalize().applyEuler(h),c=n().crossVectors(s,l).normalize(),u=n().crossVectors(c,s),d=y(),f=d*r,p=y(),m=[.99,.23+.56*p,.39+.47*p],g=e.clone().addScaledVector(s,i*.17);for(let t=0;t<5;t++){let n=f+r*t/5+.066*b();E(e,c.clone().multiplyScalar(Math.cos(n)).addScaledVector(u,Math.sin(n)).addScaledVector(s,(t%2?.15:-.07)+.11*b()),s,i*(1+.11*b()),i*.51,o,2,m,d)}t(v,g,n(.24,.23,.22).multiplyScalar(i),[.96,.28,.021],3,d,6,.05,o);for(let e=0;e<(T?3:7);e++){let l=f+r*e/7,p=g.clone().addScaledVector(c,i*.27*Math.cos(l)).addScaledVector(u,i*.27*Math.sin(l)).addScaledVector(s,i*(.33+.21*b()));a(v,[g,p],[.024*i,.018*i],[.65,.23,.043],d,3,0,0,o),t(v,p,n(.061,.08,.066).multiplyScalar(i),[1,.52,.07],3,d,4,0,o)}}function k(e,i,o,s,c,u){let d=r*y(),f=x(d,1),p=n(c*Math.cos(i),Math.sin(i),b()*.8).normalize().applyEuler(h).multiplyScalar(o),m=e.clone().add(p),g=e.clone().addScaledVector(p,.53).addScaledVector(l,-o*.127),_=.018*o;a(v,[e,g,m],[.0042,.0027,.0011],S,y(),5,0,_,s);for(let r=1;r<=u;r++){let i=r/u,o=g.clone().lerp(i<.5?e:m,Math.abs(2*i-1)),c=s+_*i,p=x(d+r*2.4,.69+.26*y()).addScaledVector(l,.78*b()-.24),h=(C?.079:.16)*(.59+.7*y()),S=C?[.071,.19,.018]:w?[.046,.145,.022]:[.41,.03+.119*y(),.015];if(E(o,p,f.clone().addScaledVector(l,1.67),h,.31*h,c,1,S,y()),!C||r<u-1&&y()>.09)continue;let T=n(.023*b(),.019*b(),.022*b()),O=o.clone().add(T);a(v,[o,O],[.0013,9e-4],[.137,.086,.013],0,4,0,0,c),r===u||y()>.34?D(O,.017+.016*y(),c):t(v,O,n(.007,.012,.008),[.91,.094,.156],2,y(),7,.04,c)}}function A(e,t,n,r){let i=new O(e.map(e=>_(...e))).getPoints(28),o=.0066,s=i[0].clone();s.y=G(s.x,s.z)-.09;let c=s.clone().lerp(i[0],.85);c.x-=r*.18,a(v,[s,c,i[0]],[.16,.098,t],S,1.61,10,.072),a(v,i,i.map((e,n)=>t*(1-.98*n/28)**.8),S,3.98,9,.074,o);for(let e=0;e<n;e++){let t=Math.round(4+24*(e+y())/n),a=.32+(e%2?1.06:-1.12)+b()*.68,s=(C?.129:.18)*(.56+.76*y());k(i[t],a,s,o*t/28,r,T?3:5)}}function j(e,t,n,r){let i=_(e,t,n),a=i.clone();a.y=G(a.x,a.z)-.28;let o=(i.y-a.y)*(.216+.04*y());for(let e=0;e<4;e++){let t=e*Math.PI/4+d+b()*.18,n=x(t+Math.PI*.5,1),s=v.count;for(let e=0;e<2;e++)for(let s=0;s<2;s++){let c=(e?i:a).clone().add(x(t,(s*2-1)*o)),l=(r+.008+.984*s)*.25;v.vertex(c,n,l,e,[.028,.074,.041],4,s,e,r,e*.016)}v.cell(s,2)}}return C?(A([[1.18,.73,1.26],[1.04,.34,1.24],[.9,.18,1.11],[.73,.14,1.04],[.61,.268,.92]],.049,27,-1),A([[1.14,.36,1.43],[.914,.13,1.53],[.86,.016,1.4],[.63,-.04,1.31]],.034,19,-1),A([[-.16,1.08,1.72],[-.045,.65,1.43],[.081,.57,1.33],[.137,.408,1.48]],.048,19,1)):w?(A([[1.16,.45,1.72],[.99,.186,1.46],[.93,.031,1.83],[.72,-.034,1.51]],.056,23,-1),A([[-.32,1.13,1.41],[-.09,.84,1.56],[.018,.815,1.51],[.147,.752,1.41]],.051,15,1)):i===`winter`?(j(.987,.033,11.4,1),j(.881,.32,16.3,0),j(-.017,.233,9.3,2),j(.082,.492,13.2,3)):A([[1.19,.73,1.81],[1.06,.233,1.65],[.947,.123,1.58],[.845,-.017,1.5]],.052,19,-1),v.geometry()}var te=`
uniform vec3 sun,beam;
uniform vec3 eyePoint;
uniform float snow,night,glow,power,wet;
uniform sampler2D firAtlas,patina;
`+o+`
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
  colour+=vec3(.52,.61,.8)*glow;
  gl_FragColor=vec4(colour,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function ne(e,t,n){let r,i,a,o=new v;function s(s,c,l,u){if(r&&(r.visible=!!s),!s)return;let d=Math.round(c.aspect*20)/20,f=[s,d,u].join(`:`);if(i===f)return;let p=Z(s,d,c.fov,l,u);r?(r.geometry.dispose(),r.geometry=p):(a=N(),r=new _(p,n(`crown`,te,{...t,breeze:{value:o},patina:{value:a}})),r.name=`Overlook · near branches`,e.add(r)),i=f}return{frame:s,dispose(){a?.dispose()},update(e){o.set(e.time,e.windX,e.windZ,e.rain)}}}var re=`
#ifdef FIR
attribute vec4 root;
attribute vec3 grain;
varying vec2 tile;
uniform vec2 wind;
uniform float time;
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
    site.xz=side*(.76+grain.z*.58)+wind*.0023*sway*position.y*position.y;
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
  ${ee}
#else
  uniform sampler2D stands;
  vec2 canopyAt(vec2 xz){
    return textureLod(stands,vec2(.5)+.67*xz/(310.+abs(xz)),0.).rg;
  }
#endif
#ifdef FIR
  varying vec2 tile;
  uniform sampler2D firAtlas;
#endif
${F}
${o}
${i}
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
    col+=vec3(.12,.19,.28)*glow;
  #endif
  float tr=weatherTransmission(layers,d,cameraPosition.y,site.y);
  vec3 cool=mix(vec3(.061,.13,.255),vec3(.017,.028,.049),night);
  col=weatherAir(col,horizon,cool,ll,tr,forward,power,mist);
  col+=sunWindow(cameraPosition,ray,d,forward)*.338;
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,$=e=>({value:e});function ie(e,t,n,r,i,a){let o,s=I(),c=q(!0),l=q(),u=J(l,c),f={...t.reflection,toView:$(new E),layers:$(new v),firAtlas:$(s),stands:$(u),...t.shadowUniforms,time:$(0),wind:$(new h),wet:$(0),night:$(0),mist:$(0),flurry:$(0),snow:$(0),glow:$(0),sun:$(new g),power:$(0),foliage:$(-1),beam:$(new T),horizon:$(new T)},p=new k,m=a&&ne(p,f,a);e.add(p);function y(e,t,r){let i=n?n(Q,f,r):new A({vertexShader:re,fragmentShader:Q,uniforms:f,defines:r,side:2}),a=new _(t,i);a.name=e,a.frustumCulled=!1,p.add(a)}return y(`Watershed`,K(),{}),y(`Reservoir`,new d(2970,3290).rotateX(-Math.PI*.5).translate(0,L,-630),{WATER:1}),y(`Far stand`,c,{FIR:1}),y(`Near stand`,l,{FIR:1}),{groundAt(e,t){return Math.max(G(e,t),L)},place(e,t,n,r){m?.frame(e,t,n,r)},update(e,t,n){m?.update(e),f.foliage.value=n?e.season:-1,f.toView.value.setFromMatrix4(t.matrixWorldInverse),P(e,0,f.layers.value),f.layers.value.y*=2.16,f.layers.value.w+=.0064*e.snow**3+.0054*e.rain**3,f.time.value=e.time,f.wind.value.set(e.windX,e.windZ),f.night.value=e.night,f.wet.value=e.wetness,f.mist.value=e.fog,f.snow.value=Math.max(e.snowCover,e.snow*.59),f.flurry.value=e.snow,f.glow.value=e.charge,f.sun.value.copy(e.sun),f.power.value=e.sunlight,f.horizon.value.copy(e.horizon),f.beam.value.copy(e.tint)},get surface(){return o??=X(r,i),o.surface},frame(t,n,a){if(!a&&!o)return r.render(e,t);o??=X(r,i),o.render(e,t,n,a)},dispose(){o?.dispose(),m?.dispose(),p.removeFromParent(),s.dispose(),u.dispose();for(let e of p.children)e.geometry.dispose(),e.material.dispose()}}}export{ie as createValley};