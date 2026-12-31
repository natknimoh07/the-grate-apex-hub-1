// The quests made for each learner (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { bestRun, fixedSince, oldMistakes, pastSince, questGoals, rowGoal } from '../src/data/learning/answer-quest-rules.ts';

const DAY = 86_400_000;
const TODAY = Date.parse('2027-01-10T00:00:00Z');
let clock = 0;
const answer = (questionId, correct, at = TODAY + (clock += 1000), mode = 'practice') => ({ questionId, correct, attemptedAt: at, mode });

describe('Personal quests', () => {
  it('counts the longest run of right answers today, across quizzes', () => {
    const today = [true, true, false, true, true, true].map((right, i) => answer(`q${i}`, right));
    assert.equal(bestRun([answer('old', true, TODAY - DAY), ...today.reverse()], TODAY), 3, 'whatever order the history is in');
    assert.equal(bestRun([answer('a', true), answer('b', false, undefined, 'recall'), answer('c', true)], TODAY), 2, 'rating yourself does not break a run');
    assert.equal(bestRun([], TODAY), 0);
  });

  it('asks for a longer run from a learner who is usually right', () => {
    const past = (right) => Array.from({ length: 50 }, (_, i) => answer(`p${i}`, i < right, TODAY - DAY + i));
    assert.deepEqual([10, 30, 45].map((right) => rowGoal(past(right), TODAY)), [5, 8, 10]);
    assert.equal(rowGoal([], TODAY), 5);
  });

  it('old mistakes are questions last answered wrong before today, and are fixed by a right answer today', () => {
    const answers = [
      answer('a', false, TODAY - 3 * DAY), answer('b', false, TODAY - 2 * DAY), answer('b', true, TODAY - DAY),
      answer('c', false, TODAY - DAY), answer('new', false), answer('new', true), answer('a:tf', true),
    ];
    assert.deepEqual(oldMistakes(answers, TODAY), ['c', 'a']);
    assert.deepEqual([...fixedSince(answers, TODAY)], ['a'], 'asked as true or false it still counts; today\'s own mistakes do not');
  });

  it('counts each past question once', () => {
    const answers = [answer('past1', true), answer('past1', false), answer('past2', false), answer('other', true)];
    assert.equal(pastSince(answers, TODAY, (id) => id.startsWith('past')), 2);
  });

  it('picks the course with the most old mistakes, and only when there are five', () => {
    const wrong = (course, n) => Array.from({ length: n }, (_, i) => answer(`${course}-${i}`, false, TODAY - DAY));
    const courseOf = (id) => (id.startsWith('gone') ? null : { course: id.split('-')[0], name: id.split('-')[0].toUpperCase() });
    const input = { from: TODAY, day: '2027-01-10', courseOf, pastCourses: [{ course: 'bio', name: 'BIO' }, { course: 'ana', name: 'ANA' }] };
    assert.deepEqual(questGoals({ ...input, answers: [...wrong('bio', 7), ...wrong('ana', 5), ...wrong('gone', 20)] }).fix, { course: 'bio', name: 'BIO', n: 5 });
    assert.equal(questGoals({ ...input, answers: wrong('bio', 4) }).fix, undefined);
    const courses = ['2027-01-10', '2027-01-11'].map((day) => questGoals({ ...input, day, answers: [] }).past.course);
    assert.notEqual(courses[0], courses[1], 'the courses take turns');
    assert.equal(questGoals({ ...input, pastCourses: [], answers: [] }).past, undefined);
  });
});
