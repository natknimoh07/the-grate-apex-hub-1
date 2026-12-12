// League work that used up grate-apex-3's free daily reads (2026-12-12): learner-asked settlements
// re-reading the whole week again and again, and the route marker read on every API call.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { appDataRoute, ROUTE_CACHE_MS } from '../api/_app-data.mjs';
import { claimLearnerSettlement, LEARNER_SETTLE_EVERY_MS } from '../api/leagues.mjs';

function countingProject(seed = {}, project) {
  const docs = new Map(Object.entries(seed));
  const counts = { reads: 0, writes: 0 };
  return {
    counts,
    docs,
    ...(project ? { project } : {}),
    db: {
      doc: (path) => ({
        get: async () => { counts.reads += 1; return { exists: docs.has(path), data: () => (docs.has(path) ? structuredClone(docs.get(path)) : undefined) }; },
        set: async (data) => { counts.writes += 1; docs.set(path, structuredClone(data)); },
      }),
    },
  };
}

test('only one learner-asked settlement of a week runs per hour, across servers', async () => {
  const store = countingProject();
  const serverA = new Map();
  const serverB = new Map();
  const t0 = Date.UTC(2026, 11, 12, 8);
  assert.equal(await claimLearnerSettlement(store, '2026-11-30', t0, serverA), true, 'the first ask runs');
  assert.equal(await claimLearnerSettlement(store, '2026-11-30', t0 + 60_000, serverA), false, 'same server: no read at all');
  const readsBefore = store.counts.reads;
  assert.equal(await claimLearnerSettlement(store, '2026-11-30', t0 + 120_000, serverB), false, 'another server sees the marker');
  assert.equal(store.counts.reads, readsBefore + 1, 'one small read instead of a whole settlement');
  assert.equal(await claimLearnerSettlement(store, '2026-11-30', t0 + LEARNER_SETTLE_EVERY_MS + 1, serverB), true, 'an hour later it may run again');
  assert.equal(await claimLearnerSettlement(store, '2026-12-07', t0 + LEARNER_SETTLE_EVERY_MS + 2, new Map()), true, 'another week is not held back');
});

test('a failed marker read stops the ask (no settlement on a project out of reads)', async () => {
  const store = { db: { doc: () => ({ get: async () => { throw new Error('Quota exceeded.'); }, set: async () => {} }) } };
  await assert.rejects(claimLearnerSettlement(store, '2026-11-30', Date.now(), new Map()), /Quota exceeded/);
});

test('the route marker is read once a minute per real project, not on every call', async () => {
  const backup = countingProject({ 'systemStatus/database': { learningRoute: 'grate-apex-3', battleRoute: 'grate-apex-3', liveExhausted: true } }, `quota-test-${Date.now()}`);
  const first = await appDataRoute({ liveAdmin: null, backupAdmin: backup });
  const second = await appDataRoute({ liveAdmin: null, backupAdmin: backup });
  assert.equal(first.learningRoute, 'grate-apex-3');
  assert.deepEqual(second, first);
  assert.equal(backup.counts.reads, 1);
  assert.ok(ROUTE_CACHE_MS <= 60_000, 'a route change reaches every server within a minute');
});

test('fake projects without a project id are always read (other tests stay independent)', async () => {
  const backup = countingProject({ 'systemStatus/database': { learningRoute: 'live' } });
  await appDataRoute({ liveAdmin: null, backupAdmin: backup });
  await appDataRoute({ liveAdmin: null, backupAdmin: backup });
  assert.equal(backup.counts.reads, 2);
});

test('the app asks for a settlement at most every half hour and never reads a whole tier from a backup route', () => {
  const leagues = readFileSync(new URL('../src/data/leagues.ts', import.meta.url), 'utf8');
  assert.match(leagues, /if \(Date\.now\(\) - settlementAskedAt < SETTLEMENT_ASK_EVERY_MS\) return null;/);
  assert.match(leagues, /if \(shared === 'failed'\) throw new Error\(LEAGUE_BUSY\);/);
  assert.match(leagues, /!== 'main'\) throw new Error\(LEAGUE_BUSY\);/);
  const promotion = readFileSync(new URL('../src/components/league-promotion.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(promotion, /await requestLeagueSettlement\(\);\s*view = await loadLeague/);
});
