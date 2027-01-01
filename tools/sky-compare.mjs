// Render the ordinary skies of the main demo with two versions of the library
// at the same fixed frames and compare them.
//
//   node tools/sky-compare.mjs --against origin/main
//   node tools/sky-compare.mjs --against origin/main --at 1b22f63 --only veil,autumn --backend webgl
//
// Each sky is drawn at 1120 x 640 as a cut, after 45 frames with the clock running, after
// 15 frames of a camera drag and once more at rest. Two numbers count.
// `change` is the mean difference in display steps of 255. `grain` is the
// worst rise in fine detail over any block of 32 pixels: the deviation from
// a 5 x 5 mean. Dots and stripes raise it, a new cloud shape does not.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { build } from 'vite'
import { launchChromium } from './chromium.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const option = (name, fallback) => {
  const i = process.argv.indexOf('--' + name)
  return i < 0 ? fallback : process.argv[i + 1]
}
const limits = { change: .35, grain: .3 }
const only = option('only')?.split(',')
const backends = option('backend', 'webgl,webgpu').split(',')
const quality = option('quality', 'high')
const out = join(root, option('out', 'test-results/sky-compare'))
mkdirSync(out, { recursive: true })

// The source of a revision, unpacked below the root so that it finds the
// same Three.js. No checkout and no change to the working tree.
function sources(revision) {
  if (!revision) return join(root, 'src')
  const id = execFileSync('git', ['rev-parse', '--short', revision + '^{commit}'], { cwd: root, encoding: 'utf8' }).trim()
  const folder = join(root, 'test-results/revisions', id)
  if (!existsSync(join(folder, 'src/index.js'))) {
    mkdirSync(folder, { recursive: true })
    const files = execFileSync('git', ['ls-tree', '-r', '--name-only', id, 'src'], { cwd: root, encoding: 'utf8' }).trim().split('\n')
    for (const file of files) {
      mkdirSync(join(folder, file, '..'), { recursive: true })
      writeFileSync(join(folder, file), execFileSync('git', ['show', id + ':' + file], { cwd: root, maxBuffer: 1 << 26 }))
    }
  }
  return join(folder, 'src')
}

const versions = [['old', sources(option('against', 'origin/main'))], ['new', sources(option('at'))]]
const bundles = new Map()
for (const [name, folder] of versions) {
  const entry = join(root, 'tools/sky-entry-' + name + '.js')
  const from = JSON.stringify(folder.replaceAll('\\', '/') + '/index.js')
  const built = await build({
    configFile: false, publicDir: false, base: './', root, logLevel: 'error',
    plugins: [{
      name: 'sky-entry',
      resolveId(id) { return id === entry ? id : null },
      load(id) {
        if (id !== entry) return
        return `export { createWeather, createWeatherSky, prepareSky, presets, createStormFront } from ${from}
export { moments } from ${JSON.stringify(root.replaceAll('\\', '/') + 'demo/start.js')}
export { skies } from ${JSON.stringify(root.replaceAll('\\', '/') + 'demo/skies.js')}
export { Scene, PerspectiveCamera, WebGLRenderer, ACESFilmicToneMapping } from 'three'
export { WebGPURenderer } from 'three/webgpu'`
      }
    }],
    build: { write: false, minify: false, lib: { entry, formats: ['es'] } }
  })
  for (const chunk of (Array.isArray(built) ? built : [built]).flatMap(b => b.output)) {
    bundles.set(name + '/' + chunk.fileName, chunk.code ?? chunk.source)
    if (chunk.isEntry) bundles.set(name, '/' + name + '/' + chunk.fileName)
  }
}

