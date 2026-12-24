// Pathway Lab: maps hold together on every width, each level can be finished, repairs come back on time.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { FULL_MAPS } = await import('@/data/pathway-lab');
const { strangersFor } = await import('@/data/pathway-lab/board');
const { faults, runTasks, totals } = await import('@/data/pathway-lab/levels');
const { STAGES, VALVES } = await import('@/data/pathway-lab/day');
const { makeRng } = await import('@/data/worked-problems/types');

describe('Pathway Lab', () => {
  it('has unique maps whose cells have unique names', () => {
    assert.equal(new Set(FULL_MAPS.map((map) => map.id)).size, FULL_MAPS.length);
    for (const map of FULL_MAPS) {
      assert.ok(map.cells.length >= 5, map.id);
      assert.equal(new Set(map.cells.map((cell) => cell.label)).size, map.cells.length, map.id);
    }
  });

  it('wrong cards are true strangers to the map', () => {
    for (const map of FULL_MAPS) for (const card of strangersFor(map, FULL_MAPS)) assert.ok(card.from && !map.cells.some((cell) => cell.label === card.label));
    const glycolysis = strangersFor(FULL_MAPS[0], FULL_MAPS).map((item) => item.label);
    assert.ok(!glycolysis.some((label) => /^Aldolase/.test(label)), 'Aldolase B is aldolase under another name');
  });

  it('counts the energy as the lessons do', () => {
    const sum = (id) => Object.fromEntries(totals(FULL_MAPS.find((map) => map.id === id).pathway));
    assert.deepEqual(sum('glycolysis'), { ATP: 2, NADH: 2 });
    assert.deepEqual(sum('krebs'), { NADH: 3, GTP: 1, 'FADH₂': 1 });
    assert.deepEqual(sum('gluconeogenesis'), { ATP: -4, GTP: -2, NADH: -2 });
    assert.deepEqual(sum('pentose'), { NADPH: 2 });
    assert.deepEqual(sum('urea'), { ATP: -4 });
    assert.deepEqual(sum('etc'), { 'H⁺ pumped': 10, ATP: 2.5 });
  });

  it('asks only things that are on the map', () => {
    for (const map of FULL_MAPS) {
      const inside = (cell, step) => cell > 0 && cell < map.cells.length && (cell % 2 === 1) === step;
      for (const task of runTasks(map.pathway)) {
        if (task.kind === 'tap') { assert.ok(task.cells.length && task.cells.every((cell) => inside(cell, true)), map.id); assert.ok(!/undefined/.test(task.why), `${map.id}: ${task.why}`); }
        else assert.ok(task.accept.every((cell) => inside(cell, true)), `${map.id} ${task.signal.id}`);
      }
      for (const fault of faults(map.pathway, makeRng(3))) {
        assert.ok(inside(fault.cell, true));
        assert.equal(fault.up[0], fault.cell - 1, `${map.id}: ${fault.name}`);
      }
    }
  });

  it('the liver’s day: every valve asked has a reason, and the answer is not given twice', () => {
    for (const stage of STAGES) {
      assert.deepEqual(Object.keys(stage.open).sort(), Object.keys(stage.why).sort(), stage.id);
      for (const id of Object.keys(stage.open)) assert.ok(VALVES.some((valve) => valve.id === id), id);
      assert.equal(new Set([stage.ask.right, ...stage.ask.wrong]).size, 3);
    }
  });
});
