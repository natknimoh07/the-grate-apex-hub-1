// Each Firebase project keeps its own work, and nothing is copied between them as routine
// (owner, 2026-12-12: "keeping grateapex2 for grateapex live exclusively"). The copies used up the
// backups' daily free writes, which kept pushing them over their limit.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { mergeLearningRoots, moveLearningToLive, saveAppLeagueRow } from '../api/_app-data.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function fakeProject(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, structuredClone(data)]));
  const setPath = (target, path, value) => {
    const parts = path.split('.');
    const key = parts.pop();
    parts.reduce((current, part) => (current[part] ??= {}), target)[key] = value;
  };
  const quotaOn = new Set(seed.__quota ?? []);
  docs.delete('__quota');
  const failIf = (what) => {
    if (quotaOn.has(what)) throw Object.assign(new Error('Quota exceeded.'), { code: 'RESOURCE_EXHAUSTED' });
  };
  return {
    docs,
    quotaOn,
    db: {
      collection: (path) => ({
        list: async (max = 1000) => {
          failIf('read');
          const depth = path.split('/').length + 1;
          const found = [...docs.keys()].filter((key) => key.startsWith(`${path}/`) && key.split('/').length === depth).slice(0, max);
          return { docs: found.map((key) => ({ id: key.split('/').pop(), exists: true, data: () => structuredClone(docs.get(key)) })) };
        },
      }),
      createMissing: async (items) => {
        let created = 0;
        for (const item of items) {
          if (docs.has(item.path)) continue;
          failIf('write');
          docs.set(item.path, structuredClone(item.data));
          created += 1;
        }
        return created;
      },
      doc: (path) => ({
        get: async () => {
          failIf('read');
          return { exists: docs.has(path), data: () => (docs.has(path) ? structuredClone(docs.get(path)) : undefined) };
        },
        set: async (data) => {
          failIf('write');
          docs.set(path, structuredClone(data));
        },
        update: async (changes) => {
          if (!docs.has(path)) throw new Error('not found');
          for (const [key, value] of Object.entries(changes)) setPath(docs.get(path), key, structuredClone(value));
        },
      }),
    },
  };
}

test('Live Quiz runs only in grate-apex-2 and is never copied to another project', () => {
  const server = read('api/_live-quiz.mjs');
  assert.doesNotMatch(server, /mirroredQuizAdmin/);
  assert.doesNotMatch(server, /activateQuizBackup/);
  assert.match(server, /const quizHome = liveQuizBackupAdmin \?\? primaryAdmin;/);
  assert.match(server, /if \(action === 'storage-route'\) return res\.status\(200\)\.json\(\{ dataProject \}\);/);
  const app = read('src/data/live-quiz.ts');
  assert.match(app, /liveQuizStorageProject: LiveQuizStorageProject = liveQuizBackupFirebaseConfigured \? 'backup' : 'primary'/);
});

test('learning records, league tables and battles are not copied into the backups', () => {
  assert.match(read('src/data/learning-sync.ts'), /async function learningBackupDatabases\(\): Promise<Firestore\[\]> \{\n  return \[\];\n\}/);
  assert.match(read('src/data/learning-storage.ts'), /async function downstreamLearningDatabases\(\): Promise<Firestore\[\]> \{\n  return \[\];\n\}/);
  assert.doesNotMatch(read('src/data/leagues.ts'), /void saveAppLeagueFallbackRow/);
  assert.doesNotMatch(read('api/league.mjs'), /mirrorTableRows/);
  assert.match(read('api/battle.mjs'), /const mirrorDb = null;/);
  const leagues = read('api/leagues.mjs');
  assert.match(leagues, /settleLeagueWeek\(call, week, newWeek, dry, \[\]\)/);
  assert.doesNotMatch(leagues, /otherBackup/);
});

test('a league row on the live route goes to grate-apex-live only', async () => {
  const live = fakeProject();
  const third = fakeProject({ 'systemStatus/database': { learningRoute: 'live', battleRoute: 'live', liveExhausted: false } });
  const result = await saveAppLeagueRow({
    liveAdmin: live, backupAdmin: third, uid: 'u1',
    body: { week: '2026-12-07', tier: 2, username: 'ama_k', weeklyXp: 40, league: { week: '2026-12-07', tier: 2, startXp: 100 } },
  });
  assert.equal(result.route, 'live');
  assert.equal(live.docs.has('leagueTables/2026-12-07_2'), true);
  assert.equal(third.docs.has('leagueTables/2026-12-07_2'), false);
  assert.equal(third.docs.has('leagueEntries/u1'), false);
});

