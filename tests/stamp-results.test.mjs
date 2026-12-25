import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { restAdmin } from '../api/_admin-rest.mjs';
import { handleStampAction, STAMP_ACTIONS } from '../server/stamp-results.mjs';

/** Just the calls stamp results make. `counts` and `opened` say how the answers were counted. */
function fakeDb(docs, { countError = null } = {}) {
  const db = { counts: 0, opened: 0 };
  const read = (path, keep) => {
    const found = Object.entries(docs).filter(([key, data]) => key.startsWith(`${path}/`) && keep.every(([field, value]) => data[field] === value));
    db.opened += found.length;
    return { docs: found.map(([key, data]) => ({ id: key.split('/').pop(), data: () => data })) };
  };
  const query = (path, keep) => ({
    where: (field, _op, value) => query(path, [...keep, [field, value]]),
    limit: () => ({ get: async () => read(path, keep) }),
    count: async () => {
      if (countError) throw countError;
      db.counts += 1;
      return Object.entries(docs).filter(([key, data]) => key.startsWith(`${path}/`) && keep.every(([field, value]) => data[field] === value)).length;
    },
  });
  db.doc = (path) => ({ get: async () => ({ exists: path in docs, data: () => docs[path] }) });
  db.collection = (path) => ({ list: async () => read(path, []), where: query(path, []).where });
  return db;
}
const answer = (pick, extra = {}) => ({ username: 'ama', pick, ok: pick === 0, at: '1970-01-01T00:00:00Z', ...extra });
const ask = (uid, db, more = {}) => handleStampAction({ uid, body: { postId: 'p', options: 4, ...more.body }, feedDb: db, chatDb: db, cache: more.cache ?? new Map(), now: more.now ?? (() => 1_000_000) });
const feed = () => ({ 'posts/p': { authorUid: 'sender' }, 'posts/p/stumpAnswers/a': answer(0), 'posts/p/stumpAnswers/b': answer(2), 'posts/p/stumpAnswers/c': answer(0) });

test('someone who answered gets the counts and nothing about who; no answer is opened to count', async () => {
  const db = fakeDb(feed());
  assert.deepEqual(await ask('a', db), { status: 200, body: { counts: [2, 0, 1, 0] } });
  assert.deepEqual([db.counts, db.opened], [4, 0]);
});

test('the sender gets them too; nobody can pretend to be the sender', async () => {
  const db = fakeDb(feed());
  assert.deepEqual((await ask('sender', db, { body: { sent: true } })).body.counts, [2, 0, 1, 0]);
  assert.equal((await ask('z', db, { body: { sent: true } })).status, 403);
});

test('someone who has not answered is refused, even when the count is already kept', async () => {
  const cache = new Map();
  const db = fakeDb(feed());
  assert.equal((await ask('a', db, { cache })).status, 200);
  assert.equal((await ask('z', db, { cache })).status, 403);
});

test('one count serves everyone for 2 minutes; a new answer counts at once', async () => {
  const docs = feed();
  const db = fakeDb(docs);
  const cache = new Map();
  let time = 1_000_000;
  const now = () => time;
  await ask('a', db, { cache, now });
  await ask('b', db, { cache, now });
  assert.equal(db.counts, 4);
  time += 30_000;
  docs['posts/p/stumpAnswers/d'] = answer(3, { at: new Date(time).toISOString() });
  assert.deepEqual((await ask('d', db, { cache, now })).body.counts, [2, 0, 1, 1]);
  assert.equal(db.counts, 8);
  time += 121_000;
  await ask('a', db, { cache, now });
  assert.equal(db.counts, 12);
});

test('a group stamp counts only its own answers', async () => {
  const db = fakeDb({
    'groups/g/messages/m1': { authorUid: 'sender' },
    'groups/g/stumpAnswers/m1_a': answer(3, { from: 'a', stump: 'm1' }),
    'groups/g/stumpAnswers/m1_b': answer(1, { from: 'b', stump: 'm1' }),
    'groups/g/stumpAnswers/m2_c': answer(1, { from: 'c', stump: 'm2' }),
  });
  const body = { postId: undefined, groupId: 'g', stumpId: 'm1' };
  assert.deepEqual((await ask('a', db, { body })).body.counts, [0, 1, 0, 1]);
  assert.deepEqual((await ask('sender', db, { body: { ...body, sent: true } })).body.counts, [0, 1, 0, 1]);
  assert.equal((await ask('c', db, { body })).status, 403);
});

test('if the database will not count, the answers are read; if the allowance is used up, they are not', async () => {
  const other = fakeDb(feed(), { countError: new Error('needs an index') });
  assert.deepEqual((await ask('a', other)).body.counts, [2, 0, 1, 0]);
  const quota = fakeDb(feed(), { countError: Object.assign(new Error('Quota exceeded'), { code: 'RESOURCE_EXHAUSTED' }) });
  assert.equal((await ask('a', quota)).status, 503);
  assert.equal(quota.opened, 0);
});

test('bad requests are refused, and the action sits after the sign-in check', async () => {
  for (const body of [{ postId: undefined }, { postId: 'a/b' }, { groupId: 'g' }, { options: 1 }, { options: 9 }, { options: '4' }]) assert.equal((await ask('a', fakeDb(feed()), { body })).status, 400);
  assert.ok(STAMP_ACTIONS.has('stamp-results'));
  const source = readFileSync(new URL('../api/battle.mjs', import.meta.url), 'utf8');
  assert.ok(source.indexOf('verifyIdToken') > 0 && source.indexOf('verifyIdToken') < source.indexOf('STAMP_ACTIONS.has'));
});

test('the count is asked for as Firestore expects', async () => {
  const before = { fetch: globalThis.fetch, host: process.env.FIRESTORE_EMULATOR_HOST };
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:1';
  let sent;
  globalThis.fetch = async (url, init) => { sent = { url, body: JSON.parse(init.body) }; return new Response(JSON.stringify([{ result: { aggregateFields: { n: { integerValue: '3' } } }, readTime: 'x' }])); };
  try {
    const { db } = restAdmin({ project_id: 'demo' });
    assert.equal(await db.collection('groups/g/stumpAnswers').where('stump', '==', 'm1').where('pick', '==', 1).count(), 3);
    assert.ok(sent.url.endsWith('/documents/groups/g:runAggregationQuery'));
    const { structuredQuery, aggregations } = sent.body.structuredAggregationQuery;
    assert.deepEqual(aggregations, [{ alias: 'n', count: {} }]);
    assert.deepEqual(structuredQuery.from, [{ collectionId: 'stumpAnswers', allDescendants: false }]);
    assert.equal(structuredQuery.where.compositeFilter.op, 'AND');
    assert.deepEqual(structuredQuery.where.compositeFilter.filters[1].fieldFilter, { field: { fieldPath: 'pick' }, op: 'EQUAL', value: { integerValue: '1' } });
  } finally {
    globalThis.fetch = before.fetch;
    if (before.host === undefined) delete process.env.FIRESTORE_EMULATOR_HOST; else process.env.FIRESTORE_EMULATOR_HOST = before.host;
  }
});
