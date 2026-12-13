// Each Firebase project keeps its own work, and nothing is copied between them as routine
// (owner, 2026-12-12: "keeping grateapex2 for grateapex live exclusively"). The copies used up the
// backups' daily free writes, which kept pushing them over their limit.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { saveAppLeagueRow } from '../api/_app-data.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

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
