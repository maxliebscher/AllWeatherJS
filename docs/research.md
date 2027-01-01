# Research notes

This is a guide to the design choices in the source. It separates the equations, the real-time approximations and the systems we used as visual references. None of the linked projects is a runtime dependency.

## Air and light

The [shared air model](../src/weather/optics.js) uses a planet of radius 6,360 km under 100 km of air. Density falls exponentially with scale heights of 8 km for molecules and 1.2 km for aerosols. At 630, 550 and 440 nm we use Rayleigh scattering of 1.24062 × 10⁻³ λ⁻⁴ per km with λ in µm, and [ozone cross sections](https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/demo/demo.cc) for a 300 DU column in a triangular layer from 10 to 40 km. These three samples approximate linear RGB. They cannot reproduce a full spectrum or a camera response.

[Aerosol optical depth](https://tommyhinks.com/wp-content/uploads/2012/02/1999_a_practical_analytic_model_for_daylight.pdf) is (0.04608 T − 0.04586) λ⁻¹·³. The single-scattering albedo is 0.9 and the Henyey–Greenstein phase function uses [a mean cosine of 0.67](https://acp.copernicus.org/articles/21/14591/2021/). [Transmittance](../src/weather/atmosphere.js) uses a 256 × 64 table with coordinates from [Bruneton and Neyret (2008)](https://doi.org/10.1111/j.1467-8659.2008.01245.x). A 32 × 32 table estimates the higher orders by [Hillaire's isotropic approximation (2020)](https://doi.org/10.1111/cgf.14050) including light returned from a Lambertian ground. At twilight the planet blocks direct light at low altitude while the upper air is still illuminated. Diffuse twilight is particularly sensitive to the angular approximation.

For a ground observer the [bake](../src/weather/solar-air.js) integrates those sources into a 40 × 45 × 16 table indexed by view elevation, solar elevation and relative azimuth. Cube-root encoding preserves faint twilight in RGBA8. The [altitude option](sky.md#atmosphere-with-multiple-scattering) integrates from the camera at run time. Both paths use one exposure scale. The [cloud lighting](../src/clouds/illumination.js) integrates the projected sky and ground contribution and evaluates the beam at cloud height.

[Grid tests](../test/air.test.mjs) compare 1,155 channel values to a denser quadrature. [Off-grid tests](../test/daylight.test.mjs) cover three turbidities, two measured sky meridians, the antisolar twilight band and the limiting brightness of thin clouds.

Haze between the camera and a cloud comes from a small volume aligned with the camera: every depth slice holds the light scattered so far and the remaining transmittance. A cloud reads it once, at its extinction-weighted mean distance, instead of at every step of the march. The phase function adds a weak backward lobe to the forward peak, so that clouds opposite the sun keep their shape.

The surface helper in [air.js](../src/air.js) integrates exponential layers over a finite segment. It handles rays in both directions and takes the analytic horizontal limit. The cloud shell uses a smaller effective radius to shorten the optical path on a local game map. Shadow distance, cloud size and formation height are artistic controls in this model.

## Clouds and precipitation

The [Nubis, Evolved presentation](https://www.guerrilla-games.com/read/nubis-evolved) is a useful reference for authoring coverage, shaping a cloud bank and keeping motion readable at different scales. Here a repeatable weather field drives column lift, convection, the low stratus deck and falling rain. Independent frequencies in a periodic 3D texture shape the interior and erode edges. The [view march](../src/clouds/march.js) and [sun-space shadow pass](../src/clouds/shadows.js) call the same [density function](../src/clouds/density.js).

The light march uses increasing step lengths, an early exit and a weighted sum of three attenuation lobes. This approximates the appearance of repeated scattering. [Nubis³](https://www.guerrilla-games.com/read/nubis-cubed) describes a different approach with voxel cloud assets and compressed distance fields for fly-through views. Those assets and acceleration structures are outside this renderer.

The procedural examples [Cloud Surfing](https://github.com/Aureliengmz/cloud-surfing), [Cloud Lab](https://github.com/lovisdotio/cloud-lab) and [SmartCore](https://github.com/SamG-Coder/SmartCore) informed the visual checks for leaning towers, drift between layers and weather fronts. The volume, weather grid, landscape and textures in this repository are generated locally.

[Kinga Aszyk, Hybrid Weather Simulation System for Real-Time Rendering (CESCG 2026)](https://cescg.org/cescg_submission/hybrid-weather-simulation-system-for-real-time-rendering/) discusses state transitions conditioned on weather. Our [forecast](../src/weather/forecast.js) is a small seeded transition rule with seasonal probabilities and local solar hours. Wind displacement is integrated analytically during transitions. There is no trained pressure model or fluid simulation.

## Lightning and cloud light

Theodore Kim and Ming C. Lin describe a branching discharge and the optical broadening of a narrow channel in [Physically Based Animation and Rendering of Lightning, section 5](https://mat.ucsb.edu/Publications/tkim_lightning.pdf#page=5). Here [seeded paths](../src/weather/channel.js) use displaced midpoints. The [renderer](../src/lightning.js) approximates scattering with overlapping, depth-tested profiles in a single mesh. It does not solve an electric potential field or convolve the image with a measured scattering kernel.

Andrew Schneider's [GDC talk on volumetric superstorms, slide 93](https://media.gdcvault.com/GDC%2B2022/Speaker%2BSlides/TheReal-timeVolumetricSuperstormsOfHorizonForbiddenWest_Schneider_Andrew.pdf#page=93) separates a stable cloud mask from the flash animation. The [cloud march](../src/clouds/march.js) evaluates a world-space mask at occupied samples and modulates it with the return pulses and slower afterglow. No extra light volume is stored.

## Tornado

The [Supercell](https://patch.gg/blendi/supercell) demo by Blendi motivated this module, and its model notes pointed to the approach: derive the visible funnel from pressure and moisture instead of modelling its shape. The [implementation](../src/weather/vortex.js) is independent and contains no code or assets from it. The mean rotation follows a Vatistas profile with exponent 2. Cyclostrophic balance gives a pressure deficit of `rho V² atan(1/q²)` at `q` radii from the axis. Where it exceeds the lift that rising air still needs to saturate, the [ray march](../src/tornado.js) draws cloud. Moisture scales that lift directly. There is no thermodynamic parcel model. The near-surface inflow, the rising ring, the limit on the funnel's width, the dust and the debris paths are artistic approximations, and the wind field does not conserve volume.

## What we compare in motion

- The [2019 SIGGRAPH course on an integrated atmospheric world](https://advances.realtimerendering.com/s2019/) discusses consistency between the view, reflections and illumination. Check that the shadow travels with the bank, that reflections sample the current sky and that the light direction agrees with the disk. Applications can use the current screen sky and a projected shadow field. A full sky irradiance probe grid remains application work.
- [Naughty Dog's SIGGRAPH 2020 talks](https://www.naughtydog.com/blog/naughty_dog_at_siggraph_2020) discuss fog composition and overcast lighting. Check tree silhouettes against a valley, shadow detail under heavy clouds and a transparent surface at its own depth. AllWeatherJS provides finite-path air and shadow helpers. A view-space froxel lighting grid, baked indirect lighting and transparent-material integration belong to the host.
- [Gabor Fields (SIGGRAPH 2026)](https://s2026.conference-schedule.org/presentation/?id=papers_1123&sess=sess134) motivates testing volume detail as the projected footprint changes. This implementation uses a prefiltered periodic volume and estimates the mip level from pixel footprint and nominal ray spacing. It has no Gabor density representation.
- [Environmental Volumetric Neural Shading of Clouds for Real-Time Rendering (HPG 2026)](https://www.diva-portal.org/smash/get/diva2%3A2091314/FULLTEXT01.pdf) is a reference for lighting under a changing environment. The present solver evaluates explicit light rays and requires no neural network weights.
- The [Smolder presentation in the SIGGRAPH 2026 real-time rendering course](https://www.advances.realtimerendering.com/s2026/) is a reference for how local volumetric effects interact with a scene's common lighting. The current precipitation uses instanced drops, flakes and impacts. There is no simulated smoke volume.

For regressions, compare a moving render to a fresh render at the same final pose and weather time. Also keep a truly stationary frame, a jump in camera or time, low sun, dark overcast, snow and a second observer. A convincing still can hide history trails, unstable texture filtering and lighting discontinuities.
