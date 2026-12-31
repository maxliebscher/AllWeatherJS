import {noiseRows,volumeWidth} from './noise.js';
import {daylightRows} from '../weather/solar-air.js';
import {coverageRows} from '../weather/coverage.js';
import {levelRows} from '../gpu/volume.js';
import {finish} from './preparation.js';

// Two halves of similar cost, so that two workers can share the wait.
export function* airRows(){
  const daylight=yield* daylightRows();
  const coverage=yield* coverageRows();
  return {daylight,coverage};
}
export function* grainRows(){
  const noise=yield* noiseRows();
  return yield* levelRows({data:noise,width:volumeWidth,height:volumeWidth,depth:volumeWidth});
}
export const joinSky=({daylight,coverage},levels)=>({fields:{daylight,noise:levels[0].data},coverage,levels});
export function* skyRows(){
  return joinSky(yield* airRows(),yield* grainRows());
}

export const bakeSky=()=>finish(skyRows()).fields;
