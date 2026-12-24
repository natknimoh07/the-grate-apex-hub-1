// Apex Wrapped's "most used" and "not tried yet" (owner, 2026-12-12): which feature a
// page is, counting each feature at most once every 20 minutes, two devices adding up,
// and older use filled in from the quiz history.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import {
  addUse, backfillCounts, cleanTally, combinedCounts, COUNT_GAP_MS, emptyTally, FEATURE_IDS, FEATURES, featureForQuiz,
  featureForAwardKey, featureForRoute, MAX_DEVICES, mergeTallies, rankFeatures, tallyTotals,
} from '../src/data/feature-use-rules.ts';

test('every feature is in the catalogue once, with a page to try it', () => {
  assert.deepEqual(FEATURES.map((feature) => feature.id), [...FEATURE_IDS]);
  for (const feature of FEATURES) assert.match(feature.href, /^\/(\?open=)?[a-z]/, feature.id);
});

test('pages map to features', () => {
  assert.equal(featureForRoute('/learn/lesson', { lesson: 'x' }), 'lessons');
  assert.equal(featureForRoute('/learn/hb-lesson', { lesson: 'x', tab: 'cards' }), 'flashcards');
  assert.equal(featureForRoute('/learn/hb-lesson', { lesson: 'x' }), 'lessons');
  assert.equal(featureForRoute('/learn/hb-practice', { course: 'hb1', apex: '1' }), 'apexChallenge');
  assert.equal(featureForRoute('/learn/hb-practice', { course: 'hb2', ptopic: 't1' }), 'highYield');
  assert.equal(featureForRoute('/learn/hb-practice', { course: 'hb2', review: 'due' }), 'review');
  assert.equal(featureForRoute('/learn/hb-practice', { course: 'hb2', custom: '1' }), 'customQuiz');
  assert.equal(featureForRoute('/learn/hb-practice', { course: 'hb2', lesson: 'l1' }), 'practice');
  assert.equal(featureForRoute('/learn/quiz', { exam: 'mock' }), 'mock');
  assert.equal(featureForRoute('/learn/quiz', { exam: 'daily' }), 'daily');
  assert.equal(featureForRoute('/learn/quiz', { exam: 'drill' }), 'drills');
  assert.equal(featureForRoute('/learn/quiz', { practice: 'q1,q2' }), 'practice');
  assert.equal(featureForRoute('/learn/quiz', { lesson: 'l1' }), 'lessons');
  assert.equal(featureForRoute('/learn/chat'), 'ai');
  assert.equal(featureForRoute('/live/'), 'liveQuiz');
  assert.equal(featureForRoute('/games/med-term-scramble'), 'games');
  assert.equal(featureForRoute('/social/message', { id: 'c1' }), 'messages');
  assert.equal(featureForRoute('/'), null);
  assert.equal(featureForRoute('/settings'), null);
  assert.equal(featureForRoute('/learn'), null, 'the Study page is not one feature');
});

test('a feature opened again within 20 minutes counts once', () => {
  const t = 1_800_000_000_000;
  let tally = emptyTally();
  tally = addUse(tally, 'phone', 'ai', t).tally;
  const again = addUse(tally, 'phone', 'ai', t + 5 * 60_000);
  assert.equal(again.changed, false);
  tally = addUse(tally, 'phone', 'ai', t + COUNT_GAP_MS).tally;
  tally = addUse(tally, 'phone', 'focus', t + COUNT_GAP_MS).tally;
  assert.deepEqual(tallyTotals(tally), { ai: 2, focus: 1 });
});

test('two devices add up, and each keeps its larger count when merged', () => {
  const t = 1_800_000_000_000;
  const phone = { devices: { phone: { at: t, uses: { ai: { n: 3, last: t } } } } };
  const laptop = { devices: { laptop: { at: t, uses: { ai: { n: 2, last: t }, mock: { n: 1, last: t } } } } };
  const olderPhone = { devices: { phone: { at: t - 1, uses: { ai: { n: 1, last: t - 1 } } } } };
  const merged = mergeTallies(mergeTallies(phone, laptop), olderPhone);
  assert.deepEqual(tallyTotals(merged), { ai: 5, mock: 1 });
  assert.deepEqual(tallyTotals(mergeTallies(undefined, undefined)), {});
});

test('only the most recent devices are kept, and bad data is dropped', () => {
  const devices = {};
  for (let i = 0; i < MAX_DEVICES + 2; i += 1) devices[`d${i}`] = { at: i, uses: { ai: { n: 1, last: i } } };
  assert.equal(Object.keys(cleanTally({ devices }).devices).length, MAX_DEVICES);
  assert.ok(!('d0' in cleanTally({ devices }).devices));
  assert.deepEqual(tallyTotals(cleanTally({ devices: { x: { at: 1, uses: { nope: { n: 4, last: 1 }, ai: { n: -2 } } } } })), {});
  assert.deepEqual(cleanTally(null), emptyTally());
});

