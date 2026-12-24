// A congratulation that can't be delivered now is kept and sent later (2026-12-24). Runs the real
// data/cheers.ts; only the note itself (data/community.ts) is played by a stand-in.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';

register('./stubs/saving-loader.mjs', import.meta.url);
register('./stubs/cheers-loader.mjs', import.meta.url);
const { state } = await import('./stubs/firebase-lib.mjs');
const { notes } = await import('./stubs/cheer-note.mjs');
globalThis.fetch = async () => { throw new Error('offline'); };
console.warn = () => undefined;
console.log = () => undefined;

let opened = 0;
const open = () => import(new URL(`../src/data/cheers.ts?open=${++opened}`, import.meta.url).href);
const level = { k: 'level', t: 'Level 5', m: 'level-5' };

test('kept while the daily reads are used up, sent once when they are back, and paid then', async () => {
  state.uid = 'cheerer';
  notes.outcome = 'later';
  const app = await open();
  assert.deepEqual(await app.sendCheer('ama', level, 'party'), { ok: true, xp: 0, waiting: true });
  assert.equal(app.isCheerWaiting('ama', 'level-5'), true);
  assert.equal(app.hasCheered('ama', 'level-5'), false);
  assert.equal((await app.sendCheer('ama', level, 'fire')).reason, 'already');

  // The app is closed and opened again: still waiting, then delivered.
  const again = await open();
  await again.deliverWaitingCheers();
  assert.equal(again.isCheerWaiting('ama', 'level-5'), true);
  notes.outcome = 'sent';
  notes.calls.length = 0;
  await again.deliverWaitingCheers();
  await again.deliverWaitingCheers();
  assert.equal(notes.calls.length, 1);
  assert.equal(notes.calls[0][0], 'ama');
  assert.equal(notes.calls[0][1], 'cheer_cheerer_level-5');
  assert.equal(again.hasCheered('ama', 'level-5'), true);
  assert.equal(again.isCheerWaiting('ama', 'level-5'), false);
  const { getProgressSnapshot } = await import('../src/data/progress.ts');
  assert.equal(getProgressSnapshot().xp, 5);
});

test('a refused one is not kept, and another learner on the device does not send mine', async () => {
  state.uid = 'cheerer';
  notes.outcome = 'refused';
  const app = await open();
  assert.deepEqual(await app.sendCheer('kofi', level, 'party'), { ok: false, reason: 'failed' });
  assert.equal(app.isCheerWaiting('kofi', 'level-5'), false);
  notes.outcome = 'later';
  await app.sendCheer('esi', level, 'party');
  state.uid = 'other';
  notes.calls.length = 0;
  await app.deliverWaitingCheers();
  assert.equal(notes.calls.length, 0);
});
