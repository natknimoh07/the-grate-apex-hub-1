// "Why?" questions and control hints of the simulations (data/simulations/reasons.ts,
// control-hints.ts): none is missing, none is left over, and the right reason does not
// give itself away by its length.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { SIMULATIONS } = await import('@/data/simulations');
const { PREDICTION_REASONS, CHALLENGE_REASONS } = await import('@/data/simulations/reasons');
const { CONTROL_HINTS } = await import('@/data/simulations/control-hints');
const { builtTopics } = await import('@/data/topics');

const steps = builtTopics.flatMap((built) => built.topic.lessons.flatMap((lesson) => (lesson.interactive ?? []).filter((step) => step.type === 'simulate')));

describe('simulation reasons', () => {
  it('every prediction asks why, and every reason has its prediction', () => {
    const used = new Set();
    for (const step of steps) for (const { question } of step.predictions) {
      const key = question.id.split(':')[1];
      assert.ok(PREDICTION_REASONS[step.sim]?.[key], `${step.sim}: no reason for ${question.id}`);
      used.add(`${step.sim}/${key}`);
    }
    for (const [sim, items] of Object.entries(PREDICTION_REASONS)) for (const key of Object.keys(items)) assert.ok(used.has(`${sim}/${key}`), `${sim}/${key}: no such prediction`);
  });

  it('every challenge asks why, and every reason has its challenge', () => {
    for (const [sim, definition] of Object.entries(SIMULATIONS)) {
      assert.deepEqual(Object.keys(CHALLENGE_REASONS[sim] ?? {}).sort(), definition.challenges.map((item) => item.id).sort(), sim);
    }
  });

  it('three different options, and the right one is not given away by its length', () => {
    const all = [PREDICTION_REASONS, CHALLENGE_REASONS].flatMap((set) => Object.entries(set).flatMap(([sim, items]) => Object.entries(items).map(([key, reason]) => ({ at: `${sim}/${key}`, reason }))));
    let longest = 0;
    let shortest = 0;
    for (const { at, reason } of all) {
      assert.equal(new Set(reason).size, 3, `${at}: repeated option`);
      const [right, ...wrong] = reason.map((text) => text.length);
      assert.ok(right <= 1.3 * Math.max(...wrong), `${at}: the right reason is much longer`);
      if (right > Math.max(...wrong)) longest += 1;
      if (right < Math.min(...wrong)) shortest += 1;
      assert.ok(right >= Math.min(...wrong) - 7, `${at}: the right reason is clearly the shortest`);
    }
    assert.ok(shortest / all.length <= 0.5, `the right reason is the shortest in ${shortest} of ${all.length}`);
    assert.ok(longest / all.length <= 0.33, `the right reason is the longest in ${longest} of ${all.length}`);
  });

  it('every control has a hint, and every hint its control', () => {
    for (const [sim, definition] of Object.entries(SIMULATIONS)) {
      for (const control of definition.controls) assert.ok(control.hint || CONTROL_HINTS[sim]?.[control.key], `${sim}: no hint for ${control.key}`);
      for (const key of Object.keys(CONTROL_HINTS[sim] ?? {})) assert.ok(definition.controls.some((control) => control.key === key), `${sim}: hint for unknown control ${key}`);
    }
  });
});
