# Rendering the sky

The controller draws an opaque background at the far depth, with depth writes disabled. Geometry and particles still render in the host scene. The sky has no world mesh to pick, no imported environment map and no built-in controls. The application owns the camera, frame loop, scene lights, exposure, fog on materials and final output.

## Inputs and ownership

```js
import { createWeather, createWeatherSky, prepareSky } from 'allweatherjs'

const weather = createWeather({ seed: 94 })
const fields = await prepareSky({ turbidity: 3, groundAlbedo: 0.20 })
const sky = await createWeatherSky({
  renderer, camera, scene, fields, quality: 'medium'
})
```

Use a Three.js scene and a perspective camera in metres with +Y up. A WebGL renderer needs WebGL 2 and `EXT_color_buffer_float`. A WebGPU renderer needs a real WebGPU backend. See the [native renderer guide](webgpu.md) for node materials, camera changes and depth configuration.

Set these options on `createWeatherSky`, `prepareSky` or `prepareAtmosphere` at creation time. Both paths include multiple scattering.

| Option | Range | Default | Effect |
|---|---|---|---|
| `turbidity` | 1–10 | 3 | More aerosols scatter sunlight into the haze and attenuate the direct beam. Try 2 for clean air and 6 for a hazy day. |
| `groundAlbedo` | 0–1 | 0.20 | Fraction of light reflected diffusely by the surrounding ground. Raise it for settled snow. |

Both accept fractional values. A sky inherits the settings from the supplied atmosphere tables or, if absent, the sky fields. An override refreshes the daylight field while keeping the noise. Supplied atmosphere tables must match any explicit settings. When caching, save both numbers with the arrays. Older caches without these numbers trigger a new optical bake.

In dry weather, changing `clouds` from zero to the `fair` preset changes the local cloud field and its shadows. The sky in unobstructed directions keeps the same spectrum, exposure and solar aureole. If a cloud bank extends beyond the view, `createWeather({ ambientCover: 0.36 })` sets its contribution to sky illumination independently of local clouds. This optional control uses the same 0–1 scale as `clouds` and defaults to open air. Overcast and precipitation gradually replace the regional lighting with the local deck.

`prepareSky()` is optional. Calling it before the scene is ready lets the application overlap sky preparation with asset work. It returns a promise for the daylight and density byte arrays. The bake also prepares coverage and the noise mip chain. A module worker runs the kernels where available. If it fails, or with `prepareSky({worker:false})`, the calling thread runs short batches and yields between them. The atmosphere and shared cloud detail bakes use the same scheduler. Treat the results as immutable and keep the original buffers attached when sharing them. Each sky owns its textures.

An ESM-aware bundler needs to resolve worker and audio URLs relative to their source files. When developing against an installed package in Vite, add `optimizeDeps: { exclude: ['allweatherjs'] }` if dependency prebundling changes those relative URLs. For a strict content security policy, permit same-origin module workers or supply the fields yourself. See [sound](sound.md) for the audio worklet.

## Frame order

1. Move the camera and update its projection when the viewport changes.
2. Call `weather.update(dt, camera.getWorldPosition(eye))` once. Pass seconds and a reusable vector. Update application lights and surface responses from this state.
3. Call `sky.update(state)`. Pass an optional second argument such as `'high'` for a per-update quality override. The sky updates the cloud shadow map, traces the volume and resolves its history before returning.
4. Update [precipitation](precipitation.md) and [sound](sound.md) as needed. Render the scene once through the application's normal renderer or composer.

Pass a new perspective camera with `sky.setCamera(next)` before its first update. Use `sky.invalidateHistory()` for an edit that should discard earlier samples. Simultaneous independent views need separate sky controllers and a way to isolate their background meshes. A single background is not a stereo or cubic capture. To remove it, call `sky.dispose()`. This releases its passes, textures and render targets. Dispose the renderer separately.

When replacing a scene that used the shared reflection and shadow maps,
`sky.invalidateHistory({ releaseTargets: true })` also disposes the resolved
sky and cloud shadow target allocations. Keep the existing uniform references
and call `sky.update` before using them again. For a clock edit or a camera
cut, `sky.invalidateHistory()` retains the allocations.

### Local mist

