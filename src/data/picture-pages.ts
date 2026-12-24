// A lesson's pictures as pages, one picture each, the way the Organology topic is laid out
// (owner, 2026-12-24: the same for gross anatomy, microanatomy and embryology). The reading
// itself is unchanged; this gathers the pictures its sections already show, in reading order.
import { findLesson } from '@/data/curriculum';
import { illustrationsFor, type Illustration } from '@/data/illustrations';
import type { Lesson } from '@/data/lesson-types';

export type PicturePage = { section: string; item: Illustration };

export function picturePagesFor(lesson: Lesson): PicturePage[] {
  const topic = findLesson(lesson.id)?.topic;
  // Organology already has one page per picture.
  if (!topic || topic.subject !== 'anatomy' || topic.id === 'organology') return [];
  return lesson.chunks.flatMap((chunk, index) =>
    illustrationsFor(lesson.id, chunk.title, index + 1).map((item) => ({ section: chunk.title, item })),
  );
}
