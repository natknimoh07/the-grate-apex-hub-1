// The people-search list shared between server copies (api/_learner-directory.mjs, 2026-12-27).
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { KEEP_MS, learnerDirectory, STALE_MS } from '../api/_learner-directory.mjs';

function fakeDb() {
  const docs = new Map();
  return { docs, doc: (path) => ({ get: async () => ({ data: () => docs.get(path) }), set: async (data) => { docs.set(path, data); } }) };
}

test('the accounts are read once, then the saved copy is used until it is old', async () => {
  const db = fakeDb();
  const list = Array.from({ length: 30 }, (_, i) => ({ id: `u${i}`, username: `name${i}`, avatar_url: '\u00e9\u{1F600}x'.repeat(20_000) }));
  let builds = 0;
  const build = async () => { builds += 1; return list; };
  assert.deepEqual((await learnerDirectory({ db, build, now: () => 1000 })).list, list);
  assert.equal(db.docs.size > 2, true, 'a big list is split');
  for (const { json } of db.docs.values()) assert.equal(json === undefined || /^[\x00-\x7e]*$/.test(json), true, 'saved as plain ASCII');
  assert.deepEqual((await learnerDirectory({ db, build, now: () => 2000 })).list, list);
  assert.equal(builds, 1);
  await learnerDirectory({ db, build, now: () => 1000 + KEEP_MS });
  assert.equal(builds, 2);
});

test('with the main project out of reads an older copy is served, but not for ever', async () => {
  const db = fakeDb();
  await learnerDirectory({ db, build: async () => [{ id: 'a' }], now: () => 1000 });
  const fail = async () => { throw new Error('Could not read accounts (429).'); };
  assert.deepEqual((await learnerDirectory({ db, build: fail, now: () => 1000 + KEEP_MS })).list, [{ id: 'a' }]);
  await assert.rejects(learnerDirectory({ db, build: fail, now: () => 1000 + STALE_MS }), /429/);
});

test('without grate-apex-8, or when it fails, the accounts are read as before', async () => {
  const broken = { doc: () => ({ get: async () => { throw new Error('429'); }, set: async () => { throw new Error('429'); } }) };
  for (const db of [null, broken]) assert.deepEqual((await learnerDirectory({ db, build: async () => [1] })).list, [1]);
});
