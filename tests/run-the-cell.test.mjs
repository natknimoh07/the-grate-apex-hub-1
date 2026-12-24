// Run the Cell: maps hold together on every width, each level can be finished, repairs come back on time.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { FULL_MAPS } = await import('@/data/run-the-cell');
const { deal, hiddenCells, layoutOf, strangersFor } = await import('@/data/run-the-cell/board');
const { faults, levelsOf, runTasks, totals } = await import('@/data/run-the-cell/levels');
const { STAGES, VALVES } = await import('@/data/run-the-cell/day');
const R = await import('@/data/run-the-cell/records');
const { makeRng } = await import('@/data/worked-problems/types');
const more = JSON.parse(readFileSync('src/data/run-the-cell/more-maps.json', 'utf8'));
const ALL = [...FULL_MAPS, ...more];

describe('Run the Cell', () => {
  it('has unique maps whose cells have unique names', () => {
    assert.equal(new Set(ALL.map((map) => map.id)).size, ALL.length);
    for (const map of ALL) {
      assert.ok(map.cells.length >= 5, map.id);
      assert.equal(new Set(map.cells.map((cell) => cell.label)).size, map.cells.length, map.id);
    }
  });

  it('draws every map with neighbours beside each other and nothing on top of anything', () => {
    for (const map of ALL) for (const cols of [2, 4]) {
      const { spots, edges, rows } = layoutOf(map, cols);
      assert.equal(new Set(spots.map((s) => `${s.row},${s.col}`)).size, map.cells.length, `${map.id} ${cols}`);
      assert.ok(spots.every((s) => s.col >= 0 && s.col < cols && s.row >= 0 && s.row < rows), map.id);
      for (const [a, b] of edges) assert.equal(Math.abs(spots[a].row - spots[b].row) + Math.abs(spots[a].col - spots[b].col), 1, `${map.id} ${cols}: ${a} to ${b}`);
      assert.equal(edges.length, map.cells.length - (map.ring === undefined ? 1 : 0));
    }
  });

  it('deals every covered cell once, with strangers that this map does not have', () => {
    for (const map of ALL) for (const part of ['steps', 'substances']) {
      const cards = deal(map, part, FULL_MAPS, makeRng(7));
      assert.deepEqual(cards.flatMap((card) => (card.cell === null ? [] : [card.cell])).sort((a, b) => a - b), hiddenCells(map, part));
      const strangers = cards.filter((card) => card.cell === null);
      assert.equal(strangers.length, map.pathway && part === 'steps' ? 2 : 0, map.id);
      for (const card of strangers) assert.ok(card.from && !map.cells.some((cell) => cell.label === card.label));
    }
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
      if (levelsOf(map).includes('run')) for (const task of runTasks(map.pathway)) {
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

  it('missed steps come back after 1, 3, 7 and 21 days, then rest', () => {
    const day = 86_400_000;
    let now = new Date(2026, 11, 24, 12).getTime();
    let records = R.withMisses(R.EMPTY, ['krebs|Aconitase'], now);
    assert.deepEqual(R.dueRepairs(records, now), []);
    for (const days of R.REPAIR_DAYS) {
      now += days * day;
      assert.deepEqual(R.dueRepairs(records, now), ['krebs|Aconitase']);
      records = R.withRepair(records, 'krebs|Aconitase', true, now);
    }
    assert.deepEqual(R.dueRepairs(records, now + 400 * day), []);
    const wrong = R.withRepair(R.withMisses(R.EMPTY, ['a|b'], 0), 'a|b', false, 5);
    assert.equal(wrong.repairs['a|b'].step, 0);
  });

  it('two devices keep the best stars and the newer repair', () => {
    const a = R.withStars(R.withMisses(R.EMPTY, ['m|s'], 10), 'm:steps', 2);
    const b = R.withRepair(R.withStars(a, 'm:steps', 3), 'm|s', true, 20);
    assert.deepEqual(R.mergeRecords(a, b), R.mergeRecords(b, a));
    assert.equal(R.mergeRecords(a, b).stars['m:steps'], 3);
    assert.equal(R.mergeRecords(a, b).repairs['m|s'].step, 1);
    assert.equal(R.withStars(b, 'm:steps', 1), b);
    assert.deepEqual(R.cleanRecords({ stars: { x: 9, y: 2 }, repairs: { z: null } }), { stars: { y: 2 }, repairs: {} });
  });
});

test('the last card dealt always belongs on the map', () => {
  for (const board of FULL_MAPS) for (let seed = 1; seed < 40; seed += 1) assert.notEqual(deal(board, 'steps', FULL_MAPS, makeRng(seed)).at(-1).cell, null, board.id);
});
