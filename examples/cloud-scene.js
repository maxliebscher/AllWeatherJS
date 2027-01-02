// One camera, one sky, and a ground receiver. Keep the shot definitions
// shared by interaction and capture.
import * as T from 'three';
import {createWeather,createWeatherSky,prepareSky,prepareAtmosphere,prepareCloudForm,shadowLookup,airPerspective,sunPosition,createLightning} from '../src/index.js';
import {prepareCloudscape} from '../src/weather/cloudscape.js';
import {inSlices,nextTask} from '../src/clouds/preparation.js';
import {latticeRows} from '../src/clouds/noise.js';
import {startTrace} from '../src/clouds/sky.js';
import {terrainMatte,terrainProfile,terrainRange} from '../src/clouds/march.js';

import {studies,lightView,resetView,viewTilt,orbitFrame} from './cloud-views.js';
import {towerGrowth,flightTower} from './cloud-flight.js';
import {createMeadow,fieldLight,strikeAt} from './cloud-meadow.js';
import {createFlight} from './flight-scene.js';
import {openingKinds} from './free-flight.js';
import {createFlightLoop} from './flight-loop.js';
export {studies};

const fieldScale=3.45;
// Shared by the warm-up below and by every later selection.
const volumes=new Map();
function loadForm(name){
  if(!volumes.has(name))volumes.set(name,prepareCloudForm(name).catch(error=>{volumes.delete(name);throw error}));
  return volumes.get(name);
}
// What a start is still waiting for. Every entry is real work that ends by
// itself. tell receives the count, the name of an open one and its age.
export function createProgress(tell=()=>{}){
  let list=[];
  function send(){
    const open=list.filter(item=>!item.done),item=open.find(item=>!item.last)??open[0];
    tell({done:list.length-open.length,total:list.length,name:item?.name??'',age:item?performance.now()-item.since:0});
  }
  return {
    // Work that is still going on belongs to the next list as well.
    begin(){list=list.filter(item=>!item.done)},
    // last: named only when nothing else is open.
    track(name,work,last=false){
      const going=last&&list.find(item=>item.name===name&&!item.done);
      const item={name,last,since:going?.since??performance.now(),done:false};
      if(going)list.splice(list.indexOf(going),1);
      list.push(item);send();
      const end=()=>{item.done=true;if(list.includes(item))send()};
      work.then(end,end);
      return work;
    }
  };
}
// WebGL takes off with three clouds, see flight-scene.js.
const parts=(kind,native)=>kind==='world'?openingKinds(native?4:3):kind==='front'?[]:kind==='landscape'?['congestus','supercell']:[kind];

// Uniform times along the route, in metres relative to the valley.
// The second curve is heading, elevation and bank in radians. Heading
// leads the turn so the storm comes back into view before the pass.
const track=points=>new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),false,'catmullrom');
const climb=track([
  [0,209,7510],[86,244,6180],[238,387,4860],[413,882,3600],
  [570,1610,2290],[640,2280,950],[557,2610,-485],[361,2830,-2070],
  [50,2980,-3540],[-308,3080,-4840],[-736,3130,-6040]
]);
const attitude=track([
  [0,.17,0],[-.038,.145,-.017],[-.119,.255,-.044],[-.208,.314,-.052],
  [-.317,.275,-.019],[-.314,.167,.059],[-.129,.085,.084],[.073,.07,.048],
  [.193,.114,.016],[.223,.142,.002],[.222,.166,0]
]);

