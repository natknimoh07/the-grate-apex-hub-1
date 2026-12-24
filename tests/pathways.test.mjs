// Interactive pathways: the chains hold together, every block can be predicted and told apart.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { PATHWAYS, pathwaysFor } = await import('@/data/pathways');
const { blockedSteps, buildsUp, chainOf, levels, questionsFor, runsOut } = await import('@/data/pathways/types');
const { findLesson } = await import('@/data/curriculum');
const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');

const hb1 = new Set(HB1_LOCAL_LESSONS.map((lesson) => lesson.id));
const unique = (list, where) => assert.equal(new Set(list).size, list.length, `${where}: a repeat in ${list.join(' | ')}`);

describe('pathways', () => {
  it('belong to lessons that exist, with no repeated names', () => {
    unique(PATHWAYS.map((item) => item.id), 'ids');
    for (const pathway of PATHWAYS) {
      for (const id of pathway.lessons) assert.ok(hb1.has(id) || findLesson(id), `${pathway.id}: no lesson ${id}`);
      const chain = chainOf(pathway);
      unique(chain, pathway.id);
      unique(pathway.steps.map((step) => step.enzyme), pathway.id);
      unique(blockedSteps(pathway).map((step) => step.block.name), pathway.id);
      unique(blockedSteps(pathway).map((step) => step.block.signs[0]), pathway.id);
      assert.ok(blockedSteps(pathway).length >= 2, pathway.id);
      for (const branch of pathway.side ?? []) assert.ok(chain.includes(branch.at), `${pathway.id}: ${branch.at} is not on the chain`);
      for (const signal of pathway.signals ?? []) {
        assert.ok(pathway.steps.some((step) => step.enzyme === signal.acts), `${pathway.id}: no enzyme ${signal.acts}`);
        assert.ok(signal.why.length > 40);
      }
    }
  });

  it('nothing both builds up and runs short, and the rest of the chain runs short', () => {
    for (const pathway of PATHWAYS) {
      assert.ok(Object.values(levels(pathway, null)).every((level) => level === 'normal'));
      for (const step of blockedSteps(pathway)) {
        const up = buildsUp(pathway, step.enzyme);
        const down = runsOut(pathway, step.enzyme);
        const where = `${pathway.id} · ${step.enzyme}`;
        assert.ok(!up.some((name) => down.includes(name)), where);
        unique(up, where);
        assert.equal(levels(pathway, step.enzyme)[step.to], 'low', where);
      }
    }
  });

  it('every prediction has wrong options that are really wrong', () => {
    for (const pathway of PATHWAYS) {
      for (const step of blockedSteps(pathway)) {
        const asks = questionsFor(pathway, step.enzyme);
        assert.equal(asks.length, 3);
        for (const ask of asks) {
          assert.ok(ask.wrong.length >= 1, `${step.enzyme}: ${ask.q}`);
          assert.ok(!ask.wrong.includes(ask.right), `${step.enzyme}: ${ask.q}`);
        }
      }
    }
  });

  it('a case does not name its own enzyme or disease', () => {
    const words = (text) => text.toLowerCase().match(/[a-zα-ω]{8,}|\b[ivx]{1,4}\b/g) ?? [];
    for (const pathway of PATHWAYS) {
      for (const step of blockedSteps(pathway)) {
        const clue = [...step.block.signs, step.block.test ?? ''].join(' ').toLowerCase();
        for (const word of words(step.enzyme).filter((item) => /ase$|^synth/.test(item))) assert.ok(!clue.includes(word), `${step.enzyme}: the clue says "${word}"`);
        assert.ok(!clue.includes(step.block.name.toLowerCase().split(' (')[0]), `${step.enzyme}: the clue names the disease`);
      }
    }
  });

  it('finds a lesson’s pathways', () => {
    assert.deepEqual(pathwaysFor('biochemistry-05').map((item) => item.id), ['galactose', 'fructose']);
    assert.equal(pathwaysFor(null).length, 0);
  });
});
