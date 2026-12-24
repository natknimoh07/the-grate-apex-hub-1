// Worked problems with changing numbers: every template makes clean, solvable problems.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { PROBLEM_TEMPLATES } = await import('@/data/worked-problems');
const { makeRng, markStep, readNumber, sameNumber } = await import('@/data/worked-problems/types');
const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');

describe('worked problems', () => {
  it('belong to real lessons and have their own ids', () => {
    const lessons = new Set(HB1_LOCAL_LESSONS.map((lesson) => lesson.id));
    for (const item of PROBLEM_TEMPLATES) assert.ok(lessons.has(item.lesson), item.id);
    assert.equal(new Set(PROBLEM_TEMPLATES.map((item) => item.id)).size, PROBLEM_TEMPLATES.length);
    for (const lesson of lessons) if (/^algebra-/.test(lesson)) assert.ok(PROBLEM_TEMPLATES.some((item) => item.lesson === lesson), `${lesson} has no worked problem`);
  });

  it('make clean numbers, and every slip gives a wrong answer', () => {
    for (const item of PROBLEM_TEMPLATES) {
      const texts = new Set();
      for (let seed = 1; seed <= 300; seed += 1) {
        const problem = item.make(makeRng(seed * 7919));
        const where = `${item.id} (seed ${seed}): ${problem.text}`;
        texts.add(problem.text);
        assert.ok(problem.steps.length >= 2 && problem.steps.length <= 4, where);
        for (const step of problem.steps) {
          const words = `${problem.text} ${step.ask} ${step.how} ${step.slips.map((slip) => slip.why).join(' ')}`;
          assert.ok(!/NaN|undefined|Infinity|\+ −|− −|-\d|\d\.\d{5}/.test(words), `${where}\n${words}`);
          assert.ok(Number.isFinite(step.answer), where);
          assert.ok(step.places !== undefined || Math.abs(step.answer * 1e4 - Math.round(step.answer * 1e4)) < 1e-3, `${where}: ${step.answer} needs "places"`);
          assert.ok(markStep(step, step.answer).right, where);
          for (const slip of step.slips) assert.equal(markStep(step, slip.value).right, false, `${where}: ${slip.why}`);
        }
      }
      assert.ok(texts.size >= 5, `${item.id}: only ${texts.size} different problems`);
    }
  });

  it('reads what learners type', () => {
    for (const [typed, value] of [['3/4', 0.75], ['−12', -12], ['1,200', 1200], ['0,5', 0.5], [' 45% ', 45], ['2.5e3', 2500], ['.5', 0.5]]) assert.ok(sameNumber(readNumber(typed), value), typed);
    for (const typed of ['', 'abc', '3/0', '1-2']) assert.equal(readNumber(typed), null, typed);
  });

  it('knows the sign was wrong', () => {
    assert.match(markStep({ ask: '', answer: 4, how: '', slips: [] }, -4).why, /sign/);
  });
});