function* valleyRows(){
  // A fixed valley for judging the size of the clouds. Quadratic spacing
  // keeps the nearby shadow receiver dense without tessellating a 90 km
  // square. Use continuous world coordinates so ridges cross the rings.
  const sides=1456,rings=156,count=sides*(rings+1);
  const position=new Float32Array(count*3),normal=new Float32Array(count*3);
  const indices=new Uint32Array(sides*rings*6);
  const rock=yield* latticeRows(23,131),ridge=yield* latticeRows(9,231);
  const wrap=x=>x-Math.floor(x);
  const sample=(x,z,f,y)=>rock.waves(wrap(x*f),wrap(z*f),y);
  for(let i=0;i<count;i++){
    if((i&63)===0)yield;
    const turn=(i%sides)*2*Math.PI/sides,ring=Math.floor(i/sides);
    const r=46000*(.0001+.9999*ring/rings)**2;
    const x=Math.cos(turn)*r,z=-Math.sin(turn)*r;
    const curl=ridge.waves(wrap(x*.000009),wrap(z*.000009),.72);
    const a=x+.46*z+1390*curl,b=z-.46*x-803*curl;
    const foothills=sample(a,b,.000018,.44);
    const spurs=sample(.64*a+.71*b,.71*a-.64*b,.000041,.814);
    const stone=sample(a,b,.000098,.631);
    const chips=sample(a,b,.00021,.37);
    const rough=sample(a,b,.00043,.21);
    const valley=T.MathUtils.smoothstep(Math.abs(x+.21*z+r*curl)/r,.08,.72);
    const edge=1-Math.abs(1.34*curl+.74*foothills+.26*spurs+.095*stone+.039*chips);
    const mountain=T.MathUtils.smoothstep(r,4200,27700);
    const y=(118+910*mountain)*(.38+.55*valley+.22*curl)*Math.max(0,edge)**1.75+
      420*foothills+161*spurs+89*stone+44*chips+17*rough;
    position[3*i]=x;position[3*i+1]=y*T.MathUtils.smoothstep(r,120,1900);position[3*i+2]=z;
    if(ring<rings){
      const j=i%sides===sides-1?i-sides+1:i+1,k=i*6;
      indices[k]=i;indices[k+1]=i+sides;indices[k+2]=j;
      indices[k+3]=i+sides;indices[k+4]=j+sides;indices[k+5]=j;
    }
  }
  const colors=new Float32Array(count*3);
  const radial=new T.Vector3(),around=new T.Vector3(),end=new T.Vector3();
  const wood=new T.Color(0x283e32),grass=new T.Color(0x858350),colour=new T.Color();
  const uv=new Float32Array(count*2);
  // A centred difference in each direction keeps the seam smooth and
  // avoids a synchronous pass over half a million faces.
  for(let i=0;i<count;i++){
    if((i&127)===0)yield;
    const left=i%sides===0?i+sides-1:i-1,right=i%sides===sides-1?i-sides+1:i+1;
    radial.fromArray(position,3*(i+sides<count?i+sides:i)).sub(end.fromArray(position,3*(i<sides?i:i-sides)));
    around.fromArray(position,3*right).sub(end.fromArray(position,3*left));
    radial.cross(around).normalize().toArray(normal,i*3);
    const x=position[3*i],z=position[3*i+2];
    const streak=.59+1.91*sample(x,z,.000056,.43)-1.12*sample(x,z,.00019,.324);
    const slope=radial.y;
    colour.copy(wood).lerp(grass,Math.min(1,Math.max(0,streak*slope))**2);
    colour.multiplyScalar(.34+.68*slope*slope).toArray(colors,i*3);
    uv[2*i]=x/790;uv[2*i+1]=z/790;
  }
  const geometry=new T.BufferGeometry();
  geometry.setIndex(new T.BufferAttribute(indices,1));
  geometry.setAttribute('position',new T.BufferAttribute(position,3));
  geometry.setAttribute('normal',new T.BufferAttribute(normal,3));
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),46200);
  geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
  const grove=yield* latticeRows(11,966),patch=yield* latticeRows(47,183);
  const pixels=new Uint8Array(512*512*4);
  for(let i=0;i<512*512;i++){
    if((i&255)===0)yield;
    const x=i%512/512,z=Math.floor(i/512)/512;
    const shade=grove.waves(x,z,.11)+.69*patch.waves(x,z,.41);
    let bits=Math.imul(i^(i>>>7),0x6ab76135);
    bits=Math.imul(bits^(bits>>>16),0x3e246477);
    const grain=(bits>>>21)/2048;
    const v=139+83*grain+32*Math.tanh(shade*6);
    pixels[4*i]=pixels[4*i+1]=pixels[4*i+2]=v;pixels[4*i+3]=255;
  }
  return {geometry,pixels};
}

