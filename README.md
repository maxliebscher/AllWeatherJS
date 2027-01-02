<h1 align="center">AllWeatherJS</h1>
<p align="center">Procedural skies, rain, snow and stereo sound for <strong>Three.js</strong> · WebGPU &amp; WebGL 2</p>

<p align="center">
  <a href="https://github.com/maxliebscher/AllWeatherJS/stargazers"><img src="https://img.shields.io/github/stars/maxliebscher/AllWeatherJS?style=flat-square&amp;labelColor=1e2433&amp;color=d9ae74" alt="GitHub stars"></a>
  <a href="https://github.com/maxliebscher/AllWeatherJS/releases"><img src="https://img.shields.io/github/package-json/v/maxliebscher/AllWeatherJS?style=flat-square&amp;labelColor=1e2433&amp;color=434b63&amp;label=version" alt="Version"></a>
  <a href="https://github.com/maxliebscher/AllWeatherJS/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-434b63?style=flat-square&amp;labelColor=1e2433" alt="License MIT"></a>
  <a href="https://threejs.org"><img src="https://img.shields.io/badge/three.js-r185%E2%80%93r188-434b63?style=flat-square&amp;labelColor=1e2433&amp;logo=threedotjs" alt="three.js r185 to r188"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/"><img src="https://img.shields.io/badge/WebGL%202%20%2B%20WebGPU-434b63?style=flat-square&amp;labelColor=1e2433" alt="WebGL 2 and WebGPU"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/"><img src="https://img.shields.io/badge/live-demo-434b63?style=flat-square&amp;labelColor=1e2433" alt="Live demo"></a>
  <a href="https://github.com/sponsors/maxliebscher"><img src="https://img.shields.io/badge/%E2%99%A5-sponsor-d9ae74?style=flat-square&amp;labelColor=1e2433" alt="Sponsor"></a>
</p>

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/open-lab.svg" width="328" alt="Launch live demo"></a>
</p>

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Trailer-4.mp4"><picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/trailer-4.jpg">
    <img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/trailer-4.webp" width="100%" alt="Watch the AllWeatherJS trailer. One calm flight from a lake at dawn through a cloud tower, along breaking cloud waves and under glowing pouch clouds past a thunderstorm. The film contains lightning.">
  </picture></a>
</p>

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Trailer-4.mp4"><strong>Trailer · 34 seconds with sound and lightning</strong></a> ·
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Skies.mp4">Skies · 26 seconds</a> ·
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Launch.mp4">Launch trailer · 10 seconds</a> ·
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Lightning.mp4">Lightning film · 21 seconds</a> ·
  <a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS.mp4">Valley film · 7 seconds</a> ·
  <a href="#weather-gallery">Weather gallery</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#api-guides">API guides</a> ·
  <a href="https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/webgpu.md">WebGPU</a> ·
  <a href="https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/research.md">Research notes</a> ·
  <a href="https://github.com/maxliebscher/AllWeatherJS/blob/main/LICENSE">MIT license</a>
</p>

