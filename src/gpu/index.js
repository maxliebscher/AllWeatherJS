import { Data3DTexture, DataTexture, DoubleSide, LinearFilter, Mesh, PlaneGeometry, RenderTarget } from 'three'
import { NodeMaterial } from 'three/webgpu'
import { cameraWorldMatrix, positionLocal, sampler, screenCoordinate, texture, texture3D,
  uniform, uv, vec4, wgslFn } from 'three/tsl'
import { assembleSkyShader, needsTranslation, rememberShaders, shaderRows } from './assemble.js'
import { bakeInWorker, inSlices } from '../clouds/preparation.js'
import { prepareVolume } from './volume.js'

function makePass(renderer, refs, source, pass) {
  const { wgsl, controls, images } = assembleSkyShader(source, pass)
  const values = [uv()]
  const bindings = []
  for (const { name, type } of controls) {
    if (name === 'raster') {
      values.push(screenCoordinate.xy)
      continue
    }
    if (name === 'cameraWorld') {
      values.push(cameraWorldMatrix)
      continue
    }
    const ref = refs[name]
    if (!ref) throw new TypeError('Missing ' + pass + ' uniform ' + name)
    const node = uniform(ref.value, ref.value?.isColor ? 'color' : type)
    bindings.push({ node, ref })
    values.push(node)
  }
  let empty, hollow
  for (const { name, type } of images) {
    const ref = refs[name]
    if (!ref) throw new TypeError('Missing ' + pass + ' texture ' + name)
    if (!ref.value && type === 'sampler3D') {
      // Compiling ahead of the first cloud form. Same layout, one voxel.
      hollow ??= new Data3DTexture(new Uint8Array(4), 1, 1, 1)
      hollow.minFilter = hollow.magFilter = LinearFilter
      hollow.needsUpdate = true
    } else if (!ref.value && !empty) {
      empty = new DataTexture(new Uint8Array(4), 1, 1)
      empty.minFilter = empty.magFilter = LinearFilter
      empty.needsUpdate = true
    }
    const layered = name === 'cloudNoise' || name === 'formNoise'
    if (ref.value && layered) prepareVolume(renderer, ref.value)
    const image = type === 'sampler3D' ? texture3D(ref.value ?? hollow) : texture(ref.value ?? empty)
    // Three normally merges bindings by texture UUID. Two placements
    // that share one texture today can point to different ones tomorrow.
    // So can two inputs that start on the same placeholder.
    if (!ref.value || /^form(Data|Bounds)/.test(name)) image.getUniformHash = () => image.uuid
    bindings.push({ node: image, ref, layered })
    values.push(image, sampler(image))
  }
  const material = new NodeMaterial()
  material.name = 'AllWeatherJS ' + pass
  material.depthWrite = material.depthTest = false
  material.fog = false
  material.side = DoubleSide
  // Invert the offscreen raster once. UV (0,0) then addresses the first
  // texel on both APIs, including the smaller moving viewport at (0,0).
  material.vertexNode = pass === 'display'
    ? vec4(positionLocal.xy, renderer.reversedDepthBuffer ? 0 : 1, 1)
    : vec4(positionLocal.x, positionLocal.y.negate(), 0, 1)
  material.fragmentNode = wgslFn(wgsl)(...values)
  if (empty || hollow) material.addEventListener('dispose', () => { empty?.dispose(); hollow?.dispose() })
  const mesh = new Mesh(new PlaneGeometry(2, 2), material)
  mesh.frustumCulled = false
  mesh.onBeforeRender = () => {
    for (const { node, ref, layered } of bindings) {
      // A field that arrives after compiling still needs its own levels before the upload.
      if (layered && ref.value && node.value !== ref.value) prepareVolume(renderer, ref.value)
      node.value = ref.value ?? (node.isTexture3DNode ? hollow : empty)
    }
  }
  return mesh
}

async function prepare(stages) {
  const missing = stages.filter(needsTranslation)
  if (!missing.length) return
  const work = () => shaderRows(missing)
  const programs = typeof Worker === 'undefined' ? await inSlices(work()) : await bakeInWorker(
    () => new Worker(new URL('./assemble-worker.js', import.meta.url), { type: 'module' }), work, missing)
  rememberShaders(missing, programs)
}

/** Create the pass factory only after the WebGPU renderer has initialized. */
export async function createSkyBackend(renderer) {
  if (!renderer.backend?.isWebGPUBackend) throw new TypeError('Expected the native WebGPU backend')
  return {
    prepare,
    maxTextureSize: renderer.backend.device.limits.maxTextureDimension2D,
    target: options => new RenderTarget(1, 1, options),
    makePass: (refs, source, vertex, pass) => makePass(renderer, refs, source, pass)
  }
}
