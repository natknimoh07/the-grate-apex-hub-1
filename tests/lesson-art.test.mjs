import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const { HB1_LOCAL_LESSONS } = await import('../src/data/hb1-lessons/index.ts');
const { LESSON_ART } = await import('../src/data/lesson-art.ts');
const { PLAN } = await import('../scripts/lesson-art/plan.mjs');
const { HB2_PLAN } = await import('../scripts/lesson-art/plan-hb2.mjs');
const { builtTopics } = await import('../src/data/topics/index.ts');
const HB2 = builtTopics.flatMap((built) => (built.topic ?? built).lessons.map((lesson) => [lesson.id, (built.topic ?? built).id]));
const folder = new URL('../public/figures/lesson-art/', import.meta.url);

test('every HB1 and HB2 lesson has a picture of its own', () => {
  const missing = [...HB1_LOCAL_LESSONS.map((lesson) => lesson.id), ...HB2.map(([id]) => id)].filter((id) => !LESSON_ART[id]);
  assert.deepEqual(missing, [], 'add them to scripts/lesson-art/plan.mjs or plan-hb2.mjs and run scripts/lesson-art/build.mjs');
  assert.deepEqual(Object.keys(LESSON_ART), Object.keys({ ...PLAN, ...HB2_PLAN }), 'run scripts/lesson-art/build.mjs');
  for (const [id, [, emoji]] of Object.entries(LESSON_ART)) assert.ok(!/\w/.test(emoji), `${id}: "${emoji}" is not an emoji`);
});

test('no two lessons of an HB1 course or an HB2 topic look the same', () => {
  const topicOf = new Map(HB2);
  const seen = new Map();
  for (const [id, art] of Object.entries(LESSON_ART)) {
    const look = [topicOf.get(id) ?? id.split('-')[0], ...art].join('|');
    assert.ok(!seen.has(look), `${id} has the same picture as ${seen.get(look)}`);
    seen.set(look, id);
  }
});

test('every picture file is there and can be drawn by a browser', () => {
  for (const [id, [file]] of Object.entries(LESSON_ART)) assert.ok(existsSync(new URL(`${file}.svg`, folder)), `${id}: ${file}.svg`);
  for (const name of readdirSync(folder)) {
    const svg = readFileSync(new URL(name, folder), 'utf8');
    const tags = svg.match(/<[^<>]*>/g);
    assert.ok(!/[<>]|&(?!amp;|lt;)/.test(svg.replace(/<[^<>]*>/g, '')), `${name}: a stray < or &`);
    const open = [];
    for (const tag of tags) {
      const names = [...tag.matchAll(/\s([\w-]+)="/g)].map((match) => match[1]);
      assert.equal(new Set(names).size, names.length, `${name}: an attribute twice in ${tag}`);
      assert.ok(!/NaN|undefined/.test(tag), `${name}: ${tag}`);
      const word = tag.match(/^<\/?([\w]+)/)[1];
      if (tag.startsWith('</')) assert.equal(open.pop(), word, `${name}: ${tag}`);
      else if (!tag.endsWith('/>')) open.push(word);
    }
    assert.deepEqual(open, [], name);
    for (const [, ref] of svg.matchAll(/url\(#(\w+)\)/g)) assert.ok(svg.includes(`id="${ref}"`), `${name}: ${ref}`);
  }
});
