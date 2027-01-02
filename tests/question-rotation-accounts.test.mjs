// Two learners on one device: what one has answered never reaches the other (2026-12-31). Before, the device copy
// had no account in its name, so the first learner's pools were merged into the second's and saved to their account.
// Runs the real data/question-rotation.ts and data/account-sync.ts; each `open()` is one opening of the app.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import test, { beforeEach } from 'node:test';

register('./stubs/two-accounts-loader.mjs', import.meta.url);
const { default: storage } = await import('./emulator/async-storage-stub.mjs');
const { signInAs } = await import('./stubs/firebase-lib.mjs');
const { kept } = await import('./stubs/spare-store.mjs');
const { accounts, network } = await import('./stubs/accounts-in-memory.mjs');
const { flushSynced } = await import('../src/data/account-sync.ts');

const POOL = 'anatomy:set:s1';
const OLD_POOLS = 'grateapex_seen_pools';
const OLD_DRAWS = 'grateapex_rotation_draws';
const settle = () => new Promise((done) => setTimeout(done, 10));
const save = async () => { await settle(); flushSynced(); await settle(); };
const inAccount = (uid) => accounts.get(uid)?.synced?.seenPools?.[POOL]?.s;

let opened = 0;
const open = () => import(new URL(`../src/data/question-rotation.ts?open=${++opened}`, import.meta.url).href);
async function seenBy(app) {
  await app.loadSeenPools();
  return app.poolState(POOL)?.seen;
}
// New learners in every test, so nothing remembered from the test before can help.
let ada, ben, n = 0;
beforeEach(async () => {
  n += 1;
  ada = `ada${n}`;
  ben = `ben${n}`;
  Object.assign(network, { offline: false, gate: null });
  signInAs(null);
  await save();
  await storage.clear();
  kept.clear();
});

test('the second learner to sign in does not get, or save, the first one\'s answers', async () => {
  signInAs(ada);
  const app = await open();
  await app.loadSeenPools();
  app.markSeen(POOL, ['a1', 'a2']);
  await save();
  assert.equal(inAccount(ada), 'a1 a2');

  signInAs(null);
  assert.equal(app.poolState(POOL), undefined, 'nothing is left on screen after signing out');
  signInAs(ben);
  assert.equal(await seenBy(app), undefined);
  app.markSeen(POOL, ['b1']);
  await save();
  assert.equal(inAccount(ben), 'b1');
  assert.equal(inAccount(ada), 'a1 a2');

  // And back again, in the open app and after opening it afresh without a connection.
  signInAs(ada);
  assert.deepEqual(await seenBy(app), ['a1', 'a2']);
  network.offline = true;
  assert.deepEqual(await seenBy(await open()), ['a1', 'a2']);
  signInAs(ben);
  assert.deepEqual(await seenBy(await open()), ['b1']);
});

test('answers still waiting to be saved when the account changes go to their own account', async () => {
  signInAs(ada);
  const app = await open();
  await app.loadSeenPools();
  app.markSeen(POOL, ['a1']);
  await settle();
  signInAs(ben); // before the few seconds' wait is over
  await save();
  assert.equal(inAccount(ben), undefined);
  await app.loadSeenPools();
  app.markSeen(POOL, ['b1']);
  await save();
  assert.equal(inAccount(ben), 'b1');
  signInAs(ada);
  await app.loadSeenPools();
  app.markSeen(POOL, ['a2']);
  await save();
  assert.equal(inAccount(ada), 'a1 a2');
});

test('an account that answers after the learner has changed is ignored', async () => {
  accounts.set(ada, { synced: { seenPools: { [POOL]: { r: 1, s: 'a1' } } } });
  signInAs(ada);
  const app = await open();
  let answer;
  network.gate = new Promise((done) => { answer = done; });
  const slow = app.loadSeenPools();
  await settle();
  signInAs(ben);
  const next = app.loadSeenPools();
  answer();
  await Promise.all([slow, next]);
  await save();
  assert.equal(app.poolState(POOL), undefined);
  assert.equal(inAccount(ben), undefined);
});