async function receiver(sky,native,terrain,flash,matte,land){
  const {geometry,pixels}=await terrain;
  const {near,clear,inner,outer,rim,ridgeStart,ridgeEnd,fadeStart,fadeEnd}=terrainProfile;
  // Fade out the last fraction of a percent, leaving room for half-float
  // rounding at clear depth. A wide sky tap can cross the valley boundary.
  const clearStart=clear-100,clearEnd=clear-16;
  const map=new T.DataTexture(pixels,512,512);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.anisotropy=4;
  map.generateMipmaps=true;map.needsUpdate=true;
  const beam=new T.Color(),fill=new T.Color(),sun=new T.Vector3();
  const mask={value:0},range={value:1},reach={value:1};
  const wind={value:new T.Vector2()},time={value:0},gusts={value:0};
  // Land below this height lies under a lake. `mirror` takes a world
  // direction to the screen, where the sky of this frame is looked up.
  const lake={value:-1e5},mirror={value:new T.Matrix4()},taps=[[.004,.36],[.016,.28],[.038,.21],[.075,.15]];
  let material,ruler;
  if(native){
    const [{MeshBasicNodeMaterial},{uniform,texture,attribute,normalWorld,positionGeometry,positionLocal,positionWorld,vec3,vec4,cameraPosition,vec2,screenUV,smoothstep,mix},
      {createCloudShadow},{createAirPerspective}]=await Promise.all([
      import('three/webgpu'),import('three/tsl'),import('../src/gpu/shadow.js'),import('../src/gpu/air.js')]);
    material=new MeshBasicNodeMaterial();
    const shadow=createCloudShadow(sky.shadowUniforms);
    const air=createAirPerspective(sky.airUniforms);
    const slope=normalWorld.dot(uniform(sun)).max(0);
    const {gustAt,strikeLight}=await fieldLight({map,wind,time,flash});
    const waves=mix(1,gustAt(positionLocal.xz).mul(.62).add(.7),uniform(0).onRenderUpdate(()=>gusts.value));
    const light=uniform(fill).add(uniform(beam).mul(slope).mul(shadow().oneMinus())).mul(waves).add(strikeLight(positionWorld,normalWorld));
    const cloud=texture(sky.reflection.skyTexture.value);
    const level=uniform(0).onRenderUpdate(()=>lake.value),lens=uniform(mirror.value);
    material.positionNode=vec3(positionGeometry.x,positionGeometry.y.max(level),positionGeometry.z);
    ruler=new MeshBasicNodeMaterial();
    ruler.positionNode=material.positionNode;
    ruler.colorNode=vec4(positionWorld.sub(cameraPosition).length());
    const view=positionWorld.sub(cameraPosition).normalize(),spot=positionWorld.xz;
    const swell=texture(map,spot.div(930)).rg.add(texture(map,spot.yx.div(vec2(-370,370))).rg).sub(1.41),ripple=swell.mul(.035);
    let mirrored=vec3(0);
    for(const [lift,weight] of taps){
      const clip=lens.mul(vec4(view.x.add(ripple.x),view.y.negate().max(0).add(lift).add(ripple.y.abs()),view.z,0));
      const at=clip.xy.div(clip.w.max(.001)).mul(.5).add(.5),edge=at.min(at.oneMinus());
      const seen=smoothstep(.002,.066,edge.x.min(edge.y)).mul(clip.w.greaterThan(.01).select(1,0));
      mirrored=mirrored.add(mix(uniform(sky.reflection.waterHorizon.value),cloud.sample(at.clamp(0,1)).level(0).rgb,seen).mul(weight));
    }
    const fresnel=view.y.negate().max(0).add(.03).oneMinus().clamp(0,1).pow(5).mul(.98).add(.02);
    const water=mix(light.mul(vec3(.012,.026,.03)),mirrored,fresnel);
    // Uneven ground breaks the straight edges of the coarse mesh.
    const shore=smoothstep(level.sub(3),level,positionGeometry.y.add(swell.x.mul(16))).oneMinus();
    const land=air(mix(texture(map).rgb.mul(attribute('color','vec3')).mul(light),water,shore));
    const above=uniform(0).onRenderUpdate(()=>{
      cloud.value=sky.reflection.skyTexture.value;
      return mask.value;
    });
    const layer=cloud.sample(vec2(screenUV.x,screenUV.y.oneMinus())).level(0);
    const scale=uniform(1).onRenderUpdate(()=>range.value),plane=uniform(matte);
    const dir=positionWorld.sub(cameraPosition);
    const radius=plane.xy.add(dir.xz.mul(plane.w.div(dir.y.negate().max(.00001)))).length();
    const distance=layer.a.div(scale);
    const from=plane.w.div(plane.w.div(outer).add(rim)).min(inner);
    const covered=smoothstep(from,outer,radius).oneMinus().mul(plane.z).mul(dir.y.lessThan(0).select(1,0));
    const cover=covered.mul(smoothstep(clearStart,clearEnd,distance).oneMinus());
    const through=distance.sub(near).div(clear-near).clamp(0,1);
    const ridges=smoothstep(ridgeStart,ridgeEnd,positionLocal.xz.length()).oneMinus();
    const fade=smoothstep(fadeStart,fadeEnd,distance).mul(ridges);
    // At full cover the result is cloud light + transmission * land. In
    // the transition divide out the opacity applied by normal blending.
    const opacity=mix(1,mix(fade,1,cover),above);
    material.opacityNode=opacity;
    material.colorNode=mix(land,layer.rgb.add(land.mul(through)),above.mul(cover).div(opacity.max(.00001)));
  }else{
    const lakeSurface=/*glsl*/`
      vec3 view=normalize(groundPoint-cameraPosition),mirrored=vec3(0.);
      vec2 swell=texture2D(map,groundPoint.xz/930.).rg+texture2D(map,groundPoint.zx/vec2(-370.,370.)).rg-1.41,ripple=.035*swell;
      ${taps.map(([lift,weight])=>`{
        vec4 clip=mirror*vec4(view.x+ripple.x,max(0.,-view.y)+${lift}+abs(ripple.y),view.z,0.);
        vec2 at=.5+.5*clip.xy/max(.001,clip.w),edge=min(at,1.-at);
        float seen=clip.w>.01?smoothstep(.002,.066,min(edge.x,edge.y)):0.;
        mirrored+=${weight}*mix(waterHorizon,textureLod(skyLayer,clamp(at,0.,1.),0.).rgb,seen);
      }`).join('')}
      float fresnel=.02+.98*pow(clamp(.97-max(0.,-view.y),0.,1.),5.);
      vec3 water=mix(lit*vec3(.012,.026,.03),mirrored,fresnel);
      diffuseColor.rgb=mix(water,diffuseColor.rgb,smoothstep(lake-3.,lake,bed+16.*swell.x));`;
    material=new T.MeshBasicMaterial({vertexColors:true,map});
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,sky.shadowUniforms,sky.airUniforms,{beam:{value:beam},fill:{value:fill},sun:{value:sun},
        skyLayer:sky.reflection.skyTexture,terrain:{value:matte},above:mask,range,
        strikePlace:{value:flash.position},strikeColour:{value:flash.color},strikeReach:reach,
        lake,mirror,waterHorizon:sky.reflection.waterHorizon});
      const varyings='varying vec3 groundPoint,groundNormal; varying vec4 groundClip; varying float ridgeRange,bed; uniform float lake;\n';
      shader.vertexShader=varyings+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\n bed=position.y;transformed.y=max(bed,lake);groundPoint=(modelMatrix*vec4(transformed,1.)).xyz;'+
        'groundNormal=mat3(modelMatrix)*normal;groundClip=projectionMatrix*viewMatrix*vec4(groundPoint,1.);'+
        'ridgeRange=length(position.xz);');
      shader.fragmentShader=varyings+'uniform vec3 beam,fill,sun,strikePlace,strikeColour;uniform float strikeReach;uniform sampler2D skyLayer;uniform float above,range;uniform mat4 mirror;uniform vec3 waterHorizon;\n'+
        shadowLookup+airPerspective+terrainRange+shader.fragmentShader.replace(
        '#include <color_fragment>','#include <color_fragment>\n vec3 up=normalize(groundNormal),leg=strikePlace-groundPoint;'+
        'float facing=max(0.,.2+.8*dot(up,normalize(leg)));'+
        'vec3 strike=strikeColour*(facing/(1.+dot(leg,leg)/(strikeReach*strikeReach))+.05);'+
        'vec3 lit=fill+beam*max(0.,dot(up,sun))*(1.-cloudShadow(groundPoint))+strike;diffuseColor.rgb*=lit;'+
        lakeSurface+
        'vec2 screen=.5+.5*groundClip.xy/groundClip.w;'+
        'diffuseColor.rgb=awAerial(diffuseColor.rgb,screen,groundClip.w);'+
        /*glsl*/`
        vec4 layer=texture2D(skyLayer,screen);
        float distanceM=layer.a/range;
        float covered=valleyCover(valleyRadius(groundPoint-cameraPosition));
        float cover=covered*(1.-smoothstep(${clearStart}.,${clearEnd}.,distanceM));
        float through=clamp((distanceM-${near}.)/${clear-near}.,0.,1.);
        float ridges=1.-smoothstep(${ridgeStart}.,${ridgeEnd}.,ridgeRange);
        float fade=ridges*smoothstep(${fadeStart}.,${fadeEnd}.,distanceM);
        float groundAlpha=mix(1.,mix(fade,1.,cover),above);
        diffuseColor.rgb=mix(diffuseColor.rgb,layer.rgb+diffuseColor.rgb*through,above*cover/max(.00001,groundAlpha));
        diffuseColor.a*=groundAlpha;`);
    };
  }
  ruler??=new T.ShaderMaterial({uniforms:{lake},
    vertexShader:'uniform float lake;varying vec3 leg;void main(){vec3 p=position;p.y=max(p.y,lake);vec4 at=modelMatrix*vec4(p,1.);leg=at.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*at;}',
    fragmentShader:'varying vec3 leg;void main(){gl_FragColor=vec4(length(leg));}'});
  ruler.toneMapped=false;ruler.fog=false;
  material.transparent=true;
  const mesh=new T.Mesh(geometry,material),twin=new T.Mesh(geometry,ruler),alone=new T.Scene(),lens=new T.PerspectiveCamera();
  twin.frustumCulled=false;alone.add(twin);
  const size=new T.Vector2();
  // The distance of the land along every ray, for the sky trace. A near
  // plane of its own keeps the order of ridges tens of kilometres away.
  function measure(renderer,camera){
    if(!(mask.value>0)){land.grid.value.z=-1;return}
    renderer.getDrawingBufferSize(size);
    land.target.setSize(size.x,size.y);
    twin.position.copy(mesh.position);
    lens.copy(camera,false);lens.near=2;
    lens.updateProjectionMatrix();
    const old=[renderer.getRenderTarget(),renderer.getActiveCubeFace(),renderer.getActiveMipmapLevel()];
    renderer.setRenderTarget(land.target);
    renderer.render(alone,lens);
    renderer.setRenderTarget(...old);
    land.grid.value.set(size.x,size.y,native?1:0);
  }
  // WebGL: the distance picture, built ahead of its first use.
  function prepare(renderer){
    const old=renderer.getRenderTarget();
    renderer.setRenderTarget(land.target);
    const done=renderer.compileAsync(alone,lens);
    renderer.setRenderTarget(old);
    return done;
  }
  return {measure,prepare,ruler,mesh,beam,fill,map,sun,mask,range,reach,wind,time,gusts,lake,mirror:mirror.value};
}

