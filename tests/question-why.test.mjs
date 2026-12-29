// Every HB2 lesson question explains its answer (owner, 2026-12-28: "fix this
// Explanations that don't explain"). Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { explanationFor, whyOf, whyTopics } = await import('@/data/question-why');
const { pointsOnlyAtSlide } = await import('@/data/question-why/pointer');

const topics = new Map(builtTopics.map((built) => [built.topic.id, built]));
const entries = whyTopics.flatMap((topicId) => Object.entries(whyOf(topicId)).map(([id, text]) => ({ id: `${topicId}:${id}`, text })));

describe('explanations that explain', () => {
  it('knows an explanation that only names a slide', () => {
    for (const empty of ['', null, 'Slide 17.', 'Slides 30, 50 and 76–79.', '2026 slide 5.', 'NA slide 25; NB22 slide 11.', 'Slide 44 (figure).', 'Slide text.', 'In the lecture.']) {
      assert.equal(pointsOnlyAtSlide(empty), true, String(empty));
    }
    for (const real of ['The heart has four chambers. Slide 24.', 'About 180 litres a day.', 'Haustra. Slide 3.']) assert.equal(pointsOnlyAtSlide(real), false, real);
  });

  it('gives every question of every topic a real explanation', () => {
    const none = builtTopics.flatMap(({ questions }) => questions.filter((question) => pointsOnlyAtSlide(question.explanation)).map((question) => question.id));
    assert.deepEqual(none, []);
  });

  it('keeps an explanation written in the draft', () => {
    const [topicId] = whyTopics;
    const [questionId, text] = Object.entries(whyOf(topicId))[0];
    assert.equal(explanationFor(topicId, questionId, 'Slide 3.'), text);
    assert.equal(explanationFor(topicId, questionId, 'Because it is so. Slide 3.'), 'Because it is so. Slide 3.');
    assert.equal(explanationFor('no-such-topic', 'q1', 'Slide 3.'), 'Slide 3.');
  });

  it('has an entry only for a real question, and shows it there', () => {
    for (const topicId of whyTopics) assert.ok(topics.has(topicId), topicId);
    const shown = new Map(builtTopics.flatMap(({ questions }) => questions.map((question) => [question.id, question.explanation])));
    const wrong = entries.filter(({ id, text }) => shown.get(id) !== text).map(({ id }) => id);
    assert.deepEqual(wrong, []);
  });

  it('is clean, readable text', () => {
    const problems = entries.filter(({ text }) => (
      pointsOnlyAtSlide(text) || text.length < 25 || text.length > 900 || /\*\*|==|<\/?\w+>|\bundefined\b|;| {2}|\.\.|\n/.test(text)
      || /(\([^()]{3,}\)) \1/.test(text) || !/[.!?]$/.test(text)
    )).map(({ id, text }) => `${id}: ${text.slice(0, 120)}`);
    assert.deepEqual(problems, []);
  });
});
