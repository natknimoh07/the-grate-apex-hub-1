// "The graph" in the Learn tab of a simulation (data/simulations/graph-guides.ts). Run with: npm test
// - every drawing with axes explains them, and says why each quantity is on its axis
// - the part being explained exists in the drawing, so it can light up
// - settings used to show a part are real controls, and the point read aloud has real numbers
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const { SIMULATIONS } = await import('@/data/simulations');
const { GRAPH_GUIDES } = await import('@/data/simulations/graph-guides');

const DIR = fileURLToPath(new URL('../src/components/learning/simulations/graphics/', import.meta.url));
const source = (id) => readFileSync(`${DIR}${id}.tsx`, 'utf8');
const guides = Object.entries(GRAPH_GUIDES);

describe('graphs in the simulations', () => {
  it('are all explained', () => {
    const drawn = readdirSync(DIR).filter((file) => file.endsWith('.tsx') && file !== 'shared.tsx' && /<Axes\b/.test(readFileSync(DIR + file, 'utf8'))).map((file) => file.replace('.tsx', ''));
    assert.ok(drawn.length >= 14);
    for (const id of [...drawn, 'ecg']) assert.ok(GRAPH_GUIDES[id], `${id}: has a graph but no entry in graph-guides.ts`);
    for (const [id] of guides) assert.ok(SIMULATIONS[id], `${id}: not a simulation`);
  });

  it('say what each axis is and why it is there', () => {
    for (const [id, guide] of guides) {
      for (const axis of [guide.y, guide.x, ...(guide.y2 ? [guide.y2] : [])]) {
        assert.ok(axis.name && axis.what.length >= 25, `${id}: what is on the axis`);
        assert.ok(axis.why.length >= 60, `${id}: why ${axis.name} is on that axis`);
      }
      assert.match(guide.y.why + (guide.y2?.why ?? ''), /up the side/, `${id}: y axis`);
      assert.match(guide.x.why, /along the bottom|Along the bottom|moving paper|only see a rhythm|only be read against time|becomes a wave/i, `${id}: x axis`);
      assert.equal(/yId="y2"|id="y2"/.test(source(id)), Boolean(guide.y2), `${id}: a second y axis is drawn and explained, or neither`);
      assert.ok(guide.shows.length >= 60 && guide.mistake.length >= 60, `${id}: what it shows, and the usual mistake`);
    }
  });

  it('light up parts that the drawing has', () => {
    for (const [id, guide] of guides) {
      const code = source(id);
      const ids = new Set([...code.matchAll(/<(?:Part|Spotlight)[^>]*? id="([^"]+)"/g)].flatMap((m) => m[1].split(' ')));
      for (const m of code.matchAll(/id: '([a-z0-9]+)'|\['([a-z]+)', [a-z]|: '([a-z]+)'[,} ]/g)) ids.add(m[1] ?? m[2] ?? m[3]);
      assert.ok(guide.parts.length >= 3, `${id}: at least three parts`);
      for (const part of guide.parts) {
        assert.ok(ids.has(part.id), `${id}: nothing in the drawing is called "${part.id}"`);
        assert.ok(part.text.length >= 40 && part.text.length <= 330, `${id}/${part.id}: length ${part.text.length}`);
      }
    }
  });

  it('read a point with real numbers, at settings that exist', () => {
    for (const [id, guide] of guides) {
      const definition = SIMULATIONS[id];
      const keys = new Set(definition.controls.map((control) => control.key));
      for (const extra of [{}, ...guide.parts.map((part) => part.try ?? {}), ...definition.scenarios.map((s) => s.values)]) {
        for (const key of Object.keys(extra)) assert.ok(keys.has(key), `${id}: no control "${key}"`);
        const values = { ...definition.initial, ...extra };
        const text = guide.now(definition.model(values).readouts, values);
        assert.ok(text.length >= 40 && !/NaN|undefined|Infinity/.test(text), `${id}: "${text}"`);
      }
    }
  });

  it('check with options that do not give the answer away', () => {
    let longest = 0;
    for (const [id, { check }] of guides) {
      const [right, ...wrong] = check.options.map((option) => option.length);
      assert.equal(new Set(check.options).size, 3, `${id}: options repeat`);
      assert.ok(right <= 1.35 * Math.max(...wrong), `${id}: the right option stands out by its length`);
      if (right > Math.max(...wrong)) longest += 1;
      assert.ok(check.because.length >= 60, `${id}: say why`);
    }
    assert.ok(longest <= guides.length * 0.5, `the right option is the longest in ${longest} of ${guides.length}`);
  });
});
