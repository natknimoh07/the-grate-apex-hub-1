// The Embryology drills (owner, 2026-12-24): order, day or week, what goes wrong, why. Run with: npm test
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

const { drillQuestions, drillsFor, grossDrills } = await import('@/data/anatomy-drills');
const { daysOf, placeOf, stretchOf } = await import('@/data/anatomy-drills/timeline');
const { examTitle } = await import('@/data/exam-practice-rules');
const { illustrationsFor } = await import('@/data/illustrations');
const { builtTopics } = await import('@/data/topics');

const drills = drillsFor('embryology');
const { topic } = builtTopics.find((built) => built.topic.id === 'embryology');
const norm = (text) => text.toLowerCase().replace(/[*\u2013\u2014-]/g, ' ').replace(/\s+/g, ' ');

describe('Embryology drills', () => {
  it('are a full set, in their own part of the page', () => {
    assert.ok(drills.layers.length >= 15 && drills.when.length >= 25 && drills.cases.length >= 25 && drills.why.length >= 12);
    assert.ok(!grossDrills.some((item) => item.topicId === 'embryology'));
    const lessons = new Set([drills.layers, drills.when, drills.cases, drills.why].flat().map((item) => item.lessonId));
    assert.deepEqual(topic.lessons.filter((lesson) => !lessons.has(lesson.id)).map((lesson) => lesson.id), [], 'a lesson with no drill');
  });

  it('read written times and place them on the timeline', () => {
    const cases = { 'Day 4': [3, 4], 'Days 11–12': [10, 12], 'Week 3': [14, 21], 'Weeks 3–8': [14, 56], 'End of week 3': [21, 21], 'Month 4': [84, 112], 'End of month 3': [84, 84], 'About 24 hours': [1, 1], 'About 5 days': [5, 5] };
    for (const [text, days] of Object.entries(cases)) assert.deepEqual([...daysOf(text)], days, text);
    assert.equal(daysOf('Soon'), null);
    assert.deepEqual([0, 7, 21, 56, 266, 400].map(placeOf), [0, 0.2, 0.6, 0.8, 1, 1]);
    assert.deepEqual(['Day 4', 'Day 14', 'Week 3', 'Week 7', 'Week 24'].map((text) => stretchOf(daysOf(text)).title), ['Week 1', 'Week 2', 'Week 3', 'Weeks 4–8', 'Week 9 to birth']);
  });

  it('"Which day or week?" has four different times, one right, in order of time', () => {
    const problems = [];
    for (const [i, question] of drillQuestions('embryology', 'when').entries()) {
      const drill = drills.when[i];
      const spans = question.options.map(daysOf);
      if (spans.some((span) => !span)) { problems.push(`${question.id}: not a time`); continue; }
      if (question.options[question.answer] !== drill.answer) problems.push(`${question.id}: answer`);
      if (spans.some((span, n) => n && span[1] < spans[n - 1][1])) problems.push(`${question.id}: order`);
      const right = spans[question.answer];
      if (spans.some((span, n) => n !== question.answer && span[0] < right[1] && span[1] > right[0])) problems.push(`${question.id}: a wrong time overlaps the right one`);
    }
    assert.deepEqual(problems, []);
    // The right one must not always sit in the same place.
    const places = [0, 1, 2, 3].map((n) => drillQuestions('embryology', 'when').filter((question) => question.answer === n).length);
    assert.ok(Math.max(...places) <= drills.when.length * 0.4, places.join(','));
  });

  it('every time is the one its lesson gives', () => {
    const missing = [];
    for (const drill of drills.when) {
      const text = norm(JSON.stringify(topic.lessons.find((lesson) => lesson.id === drill.lessonId)));
      const [first, last] = drill.answer.match(/\d+/g);
      const unit = /hour|day|week|month/i.exec(drill.answer)[0].toLowerCase();
      const ways = [`${unit} ${first}`, `${unit}s ${first}`, `${first} ${unit}`, `${first} ${last} ${unit}`, `${first}th ${unit}`, `${first}rd ${unit}`];
      if (!ways.some((way) => text.includes(way)) || (last && !text.includes(last))) missing.push(`${drill.id}: ${drill.answer}`);
    }
    assert.deepEqual(missing, []);
  });

  it('show a picture of their own lesson', () => {
    const problems = [];
    for (const item of [drills.layers, drills.when, drills.cases, drills.why].flat()) {
      if (!item.picture) continue;
      const lesson = topic.lessons.find((entry) => entry.id === item.lessonId);
      const found = lesson.chunks.flatMap((chunk) => illustrationsFor(lesson.id, chunk.title)).some((picture) => picture.src === item.picture);
      if (!found || !existsSync(`public${item.picture}`)) problems.push(`${item.id}: ${item.picture}`);
    }
    assert.deepEqual(problems, []);
  });

  it('name ideas their lesson really has', () => {
    for (const item of [drills.layers, drills.when, drills.cases].flat()) if (item.conceptId) assert.ok(topic.lessons.find((lesson) => lesson.id === item.lessonId).concepts.some((concept) => concept.id === item.conceptId), item.id);
  });

  it('do not give the answer away by its length', () => {
    const longest = drills.cases.filter((item) => item.wrong.every((wrong) => wrong.length < item.answer.length));
    assert.ok(longest.length <= drills.cases.length * 0.25, `longest: ${longest.map((item) => item.id).join(', ')}`);
    for (const item of drills.cases) assert.ok(item.answer.length < Math.max(...item.wrong.map((wrong) => wrong.length)) * 1.5 || item.answer.length < 20, item.id);
  });

  it('have their own names', () => {
    const title = (topicId, drill) => examTitle({ kind: 'drill', topic: topicId, drill });
    assert.deepEqual(['layers', 'when', 'cases'].map((drill) => title('embryology', drill)), ['Put it in order', 'Which day or week?', 'What goes wrong?']);
    assert.equal(title('upper-limb', 'cases'), 'What gets hit?');
  });
});