The root export `localAirGLSL` supplies fragment helpers for a short segment
between eye and surface. `awMistDepth(distanceMetres, heightChange, density, falloff)`
integrates extinction from the eye. Height change is signed in metres. Density
and height falloff are in inverse metres. Zero falloff gives homogeneous fog.

`awAirColour(surface, ambient, beam, mu, depth, visibility)` combines linear
colours with that optical depth. Supply the cosine between the view ray and
light direction as `mu`, and the lit fraction of optical depth in the range
0–1 as `visibility`. The host supplies occlusion, world-space positions and
depth reconstruction for its own projection. The shader string binds no textures.

## Resolution and cost

| Quality | Maximum trace height | Primary steps while moving | Light samples per occupied step | Shadow width |
| --- | ---: | ---: | ---: | ---: |
| low | 216 | 24 | 3 | 144 |
| medium | 432 | 48 | 5 | 256 |
| high | 768 | 76 | 6 | 384 |

The width follows the actual projection. Ultra-wide views reduce the height to limit total work. A fresh view traces the full target at 1.5 times the nominal steps. Coherent motion traces half the width and height with a subpixel offset and reprojects the previous radiance using cloud distance, wind and camera motion. A translation of 6 m normally starts a fresh view. With a raised cloudscape, the limit increases to `6 + 12 × (verticalScale − 1)` metres per update. Between 6 m and that limit a coherent move traces 60% of each dimension with the fresh view's step count and rejects history more strongly across depth changes.

Repeating an unchanged state and camera reuses the result. Inspect `sky.stats()` for target dimensions, samples, shadow writes and history counters. The caps are independent of canvas pixel ratio.

Three half-float RGBA images hold the current trace and two alternating resolved frames. At 1365 × 768 these colour targets alone occupy about 24 MiB. Additional memory includes the density volume, field map, daylight table, shadow atlas, shader programs and renderer overhead. Test the most expensive weather and the first frame after a cut on the actual device.

### Optional cloud layers

