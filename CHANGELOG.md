# AllWeatherJS changelog

## Free flight

- Fixed in the cloud forms example: in Safari the renderer stopped with "undefined is not an object (evaluating 'WC.study')". The browser had started the worker twice.
- **Fly yourself** in the [cloud forms example](docs/cloud-forms.md#fly-yourself) lets you steer through towers, waves, a pouch canopy and a thunderstorm with mouse, keys or touch. It needs WebGPU.
- Cloud placements can fade, fray at the sides of their box and change without a visible cut: `fadeCloudForms`, `setMotionScale`, `setMotionFilter`, the `edge` of a placement and the options of `prepareCloudForms`.
- A wall of cloud opens into shreds as the eye comes close. Before, the change started only inside.
- `createLightning({ maxWidth })` widens the channel for strikes many kilometres away.

## Cloud layers and storm effects

- `createWeather({cloudscape})` places cloud streets, a low shelf, gaps in the deck and a moving shower in world space. A local shower drives `state.rain` at the observer while `state.front` retains the regional rate. See [cloud layers and showers](docs/weather.md#cloud-layers-and-showers). The ordinary two-layer layout remains the default.
- In the demo, **Skies** switches the station keys to [Cumulus](https://maxliebscher.github.io/AllWeatherJS/?sky=drift), [Storm shelf](https://maxliebscher.github.io/AllWeatherJS/?sky=shelf), [Sunbreak](https://maxliebscher.github.io/AllWeatherJS/?sky=rays), [Amber rain](https://maxliebscher.github.io/AllWeatherJS/?sky=veil), [Twin bow](https://maxliebscher.github.io/AllWeatherJS/?sky=prism) and [Afterglow](https://maxliebscher.github.io/AllWeatherJS/?sky=embers). **Seasons** switches back. Both sets work in all three views.
- The glass station leaves space around the dial. Snow builds up on the keys, frost spreads from the edges and icicles drip as the station warms up. Pause holds the current surface. Adjusting the weather while paused shows the new setting immediately.
- Enable [altitude-dependent scattering and aerial perspective](docs/sky.md#atmosphere-with-multiple-scattering) with `createWeatherSky({ renderer, scene, camera, atmosphere: true })`.
- `airShafts` reads an additional scalar, `cloudPath`. Pass [`sky.shadowUniforms`](docs/sky.md#lighting-geometry) by reference. Existing shader entry points and render targets are unchanged.
- The package root exports [`syncWorldSignals` and `createWeatherModule`](docs/weather.md#world-signals) for hosts that share weather signals. The package also declares its ES module entry in `main`.
- `createDirectedStrikes` places single heavy strikes at chosen times and positions and reports their light to the host. `createStrikeTimeline` supplies the same data without Three.js. The standard storm front still runs on its own timeline. See the [guide](docs/directed-strikes.md).
- `createTornado` draws a tornado on a scripted track. The sky turns and darkens its clouds around it through `state.vortex`. `createVortex` supplies the wind field without Three.js. See the [guide](docs/tornado.md).

## Lightning and station controls

- The optional `createLightning` controller works with ordinary storms as well as a moving front. Read [`state.strike`](docs/weather.md#lighting-a-host-scene) to light a host scene. The leader, ground contact, returns and cloud afterglow share one event. Call [weather sound](docs/sound.md#connect-to-a-weather-simulation) from `onLightning` once for each strike.
- The front's second contact is closer to the observer at the default origin. The seeded branch shapes, timing of the light pulses and synthesized thunder changed. Both contact times, the simulation clock, units, depth conventions, public exports and shader entry points are unchanged.
- The demo's weather station shows solar time and wind speed. Its meter follows wind and precipitation until sound is enabled, then shows the audio spectrum. On touchscreens the keys, labels and immediate tap response share a single browser layer.

## Moving storm fronts

- Start an optional passage with `weather.setStormFront(createStormFront({ seed: 2026 }))`. Sample wind and rain elsewhere with `weather.stormFront.sample(state.passage.elapsed, x, z, out)` while a front is active. The renderer-free exports are available from `allweatherjs/weather` and `allweatherjs/storm-front`. The latter also exports `stormFieldGLSL`, `stormBendGLSL` and `writeStormUniforms`.
- `createLightning`, `createSquall` and `createMistBanks` are optional Three.js controllers with independent teardown. Import them from the package root or the `lightning`, `squall` and `mist` subpaths. No controller starts an animation loop or opens an audio context.
- The weather state adds `passage` and `rainbow`. The sky reads the new inputs internally. The existing `front` channel stays numeric. A passage uses its own seed and clock. The time step remains in seconds, all distances remain in metres and the depth convention follows the host. The standard sky, shadow and precipitation calls are unchanged.
- Weather sound accepts optional `gust` and signed `windPan` controls. Existing callers retain the original wind bed. See the [rendering example](docs/weather.md#rendering-a-front) and [sound guide](docs/sound.md).

## Leaf runoff and close rain

- The root adds `createLeafRunoff`, `rainSkinGLSL` and `localAirGLSL`. The first two are also available from `allweatherjs/runoff` and `allweatherjs/rain-skin` respectively. The [example with a receiver](docs/precipitation.md#frame-a-close-shot) shows the frame order.
- Existing precipitation calls keep their defaults and seeds. Opt in to a local volume, independent rain and snow budgets, metric drop sizes, a receiver, a ring filter and per-camera exposure or focus. Distances use metres and time uses seconds. The optional fourth argument to `update` affects rendering only.
- Call `sky.invalidateHistory({ releaseTargets: true })` when retiring a scene that used the shared sky textures. Update the sky before sampling them again. The default call retains the allocations. Camera and depth conventions are unchanged.
- The woodland, seasonal colour, local gusts outside a passage and glass controls belong to the demo. The demo caps rendering at 60 Hz and stops drawing on idle paused frames. Small touchscreens default to medium quality at 30 Hz and one drawing pixel per CSS pixel. Its precipitation percentages describe visual intensity and do not measure millimetres per hour.
