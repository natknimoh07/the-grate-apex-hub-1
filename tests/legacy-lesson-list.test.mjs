// The HB1 lesson list still loads when the database cannot be read (2026-12-27: a learner's custom quiz
// did not come up while the main project's free daily reads were used up). Every HB1 course is written
// in the app (data/hb1-lessons/), so the custom quiz, course pages and practice list them on their own.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { it } from 'node:test';

register('./stubs/lesson-list-loader.mjs', import.meta.url);
const { LEGACY_COURSES, loadLegacyLessonList, loadLegacyLessons } = await import('@/data/legacy-study');

it('lists the in-app HB1 lessons when the database cannot be read', async () => {
  const list = await loadLegacyLessonList();
  assert.ok(list.length > 100, `only ${list.length} lessons`);
  for (const course of LEGACY_COURSES) {
    const lessons = await loadLegacyLessons(course.id);
    assert.ok(lessons.length > 0, `${course.id} has no lessons`);
    assert.ok(lessons.some((lesson) => (lesson.qids ?? []).length > 0), `${course.id} has no lesson with quiz questions`);
  }
});
