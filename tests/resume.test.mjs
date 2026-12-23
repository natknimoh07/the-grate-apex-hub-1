// A half-finished lesson keeps its place when its steps change (data/learning/resume.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { fitSession, fits, stepKey } = await import('@/data/learning/resume');

const learn = (title) => ({ type: 'learn', title, body: [title] });
const ask = (id) => ({ type: 'ask', question: { id } });
const session = (queue, position, extra = {}) => ({
  lessonId: 'x', contentVersion: 1, startedAt: 1, updatedAt: 1, phase: 'interactive', queue: queue.map((step) => ({ step, retry: false })),
  position, firstTryCorrect: 1, checkpoints: 2, missed: [], recalled: {}, ...extra,
});

describe('resuming a half-finished lesson', () => {
  const before = [learn('a'), ask('q1'), learn('b'), ask('q2')];
  const steps = [ask('q3'), learn('card1'), ask('q1'), learn('card2'), ask('q2')];

  it('keeps answered questions when a lesson moves to parts', () => {
    const moved = fitSession(session([0, 1, 2, 3], 2), steps, before);
    assert.deepEqual(moved.done, [1, 2]); // q1 and the card that now teaches it
    assert.equal(moved.position, 0);
    assert.equal(moved.checkpoints, 2);
    assert.ok(fits(moved, steps));
  });

  it('keeps the place when a question is added to the lesson', () => {
    const old = session([0, 1, 2], 2, { keys: [learn('card1'), ask('q1'), ask('q2')].map(stepKey), done: [0, 1] });
    const moved = fitSession(old, [learn('card1'), ask('q1'), ask('new'), ask('q2')]);
    assert.deepEqual(moved.done, [0, 1]);
    assert.equal(moved.position, 2);
  });

  it('leaves a session that already fits alone', () => {
    const fitting = session([0, 1], 1, { keys: steps.slice(0, 2).map(stepKey) });
    assert.equal(fitSession(fitting, steps.slice(0, 2)), fitting);
  });
});
