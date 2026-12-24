import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addMilestoneKey, cheerNoteId, CHEERS, cheerText, isMajor, lessonCountMilestone, levelMilestone, MILESTONE_KEYS_KEPT, parseRecent, slugKey, streakMilestone } from '../src/data/activity-rules.ts';
import { cleanWaiting, noteOutcome } from '../src/data/cheer-queue-rules.ts';
import { handleAlertsAction, noteMatchesReality } from '../api/_alerts-home.mjs';
import { cheerPush } from '../api/_push-logic.mjs';

test('only the milestones the owner listed can be congratulated', () => {
  for (const k of ['topic', 'streak', 'league', 'level', 'lessons']) assert.equal(isMajor({ k, m: 'a-1' }), true, k);
  assert.equal(isMajor({ k: 'lesson', m: 'a-1' }), false);
  assert.equal(isMajor({ k: 'apex', m: 'a-1' }), false);
  assert.equal(isMajor({ k: 'topic' }), false); // recorded before this feature: no key
  assert.equal(isMajor({ k: 'topic', m: 'has_underscore' }), false);
});

test('streaks of 7, 30 and 100 days, lesson counts and every 5th level are noticed once, when crossed', () => {
  assert.equal(streakMilestone(6, 7), 7);
  assert.equal(streakMilestone(7, 8), null);
  assert.equal(streakMilestone(29, 30), 30);
  assert.equal(streakMilestone(99, 100), 100);
  assert.equal(lessonCountMilestone(9, 10), 10);
  assert.equal(lessonCountMilestone(10, 11), null);
  assert.equal(lessonCountMilestone(24, 25), 25);
  assert.equal(levelMilestone(4, 5), 5);
  assert.equal(levelMilestone(5, 6), null);
  assert.equal(levelMilestone(9, 11), 10);
  assert.equal(levelMilestone(1, 2), null);
});

test('milestone keys fit inside a note id, and the profile keeps the newest ones once each', () => {
  assert.equal(slugKey('topic', 'Cardio_Vascular System!'), 'topic-cardio-vascular-system');
  assert.equal(cheerNoteId('abc', 'streak-7-2026-12-23').split('_').length, 3);
  let keys = [];
  for (let i = 0; i < MILESTONE_KEYS_KEPT + 3; i += 1) keys = addMilestoneKey(keys, `level-${i}`);
  keys = addMilestoneKey(keys, 'level-5');
  assert.equal(keys.length, MILESTONE_KEYS_KEPT);
  assert.equal(keys.at(-1), 'level-5');
  assert.equal(new Set(keys).size, keys.length);
});

test('a congratulation always fits the 100 characters the rules allow, and has an emoji', () => {
  const long = { k: 'topic', t: 'Cardiovascular Physiology and the Control of Blood Pressure in Health and Disease, Part Two' };
  for (const { id, emoji } of CHEERS) {
    for (const item of [long, { k: 'streak', t: '100-day streak' }, { k: 'league', t: 'Sapphire League' }]) {
      const text = cheerText(id, item);
      assert.ok(text.length <= 100, text);
      assert.ok(text.startsWith(emoji), text);
    }
  }
});

test('the milestone key survives the profile read', () => {
  const now = Date.now();
  assert.equal(parseRecent([{ k: 'streak', t: '7-day streak', at: now, m: 'streak-7-x' }], now)[0].m, 'streak-7-x');
  assert.equal(parseRecent([{ k: 'streak', t: '7-day streak', at: now, m: 'NOT VALID' }], now)[0].m, undefined);
});

test('the server only leaves a congratulation between friends for a milestone that is really there', async () => {
  const docs = { 'follows/me_ama': {}, 'follows/ama_me': {}, 'follows/me_kofi': {}, 'users/ama': { milestoneKeys: ['level-5'] }, 'users/kofi': { milestoneKeys: ['level-5'] } };
  const mainDb = { doc: (path) => ({ get: async () => ({ exists: path in docs, data: () => docs[path] }) }) };
  const ok = (to, id) => noteMatchesReality({ mainDb, feedDb: mainDb, me: 'me', to, type: 'cheer', id });
  assert.equal(await ok('ama', 'cheer_me_level-5'), true);
  assert.equal(await ok('ama', 'cheer_me_level-10'), false); // no such milestone
  assert.equal(await ok('ama', 'cheer_someoneelse_level-5'), false);
  assert.equal(await ok('kofi', 'cheer_me_level-5'), false); // not friends (kofi does not follow back)
});

test('a phone alert is sent only for the sender’s own new congratulation', () => {
  const now = Date.now();
  const note = { type: 'cheer', from: 'me', fromName: 'kofi', text: '🎉 Congratulations on reaching Level 5!' };
  const make = (extra = {}) => cheerPush({ note, id: 'cheer_me_level-5', sender: 'me', created: now - 1000, now, ...extra });
  assert.equal(make().title, '@kofi congratulated you 🎉');
  assert.equal(make().body, note.text);
  assert.equal(make({ created: now - 10 * 60_000 }), null);
  assert.equal(make({ sender: 'someone' }), null);
  assert.equal(make({ note: { ...note, type: 'message' } }), null);
  assert.equal(make({ note: null }), null);
});

test('with the free daily reads used up a congratulation waits; a refused one does not', async () => {
  const quota = Object.assign(new Error('Quota exceeded.'), { code: 'RESOURCE_EXHAUSTED' });
  const out = { doc: () => ({ get: async () => { throw quota; } }) };
  const answer = await handleAlertsAction({ action: 'note-send', mainAdmin: { db: out }, homeAdmin: { db: out }, feedAdmin: { db: out }, uid: 'me', body: { to: 'ama', type: 'cheer', id: 'cheer_me_level-5', text: 'x' } });
  assert.equal(noteOutcome(answer.status, answer.body), 'later');
  assert.equal(noteOutcome(undefined), 'later'); // no connection
  assert.equal(noteOutcome(429), 'later');
  assert.equal(noteOutcome(403), 'refused');
  assert.equal(noteOutcome(200, { sent: true }), 'sent');
  assert.equal(noteOutcome(200, { sent: false, already: true }), 'already');
  assert.equal(noteOutcome(200, { sent: false }), 'refused');
});

test('waiting congratulations are kept once each, for 14 days', () => {
  const now = Date.now();
  const item = { to: 'ama', m: 'level-5', k: 'level', t: 'Level 5', cheer: 'party', at: now };
  assert.deepEqual(cleanWaiting([item, item, { ...item, m: 'level-10', at: now - 15 * 86_400_000 }, { ...item, cheer: 'nope' }, null], now), [item]);
  assert.deepEqual(cleanWaiting('broken', now), []);
});
