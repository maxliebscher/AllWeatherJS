import test from 'node:test';
import assert from 'node:assert/strict';
import {lookAround, transport, pages} from '../examples/bar.js';
import {existsSync} from 'node:fs';

test('a stopped example goes on from its frame without catching up', () => {
  const clock = transport(30, 90);
  assert.equal(clock.at(1000), 0);
  assert.equal(clock.at(2000), 30);
  clock.hold();
  assert.equal(clock.at(9000), 30);
  assert.equal(clock.at(9500), 45);
  clock.set(0);
  assert.equal(clock.at(99999), 0);
});

test('looking around is limited and glides back', () => {
  const look = lookAround();
  look.drag(50, 50);
  for (let i = 0; i < 60; i++) look.update(1 / 60);
  assert.ok(look.yaw <= .3 && look.yaw > .25 && look.pitch <= .16);
  for (let i = 0; i < 360; i++) look.update(1 / 60);
  assert.ok(!look.moving);
});

test('the arrows lead to pages that exist', () => {
  for (const [name] of pages) assert.ok(existsSync(new URL('../examples/' + name + '.html', import.meta.url)), name);
});
