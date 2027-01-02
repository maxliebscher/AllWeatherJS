import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Safari evaluates a module worker's entry again when a chunk of its own
// bundle imports it. Shared code only stays out of the entry without static imports.
test('the cloud worker loads its scene on demand',async()=>{
  const source=await readFile(new URL('../examples/cloud-worker.js',import.meta.url),'utf8');
  assert.doesNotMatch(source,/^\s*(?:import\s*[\w{*'"]|export\b)/m);
  assert.match(source,/await import\('\.\/cloud-scene\.js'\)/);
});
