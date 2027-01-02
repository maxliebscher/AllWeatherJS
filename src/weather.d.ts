// Declarations for the allweatherjs/weather subpath (src/weather.js).
// The shapes themselves live in index.d.ts beside the root entry point.
export {
  createWeather, presets, nextWeather, sunPosition,
  createStormFront, createStrikeTimeline, createVortex
} from './index.js';
export type {
  WeatherOptions, WeatherController, WeatherPreset, WeatherProfile, WeatherControls,
  WeatherState, Season, StormFrontOptions, StormFront, StormFrontSample,
  StrikeTimeline, StrikeDefinition, VortexOptions, VortexModel, VortexState,
  VortexLifeInput, VortexLifeKey, VortexWind
} from './index.js';
