import test from 'node:test'
import assert from 'node:assert/strict'
import { FloatType } from 'three'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import { createRadianceWriter } from '../src/clouds/rgbe.js'

const parseHdr = bytes => new HDRLoader()
  .setDataType(FloatType)
  .parse(bytes.slice().buffer)

function closeLinear(actual, expected, scale) {
  const tolerance = Math.max(1e-7, scale * 0.015)
  assert.ok(Math.abs(actual - expected) <= tolerance,
    `${actual} differs from ${expected} by more than ${tolerance}`)
}

test('writes the standard Radiance header and uncompressed short scanlines', () => {
  const width = 5
  const height = 2
  const header = `#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`
  const writer = createRadianceWriter(width, height)
  writer.writeRow(new Float32Array(width * 3).fill(1), 3)
  writer.writeRow(new Float32Array(width * 3).fill(0.25), 3)
  const bytes = writer.finish()

  assert.ok(bytes instanceof Uint8Array)
  assert.equal(new TextDecoder().decode(bytes.subarray(0, header.length)), header)
  assert.equal(bytes.length, header.length + width * height * 4)

  const decoded = parseHdr(bytes)
  assert.equal(decoded.width, width)
  assert.equal(decoded.height, height)
  assert.equal(decoded.data.length, width * height * 4)
  closeLinear(decoded.data[0], 1, 1)
  closeLinear(decoded.data[width * 4], 0.25, 0.25)
})

test('round-trips nontrivial RGB and offset RGBA rows without tonemapping', () => {
  const width = 16
  const height = 2
  const first = new Float32Array(2 + width * 4)
  const second = new Float32Array(1 + width * 3)
  const expected = []

  for (let x = 0; x < width; x++) {
    const color = [0.12 + x * 0.41, 0.015 + x * 0.095, 0.3 + x * 0.27]
    first.set([...color, 0.2 + x / width], 2 + x * 4)
    expected.push(color)
  }
  for (let x = 0; x < width; x++) {
    const color = [0.08 + x * 0.19, 0.9 + x * 0.12, 0.02 + x * 0.08]
    second.set(color, 1 + x * 3)
    expected.push(color)
  }

  const writer = createRadianceWriter(width, height)
  writer.writeRow(first, 4, 2)
  writer.writeRow(second, 3, 1)
  const decoded = parseHdr(writer.finish())
  assert.equal(decoded.width, width)
  assert.equal(decoded.height, height)

  for (let pixel = 0; pixel < width * height; pixel++) {
    const color = expected[pixel]
    const scale = Math.max(...color)
    for (let channel = 0; channel < 3; channel++) {
      closeLinear(decoded.data[pixel * 4 + channel], color[channel], scale)
    }
    assert.equal(decoded.data[pixel * 4 + 3], 1)
  }
  assert.ok(decoded.data[3 * 4] > 1, 'HDR values stay above display white')
})

test('uses Radiance channel RLE for 2K and 4K scanlines', () => {
  for (const width of [2048, 4096]) {
    const header = `#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 1 +X ${width}\n`
    const row = new Float32Array(width * 3)
    for (let pixel = 0; pixel < width; pixel++) {
      row[pixel * 3] = 2
      row[pixel * 3 + 1] = 1
      row[pixel * 3 + 2] = 0.5
    }

    const writer = createRadianceWriter(width, 1)
    writer.writeRow(row, 3)
    const bytes = writer.finish()
    const scanline = header.length

    assert.deepEqual([...bytes.subarray(scanline, scanline + 4)], [2, 2, width >> 8, width & 0xff])
    assert.equal(bytes[scanline + 4], 255, 'first channel uses a 127-pixel repeat packet')
    assert.ok(bytes.length < header.length + width * 4, 'runs compress below flat RGBE size')
    const decoded = parseHdr(bytes)
    closeLinear(decoded.data[(width - 1) * 4], 2, 2)
    closeLinear(decoded.data[(width - 1) * 4 + 1], 1, 2)
    closeLinear(decoded.data[(width - 1) * 4 + 2], 0.5, 2)
  }
})

test('quantizes negative and extreme finite values safely', () => {
  const writer = createRadianceWriter(4, 1)
  writer.writeRow(new Float32Array([
    -1, 0.5, 0,
    1e-40, 1e-40, 1e-40,
    1, 0.5, 0.25,
    3.4028235e38, 3.4028235e38, 3.4028235e38
  ]), 3)
  const decoded = parseHdr(writer.finish()).data

  assert.equal(decoded[0], 0)
  closeLinear(decoded[1], 0.5, 0.5)
  assert.ok(decoded[4] > 0 && decoded[4] < 1e-39, `tiny value decoded as ${decoded[4]}`)
  closeLinear(decoded[8], 1, 1)
  assert.ok(Number.isFinite(decoded[12]) && decoded[12] > 1e38)
})

test('rejects malformed rows and enforces writer completion', () => {
  assert.throws(() => createRadianceWriter(0, 1), RangeError)
  assert.throws(() => createRadianceWriter(1.5, 1), RangeError)

  const writer = createRadianceWriter(2, 2)
  assert.throws(() => writer.writeRow([1, 1, 1], 3), TypeError)
  assert.throws(() => writer.writeRow(new Float32Array(5), 3), RangeError)
  assert.throws(() => writer.writeRow(new Float32Array(8), 2), RangeError)
  assert.throws(() => writer.writeRow(new Float32Array(8), 4, -1), RangeError)
  assert.throws(() => writer.writeRow(new Float32Array([1, NaN, 0, 1, 0, 1]), 3), RangeError)
  assert.throws(() => writer.finish(), RangeError)

  writer.writeRow(new Float32Array(8).fill(1))
  writer.writeRow(new Float32Array(8).fill(0.5))
  const bytes = writer.finish()
  assert.strictEqual(writer.finish(), bytes)
  assert.throws(() => writer.writeRow(new Float32Array(8)), TypeError)

  const full = createRadianceWriter(2, 1)
  full.writeRow(new Float32Array(8))
  assert.throws(() => full.writeRow(new Float32Array(8)), RangeError)
})
