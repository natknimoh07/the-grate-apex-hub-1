import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

import { ALL_PARTS, ALL_TERMS, battleQuestions, chooseQuestion } from '../src/data/med-terms/index.ts';
import { makeRng } from '../src/data/worked-problems/types.ts';

const corpus = [];
const walk = (dir) => { for (const name of readdirSync(dir)) { const path = `${dir}/${name}`; if (statSync(path).isDirectory()) walk(path); else if (path.endsWith('.ts')) corpus.push(readFileSync(path, 'utf8')); } };
for (const dir of ['src/data/topics', 'src/data/teaching', 'src/data/easy-reading', 'src/data/hb1-lessons', 'src/data/past-facts', 'src/data/key-words']) walk(dir);
const words = new Set(corpus.join(' ').toLowerCase().match(/[a-z]+/g));

test('every term is a word the lessons use, once, with a meaning and a clue that do not give it away', () => {
  assert.deepEqual(ALL_TERMS.map((t) => t.word).filter((word) => !words.has(word) && !words.has(`${word}s`)), []);
  assert.equal(new Set(ALL_TERMS.map((t) => t.word)).size, ALL_TERMS.length);
  assert.equal(new Set(ALL_TERMS.map((t) => t.means)).size, ALL_TERMS.length, 'two terms with one meaning');
  for (const term of ALL_TERMS) {
    assert.ok(term.means && term.clue && /[.?!]$/.test(term.clue), term.word);
    assert.ok(!`${term.means} ${term.clue}`.toLowerCase().includes(term.word), `${term.word} gives itself away`);
    assert.ok(term.means.length < 66, `${term.word}: long meaning`);
    assert.ok(!/(?<!a)emia|edema|esophag|diarrhea|pnea\b|tumor\b/.test(`${term.word} ${term.means} ${term.clue}`), `${term.word}: American spelling`);
  }
});

test('every part is used', () => {
  const used = new Set(ALL_TERMS.flatMap((t) => t.parts.map((p) => p.means)));
  assert.deepEqual([...new Set(ALL_PARTS.map((p) => p.means))].filter((means) => !used.has(means)), []);
});

test('wrong answers look like the right one: most share a part with it', () => {
  let near = 0;
  for (const [i, term] of ALL_TERMS.entries()) {
    const q = chooseQuestion(term, 'bedside', makeRng(i + 1));
    const others = q.options.filter((word) => word !== term.word).map((word) => ALL_TERMS.find((t) => t.word === word));
    if (others.some((other) => other.parts.some((part) => term.parts.some((mine) => mine.means === part.means)))) near += 1;
  }
  assert.ok(near / ALL_TERMS.length > 0.9, `${near} of ${ALL_TERMS.length}`);
});

test('names that fit the same patient are never offered together', () => {
  for (let seed = 1; seed < 20; seed += 1) {
    const of = (word) => chooseQuestion(ALL_TERMS.find((t) => t.word === word), 'bedside', makeRng(seed)).options;
    assert.ok(!of('ketoacidosis').includes('acidosis'));
    assert.ok(!of('osteosarcoma').includes('sarcoma'));
    assert.ok(!chooseQuestion(ALL_TERMS.find((t) => t.word === 'lymphocyte'), 'read', makeRng(seed)).options.includes('white blood cell'));
  }
});

test('the battle questions have one right answer each', () => {
  const list = battleQuestions(makeRng);
  assert.equal(list.length, ALL_TERMS.length * 2);
  for (const q of list) assert.ok(q.answer >= 0 && q.options.length === 4, q.id);
});