export async function createCloudStudy(renderer,quality='medium',cloudFormLighting='analytic',report,film=quality==='high',opening=null,progress=createProgress()){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,95000);
  const weather=createWeather({preset:{clouds:0,speed:5.5,fog:.009},hour:17.3,day:200,
    seed:3254,latitude:38,north:-36,direction:101,timeScale:0,transition:0,flashes:false,
    cloudscape:{development:.79,streets:.55,cirrus:.244,ripples:0,spacing:1660,bearing:23,verticalScale:fieldScale,
      opening:{x:100,z:2980,width:11250,depth:17780}}});
  // A squall line crossing the valley, seen from the grass in front of it.
  const squall=createWeather({preset:{clouds:.71,speed:13.5,fog:.02,rain:.93},hour:17.6,day:200,
    seed:191,latitude:38,north:57,direction:78,timeScale:0,transition:0,flashes:false,
    cloudscape:{bearing:355,development:.52,streets:.5,shelf:.95,cirrus:.1,ripples:.2,stratus:.3,green:.9,verticalScale:1.1,
      shower:{x:260,z:-1250,width:1900,depth:1250},opening:{x:-2100,z:-3700,width:2300,depth:1900}}});
  const terrain=progress.track('shaping the valley',inSlices(valleyRows(),report));
  // The flight and the view over the valley draw the same three clouds.
  const early=!renderer.isWebGPURenderer&&opening&&['world','landscape'].includes(opening.kind)&&cloudFormLighting==='analytic'?
    startTrace(renderer,{atmosphere:true,layered:true,forms:3,raised:true,calm:true,quick:!film,terrain:true}):null;
  if(early)progress.track('building the cloud shader',early.ready,true);
  const [fields,atmosphere]=await progress.track('mixing the sky',Promise.all([prepareSky(),prepareAtmosphere()]));
  await nextTask();
  const matte=new T.Vector4(0,1,0,0);
  const land={grid:{value:new T.Vector3(1,1,-1)},target:new T.RenderTarget(1,1,{type:T.HalfFloatType,format:T.RedFormat,
    minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false})};
  if(!renderer.isWebGPURenderer)land.target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,
    minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});
  const sky=await createWeatherSky({renderer,scene,camera,quality,fields,atmosphere,cloudFormLighting,settle:16,staged:true,[terrainMatte]:{plane:matte,range:{value:land.target.texture},grid:land.grid}});
  // The clear sky, its layers and three forms make a much smaller shader
  // without rain and lightning. The driver starts on the opening view now,
  // while this thread still builds the valley and the light in the clouds.
  // On WebGL the valley appears with a quick stand-in, and the full shader
  // takes over on its own.
  const quick=!renderer.isWebGPURenderer&&!film&&cloudFormLighting==='analytic';
  async function compile(kind,bank){
    const variant={layered:kind==='front'||bank,storms:kind==='front',raised:true,
      forms:kind==='front'?0:kind==='landscape'?3:1};
    try{
      if(!quick||kind!=='landscape'||!bank)return await sky.compile(variant);
      await sky.compile({...variant,quick});
      sky.compile(variant).catch(()=>{});
    }catch{} // Drawing builds it as well.
  }
  const first=opening&&(opening.kind==='world'?
    sky.compile({layered:true,raised:true,forms:renderer.isWebGPURenderer?4:3,quick}).catch(()=>{}):compile(opening.kind,opening.bank));
  if(early)Promise.all([first,early.ready]).catch(()=>{}).then(()=>early.dispose());
  const layers=Object.create(weather.state,{cloudscape:{value:prepareCloudscape(
    {development:.63,streets:.43,cirrus:.28,ripples:.15},weather.state.flow)}});
  const isolated=Object.create(weather.state,{cloudscape:{value:null}});
  const flash={position:new T.Vector3(),color:new T.Color(0,0,0),reach:420};
  const native=!!renderer.isWebGPURenderer;
  const ground=await receiver(sky,native,terrain,flash,matte,land);
  scene.add(ground.mesh);
  const meadow=await createMeadow({native,map:ground.map,fill:ground.fill,flash});
  scene.add(meadow.mesh);
  const bolt=createLightning({scene,seed:23});
  // Three's WebGL renderer builds these next to the sky, off this thread.
  if(!native&&opening)for(const work of [renderer.compileAsync(scene,camera),ground.prepare(renderer)])work.catch(()=>{});
  const stroke={},soft={};
  const position=new T.Vector3(0,645,0),look=new T.Vector3(),eye=new T.Vector3();
  const centre=new T.Vector3(),anchor=new T.Vector3(),follow=new T.Vector3();
  const view={yaw:0,rise:0,zoom:1,flight:0,shadow:false,bank:false,wind:false,hour:weather.state.hour,north:-36,quality};
  const angles=new T.Vector3();
  let kind,selection=0,anchorTerrain=true,landscape,growth=0,stormClock=0;
  // The free flight brings its own camera, places and light to this scene.
  const freeFlight=createFlight({camera,sky,weather,ground,matte,flash,bolt,scene,renderer,native,quick,loadForm,fieldScale,view,
    hide(){meadow.mesh.visible=false;bolt.group.visible=false}});
  function reset(){
    if(kind==='world')return freeFlight.restart();
    follow.copy(weather.state.flow);
    stormClock=0;
    resetView(view,kind);
    sky.invalidateHistory();
  }
  async function select(next,angle='afternoon',bank=next==='landscape'||next==='front'){
    const ticket=++selection;
    if(next!=='world'&&!Object.hasOwn(studies,next))throw new RangeError('Unknown cloud study');
    progress.begin();
    const volumes=await Promise.all(parts(next,renderer.isWebGPURenderer).map(name=>progress.track('loading the clouds',loadForm(name))));
    if(ticket!==selection)return false;
    freeFlight.leave();
    if(next==='world'){
      const staged=await freeFlight.prepare(angle,report,progress);
      if(!staged||ticket!==selection)return false;
      kind=next;landscape=null;
      return true;
    }
    kind=next;
    anchorTerrain=true;
    position.set(0,studies[kind].altitude,0);
    const size=new T.Vector3(...studies[kind].size);
    const group=kind==='front'?[]:[{volume:volumes[0],position,size,density:volumes[0].kind==='congestus'?2.36:1}];
    if(kind==='landscape'){
      position.set(3250,2710,-550);
      group[0].bearing=-3;
      group.push(
        {volume:volumes[1],position:new T.Vector3(-4720,5410,-18420),size:new T.Vector3(...studies.supercell.size),bearing:-16},
        {volume:volumes[0],position:new T.Vector3(-4720,1610,900),size:new T.Vector3(3640,1400,3080),bearing:68,density:1.75}
      );
    }
    landscape=film&&kind==='landscape'?group:null;
    growth=0;
    anchor.copy(weather.state.flow);
    reset();
    if(angle!=='manual')lighting(angle);
    const sun=sunPosition(view.hour,weather.state.day,38,view.north);
    const shader=progress.track('building the cloud shader',compile(kind,bank),true);
    const staged=await progress.track('lighting the clouds',sky.prepareCloudForms(group,sun,report));
    await shader;
    return staged&&ticket===selection;
  }
  function lighting(preset){
    lightView(view,kind,preset);
  }
  // Standing in the meadow. Lightning belongs to the running storm; a
  // still picture and visitors who asked for less motion see none.
  function drawFront(dt){
    const s=squall.state;
    if(s.hour!==view.hour)squall.setHour(view.hour);
    squall.update(view.wind?dt:0);
    sunPosition(s.hour,s.day,38,view.north,s.sun);
    if(view.wind)stormClock+=dt;
    const seen=view.flash??(view.wind?stormClock:-1);
    if(seen>=0){
      strikeAt(seen,stroke);
      s.strike=stroke;s.charge=stroke.charge;
      flash.position.set(stroke.source.x,stroke.ground?160:stroke.source.y,stroke.source.z);
      flash.reach=stroke.ground?520:760;
      flash.color.setRGB(.62,.74,1).multiplyScalar((stroke.ground?21:7)*stroke.returnStroke+2.4*stroke.afterglow);
    }else{
      s.strike=null;s.charge=0;flash.color.setRGB(0,0,0);
    }
    camera.fov=T.MathUtils.clamp((74-14*T.MathUtils.smoothstep(camera.aspect,.55,1.48))*view.zoom,24,93);
    camera.updateProjectionMatrix();
    camera.position.set(6*view.flight,1.65+2.2*view.flight,-46*view.flight);
    const tilt=viewTilt(view,T.MathUtils.clamp(view.rise,-1.4,1.4),camera.fov);
    look.set(-Math.sin(view.yaw),Math.tan(tilt),-Math.cos(view.yaw)).add(camera.position);
    camera.lookAt(look);
    ground.mesh.position.set(0,0,0);
    ground.mask.value=0;ground.range.value=1;
    matte.z=0;ground.measure(renderer,camera);
    ground.sun.copy(s.sun);
    ground.beam.copy(s.tint).multiplyScalar(1.5*s.sunlight);
    ground.fill.setRGB(.33,.42,.32).multiplyScalar(s.daylight).add(s.horizon);
    for(const field of [ground,meadow]){
      field.wind.value.set(s.windX,s.windZ);
      field.time.value+=view.wind?dt:0;
    }
    ground.gusts.value=1;ground.reach.value=flash.reach;
    meadow.mesh.visible=true;
    meadow.update(view.quality);
    // Without the native pipeline the strokes add up on the finished
    // picture, after tone mapping, and need far less light.
    if(!native){
      Object.assign(soft,stroke);
      for(const part of ['bolt','returnStroke','impact'])soft[part]*=.045;
    }
    bolt.update(camera,native?s:{strike:s.strike&&soft});
    sky.update(s,view.quality);
    renderer.render(scene,camera);
  }
  function draw(dt=0){
    if(kind==='front')return drawFront(dt);
    if(kind==='world')return freeFlight.draw(dt);
    const s=weather.state;
    const clouds=!view.bank?0:kind==='landscape'?.44:.295;
    const speed=view.wind ? 5.5 : 0;
    const fog=kind==='landscape'?.013:.009;
    if(s.clouds!==clouds||s.speed!==speed||s.fog!==fog)weather.set({clouds,speed,fog},{immediate:true});
    if(s.hour!==view.hour)weather.setHour(view.hour);
    weather.update(dt);
    sunPosition(s.hour,s.day,38,view.north,s.sun);
    meadow.mesh.visible=false;ground.gusts.value=0;flash.color.setRGB(0,0,0);
    bolt.group.visible=false;
    centre.set(position.x+anchor.x-s.flow.x,position.y,position.z+anchor.z-s.flow.z);
    const {size:[width,height,depth],core=0,aim=0}=studies[kind];
    const {yaw,rise,zoom,flight}=view;
    if(landscape){
      // Offline only. Rebuild lighting once per new growth state, never per tile.
      const next=camera.aspect===16/9&&!view.shadow&&!view.wind?towerGrowth(flight):0;
      if(next!==growth){
        const [tower,storm,foothill]=landscape;
        sky.setCloudForms(next?[flightTower(tower,next),storm,foothill]:landscape);
        growth=next;
      }
    }
    const {narrow,fov:orbitFov,distance,ceiling}=orbitFrame(kind,camera.aspect,zoom);
    // A tall viewport starts on the near tower. Ease out to pick up
    // the storm as the camera clears the gap.
    const portrait=1-T.MathUtils.smoothstep(camera.aspect,.5,1.05);
    const reveal=T.MathUtils.smoothstep(flight,.24,.68);
    const field=67-19*narrow+5*T.MathUtils.smoothstep(flight,.35,.91)+portrait*(5+14*reveal);
    const fov=kind==='landscape'&&!view.shadow?T.MathUtils.clamp(field*zoom,22,93):orbitFov;
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    const pitch=Math.min(rise,ceiling);
    eye.set(Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    if(view.shadow){
      const offset=centre.y/Math.max(.03,s.sun.y);
      look.set(centre.x-s.sun.x*offset,0,centre.z-s.sun.z*offset);
      // Stay near the light ray so the whole footprint sits inside the
      // camera-centred orthographic shadow map even at a low sun angle.
      const reach=zoom*Math.max(890,width/camera.aspect,height,depth)*1.95;
      camera.position.copy(look).addScaledVector(s.sun,reach).addScaledVector(eye,reach*.25);
      camera.position.y=Math.max(850,reach*(s.sun.y+.18));
    }else if(kind==='landscape'){
      climb.getPoint(flight,camera.position);
      attitude.getPoint(flight,angles);
      const heading=yaw+angles.x+portrait*(-.33+.435*reveal);
      const tilt=viewTilt(view,T.MathUtils.clamp(rise+angles.y-studies.landscape.rise+portrait*.073,-1.47,1.47),fov);
      look.set(-Math.sin(heading),Math.tan(tilt),-Math.cos(heading)).add(camera.position);
    }else{
      // Keep looking through the cloud after the camera passes the centre.
      const run=distance+depth*.84;
      camera.position.copy(centre).addScaledVector(eye,distance-run*flight);
      camera.position.x+=width*core*T.MathUtils.smoothstep(flight,0,.49);
      // Climb into the windward shoulder, then turn to see the head
      // recede below the aircraft. A central track hides the exit in fog.
      const climb=kind==='congestus'?T.MathUtils.smoothstep(flight,.045,.58):0;
      const bank=kind==='congestus'?T.MathUtils.smoothstep(flight,.548,.962):0;
      camera.position.y+=height*.333*climb;
      // Let the wind carry the cloud across the frame before tracking
      // it. During flight the path converges on the moving updraft.
      const margin=.24*width*(1-T.MathUtils.smoothstep(flight,0,.45));
      camera.position.x+=margin*Math.tanh((s.flow.x-follow.x)/(.24*width));
      camera.position.z+=margin*Math.tanh((s.flow.z-follow.z)/(.24*width));
      // Keep the landscape in world space while flying. Frame the
      // mountain skyline below the cloud's condensation level.
      const tilt=viewTilt(view,pitch+aim*narrow*(1-T.MathUtils.smoothstep(flight,.02,.56))-.686*bank,fov);
      const heading=yaw-(Math.PI-.217)*bank;
      look.set(-Math.sin(heading)*Math.cos(tilt),Math.sin(tilt),-Math.cos(heading)*Math.cos(tilt)).add(camera.position);
    }
    camera.lookAt(look);
    if(kind==='landscape'&&!view.shadow)camera.rotateZ(angles.z);
    if(anchorTerrain&&!view.shadow){
      const origin=kind==='landscape'?climb.points[0]:camera.position;
      ground.mesh.position.set(origin.x,0,origin.z);
      anchorTerrain=false;
    }
    // Inside the valley, replace the bare planet behind the cloud with
    // terrain in linear light. Leave the uncertain skyline to the ridge
    // fade. The same ray slope works across tiles and camera rolls.
    ground.mask.value=view.shadow?0:1;
    ground.range.value=kind==='landscape'&&view.bank?fieldScale:1;
    // Project onto typical foothill height, lowering it for low observers.
    const elevation=Math.min(250,camera.position.y*.125);
    matte.set(camera.position.x-ground.mesh.position.x,camera.position.z-ground.mesh.position.z,
      ground.mask.value,Math.max(1,camera.position.y-elevation));
    ground.sun.copy(s.sun);
    ground.beam.copy(s.tint).multiplyScalar(1.95*s.sunlight);
    // Open sky keeps a hillside readable after the direct light has gone.
    ground.fill.copy(s.horizon).multiplyScalar(s.ambient*(1+4.6*s.sunset));
    // The blue half of the dome lights the slopes that face away.
    ground.fill.r+=.12*s.sunset;ground.fill.g+=.17*s.sunset;ground.fill.b+=.3*s.sunset;

    ground.measure(renderer,camera);
    sky.update(!view.bank?isolated:kind==='landscape'?s:layers,view.quality);
    renderer.render(scene,camera);
  }
  function dispose(){
    selection++;
    freeFlight.dispose();
    sky.dispose();bolt.dispose();meadow.dispose();ground.mesh.geometry.dispose();ground.mesh.material.dispose();ground.ruler.dispose();land.target.dispose();ground.map.dispose();
  }
  // The flight and the other views, one at a time, once the first one is on
  // the screen. Nothing is built beside a running flight.
  async function warm(){
    await freeFlight.compile().catch(()=>{});
    for(const [name,bank] of [['congestus',true],['front',true],['congestus',false],['landscape',true]]){
      if(freeFlight.active)return;
      await compile(name,bank);
    }
  }
  return {camera,sky,view,flight:freeFlight,select,warm,draw,reset,lighting,dispose,get state(){return kind==='front'?squall.state:weather.state},
    get kind(){return kind},get duration(){return kind==='landscape'||kind==='front'?20:14}};
}

