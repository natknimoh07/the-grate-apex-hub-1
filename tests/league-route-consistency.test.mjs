// Learners must see the league they are really in, whichever Firebase project the app is reading
// (owner, 2026-12-06: some saw a league they had already left). Fake projects in memory.
import assert from 'node:assert/strict';
import test from 'node:test';

import { appLeagueEntry, saveAppLeagueRow } from '../api/_app-data.mjs';
import { newerLeagueEntry, putLeagueEntry } from '../api/_league-store.mjs';
import { mirrorLeagueResults } from '../api/leagues.mjs';

function fakeProject(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, structuredClone(data)]));
  const setPath = (target, path, value) => {
    const parts = path.split('.');
    const key = parts.pop();
    parts.reduce((current, part) => (current[part] ??= {}), target)[key] = value;
  };
  return {
    docs,
    db: {
      doc: (path) => ({
        get: async () => ({ exists: docs.has(path), data: () => (docs.has(path) ? structuredClone(docs.get(path)) : undefined) }),
        set: async (data) => { docs.set(path, structuredClone(data)); },
        update: async (changes) => {
          if (!docs.has(path)) throw new Error('not found');
          for (const [key, value] of Object.entries(changes)) setPath(docs.get(path), key, structuredClone(value));
        },
      }),
    },
  };
}

const entry = (week, tier, extra = {}) => ({ week, tier, startXp: 100, ...extra });

test('a stale device never puts an old week back on the learner', async () => {
  const live = fakeProject({ 'leagueEntries/u1': { username: 'ama_k', league: entry('2026-11-30', 4, { prev: { week: '2026-11-23', tier: 3, outcome: 'promoted' } }) } });
  const result = await saveAppLeagueRow({
    liveAdmin: live, backupAdmin: null, uid: 'u1',
    body: { week: '2026-11-23', tier: 3, username: 'ama_k', weeklyXp: 80, league: entry('2026-11-23', 3, { weeklyXp: 80 }) },
  });
  assert.equal(result.saved, true);
  assert.equal(live.docs.get('leagueEntries/u1').league.week, '2026-11-30');
  assert.equal(live.docs.get('leagueEntries/u1').league.tier, 4);
  assert.equal(live.docs.has('leagueTables/2026-11-23_3'), false, 'no row is added to an old week');
});

test('a device in the same week changes the XP, never the tier', async () => {
  const live = fakeProject({ 'leagueEntries/u1': { username: 'ama_k', league: entry('2026-11-30', 4, { prev: { week: '2026-11-23', tier: 3, outcome: 'promoted' } }) } });
  await saveAppLeagueRow({
    liveAdmin: live, backupAdmin: null, uid: 'u1',
    body: { week: '2026-11-30', tier: 3, username: 'ama_k', weeklyXp: 55, league: entry('2026-11-30', 3, { weeklyXp: 55, xpWeek: '2026-11-30' }) },
  });
  const saved = live.docs.get('leagueEntries/u1').league;
  assert.equal(saved.tier, 4, 'the tier the server gave stays');
  assert.equal(saved.weeklyXp, 55);
  assert.equal(saved.prev.outcome, 'promoted');
  assert.equal(live.docs.get('leagueTables/2026-11-30_4').rows.u1.weeklyXp, 55, 'the row goes in the real tier');
  assert.equal(live.docs.has('leagueTables/2026-11-30_3'), false);
});

test('a newer week from the device is accepted (back after time away)', async () => {
  const live = fakeProject({ 'leagueEntries/u1': { username: 'ama_k', league: entry('2026-11-16', 2) } });
  await saveAppLeagueRow({
    liveAdmin: live, backupAdmin: null, uid: 'u1',
    body: { week: '2026-11-30', tier: 2, username: 'ama_k', weeklyXp: 10, league: entry('2026-11-30', 2, { weeklyXp: 10 }) },
  });
  assert.equal(live.docs.get('leagueEntries/u1').league.week, '2026-11-30');
});

test('the mirror of a settled week replaces the old league in every project', async () => {
  const live = fakeProject({ 'leagueEntries/u1': { username: 'ama_k', league: entry('2026-11-23', 3) } });
  const third = fakeProject();
  const main = fakeProject({ 'users/u1': { username: 'ama_k', league: entry('2026-11-23', 3) } });
  const settled = entry('2026-11-30', 4, { prev: { week: '2026-11-23', tier: 3, outcome: 'promoted', position: 1, size: 5 } });
  const report = await mirrorLeagueResults(
    [live, third, { main }],
    [{ uid: 'u1', username: 'ama_k', league: settled }],
    new Map([[4, [{ uid: 'u1', username: 'ama_k', weeklyXp: 0 }]]]),
    '2026-11-30',
  );
  assert.equal(report.failed, 0);
  for (const project of [live, third]) {
    assert.equal(project.docs.get('leagueEntries/u1').league.tier, 4);
    assert.equal(project.docs.get('leagueTables/2026-11-30_4').rows.u1.weeklyXp, 0);
  }
  assert.equal(main.docs.get('users/u1').league.tier, 4);
  assert.equal(main.docs.get('users/u1').league.prev.outcome, 'promoted');
});

