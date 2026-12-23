// The card shown when the app opens (data/feature-card-rules.ts) and the next step for each class.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { subjectsUpToClass } from '../src/data/class-curriculum.ts';
import { cardFeatures, LAPSED_AFTER_MS, nextCard } from '../src/data/feature-card-rules.ts';
import { FEATURES, rankFeatures, TALLY_TRUSTED_AFTER_MS } from '../src/data/feature-use-rules.ts';
import { classNextStep } from '../src/data/learning/class-next-step.ts';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const NOW = Date.UTC(2026, 11, 23);
const ALL = { review: true, daily: true, weakest: true, pairs: true };
const NONE = { review: false, daily: false, weakest: false, pairs: false };
const cards = (over = {}) => cardFeatures({ unused: FEATURES, tally: { devices: {} }, now: NOW, classId: 'HB2', can: NONE, lastLessonId: null, ...over });
const ids = (list) => list.map((item) => item.id);

test('a new learner is offered lessons first, and nothing that needs earlier study', () => {
  const list = ids(cards());
  assert.equal(list[0], 'lessons');
  for (const id of ['review', 'daily', 'weakest', 'pairs', 'sprint', 'flashcards', 'stumps']) assert.ok(!list.includes(id), id);
});

test('an existing learner is offered only what they have not used', () => {
  const { unused } = rankFeatures({ lessons: 40, practice: 12, daily: 5, mock: 1 });
  const list = ids(cards({ unused, can: ALL, lastLessonId: 'lesson 1' }));
  for (const id of ['lessons', 'practice', 'daily', 'mock']) assert.ok(!list.includes(id), id);
  for (const id of ['highYield', 'review', 'flashcards', 'focus']) assert.ok(list.includes(id), id);
});

test('features the app cannot vouch for wait until it has counted for 30 days', () => {
  assert.ok(!ids(cards()).includes('messages'));
  assert.ok(ids(cards({ tally: { devices: {}, since: NOW - TALLY_TRUSTED_AFTER_MS } })).includes('messages'));
});

test('a feature not used for a month comes after the ones never used', () => {
  const uses = { lessons: { n: 9, last: NOW - 1000 }, spotter: { n: 2, last: NOW - LAPSED_AFTER_MS - 1 } };
  const { unused } = rankFeatures({ lessons: 9, spotter: 2 });
  const list = cards({ unused, tally: { since: NOW - 1000, devices: { a: { at: NOW, uses } } } });
  assert.equal(list.at(-1).id, 'spotter');
  assert.equal(list.at(-1).reason, 'lapsed');
  assert.ok(!ids(list).includes('lessons'));
});

test('HB1 learners are never sent to HB2 tools', () => {
  const list = ids(cards({ classId: 'HB1', can: ALL, tally: { devices: {}, since: 1 } }));
  for (const id of ['mock', 'label', 'apexChallenge', 'drills', 'simulations']) assert.ok(!list.includes(id), id);
  assert.ok(list.includes('highYield'));
});

test('each opening shows a different feature, and starts again after the last', () => {
  const list = cards();
  const log = { shown: {} };
  const seen = [];
  for (let opening = 1; opening <= list.length; opening += 1) {
    const card = nextCard(list, log);
    seen.push(card.id);
    log.shown[card.id] = opening;
  }
  assert.equal(new Set(seen).size, list.length);
  assert.equal(nextCard(list, log).id, seen[0]);
  assert.equal(nextCard([], log), null);
});

test('every card opens a page that exists, and not the unfinished flashcards page', () => {
  for (const { href } of cards({ can: ALL, lastLessonId: 'x', tally: { devices: {}, since: 1 } })) {
    const path = href.split('?')[0].replace(/^\//, '') || 'index';
    assert.ok(fs.existsSync(new URL(`../src/app/${path}.tsx`, import.meta.url)) || fs.existsSync(new URL(`../src/app/${path}/index.tsx`, import.meta.url)), href);
    assert.notEqual(path, 'learn/flashcards');
  }
});

test('notifications are offered only after a first lesson', () => {
  assert.match(read('src/components/notification-prompt.tsx'), /lessonsCompleted < 1/);
  assert.match(read('src/components/notification-prompt.tsx'), /kind === 'notifications'/);
});

const courses = [{ id: 'chem', name: 'Chemistry' }, { id: 'cell', name: 'Cell Structure' }];
const lessons = ['chem', 'cell'].flatMap((course) => [1, 2, 3].map((order) => ({ id: `${course}-${order}`, course, order, title: `${course} ${order}`, sections: [1, 2, 3, 4] })));
const step = (over = {}) => classNextStep({ courses, lessons, completed: new Set(), completedAt: {}, sectionsRead: {}, ...over });

test('HB1: the first lesson, then the next in the course studied last, then a lesson left half-way', () => {
  assert.equal(step().lessonId, 'chem-1');
  assert.equal(step({ completed: new Set(['chem-1', 'cell-1']), completedAt: { 'chem-1': 5, 'cell-1': 9 } }).lessonId, 'cell-2');
  assert.equal(step({ completed: new Set(['cell-1']), completedAt: { 'cell-1': 9 }, sectionsRead: { 'chem-2': 2 } }).lessonId, 'chem-2');
  assert.equal(step({ completed: new Set(lessons.map((lesson) => lesson.id)) }), null);
});

test('the next step never comes from a class ahead', () => {
  assert.deepEqual(subjectsUpToClass({ classId: 'HB1', semester: 1 }), []);
  assert.deepEqual(subjectsUpToClass({ classId: 'HB2', semester: 1 }).sort(), ['anatomy', 'biochemistry', 'physiology']);
  assert.equal(subjectsUpToClass({ classId: 'HB2', semester: 2 }).length, 3);
  assert.match(read('src/app/learn/index.tsx'), /subjects: subjectsUpToClass\(ownClass\)/);
});
