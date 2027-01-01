import { finish } from '../clouds/preparation.js'
import GLSLDecoder from 'three/addons/transpiler/GLSLDecoder.js'
import WGSLEncoder from 'three/addons/transpiler/WGSLEncoder.js'
import Transpiler from 'three/addons/transpiler/Transpiler.js'

// Use the very same expressions, branches and constants as the WebGL passes.
// The Three.js encoder targets standalone WGSL. Here TSL owns the resources
// and the fragment entry point, so only the function bodies are needed.
class SkyEncoder extends WGSLEncoder {
  emitTextureAccess(node) {
    const [image, coord, lod = '0.'] = node.params.map(child => this.emitExpression(child))
    // Implicit derivatives are unavailable along divergent cloud rays.
    return 'textureSampleLevel(' + image + ', ' + image + 'Sampler, ' + coord + ', ' + lod + ')'
  }
}

const typeNames = {
  float: 'f32', int: 'i32', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f',
  mat3: 'mat3x3f', mat4: 'mat4x4f', sampler2D: 'texture_2d<f32>', sampler3D: 'texture_3d<f32>'
}
const compiled = new Map()

// A texture handle cannot be assigned to private storage in WGSL. Pass the
// small set of images and samplers as arguments to the local functions.
function passTextures(source, images) {
  const signatures = [], values = []
  for (const { name, type } of images) {
    signatures.push(name + ': ' + typeNames[type], name + 'Sampler: sampler')
    values.push(name, name + 'Sampler')
  }
  if (!images.length) return { code: source, signatures, values }
  const names = Array.from(source.matchAll(/\bfn\s+(\w+)\s*\(/g), m => m[1])
  const calls = new RegExp('(\\bfn\\s+)?\\b(' + names.join('|') + ')\\s*\\(\\s*', 'g')
  const code = source.replace(calls, (match, isFunction, name, offset) => {
    const args = isFunction ? signatures : values
    return match + args.join(', ') + (source[offset + match.length] === ')' ? '' : ', ')
  })
  return { code, signatures, values }
}

// A module worker normally owns the translation. A blocked worker or a
// host without Worker must also be able to yield while decoding a shader.
// Split only at complete top-level functions. Link the combined AST once
// so varying, uniform and function references have their original scopes.
function* translate(glsl) {
  const compiler = new Transpiler(new GLSLDecoder(), new SkyEncoder())
  let ast, depth = 0, start = 0
  for (const match of glsl.matchAll(/[{}]/g)) {
    depth += match[0] === '{' ? 1 : -1
    if (depth || match.index - start < 1200) continue
    const part = compiler.decoder.parse(glsl.slice(start, match.index + 1))
    if (ast) ast.body.push(...part.body)
    else ast = part
    start = match.index + 1
    yield
  }
  const tail = glsl.slice(start)
  if (tail.trim()) {
    const last = compiler.decoder.parse(tail)
    if (ast) ast.body.push(...last.body)
    else ast = last
  }
  yield
  compiler.linker.process(ast)
  yield
  return compiler.encoder.emit(ast)
}

function* encode(source, pass) {
  const bindings = []
  // r185 decodes a single name per uniform declaration. Split grouped
  // declarations before decoding and remove the final WebGL output chunks.
  const glsl = source.replace(/\/\/[^\n]*|#include[^\n]*|precision highp float;|highp /g, '')
    .replace(/uniform\s+(\w+)\s+([^;]+);/g, (_, type, list) => list.split(',').map(raw => {
      const name = raw.trim()
      if (!typeNames[type]) throw new TypeError('Unknown sky input type ' + type)
      bindings.push({ name, type })
      return 'uniform ' + type + ' ' + name + ';'
    }).join('\n'))
    .replace(/gl_FragCoord\.xy/g, pass === 'display' ? 'raster' : '(floor(uvSky/pixelSize)+.5)')
  if (pass === 'display') {
    bindings.push({ name: 'aspect', type: 'float' }, { name: 'tanFov', type: 'float' },
      { name: 'toSky', type: 'mat3' }, { name: 'cameraWorld', type: 'mat4' }, { name: 'raster', type: 'vec2' })
  }
  const images = bindings.filter(b => b.type.startsWith('sampler'))
  const controls = bindings.filter(b => !b.type.startsWith('sampler'))
  yield
  const encoded = yield* translate(glsl)
  yield
  const header = encoded.match(/struct Varyings\s*\{[^}]*\};/)
  if (!header || !/\bfn\s+main\s*\(/.test(encoded)) {
    throw new Error('Unsupported Three.js WGSL encoder output for sky pass ' + pass)
  }
  const body = encoded.slice(header.index + header[0].length)
    .replace(/\buniforms\./g, '')
    .replace(/\bmain\s*\(/g, 'skyBody(')
    .replace(/\bgl_FragColor\b/g, 'skyResult')
    .replace(/mat3x3(?:f|<f32>)\(\s*cameraBasis\s*\)/g,
      'mat3x3f(cameraBasis[0].xyz, cameraBasis[1].xyz, cameraBasis[2].xyz)')
  const split = body.indexOf('fn ')
  // WGSL constants at module scope and mutable function temporaries. The
  // stock encoder sometimes classifies the second variable in a list as let.
  const functions = body.slice(0, split).replace(/\blet /g, 'const ') +
    body.slice(split).replace(/\b(?:let|const) /g, 'var ')
  const { code, signatures, values } = passTextures(functions, images)
  const parameters = ['screenUV: vec2f', ...controls.map(b => 'input_' + b.name + ': ' + typeNames[b.type]),
    ...signatures]
  const global = controls.map(b => 'var<private> ' + b.name + ': ' + typeNames[b.type] + ';')
  const init = controls.map(b => b.name + ' = input_' + b.name + ';')
  if (pass === 'display') {
    global.push('var<private> skyCoord: vec3f;', 'var<private> worldRay: vec3f;')
    init.push('let ray = vec3f((screenUV * 2. - 1.) * vec2f(aspect, 1.) * tanFov, -1.);',
      'skyCoord = toSky * ray;', 'worldRay = (cameraWorld * vec4f(ray, 0.)).xyz;')
  } else {
    global.push('var<private> uvSky: vec2f;')
    init.push('uvSky = screenUV;')
  }
  const wgsl = [
    'fn weather_' + pass + '(' + parameters.join(', ') + ') -> vec4f {',
    ...init, 'skyBody(' + values.join(', ') + ');', 'return skyResult;', '}',
    'var<private> skyResult: vec4f;', ...global, code
  ].join('\n')
  return { wgsl, controls, images }
}

// Only source and plain data cross the thread boundary. Each controller
// retains its own material, uniforms and textures.
export function* shaderRows(stages) {
  const programs = []
  for (const { source, pass } of stages) {
    programs.push(yield* encode(source, pass))
    yield
  }
  return programs
}

export function needsTranslation({ source, pass }) {
  return compiled.get(pass)?.source !== source
}

export function rememberShaders(stages, programs) {
  stages.forEach(({ source, pass }, i) => compiled.set(pass, { source, program: programs[i] }))
}

export function assembleSkyShader(source, pass) {
  const previous = compiled.get(pass)
  if (previous?.source === source) return previous.program
  const program = finish(encode(source, pass))
  compiled.set(pass, { source, program })
  return program
}
