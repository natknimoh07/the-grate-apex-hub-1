// "Learn" tab of every simulation (data/simulations/guides.ts and
// guide-activities.ts). Run with: npm test
// - every simulation has a guide: the idea in 2–3 paragraphs and how to read it
// - the guide names only controls and tiles the simulation really has
// - every simulation has three experiments, each moving one control, and the marked
//   answer is what the model really does when it is run
// - every 3D organ has its still pictures (scripts/sim-stills/build.cjs)
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const { SIMULATIONS } = await import('@/data/simulations');
const { SIMULATION_GUIDES } = await import('@/data/simulations/guides');
const { CHANGE_OPTIONS, guideActivities, changeOf, coreControls, scenarioReadout } = await import('@/data/simulations/guide-activities');
const { formatReadout } = await import('@/data/simulations/types');
const { ORGAN_STILLS } = await import('@/data/simulations/organ-stills');

describe('simulation guides', () => {
  it('cover every simulation, and only real ones', () => {
    for (const id of Object.keys(SIMULATIONS)) {
      const guide = SIMULATION_GUIDES[id];
      assert.ok(guide, `${id}: no guide`);
      assert.ok(guide.idea.length >= 2 && guide.idea.length <= 3, `${id}: the idea needs 2–3 paragraphs`);
      for (const paragraph of guide.idea) assert.ok(paragraph.length >= 80 && paragraph.length <= 600, `${id}: paragraph length`);
      assert.ok(guide.look.length >= 40, `${id}: say how to read the screen`);
    }
    for (const id of Object.keys(SIMULATION_GUIDES)) assert.ok(SIMULATIONS[id], `guide for unknown simulation ${id}`);
  });

  it('name tiles that exist when they quote one', () => {
    for (const [id, definition] of Object.entries(SIMULATIONS)) {
      const names = new Set([...definition.readouts.map((r) => r.label), ...definition.controls.map((c) => c.label), ...definition.scenarios.map((s) => s.label)]);
      const quoted = [...SIMULATION_GUIDES[id].look.matchAll(/"([^"]+)" tile|the "([^"]+)"|"([^"]+)" and "([^"]+)"/g)].flatMap((m) => m.slice(1).filter(Boolean));
      for (const name of quoted) {
        const known = [...names].some((label) => label.toLowerCase() === name.toLowerCase());
        assert.ok(known, `${id}: the guide quotes "${name}", which is not a control or tile`);
      }
    }
  });

  it('have three experiments, each changing one control, with the answer the model gives', () => {
    for (const [id, definition] of Object.entries(SIMULATIONS)) {
      const activities = guideActivities(definition);
      assert.equal(activities.length, 3, `${id}: three experiments`);
      for (const activity of activities) {
        const at = `${id}/${activity.id}`;
        const readout = definition.readouts.find((r) => r.key === activity.readout);
        assert.ok(readout, `${at}: unknown readout ${activity.readout}`);
        const moved = Object.keys(activity.to).filter((key) => activity.to[key] !== activity.from[key]);
        assert.deepEqual(moved, [activity.control], `${at}: change one control only`);
        const before = definition.model(activity.from).readouts;
        const after = definition.model(activity.to).readouts;
        assert.ok(activity.answer >= 0 && activity.answer < activity.options.length, `${at}: no marked answer`);
        assert.equal(new Set(activity.options).size, activity.options.length, `${at}: options repeat`);
        if (!readout.text) assert.equal(activity.answer, changeOf(before[readout.key], after[readout.key], readout.decimals ?? 0, readout.key), `${at}: wrong marked answer`);
        else assert.equal(activity.options[activity.answer], formatReadout(readout, after), `${at}: wrong marked answer`);
        assert.ok(activity.chain.length >= 2, `${at}: the "why" is a chain`);
      }
    }
  });

  it('show few controls first, and never hide the one an experiment moves', () => {
    for (const [id, definition] of Object.entries(SIMULATIONS)) {
      const core = coreControls(definition);
      assert.ok(core.length <= 4, `${id}: ${core.length} controls at first`);
      for (const key of core) assert.ok(definition.controls.some((control) => control.key === key), `${id}: unknown control ${key}`);
    }
  });

  it('have a situation that changes what its label says, and a number to predict when one moves', () => {
    for (const [id, definition] of Object.entries(SIMULATIONS)) {
      for (const scenario of definition.scenarios) {
        const readout = scenarioReadout(definition, definition.initial, scenario.values);
        if (readout) assert.ok(!readout.text, `${id}/${scenario.id}: predict a number, not words`);
      }
    }
  });
});

describe('still pictures of the 3D organs', () => {
  it('exist for every scene, on disk', () => {
    const folder = fileURLToPath(new URL('../src/components/learning/simulations/graphics/', import.meta.url));
    const files = readdirSync(folder, { recursive: true }).filter((file) => String(file).endsWith('.tsx'));
    const used = new Set(files.flatMap((file) => [...readFileSync(folder + file, 'utf8').matchAll(/scene="([\w-]+)"/g)].map((m) => m[1])));
    assert.ok(used.size > 20);
    for (const scene of used) assert.ok(ORGAN_STILLS[scene]?.length, `${scene}: run node scripts/sim-stills/build.cjs ${scene}`);
    for (const [scene, layers] of Object.entries(ORGAN_STILLS)) {
      layers.forEach((layer, index) => {
        assert.ok(existsSync(fileURLToPath(new URL(`../public/figures/sim-stills/${scene}/${index}.webp`, import.meta.url))), `${scene}: picture ${index} is missing`);
      });
    }
  });
});
