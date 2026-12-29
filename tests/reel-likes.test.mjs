import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { deleteFromProject } from '../server/account-deletion.mjs';
import { handleReelAction } from '../server/reel-likes.mjs';

function fakeDb(docs = {}) {
  const db = { counts: 0, writes: 0 };
  const matching = (path, field, value) => Object.entries(docs).filter(([key, data]) => key.startsWith(`${path}/`) && data[field] === value);
  db.doc = (path) => ({
    get: async () => ({ exists: path in docs, data: () => docs[path] }),
    set: async (data) => { db.writes += 1; docs[path] = data; },
    delete: async () => { db.writes += 1; delete docs[path]; },
  });
  db.collection = (path) => ({
    where: (field, _op, value) => ({
      count: async () => { db.counts += 1; return matching(path, field, value).length; },
      get: async () => ({ docs: matching(path, field, value).map(([key]) => ({ ref: db.doc(key) })) }),
    }),
  });
  db.recursiveDelete = async () => {};
  return db;
}
const like = (db, cache, uid, on, video = 'tips') => handleReelAction({ db, uid, cache, body: { action: 'reel-like', video, on } });
const look = (db, cache, uid, more = {}) => handleReelAction({ db, uid, cache, body: { action: 'reel-likes', video: 'tips' }, ...more });

test('a like counts once per learner and can be taken back', async () => {
  const db = fakeDb();
  const cache = new Map();
  assert.deepEqual((await like(db, cache, 'ama', true)).body, { count: 1, mine: true });
  assert.deepEqual((await like(db, cache, 'ama', true)).body, { count: 1, mine: true });
  assert.equal(db.writes, 1);
  assert.deepEqual((await like(db, cache, 'kofi', true)).body, { count: 2, mine: true });
  await like(db, cache, 'kofi', true, 'other-video');
  assert.deepEqual((await look(db, cache, 'esi')).body, { count: 2, mine: false });
  assert.deepEqual((await like(db, cache, 'ama', false)).body, { count: 1, mine: false });
});

test('one count serves everybody for two minutes', async () => {
  const db = fakeDb();
  const cache = new Map();
  let time = 1_000_000;
  const now = () => time;
  await look(db, cache, 'ama', { now });
  await look(db, cache, 'kofi', { now });
  assert.equal(db.counts, 1);
  time += 121_000;
  await look(db, cache, 'ama', { now });
  assert.equal(db.counts, 2);
});

test('bad requests, a project that is not set up and a failing database are answered calmly', async () => {
  const db = fakeDb();
  for (const body of [{ action: 'reel-like', video: 'a/b', on: true }, { action: 'reel-like', video: 'tips' }, { action: 'reel-likes' }]) assert.equal((await handleReelAction({ db, uid: 'ama', body })).status, 400);
  assert.equal((await look(null, new Map(), 'ama')).status, 503);
  const broken = { doc: () => ({ get: async () => { throw new Error('Quota exceeded'); } }) };
  const { error } = console;
  console.error = () => {};
  try { assert.equal((await look(broken, new Map(), 'ama')).status, 503); } finally { console.error = error; }
});

test('deleting an account takes its likes away and nobody else’s', async () => {
  const docs = { 'reelLikes/tips_ama': { video: 'tips', uid: 'ama' }, 'reelLikes/tips_kofi': { video: 'tips', uid: 'kofi' } };
  await deleteFromProject({ db: fakeDb(docs), FieldValue: {}, name: 'grate-apex-4' }, 'ama');
  assert.deepEqual(Object.keys(docs), ['reelLikes/tips_kofi']);
});

test('a shared video opens without an account, and only the server can touch likes', () => {
  assert.match(readFileSync('src/app/_layout.tsx', 'utf8'), /first === 'watch'\) return;/);
  assert.doesNotMatch(readFileSync('firestore.grate-apex-4.rules', 'utf8'), /reelLikes/);
  assert.match(readFileSync('firestore.grate-apex-4.rules', 'utf8'), /match \/\{document=\*\*\} \{\s+allow read, write: if false;/);
});
