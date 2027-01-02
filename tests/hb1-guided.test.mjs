// "Learn by answering" and LAMLA mode for HB1 lessons (data/learning/guided-hb1.ts).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { HB1_LOCAL_LESSONS, hb1LessonBody } = await import('@/data/hb1-lessons');
const { HB1_PRACTICE_IDS } = await import('@/data/hb1-lessons/practice-ids');
const { guidedHb1, lamlaSourceHb1 } = await import('@/data/learning/guided-hb1');
const { buildLamla } = await import('@/data/learning/lamla');
const { toQuestion } = await import('@/data/legacy-questions');

const banks = new Map();
const bank = (course) => {
  if (!banks.has(course)) banks.set(course, JSON.parse(readFileSync(new URL(`../public/curriculum/${course}.json`, import.meta.url), 'utf8')).sets.flatMap((set) => set.questions));
  return banks.get(course);
};

const lessons = HB1_LOCAL_LESSONS.map((lesson) => {
  const course = lesson.course ?? lesson.id.split('-')[0];
  const mine = new Set(HB1_PRACTICE_IDS[lesson.id] ?? []);
  const questions = bank(course).filter((q) => mine.has(q.id)).map((q) => toQuestion(q, { course, lessonId: lesson.id, concept: q.t ?? '' }));
  const body = hb1LessonBody(lesson);
  const study = { courseId: course, lessonId: lesson.id, title: lesson.title, description: lesson.summary, sections: body.sections, extras: body.extras };
  return { id: lesson.id, body, study, guided: guidedHb1(study, questions) };
});

describe('HB1 learn by answering and LAMLA mode', () => {
  it('every block of every section is on a card, in order', () => {
    for (const { id, body, guided } of lessons) {
      const cards = guided.steps.flatMap((step) => (step.type === 'learn' ? step.blocks : []));
      assert.deepEqual(cards, body.sections.flatMap((section) => section.blocks), id);
    }
  });

  it('every part has a card, a question and a recall with an answer', () => {
    for (const { id, guided } of lessons) {
      for (const part of guided.parts) {
        const steps = guided.steps.slice(part.from, part.to);
        for (const type of ['learn', 'ask', 'recall']) assert.ok(steps.some((step) => step.type === type), `${id} "${part.title}" has no ${type}`);
        for (const step of steps) if (step.type === 'recall') assert.ok(step.recall.answer.length, `${id} "${part.title}"`);
      }
    }
  });

  it('LAMLA has lines to test, each hiding something, with no markup left', () => {
    for (const { id, study } of lessons) {
      const lamla = buildLamla(lamlaSourceHb1(study));
      assert.ok(lamla.sections.length, id);
      for (const point of lamla.sections.flatMap((section) => section.points)) {
        assert.ok(point.front.includes('_____'), `${id}: ${point.front}`);
        assert.ok(!/\*\*|==|<\/?(b|i|mark|sub|sup|term)>/.test(point.front), `${id}: ${point.front}`);
      }
    }
  });
});
