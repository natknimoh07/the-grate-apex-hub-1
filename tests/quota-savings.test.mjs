// The free plan's daily reads and writes, all nine projects (owner, 2026-12-31: "fix virtually anything else you
// find … across all firebase projects that lets us reach quota early"). See "Saving the free allowance" in AGENTS.md.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { dailyRunNeeded, noteDailyRun } from '../api/leagues.mjs';
import { rememberedFor } from '../api/push.mjs';
import { changeKept, FULL_MS, keptStep, loadKept, parseKept, QUIET_MS } from '../src/data/kept-list-rules.ts';
import { CLOSED_KEEP_MS, keptFields, stillTrue } from '../src/data/people-cache-rules.ts';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const NOW = Date.parse('2026-12-31T12:00:00Z'); // a Thursday
const HOUR = 3_600_000;

test('the main project keeps what it reads in the browser', () => {
  const source = read('src/lib/firebase.ts');
  // `db` was made before this name existed: that threw, was taken for "storage blocked", and nothing was ever kept.
  for (const name of ['const MEMORY_UNTIL_KEY', 'const BROKEN_CACHE']) assert.ok(source.indexOf(name) > 0 && source.indexOf(name) < source.indexOf('export const db ='), `${name} comes before db`);
  for (const n of [6, 7, 8]) assert.match(read(`src/lib/grate-apex-${n}-firebase.ts`), /firestoreWithBrowserCopy\(/);
});

function memoryStore() {
  const kept = new Map();
  return { kept, get: async (key) => kept.get(key) ?? null, set: async (key, value) => void kept.set(key, value) };
}
function source(items) {
  const asked = { reads: 0, counts: 0 };
  return { asked, items, read: async () => { asked.reads += 1; return { items: [...items], fromCache: false }; }, count: async () => { asked.counts += 1; return items.length; } };
}

test('a kept list is read once, then only counted', async () => {
  const store = memoryStore();
  const from = source(['a', 'b']);
  assert.deepEqual(await loadKept(store, 'k', from, NOW), ['a', 'b']);
  await loadKept(store, 'k', from, NOW + QUIET_MS - 1);
  assert.deepEqual(from.asked, { reads: 1, counts: 0 }, 'just looked at: nothing is asked');
  await loadKept(store, 'k', from, NOW + QUIET_MS);
  assert.deepEqual(from.asked, { reads: 1, counts: 1 });
  from.items.push('c');
  assert.deepEqual(await loadKept(store, 'k', from, NOW + 3 * QUIET_MS), ['a', 'b', 'c'], 'another number: read again');
  assert.deepEqual(from.asked, { reads: 2, counts: 2 });
  await loadKept(store, 'k', from, NOW + 3 * QUIET_MS + FULL_MS);
  assert.equal(from.asked.reads, 3, 'and once a day whatever the number says');
  await loadKept(store, 'k', from, NOW + 3 * QUIET_MS + FULL_MS + 1, true);
  assert.equal(from.asked.reads, 4, 'or when it must be fresh');
});

test('a list the server did not give is never kept, and a failed look keeps the old one', async () => {
  const store = memoryStore();
  const half = { read: async () => ({ items: ['a'], fromCache: true }), count: async () => 9 };
  assert.deepEqual(await loadKept(store, 'k', half, NOW), ['a']);
  assert.equal(store.kept.size, 0);
  const full = source(['a', 'b']);
  await loadKept(store, 'k', full, NOW);
  assert.deepEqual(await loadKept(store, 'k', half, NOW + QUIET_MS), ['a', 'b'], 'offline');
  const out = { read: async () => { throw new Error('429'); }, count: async () => { throw new Error('429'); } };
  assert.deepEqual(await loadKept(store, 'k', out, NOW + FULL_MS), ['a', 'b'], 'out of reads');
  await assert.rejects(loadKept(memoryStore(), 'k', out, NOW), 'nothing kept yet: the failure is told');
});

test('a list that can be cut short is right when it is full', async () => {
  const store = memoryStore();
  const from = { ...source(['a', 'b']), max: 2, count: async () => 50 };
  await loadKept(store, 'k', from, NOW);
  await loadKept(store, 'k', from, NOW + QUIET_MS);
  assert.equal(from.asked.reads, 1);
});

test('what this device changes goes into its copy', async () => {
  const store = memoryStore();
  await changeKept(store, 'k', () => ['x']);
  assert.equal(store.kept.size, 0, 'no copy yet: nothing is made up');
  await loadKept(store, 'k', source(['a']), NOW);
  await changeKept(store, 'k', (items) => [...items, 'b']);
  assert.deepEqual(parseKept(store.kept.get('k')).items, ['a', 'b']);
  assert.equal(parseKept('nonsense'), null);
  assert.equal(keptStep(null, NOW), 'read');
  assert.equal(keptStep({ items: [], readAt: NOW, lookedAt: NOW }, NOW - 1), 'read', 'the clock was put back');
});

test('starred questions, notes, follows and questions under review are kept lists', () => {
  for (const file of ['starred-questions', 'question-notes', 'question-reports', 'social']) assert.match(read(`src/data/${file}.ts`), /keptList(<[^(]+>)?\(/, file);
});

test('a friend whose app stayed closed is not read again', () => {
  const entry = (at) => ({ at, data: {} });
  const closed = { lastSeen: NOW - 5 * HOUR };
  assert.equal(stillTrue(entry(NOW - 4 * HOUR), closed, NOW), true);
  assert.equal(stillTrue(entry(NOW - 6 * HOUR), closed, NOW), false, 'they were here since');
  assert.equal(stillTrue(entry(NOW - 5 * HOUR + 60_000), closed, NOW), false, 'read while they were leaving');
  assert.equal(stillTrue(entry(NOW - 4 * HOUR), undefined, NOW), false, 'not known: read');
  assert.equal(stillTrue(entry(NOW - 4 * 24 * HOUR), { lastSeen: NOW - 6 * 24 * HOUR }, NOW), false, 'a new league week began');
  assert.equal(stillTrue(entry(NOW - CLOSED_KEEP_MS), { lastSeen: 1 }, NOW), false);
});

test("another learner's bio and class are kept with the rest of their profile", () => {
  assert.deepEqual(keptFields('users', { bio: 'Hi', hall: 'HB2', semester: 1, coins: 4 }), { bio: 'Hi', hall: 'HB2', semester: 1 });
});

test('a profile counts followers instead of reading them', () => {
  const social = read('src/data/social.ts');
  const profile = social.slice(social.indexOf('export async function getPublicProfile'));
  assert.match(profile.slice(0, profile.indexOf('\nexport ', 10)), /countFollows\(/);
});

test('signing in again and copying older records are not done at every start', () => {
  for (const name of ['alerts', 'feed']) assert.match(read(`src/data/${name}-home.ts`), new RegExp(`visitDue\\('${name}-token'`));
  assert.match(read('src/data/alerts-home.ts'), /visitDue\('alerts-move'/);
  assert.match(read('src/data/chat-home.ts'), /visitDue\('chat-move'/);
  assert.match(read('src/components/coin-gift-sync.tsx'), /visitDue\('gifts'/);
  assert.match(read('src/lib/accounts.ts'), /forgetVisit\('feed-token'/, 'a new name is told to the feed at the next start');
});

test('open battles are asked for, not every battle ever played', () => {
  assert.match(read('src/data/battle-rooms.ts'), /where\('open', '==', true\)/);
  assert.match(read('src/data/battle-rooms.ts'), /failed-precondition/, 'and as before where the database refuses that');
  assert.match(read('api/battle.mjs'), /where\('open', '==', true\)/);
});

test('message alerts remember people for five minutes, but never a missing answer or a block', async () => {
  const memory = new Map();
  let reads = 0;
  const found = async () => { reads += 1; return { webPush: [] }; };
  await rememberedFor('a<b', found, NOW, memory);
  await rememberedFor('a<b', found, NOW + 4 * 60_000, memory);
  assert.equal(reads, 1);
  await rememberedFor('a<b', found, NOW + 5 * 60_000, memory);
  assert.equal(reads, 2);
  const refused = async () => { reads += 1; return null; };
  await rememberedFor('c<b', refused, NOW, memory);
  await rememberedFor('c<b', refused, NOW, memory);
  assert.equal(reads, 4);
});

test('the daily league run stops once the week has gone through, except on Monday and Tuesday', async () => {
  let saved;
  const store = { db: { doc: () => ({ get: async () => ({ data: () => saved }), set: async (value) => { saved = value; } }) } };
  const thursday = NOW;
  const tuesday = Date.parse('2026-12-29T09:00:00Z');
  assert.equal(await dailyRunNeeded(store, '2026-12-21', thursday), true, 'never settled');
  await noteDailyRun(store, '2026-12-21', tuesday);
  assert.equal(await dailyRunNeeded(store, '2026-12-21', tuesday), true);
  assert.equal(await dailyRunNeeded(store, '2026-12-21', thursday), false);
  assert.equal(await dailyRunNeeded(store, '2026-12-28', thursday + 7 * 24 * HOUR), true, 'the next week');
  assert.equal(await dailyRunNeeded(null, '2026-12-21', thursday), true);
});
