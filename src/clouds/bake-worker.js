import {airRows,grainRows} from './bake.js';
import {postBake} from './preparation.js';

if(self.name==='grain')postBake(grainRows(),levels=>levels.map(level=>level.data.buffer));
else postBake(airRows(),({daylight,coverage})=>[daylight.buffer,coverage.data.buffer]);
