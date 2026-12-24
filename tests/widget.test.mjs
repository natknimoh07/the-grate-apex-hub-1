import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { newestRecord } from '../api/_learning-home.mjs';
import { hashOf, widgetData, widgetFacts } from '../api/_widget.mjs';

const quests = { day: '2026-12-23', set: ['daily', 'review', 'weakest', 'lesson', 'quiz'], done: ['daily', 'quiz', 'sprint'], weakestLeft: 7 };

test('widget facts count only today\'s five quests', () => {
  const facts = widgetFacts({ streak: 12, lastActivityDate: '2026-12-23', synced: { quests } }, '2026-12-23');
  assert.deepEqual(facts, { streak: 12, questsDone: 2, questsTotal: 5, dailyDone: true, weakestLeft: 7, day: '2026-12-23' });
});

test('yesterday\'s quests are not today\'s', () => {
  const facts = widgetFacts({ streak: 3, lastActivityDate: '2026-12-22', synced: { quests } }, '2026-12-24');
  assert.equal(facts.questsDone, 0);
  assert.equal(facts.questsTotal, 5);
  assert.equal(facts.dailyDone, false);
  assert.equal(facts.weakestLeft, null);
});

test('a missed day ends the streak unless freezes cover it', () => {
  assert.equal(widgetFacts({ streak: 9, lastActivityDate: '2026-12-22' }, '2026-12-23').streak, 9);
  assert.equal(widgetFacts({ streak: 9, lastActivityDate: '2026-12-20' }, '2026-12-23').streak, 0);
  assert.equal(widgetFacts({ streak: 9, lastActivityDate: '2026-12-20', streakFreezes: 2 }, '2026-12-23').streak, 9);
});

test('a bad secret or day is refused before anything is read', async () => {
  assert.equal((await widgetData('nope', '2026-12-23'))[0], 400);
  assert.equal((await widgetData(`abc.${'0'.repeat(64)}`, 'today'))[0], 400);
  assert.equal(hashOf('a').length, 64);
});

test('the widget route and its data stay private', () => {
  const learners = readFileSync(new URL('../api/learners.mjs', import.meta.url), 'utf8');
  assert.match(learners, /widgetData\(/);
  assert.match(learners, /createWidgetToken\(uid\)/);
  assert.doesNotMatch(readFileSync(new URL('../firestore.grate-apex.rules', import.meta.url), 'utf8'), /widgetTokens/);
});

test('the widget\'s streak comes from grate-apex-live once the learner has moved', () => {
  const live = { streak: 12, lastActivityDate: '2026-12-23' };
  const oldCopy = { streak: 4, lastActivityDate: '2026-12-13' };
  assert.equal(newestRecord([live, oldCopy]), live);
  assert.equal(newestRecord([oldCopy, live]), live, 'an early copy in grate-apex-live does not win over main');
  assert.equal(newestRecord([live, { ...live, streak: 11 }]), live, 'a tie goes to grate-apex-live');
  assert.equal(newestRecord([null, oldCopy]), oldCopy);
  assert.equal(newestRecord([null, null]), null);
});
