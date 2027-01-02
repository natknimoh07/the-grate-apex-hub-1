import { useEffect, useMemo, useState } from 'react';

import { findLesson } from '@/data/curriculum';
import type { PadInfo } from '@/data/lesson-pads-rules';
import { hb2LessonById } from '@/data/hb2-study';
import { legacyCourse, type LegacyLessonMeta, loadLegacyLessonList, plainText } from '@/data/legacy-study';
import { lessonOfQuestion } from '@/data/notes-shortcut-rules';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';
import type { Question } from '@/data/questions';
import { getSubjectInfo } from '@/data/subjects';

/** What a lesson's notes are kept under: the same from the lesson, its videos and its questions. */
export function padInfoOf(meta: Pick<LegacyLessonMeta, 'id' | 'title' | 'course' | 'section'>): PadInfo {
  const local = findLesson(meta.id);
  if (local) return { lessonId: meta.id, title: plainText(local.lesson.title), group: getSubjectInfo(local.topic.subject).name, topic: local.topic.title };
  const course = legacyCourse(meta.course)?.name ?? 'Lessons';
  return { lessonId: meta.id, title: plainText(meta.title), group: course, topic: meta.section ?? course };
}

/** HB1's lessons, asked for only when something here needs them (the list Study already keeps). */
function useHb1Lessons(wanted: boolean) {
  const [list, setList] = useState<readonly LegacyLessonMeta[]>([]);
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    loadLegacyLessonList().then((lessons) => { if (live) setList(lessons); }).catch(() => undefined);
    return () => { live = false; };
  }, [wanted]);
  return list;
}

/** The notes of these lessons, in order. A lesson that is not known (or not loaded yet) is left out. */
export function useLessonPadInfos(lessonIds: readonly string[]): PadInfo[] {
  const key = lessonIds.join();
  const hb1 = useHb1Lessons(lessonIds.some((id) => !findLesson(id)));
  return useMemo(() => key.split(',').filter(Boolean).flatMap((id) => {
    const meta = hb2LessonById(id)?.meta ?? hb1.find((lesson) => lesson.id === id);
    return meta ? [padInfoOf(meta)] : [];
  }), [key, hb1]);
}

/** The notes a question adds to: its lesson's. Empty when it belongs to no lesson. */
export function useQuestionPadInfos(question: Question | undefined): PadInfo[] {
  const course = question && !question.lessonId ? /^legacy:([^:]+):/.exec(question.id)?.[1] : undefined;
  const hb2 = course ? PAST_QUESTION_LESSONS[course] : undefined;
  const hb1 = useHb1Lessons(Boolean(course && !hb2));
  const lists = useMemo(() => {
    if (!course) return [];
    if (hb2) return Object.entries(hb2).map(([lessonId, ids]) => ({ lessonId, course, ids: ids.split(' ') }));
    return hb1.filter((lesson) => lesson.course === course).map((lesson) => ({ lessonId: lesson.id, course, ids: lesson.qids ?? [] }));
  }, [course, hb2, hb1]);
  const lessonId = question ? lessonOfQuestion(question, lists) : null;
  return useLessonPadInfos(lessonId ? [lessonId] : []);
}
