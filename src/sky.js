import {Vector2,Vector3,Vector4,Color} from 'three';
import {writeStormUniforms} from './storm-front.js';
import {prepareSky,prepareAtmosphere,checkFields,checkAtmosphere} from './prepare.js';
import {createVolumeSky} from './clouds/sky.js';
import {airRadius,cloudBase,cloudDepth} from './clouds/density.js';
import {earth} from './weather/atmosphere.js';
import {placements} from './clouds/forms.js';
export {shadowLookup,airShafts} from './clouds/sunbeams.js';

const vector=()=>({value:new Vector3()});
const colour=()=>({value:new Color()});
const scalar=()=>({value:0});
const perspective=camera=>camera?.isPerspectiveCamera&&!camera.isArrayCamera;
function checkQuality(preset){
  if(!['low','medium','high'].includes(preset))throw new RangeError('Unknown sky quality: '+preset);
}

function skyInputs(){
  return {
    cloud:scalar(),clock:scalar(),sunset:scalar(),night:scalar(),haze:scalar(),
    charge:scalar(),bow:scalar(),airTravel:scalar(),groundWind:{value:new Vector2()},
    discharge:{value:new Vector4(0,0,0,0)},flashScale:{value:1},
    layerScale:{value:1},airRadius:scalar(),baseHeight:scalar(),layerDepth:scalar(),topHeight:scalar(),
    strata:{value:new Vector4(0,0,0,0)},aloft:{value:new Vector4(1,0,0,0)},
    midCover:scalar(),greenCast:scalar(),
    drySlot:{value:new Vector4(0,0,0,0)},showerCell:{value:new Vector4(0,0,0,0)},
    vortexDisc:{value:new Vector4(0,0,0,0)},vortexTurn:{value:new Vector4(0,0,0,0)},
    stormAxis:{value:new Vector4(0,0,0,0)},stormTiming:{value:new Vector4(0,0,0,0)},
    horizonColor:colour(),airSun:colour(),
    solarDir:vector(),sunDir:vector(),flow:vector(),flashPoint:vector()
  };
}

// A host can supply its own rig. All colours are linear-sRGB, directions
// point toward the source, and the world axes never follow the camera.
function moveCell(target,shape,dx,dz){
  if(shape)target.set(shape.x-dx,shape.z-dz,shape.across,shape.along);
  else target.set(0,0,0,0);
}
function transfer(u,s,c){
  if(c){
    // Heights and all vertical probe lengths share one scale. A larger
    // horizon radius extends the grazing path proportional to scale²
    // (chord length ~ sqrt(radius * depth)), capped at Earth radius.
    const scale=c.verticalScale??1;
    u.layerScale.value=scale;
    u.airRadius.value=Math.min(earth.radius*1000,airRadius*scale**3);
    u.baseHeight.value=cloudBase*scale;
    u.layerDepth.value=cloudDepth*scale;
    u.topHeight.value=(cloudBase+cloudDepth)*scale;
    u.strata.value.set(c.development,c.streets,c.shelf,320/c.spacing);
    const cover=Math.min(1,s.clouds/.15);
    u.aloft.value.set(c.axisX,c.axisZ,c.cirrus*cover,c.ripples*cover);
    u.midCover.value=c.stratus*cover;
    u.greenCast.value=(c.green??0)*cover;
    const dx=s.flow.x-c.originX,dz=s.flow.z-c.originZ;
    moveCell(u.drySlot.value,c.opening,dx,dz);
    moveCell(u.showerCell.value,c.shower,dx,dz);
  }else if(u.strata.value.w){
    u.layerScale.value=1;
    u.strata.value.set(0,0,0,0);
    u.aloft.value.set(1,0,0,0);
    u.midCover.value=u.greenCast.value=0;
    u.drySlot.value.set(0,0,0,0);
    u.showerCell.value.set(0,0,0,0);
  }
  u.sunDir.value.copy(s.night>.7?s.moon:s.sun);
  u.solarDir.value.copy(s.sun);
  u.moonDir.value.copy(s.moon);
  u.lightMix.value.set(s.daylight,s.moonlight);
  u.horizonColor.value.copy(s.horizon);
  u.airSun.value.copy(s.tint);
  u.clock.value=s.time;
  u.night.value=s.night;
  u.sunset.value=s.sunset;
  u.haze.value=s.fog;
  u.cloud.value=s.clouds;
  u.clearDay.value=Math.max(0,1-s.clouds*1.9);
  u.rainFront.value=s.front;
  u.rainfall.value=s.rain;
  u.snowfall.value=s.snow;
  u.airSpeed.value=s.speed*.2;
  u.airTravel.value=s.airTravel;
  u.flow.value.copy(s.flow);
  u.groundWind.value.set(s.windX,s.windZ);
  writeStormUniforms(s.passage,u.stormAxis.value,u.stormTiming.value);
  const v=s.vortex;
  u.vortexDisc.value.set(v?.x??0,v?.z??0,v?.radius??0,v?.weight??0);
  u.vortexTurn.value.set(v?.time??0,v?.rate??0,0,0);
  u.charge.value=s.charge;
  u.bow.value=(s.rainbow??0)*(s.sunlight??0);
  const hit=s.strike;
  const source=hit?.source??s.flash;
  u.flashScale.value=source.spread??1;
  u.flashPoint.value.set(hit?.cloudX??source.x,source.y,hit?.cloudZ??source.z);
  u.discharge.value.set(hit?.returnStroke??0,hit?.impact??0,hit?.afterglow??0,hit?.age??0);
}

