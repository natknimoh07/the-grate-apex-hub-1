import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

import { ALL_PARTS, ALL_TERMS, battleQuestions, buildQuestion, builds, chooseQuestion, LEVEL_SIZE, levelQuestions, mixQuestions, TERM_LEVEL_IDS, TERM_PACKS } from '../src/data/med-term-builder/index.ts';
import { makeRng } from '../src/data/worked-problems/types.ts';

const corpus = [];
const walk = (dir) => { for (const name of readdirSync(dir)) { const path = `${dir}/${name}`; if (statSync(path).isDirectory()) walk(path); else if (path.endsWith('.ts')) corpus.push(readFileSync(path, 'utf8')); } };
for (const dir of ['src/data/topics', 'src/data/teaching', 'src/data/hb1-lessons', 'src/data/past-facts', 'src/data/key-words']) walk(dir);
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

test('every level of every pack makes fair questions', () => {
  for (const pack of TERM_PACKS) for (const level of TERM_LEVEL_IDS) for (let seed = 1; seed < 9; seed += 1) {
    const questions = levelQuestions(pack, level, [], [], makeRng(seed));
    assert.equal(questions.length, LEVEL_SIZE, `${pack.id} ${level}`);
    for (const q of questions) {
      if (q.kind === 'build') {
        assert.equal(q.tray.length, q.term.parts.length + 3);
        // Only one order of the tray's parts can spell the word.
        const extra = q.tray.filter((part) => !q.term.parts.some((real) => real.text === part.text));
        assert.equal(extra.length, 3);
        assert.ok(extra.every((part) => !q.term.parts.some((real) => real.means === part.means)));
        assert.ok(builds(q.term, q.term.parts));
      } else if (q.kind === 'letters') assert.equal([...q.letters].sort().join(''), [...q.term.word.slice(0, -q.fixed.length)].sort().join(''));
      else {
        assert.equal(q.options.length, 4);
        assert.equal(new Set(q.options).size, 4);
        assert.ok(q.options.includes(q.answer));
      }
    }
  }
});

test('missed terms come first, and terms asked last time come last', () => {
  const pack = TERM_PACKS[0];
  const recent = pack.terms.slice(0, 8).map((t) => t.word);
  const got = levelQuestions(pack, 'build', ['haemolysis'], recent, makeRng(4)).map((q) => q.term.word);
  assert.ok(got.includes('haemolysis'));
  assert.ok(got.every((word) => word === 'haemolysis' || !recent.includes(word)));
  assert.equal(mixQuestions(['nocturia'], [], makeRng(2))[0].term.word, 'nocturia');
});

test('wrong answers look like the right one: most share a part with it', () => {
  let near = 0;
  for (const [i, term] of ALL_TERMS.entries()) {
    const q = chooseQuestion(term, 'bedside', makeRng(i + 1));
    const others = q.options.filter((word) => word !== term.word).map((word) => ALL_TERMS.find((t) => t.word === word));
    if (others.some((other) => other.parts.some((part) => term.parts.some((mine) => mine.means === part.means)))) near += 1;
  }
  assert.ok(near / ALL_TERMS.length > 0.9, `${near} of ${ALL_TERMS.length}`);
  assert.ok(buildQuestion(ALL_TERMS[0], makeRng(1)).kind === 'build');
});

test('names that fit the same patient are never offered together at the bedside', () => {
  for (let seed = 1; seed < 20; seed += 1) {
    const of = (word) => chooseQuestion(ALL_TERMS.find((t) => t.word === word), 'bedside', makeRng(seed)).options;
    assert.ok(!of('ketoacidosis').includes('acidosis'));
    assert.ok(!of('osteosarcoma').includes('sarcoma'));
  }
});

test('the battle questions have one right answer each', () => {
  const list = battleQuestions(makeRng);
  assert.equal(list.length, ALL_TERMS.length * 2);
  for (const q of list) assert.ok(q.answer >= 0 && q.options.length === 4, q.id);
});
