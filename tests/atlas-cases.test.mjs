import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

// The atlas Quiz tab has "Clinical cases": short patient stories from public/atlas/cases.json, with the structure's note from
// clinical.json shown after answering. The right answer is always listed first (the atlas shuffles the choices).

const ATLAS = new URL('../public/atlas/', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL(file, ATLAS), 'utf8'));
const { cases } = read('cases.json');
const clinical = read('clinical.json');

describe('atlas clinical cases', () => {
  it('has enough cases', () => assert.ok(cases.length >= 40));

  it('gives every case four different choices and a structure with a clinical note', () => {
    const seen = new Set();
    for (const c of cases) {
      assert.ok(c.q.length > 40 && c.q.length < 330 && /\?$/.test(c.q), `question: ${c.q}`);
      assert.equal(c.o.length, 4, c.q);
      assert.equal(new Set(c.o).size, 4, `repeated choice: ${c.q}`);
      for (const o of c.o) assert.doesNotMatch(o, /[<>]/, o);
      assert.ok(clinical[c.s], `${c.s} has no clinical note`);
      assert.ok(!seen.has(c.q), `repeated question: ${c.q}`);
      seen.add(c.q);
    }
  });

  it('does not always put the longest choice first', () => {
    const longestFirst = cases.filter(c => c.o[0].length >= Math.max(...c.o.map(o => o.length))).length;
    assert.ok(longestFirst / cases.length <= 0.5, `${longestFirst} of ${cases.length}`);
  });

  it('is wired into the atlas page', () => {
    const html = readFileSync(new URL('anatomy.html', ATLAS), 'utf8');
    assert.match(html, /id="casesStart"/);
    assert.match(html, /cases\.json/);
    assert.match(html, /system: 'clinical'/);
  });
});
