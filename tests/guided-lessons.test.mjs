// "Learn by answering" in parts (data/learning/guided-parts.ts). Every HB2 lesson must teach every
// reading section: a card with its facts, a question and a recall, so the route alone covers the lesson.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { getLessonQuestions } = await import('@/data/curriculum');
const { guidedFor } = await import('@/data/guided-lesson');
const { guidedLesson } = await import('@/data/learning/guided-parts');
const { stripMarks } = await import('@/data/lesson-marks');

const flat = (text) => stripMarks(text).replace(/\s+/g, ' ').trim();
const lessons = builtTopics.flatMap(({ topic }) => topic.lessons.map((lesson) => ({ topic, lesson, guided: guidedFor(lesson.id) })));

describe('learn by answering', () => {
  it('every section is in exactly one part, and the parts cover all the steps in order', () => {
    for (const { lesson, guided } of lessons) {
      assert.deepEqual(guided.parts.flatMap((part) => part.sections), lesson.chunks.map((_, i) => i), lesson.id);
      assert.deepEqual(guided.parts.flatMap((part) => guided.steps.slice(part.from, part.to)), guided.steps, lesson.id);
    }
  });

  it('every part has a teaching card, a question and a recall', () => {
    for (const { lesson, guided } of lessons) {
      for (const part of guided.parts) {
        const types = new Set(guided.steps.slice(part.from, part.to).map((step) => step.type));
        for (const type of ['learn', 'ask', 'recall']) assert.ok(types.has(type), `${lesson.id} "${part.title}" has no ${type}`);
      }
    }
  });

  it('every paragraph of the reading is on a card', () => {
    for (const { lesson, guided } of lessons) {
      const cards = flat(guided.steps.filter((step) => step.type === 'learn').flatMap((step) => step.body).join(' '));
      for (const chunk of lesson.chunks) for (const paragraph of chunk.paragraphs ?? []) assert.ok(cards.includes(flat(paragraph)), `${lesson.id}: "${flat(paragraph).slice(0, 60)}" is missing`);
    }
  });

  it('keeps the hand-written checkpoints, recalls and simulations, and asks nothing twice', () => {
    for (const { lesson, guided } of lessons) {
      const ids = guided.steps.flatMap((step) => (step.type === 'ask' ? [step.question.id] : step.type === 'recall' ? [step.recall.id] : []));
      assert.equal(new Set(ids).size, ids.length, `${lesson.id} repeats a step`);
      for (const step of lesson.interactive ?? []) {
        if (step.type === 'ask') assert.ok(ids.includes(step.question.id), `${lesson.id} lost ${step.question.id}`);
        if (step.type === 'recall') assert.ok(ids.includes(step.recall.id), `${lesson.id} lost ${step.recall.id}`);
        if (step.type === 'simulate') assert.ok(guided.steps.includes(step), `${lesson.id} lost its simulation`);
      }
    }
  });

  it('shows the explanation, the notes and what the textbook adds, without a tap', () => {
    for (const { lesson, guided } of lessons) {
      const cards = guided.steps.filter((step) => step.type === 'learn');
      const shown = flat(cards.flatMap((step) => [...(step.explain ?? []), ...step.body]).join('\n'));
      for (const chunk of lesson.chunks) {
        for (const paragraph of chunk.teach ?? []) assert.ok(shown.includes(flat(paragraph)), `${lesson.id}: explanation missing`);
        for (const note of chunk.notes ?? []) assert.ok(cards.some((step) => step.notes?.includes(note)), `${lesson.id}: note missing`);
        if (chunk.textbookNote) assert.ok(cards.some((step) => step.textbookNote === chunk.textbookNote), `${lesson.id}: textbook note missing`);
      }
    }
  });

  it('gives the same steps every time', () => {
    for (const { topic, lesson, guided } of lessons.slice(0, 30)) {
      const again = guidedLesson(topic.id, lesson, getLessonQuestions(lesson.id).filter((question) => question.usage !== 'learn'));
      assert.deepEqual(again, guided);
    }
  });
});