test('the copy from before accounts were kept apart goes once, to the learner whose device it is', async () => {
  await storage.setItem(OLD_POOLS, JSON.stringify({ [POOL]: { r: 2, s: 'a1 a2' } }));
  await storage.setItem(OLD_DRAWS, JSON.stringify({ seed: ['a1'] }));
  network.offline = true; // the device copy is all there is
  signInAs(ada);
  const app = await open();
  assert.deepEqual(await seenBy(app), ['a1', 'a2']);
  assert.equal(app.poolState(POOL).round, 2);
  assert.deepEqual(await app.recallDraw('seed'), ['a1']);
  assert.equal(await storage.getItem(OLD_POOLS), null);
  assert.equal(await storage.getItem(OLD_DRAWS), null);
  signInAs(ben);
  assert.equal(await seenBy(app), undefined);
  assert.equal(await app.recallDraw('seed'), null);
  signInAs(ada);
  assert.deepEqual(await seenBy(await open()), ['a1', 'a2']);
});

test('a practice link opened by another learner deals them their own questions', async () => {
  signInAs(ada);
  const app = await open();
  await app.rememberDraw('anatomy:s1:first', ['a1', 'a2']);
  signInAs(ben);
  assert.equal(await app.recallDraw('anatomy:s1:first'), null);
  await app.rememberDraw('anatomy:s1:first', ['b1']);
  signInAs(ada);
  assert.deepEqual(await app.recallDraw('anatomy:s1:first'), ['a1', 'a2']);
});

test('an answer marked before the pools were loaded is added to them, not saved in their place', async () => {
  signInAs(ada);
  const first = await open();
  await first.loadSeenPools();
  first.markSeen(POOL, ['a1']);
  first.markSeen('anatomy:set:s2', ['x1']);
  await save();
  const resumed = await open(); // a resumed quiz does not ask for them first
  signInAs(ben);
  await first.loadSeenPools(); // so nothing of Ada's account is remembered
  let answer;
  network.gate = new Promise((done) => { answer = done; });
  signInAs(ada); // over a slow connection
  resumed.markSeen(POOL, ['a2']);
  await settle();
  const onDevice = JSON.parse(await storage.getItem(`grateapex_seen_pools:${ada}`));
  assert.deepEqual([onDevice[POOL].s.split(' ').sort(), onDevice['anatomy:set:s2'].s], [['a1', 'a2'], 'x1'], 'the device does not wait for the account');
  answer();
  await save();
  assert.deepEqual(inAccount(ada).split(' ').sort(), ['a1', 'a2']);
  assert.equal(accounts.get(ada).synced.seenPools['anatomy:set:s2'].s, 'x1');
});

test('deleting an account clears its pools and draws from the device, and nobody else\'s', async () => {
  const { deleteMyAccount } = await import('../src/lib/account.ts');
  for (const uid of [ben, ada]) {
    signInAs(uid);
    const app = await open();
    await app.loadSeenPools();
    app.markSeen(POOL, [uid]);
    await app.rememberDraw('seed', [uid]);
    await save();
  }
  kept.set(`grateapex_seen_pools:${ada}`, 'moved here when the first storage was full');
  assert.ok(await storage.getItem(`grateapex_seen_pools:${ada}`));
  const online = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ deleted: true }) });
  try {
    assert.deepEqual(await deleteMyAccount(), { error: null });
  } finally {
    globalThis.fetch = online;
  }
  const left = [...(await storage.getAllKeys()), ...kept.keys()];
  assert.deepEqual(left.filter((key) => key.includes(ada)), []);
  assert.ok(left.includes(`grateapex_seen_pools:${ben}`) && left.includes(`grateapex_rotation_draws:${ben}`));
});

test('a damaged copy on the device does not stop answers being saved', async () => {
  await storage.setItem(`grateapex_seen_pools:${ada}`, '{"broken');
  signInAs(ada);
  const app = await open();
  assert.equal(await seenBy(app), undefined);
  app.markSeen(POOL, ['a1']);
  await save();
  assert.equal(inAccount(ada), 'a1');
  assert.equal(JSON.parse(await storage.getItem(`grateapex_seen_pools:${ada}`))[POOL].s, 'a1');
});