test('battles live in grate-apex-4 and move old records over once', () => {
  const server = read('api/battle.mjs');
  assert.match(server, /const battleAdmin = scheduledMockAdmin \?\? previousBattleAdmin;/);
  assert.match(server, /firestoreStore\(battleDb, admin\.db, mirrorDb, previousDb\)/);
  // A missing record is copied from the old project with a create-only write, never over newer data.
  assert.match(server, /set\(withoutMirrorAt\(old\.data\(\)\), \{ exists: false \}\)/);
  assert.match(server, /getMoved\(db, previousDb, `battleStats\/\$\{uid\}`\)/);
  // A failed read of the old project stops the request instead of starting an empty record.
  assert.match(server, /old = await previousDb\.doc\(path\)\.get\(\);\s*\} catch \(error\) \{[\s\S]*?throw new BattleError\(503/);
  // grate-apex-4 waits for the daily reset instead of switching projects.
  assert.match(server, /quotaError && battlesOnGrateApex4[\s\S]*?08:00 GMT/);
  const app = read('src/data/battle-rooms.ts');
  assert.match(app, /if \(grateApex4FirebaseConfigured\) \{\s*start\('grate-apex-4'\);/);
  assert.match(app, /'grate-apex-4-client-token'/);
  const rules = read('firestore.grate-apex-4.rules');
  assert.match(rules, /match \/battleRooms\/\{id\} \{\s*allow read: if signedIn\(\) && request\.auth\.uid in resource\.data\.players;\s*allow write: if false;/);
  assert.match(rules, /match \/scheduledMockAttempts\/\{mockId\}\/learners\/\{uid\} \{\s*allow read, write: if false;/);
});

test('learning lives in grate-apex-live and each learner moves once, never starting empty', async () => {
  const main = fakeProject({
    'progress/u1': { xp: 300, xpSeq: 10, xpEvents: { a: 1 }, streak: 4, lastActivityDate: '2026-12-01', examDate: '2027-01-10' },
    'progress/u1/completions/lesson-a': { lessonId: 'lesson-a', completedAt: 1000, xp: 10 },
    'progress/u1/notes/q1': { questionId: 'q1', text: 'old note' },
    'progress/u1/attempts/att-main': { id: 'att-main', score: 3 },
  });
  const third = fakeProject({
    'xpLedgers/u1': { xp: 420, xpSeq: 14, xpEvents: { b: 2 }, streak: 6, lastActivityDate: '2026-12-12', lessonProgress: { 'lesson-b': 2000, 'lesson-a': 900 } },
    'xpLedgers/u1/notes/q1': { questionId: 'q1', text: 'newer note' },
    'xpLedgers/u1/questionAttempts/qa1': { id: 'qa1', correct: true },
  });
  const live = fakeProject();

  // An old project that can't be read stops the move: nothing is marked done.
  third.quotaOn.add('read');
  await assert.rejects(moveLearningToLive({ mainAdmin: main, liveAdmin: live, backupAdmin: third, uid: 'u1' }), /08:00 GMT/);
  assert.equal(live.docs.get('learningMoves/u1')?.movedAt, undefined);
  third.quotaOn.delete('read');

  assert.deepEqual(await moveLearningToLive({ mainAdmin: main, liveAdmin: live, backupAdmin: third, uid: 'u1' }), { moved: true });
  const root = live.docs.get('xpLedgers/u1');
  assert.equal(root.xp, 420); // the furthest-along ledger
  assert.equal(root.streak, 6); // the most recent study day's streak
  assert.deepEqual(root.lessonProgress, { 'lesson-b': 2000, 'lesson-a': 900 });
  assert.equal(root.examDate, undefined); // the original app's own fields stay in main
  assert.equal(live.docs.get('xpLedgers/u1/notes/q1').text, 'newer note'); // grate-apex-3 first
  assert.equal(live.docs.has('xpLedgers/u1/attempts/att-main'), true);
  assert.equal(live.docs.has('xpLedgers/u1/questionAttempts/qa1'), true);
  // Nothing is deleted from the old projects.
  assert.equal(main.docs.has('progress/u1/notes/q1'), true);
  assert.equal(third.docs.has('xpLedgers/u1'), true);

  // Once moved, it is not copied again.
  live.docs.set('xpLedgers/u1/notes/q1', { questionId: 'q1', text: 'edited after the move' });
  assert.deepEqual(await moveLearningToLive({ mainAdmin: main, liveAdmin: live, backupAdmin: third, uid: 'u1' }), { moved: true });
  assert.equal(live.docs.get('xpLedgers/u1/notes/q1').text, 'edited after the move');
});

test('a learning move cut short carries on from where it stopped', async () => {
  const main = fakeProject({ 'progress/u2/notes/n1': { text: 'a' } });
  const live = fakeProject();
  let clock = 0;
  const first = await moveLearningToLive({ mainAdmin: main, liveAdmin: live, backupAdmin: null, uid: 'u2', now: () => (clock += 4000), budgetMs: 6000 });
  assert.deepEqual(first, { moved: false, more: true });
  assert.ok(live.docs.get('learningMoves/u2').done.length > 0);
  const second = await moveLearningToLive({ mainAdmin: main, liveAdmin: live, backupAdmin: null, uid: 'u2' });
  assert.deepEqual(second, { moved: true });
  assert.equal(live.docs.get('xpLedgers/u2/notes/n1').text, 'a');
});

test('merged learning root keeps every finished lesson at its earliest time', () => {
  const merged = mergeLearningRoots({
    live: null,
    sources: [{ lessonProgress: { x: 50, y: null } }, { xp: 5, xpSeq: 1 }],
    mainCompletions: { x: 20, z: 70 },
  });
  assert.deepEqual(merged.lessonProgress, { x: 20, y: null, z: 70 });
  assert.equal(merged.xp, 5);
});

test('the app keeps learning in grate-apex-live and does not switch away on a quota error', () => {
  const routing = read('src/data/app-data-failover.ts');
  assert.match(routing, /if \(await learnerOnLearningHome\(\)\.catch\(\(\) => false\)\) throw new LearningQuotaError\(\);/);
  for (const file of ['learning-sync.ts', 'learning-storage.ts', 'quiz-drafts.ts', 'question-notes.ts', 'starred-questions.ts', 'progress.ts']) {
    const source = read(`src/data/${file}`);
    assert.doesNotMatch(source, /getLearningDataRoute|watchAppDataRoute|activateAppDataFailover/, file);
  }
  assert.match(read('api/battle.mjs'), /body\.action === 'move-learning-to-live'/);
});
