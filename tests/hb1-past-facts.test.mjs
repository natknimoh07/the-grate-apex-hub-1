// "Asked in past papers" for HB1 lessons (owner, 2026-12-22: "now do the same for HB1 past questions").
// src/data/past-facts/hb1-<course>.ts: statements that teach what the HB1 past and predicted papers ask.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { HB1_PAST_FACTS, HB1_PAST_SKIPS } = await import('@/data/past-facts/hb1');
const { pastFactQuestionIds } = await import('@/data/past-facts');
const { HB1_LOCAL_LESSONS, hb1LessonBody } = await import('@/data/hb1-lessons');
const { HB1_PRACTICE_IDS } = await import('@/data/hb1-lessons/practice-ids');

const lessonById = new Map(HB1_LOCAL_LESSONS.map((lesson) => [lesson.id, lesson]));
const banks = new Map();
function bank(course) {
  if (!banks.has(course)) {
    const sets = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets;
    banks.set(course, new Map(sets.flatMap((set) => set.questions).map((q) => [q.id, q])));
  }
  return banks.get(course);
}
const courseOf = (lessonId) => lessonById.get(lessonId)?.course ?? lessonId.split('-')[0];

test('every HB1 statement is on a real lesson, plain text, and names real past questions of that lesson’s course', () => {
  let questions = 0;
  for (const [lessonId, facts] of Object.entries(HB1_PAST_FACTS)) {
    assert.ok(lessonById.has(lessonId), `${lessonId} is not an HB1 lesson`);
    for (const f of facts) {
      assert.ok(f.t.length >= 40 && f.t.length <= 1100, `${lessonId}: statement length ${f.t.length}`);
      assert.ok(!/[*<>`]|==|slide \d/i.test(f.t), `${lessonId}: markup or slide number in "${f.t.slice(0, 40)}"`);
      assert.ok(/[.)”]$/.test(f.t), `${lessonId}: "${f.t.slice(0, 40)}" does not end with a full stop`);
      const ids = pastFactQuestionIds(f);
      assert.ok(ids.length > 0, `${lessonId}: a statement names no question`);
      for (const id of ids) {
        const q = bank(courseOf(lessonId)).get(id);
        assert.ok(q, `${lessonId}: no question ${id} in the ${courseOf(lessonId)} bank`);
        assert.ok(q.tp, `${id} is not a past or predicted paper question (it has no topic)`);
        questions++;
      }
    }
  }
  assert.ok(questions > 1000, `only ${questions} questions are taught`);
});

test('a question is taught once, is practised in the lesson that teaches it, and a skipped question has a reason', () => {
  const seen = new Set();
  for (const [lessonId, facts] of Object.entries(HB1_PAST_FACTS)) {
    const practised = new Set(HB1_PRACTICE_IDS[lessonId] ?? []);
    for (const f of facts) for (const id of pastFactQuestionIds(f)) {
      assert.ok(!seen.has(id), `${id} is taught by two statements`);
      seen.add(id);
      assert.ok(practised.has(id), `${id} should be practised in ${lessonId}: rerun scripts/hb1-review/lesson-sets.mjs`);
    }
  }
  for (const [id, reason] of Object.entries(HB1_PAST_SKIPS)) {
    assert.ok(!seen.has(id), `${id} is both taught and skipped`);
    assert.ok(reason.length > 20, `${id}: give the reason`);
  }
});

test('every HB1 past question is in a lesson or is skipped with a reason', () => {
  const gaps = JSON.parse(readFileSync('docs/hb1-past-question-gaps.json', 'utf8'));
  const list = gaps.gaps ?? gaps;
  for (const [course, items] of Object.entries(list)) {
    for (const item of items) assert.ok(HB1_PAST_SKIPS[item.id], `${course} ${item.id} is a past question no lesson covers: teach it in src/data/past-facts/hb1-${course}.ts or skip it with a reason`);
  }
});

test('a lesson with statements ends with the "Asked in past papers" section', async () => {
  for (const lessonId of Object.keys(HB1_PAST_FACTS)) {
    const body = await hb1LessonBody(lessonById.get(lessonId));
    const last = body.sections[body.sections.length - 1];
    assert.equal(last.id, 'past-papers', `${lessonId} does not end with the past papers section`);
    const list = last.blocks.find((block) => block.k === 'ul');
    assert.equal(list.items.length, HB1_PAST_FACTS[lessonId].length, `${lessonId} shows the wrong number of statements`);
  }
});