test('the server finds the newest league across projects and says when it could not read one', async () => {
  const live = fakeProject({ 'leagueEntries/u1': { league: entry('2026-11-23', 3) } });
  const third = fakeProject({ 'leagueEntries/u1': { league: entry('2026-11-30', 4) } });
  const main = fakeProject({ 'users/u1': { league: entry('2026-11-16', 2) } });
  const found = await appLeagueEntry({ mainAdmin: main, liveAdmin: live, backupAdmin: third, uid: 'u1' });
  assert.equal(found.league.week, '2026-11-30');
  assert.equal(found.complete, true);

  const broken = { db: { doc: () => ({ get: async () => { throw new Error('429 quota exceeded'); } }) } };
  const unknown = await appLeagueEntry({ mainAdmin: broken, liveAdmin: fakeProject(), backupAdmin: fakeProject(), uid: 'nobody' });
  assert.equal(unknown.league, null);
  assert.equal(unknown.complete, false, 'an unread project is never taken to mean "no league"');
});

test('putLeagueEntry and newerLeagueEntry follow the week', async () => {
  assert.equal(newerLeagueEntry(entry('2026-11-23', 1), entry('2026-11-30', 2)).tier, 2);
  assert.equal(newerLeagueEntry(entry('2026-11-30', 1), entry('2026-11-30', 2)).tier, 1, 'the same week keeps the first');
  const project = fakeProject({ 'leagueEntries/u1': { league: entry('2026-11-30', 4) } });
  const old = await putLeagueEntry(project, 'u1', 'ama_k', entry('2026-11-23', 3));
  assert.equal(old.written, false);
  const forced = await putLeagueEntry(project, 'u1', 'ama_k', entry('2026-11-23', 3), { force: true });
  assert.equal(forced.written, true);
});

test('settling the main project also gives the backups the new league', async () => {
  const { encode, DB } = await import('../api/_league-store.mjs');
  const { settleLeagueWeek } = await import('../api/leagues.mjs');
  const week = '2026-11-23';
  const people = [100, 80, 60, 40, 20].map((weeklyXp, index) => ({ id: `learner${index + 1}`, league: { week, tier: 3, startXp: 1000, weeklyXp, xpWeek: week } }));
  const call = async (path, body) => {
    if (path === ':runQuery') {
      const field = body.structuredQuery.where.fieldFilter.field.fieldPath;
      return field === 'league.week'
        ? people.map((person) => ({ document: { name: `${DB}/users/${person.id}`, updateTime: 't1', fields: { league: encode(person.league), username: { stringValue: person.id } } } }))
        : [{ readTime: 'x' }];
    }
    if (path === ':batchGet') return body.documents.map((name) => ({ found: { name, fields: { xp: { integerValue: '1000' } } } }));
    if (path === ':batchWrite') return { status: body.writes.map(() => ({})) };
    throw new Error(`unexpected ${path}`);
  };
  const live = fakeProject({ 'leagueEntries/learner1': { username: 'learner1', league: entry(week, 3) } });
  const report = await settleLeagueWeek(call, week, '2026-11-30', false, [live]);
  assert.equal(report.promoted, 1);
  assert.equal(live.docs.get('leagueEntries/learner1').league.week, '2026-11-30');
  assert.equal(live.docs.get('leagueEntries/learner1').league.tier, 4);
  assert.equal(live.docs.get('leagueEntries/learner1').league.prev.outcome, 'promoted');
  assert.equal(live.docs.get('leagueTables/2026-11-30_4').rows.learner1.weeklyXp, 0);
  assert.equal(report.mirrored.failed, 0);
});

test('the sync copies the main leagues into the backups without overwriting newer ones', async () => {
  const { encode, DB } = await import('../api/_league-store.mjs');
  const { syncLeaguesToBackups } = await import('../api/leagues.mjs');
  const now = Date.parse('2026-12-06T12:00:00Z');
  const people = [
    { id: 'old1', league: entry('2026-11-30', 5) },
    { id: 'new1', league: entry('2026-11-30', 2) },
  ];
  const call = async (path, body) => {
    const week = body.structuredQuery.where.fieldFilter.value.stringValue;
    return people.filter((person) => person.league.week === week).map((person) => ({ document: { name: `${DB}/users/${person.id}`, updateTime: 't', fields: { league: encode(person.league), username: { stringValue: person.id } } } }));
  };
  const backup = fakeProject({
    'leagueEntries/old1': { league: entry('2026-11-23', 4) },
    'leagueEntries/new1': { league: entry('2026-12-07', 3) },
  });
  const dry = await syncLeaguesToBackups(call, [backup], true, now);
  assert.equal(backup.docs.get('leagueEntries/old1').league.week, '2026-11-23', 'a dry run changes nothing');
  assert.equal(dry.learners, 2);
  const report = await syncLeaguesToBackups(call, [backup], false, now);
  assert.equal(backup.docs.get('leagueEntries/old1').league.tier, 5);
  assert.equal(backup.docs.get('leagueEntries/new1').league.week, '2026-12-07');
  assert.equal(report.written, 1);
  assert.equal(report.kept, 1);
});

