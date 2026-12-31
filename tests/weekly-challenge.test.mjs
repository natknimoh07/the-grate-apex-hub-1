// The weekly challenge that adapts (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { weeklyChallenge, weeklyLeft, weeklyLessonGoal, weeklyTitle } from '../src/data/learning/weekly-rules.ts';

const at = (day, hour = 12) => new Date(`${day}T${String(hour).padStart(2, '0')}:00:00`).getTime();
const NOW = at('2027-02-10'); // a Wednesday; its week starts on Monday 2027-02-08
const lessons = (monday, n) => Array.from({ length: n }, (_, i) => at(monday, 1) + i * 60_000);
const four = (n) => ['2027-01-11', '2027-01-18', '2027-01-25', '2027-02-01'].flatMap((monday) => lessons(monday, n));

describe('Weekly challenge', () => {
  it('asks for one more lesson than a usual week, between three and eight', () => {
    assert.deepEqual([0, 2, 4, 6, 12].map((n) => weeklyLessonGoal(four(n), '2027-02-08')), [3, 3, 5, 7, 8]);
    assert.equal(weeklyLessonGoal(lessons('2027-02-01', 6), '2027-02-08'), 7, 'a new learner is judged on the weeks since they started');
  });

  it('does not move during the week', () => {
    const before = weeklyLessonGoal(four(4), '2027-02-08');
    assert.equal(weeklyLessonGoal([...four(4), ...lessons('2027-02-08', 9)], '2027-02-08'), before);
  });

  it('never makes the week of the change harder than it was', () => {
    assert.equal(weeklyLessonGoal(['2026-12-07', '2026-12-14', '2026-12-21'].flatMap((monday) => lessons(monday, 9)), '2026-12-28'), 5);
  });

  it('never asks for more lessons than are left, then for questions', () => {
    const input = { now: NOW, lessonTimes: [...four(6), at('2027-02-09')], answerTimes: [] };
    assert.deepEqual(weeklyChallenge({ ...input, lessonsLeft: 50 }), { week: '2027-02-08', kind: 'lessons', target: 7, done: 1, complete: false });
    assert.equal(weeklyChallenge({ ...input, lessonsLeft: null }).target, 7);
    const last = weeklyChallenge({ ...input, lessonsLeft: 3 });
    assert.deepEqual([last.kind, last.target], ['lessons', 4], 'the one done this week counts');
    assert.equal(weeklyChallenge({ ...input, lessonTimes: [...four(6), ...lessons('2027-02-08', 4)], lessonsLeft: 0 }).complete, true);
    const answers = weeklyChallenge({ ...input, answerTimes: [...four(100), ...lessons('2027-02-08', 23)], lessonsLeft: 0 });
    assert.deepEqual(answers, { week: '2027-02-08', kind: 'answers', target: 110, done: 23, complete: false });
    assert.equal(weeklyTitle(answers), 'Answer 110 questions by Sunday');
    assert.equal(weeklyLeft(answers), '87 more questions');
  });
});
