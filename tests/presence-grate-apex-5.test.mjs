// Online status lives in grate-apex-5 (owner, 2026-12-17), to take the writes and reads off the
// main project. The app writes it there, falls back to the main project when grate-apex-5 cannot
// be used, and readers use whichever copy is newer.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { mergePresence, PRESENCE_COLLECTION } from '../src/lib/presence.ts';
import { presenceServiceAccount, PRESENCE_ACCOUNT_VARIABLES } from '../api/_presence-project.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('a newer presence document replaces the profile\'s presence fields', () => {
  const profile = { username: 'a', isOnline: true, lastSeen: 1000, appActiveAt: 1000 };
  const merged = mergePresence(profile, { isOnline: false, lastSeen: 5000, appActiveAt: 5000 });
  assert.deepEqual(merged, { username: 'a', isOnline: false, lastSeen: 5000, appActiveAt: 5000 });
});

test('an older presence document never hides a newer profile copy (a friend on an older app)', () => {
  const profile = { isOnline: true, lastSeen: 9000, appActiveAt: 9000 };
  assert.equal(mergePresence(profile, { isOnline: false, lastSeen: 2000, appActiveAt: 2000 }), profile);
});

test('without a presence document the profile is used as it is', () => {
  const profile = { isOnline: true, lastSeen: 1 };
  assert.equal(mergePresence(profile, null), profile);
  assert.equal(mergePresence(profile, undefined), profile);
});

test('a learner who hides their status shows no last seen, but the app-active time still arrives', () => {
  const merged = mergePresence({ username: 'a' }, { isOnline: false, lastSeen: null, appActiveAt: 4000 });
  assert.equal(merged.isOnline, false);
  assert.equal(merged.lastSeen, null);
  assert.equal(merged.appActiveAt, 4000);
});

test('leaving the app (isOnline false, same time stamps) still beats the profile\'s old copy', () => {
  const merged = mergePresence({ isOnline: true, lastSeen: 3000, appActiveAt: 3000 }, { isOnline: false, lastSeen: 3000, appActiveAt: 3000 });
  assert.equal(merged.isOnline, false);
});

test('the app writes presence through the grate-apex-5 store, and reads from it', () => {
  const sync = read('src/components/online-presence-sync.tsx');
  assert.match(sync, /writePresence\(/);
  assert.doesNotMatch(sync, /doc\(db, 'users'/, 'presence must not be written straight to the main project');
  const store = read('src/data/presence-store.ts');
  assert.match(store, /grateApex5Db/);
  assert.match(store, /grate-apex-5-client-token/);
  assert.match(store, /doc\(db, 'users', uid\)/, 'falls back to the main project when grate-apex-5 cannot be used');
  assert.equal(PRESENCE_COLLECTION, 'presence');
  assert.match(read('src/data/community.ts'), /watchPresence\(/);
  assert.match(read('src/data/social.ts'), /readPresenceMany\(/);
});

test('the server hands out a grate-apex-5 sign-in only after the main sign-in is verified', () => {
  const battle = read('api/battle.mjs');
  const check = battle.indexOf('verifyIdToken');
  const action = battle.indexOf("body.action === 'grate-apex-5-client-token'");
  assert.ok(check > 0 && action > check, 'the token action comes after verifyIdToken');
  assert.match(battle, /presenceServiceAccount\(\)/);
});

test('the service account is found under the owner\'s setting name and the older spellings', () => {
  assert.equal(PRESENCE_ACCOUNT_VARIABLES[0], 'GRATEAPEX_5_FIREBASE_SERVICE_ACCOUNT');
  const saved = Object.fromEntries(PRESENCE_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of PRESENCE_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal(presenceServiceAccount(), null);
    process.env.GRATEAPEX_5_FIREBASE_SERVICE_ACCOUNT = JSON.stringify({ client_email: 'x@y.iam.gserviceaccount.com', private_key: 'k' });
    assert.equal(presenceServiceAccount().client_email, 'x@y.iam.gserviceaccount.com');
  } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test('the rules let a learner write only their own presence document, and nobody list the collection', () => {
  const rules = read('firestore.grate-apex-5.rules');
  assert.match(rules, /match \/presence\/\{uid\}/);
  assert.match(rules, /allow list: if false/);
  assert.match(rules, /request\.auth\.uid == uid/);
  assert.match(rules, /hasOnly\(\['isOnline', 'lastSeen', 'appActiveAt'\]\)/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s+allow read, write: if false;/);
});
