// The saved wrong options of the gross atlas questions must be exactly what the rules pick
// (src/data/figures/gross-atlas-questions.ts). Rebuild with
//   node --import ./tests/register.mjs scripts/gross-atlas/build-options.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';

const { grossAtlasImages } = await import('@/data/figures/gross-atlas-manifest');
const { ATLAS_OPTION_LABELS, ATLAS_OPTIONS } = await import('@/data/figures/gross-atlas-options');
const { computeWrongOptions, grossAtlasQuestionsFor } = await import('@/data/figures/gross-atlas-questions');

test('every atlas picture has saved options that match the rules', () => {
  const stale = [];
  for (const item of grossAtlasImages) {
    const saved = ATLAS_OPTIONS[item.id]?.split(',').map((index) => ATLAS_OPTION_LABELS[Number(index)]);
    if (JSON.stringify(saved) !== JSON.stringify(computeWrongOptions(item, item.objective))) stale.push(item.id);
  }
  assert.deepEqual(stale.slice(0, 5), [], `${stale.length} pictures have missing or old options: rebuild with scripts/gross-atlas/build-options.mjs`);
  assert.equal(Object.keys(ATLAS_OPTIONS).length, grossAtlasImages.length, 'saved options for pictures that are no longer in the manifest');
});

test('the questions use the saved options, correct answer first', () => {
  for (const system of ['cardiovascular', 'respiratory', 'gastrointestinal']) {
    const questions = grossAtlasQuestionsFor(system);
    assert.ok(questions.length > 0);
    for (const question of questions) {
      const item = grossAtlasImages.find((image) => `gross-atlas-${image.id}` === question.id);
      assert.deepEqual(question.options, [item.objective, ...computeWrongOptions(item, item.objective)]);
      assert.equal(question.answer, 0);
    }
  }
});
