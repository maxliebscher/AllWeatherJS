// The free-flight world: one valley, seven cloud places, one thunderstorm.
// Shares the renderer, sky and terrain of the studies in cloud-scene.js.
import * as T from 'three';
import {createLightning,sunPosition} from '../src/index.js';
import {strokeAt} from '../src/weather/lightning.js';
import {world,sites,polarHeight,createPilot,createDirector,createLight,formWeight,stormAt,stormEvents} from './free-flight.js';

const {smoothstep,clamp,lerp}=T.MathUtils;

// Metres to the surface of a form, negative inside, as the trace sees it.
function gapTo({volume,position,size,bearing},p){
  const a=bearing*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=p.x-position.x,z=p.z-position.z;
  const u=(x*c+z*s)/size.x+.5,v=(p.y-position.y)/size.y+.5,w=(z*c-x*s)/size.z+.5;
  if(u<=0||u>=1||v<=0||v>=1||w<=0||w>=1)return 1e4;
  if(!volume)return 1e4; // Still on its way.
  const {width,height,depth,distance}=volume,at=(t,n)=>Math.min(n/2-1,Math.floor(t*n/2));
  return (distance[at(u,width)+width/2*(at(v,height)+height/2*at(w,depth))]-110)*.25*size.x/width;
}

// Metres. Hollows of the valley below this height hold lakes.
const lakeLevel=125;

// Extra depth in the folds close to the eye.
const relief=1.8;

