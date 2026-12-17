// Battles keep working when the old battle project has run out for the day (2026-12-16: about
// ten learners couldn't battle from 01:50 to 07:50 GMT because grate-apex-3 had used its daily
// allowance while their records were still moving to grate-apex-4). server/battle-move.mjs.
import assert from 'node:assert/strict';
import test from 'node:test';

import {
  battleMover, combineOld, mergeMovedProfiles, mergeMovedStats, MOVE_PENDING, moveMemory, OLD_PROJECT_REST_MS,
} from '../server/battle-move.mjs';

/** An in-memory Firestore with the few calls the mover uses; `out` makes every call fail with quota. */
function project(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, { data: structuredClone(data), v: 1 }]));
  let version = 1;
  const state = { out: false, reads: 0 };
  const quota = () => Object.assign(new Error('Quota exceeded.'), { code: 'RESOURCE_EXHAUSTED' });
  const db = {
    doc(path) {
      return {
        async get() {
          state.reads += 1;
          if (state.out) throw quota();
          const hit = docs.get(path);
          return { exists: Boolean(hit), updateTime: hit ? String(hit.v) : null, data: () => (hit ? structuredClone(hit.data) : undefined) };
        },
        async set(data, pre) {
          if (state.out) throw quota();
          const hit = docs.get(path);
          if (pre && 'exists' in pre && Boolean(hit) !== pre.exists) throw Object.assign(new Error('precondition'), { code: 9 });
          if (pre?.updateTime && String(hit?.v) !== pre.updateTime) throw Object.assign(new Error('precondition'), { code: 9 });
          docs.set(path, { data: structuredClone(data), v: ++version });
        },
      };
    },
  };
  return { db, docs, state, data: (path) => docs.get(path)?.data };
}

const quiet = { warn() {} };
const entry = (id, at, result = 'win') => ({ id, at, result, course: 'Biochemistry' });

function setup({ three = {}, live = {}, four = {} } = {}) {
  const g3 = project(three);
  const gLive = project(live);
  const g4 = project(four);
  let clock = 1_800_000_000_000;
  const memory = moveMemory();
  const mover = () => battleMover({
    db: g4.db,
    previous: [{ name: 'grate-apex-3', db: g3.db }, { name: 'grate-apex-live', db: gLive.db }],
    memory,
    now: () => clock,
    log: quiet,
  });
  return { g3, gLive, g4, mover, tick: (ms) => { clock += ms; } };
}

test('a record not moved yet is copied from grate-apex-3, the fullest one winning', async () => {
  const t = setup({
    three: { 'battleStats/ama': { played: 5, wins: 4, losses: 1, draws: 0, points: 12, recent: [] } },
    live: { 'battleStats/ama': { played: 2, wins: 1, losses: 1, draws: 0, points: 3, recent: [] } },
  });
  const { snap, pending } = await t.mover().get('battleStats/ama', 'stats');
  assert.equal(pending, false);
  assert.equal(snap.data().played, 5);
  assert.equal(t.g4.data('battleStats/ama').points, 12);
  assert.equal(t.g3.data('battleStats/ama').played, 5, 'nothing is deleted from the old project');
});

test('when the old project has run out, the battle goes on instead of stopping', async () => {
  const t = setup({ three: { 'battleStats/ama': { played: 5, wins: 4, losses: 1, draws: 0, points: 12, recent: [entry('r1', 10)] } } });
  t.g3.state.out = true;
  const { snap, pending } = await t.mover().get('battleStats/ama', 'stats');
  assert.equal(pending, true);
  assert.equal(snap.exists, false);
});

test('a provisional record made while the old project was out is merged with the old one later', async () => {
  const t = setup({ three: { 'battleStats/ama': { played: 5, wins: 4, losses: 1, draws: 0, points: 12, tier: 'silver', recent: [entry('r1', 10), entry('r2', 20)] } } });
  t.g3.state.out = true;
  await t.mover().get('battleStats/ama', 'stats');
  // The battle went ahead and the referee saved a fresh record, marked provisional.
  await t.g4.db.doc('battleStats/ama').set({ played: 1, wins: 1, losses: 0, draws: 0, points: 3, recent: [entry('r9', 99)], [MOVE_PENDING]: 1 }, { exists: false });

  // Still out: the provisional record is used as it is, and the old project is left to rest.
  const readsBefore = t.g3.state.reads;
  assert.equal((await t.mover().get('battleStats/ama', 'stats')).pending, true);
  assert.equal(t.g3.state.reads, readsBefore, 'no failing reads while the old project rests');

  // After the reset the two are merged and the marker goes.
  t.g3.state.out = false;
  t.tick(OLD_PROJECT_REST_MS + 1);
  const { snap, pending } = await t.mover().get('battleStats/ama', 'stats');
  assert.equal(pending, false);
  const merged = snap.data();
  assert.equal(merged.played, 6);
  assert.equal(merged.wins, 5);
  assert.equal(merged.points, 15);
  assert.deepEqual(merged.recent.map((item) => item.id), ['r9', 'r2', 'r1']);
  assert.equal(MOVE_PENDING in merged, false);
});

test('battle settings keep every block from both places', async () => {
  const t = setup({ three: { 'battleProfiles/ama': { username: 'ama', blocked: ['kofiKofi'], updatedAt: 5 } } });
  t.g3.state.out = true;
  await t.mover().get('battleProfiles/ama', 'profile');
  await t.g4.db.doc('battleProfiles/ama').set({ blocked: ['yawYawYaw'], updatedAt: 9, [MOVE_PENDING]: 1 });
  t.g3.state.out = false;
  t.tick(OLD_PROJECT_REST_MS + 1);
  const { snap } = await t.mover().get('battleProfiles/ama', 'profile');
  assert.deepEqual(snap.data(), { username: 'ama', blocked: ['kofiKofi', 'yawYawYaw'], updatedAt: 9 });
});

test('a record already in grate-apex-4 never touches the old projects', async () => {
  const t = setup({ four: { 'battleStats/ama': { played: 3 } } });
  t.g3.state.out = true;
  const { snap, pending } = await t.mover().get('battleStats/ama', 'stats');
  assert.equal(pending, false);
  assert.equal(snap.data().played, 3);
  assert.equal(t.g3.state.reads, 0);
});

test('a learner with no old record is looked up once per server instance', async () => {
  const t = setup();
  assert.equal((await t.mover().get('battleStats/new', 'stats')).snap.exists, false);
  await t.mover().get('battleStats/new', 'stats');
  assert.equal(t.g3.state.reads, 1);
});

test('the merge rules on their own', () => {
  assert.equal(mergeMovedStats(null, { played: 1, [MOVE_PENDING]: 1 }).played, 1);
  assert.equal(MOVE_PENDING in mergeMovedStats(null, { played: 1, [MOVE_PENDING]: 1 }), false);
  const recent = Array.from({ length: 15 }, (_, i) => entry(`o${i}`, i));
  assert.equal(mergeMovedStats({ played: 15, points: 0, recent }, { played: 2, points: 6, recent: [entry('n1', 100), entry('o3', 3)] }).recent.length, 15);
  assert.deepEqual(mergeMovedProfiles({ blocked: ['a'] }, null), { blocked: ['a'] });
  assert.equal(combineOld('stats', [null, null]), null);
  assert.deepEqual(combineOld('profile', [{ username: 'x', blocked: ['a'] }, { username: 'y', blocked: ['b'] }]).username, 'x');
});