Pass a [cloudscape](weather.md#cloud-layers-and-showers) to the weather controller. The sky reads it from the usual `sky.update(state)` call. The low cloud is a volume shared by the view, sunlight and shadow atlas. The middle layer and high fibres are thin, independently drifting shells at 1,050 m and 9,500 m by default. Use `cloudscape.verticalScale` to raise the bank for a long view. Set `cloudscape.middleHeight` and `cloudscape.cirrusHeight` in metres for independent sheet heights. Sunset light follows a separate slant path to each layer. The Earth can shadow the low bank while the sheets are still sunlit. They are ordered by ray distance from either side. The upper sheet attenuates direct lighting globally. The low volume and individually placed forms cast detailed shadows.

`sky.stats().layers` reports three layers for that layout and two for the original sky. The first use of either layout compiles its own trace and shadow shaders. The two share the render targets above. Changing layout clears the history so earlier clouds cannot bleed into a new scene. A shower uses the same shadow atlas for the distant rain path. Its rainbow follows the antisolar direction and fades with the visible droplet column.

### Single clouds and environment maps

Use `prepareCloudForm(kind)` and `sky.setCloudForms(placements)` to add up to four local volumes to either layout. They march with adaptive metre-scale steps and two detailed sunlight probes followed by a cached column. The table above gives the ordinary bank budgets. `sky.stats().cloudForms` counts active placements separately. After a sun change, continue updating while `sky.stats().formLighting.pending` is nonzero. The default lighting is analytic. Pass `cloudFormLighting: 'neural'` at creation to opt into learned indirect light for the forms.

For interactive loading, use `await sky.prepareCloudForms(placements, state.night > .7 ? state.moon : state.sun)` to build support and the first light grid in batches. The next update publishes the prepared set. See [cloud forms and HDR](cloud-forms.md) for lifecycle and costs.

After `sky.update(state)`, `await sky.exportHDR({ width: 4096 })` returns the linear sky in Radiance RGBE format. The final canvas uses static spatial dither to break up quantisation bands. Reflections, host render targets and the linear export remain undithered.

## Lighting geometry

The sky follows the solar vector in the state. Update the host directional light in the same frame and use linear-sRGB colours. A material that only samples `scene.environment` cannot see a screen background. For an opaque WebGL shader, supply the shadow uniforms by reference and include the GLSL functions once.

```js
import { shadowLookup, airShafts, airProfile, aerialPerspective } from 'allweatherjs'
import { Vector4 } from 'three'

const weatherUniforms = {
  ...sky.shadowUniforms,
  layers: { value: new Vector4() }
}
const weatherGLSL = [shadowLookup, airShafts, aerialPerspective].join('\n')

// Before rendering each frame
airProfile(weather.state, 0, weatherUniforms.layers.value)
```

Keep the uniform references when changing weather layouts. If you bind `airShafts` manually, include `cloudPath` from `sky.shadowUniforms`. A positive value controls scattering per metre through the lower air. Zero selects the original integration.

```glsl
// Declare uniform vec4 layers in the material. Pass world positions.
vec3 ray = normalize(worldPosition - cameraPosition);
float d = distance(worldPosition, cameraPosition);
float forward = max(0., dot(ray, directionToSun));
float visible = 1. - cloudShadow(worldPosition);
vec3 surface = ambientContribution + visible * directContribution;
float tr = weatherTransmission(layers, d, cameraPosition.y, worldPosition.y);
vec3 lit = weatherAir(surface, horizon, coolFill, sunlight, tr, forward, energy, fog);
lit += sunWindow(cameraPosition, ray, d, forward);
```

`cloudShadow` returns occlusion. Apply it to direct illumination. The map follows the camera and fades at its boundaries. `sunWindow` estimates forward scattering between the eye and the surface. The two functions share the light-space field. `weatherAir` expects linear light and a fog amount in [0, 1]. Choose the altitude of the low layer with the second argument to `airProfile`. For a CPU query use `transmission(profile, distance, y0, y1)`. Avoid applying two independent fog models to the same segment.

## Atmosphere with multiple scattering

The default sky uses a precomputed view from the ground. Enable `atmosphere` to integrate the same air model at camera height, including the air in front of clouds, and to expose aerial perspective to the host. This adds a camera volume pass.

```js
const sky = await createWeatherSky({ renderer, scene, camera, atmosphere: true })
Object.assign(material.uniforms, sky.airUniforms)
```

```glsl
// Include the exported airPerspective string.
// viewPosition = (modelViewMatrix * vec4(position, 1.)).xyz
vec3 lit = awAerial(surface, gl_FragCoord.xy / resolution, -viewPosition.z);
```

`awAerial` takes linear light, a screen position from the lower left and a depth along the view axis in metres. `vec4 awAir(vec2 screen, float depth)` returns the value itself: light scattered in since the camera as RGB in linear Rec. 709, and mean transmittance as alpha. The result is `surface * a + rgb`. Apply it first, then any local fog of your own. Use it instead of the clear part of `weatherAir`. Rain and fog are still separate: set `layers.y` to zero, subtract `.000015` from `layers.z`, then call `weatherAir` on the result. The volume reaches 120 km. Water and glass can read it at their own depth. Rays come from `projectionMatrixInverse` and `matrixWorld`, so call `sky.update` again after each sub-frame offset of the camera or projection when the result has to be exact. With node materials, use `createAirPerspective` from [`allweatherjs/air-gpu`](webgpu.md).

To prepare the two static tables in advance, pass the result of `prepareAtmosphere({ turbidity, groundAlbedo })` as `atmosphere`.

Clouds and clear air share one exposure based on solar elevation. The host still controls tone mapping and scene lights. Weather uses the default summer tint for `state.tint`. Under a closed deck the sky uses `state.horizon`. The sky stays a background, so clouds below the camera do not appear in front of terrain. Hills cast no shadow into the air, so a sun behind a ridge still brightens the air in front of it.

## Reflections

Spread `sky.reflection` into a WebGL material's uniforms and include the exported `skyReflection` GLSL string. `weatherReflection(ray)` takes a unit reflected direction in **view space**. Compute it from a world ray using `mat3(viewMatrix)` for a rigid camera. The result is linear RGB. For example, blend it with the water body colour using a Fresnel term. The [demo water](../demo/valley.js) uses this helper.

The two resolving images alternate. Keep the uniform objects by reference so consumers follow the current texture. A native node binding also needs to follow the changing value. This lookup fades to the horizon outside the sky view. It contains neither buildings nor trees and cannot reveal missing offscreen scenery. A host may combine it with local screen-space reflections or a probe. Alpha stores an estimated optical distance and carries no surface opacity.