export function createFlight({camera,sky,weather,ground,matte,flash,scene,renderer,native,quick,loadForm,fieldScale,view,hide}){
  const positions=ground.mesh.geometry.attributes.position.array,valley=polarHeight(positions);
  const groundAt=(x,z)=>valley(x-world.centre.x,z-world.centre.z);
  const pilot=createPilot({groundAt}),director=createDirector(),light=createLight();
  const input={turn:0,climb:0,throttle:0,boost:false};
  const forward=new T.Vector3(),look=new T.Vector3(),sun=new T.Vector3(),right=new T.Vector3();
  const volumes=new Map(),stroke={},shown={...light.now};
  let active=false,ticket=0,clock=0,storm=0,inside=0,bolt=null,halfAngle=1,compiled=null,complete=null,full=false,stormy=false,swaps=0;
  // A film can place the eye, the light and the discharge itself.
  let direct=null;
  // Metres by which the film has moved the bank below the placed clouds.
  const moved={x:0,z:0};
  const exposure=renderer.toneMappingExposure;
  const place=site=>({volume:volumes.get(site.kind),position:site.position,size:site.size,bearing:site.bearing,density:site.density,drift:0,edge:site.edge??0});
  const weights=()=>director.slots.map(slot=>formWeight(slot.fade));

  // A slow line brings the volumes of the first picture ahead of the others.
  const load=list=>Promise.all([...new Set(list.map(site=>site.kind))].map(async kind=>volumes.set(kind,await loadForm(kind))));

  async function prepare(moment,report,progress){
    const own=++ticket;
    light.go(moment in {sunrise:1,midday:1,afternoon:1,dusk:1,storm:1}?moment:'afternoon',0);
    pilot.reset();director.reset(pilot.state,native||full?4:3);
    clock=storm=inside=0;
    await load(director.slots.map(slot=>slot.site));
    sunPosition(light.now.hour,weather.state.day,38,light.now.north,sun);
    // The driver works while this thread prepares the light in the clouds.
    const shader=progress.track('building the cloud shader',compile().catch(()=>{}),true); // Drawing builds it as well.
    const staged=await progress.track('lighting the clouds',rebuild(report));
    await shader;
    if(!staged||own!==ticket)return false;
    bolt??=createLightning({scene,seed:47,maxWidth:24});
    active=true;
    load(sites).catch(()=>{}); // A change of place asks again.
    return true;
  }
  // WebGL drivers need far longer for four clouds than for three. Take off
  // with the quick shader that the view over the valley shares, and let the
  // fourth cloud and the flashes follow when theirs are ready.
  function compile(){
    return compiled??=sky.compile({layered:true,raised:true,forms:native?4:3,quick}).then(()=>{finishShaders()})
      .catch(error=>{compiled=null;throw error});
  }
  function finishShaders(){
    return complete??=(async()=>{
      await sky.compile({layered:true,raised:true,forms:4});
      full=true;
      // For the way back to the valley.
      if(!native)await sky.compile({layered:true,raised:true,forms:3});
      await sky.compile({layered:true,raised:true,forms:4,storms:true});
      stormy=true;
    })().catch(()=>{complete=null});
  }
  // All four places at once, for a new start.
  async function rebuild(report){
    await load(director.slots.map(slot=>slot.site));
    sky.fadeCloudForms(weights(),relief);
    return sky.prepareCloudForms(director.slots.map(slot=>place(slot.site)),direct?weather.state.sun:sun,report,{hold:[...volumes.values()]});
  }
  function leave(){
    ticket++;
    if(!active)return;
    active=false;
    if(direct)renderer.toneMappingExposure=exposure;
    direct=null;
    Object.assign(input,{turn:0,climb:0,throttle:0,boost:false});
    weather.state.strike=null;weather.state.charge=0;
    ground.lake.value=-1e5;
    sky.fadeCloudForms([]);sky.setMotionScale(null);sky.setMotionFilter(0);
    if(bolt)bolt.group.visible=false;
    camera.up.set(0,1,0);
  }
  function restart(){pilot.reset();sky.invalidateHistory()}

  // New placements in flight. The picture keeps its history.
  async function stage(next){
    try{
      const own=ticket;
      await load(next());
      if(own!==ticket)return false;
      return await sky.prepareCloudForms(next().map(place),weather.state.sun,undefined,{keepHistory:true,hold:[...volumes.values()]});
    }catch{return false}
  }
  async function change({slot,site}){
    const own=ticket,done=await stage(()=>director.slots.map((entry,i)=>i===slot?site:entry.site));
    if(own!==ticket)return;
    if(done){director.placed(camera.position,forward,{halfAngle,inside});swaps++}else director.cancel();
  }

  async function grow(){
    const site=director.grow(camera.position);
    if(!site)return;
    const own=ticket,done=await stage(()=>[...director.slots.map(slot=>slot.site),site]);
    if(own!==ticket)return;
    if(done)director.joined(site,camera.position,forward,{halfAngle,inside});else director.cancel();
  }

  function strike(dt){
    const s=weather.state,on=shown.storm;
    if(on<=.02||!native&&!stormy){
      s.strike=null;s.charge=0;flash.color.setRGB(0,0,0);bolt.group.visible=false;
      return;
    }
    storm+=dt;
    const {event,index,lap,age}=direct?.strike?{event:stormEvents[direct.strike.index],...direct.strike}:stormAt(storm);
    const centre=director.slots[0].site.position;
    strokeAt(age,event.strength*on,index,stroke);
    const source=stroke.source??={};
    source.x=centre.x+event.x;source.z=centre.z+event.z;source.y=event.y;source.spread=event.spread;
    stroke.id=source.id=1+index+stormEvents.length*(lap%50);
    stroke.cloudX=source.x+(event.ground?420:0);stroke.cloudZ=source.z-260;
    if(!event.ground)stroke.bolt=stroke.impact=0;
    s.strike=stroke;
    // Never quite zero, so that the storm keeps one shader between flashes.
    s.charge=Math.max(1e-5,stroke.charge);
    flash.position.set(source.x,Math.max(900,event.ground?700:source.y),source.z);
    flash.reach=event.reach??(event.ground?2600:4200);
    flash.color.setRGB(.6,.72,1).multiplyScalar((event.light??1)*((event.ground?5:1.6)*stroke.returnStroke+.9*stroke.afterglow));
  }

  function draw(dt=0){
    const s=weather.state,eye=pilot.state;
    hide();
    if(direct){Object.assign(shown,direct.light);Object.assign(eye,direct.eye)}
    else{
      if(dt>0)pilot.step(dt,input);
      Object.assign(shown,light.step(dt));
    }
    clock+=dt;
    const {hour,north,storm:dark}=shown;
    const clouds=lerp(.44,.5,dark),fog=lerp(.013,.02,dark);
    if(s.clouds!==clouds||s.speed!==5.5||s.fog!==fog)weather.set({clouds,speed:5.5,fog},{immediate:true});
    if(s.hour!==hour)weather.setHour(hour);
    weather.update(dt);
    for(const axis of ['x','z']){
      const to=direct?.bank?.[axis]??0;
      s.flow[axis]+=to-moved[axis];moved[axis]=to;
    }
    sunPosition(s.hour,s.day,38,north,s.sun);

    const wide=smoothstep(camera.aspect,.55,1.48);
    const fov=direct?.fov??lerp(74,55,wide)+7*eye.boost;
    if(Math.abs(camera.fov-fov)>1e-4){camera.fov=fov;camera.updateProjectionMatrix()}
    halfAngle=Math.atan(Math.tan(fov*Math.PI/360)*Math.hypot(1,camera.aspect))+.04;
    // Rough air inside a cloud. Small, and only on the camera.
    const shake=inside*(direct?0:1)*Math.min(1,eye.speed/300);
    const buffet=(a,b)=>shake*(Math.sin(clock*a)+.6*Math.sin(clock*b+1.3));
    const yaw=eye.yaw+.0016*buffet(5.3,8.9),pitch=eye.pitch+.0022*buffet(6.1,10.7),roll=eye.roll+.006*buffet(3.7,6.9);
    camera.position.set(eye.x,eye.y,eye.z);
    forward.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    camera.lookAt(look.copy(camera.position).add(forward));
    camera.rotateZ(roll);camera.updateMatrixWorld();
    ground.mirror.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);

    let deep=0,close=0;
    for(const {site,fade} of director.slots){
      const gap=gapTo(place(site),eye);
      deep=Math.max(deep,fade*smoothstep(-gap,20,150));
      close=Math.max(close,fade*smoothstep(-gap,-210,0));
    }
    inside+=(deep-inside)*(1-Math.exp(-dt/.25));
    if(!direct?.slots){
      const swap=director.update(dt,eye,forward,{halfAngle,inside});
      if(swap)change(swap);
      else if(full&&director.slots.length<4)grow();
    }
    sky.fadeCloudForms(direct?.weights??weights(),relief);
    strike(dt);
    // A flash outdates the accumulated picture. Smooth the single frame.
    sky.setMotionFilter(Math.max(close,Math.min(1,2*s.charge)));

    ground.mesh.position.set(world.centre.x,0,world.centre.z);
    // At every height a cloud covers the land behind it and a hill covers the
    // cloud behind it. A switch with the height of the eye would let the
    // ground cut off the foot of a tower.
    ground.mask.value=1;
    ground.lake.value=lakeLevel;ground.range.value=fieldScale;ground.reach.value=flash.reach;ground.gusts.value=0;
    const elevation=Math.min(250,eye.y*.125);
    matte.set(eye.x-world.centre.x,eye.z-world.centre.z,ground.mask.value,Math.max(1,eye.y-elevation));
    ground.sun.copy(s.sun);
    ground.beam.copy(s.tint).multiplyScalar(1.95*s.sunlight);
    ground.fill.copy(s.horizon).multiplyScalar(s.ambient*(1+4.6*s.sunset));
    ground.fill.r+=.12*s.sunset;ground.fill.g+=.17*s.sunset;ground.fill.b+=.3*s.sunset;
    bolt.update(camera,s);
    if(direct)renderer.toneMappingExposure=exposure*(direct.exposure??1);
    ground.measure(renderer,camera);
    sky.update(s,view.quality);
    renderer.render(scene,camera);
  }
  return {pilot,input,light,director,prepare,rebuild,compile,leave,restart,draw,groundAt,
    get active(){return active},get complete(){return native||stormy},
    set direct(value){direct=value},
    get state(){
      const {x,y,z,speed,roll,pitch,yaw}=pilot.state;
      return {x,y,z,speed,roll,pitch,yaw,share:pilot.share,inside,swaps,height:y-groundAt(x,z),
        places:director.slots.map(({site,fade})=>[site.name,+fade.toFixed(3)])};
    },
    dispose(){leave();bolt?.dispose()}};
}
