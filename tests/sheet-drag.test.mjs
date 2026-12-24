// Pulling a pop-up down to close it (src/lib/sheet-drag.ts) and likes shown at once (src/lib/latest-wins.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { latestWins } from '../src/lib/latest-wins.ts';
import { closesOnRelease, dragIntent } from '../src/lib/sheet-drag.ts';

test('only a downward pull with the list at its top moves the pop-up', () => {
  assert.equal(dragIntent(2, 4, true), 'wait');
  assert.equal(dragIntent(2, 12, true), 'pull');
  assert.equal(dragIntent(2, 12, false), 'leave');
  assert.equal(dragIntent(2, -12, true), 'leave');
  assert.equal(dragIntent(20, 12, true), 'leave');
});

test('a long pull or a quick flick closes it; a short one, or one pushed back up, does not', () => {
  assert.ok(closesOnRelease(200, 0, 600));
  assert.ok(closesOnRelease(40, 1, 600));
  assert.ok(closesOnRelease(70, 0, 200));
  assert.ok(!closesOnRelease(60, 0.1, 600));
  assert.ok(!closesOnRelease(300, -0.6, 600));
});

const later = () => { let done; let fail; const promise = new Promise((a, b) => { done = a; fail = b; }); return { promise, done, fail }; };

test('repeat taps on a like save one at a time and the last one wins', async () => {
  const saves = [];
  const waits = [later(), later()];
  const like = latestWins((id, on) => { saves.push(on); return waits[saves.length - 1].promise; }, () => assert.fail());
  const run = like('p', true);
  void like('p', false);
  void like('p', true);
  void like('p', false);
  assert.deepEqual(saves, [true]);
  waits[0].done();
  await Promise.resolve();
  waits[1].done();
  await run;
  assert.deepEqual(saves, [true, false]);
});

test('a like that cannot be saved goes back to what is saved', async () => {
  const failed = [];
  const like = latestWins(async () => { throw new Error('offline'); }, (id, saved) => failed.push([id, saved]));
  await like('p', true);
  assert.deepEqual(failed, [['p', false]]);
});
