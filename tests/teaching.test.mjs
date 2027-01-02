// Every course taught like a textbook (data/teaching/). Run with: npm test
// - every teaching entry belongs to a real lesson section and is attached to it
// - every reading section of every topic (all subjects) is taught (none left as slide notes only)
// - paragraphs are plain prose of a sensible length, and do not just repeat the
//   section's own lecture text
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { teachingOf, teachingTopics } = await import('@/data/teaching');
const { markSegments, marksProblems } = await import('@/data/lesson-marks');
// Topics that spell out their short forms when built (src/data/spell-out.ts, topics/<topic>/spell-out.ts).
const spellers = new Map();
for (const id of teachingTopics) {
  if (existsSync(`src/data/topics/${id}/spell-out.ts`)) spellers.set(id, (await import(`@/data/topics/${id}/spell-out`)).spellOutChunk);
}

const words = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
const runs = (text, n) => {
  const list = words(text);
  const out = new Set();
  for (let i = 0; i + n <= list.length; i += 1) out.add(list.slice(i, i + n).join(' '));
  return out;
};

describe('textbook-style teaching', () => {
  const topics = new Map(builtTopics.map(({ topic }) => [topic.id, topic]));

  it('belongs to real sections and is attached by buildTopic', () => {
    for (const topicId of teachingTopics) {
      const topic = topics.get(topicId);
      assert.ok(topic, `teaching/${topicId}: no such topic`);
      const lessons = new Map(topic.lessons.map((lesson) => [lesson.id, lesson]));
      for (const [lessonId, byIndex] of Object.entries(teachingOf(topicId))) {
        const lesson = lessons.get(lessonId);
        assert.ok(lesson, `${topicId}: no lesson ${lessonId}`);
        for (const [index, paragraphs] of Object.entries(byIndex)) {
          const chunk = lesson.chunks[Number(index)];
          assert.ok(chunk, `${lessonId} §${index}: no such section`);
          if (existsSync(`src/data/topics/${topicId}/polish.ts`)) {
            // Polished topics (src/data/lesson-polish.ts) are checked in lesson-polish.test.mjs; here: same number of paragraphs.
            assert.equal(chunk.teach?.length, paragraphs.length, `${lessonId} §${index}: not attached`);
            continue;
          }
          const expected = spellers.has(topicId) ? spellers.get(topicId)({ title: '', teach: paragraphs }).teach : paragraphs;
          assert.deepEqual(chunk.teach, expected, `${lessonId} §${index}: not attached`);
        }
      }
    }
  });

  it('covers every reading section of every topic', () => {
    for (const { topic } of builtTopics) {
      assert.ok(teachingTopics.includes(topic.id), `${topic.id}: no teaching file`);
      for (const lesson of topic.lessons) {
        lesson.chunks.forEach((chunk, index) => {
          assert.ok(chunk.teach?.length, `${lesson.id} §${index} (${chunk.title}): not taught yet`);
        });
      }
    }
  });

  it('is plain prose of a sensible length', () => {
    for (const topicId of teachingTopics) {
      for (const [lessonId, byIndex] of Object.entries(teachingOf(topicId))) {
        for (const [index, paragraphs] of Object.entries(byIndex)) {
          const where = `${lessonId} §${index}`;
          assert.ok(paragraphs.length >= 2 && paragraphs.length <= 24, `${where}: ${paragraphs.length} paragraphs`);
          for (const paragraph of paragraphs) {
            assert.ok(paragraph.length >= 15 && paragraph.length <= 1200, `${where}: a paragraph of ${paragraph.length} characters`);
            // Only the lesson marks (data/lesson-marks.ts: **bold**, *italic*, ==highlight==, "- " and "1. " lists), well formed.
            assert.ok(!/[<>`]/.test(paragraph.replace(/^(?:>>|=>) /gm, '')), `${where}: no HTML or code in teaching text`);
            assert.deepEqual(marksProblems(paragraph), [], `${where}: marks`);
            // A table, flow chart, card, list or key fact need not end like a sentence.
            if (markSegments(paragraph).at(-1).kind === 'text') assert.ok(/[.!?:)”’]$/.test(paragraph.replace(/\*\*|==|\*/g, '').trim()), `${where}: a paragraph should end with a full stop`);
            assert.ok(!/\bslides? \d/i.test(paragraph), `${where}: slide numbers belong in the key points, not the teaching`);
          }
        }
      }
    }
  });

  it('teaches rather than repeating the lecture text', () => {
    for (const topicId of teachingTopics) {
      for (const lesson of topics.get(topicId).lessons) {
        lesson.chunks.forEach((chunk, index) => {
          if (!chunk.teach) return;
          const own = runs(JSON.stringify({ ...chunk, teach: undefined, textbookNote: undefined }), 14);
          for (const paragraph of chunk.teach) {
            // A table may set out the lecture's own table: the page then shows it once (alreadySetOut).
            const shared = [...runs(paragraph.replace(/^(?:\||@@|::|>>).*$/gm, ''), 14)].filter((run) => own.has(run));
            assert.deepEqual(shared, [], `${lesson.id} §${index}: copies the slide text`);
          }
        });
      }
    }
  });
});