const browser = await launchChromium({ software: process.argv.includes('--software') })
const rows = []
try {
  for (const backend of backends) {
    const page = await browser.newPage({ viewport: { width: 1160, height: 700 } })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', m => {
      if (m.type() === 'error' || m.text().includes('GPUValidationError')) errors.push(m.text())
    })
    await page.route('**/*', route => {
      const path = new URL(route.request().url()).pathname.slice(1)
      if (!path) return route.fulfill({ contentType: 'text/html', body: '<!doctype html>' })
      const code = bundles.get(path)
      return code ? route.fulfill({ contentType: 'application/javascript', body: code }) : route.abort()
    })
    await page.goto('http://127.0.0.1/')
    await page.evaluate(async ({ old, now, native, quality }) => {
      const width = 1120, height = 640
      const read = Object.assign(document.createElement('canvas'), { width, height })
      const pen = read.getContext('2d', { willReadFrequently: true })
      async function studio(path, atmosphere) {
        const api = await import(path), scene = new api.Scene()
        const camera = new api.PerspectiveCamera(52, width / height, .08, 40000)
        const renderer = native ? new api.WebGPURenderer({ antialias: false })
          : new api.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true })
        if (native) await renderer.init()
        if (native && !renderer.backend.isWebGPUBackend) throw new Error('No native WebGPU adapter')
        renderer.setSize(width, height, false)
        renderer.toneMapping = api.ACESFilmicToneMapping
        renderer.toneMappingExposure = .846
        const sky = await api.createWeatherSky({ scene, renderer, camera, atmosphere, fields: await api.prepareSky() })
        return { api, scene, camera, renderer, sky }
      }
      let pair, air
      function* frames({ api, scene, camera, renderer, sky }, name, front) {
        const plate = api.moments[name] ?? api.skies[name]
        const weather = api.createWeather({
          preset: { ...api.presets[plate.preset], ...plate.weather }, seed: plate.seed, hour: plate.hour,
          ambientCover: plate.ambientCover,
          north: plate.north, day: plate.day, season: plate.season, transition: 1.55, timeScale: 6, flashes: false,
          stormFront: front === undefined ? null : api.createStormFront({ seed: plate.seed }),
          cloudscape: plate.cloudscape ?? null, rainbow: name === 'after' ? 1 : plate.rainbow ?? 0
        })
        if (front) weather.update(front)
        camera.fov = plate.fov ?? 52
        camera.position.set(0, plate.eye ?? 52, 0)
        camera.rotation.set(plate.pitch, plate.yaw, 0, 'YXZ')
        camera.updateProjectionMatrix()
        sky.invalidateHistory()
        const draw = dt => {
          sky.update(weather.update(dt, camera.position), quality)
          renderer.render(scene, camera)
          pen.drawImage(renderer.domElement, 0, 0)
        }
        draw(0)
        yield 'cut'
        for (let i = 0; i < 45; i++) draw(1 / 60)
        yield 'clock'
        for (let i = 0; i < 15; i++) {
          camera.rotation.y += .012
          camera.rotation.x += .003
          draw(1 / 60)
        }
        yield 'drag'
        for (let i = 0; i < 45; i++) draw(1 / 60)
        yield 'rest'
      }
      const luma = data => {
        const y = new Float32Array(width * height)
        for (let i = 0; i < y.length; i++) y[i] = .2126 * data[4 * i] + .7152 * data[4 * i + 1] + .0722 * data[4 * i + 2]
        return y
      }
      // Root mean square of what a 5 x 5 mean leaves over, per block.
      function detail(y) {
        const size = 32, across = Math.floor(width / size), down = Math.floor(height / size)
        const sums = new Float64Array(across * down), counts = new Float64Array(across * down)
        for (let r = 2; r < down * size - 2; r++) for (let c = 2; c < across * size - 2; c++) {
          let mean = 0
          for (let v = -2; v < 3; v++) for (let u = -2; u < 3; u++) mean += y[(r + v) * width + c + u]
          const d = y[r * width + c] - mean / 25, k = Math.floor(r / size) * across + Math.floor(c / size)
          sums[k] += d * d
          counts[k]++
        }
        return sums.map((s, i) => Math.sqrt(s / counts[i]))
      }
      window.compare = async (name, front, atmosphere) => {
        if (air !== atmosphere) {
          for (const { sky, renderer } of pair ?? []) {
            sky.dispose()
            renderer.dispose()
          }
          pair = [await studio(old, atmosphere), await studio(now, atmosphere)]
          air = atmosphere
        }
        const series = [[], []]
        for (let k = 0; k < 2; k++) for (const phase of frames(pair[k], name, front)) {
          series[k].push({ phase, pixels: pen.getImageData(0, 0, width, height).data, url: read.toDataURL('image/png') })
          await new Promise(resolve => setTimeout(resolve))
        }
        return series[0].map(({ phase, pixels, url }, i) => {
          const other = series[1][i]
          let change = 0, most = 0
          for (let j = 0; j < pixels.length; j++) if (j % 4 !== 3) {
            const d = Math.abs(pixels[j] - other.pixels[j])
            change += d
            most = Math.max(most, d)
          }
          const before = detail(luma(pixels)), after = detail(luma(other.pixels))
          let grain = -Infinity, block = 0
          after.forEach((v, k) => { if (v - before[k] > grain) { grain = v - before[k]; block = k } })
          return { phase, change: change / (width * height * 3), most, grain, was: before[block],
            at: [block % 35 * 32, Math.floor(block / 35) * 32], old: url, now: other.url }
        })
      }
    }, { old: bundles.get('old'), now: bundles.get('new'), native: backend === 'webgpu', quality })
    const names = ['summer', 'autumn', 'winter', 'spring', 'after', 'blue',
      'drift', 'shelf', 'rays', 'veil', 'prism', 'embers', 'front-6', 'front-13', 'front-20', 'front-26',
      // The same with the optional atmosphere.
      'air-summer', 'air-autumn', 'air-veil', 'air-embers', 'air-blue', 'air-front-13']
    for (const name of names) {
      if (only && !only.includes(name)) continue
      const air = name.startsWith('air-'), scene = air ? name.slice(4) : name
      const [plate, front] = scene.startsWith('front-') ? ['autumn', +scene.slice(6)] : [scene]
      for (const { old, now, ...row } of await page.evaluate(([a, b, c]) => window.compare(a, b, c), [plate, front, air])) {
        for (const [side, url] of [['old', old], ['new', now]]) {
          writeFileSync(join(out, `${backend}-${name}-${row.phase}-${side}.png`), Buffer.from(url.split(',')[1], 'base64'))
        }
        const passed = row.change <= limits.change && row.grain <= limits.grain
        rows.push({ backend, name, ...row, passed })
        console.log(`${passed ? 'ok  ' : 'FAIL'} ${backend} ${name} ${row.phase}: change ${row.change.toFixed(3)} (most ${row.most}), ` +
          `grain +${row.grain.toFixed(2)} on ${row.was.toFixed(2)} at ${row.at}`)
      }
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser.close()
}
writeFileSync(join(out, 'report.json'), JSON.stringify(rows, null, 1))
const failed = rows.filter(row => !row.passed)
console.log(`${rows.length - failed.length} of ${rows.length} frames match`)
if (failed.length && !process.argv.includes('--report')) process.exitCode = 1
