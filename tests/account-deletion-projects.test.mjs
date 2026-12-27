// Account deletion reaches every Firebase project (tidy-up, 2026-12-16): learning, leagues,
// battles, mocks and Live Quiz each live in their own project, so deleting an account clears the
// learner's own records there too, and leaves everyone else's.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { deleteAccount, deleteFromProject } from '../server/account-deletion.mjs';

// This week's battle board.
const MONDAY = new Date(Date.now() - ((new Date().getUTCDay() + 6) % 7) * 86_400_000).toISOString().slice(0, 10);
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const DELETE = Symbol('delete');
const FieldValue = { delete: () => DELETE };

function fakeProject(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, structuredClone(data)]));
  const doc = (path) => ({
    path,
    get: async () => ({ exists: docs.has(path), data: () => (docs.has(path) ? structuredClone(docs.get(path)) : undefined) }),
    delete: async () => {
      docs.delete(path);
    },
    update: async (changes) => {
      if (!docs.has(path)) throw new Error('not found');
      for (const [key, value] of Object.entries(changes)) {
        const parts = key.split('.');
        const last = parts.pop();
        const target = parts.reduce((current, part) => (current[part] ??= {}), docs.get(path));
        if (value === DELETE) delete target[last];
        else target[last] = value;
      }
    },
  });
  return {
    docs,
    FieldValue,
    db: {
      doc,
      recursiveDelete: async (ref) => {
        for (const key of [...docs.keys()]) if (key === ref.path || key.startsWith(`${ref.path}/`)) docs.delete(key);
      },
      collection: (name) => ({
        where: (field, op, value) => ({
          get: async () => ({
            docs: [...docs.entries()]
              .filter(([key, data]) => key.split('/').length === 2 && key.startsWith(`${name}/`) && data[field] === value)
              .map(([key]) => ({ id: key.split('/')[1], ref: doc(key) })),
          }),
        }),
      }),
    },
  };
}

test('a project loses the learner\'s learning, league, battle, mock and Live Quiz records, and keeps others\'', async () => {
  const project = fakeProject({
    'xpLedgers/me': { xp: 10 },
    'xpLedgers/me/attempts/a1': { score: 3 },
    'xpLedgers/friend': { xp: 5 },
    'learningMoves/me': { movedAt: 1 },
    'leagueEntries/me': { username: 'me', league: { week: '2026-12-14', tier: 3, prev: { week: '2026-12-07', tier: 2 } } },
    'leagueEntries/friend': { username: 'friend', league: { week: '2026-12-14', tier: 3 } },
    'leagueTables/2026-12-14_3': { week: '2026-12-14', tier: 3, rows: { me: { weeklyXp: 5 }, friend: { weeklyXp: 9 } } },
    'leagueTables/2026-12-07_2': { week: '2026-12-07', tier: 2, rows: { me: { weeklyXp: 4 } } },
    'battleStats/me': { wins: 2 },
    'battleProfiles/me': { name: 'me' },
    'battleStats/friend': { wins: 1 },
    [`battleBoards/${MONDAY}`]: { of: MONDAY, rows: { me: { wins: 3 }, friend: { wins: 1 } } },
    'battleRooms/r1': { players: ['me', 'friend'] },
    'scheduledMockAttempts/algebra/learners/me': { index: 1 },
    'scheduledMockAttempts/algebra/learners/friend': { index: 2 },
    'liveQuizParticipants/ABC_me': { uid: 'me', sessionCode: 'ABC' },
    'liveQuizParticipants/ABC_friend': { uid: 'friend', sessionCode: 'ABC' },
    'liveQuizAnswers/ABC_0_me': { uid: 'me', code: 'ABC' },
    'liveQuizSessions/ABC': { hostUid: 'me' },
    'presence/me': { isOnline: true, lastSeen: 1, appActiveAt: 1 },
    'presence/friend': { isOnline: false, lastSeen: 2, appActiveAt: 2 },
  });
  const count = await deleteFromProject(project, 'me', ['algebra']);
  const left = [...project.docs.keys()].sort();
  assert.deepEqual(left, [
    `battleBoards/${MONDAY}`,
    'battleRooms/r1',
    'battleStats/friend',
    'leagueEntries/friend',
    'leagueTables/2026-12-07_2',
    'leagueTables/2026-12-14_3',
    'liveQuizParticipants/ABC_friend',
    'liveQuizSessions/ABC',
    'presence/friend',
    'scheduledMockAttempts/algebra/learners/friend',
    'xpLedgers/friend',
  ]);
  assert.deepEqual(Object.keys(project.docs.get('leagueTables/2026-12-14_3').rows), ['friend']);
  assert.deepEqual(project.docs.get('leagueTables/2026-12-07_2').rows, {});
  assert.ok(count >= 10);
  // Safe to repeat: a second run finds nothing more and doesn't fail.
  await deleteFromProject(project, 'me', ['algebra']);
  assert.deepEqual([...project.docs.keys()].sort(), left);
});

