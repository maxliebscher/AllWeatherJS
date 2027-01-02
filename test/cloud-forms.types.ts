import {PerspectiveCamera, Scene, Vector3, type WebGLRenderer} from 'three';
import type {WebGPURenderer} from 'three/webgpu';
import {
  cloudFormKinds, createVortex, createWeather, createWeatherSky, prepareCloudForm, prepareAtmosphere, prepareSky,
  type CloudForm, type CloudFormVolume, type WeatherSky, type WeatherSkyOptions
} from 'allweatherjs';
import {createVortex as createWeatherVortex} from 'allweatherjs/weather';

declare const gl: WebGLRenderer;
declare const gpu: WebGPURenderer;
const scene = new Scene();
const camera = new PerspectiveCamera();
const weather = createWeather({preset: 'fair', cloudscape: {cirrus: .22, development: .6, verticalScale: 3.45}});
const vortex = createVortex({path: [{time: 0, x: 0, z: 0}, {time: 60, x: 400, z: -120}], seed: 7});
const vortexState = vortex.at(30, {});
const vortexWind = createWeatherVortex().wind(vortexState.x, 40, vortexState.z, 30, {});
const vortexNumbers: number[] = [vortexState.wind, vortexState.tip, vortexWind.pressure];
const volume: CloudFormVolume = await prepareCloudForm(cloudFormKinds[0], {
  worker: false,
  load: async url => (await fetch(url)).arrayBuffer()
});
const place = {
  volume, position: new Vector3(0, 620, -900), size: {x: 900, y: 680, z: 640},
  bearing: 18, density: .85, drift: 0
} satisfies CloudForm;
const optics = {turbidity: 3.2, groundAlbedo: .21};
const fields = await prepareSky(optics);
const atmosphere = await prepareAtmosphere({...optics, worker: false});
const checked: number[] = [fields.turbidity, fields.groundAlbedo, atmosphere.turbidity, atmosphere.groundAlbedo];
const options: WeatherSkyOptions = {
  scene, camera, renderer: gl, quality: 'medium', ...optics, fields, atmosphere, cloudForms: [place] as const
};
const sky: WeatherSky = await createWeatherSky(options);
const staged: boolean = await sky.prepareCloudForms([place] as const, weather.state.sun, ms => ms.toFixed(2));
const native = await createWeatherSky({...options, renderer: gpu, atmosphere: true, cloudFormLighting: 'neural'});
await native.compile({layered: true, forms: 3, storms: false});
const later: WeatherSkyOptions = {...options, staged: true, settle: 16};
for (const current of [sky, native]) {
  current.setCloudForms([place, {...place, volume: await prepareCloudForm('supercell')}]);
  current.update(weather.update(1 / 30, camera.position));
  current.shadowUniforms.cloudAxisU.value.length();
  current.stats().cloudForms.toFixed();
  current.stats().formLighting.pending.toFixed();
  current.stats().history.traced[0].toFixed();
  new Blob([await current.exportHDR({width: 4096})]);
  await current.exportHDR();
  current.setCloudForms([]);
  current.dispose();
}

// @ts-expect-error Unknown kind
await prepareCloudForm('thunderstorm');
// @ts-expect-error Only the two bundled estimators are supported
await createWeatherSky({...options, cloudFormLighting: 'external'});
// @ts-expect-error New fields need all three dimensions
sky.setCloudForms([{...place, size: {x: 12, z: 30}}]);
// @ts-expect-error Formats are fixed at 2K and 4K
await sky.exportHDR({width: 1024});
// @ts-expect-error A preset name cannot replace density bytes
sky.setCloudForms([{...place, volume: 'mammatus'}]);
// @ts-expect-error A custom loader returns bytes
await prepareCloudForm('lenticular', {load: url => url.href});