test('a copy that carries last week\'s settled result beats one that only joined the week', async () => {
  const joinedAtOldTier = entry('2026-11-30', 3); // Sapphire, no result: a device rejoined the week
  const settled = entry('2026-11-30', 4, { prev: { week: '2026-11-23', tier: 3, outcome: 'promoted', position: 1, size: 9, rechecked: true } }); // Ruby
  assert.equal(newerLeagueEntry(joinedAtOldTier, settled).tier, 4);
  assert.equal(newerLeagueEntry(settled, joinedAtOldTier).tier, 4);

  // The backup holds the rejoined copy; the main profile holds the settled one: the server answers Ruby.
  const live = fakeProject({ 'leagueEntries/u1': { league: joinedAtOldTier } });
  const main = fakeProject({ 'users/u1': { league: settled } });
  const found = await appLeagueEntry({ mainAdmin: main, liveAdmin: live, backupAdmin: null, uid: 'u1' });
  assert.equal(found.league.tier, 4);

  // Saving the settled copy replaces the Sapphire one, and its table row goes to Ruby.
  await saveAppLeagueRow({ liveAdmin: live, backupAdmin: null, uid: 'u1', body: { week: '2026-11-30', tier: 4, username: 'ama_k', weeklyXp: 30, league: settled } });
  assert.equal(live.docs.get('leagueEntries/u1').league.tier, 4);
  assert.equal(live.docs.get('leagueTables/2026-11-30_4').rows.u1.weeklyXp, 30);

  // And the Sapphire copy can no longer take Ruby back.
  await saveAppLeagueRow({ liveAdmin: live, backupAdmin: null, uid: 'u1', body: { week: '2026-11-30', tier: 3, username: 'ama_k', weeklyXp: 31, league: joinedAtOldTier } });
  assert.equal(live.docs.get('leagueEntries/u1').league.tier, 4);
  assert.equal(live.docs.has('leagueTables/2026-11-30_3'), false);
});

test('learners a backup never held are settled from the main project, and the backups get the result', async () => {
  const { encode, DB } = await import('../api/_league-store.mjs');
  const { settleLeagueWeek } = await import('../api/leagues.mjs');
  const week = '2026-11-23';
  // originate finished first in Sapphire (tier 3) but was never settled; a backup holds a Sapphire copy that rejoined week 11-30.
  const people = [100, 80, 60, 40, 20].map((weeklyXp, index) => ({ id: index === 0 ? 'originate1' : `other${index}`, league: { week, tier: 3, startXp: 1000, weeklyXp, xpWeek: week } }));
  const writes = [];
  const call = async (path, body) => {
    if (path === ':runQuery') {
      const field = body.structuredQuery.where.fieldFilter.field.fieldPath;
      return field === 'league.week'
        ? people.map((person) => ({ document: { name: `${DB}/users/${person.id}`, updateTime: 't1', fields: { league: encode(person.league), username: { stringValue: person.id } } } }))
        : [{ readTime: 'x' }];
    }
    if (path === ':batchGet') return body.documents.map((name) => ({ found: { name, fields: { xp: { integerValue: '1000' } } } }));
    if (path === ':batchWrite') { writes.push(...body.writes); return { status: body.writes.map(() => ({})) }; }
    throw new Error(`unexpected ${path}`);
  };
  const backup = fakeProject({ 'leagueEntries/originate1': { username: 'originate', league: entry('2026-11-30', 3) } });
  // other1 was already settled by the backup: it keeps that result.
  const report = await settleLeagueWeek(call, week, '2026-11-30', false, [backup], { skipIds: new Set(['other1']) });
  assert.equal(report.promoted, 1, 'originate is the one promoted');
  const saved = backup.docs.get('leagueEntries/originate1').league;
  assert.equal(saved.tier, 4, 'Ruby');
  assert.equal(saved.prev.outcome, 'promoted');
  assert.equal(backup.docs.has('leagueEntries/other1'), false, 'the already-settled learner is left alone');
  assert.equal(writes.some((write) => write.update.name.endsWith('/users/other1')), false);
});