test('account deletion clears the other projects before the main one and the login', async () => {
  const order = [];
  const live = fakeProject({ 'xpLedgers/me': { xp: 1 } });
  const leagues = fakeProject({ 'leagueEntries/me': { league: { week: '2026-12-14', tier: 0 } } });
  const main = fakeProject({ 'users/me': { username: 'me' } });
  const mainDb = {
    ...main.db,
    recursiveDelete: async (ref) => {
      order.push(`main:${ref.path}`);
      await main.db.recursiveDelete(ref);
    },
    collectionGroup: () => ({ where: () => ({ get: async () => ({ docs: [] }) }) }),
    collection: (name) => ({ where: () => ({ get: async () => ({ docs: [] }) }), name }),
  };
  const wrap = (name, project) => ({
    name,
    FieldValue,
    db: { ...project.db, recursiveDelete: async (ref) => { order.push(`${name}:${ref.path}`); await project.db.recursiveDelete(ref); } },
  });
  const removed = await deleteAccount({
    auth: { deleteUser: async () => order.push('login') },
    db: mainDb,
    FieldValue,
    otherProjects: [wrap('grate-apex-live', live), wrap('grate-apex-3', leagues)],
    scheduledMockIds: [],
  }, 'me');
  assert.equal(live.docs.size, 0);
  assert.equal(leagues.docs.size, 0);
  assert.equal(main.docs.size, 0);
  assert.equal(order.at(-1), 'login');
  assert.ok(order.indexOf('grate-apex-live:xpLedgers/me') < order.indexOf('main:users/me'));
  assert.ok(removed['grate-apex-live'] >= 1 && removed['grate-apex-3'] >= 1);
});

test('a failure in another project keeps the login, so the learner can try again', async () => {
  let loginDeleted = false;
  const broken = { name: 'grate-apex-4', FieldValue, db: { doc: () => ({ get: async () => { throw new Error('Quota exceeded.'); } }) } };
  await assert.rejects(deleteAccount({ auth: { deleteUser: async () => { loginDeleted = true; } }, db: fakeProject().db, FieldValue, otherProjects: [broken] }, 'me'));
  assert.equal(loginDeleted, false);
});

test('the deletion route connects all five other projects and every scheduled mock', () => {
  const route = read('api/delete-account.mjs');
  for (const variable of ['LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT', 'GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT', 'GRATE_APEX_4_SERVICE_ACCOUNT', 'LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT']) {
    assert.match(route, new RegExp(`'${variable}'`));
  }
  assert.match(route, /'grate-apex-5', presenceServiceAccount/, 'online status (grate-apex-5) is cleared too');
  assert.match(route, /scheduledMockIds: SCHEDULED_MOCK_IDS/);
  assert.match(read('api/_scheduled-mock.mjs'), /export const SCHEDULED_MOCK_IDS = Object\.keys\(schedules\)/);
});
