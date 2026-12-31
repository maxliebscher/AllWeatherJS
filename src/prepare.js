import {coverageMap} from './weather/coverage.js';
import {rememberLevels} from './gpu/volume.js';
import {bakeInWorker,inSlices} from './clouds/preparation.js';
import {skyRows,airRows,grainRows,joinSky} from './clouds/bake.js';
import {airSize} from './weather/solar-air.js';
import {airTables,atmosphereRows} from './weather/atmosphere.js';
import {volumeWidth} from './clouds/noise.js';

// The arrays can be cached or distributed by the host. Textures, in
// contrast, belong to a renderer and are never shared across contexts.
export function checkFields({daylight,noise}){
  if(!(daylight instanceof Uint8Array)||daylight.length!==4*airSize.view*airSize.sun*airSize.back||
    !(noise instanceof Uint8Array)||noise.length!==2*volumeWidth**3){
    throw new TypeError('Expected RGBA8 daylight and RG8 volume data from prepareSky()');
  }
}
export function checkAtmosphere({beam,bounce}){
  const size=([w,h])=>4*w*h;
  if(!(beam instanceof Float32Array)||beam.length!==size(airTables.beam)||
    !(bounce instanceof Float32Array)||bounce.length!==size(airTables.bounce)){
    throw new TypeError('Expected atmosphere:true or the tables from prepareAtmosphere()');
  }
}
let tables;
// Static tables for createWeatherSky({atmosphere}). The same for any
// weather, hour, place and renderer.
export function prepareAtmosphere({worker=true}={}){
  if(!worker||typeof Worker==='undefined')return inSlices(atmosphereRows());
  return tables??=bakeInWorker(
    ()=>new Worker(new URL('./clouds/atmosphere-worker.js',import.meta.url),{type:'module'}),atmosphereRows);
}

let task;
function unpack({fields,levels,coverage}){
  coverageMap(coverage);
  rememberLevels(levels);
  return fields;
}
export function prepareSky({worker=true}={}){
  if(!worker||typeof Worker==='undefined')return inSlices(skyRows()).then(unpack);
  return task??=Promise.all([
    bakeInWorker(()=>new Worker(new URL('./clouds/bake-worker.js',import.meta.url),{type:'module',name:'air'}),airRows),
    bakeInWorker(()=>new Worker(new URL('./clouds/bake-worker.js',import.meta.url),{type:'module',name:'grain'}),grainRows)
  ]).then(([air,levels])=>unpack(joinSky(air,levels)));
}
