import {atmosphereRows} from '../weather/atmosphere.js';
import {postBake} from './preparation.js';

postBake(atmosphereRows(),tables=>[tables.beam.buffer,tables.bounce.buffer]);
