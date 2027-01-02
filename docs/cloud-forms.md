# Cloud forms and linear sky export

Open [/examples/cloud-forms.html](../examples/cloud-forms.html) under `npm run dev`. **Across the range** starts paused at sunrise, 209 m above the valley origin. Add `?form=landscape` for the afternoon light. **Fly 20 s** climbs beside an updraft, crosses a gap and levels out at 3,130 m facing the storm. The same slider scrubs the path. The camera covers 13.6 km of ground. In a portrait viewport it starts on the near tower and turns toward the anvil during the climb. For a fixed-rate film, use the [shared scene](../examples/cloud-scene.js), keep wind off and set `study.view.flight = frame / 1199` before `study.draw(0)` for frames 0 through 1199. The 1920 × 1080 reference film uses the default afternoon light at 60 fps, with a 2 × 2 supersample from overlapping camera tiles.

The first row of buttons sets a place and time of day: sunrise, midday, close to a tower, inside it, above the layer, dusk and a storm front. The address keeps the choice, for example `?moment=dusk`. **Inside** drifts back and forth through the crown. **Storm** stands in the grass below a shelf cloud with rain shafts, flashes in the cloud and strikes that light the hills. It contains flashes. They stay off if your browser requests reduced motion, along with the wind and the drift.

Press 1–5 for an individual form, 6 for the landscape and 7 for the storm front. Left and right switch views. Drag to look around or orbit a form. Scroll, pinch or press + and − to zoom. Up and down tilt the view. Each study eases into its own limits. Home restores the original framing.

Use **Fly through** on a single study. **Layers** toggles the weather bank and high clouds. **Ground shadow** follows the footprint. **Wind** moves the weather. H hides the controls and Esc restores them. The demo stops drawing when idle or hidden and caps wind at 30 Hz and flight or drag at 60 Hz.

The two renderers share the API. The demo uses native WebGPU where the browser offers a hardware adapter. Otherwise, or if the device fails to start, it uses WebGL2 with `EXT_color_buffer_float`. Add `?renderer=webgl` or `?renderer=webgpu` to choose one. Try `?quality=high&form=supercell&angle=side&model=neural`. The other sun presets are `noon`, `back` and `afternoon`. ACES at exposure 0.715 applies to the screen. A static interleaved pattern dithers the final sky by about one display level. WebGL adds it after colour conversion. WebGPU estimates the step in the linear buffer before Three's canvas transform. Offscreen render targets, reflections and HDR files keep their original values.

## Fly yourself

**Fly yourself** puts you in front of a tower at sunrise, in one world with all five forms. Add `?fly` to start there. It runs on WebGPU and on WebGL 2. The first start on WebGL 2 waits for the browser to build the cloud shader, and the message shows each step. That flight takes off with three clouds. The fourth and the lightning follow when their shaders are ready.

| | |
| --- | --- |
| Drag, or click to hand the mouse over | Steer |
| A and D, arrow keys | Turn, climb and dive |
| W and S, wheel, slider | Speed from 320 to 1,730 km/h |
| Shift | Two and a half times as fast |
| 1 to 4 | Sunrise, midday, dusk, storm |
| Space, Esc | Pause, leave |

On a touchscreen one finger steers and a second one changes the speed. The aircraft cannot hit the ground, and it turns back gently at the edge of the world. The storm contains flashes.

[The flight model](../examples/free-flight.js) is plain JavaScript without a renderer: the pilot, the world plan, the light moods and the order of the strikes. [The scene](../examples/flight-scene.js) connects it to the sky. Only four placements fit in the shader, so the plan changes them while nobody can see it: behind the camera, or while the eye is deep inside a cloud. A distant one dissolves over seven seconds. In **Auto** the traced resolution follows the measured frame time in steps of at most 4 %.

The lakes look up the finished sky of the same frame along the mirrored view, through `sky.reflection`. Clouds outside the picture are missing from the mirror and give way to the colour of the horizon.

Four controls support this in your own host:

- `sky.prepareCloudForms(entries, direction, onSlice, { keepHistory, hold })` keeps the accumulated picture through the change and keeps the textures of the volumes in `hold`.
- `sky.fadeCloudForms(weights, detail)` scales the extinction and the shadow of each placement from 0 to 1. `detail` deepens the folds within a kilometre of the eye.
- `sky.setMotionScale(scale)` sets the traced share of a moving frame from 0.25 to 1. `null` restores the default. `sky.setMotionFilter(amount)` smooths the grain for an eye inside a cloud.
- A placement's `edge` from 0 to 0.25 frays the sides of its box. Use it for forms that reach the boundary, such as the anvil and the canopy.

## Place a cloud

The host owns the renderer, scene and perspective camera. Positions are in metres, with Y up. This example looks at a thunderhead from about 19 km away.

```js
import { createWeather, createWeatherSky, prepareCloudForm } from 'allweatherjs'

const weather = createWeather({
  preset: { clouds: 0, speed: 5.5, fog: .009 },
  hour: 17.3, day: 200, latitude: 38, north: -36, seed: 3254
})
const volume = await prepareCloudForm('supercell')
const anvil = {
  volume,
  position: { x: 0, y: 5330, z: 0 },
  size: { x: 19000, y: 10000, z: 11000 },
  bearing: 0, density: 1, drift: 1
}
const sky = await createWeatherSky({
  renderer, scene, camera, quality: 'medium', atmosphere: true,
  cloudFormLighting: 'analytic'
})
const state = weather.state
await sky.prepareCloudForms([anvil], state.night > .7 ? state.moon : state.sun)
camera.position.set(-3461, 497, 19019)
camera.lookAt(0, 4750, 0)
sky.update(weather.state)
renderer.render(scene, camera)
```