**Try the weather station.** Choose **Skies** to watch a [shower cross the valley](https://maxliebscher.github.io/AllWeatherJS/?sky=shelf), then choose **Sunbreak** or **Amber rain**. To see the glass freeze, start in [Winter ’98](https://maxliebscher.github.io/AllWeatherJS/?season=winter&time=16:43) and switch to **Skies → Afterglow** during playback. Snow retreats from the dial and meltwater gathers under the glass.

**Explore the storm effects.** Start a [tornado](https://maxliebscher.github.io/AllWeatherJS/examples/tornado.html) or a [directed strike](https://maxliebscher.github.io/AllWeatherJS/examples/directed-strikes.html) in two standalone examples. Both wait for a click and contain bright flashes. Drag to look around and press **Space** to pause.

**Fly yourself.** [Take off at sunrise](https://maxliebscher.github.io/AllWeatherJS/examples/cloud-forms.html?fly) and steer through towers, breaking waves and a thunderstorm above lakes that mirror the sky. Drag or use the arrow keys to steer, **W** and **S** to change speed and **Shift** to go faster. On a touchscreen, steer with one finger. The flight runs on WebGPU and WebGL 2, and the storm contains flashes. See [all controls](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md#fly-yourself).

**Explore the cloud forms.** The [cloud forms example](https://maxliebscher.github.io/AllWeatherJS/examples/cloud-forms.html) places five kinds of clouds over a valley. Fly through the crown of a congestus, compare analytic and learned lighting, or watch three formations at different distances. Save a linear 2K or 4K Radiance panorama. See the [placement and HDR guide](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md).

<p align="center"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/cloud-forms.webp" width="920" alt="A distant anvil cloud and a cumulus tower with glowing edges in front of the rising sun"></p>

The buttons in the example jump to sunrise, midday, the inside of a cloud, dusk or a storm front with lightning. The view is traced live. When it stops moving, the sky keeps refining for a few more frames. See [still views](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md#still-views).

**[Play the storm front · 30 seconds live](https://maxliebscher.github.io/AllWeatherJS/?front)**. The gold **Storm front** button beside **Seasons** and **Skies** starts the sequence. Press it again to stop the countdown. Turn on sound and watch the far slope. A gust moves through the crowns, the wind falls away, then slanting rain reaches the overlook. Listen for the delay between lightning and thunder. Switch to [Trail](https://maxliebscher.github.io/AllWeatherJS/?front&view=grove) or [Leaf](https://maxliebscher.github.io/AllWeatherJS/?front&view=leaf) to see the same passage under the canopy.

**[Watch the lightning film with sound](https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Lightning.mp4)** · Golden hour in time lapse, then two strikes in real time. Rendered in AllWeatherJS at 1080p60 with stereo thunder. Contains bright flashes. [Hold the closer strike in the demo](https://maxliebscher.github.io/AllWeatherJS/?front=17.113&time=17:46&paused).

<a href="https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Lightning.mp4"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/strike.webp" width="100%" alt="A fork of lightning emerges from the clouds and hits a forested slope through sheets of rain"></a>

AllWeatherJS gives your scene one weather simulation. The same wind moves the clouds, carries the rain and stirs the trees. The sky supplies cloud shadows and a reflection you can sample on water. Your materials can follow the water left on leaves, clothes and soil as each dries at its own rate.

## Weather gallery

Choose a picture to open that moment in the live demo. Drag to look around, scrub the clock to move the sun, or press **Space** to hold the weather still. **Home** restores the starting view, time and preset. The address bar keeps the settings you change, including the camera and pause state.

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=summer"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/summer.webp" width="49%" alt="August ’96. Sunlit green hills in the afternoon heat"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=autumn"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/autumn.webp" width="49%" alt="Indian Summer. Low autumn sunlight under dark clouds"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=winter"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/winter.webp" width="49%" alt="Winter ’98. Pink sunset over snow-covered firs"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=spring"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/spring.webp" width="49%" alt="Wien 1900. Pink blossoms in morning light"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=after"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/after.webp" width="49%" alt="After rain. A rainbow above mist lifting from the trees"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?season=blue"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/blue.webp" width="49%" alt="Blue hour. Moonlight and drifting mist between the ridges"></a>
</p>

**Four seasons.** Each scene sets the day, sun angle, cloud field and initial moisture. Try the [autumn gale](https://maxliebscher.github.io/AllWeatherJS/?season=autumn&view=grove&time=16:38&speed=27) or [swirling snow](https://maxliebscher.github.io/AllWeatherJS/?season=winter&view=grove&preset=snow&time=09:31&snow=100&speed=9.5). Open **Weather controls** to change cloud cover, wind, precipitation and fog. Choose **Snow** to switch the rain slider to snowfall.

**Storm front** starts a single passage in autumn or, from August ’96, a [summer storm](https://maxliebscher.github.io/AllWeatherJS/?season=summer&front). Pause to share a particular instant, such as the [first flash](https://maxliebscher.github.io/AllWeatherJS/?front=9.83&paused). A second click stops the sequence. Choosing a scene, weather preset or weather slider returns control to you. Time, camera and quality remain adjustable during the passage.

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?view=grove&amp;preset=clear&amp;time=16:50"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/grove-clear.webp" width="49%" alt="Late light falling through the canopy onto a woodland trail"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?view=leaf&amp;preset=rain&amp;time=16:39"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/leaf-rain.webp" width="49%" alt="Rain collecting on two overlapping chestnut leaves"></a>
</p>

**One shower at three distances.** Switch between **Valley**, **Trail** and **Leaf** while the weather continues. The woodland loads on demand. A drop can hit a leaf, merge with a second drop, slide to the edge and fall onto the leaf below. Switch to **Clear** during playback to see the surfaces dry.

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=clear&amp;time=18:03"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/last-light.webp" width="49%" alt="Clear sky at 18:03, with the sun reflected between the wooded slopes"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=fair&amp;time=18:31"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/after-sunset.webp" width="49%" alt="Pink cloud edges above the same ridges at 18:31"></a>
</p>

**The last half-hour.** In [clear air](https://maxliebscher.github.io/AllWeatherJS/?preset=clear&time=18:03) the sunlight reaches the lake in a narrow strip. Move the clock past the moment the sun slips behind the ridge. The [cloud tops](https://maxliebscher.github.io/AllWeatherJS/?preset=fair&time=18:31) keep their colour long after the water has gone dark.

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=cloudy&amp;time=11:04"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/cloud-bank.webp" width="49%" alt="A low bank of cloud above the green valley at 11:04"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=cloudy&amp;time=17:19"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/evening-clouds.webp" width="49%" alt="The same cloud cover lit from the west at 17:19"></a>
</p>

**One cloud bank, two sun angles.** Compare [late morning](https://maxliebscher.github.io/AllWeatherJS/?preset=cloudy&time=11:04) and [evening](https://maxliebscher.github.io/AllWeatherJS/?preset=cloudy&time=17:19) with the same seed. Turn up the wind and watch the shadow move downhill. The [shadow guide](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/sky.md#lighting-geometry) shows how to put that light on your own terrain.

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=rain&amp;time=16:37"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/rain.webp" width="49%" alt="Windblown rain over the dark forest"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=snow&amp;time=17:40"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/snow.webp" width="49%" alt="Snow falling over the lake and collecting on the trees"></a>
</p>

**Rain and snow.** Start with [drizzle](https://maxliebscher.github.io/AllWeatherJS/?preset=drizzle&time=10:24), then switch to [heavy rain](https://maxliebscher.github.io/AllWeatherJS/?preset=rain&time=16:37). In [snowfall](https://maxliebscher.github.io/AllWeatherJS/?preset=snow&time=15:12) the same control changes the density of the flakes. Supply ground and roof heights to catch drops on a path or keep them out of a doorway. See [local precipitation](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/precipitation.md).

<p align="center">
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=fog&amp;time=07:54"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/morning-fog.webp" width="49%" alt="Near treetops emerging from valley fog in the morning"></a>
  <a href="https://maxliebscher.github.io/AllWeatherJS/?preset=clear&amp;time=20:15"><img src="https://raw.githubusercontent.com/maxliebscher/AllWeatherJS/main/docs/media/stars.webp" width="49%" alt="Stars over a dark silhouette of the forest at night"></a>
</p>

**Distance and darkness.** In the [morning fog](https://maxliebscher.github.io/AllWeatherJS/?preset=fog&time=07:54) bring the fog slider down slowly. The trees come into view one ridge at a time. Open the [night sky](https://maxliebscher.github.io/AllWeatherJS/?preset=clear&time=20:15) and look up.

## Quick start

Install AllWeatherJS next to Three.js.

```sh
npm install allweatherjs three
```

The package is ESM. Use one copy of Three.js across the renderer, node materials and your application. The supported range is `>=0.185.1 <0.189`.

```js
import * as THREE from 'three'
import { createWeather, createWeatherSky, createPrecipitation } from 'allweatherjs'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(54, 16 / 9, 0.1, 10000)
camera.position.set(0, 3, 0)
camera.rotation.x = 0.27

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(960, 540)
renderer.toneMapping = THREE.ACESFilmicToneMapping
document.body.append(renderer.domElement)

const weather = createWeather({ preset: 'fair', seed: 2885, hour: 16 })
const sky = await createWeatherSky({ scene, renderer, camera })
const drops = createPrecipitation({ scene, groundAt: () => 0 })
const eye = new THREE.Vector3()
let last

renderer.setAnimationLoop(ms => {
  const dt = Math.min(0.1, (ms - (last ?? ms)) / 1000)
  last = ms
  const state = weather.update(dt, camera.getWorldPosition(eye))
  sky.update(state)
  drops.update(camera, state, dt)
  renderer.render(scene, camera)
})

// Example change after the viewer has seen the initial sky
setTimeout(() => weather.set('rain'), 8000)
```

The camera uses metres and a positive Y axis pointing up. In an existing scene, keep your own renderer and animation loop. Update the sky **before** drawing the scene. The sky has a separate linear HDR target and leaves final tone mapping to your renderer. Apply the state's sun direction, light factors and moisture to your scene. The [demo shaders](https://github.com/maxliebscher/AllWeatherJS/blob/main/demo/valley.js) show how.

During teardown, stop the animation loop, dispose the precipitation and sky controllers and release any audio bus. Dispose the renderer when its owner is finished with it.

## API guides

| Guide | What it provides |
| --- | --- |
| [Weather](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/weather.md) | Solar time, seasons, wind, seeded forecasts, localized rain, wetting and drying, lightning events |
| [Storm front](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/weather.md#moving-storm-front) | A sampleable moving front, wind-driven crowns, lightning geometry, airborne particles and mist |
| [Directed strikes](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/directed-strikes.md) | Scripted lightning between chosen points, with light data for the host scene |
| [Tornado](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/tornado.md) | A scripted funnel with dust and debris, shaped by its wind and moisture |
| [Sky and air](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/sky.md) | Volumetric clouds, twilight, moonlight, shadow projection, finite-path fog and sky reflections |
| [Cloud forms and HDR](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md) | On-demand density volumes, placement, flight and linear 360° environment maps |
| [WebGPU](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/webgpu.md) | Native renderer setup, TSL cloud shadows, camera rigs, render targets and backend checks |
| [Rain and snow](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/precipitation.md) | Camera-relative particles, roof interception, ground impacts and quality budgets |
| [Drops on leaves](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/runoff.md) | Moving receivers, coalescence, edge drips, drying and wet-surface shading |
| [Sound](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/sound.md) | A procedural stereo AudioWorklet with shelter, runoff and distance-delayed thunder |
| [Research notes](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/research.md) | Equations, approximations, references and limitations |

`allweatherjs/weather` and `allweatherjs/runoff` have no Three.js import. The `allweatherjs/sound` and `allweatherjs/precipitation` entry points can accept data from an existing simulation. The `allweatherjs/shadow-gpu` entry point is for native node materials.

See the [changelog](https://github.com/maxliebscher/AllWeatherJS/blob/main/CHANGELOG.md) for changes to the API and demo.

### Leaf runoff and close rain

Use `createLeafRunoff` to collect drops on moving leaves. The [example with a receiver](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/precipitation.md#frame-a-close-shot) shows when to update the leaves, precipitation and wet surfaces. The package root exports `createLeafRunoff`, `rainSkinGLSL` and `localAirGLSL`. You can also import the first two from `allweatherjs/runoff` and `allweatherjs/rain-skin` respectively.

Set a local volume and separate rain and snow budgets for close shots. Distances use metres and time uses seconds. The optional fourth argument to `update` controls rendering for each camera.

### Rendering and cleanup

Use the [native WebGPU example](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/webgpu.md#render-the-sky) for a node-material scene. The live demo tries WebGPU first on a secure origin, with WebGL 2 and floating-point colour buffers as a fallback. You can also try [WebGL 2](https://maxliebscher.github.io/AllWeatherJS/?renderer=webgl) or a [smaller cloud target](https://maxliebscher.github.io/AllWeatherJS/?quality=low).

The sky targets outdoor views near ground level and tracks one perspective camera at a time. It combines precomputed single and multiple scattering in clear air with an approximation of light inside clouds. Set `turbidity` and `groundAlbedo` when [creating the sky](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/sky.md#inputs-and-ownership). Your application handles local geometry, surface shading and reflections of nearby objects. The [research notes](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/research.md) explain the assumptions and limits.

Call `sky.invalidateHistory({ releaseTargets: true })` to release shared sky textures when retiring a scene. Update the sky before sampling them again. The default call retains the allocations.

## Run the demo locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/maxliebscher/AllWeatherJS.git
cd AllWeatherJS
npm ci
npm run dev
```

Open the address printed by Vite. Add `?preset=rain&time=16:37&paused` for a repeatable starting point. The demo starts paused and suppresses lightning pulses if your browser requests reduced motion. Sound starts after you enable it.

Open `/examples/daylight.html` on that server to compare four sun elevations and three turbidities at the same exposure. Choose a view direction and clear or partly cloudy skies.

Open `/examples/cloud-forms.html` on that server. **Fly 20 s** takes you from the foothills past a growing tower and through a gap towards a supercell. Press 1–5 to study individual forms, 6 to return to the landscape and 7 for the storm front. Add `?form=supercell&angle=side&model=neural` for the anvil under a low sun with the optional lighting model. The [cloud guide](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md) covers staged loading, placement, lighting and linear HDR export.

<details>
<summary><strong>Build and test</strong></summary>

```sh
npm test
npm run test:types
npm run build
npx playwright install chromium
npm run test:browser -- --software
npm run test:browser -- --software --webgpu --preview
npm run test:webgpu -- --software
npm run test:cloud-forms
npm run test:skies
node tools/lens.mjs --software --woodland
node tools/lens.mjs --software --woodland --reversed
npm pack --dry-run
```

On a shared NVIDIA machine, use `npm run test:cloud-forms -- --guarded` for the [paced device check](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md#device-check). It waits for GPU 0 to have at least 6 GiB free and less than 40% utilization.

The first browser check exercises the demo under WebGL. The second runs the production build on WebGPU. The `test:webgpu` suite compares both renderer paths, including camera changes, shadows and precipitation. Add `--reversed-depth` to that suite to check reversed depth. The lens checks cover both depth conventions in the woodland. `test:skies` needs a GPU and compares the ordinary skies with `origin/main`. Software-rendered comparisons test correctness. Measure performance on the devices and in the scenes you intend to support.

`npm run build:pages` prepares the demo, standalone examples, five films and licence notices in `dist/`. The npm tarball contains the runtime and guides.

</details>

## Credits

The cloud forms follow the method Andrew Schneider presented at [SIGGRAPH 2023](https://advances.realtimerendering.com/s2023/). The optional neural lighting was inspired by Kyle McDonald's [Neural Clouds](https://github.com/kylemcdonald/neural-clouds). The [cloud method notes](https://github.com/maxliebscher/AllWeatherJS/blob/main/docs/cloud-forms.md#what-came-from-where) and [NOTICE](https://github.com/maxliebscher/AllWeatherJS/blob/main/NOTICE) list all research and reference projects. The five form volumes and optional lighting weights were generated for AllWeatherJS.

The valley, trees, weather field and stereo ambience are generated locally. The [trailer](https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Trailer-4.mp4) follows a choreographed flight, rendered frame by frame in WebGPU with the clouds, lakes and light of the free flight. Its wind and thunder come from the library’s own sound engine. [Skies](https://maxliebscher.github.io/AllWeatherJS/AllWeatherJS-Skies.mp4) follows a single continuous camera move through the valley, rendered in WebGL 2 and presented at 1920 × 1080 and 60 frames per second. The film uses a choreographed weather timeline, a detailed stand of spruce trees, a breakable crown and an original score. The live station has its own interactive weather, wind, rain and thunder.

[AllWeatherJS](https://github.com/maxliebscher/AllWeatherJS/blob/main/LICENSE) and [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) use the MIT license.
