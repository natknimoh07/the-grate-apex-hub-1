// Reads of the main project (2026-12-28): other learners are remembered on the device, and only
// people whose app was open lately are asked for stories.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { freshPerson, keptFields, mayHaveStory, PEOPLE_KEEP_MS, PEOPLE_MAX, PICTURE_KEEP_MS, CLOSED_KEEP_MS, prunePeople, STORY_QUIET_MS } from '../src/data/people-cache-rules.ts';

const NOW = Date.parse('2026-12-28T12:00:00Z');
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('only the fields the app shows are kept', () => {
  const kept = keptFields('users', { username: 'ama', coins: 90, webPush: [{}], preferences: { privacy_preferences: { discoverable: false }, notification_preferences: {} } });
  assert.deepEqual(kept, { username: 'ama', preferences: { privacy_preferences: { discoverable: false } } });
  assert.deepEqual(keptFields('scores', { xp: 5, streak: 2, hall: 'HB2' }), { xp: 5, streak: 2 });
});

test('a copy is used until it is too old', () => {
  assert.equal(freshPerson({ at: NOW - PEOPLE_KEEP_MS + 1, data: {} }, NOW, PEOPLE_KEEP_MS), true);
  assert.equal(freshPerson({ at: NOW - PEOPLE_KEEP_MS, data: {} }, NOW, PEOPLE_KEEP_MS), false);
  assert.equal(freshPerson(undefined, NOW, PEOPLE_KEEP_MS), false);
});

test('old and surplus copies are dropped, newest kept', () => {
  const kept = Object.fromEntries(Array.from({ length: PEOPLE_MAX + 5 }, (_, i) => [`users:${i}`, { at: NOW - i, data: {} }]));
  kept.old = { at: NOW - CLOSED_KEEP_MS, data: {} };
  const pruned = prunePeople(kept, NOW);
  assert.equal(Object.keys(pruned).length, PEOPLE_MAX);
  assert.ok(pruned['users:0'] && !pruned.old);
});

test('stories are looked for unless the app has been closed longer than a story lasts', () => {
  assert.ok(STORY_QUIET_MS > 24 * 60 * 60_000);
  assert.equal(mayHaveStory(undefined, NOW), true);
  assert.equal(mayHaveStory({}, NOW), true);
  assert.equal(mayHaveStory({ lastSeen: null, appActiveAt: NOW - 60_000 }, NOW), true);
  assert.equal(mayHaveStory({ lastSeen: NOW - STORY_QUIET_MS }, NOW), false);
});

test('the app uses them, and learning events are saved without reading first', () => {
  assert.match(read('src/data/social.ts'), /readPerson\('users', uid, keepMs\(/);
  assert.match(read('src/data/community.ts'), /mayHaveStory\(/);
  const events = /export async function saveCloudLearningEvents[\s\S]*?\n}/.exec(read('src/data/learning-sync.ts'))[0];
  assert.doesNotMatch(events, /getDoc\(/);
});