export async function createWeatherSky({scene,renderer,camera,quality='medium',fields,atmosphere=false,
  cloudForms=[],cloudFormLighting='analytic',settle=0,staged=false}={}){
  if(!scene?.isScene||!perspective(camera)||!(renderer?.isWebGLRenderer||renderer?.isWebGPURenderer)){
    throw new TypeError('Expected a Scene, PerspectiveCamera and a Three.js renderer');
  }
  checkQuality(quality);
  if(!Number.isInteger(settle)||settle<0||settle>64)throw new RangeError('Expected settle from 0 to 64 frames');
  const forms=placements(cloudForms);
  if(cloudFormLighting!=='analytic'&&cloudFormLighting!=='neural'){
    throw new RangeError('Expected analytic or neural cloud form lighting');
  }
  let backend=null;
  if(renderer.isWebGPURenderer){
    await renderer.init();
    if(!renderer.backend.isWebGPUBackend)throw new Error('Use WebGLRenderer when native WebGPU is unavailable');
    const {createSkyBackend}=await import('./gpu/index.js');
    backend=await createSkyBackend(renderer);
  }else if(!renderer.extensions.has('EXT_color_buffer_float')){
    throw new Error('The sky needs renderable half-float textures');
  }
  fields??=await prepareSky();
  checkFields(fields);
  const tables=atmosphere?atmosphere===true?await prepareAtmosphere():atmosphere:null;
  if(tables)checkAtmosphere(tables);
  const network=cloudFormLighting==='neural'?(await import('./clouds/form-network.js')).formNetwork:'';
  let rig=createVolumeSky(scene,camera,renderer,skyInputs(),fields,backend,tables,forms,network,settle,staged===true);
  let finalStats,formation=null;
  return {
    sky:rig.sky,
    shadowUniforms:rig.shadow.uniforms,
    reflection:rig.reflection,
    airUniforms:rig.air?.host??null,
    invalidateHistory(options){rig?.invalidateHistory(options?.releaseTargets===true)},
    stats(){return rig?rig.stats():finalStats},
    async exportHDR(options){
      if(!rig)throw new Error('Sky already disposed');
      return rig.exportHDR(options);
    },
    setCloudForms(next){
      if(!rig)throw new Error('Sky already disposed');
      rig.setCloudForms(next);
    },
    async prepareCloudForms(next,direction,report){
      if(!rig)throw new Error('Sky already disposed');
      return rig.prepareCloudForms(next,direction,report);
    },
    async compile(options){
      if(!rig)throw new Error('Sky already disposed');
      return rig.compile(options);
    },
    setCamera(next){
      if(!rig)throw new Error('Sky already disposed');
      if(!perspective(next))throw new TypeError('Expected a PerspectiveCamera');
      rig.setCamera(next);
    },
    update(state,preset=quality){
      if(!rig)throw new Error('Sky already disposed');
      checkQuality(preset);
      const current=state.passage?null:state.cloudscape??null;
      if(current!==formation){
        rig.invalidateHistory();
        formation=current;
      }
      try{
        transfer(rig.uniforms,state,current);
      }catch(error){
        // A partial weather transfer cannot be exported or reused.
        rig.invalidateHistory();
        throw error;
      }
      rig.render(preset);
    },
    dispose(){
      if(!rig)return;
      // Retain counters without retaining the renderer, offscreen scenes
      // or the complete set of noise volumes through method closures.
      finalStats=rig.stats();
      const current=rig;
      rig=null;
      current.dispose();
    }
  };
}