// Both the offscreen and in-page paths use this exact scene. Keep the
// driver timing separate from the CPU preparation budget.
export async function createCloudCanvas({canvas,backend,quality,model,ratio,kind='landscape',bank=kind==='landscape'||kind==='front',tell}){
  // Start every worker and download before the renderer. Each promise is
  // shared, and failures surface where the result is awaited.
  for(const job of [prepareSky(),prepareAtmosphere(),...parts(kind,backend==='webgpu').map(loadForm)])job.catch(()=>{});
  const progress=createProgress(tell);
  const options={canvas,antialias:true,powerPreference:'high-performance'};
  let renderer;
  if(backend==='webgpu'){
    const {WebGPURenderer}=await import('three/webgpu');
    renderer=new WebGPURenderer(options);
    await renderer.init();
    if(!renderer.backend.isWebGPUBackend)throw new Error('Native WebGPU unavailable. Select WebGL2.');
  }else{
    renderer=new T.WebGLRenderer(options);
  }
  renderer.setPixelRatio(ratio);
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.715;
  const stats={batches:0,maxMs:0,over8:0,firstDrawMs:null};
  const study=await createCloudStudy(renderer,quality,model,ms=>{
    if(stats.firstDrawMs!==null)return;
    stats.batches++;
    stats.maxMs=Math.max(stats.maxMs,ms);
    if(ms>8)stats.over8++;
  },false,{kind,bank},progress); // Live playback cannot afford a new light volume every frame.
  let w=0,h=0;
  function paint({width,height,view,dt,reset,invalidate}){
    if(w!==width||h!==height){
      w=width;h=height;
      study.camera.aspect=w/h;
      study.camera.updateProjectionMatrix();
      renderer.setSize(w,h,false);
    }
    if(reset)study.reset();
    if(invalidate)study.sky.invalidateHistory();
    if(view!==study.view)Object.assign(study.view,view);
    const start=performance.now();
    study.draw(dt);
    stats.firstDrawMs??=performance.now()-start;
    const {formLighting,history}=study.sky.stats();
    return formLighting.pending+history.settling;
  }
  // Wait for the GPU before the next request. Frames cannot pile up on a
  // slow device, and the wait is the measure for automatic quality.
  async function drained(){
    const start=performance.now();
    if(backend==='webgpu')await renderer.backend.device.queue.onSubmittedWorkDone();
    else{
      const gl=renderer.getContext(),fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
      gl.flush();
      while(fence&&!gl.isContextLost()&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)await new Promise(done=>setTimeout(done,1));
      if(fence)gl.deleteSync(fence);
    }
    return performance.now()-start;
  }
  const lab={renderer,study,paint,stats,drained,dispose(){lab.land();study.dispose();renderer.dispose()}};
  let loop=null;
  Object.assign(lab,{
    // Starts the loop of its own that the free flight needs. Call it after
    // select('world'). report receives the state about ten times a second.
    fly(settings,report,fail){
      loop?.stop();
      loop=createFlightLoop({lab,settings:{...settings},report,fail});
      loop.start();
      return loop;
    },
    steer(message){loop?.steer(message)},
    resize(settings){loop?.set(settings)},
    land(){loop?.stop();loop=null},
    get loop(){return loop}
  });
  return lab;
}
