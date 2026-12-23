// The next step for a class whose lessons are the original app's (HB1). getNextActions only knows this
// app's own lessons (HB2), so a new HB1 learner was told to start an HB2 topic (2026-12-23).
// Pure: tests/feature-cards.test.mjs.
import type { NextAction } from '@/data/learning/next-action';

type Course = { id: string; name: string };
type Lesson = { id: string; course: string; order: number; title: string; sections: readonly unknown[] };

const open = (lesson: Lesson) => `/learn/hb-lesson?lesson=${encodeURIComponent(lesson.id)}` as NextAction['href'];

/** A lesson left half-way, else the next one in the course studied last, else the first course's first lesson. */
export function classNextStep(input: {
  courses: readonly Course[];
  lessons: readonly Lesson[];
  completed: ReadonlySet<string>;
  completedAt: Readonly<Record<string, number>>;
  sectionsRead: Readonly<Record<string, number>>;
}): NextAction | null {
  const { completed, completedAt, sectionsRead } = input;
  const read = (lesson: Lesson) => Math.min(sectionsRead[lesson.id] ?? 0, lesson.sections.length);
  const done = (lesson: Lesson) => completed.has(lesson.id) || (lesson.sections.length > 0 && read(lesson) >= lesson.sections.length);
  const courses = input.courses
    .map((course, at) => {
      const lessons = input.lessons.filter((lesson) => lesson.course === course.id).sort((a, b) => a.order - b.order);
      return { course, at, lessons, last: Math.max(0, ...lessons.map((lesson) => completedAt[lesson.id] ?? 0)), started: lessons.some(done) };
    })
    .sort((a, b) => b.last - a.last || Number(b.started) - Number(a.started) || a.at - b.at);

  for (const { course, lessons } of courses) {
    const half = lessons.find((lesson) => !done(lesson) && read(lesson) > 0);
    if (half) {
      return { id: `resume:${half.id}`, kind: 'resume-lesson', title: `Continue: ${half.title}`, detail: `${course.name} · ${read(half)} of ${half.sections.length} sections read`, cta: 'Continue lesson', href: open(half), priority: 90, lessonId: half.id };
    }
  }
  for (const { course, lessons, started } of courses) {
    const at = lessons.findIndex((lesson) => !done(lesson));
    if (at < 0) continue;
    const lesson = lessons[at];
    return { id: `start:${lesson.id}`, kind: started ? 'start-lesson' : 'next-topic', title: started ? `Next: ${lesson.title}` : `Start ${course.name}: ${lesson.title}`, detail: `${course.name} · lesson ${at + 1} of ${lessons.length}`, cta: 'Start lesson', href: open(lesson), priority: 50, lessonId: lesson.id };
  }
  return null;
}
