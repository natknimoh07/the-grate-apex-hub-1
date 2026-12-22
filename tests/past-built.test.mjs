// Lessons built on past questions say so, and are explained the first time (owner, 2026-12-22).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { isPastBuiltLesson, isPastBuiltSource, pastBuiltHb2Ids, PAST_BUILT_PAGES } = await import('@/data/past-built');
const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
const { lessonLectureLabel } = await import('@/data/lesson-lecture');

const lessons = builtTopics.flatMap(({ topic }) => topic.lessons);

describe('lessons built on past questions', () => {
  it('HB2: textbook-only lessons are marked, lecture lessons are not', () => {
    const ids = pastBuiltHb2Ids();
    assert.ok(ids.size >= 20, `only ${ids.size} marked`);
    for (const id of ['general-anatomy-1', 'histology-3', 'metabolism-and-temperature-2', 'vitamin-a-and-vision-1', 'embryology-9']) assert.ok(ids.has(id), id);
    for (const id of ['cardiovascular-physiology-1', 'endocrinology-1', 'embryology-16', 'inborn-errors-of-metabolism-1']) assert.ok(!ids.has(id), id);
  });

  it('HB2: every marked lesson cites a textbook, every other lesson cites a lecture', () => {
    const ids = pastBuiltHb2Ids();
    for (const lesson of lessons) {
      const label = lessonLectureLabel(lesson) ?? '';
      if (ids.has(lesson.id)) assert.match(label, /Gray|Guyton|Costanzo|Lehninger|Harper/i, `${lesson.id}: ${label}`);
      else assert.ok(label, `${lesson.id} has no source`);
    }
  });

  it('HB1: lessons whose source says past questions are marked', () => {
    assert.equal(isPastBuiltSource('Pandey, Cytology (Cancer) and the course past questions'), true);
    assert.equal(isPastBuiltSource('Original lesson medgen-01 and Pandey, Cytology, Genetics and Molecular Genetics'), true);
    assert.equal(isPastBuiltSource('MATH 157 Past Questions 1 and 2 (no lecture deck)'), true);
    assert.equal(isPastBuiltSource('LECTURE 4 PROBABILITY PEDIGREE SUPPLEMENT.pdf'), false);
    assert.equal(isPastBuiltSource(null), false);
    const marked = HB1_LOCAL_LESSONS.filter((lesson) => isPastBuiltLesson(lesson.id, lesson.source));
    assert.ok(marked.length >= 10, `${marked.length} HB1 lessons marked`);
    assert.ok(marked.some((lesson) => lesson.id === 'medgen-cancer'));
    assert.ok(!marked.some((lesson) => lesson.id.startsWith('physiology-')));
  });

  it('the first-time explanation is short and has more than one page, so Skip means something', () => {
    assert.ok(PAST_BUILT_PAGES.length >= 2);
    for (const page of PAST_BUILT_PAGES) assert.ok(page.body.length > 60 && page.body.length < 400);
  });
});
