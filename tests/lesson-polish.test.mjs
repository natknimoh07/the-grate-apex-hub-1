// Easier reading for each topic (src/data/lesson-polish.ts, topics/<topic>/polish.ts). Run with: npm test
// - every key of a topic's POLISH names a real lesson and section
// - a highlight names a real sentence of a teaching paragraph that has no marks yet
// - a rewritten paragraph keeps (almost) every word of the one it replaces: lists, not lost facts
// - every polished section still has its teaching, with all marks closed
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { teachingOf } = await import('@/data/teaching');
const { splitSentences } = await import('@/data/lesson-polish');
const { marksProblems } = await import('@/data/lesson-marks');

const words = (text) => text.toLowerCase().replace(/[*=]/g, '').replace(/^\s*[-\d]+[.)]?\s+/gm, '').split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1);
const marked = (text) => /\*\*|==|(^|\n)(- |\d+\. )/.test(text);

const ids = readdirSync('src/data/topics').filter((id) => existsSync(`src/data/topics/${id}/polish.ts`));

for (const id of ids) {
  describe(`polish: ${id}`, () => {
    const topic = builtTopics.find((b) => b.topic.id === id).topic;
    let POLISH;
    it('has real keys', async () => {
      POLISH = (await import(`@/data/topics/${id}/polish`)).POLISH;
      for (const key of Object.keys(POLISH)) {
        const [l, s] = key.split('.').map(Number);
        assert.ok(topic.lessons[l - 1]?.chunks[s], `${id}: no section ${key}`);
      }
    });

    it('highlights real sentences and keeps the words of every rewrite', async () => {
      POLISH ??= (await import(`@/data/topics/${id}/polish`)).POLISH;
      for (const [key, p] of Object.entries(POLISH)) {
        const [l, s] = key.split('.').map(Number);
        const lesson = topic.lessons[l - 1];
        const raw = teachingOf(id)[lesson.id]?.[s] ?? [];
        if (raw.some((text) => /^### /m.test(text))) continue; // rewritten for easy reading: the polish leaves it alone
        const lecture = lesson.chunks[s].paragraphs ?? [];
        if (p.hl) {
          const [pi, si] = p.hl;
          assert.ok(raw[pi], `${key}: highlight paragraph ${pi} missing`);
          assert.ok(!marked(raw[pi]), `${key}: highlight paragraph ${pi} already has marks`);
          assert.ok(!p.teach?.[pi], `${key}: highlight paragraph ${pi} is also rewritten`);
          assert.ok(splitSentences(raw[pi])[si], `${key}: highlight sentence ${si} missing`);
        }
        for (const [source, rewrites] of [[raw, p.teach], [lecture, p.paragraphs]]) {
          for (const [i, text] of Object.entries(rewrites ?? {})) {
            assert.ok(source[Number(i)], `${key}: rewritten paragraph ${i} missing`);
            const have = new Set(words(text));
            const original = words(source[Number(i)]);
            const kept = original.filter((w) => have.has(w)).length / original.length;
            assert.ok(kept >= 0.9, `${key}: rewrite of paragraph ${i} keeps only ${(kept * 100).toFixed(0)}% of the words`);
          }
        }
      }
    });

    it('leaves every section taught with closed marks', () => {
      const raw = teachingOf(id);
      topic.lessons.forEach((lesson) => {
        lesson.chunks.forEach((chunk, s) => {
          assert.equal(chunk.teach?.length, raw[lesson.id]?.[s]?.length, `${lesson.id} §${s}: teaching changed length`);
          for (const text of [...(chunk.teach ?? []), ...(chunk.paragraphs ?? [])]) assert.deepEqual(marksProblems(text), [], `${lesson.id} §${s}: ${text.slice(0, 60)}`);
        });
      });
    });
  });
}

describe('numbered lists that carry on from an earlier paragraph', () => {
  it('keep their own number instead of restarting at 1', async () => {
    const { keepOwnNumbers } = await import('@/data/lesson-polish');
    assert.equal(keepOwnNumbers('1. a\n2. b'), '1. a\n2. b');
    assert.equal(keepOwnNumbers('Intro:\n1. a\n2. b'), 'Intro:\n1. a\n2. b');
    assert.equal(keepOwnNumbers('3. c\n4. d'), '- **3.** c\n- **4.** d');
  });
});