test('older quizzes say which feature they were', () => {
  assert.equal(featureForQuiz({ kind: 'apex' }), 'apexChallenge');
  assert.equal(featureForQuiz({ kind: 'practice', customQuiz: { exam: { kind: 'spotter' } } }), 'spotter');
  assert.equal(featureForQuiz({ kind: 'practice', customQuiz: { lessonIds: [] } }), 'customQuiz');
  assert.equal(featureForQuiz({ kind: 'practice', coursePractice: { retake: '/learn/hb-practice?course=hb2&ptopic=t1' } }), 'highYield');
  assert.equal(featureForQuiz({ kind: 'practice', coursePractice: { retake: '/learn/hb-practice?course=hb1&apex=1' } }), 'apexChallenge');
  assert.equal(featureForQuiz({ kind: 'topic' }), 'practice');
});

test('the backfill and the tally are not added twice; most used first, the rest in order', () => {
  const backfill = backfillCounts({
    quizzes: [{ kind: 'apex' }, { kind: 'apex' }, { kind: 'review' }],
    lessonsCompleted: 12,
    battles: 0,
    focusSessions: 3,
    flashcards: 25,
  });
  assert.deepEqual(backfill, { apexChallenge: 2, review: 1, lessons: 12, focus: 3, flashcards: 3 });
  const counts = combinedCounts({ apexChallenge: 5, ai: 4 }, backfill);
  assert.equal(counts.apexChallenge, 5);
  assert.equal(counts.lessons, 12);
  const { used, unused } = rankFeatures(counts);
  assert.deepEqual(used.slice(0, 3).map((item) => [item.id, item.count]), [['lessons', 12], ['apexChallenge', 5], ['ai', 4]]);
  assert.equal(unused[0].id, 'practice');
  assert.equal(used.length + unused.length, FEATURES.length);
});

test('counting adds no Firebase reads and is mounted in the app shell', () => {
  const store = readFileSync(new URL('../src/data/feature-use.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(store, /getDoc|getDocs|onSnapshot/, 'the tally comes from the sign-in read');
  assert.match(store, /syncedValue<FeatureTally>\('featureUse'\)/);
  assert.match(store, /FEATURE_USE_SAVE_EVERY_MS = 10 \* 60_000/);
  assert.match(readFileSync(new URL('../src/app/_layout.tsx', import.meta.url), 'utf8'), /<FeatureUseWatcher \/>/);
});

test('XP rewards the account already has show older use, without counting a quiz twice', () => {
  assert.equal(featureForAwardKey('apex:hb:hb1:apex:r1'), 'apexChallenge');
  assert.equal(featureForAwardKey('practice:hb:hb2:mock2:r1'), 'highYield');
  assert.equal(featureForAwardKey('practice:hb:hb2:paper-mock-3:r1'), 'highYield');
  assert.equal(featureForAwardKey('practice:hb:hb2:topic-t4:r1'), 'highYield');
  assert.equal(featureForAwardKey('practice:hb:hb2:custom:r1'), 'customQuiz');
  assert.equal(featureForAwardKey('practice:hb:hb2:review-due:r1'), 'review');
  assert.equal(featureForAwardKey('practice:hb:hb2:lesson-9:r1'), 'practice');
  assert.equal(featureForAwardKey('quiz:battle-room:x'), 'battles');
  assert.equal(featureForAwardKey('quiz:battle:x'), 'battles');
  assert.equal(featureForAwardKey('review:a1'), 'review');
  assert.equal(featureForAwardKey('practice:label-diagram:s:1'), 'label');
  assert.equal(featureForAwardKey('practice:ai-questions:l:d:1'), 'ai');
  assert.equal(featureForAwardKey('quiz:a1'), 'lessons');
  assert.equal(featureForAwardKey('milestone:topic-completed:t'), null);

  const counts = backfillCounts({
    quizzes: [{ kind: 'apex' }, { kind: 'apex' }],
    awardKeys: ['apex:a', 'apex:b', 'apex:c', 'practice:hb:hb2:mock1:r'],
    lessonsCompleted: 0, battles: 0, focusSessions: 0, flashcards: 0,
  });
  assert.equal(counts.apexChallenge, 3); // the larger of 2 (history) and 3 (rewards), not 5
  assert.equal(counts.highYield, 1);
});

test('starred questions, stories seen, pinned chats and an exam date count as use', () => {
  const counts = backfillCounts({
    quizzes: [], lessonsCompleted: 0, battles: 0, focusSessions: 0, flashcards: 0,
    signs: { starred: 4, storiesSeen: 11, chatIds: ['a_b', 'g1'], stumpShortcuts: 1, examDateSet: true },
  });
  assert.equal(counts.starred, 4);
  assert.equal(counts.stories, 3);
  assert.equal(counts.messages, 1);
  assert.equal(counts.groups, 1);
  assert.equal(counts.stumps, 1);
  assert.equal(counts.planner, 1);
});
