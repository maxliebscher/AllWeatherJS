import{a as e,f as t,i as n,o as r,u as i}from"./curtain-Bl2RvArP.js";import{Co as a,Dr as o,Fs as s,Gi as c,Gn as l,Hn as u,Is as d,Jr as f,Kr as p,Nn as m,Ps as h,Pt as g,Qr as _,So as v,Un as y,V as b,Y as x,Yr as S,Zi as C,Zr as w,eo as T,et as E,jn as D,jr as O,lo as ee,pn as k,sn as te}from"./three.core-BkCwB-2w.js";import{a as A,c as j,i as ne,n as re,o as M,r as N,s as P,t as ie}from"./grain-D3UnvWZR.js";import{n as F}from"./start-B8QZShnj.js";function I(e,t=0,n={}){return n.x=t,n.y=118e-6+43e-6*e.clouds,n.z=15e-6+.013*e.fog*e.fog,n.w=.00123*e.rain+.00187*e.snow,n}var L=`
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
`;function ae(e){let t=new Uint8Array(40960),n=Float32Array.from({length:4096},e);function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n[(r&63)+64*(i&63)],c=n[(r+1&63)+64*(i&63)],l=n[(r&63)+64*(i+1&63)],u=n[(r+1&63)+64*(i+1&63)];return(s+a*(c-s))*(1-o)+(l+a*(u-l))*o}for(let e=0;e<10240;e++){let n=(e%160+.5)/160,i=(Math.floor(e/160)+.5)/64,a=r(n*7,i*3),o=r(n*17+a,i*8+a),s=r(n*44+o,i*16+o),c=(n-.5)*2,l=(i-.5)*2+.48*(o-.5)+.42*(a-.5),u=Math.max(0,1-c*c-l*l);t[4*e]=t[4*e+1]=t[4*e+2]=255,t[4*e+3]=Math.min(255,255*u*u*(.23+.82*a+.34*o+.27*s))}let i=new g(t,160,64);return i.minFilter=i.magFilter=o,i.needsUpdate=!0,i}function oe({scene:e,groundAt:t,origin:n={x:0,z:0},radius:r=880,count:i=192,seed:a=1}={}){if(!e?.isObject3D||typeof t!=`function`)throw TypeError(`Expected a scene and groundAt(x,z)`);if(!Number.isFinite(r)||r<=0||!Number.isInteger(i)||i<1||i>4096||!Number.isInteger(a)||!Number.isFinite(n?.x)||!Number.isFinite(n?.z))throw RangeError(`Invalid mist patch`);let o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,s=[];for(let e=0;e<i;e++){let e=o()*2*Math.PI,i=r*(.07+.93*o()),a=n.x+i*Math.cos(e),c=n.z+i*Math.sin(e),l=t(a,c);if(!Number.isFinite(l))continue;let u=r*(.11+.18*o());s.push({x:a,y:l,z:c,w:u,h:u*(.12+.19*o()),phase:o()*Math.PI*2})}let c=ae(o),u=new _({map:c,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,fog:!1,opacity:0}),d=new l(new C(1,1),u,Math.max(1,s.length));d.count=s.length,d.visible=d.frustumCulled=!1,d.name=`AllWeatherJS · mist`,d.renderOrder=1,d.raycast=()=>{};let f=new S;e.add(d);let p=!1,m,h,g;function v(e,t,n=0){if(p)return;let r=Number.isFinite(n)?Math.min(1,Math.max(0,n)):0;if(d.visible=d.count>0&&r>.001,!d.visible)return;let i=t.night;u.color.setRGB(.79-.69*i,.752-.525*i,.71-.284*i),u.opacity=r*(.32+.045*i),e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,o=Math.atan2(-a[2],a[0]);if(m===t.time&&h===o&&g===t.speed)return;m=t.time,h=o,g=t.speed;let c=1+Math.min(3,g*.14);for(let e=0;e<s.length;e++){let t=s[e],n=t.phase+.084*m,r=.51+.29*Math.sin(n*1.72),i=t.w*(1+.14*Math.sin(n)),a=t.h*(.92+.19*Math.sin(1.43*n)),l=.031*t.w*c;f.makeRotationY(o);let u=f.elements;u[0]*=i,u[2]*=i,u[5]=a,f.setPosition(t.x+l*Math.cos(n),t.y+a*r,t.z+l*Math.sin(n)),d.setMatrixAt(e,f)}d.instanceMatrix.needsUpdate=!0}function y(){p||(p=!0,d.visible=!1,d.removeFromParent(),d.dispose(),d.geometry.dispose(),u.dispose(),c.dispose())}return{mesh:d,update:v,dispose:y}}var R=`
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
`;function se(){let e=new Uint8Array(1835008),t=new Float32Array(114688),n=873109,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296;for(let n=0;n<4;n++){t.fill(-1e3);let i=(r()-.5)*23,a=e=>112+i*e*e+Math.sin(7*e+n)*2.1;function o(r,i,a,o,s,c,l){let u=Math.max(0,Math.floor(r-o)),d=Math.min(223,Math.ceil(r+o)),f=Math.max(0,Math.floor(i-o)),p=Math.min(511,Math.ceil(i+o));for(let m=f;m<=p;m++)for(let f=u;f<=d;f++){let u=(f-r)*(f-r)+(m-i)*(m-i),d=m*224+f;if(u>o*o||a<t[d])continue;t[d]=a;let p=(m*896+n*224+f)*4;e[p]=Math.min(255,255*s),e[p+1]=Math.min(255,Math.max(0,127.5+126*c)),e[p+2]=Math.min(255,Math.max(0,127.5+126*l)),e[p+3]=255}}for(let e=0;e<507;e++){let t=e/512;o(a(t),e,0,3.8-3.1*t,.14,.02,.08)}let s=.107+.105*r(),c=1.1;for(let e=512*s;e<506;e+=6.4+r()*8){let t=e/512,n=(.048+.911*(1-t)**.77)*(.77+.22*r())*224*.48,i=3+Math.floor(r()*5);for(let s=0;s<i;s++){c+=2.4+r()*.63;let i=n*(.81+.22*r()),s=Math.cos(c),l=Math.sin(c),u=.23+.38*r()-.48*t,d=.12+.34*r(),f=e+6*(r()-.5);for(let e=0;e<=i;e+=.92){let n=e/i,c=a(t)+e*s,p=l*e,m=f-e*(u-n*d),h=.23+.39*n+.16*t+.14*l;o(c,m,p,1.3,h,s,.19);let g=r()>.5?1:-1,_=.34*s+.62*l*g,v=.34*l-.62*s*g,y=2+(.18-.116*n)*i*(.55+.58*r()),b=.82*r()-.53+.27*t,x=.74+r()*.45;for(let e=0;e<=y;e+=.91){let t=e/y;o(c+e*_,m+e*(b+.39*t)+r()*2.2,p+e*v,1.71-.78*t,(.75+.4*r())*x*(h+.18*t),s*.7+_*.33,b+.54*t)}}}}}let i=new g(e,896,512);return i.minFilter=O,i.magFilter=o,i.generateMipmaps=!0,i.needsUpdate=!0,i}var z=-106,B=Math.sin,V=Math.cos,H=Math.PI,U=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},W=(e,t,n)=>e+(t-e)*n;function G(e,t){let n=Math.imul(e,11927)^Math.imul(t,35771);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function K(e,t,n){e=e/n+17.1,t=t/n+33.7;let r=Math.floor(e),i=Math.floor(t),a=U(0,1,e-r),o=U(0,1,t-i);return W(W(G(r,i),G(r+1,i),a),W(G(r,i+1),G(r+1,i+1),a),o)-.5}function q(e,t){let n=Math.hypot(e,t);if(n===0)return 47;let r=-t,i=r*(.306+.076*V(r*.0049)),a=Math.abs(e+i+36*B(.011*r)),o=K(e,t,108)*23+K(e,t,51)*9+K(e,t,21)*3+K(e,t,7)*1.6,s=U(.03,.94,a/(n+12)),c=U(.19,.62,a/(n+12)),l=46-n*(.426-.245*s-.039*c)+o*(.41+U(20,390,n))-.014*e,u=-142+82*U(930,1540,n)+(.89+.55*K(e,t,460))*Math.min(393,Math.max(0,a-43))*.74;l=W(l,u+o+63*K(e,t,387),U(228,795,n));let d=K(e,t,1730)*.112+K(e,t,541)*.04+K(e,t,286)*.024+K(e,t,120)*.009,f=-42+n*(-.005+d*.63+.021*B(n*.0041+d*16))+o,p=U(730,1650,n)*Math.min(1,a/(n*.78))*(.21+.53*K(e,t,700));l=W(l,f+p*235,U(610,1540,n)*(.23+.77*U(.08,.54,a/Math.max(1,n)))),l=W(l,f,U(1390,2250,n));let m=218*U(210,398,n)*(1-U(400,795,n));l+=m*(.336+.24*K(e,t,245)+.275*U(.08,.41,e/Math.max(1,n))-.012*U(.36,.73,-e/Math.max(1,n))),l+=84*U(1182,1681,n)*(1-U(1800,2480,n))*(.53+K(e,t,560));let h=U(979,1450,Math.hypot(e,t+405));return l=W(l,Math.max(l,-72+K(e,t,825)*44),h),l-=36*U(87,380,n)*(1-U(453,898,n))*U(.05,.42,e/Math.max(1,n)),n<12&&(l=W(47,l,U(4,12,n))),l+Math.min(1,n/1420)*K(e,t,48)*6}function ce(){let e=[],t=[];for(let n=0;n<=215;n++){let r=10*(Math.exp(n*.034)-1)+.01;for(let i=0;i<706;i++){let a=i*2*H/706,o=r*B(a),s=r*V(a);if(e.push(o,q(o,s),s),n===0)continue;let c=i+n*706,l=(i+1)%706+n*706;t.push(c-706,c,l,l,l-706,c-706)}}let n=new b;return n.setAttribute(`position`,new k(e,3)),n.setIndex(t),n.computeVertexNormals(),n.computeBoundingSphere(),n}function J(e=!1){let t=new y,n=[],r=[],i=[],a=[],o=[],s=e?2:3;for(let e=0;e<s;e++){let t=H*e/s,a=.249*V(t),o=.249*B(t),c=n.length/3;for(let e of[0,1])n.push(-a,e,-o,a,e,o),r.push(.008,e,.992,e);i.push(c,c+1,c+3,c,c+3,c+2)}let c=e?176:31,l=e?1900:176,d=e?93800:5300;for(let t=0;t<d;t++){let n=G(t,181)*2*H,r=W(c,l,G(t,102)**(e?.99:.65)),i=r*B(n),s=r*V(n),u=q(i,s);if(u<-107.6)continue;let d=W(6.8,15.2,G(t,3))*(1+.4*K(i,s,37));r<62&&u+d-49>-r*.116||(a.push(i,u-d*.05,s,d),o.push(G(84,t),G(33,t),G(137,t)))}return t.setAttribute(`position`,new k(n,3)),t.setAttribute(`uv`,new k(r,2)),t.setAttribute(`root`,new u(new Float32Array(a),4)),t.setAttribute(`grain`,new u(new Float32Array(o),3)),t.setIndex(i),t.instanceCount=a.length/4,t}function le(...e){let t=1024,n=new Uint8Array(2*t*t),r=e=>t*(.5+.67*e/(310+Math.abs(e)))-.5;for(let i of e){let e=i.attributes.root.array;for(let i=0;i<e.length;i+=4){let a=e[i],o=e[i+2],s=e[i+3];if(a*a+o*o>518400)continue;let c=r(a),l=r(o),u=Math.max(.82,r(a+.29*s)-c),d=Math.max(.82,r(o+.29*s)-l);for(let e=Math.ceil(l-d);e<=l+d;e++)for(let r=Math.ceil(c-u);r<=c+u;r++){let i=((e-l)/d)**2+((r-c)/u)**2;if(i>1)continue;let a=2*(e*t+r),o=(1-i)*(1-i);n[a]=255-(255-n[a])*(1-.94*o),n[a+1]=Math.max(n[a+1],Math.min(255,12.75*s*(1-i)))}}}let i=new g(n,t,t,T);return i.magFilter=i.minFilter=o,i.needsUpdate=!0,i}var Y=`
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
`;function X(e,t){let n=new v,r=new c(-1,1,1,-1,0,1),i=new ee(1,1,{type:m,depthBuffer:!0}),o=e.isWebGPURenderer,l=o?new h(1,-1):new h(0,1),u=new h,p=new d,g=new f,_=new f,y=new s,b=new h,x=new d,S=Object.fromEntries(Object.entries({plate:i.texture,flip:l,calendar:p,toRay:g,sunlight:y,texel:b,shimmer:x}).map(([e,t])=>[e,{value:t}])),T=o?t(S,Y,`season`):new a({uniforms:S,fragmentShader:Y,vertexShader:`varying vec2 uvSky;void main(){uvSky=uv;gl_Position=vec4(position.xy,0.,1.);}`});T.depthTest=T.depthWrite=!1,T.name=`Seasons · colour`;let E=new w(new C(2,2),T);n.add(E);function D(t,a,o,s){e.getDrawingBufferSize(u),i.setSize(u.x,u.y),b.set(1/u.x,1/u.y),p.set(s?o.season:-1,o.sunset,Math.max(o.rain,o.charge*.73),o.night),x.set(o.time%4096,s===`summer`?o.sunlight*(1-o.rain):0,s===`blue`?o.night:0,s===`after`?o.sunlight:0),y.copy(o.sun);let c=a.projectionMatrix.elements;g.setFromMatrix4(a.matrixWorld).multiply(_.set(1/c[0],0,c[8]/c[0],0,1/c[5],c[9]/c[5],0,0,-1));let l=e.getRenderTarget();try{e.setRenderTarget(i),e.render(t,a)}finally{e.setRenderTarget(l)}e.render(n,r)}function O(){i.dispose(),T.dispose(),E.geometry.dispose()}return{render:D,dispose:O,surface:{scene:n,image:i.texture}}}function ue(e,t,n,r,i){let a=F[e].pitch,o=new te(a,r,0,`YXZ`),s=Math.tan(n*Math.PI/360),c=(e,n,r)=>j((2*e-1)*s*t,(1-2*n)*s,-1).multiplyScalar(r).applyEuler(o).add(j(0,52,0)),l=new re(40960),u=ne(657),d=()=>u()*2-1,f=(e,t)=>j(Math.cos(e)*t,0,Math.sin(e)*t),p=[.096,.04,.021],m=e===`spring`,h=e===`summer`||e===`after`||e===`blue`,g=i===`low`;function _(e,t,n,r,i,a,o,s,c){let u=t.normalize(),f=j().crossVectors(u,n).normalize(),p=j().crossVectors(f,u).normalize(),m=j(),h=j(),_=o===2,v=_?4:6,y=_&&!g?4:2,b=d();for(let t=0;t<=v;t++){let n=t/v,d=Math.sin(Math.PI*n),g=_?.13+.86*Math.sin(n*2.35):.01+d**.69*(1.12-.31*n),x=_?.36*n*n:.11*d-.18*n*n;for(let d=0;d<=y;d++){let S=d*2/y-1,C=S*g*i,w=_?n**3*(.076*(1-S*S)-.12*S**4):0,T=i*g*(_?.34*S*S:-.27*Math.abs(S));h.copy(e).addScaledVector(u,(n+w)*r).addScaledVector(f,C).addScaledVector(p,x*r+T+C*n*.31*b),m.copy(p).addScaledVector(u,_?-.7*n:.31*n-.28*Math.cos(n*Math.PI)).addScaledVector(f,(_?-.69:.31)*S-n*.31*b).normalize();let E=l.vertex(h,m,.5+S*.5,n,s,o,C,n*r,c,a+.055*r*n);t<v&&d<y&&l.cell(E,y+1)}}}function v(e,t,n){let r=j(d()*.96,d()*.91,.42+.78*u()).normalize().applyEuler(o),i=j().crossVectors(r,P).normalize(),a=j().crossVectors(i,r),s=u(),c=s*M,f=u(),p=[.99,.23+.56*f,.39+.47*f],m=e.clone().addScaledVector(r,t*.17);for(let o=0;o<5;o++){let l=c+M*o/5+.066*d();_(e,i.clone().multiplyScalar(Math.cos(l)).addScaledVector(a,Math.sin(l)).addScaledVector(r,(o%2?.15:-.07)+.11*d()),r,t*(1+.11*d()),t*.51,n,2,p,s)}A(l,m,j(.24,.23,.22).multiplyScalar(t),[.96,.28,.021],3,s,6,.05,n);for(let e=0;e<(g?3:7);e++){let o=c+M*e/7,u=m.clone().addScaledVector(i,t*.27*Math.cos(o)).addScaledVector(a,t*.27*Math.sin(o)).addScaledVector(r,t*(.33+.21*d()));N(l,[m,u],[.024*t,.018*t],[.65,.23,.043],s,3,0,0,n),A(l,u,j(.061,.08,.066).multiplyScalar(t),[1,.52,.07],3,s,4,0,n)}}function y(e,t,n,r,i,a){let s=M*u(),c=f(s,1),g=j(i*Math.cos(t),Math.sin(t),d()*.8).normalize().applyEuler(o).multiplyScalar(n),y=e.clone().add(g),b=e.clone().addScaledVector(g,.53).addScaledVector(P,-n*.127),x=.018*n;N(l,[e,b,y],[.0042,.0027,.0011],p,u(),5,0,x,r);for(let t=1;t<=a;t++){let n=t/a,i=b.clone().lerp(n<.5?e:y,Math.abs(2*n-1)),o=r+x*n,p=f(s+t*2.4,.69+.26*u()).addScaledVector(P,.78*d()-.24),g=(m?.079:.16)*(.59+.7*u()),S=m?[.071,.19,.018]:h?[.046,.145,.022]:[.41,.03+.119*u(),.015];if(_(i,p,c.clone().addScaledVector(P,1.67),g,.31*g,o,1,S,u()),!m||t<a-1&&u()>.09)continue;let C=j(.023*d(),.019*d(),.022*d()),w=i.clone().add(C);N(l,[i,w],[.0013,9e-4],[.137,.086,.013],0,4,0,0,o),t===a||u()>.34?v(w,.017+.016*u(),o):A(l,w,j(.007,.012,.008),[.91,.094,.156],2,u(),7,.04,o)}}function b(e,t,n,r){let i=new x(e.map(e=>c(...e))).getPoints(28),a=.0066,o=i[0].clone();o.y=q(o.x,o.z)-.09;let s=o.clone().lerp(i[0],.85);s.x-=r*.18,N(l,[o,s,i[0]],[.16,.098,t],p,1.61,10,.072),N(l,i,i.map((e,n)=>t*(1-.98*n/28)**.8),p,3.98,9,.074,a);for(let e=0;e<n;e++){let t=Math.round(4+24*(e+u())/n),o=.32+(e%2?1.06:-1.12)+d()*.68,s=(m?.129:.18)*(.56+.76*u());y(i[t],o,s,a*t/28,r,g?3:5)}}function S(e,t,n,i){let a=c(e,t,n),o=a.clone();o.y=q(o.x,o.z)-.28;let s=(a.y-o.y)*(.216+.04*u());for(let e=0;e<4;e++){let t=e*Math.PI/4+r+d()*.18,n=f(t+Math.PI*.5,1),c=l.count;for(let e=0;e<2;e++)for(let r=0;r<2;r++){let c=(e?a:o).clone().add(f(t,(r*2-1)*s)),u=(i+.008+.984*r)*.25;l.vertex(c,n,u,e,[.028,.074,.041],4,r,e,i,e*.016)}l.cell(c,2)}}return m?(b([[1.18,.73,1.26],[1.04,.34,1.24],[.9,.18,1.11],[.73,.14,1.04],[.61,.268,.92]],.049,27,-1),b([[1.14,.36,1.43],[.914,.13,1.53],[.86,.016,1.4],[.63,-.04,1.31]],.034,19,-1),b([[-.16,1.08,1.72],[-.045,.65,1.43],[.081,.57,1.33],[.137,.408,1.48]],.048,19,1)):h?(b([[1.16,.45,1.72],[.99,.186,1.46],[.93,.031,1.83],[.72,-.034,1.51]],.056,23,-1),b([[-.32,1.13,1.41],[-.09,.84,1.56],[.018,.815,1.51],[.147,.752,1.41]],.051,15,1)):e===`winter`?(S(.987,.033,11.4,1),S(.881,.32,16.3,0),S(-.017,.233,9.3,2),S(.082,.492,13.2,3)):b([[1.19,.73,1.81],[1.06,.233,1.65],[.947,.123,1.58],[.845,-.017,1.5]],.052,19,-1),l.geometry()}var de=`
uniform vec3 sun,beam,stroke;
uniform vec3 eyePoint;
uniform float snow,night,glow,power,wet;
uniform sampler2D firAtlas,patina;
`+r+`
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
`;function fe(e,t,n){let r,i,a,o=new d;function s(s,c,l,u){if(r&&(r.visible=!!s),!s)return;let d=Math.round(c.aspect*20)/20,f=[s,d,u].join(`:`);if(i===f)return;let p=ue(s,d,c.fov,l,u);r?(r.geometry.dispose(),r.geometry=p):(a=ie(),r=new w(p,n(`crown`,de,{...t,breeze:{value:o},patina:{value:a}})),r.name=`Overlook · near branches`,e.add(r)),i=f}return{frame:s,dispose(){a?.dispose()},update(e){o.set(e.time,e.windX,e.windZ,e.rain)}}}var Z=i+`
uniform vec4 impactWave;
vec2 crownBend(vec2 rootXZ){
  vec2 bend=stormBend(rootXZ);
  if(impactWave.w<=0.)return bend;
  vec2 delta=rootXZ-impactWave.xy;
  float radius=length(delta);
  float age=impactWave.z-radius/343.;
  if(age>0.&&age<1.6){
    float falloff=1./(1.+radius*(.018+.00036*radius));
    float flex=sin(15.*age)*exp(-4.6*age)*falloff;
    bend+=delta/max(1.,radius)*(.135*impactWave.w*flex);
  }
  return bend;
}`,pe=`
#ifdef FIR
attribute vec4 root;
attribute vec3 grain;
varying vec2 tile;
uniform vec2 wind;
uniform float time;
${Z}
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
    site.xz=side*(.76+grain.z*.58)+(wind*.0023*sway+crownBend(root.xz))*position.y*position.y;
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
uniform vec3 stroke,channelAxis;
uniform vec4 discharge;
uniform vec3 sun,beam,horizon;
uniform vec4 layers;
#ifdef WATER
  uniform mat3 toView;
  ${R}
#else
  uniform mat3 toView;
  ${R}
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
${r}
${e}
#ifdef WATER
#else
  uniform float passing,skyFill,localRain;
  ${n}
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
    // Intersect the reflected ray with the vertical extent of the strike.
    // Each wavelet sees a different part of the tilted channel.
    if(glow>.0001){
      vec3 delta=stroke-site;
      float reach=length(delta.xz)/max(.01,length(R.xz));
      float along=clamp((reach*R.y-delta.y)/discharge.w,0.,1.);
      vec3 toBolt=delta+channelAxis*along;
      float alignment=clamp(dot(R,toBolt/max(.001,length(toBolt))),0.,1.);
      float stripe=pow(alignment,2060.)+.139*pow(alignment,142.);
      float hot=discharge.x+.49*discharge.y+.091*discharge.z;
      col+=vec3(.54,.71,1.)*shore*(fresnel+.13)*stripe*hot*7.3;
    }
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
    col*=mix(skyFill,1.,thick*power);
    if(passing>0.){
      vec2 veil=groundShower(site-cameraPosition);
      col*=1.-passing*veil.x*.34;
      col=mix(col,rainDistanceColour(horizon,veil.x,veil.y),passing*.65*veil.y);
    }
    if(glow>.0001){
      vec3 foot=stroke-site;
      float along=clamp(-dot(foot,channelAxis)/max(1.,dot(channelAxis,channelAxis)),.064,1.);
      vec3 path=foot+channelAxis*along;
      vec3 towards=normalize(path);
      float incidence=max(0.,dot(N,towards));
      float near=1./(1.+.000112*dot(path,path));
      float pool=1./(1.+.00321*dot(foot,foot));
      float skyBounce=(.26+.73*max(0.,N.y))*glow;
      float backlit=pow(max(0.,dot(towards,ray)),4.);
      float glint=pow(max(0.,dot(reflect(ray,N),towards)),29.);
      // The direct stroke lights the upper needles. A wet, broken specular
      // lobe and the shaded floor retain relief inside the contact pool.
      #ifdef FIR
        float exposed=(.38+.69*crown)*(.48+.52*smoothstep(.04,.87,tile.y));
        float rim=(.19+.81*backlit)*crown*(1.-incidence);
      #else
        float exposed=(.27+.54*soil)*(1.-.86*canopyAt(site.xz).r);
        float rim=0.;
      #endif
      float energy=(.1+incidence+.35*backlit)*(24.*discharge.x+4.4*discharge.z)*near;
      float flash=exposed*(energy+pool*discharge.y*(13.+55.*incidence));
      vec3 diffuse=(albedo+.004)*(skyBounce*1.21+flash);
      float sheen=wet*near*discharge.x*glint*(.27+2.7*exposed);
      float scatter=rim*(.25*near*discharge.x+.78*pool*discharge.y);
      col+=diffuse*vec3(.49,.69,1.)+vec3(.75,.86,1.)*(sheen+scatter);
    }
  #endif
  float tr=weatherTransmission(layers,d,cameraPosition.y,site.y);
  vec3 cool=mix(vec3(.061,.13,.255),vec3(.017,.028,.049),night);
  #ifdef WATER
  #else
    cool*=mix(1.,skyFill,.79);
  #endif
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
      col+=vec3(.318,.439,1.)*reach*(.178*discharge.y*localMist+.259*glow*shaft);
    }
    // Through a rain curtain the most distant ridge approaches the same
    // scattered sky radiance as the ray just above it.
    if(localRain>.001&&d>160.){
      vec2 veil=groundShower(site-cameraPosition);
      float cover=smoothstep(160.,1320.,d)*veil.y;
      // This ray is on screen. Fading to the offscreen fallback here
      // would tint the outer edge of the rain when turning the camera.
      vec3 projected=toSky*(toView*ray);
      vec2 uv=projected.xy/max(.0001,projected.z);
      vec3 rainLight=textureLod(skyTexture,clamp(uv,vec2(0.),vec2(1.)),0.).rgb;
      col=mix(col,rainLight,.86*cover);
    }else if(passing>.001&&d>1230.){
      float aerial=passing*smoothstep(1230.,2740.,d)*(.36+.62*(1.-tr));
      col=mix(col,weatherReflection(toView*ray),aerial);
    }
  #endif
  col+=sunWindow(cameraPosition,ray,d,forward)*(cloudPath>0.?1.:.338);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,$=e=>({value:e});function me(e,n,r,i,o,c){let l,u,m=se(),g=J(!0),_=J(),v=le(_,g),y={...n.reflection,toView:$(new f),layers:$(new d),firAtlas:$(m),stands:$(v),...n.shadowUniforms,time:$(0),wind:$(new h),stroke:$(new s),stormAxis:$(new d),stormTiming:$(new d),passing:$(0),skyFill:$(1),localRain:$(0),discharge:$(new d(0,0,0,1)),channelAxis:$(new s),impactWave:$(new d),wet:$(0),night:$(0),mist:$(0),flurry:$(0),snow:$(0),glow:$(0),sun:$(new s),power:$(0),foliage:$(-1),beam:$(new E),horizon:$(new E)},b=new D,x=c&&fe(b,y,c);e.add(b);function S(e,t,n){let i=r?r(Q,y,n):new a({vertexShader:pe,fragmentShader:Q,uniforms:y,defines:n,side:2}),o=new w(t,i);o.name=e,o.frustumCulled=!1,b.add(o)}return S(`Watershed`,ce(),{}),S(`Reservoir`,new C(2970,3290).rotateX(-Math.PI*.5).translate(0,z,-630),{WATER:1}),S(`Far stand`,g,{FIR:1}),S(`Near stand`,_,{FIR:1}),{groundAt(e,t){return Math.max(q(e,t),z)},place(e,t,n,r){x?.frame(e,t,n,r)},update(e,n,r){x?.update(e),y.foliage.value=r?e.season:-1,y.toView.value.setFromMatrix4(n.matrixWorldInverse),I(e,0,y.layers.value);let i=e.cloudscape&&!e.passage;y.layers.value.y*=i?1.12:2.16,y.layers.value.w+=.0064*e.snow**3+(.0054-.0051*(e.passage?.weight??0))*e.rain**3;let a=e.strike,o=a?.source??e.flash;y.impactWave.value.set(o.x,o.z,a?.age??0,a&&a.age>=0?o.strength:0),y.stroke.value.copy(o),a&&(y.stroke.value.y=Math.max(z,q(o.x,o.z))),y.channelAxis.value.set(a?.cloudX??o.x,o.y,a?.cloudZ??o.z).sub(y.stroke.value),y.discharge.value.set(a?.returnStroke??0,a?.impact??0,a?.afterglow??0,Math.max(40,o.y-y.stroke.value.y)),y.time.value=e.time,y.wind.value.set(e.windX,e.windZ),t(e.passage,y.stormAxis.value,y.stormTiming.value),y.passing.value=e.passage?.weight??0,y.skyFill.value=i?e.ambient/.575:1,y.localRain.value=i&&e.cloudscape.shower?e.front:0;let s=e.passage?.phase??0,c=(i?.72*p.smoothstep(e.fog,.128,.38):r===`after`?.4:r===`blue`?.76:.33*p.smoothstep(s,19.5,23)*(1-p.smoothstep(s,26,30)))*(1-e.rain);c>.001&&(u??=oe({scene:b,seed:313,count:248,groundAt(e,t){let n=q(e,t);return n>-103?n:null}})),u?.update(n,e,c),y.night.value=e.night,y.wet.value=e.wetness,y.mist.value=e.fog,y.snow.value=Math.max(e.snowCover,e.snow*.59),y.flurry.value=e.snow,y.glow.value=e.charge,y.sun.value.copy(e.sun),y.power.value=e.sunlight,y.horizon.value.copy(e.horizon),y.beam.value.copy(e.tint),r===`blue`&&e.moonlight>0&&(y.sun.value.copy(e.moon),y.power.value+=.3*e.moonlight,y.beam.value.setRGB(.34,.54,.99))},get surface(){return l??=X(i,o),l.surface},frame(t,n,r){if(!r&&!l)return i.render(e,t);l??=X(i,o),l.render(e,t,n,r)},dispose(){l?.dispose(),u?.dispose(),x?.dispose(),b.removeFromParent(),m.dispose(),v.dispose();for(let e of b.children)e.geometry.dispose(),e.material.dispose()}}}export{Z as n,me as t};