During animation call `sky.update(weather.update(dt, camera.position))` before the scene draw. Pass elapsed seconds. With a parented camera use its world position for the observer. Increase `clouds` for the ordinary bank or supply a [cloudscape](weather.md#cloud-layers-and-showers) for the other layer layout. To receive shadows on a surface, connect [shadowUniforms](sky.md#lighting-geometry) or its [WebGPU helper](webgpu.md).

- `position` is the centre of the box and `size` gives the full local X, Y and Z dimensions. Empty margins let the cloud dissolve inside the box. Both accept a `THREE.Vector3` or finite `{ x, y, z }` with positive dimensions.
- `bearing` is clockwise in degrees from −Z about the vertical. At zero the supercell's anvil extends towards +X. `density` scales extinction from 0 to 4. Zero disables a placement.
- `drift` selects a fraction of horizontal advection, from 0 for a fixed placement to 1 for full wind. The coarse shape, fine detail and light move together. The initial seed offset is removed on the first update after placement.
- `await sky.prepareCloudForms(entries, direction, onSlice)` snapshots the entire replacement and builds the support textures' source data and the first light grid in short tasks. Supply a unit vector towards the active light. The optional callback receives elapsed milliseconds for each support and lighting batch. Existing placements remain usable. A `true` result means the next `sky.update(state)` will apply the replacement. A newer edit or disposal cancels a pending job and it resolves to `false`.
- The immediate alternative `sky.setCloudForms(entries)` validates and snapshots a complete replacement of up to four entries. Call `sky.update(state)` to apply it. Replacement reanchors the wind for every entry. Avoid resubmitting unchanged placements each frame. `sky.setCloudForms([])` clears them. The `cloudForms` creation option and `setCloudForms` both defer a synchronous initial grid build to the next update.
- `cloudFormLighting` defaults to `'analytic'`. Choose `'neural'` at creation for the optional model of indirect sunlight and skylight. Both modes march the same direct light. The model loads on demand and uses shader constants. An ordinary sky has no form lookups.
- `sky.stats().cloudForms` counts active placements. On a render-on-demand host, keep calling `sky.update(state)` while `sky.stats().formLighting.pending` is nonzero. A change during an eight-update pass can queue a second pass. `writes` counts completed light grids for the current placement set. A still export finishes lighting synchronously.

## Assets and scale

`cloudFormKinds` lists the supported strings. `prepareCloudForm(kind)` fetches one file. The five files total **1,041,430 bytes**. The first call also builds a shared 128³ detail texture in a worker where available. Pass `{ worker: false }` to bake detail in batches on the calling thread. In Node pass `{ load: readFile }` with `readFile` from `node:fs/promises`. A custom `load(url)` can return a byte array or ArrayBuffer, directly or via a promise. Gzip uses the platform's `DecompressionStream`. Already inflated bytes also work.

| Kind | Demo box in km | Centre height | Profile dimensions | File bytes | Single placement on GPU |
| --- | --- | ---: | --- | ---: | ---: |
| `congestus` | 4.6 × 4.15 × 3.8 | 2,710 m | 142 × 150 × 116 | 332,554 | 4.71 MiB |
| `supercell` | 19 × 10 × 11 | 5,330 m | 192 × 124 × 120 | 301,523 | 5.45 MiB |
| `lenticular` | 5.6 × 1.86 × 3.9 | 3,450 m | 112 × 88 × 84 | 88,855 | 1.58 MiB |
| `kelvin-helmholtz` | 6.1 × 1.55 × 1.7 | 2,260 m | 192 × 64 × 60 | 133,657 | 1.41 MiB |
| `mammatus` | 11.9 × 2.73 × 9.3 | 3,670 m | 136 × 64 × 112 | 184,841 | 1.86 MiB |

Run `npm run generate:cloud-forms` to rebuild the files. The deterministic [growth model](../tools/generate-cloud-forms.mjs) starts the congestus from unequal, offset thermals over a shared base near 1.1 km. Four generations of caps with nominal radii of 381, 191, 93 and 42 m advance the previous boundary. Shear and evaporation erode the lee side. Ribbons trail below a nearly flat condensation line. A flood fill removes detached heads. The supercell's rotating wall feeds a thinning ice fan with a separate overshoot and falling crystals. Two cambered mountain waves carry stretched filaments downwind. Wind shear rolls a moist sheet around five axes. Mammatus sinks from a common canopy, with less water between the pendants to let light through. These static growth models approximate cloud structure without a fluid simulation.

Keep the relative `new URL` references to `src/clouds/forms/*.bin` in your build. The eight-byte header holds ASCII `AWF`, version 2, the zero-based kind and three dimensions. X varies fastest. A byte per sample stores the distance-derived interior profile at 32 levels. Each 2 × 2 × 2 brick adds one signed distance byte and one material byte, with billow fraction in the high nibble and water scale in the low nibble. Version 1 R8 files still load with uniform material and no distance skips.

Keep prepared arrays read-only. Identical volume objects share one R8 profile and one half-resolution RGBA8 support texture per sky. Support packs distance, expanded material channels and the upward slope. A vertical difference on a smoothed distance field gives the slope once at load time. Each placement adds a half-resolution RGBA8 light brick. The table counts texture payloads before driver padding. A common Z stack pads mixed brick widths and heights. The landscape takes 12.15 MiB plus **9.14 MiB** of shared mipmapped RGBA8 detail per active sky. R8 and RGBA8 use native linear filtering and avoid a runtime block encoder. The support channels occupy space that would otherwise require extra samplers. Removed textures are released on update. Call `sky.dispose()` to release the controller.

The [landscape](../examples/cloud-scene.js) shares one congestus profile between the mature tower and a shorter, rotated cell. Their extinction multipliers are 2.36 and 1.75. The distant supercell uses 1. A procedural [cloudscape](weather.md#cloud-layers-and-showers) fills the gaps to the horizon with smaller cells at different growth stages. Its `spacing` is 1,660 m, `verticalScale` is 3.45, cloud amount is 0.44 and cirrus strength is 0.244. The low bank extends from 1.06 to 2.71 km. Condensation typically starts near 1.27 km. High ice sits near 9.76 km. The dry slot leaves a route through the field. The raised columns keep their moisture source closer to the base footprint as their upper billows shear downwind. Thin scraps evaporate first. A bound on their maximum possible density avoids fetching extra noise over a dry opening. The demo loads just two files for this view.

## Marching and lighting

[The distance transform](../tools/cloud-distance.mjs) treats a brick as occupied when any of its eight samples is nonzero. The encoder subtracts a 4.5-voxel safety margin, rounds down in quarter-voxel units and clamps positive distances to 31.75 voxels. The offline tracer uses this value directly. The negative range saturates in deep interiors.

For primary rays a tighter bound recovers one voxel of that margin. A point at clearance `g` from the closest trilinear footprint is within `g + 1.5√3` voxels of an occupied brick centre. Each two-voxel interpolation axis adds at most one unit of variance. The interpolated centre distance is bounded by the root mean square, at most `sqrt((g + 1.5√3)² + 3) ≤ g + sqrt(9.75)`. We subtract 3.5 voxels, leaving over 0.37 voxel of slack before rounding down. Dividing by the ray's speed in grid coordinates preserves the bound under rotation and non-uniform scaling. An empty jump starts at the jittered probe and stops at the next box or bank boundary.

The ray splits at each box and bank boundary. At overlaps we sum extinction and weight the source radiances by their share of it. One front-to-back transmittance handles the gaps, the interior and the distant sky. Mid and upper sheets use premultiplied light at their own distances. A positive distance skips empty space, bounded by the next boundary and bank sample. Only negative cells read profiles. At high quality the nominal minimum step is `max(1, 0.08 × sqrt(distance in metres))` metres. On the reduced motion target, the step can grow to a pixel's footprint with that contribution capped at 14 m. Lower presets, saturated interiors and the 1,536-step safety budget can take longer steps. The random offset stops animating at 150 m.

A raised bank can span tens of kilometres on a grazing ray. The sampler advances uniformly in reciprocal distance from a point behind the bank entrance. This keeps more samples near the viewer as the far intersection moves through the horizon. For short rays the steps contract to use the available budget. Splitting the ray at a form boundary preserves the local sampling rate. Filtering grows with distance to the sample, with extra smoothing on long tangent rays. The original scale keeps the quadratic sequence.

Above a raised bank, a single long step can miss a thin edge and leave a row pattern. In a span outside all placed volumes, a wet sample wider than 32 m times the vertical scale can trigger a retry at quarter spacing or finer. The longest cells qualify first as the eye climbs through the top quarter of the layer or tilts down from the horizon. The retry includes the preceding empty cell when available. It stops at the original boundary, before any water can be counted twice. Clear rays keep their sample count.

In a form-only span we keep the individual extinction and transmission of up to four adjacent samples. Each sample contributes its own opacity times the incoming transmission. We evaluate lighting at the weighted mean position with the same weights on the medium properties. The group ends at every span boundary. We keep jumps out of a partially accumulated group. In a bank overlap we integrate both light sources at each step.

[Cellular caps and curl-distorted gaps](../src/clouds/form-detail.js) erode the profile during marching. The fourth root of the profile shifts from large edge billows to high frequencies inside. Two folds add close detail below 150 m without another texture lookup. An explicit mip level grows with the angular footprint. The water scale controls both the extinction and a sharpening exponent from 0.30 to 0.60. The noise repeat varies from 32 to 512 m. The smallest resolved feature depends on the placement and pixel footprint.

At the foot of a nearby supercell, a sheared sample of the same noise breaks up the condensation line. This reduces the primary density to a thin veil between scraps of water. It fades out above the lowest 16.5% of the box and at a distance of about one box width. The distant profile and the lighting grid keep the original density.

The solar march covers up to 3.5 profile cells or 297.5 m. We reuse the primary density with weight 0.08 and take two probes at 25% and 70% of that span with weights 0.32 and 0.60. The weights integrate a linear density ramp exactly. A bounded correction for partially covered grid cells reduces excess shadow at grazing angles. The remaining optical depth comes from a [sheared column sweep](../src/clouds/form-light-grid.js). The sweep accumulates depth along the sun direction. When a cell lies between projected columns, it uses the weighted harmonic mean of their depths plus 0.25, then subtracts 0.25. This preserves a uniform column and keeps a gap next to an opaque head from going completely dark. Each light brick stores solar and vertical optical depths as `log2(1 + 64τ) / 16` and two averages of solar transmission at nominal radii of 89 m and 390 m rounded to whole cells. The CPU samples the same attached detail coordinates at the eight profile centres with nearest fine noise. The first grid builds during preparation or synchronously on first use. Changes above about 15° finish immediately. Smaller changes accumulate into preallocated storage in four sweep and four filter updates. One texture upload publishes all bricks together. Moving or drifting a box does not require recomputing its own columns.

As the eye climbs through the top quarter of a layered bank, the upper faces come into view. The 390 m transmission average controls the penumbra cast by a placed cloud on those faces. At the grid boundary we divide the blocked fraction by the part of the filter inside the box. This keeps empty padding from lighting the shadow. The local water column controls scattering within the bank. The shaded side receives reflected ground light, horizon light, and a mixture of open sky and light from surrounding clouds. The overhead density probe sets the visible fraction of sky. When looking down into a fold that blocks its own sunlight, more of the forward-scattered light comes from below. This contribution fades at the horizon.

The dense-medium extinction is 0.052 m⁻¹ at unit scale. The phase function mixes Henyey–Greenstein lobes at 0.765 and −0.295 with weights 0.87 and 0.13. Single-scattering albedo is 0.995. [Analytic indirect light](../src/clouds/form-optics.js) uses the profile as a scattering probability, with weaker attenuation along the solar direction and inside dense heads. The skylight term uses the square root of the remaining profile and vertical cover. The same atmosphere supplies the attenuated beam and diffuse light. The surface slope and vertical optical depth weight an approximate ground return. Its reflectance is (0.19, 0.132, 0.068) in linear RGB. This represents sunlit ground and does not sample the host terrain. Nearby lightning falls off with squared distance and density. Ordinary banks use their density ramp, existing upward tap and the shared phase function with no additional texture probes. On cuts a 3 × 3 neighbourhood spreads the bank samples across nine strata. The resolve uses the existing bilinear taps to reduce grain.

The sky remains a depth-tested background. Host geometry can cover nearby cloud. The flight demo first draws the distance of its land. Each cloud ray ends there, so a hill hides the cloud behind it and a cloud hides the land behind it at every camera height. Downward rays over the valley carry premultiplied cloud light and transmission through the same filter. The terrain material adds the transmitted land in linear light. Towards the distant ridges it blends by the stored transmission. Air in front of the volumes uses one extinction-weighted distance. The light-space shadow map expands from 2,688 m to include placements at fixed resolution, so a remote formation can soften nearby shadows. Cloud-to-cloud shadows use the other boxes' columns. The distant sheets and the bank's vertical cover are approximations. The downward-view reflection shortcut is disabled with active forms.

## Export the current sky

After a successful `sky.update`, capture the whole sphere from the last camera position. The orientation is fixed in world space, independent of camera rotations, crop, aspect, zoom and display exposure.

```js
const bytes = await sky.exportHDR({ width: 4096 })
const file = new Blob([bytes], { type: 'image/vnd.radiance' })
```

The default width is 2048. The only other width is 4096. Height is half the width. The result is a `Uint8Array` holding a complete Radiance `.hdr` file with RGBE scanline RLE, `-Y +X`, north first. The pixels contain linear scene RGB with the sky model's illumination scale, including its sun-dependent adaptation. They are in scene units. No renderer tone curve, sRGB conversion, screen overlay, bloom or temporal history is applied. Bright values can exceed one. The sky can include the sun, moon, stars, weather effects and the atmosphere model's distant ground. Host meshes, terrain, water and foreground particles are outside this pass.

- **Blender** — load the HDR in an Environment Texture node, use Equirectangular projection and Linear Rec.709, then feed a World Background. Rotate the environment around Blender's vertical axis to align your scene's north.
- **Three.js** — load with `HDRLoader` from `three/addons/loaders/HDRLoader.js` and set `texture.mapping = THREE.EquirectangularReflectionMapping` before assigning `scene.environment`. The centre points along +X, the right quarter towards +Z, the seam towards −X and the top towards +Y. Use the same map for the background in a scene with no live sky mesh. Dispose the texture when finished.

Export snapshots the updated uniforms, freezes the current lighting stack, retains separate form texture handles and draws its own shadow map. The high-quality trace writes direct equirectangular rays in strips of 32,768 rays (16 rows at 2K, eight at 4K). It uses the adaptive form march and a nominal bank budget of 304 primary steps and six light probes. Each strip reads back 512 KiB of RGBA32F and finishes encoding before the next submission. Total readback is 128 MiB at 4K or 32 MiB at 2K, spread across strips. Readback and RGBE encoding take time. Await one export at a time and keep the sky and renderer alive. After changing placements, camera or history, update again before exporting.

Run `npm run test:cloud-forms` to compare 2K and 4K HDR exports of the midday congestus with neural lighting on WebGL 2 and WebGPU. The [HDR check](../test/check-hdr.mjs) measures the wrap seam, solar disc position and relative RMS difference in linear RGB. Screen exposure and dithering are outside this test.

## Reference and optional model

The [offline reference](../tools/cloud-reference/transport.comp) uses delta tracking through the generated medium and next-event estimation towards the sun at every collision. Each walk samples the two-lobe phase mixture. The sky has unit radiance and the downward hemisphere returns 0.14. The estimator separates first sunlight, later sunlight and diffuse sky. Reference walks use the full-resolution repeating medium without the camera-dependent fold, screen mips or cached optical depths. The analytic estimate uses the shipping lighting code and grids. Vacuum, hemisphere and uniform-slab checks run before sampling.

[Our trainer](../tools/cloud-reference/train.py) fits a single 12 → 8 → 8 → 2 ReLU network with 194 scalar weights and biases. The inputs describe density, profile, slope, interior distance, two solar visibilities, solar and upward depth, view–sun alignment, sun elevation, view elevation and reciprocal attenuation. Logs compress long distances and depths. A reciprocal angular transform allocates more precision near the sun. Two nonnegative outputs are squared to recover the indirect sun and sky responses. Direct light remains independent. The shader embeds the constants in GLSL and translates the same expressions to WGSL.

Training used all five shapes, 24 solar directions per shape, 2,048 sites per direction and 4,096 paths per site with a 2,048-collision cap. Adam ran for 90 epochs with batches of 2,048 and seed 90518. The model sees no form ID, world location or table of sun directions. It can evaluate rotated, scaled and overlapping instances continuously. The test corpus covers the five canonical boxes individually at unit density. Unusual scales, high densities, many overlaps and night lighting extrapolate.

### What it is good for

Neural lighting can bring more light into deep recesses. Both models can lose contrast between adjacent sunlit folds. The network was trained on a different supercell grid and outline, so compare both models against the traced reference for this shape.

### Reproduce the comparison

Run from the checkout with Node 24, Python 3.10 or later, NumPy, ModernGL, Pillow and a headless OpenGL 4.3 driver. Python packages are offline tools only. Use a single BLAS thread for more repeatable optimisation. Floating-point results may vary by GPU and BLAS implementation.

```sh
node tools/cloud-reference/fields.mjs
python tools/cloud-reference/trace.py --sites 2048 --paths 32768 --bounces 4096
python tools/cloud-reference/metrics.py
python tools/cloud-reference/trace.py --split train --sites 2048 --paths 4096 --bounces 2048
python tools/cloud-reference/train.py
python tools/cloud-reference/pictures.py --width 384 --paths 8192
```

`test-results/cloud-reference/` holds the generated fields, datasets, candidate shader, `errors.json` and `projections.json`. Each comparison image shows analytic, neural and Monte Carlo results left to right with a shared display curve. `train.py --emit` installs the candidate as `src/clouds/form-network.js` after inspection. Measure both modes on target hardware.

To check scale without refitting, run the following with `0.5` and again with `1.7` in the option and both directory names.

```sh
node tools/cloud-reference/fields.mjs --check-scale 0.5
python tools/cloud-reference/trace.py --root test-results/cloud-reference/scaled-0.5 --sites 1024 --paths 8192 --bounces 2048
python tools/cloud-reference/train.py --root test-results/cloud-reference/scaled-0.5 --evaluate test-results/cloud-reference/candidate.npz
```

## Cost and verification

### Startup

Use `prepareSky()`, `prepareAtmosphere()` and `prepareCloudForm(kind)` to bake and cache data. The demo builds the hills and the first form grid in [short batches](../src/clouds/preparation.js). The sky worker also prepares coverage and the noise mip chains. Worker and fallback paths use the same numerical kernels. A queue shared by all jobs on one thread yields between batches. Each batch targets 1.5 ms, leaving time for the last row, allocation and delivery. The solar integration writes into its destination arrays. The initial light sweep can yield partway through a plane, with a separate pass to deposit density after all reads from that plane.

The demo transfers the canvas to a [render worker](../examples/cloud-worker.js) so Three.js setup, uploads and driver compilation stay off the input thread. The UI sends only the newest pending view while a frame is in flight. If a browser cannot transfer the canvas or start the worker, the demo falls back to in-page rendering. Use `?thread=main` to test that fallback. Preparation is cooperative. The batch timer includes collection and scheduling delays that occur during a batch. It excludes module evaluation and the first draw.

`prepareSky()` starts two workers, one for the daylight table and coverage and one for the noise volume. A worker has no input to keep responsive, so it bakes in one go. Batches apply only on the page thread.

Shader compilation can delay the first frame. The demo shows a still of its opening view until the renderer draws that frame.

Pass `staged: true` to `createWeatherSky` to split that work. Clear and fair weather then use a shader without rain, snow, lightning, rainbows, squall lines and tornadoes. The complete shader is built when the weather first needs it. Call `await sky.compile({ layered, forms, storms, raised })` ahead of time to have a variant ready without a pause. `layered` stands for a cloudscape and `forms` for the number of placements. Set `raised` for a cloudscape with a `verticalScale` above 1 or a green cast. The demo compiles its opening view while it prepares the volumes and the other views once the first one is on the screen.

### Ordinary skies

A sky without placements, with a `verticalScale` of 1 and no green cast, keeps its own sampling, light and history filter. Placements, a taller bank or a green cast select the shaders for a deep volume. The two differ slightly in brightness and grain, so do not animate `verticalScale` up from exactly 1 in view.

Run `npm run test:skies` to [compare fixed frames](../tools/sky-compare.mjs) on both backends. The default reference is `origin/main`. Use `-- --against <revision>` to choose another reference or `-- --only veil,autumn` to select views. The test checks mean colour difference and fine grain in 32 × 32 pixel blocks after a cut, during playback, during a camera drag and at rest. It writes image pairs to `test-results/sky-compare`.

### Still views

Pass `settle: 16` to `createWeatherSky` to refine a view that has stopped moving. Each further `update` with an unchanged state works on one more full pass at a new subpixel position and ray offset and adds it to an average. A pass on a large target is split into strips of about 210,000 rays, one per `update`. The picture changes only when a pass is complete, so the strips never show. `stats().history.settling` counts the updates left. Keep drawing until it reaches zero. Any change of camera, light or weather starts over.

With `settle` on, a cut to a new view traces a quick frame at 60% of the target along both axes, and the first pass replaces it. This spreads the cost of a jump over several updates. The default is 0, which traces and holds one full frame.

### Inside a cloud

The interior of a dense form is saturated and would fill the view with one grey. When the camera itself sits in a form, the trace opens rooms around it within about 1.2 km. Walls, thin shreds and the sunlight reaching them come from the same detail texture. Beyond the rooms the cloud closes, brighter towards the sun. Thin shreds blur and dim the solar disc and thicker cloud leaves only its glow. The effect fades with the density at the camera, and views from outside never sample the rooms.

### Quality in the demo

**Auto** starts at medium or high depending on the window, and at low on graphics built into a processor or an older card. While the view moves it measures the time from the request to the end of GPU work and steps down one level when the average stays too long. It does not step up again. Choose a level by hand or with `?quality=low` to turn this off.

### Rendering

The cost depends on how much cloud the rays cross. Small camera movements can reuse much of the previous image. A cut requires a fresh trace. `npm run test:cloud-forms` measures the trace on your own hardware.

A fixed sun reuses the initial form light grid. A moving sun takes additional CPU time and one texture upload per completed pass. The fully populated layered shader uses 15 fragment textures. Browser drivers, shader compilation, camera cuts and simultaneous overlaps can change costs substantially.

### Device check

For a shared NVIDIA machine with Playwright Chromium installed, run `npm run test:cloud-forms -- --guarded`. This checks GPU 0 with `nvidia-smi` before launch, on navigation, before exports and periodically during capture. It waits for GPU utilization below 40%, at least 6,144 MiB of free GPU memory and 2 GiB of free system memory. WebGL2 and WebGPU run one after the other. The guarded run uses the low preset (384 × 216 trace at 16:9), half pixel ratio, one timed frame per drain and a 50 ms rest between samples and HDR readbacks. Display times exclude intentional pauses. HDR elapsed time includes them. The 2K and 4K HDRs still use the full export settings. Check the adapter names in the report. Chromium can choose a different device from GPU 0.

The guarded screenshots, HDR files and `report.json` are under `test-results/cloud-forms/guarded/`. Omitting the flag on a dedicated machine measures longer batches on high at full resolution and writes to `test-results/cloud-forms/`. Compare like settings. The opening check records the landscape, portrait layout and eight points on the flight. The `startup` report lists time to ready, the first renderer call and the maximum batch for terrain and placement preparation. Chromium's task trace reports page-thread wall and CPU time, including counts over 8 ms where available. `flightMs` measures full frames in four sections after warm-up, with counts for cuts and reused history. The [HDR test](../test/check-hdr.mjs) decodes both sizes with Three.js, compares the seam with neighbouring columns, checks peak radiance and measures the disc against the expected direction. The capture checks overlap order, shadows on the ground and the shadow from an off-screen form on a visible one. When both exports succeed it compares their decoded linear RGB and records the relative RMS error. `lightMs` reports paired wall-clock sky-update batches including resolve and CPU work. `motion` also includes the terrain and display. Where GPU timestamps are available, the nested `traceMs` field isolates the trace pass on the outside and inside views. The capture trims 15% at each end of up to 18 guarded or 144 dedicated timings per mode. Browser timing resolution and the adapter selected by Chromium can affect the measurements.

## What came from where

- [Cloud Atlas by Michalogene](https://github.com/Michalogene/cloud-atlas) was the comparison for silhouettes, backlit edges, dark bases, distant haze, flight and linear environment export. Its README and licence describe MIT code (© 2026 Cloud Atlas Contributors), with simulated volumes and exported skies under CC0 1.0. Its `colab/generate_cloud_atlas.ipynb` simulates fourteen individual volumes and `generate_sky_fluid.ipynb` produces sky fields. Its WebGL2 shaders separate the gallery and sky paths and its HDR exporter reprojects a cubemap. Here one world-space march combines the local shapes with the live bank on both renderers, and the exporter traces equirectangular rays directly. The comparison suggested keeping a connected edge, preserving occlusion under the heads and carrying atmosphere through kilometres of view distance.
- [Andrew Schneider, SIGGRAPH 2023](https://advances.realtimerendering.com/s2023/) supplied the method. This covers the distance-derived profile, material channels, low-frequency billow rims, curled wisps, near folds, distance mips, adaptive stepping, short solar march with a sliced cache, inner glow, sky attenuation and lightning falloff. The growth rules, conservative block encoding, noise tile, web texture layouts and light sweep here are our own. [Hart 1996](https://3dvar.com/Hart1996Sphere.pdf) informs the conservative distance bound. [Schneider and Vos 2015](https://advances.realtimerendering.com/s2015/) is a reference for procedural layers and directional light sampling.
- [Neural Clouds by Kyle McDonald](https://github.com/kylemcdonald/neural-clouds) (MIT, © 2026 Kyle McDonald) informed the two visibility scales, stored slope and cover, direct/indirect split, 194-parameter architecture, square-root outputs and comparison with long transport paths. Its shader and offline workflow treat a particular field with precomputed lighting. Our field generator, grid updates, path tracer, training samples, trainer and fitted parameters were built here.
- The display dither uses interleaved gradient noise (Jorge Jimenez). The screen-only implementation and conversion to an approximate linear step are specific to this renderer.
- The existing AllWeatherJS weather and noise systems, atmosphere, shadow map, history, aerial perspective and GLSL-to-WGSL path remain in use. [Bruneton and Neyret 2008](https://doi.org/10.1111/j.1467-8659.2008.01245.x) is the comparison for precomputed atmospheric transport. As in [Hillaire 2020](https://doi.org/10.1111/cgf.14050), small lookup tables and a camera-relative aerial volume keep runtime air evaluation tractable. Our existing implementation uses 256 × 64 beam and 32 × 32 higher-order tables, integrates view rays and supplies a 32 × 32 × 24 frustum volume to host geometry. It approximates air along the cloud ray at a single weighted distance.

See [NOTICE](../NOTICE). No external cloud code, slide listings, notebooks, simulated volumes, images, sky maps or trained weights were copied or adapted.
