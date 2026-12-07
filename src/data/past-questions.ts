// HB2 past questions as this app's questions, grouped by topic
// (data/past-question-topics.ts). Loading a course's bank also registers its
// questions with the curriculum, so the quiz engine finds them by id: the custom
// quiz can mix them with lesson questions, and results and retakes show them.
import { useEffect, useState } from 'react';

import { registerExtraQuestions, registerLessonPastQuestions } from '@/data/curriculum';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';
import { loadLegacyBank, toQuestion } from '@/data/legacy-study';
import { OTHER_PAST_TOPIC, pastTopicTitle } from '@/data/past-question-topics';
import type { Question } from '@/data/questions';

type ByTopic = Map<string, Question[]>; // topic id → questions

const loaded = new Map<string, ByTopic>();
/** Questions that are NOT past questions ("Practice Questions" sets, `lt` topic): mock exams and lesson practice only. */
const loadedPractice = new Map<string, Question[]>();
const loading = new Map<string, Promise<ByTopic>>();

/** A course's past questions by topic (each question once, even if it is in several papers). */
export function loadPastQuestions(courseId: string): Promise<ByTopic> {
  const pending = loading.get(courseId);
  if (pending) return pending;
  const promise = loadLegacyBank(courseId).then((bank) => {
    const byTopic: ByTopic = new Map();
    const practice: Question[] = [];
    const seen = new Set<string>();
    // Past papers first, so a question that is in a past paper and in a practice set stays a past question.
    const sets = [...bank.sets].sort((a, b) => Number(a.questions[0]?.tp === undefined) - Number(b.questions[0]?.tp === undefined));
    for (const set of sets) {
      for (const q of set.questions) {
        if (seen.has(q.id)) continue;
        seen.add(q.id);
        if (q.tp === undefined && q.lt !== undefined) {
          practice.push(toQuestion(q, { course: courseId, concept: pastTopicTitle(courseId, q.lt) }));
          continue;
        }
        const topic = q.tp ?? OTHER_PAST_TOPIC;
        const list = byTopic.get(topic) ?? [];
        list.push(toQuestion(q, { course: courseId, concept: pastTopicTitle(courseId, topic) }));
        byTopic.set(topic, list);
      }
    }
    registerExtraQuestions([...byTopic.values()].flat());
    registerExtraQuestions(practice);
    loaded.set(courseId, byTopic);
    loadedPractice.set(courseId, practice);
    // Each lesson's practice asks the past questions about that lesson (data/past-question-lessons.ts).
    const byId = new Map([...byTopic.values()].flat().concat(practice).map((question) => [question.id, question]));
    for (const [lessonId, ids] of Object.entries(PAST_QUESTION_LESSONS[courseId] ?? {})) {
      const list = ids.split(' ').map((id) => byId.get(`legacy:${courseId}:${id}`)).filter((question): question is Question => Boolean(question));
      registerLessonPastQuestions(lessonId, list);
    }
    return byTopic;
  });
  loading.set(courseId, promise);
  promise.catch(() => loading.delete(courseId)); // try again next time
  return promise;
}

/**
 * All of a course's past questions, once it has loaded (empty before), plus its practice questions
 * that are not past questions (the mock exam draws from both; only the past ones are tagged as past).
 */
export const allPastQuestions = (courseId: string): Question[] => [...(loaded.get(courseId)?.values() ?? [])].flat().concat(loadedPractice.get(courseId) ?? []);

/** A topic's past questions, once its course has loaded (empty before). */
export const pastQuestionsFor = (courseId: string, topicId: string): Question[] => loaded.get(courseId)?.get(topicId) ?? [];

/** The HB2 course a past question belongs to ("legacy:hb2-anatomy:1a2b3c" → "hb2-anatomy"). */
export const pastCourseOf = (questionId: string) => /^legacy:(hb2-[a-z]+):/.exec(questionId)?.[1] ?? null;

/** Loads these courses' past questions; true once they are ready (or could not be loaded). */
export function usePastQuestions(courseIds: readonly string[]) {
  const key = [...new Set(courseIds)].sort().join(',');
  const [readyKey, setReadyKey] = useState(() => (courseIds.every((id) => loaded.has(id)) ? key : null));
  useEffect(() => {
    if (!key) return;
    let live = true;
    Promise.allSettled(key.split(',').map(loadPastQuestions)).then(() => {
      if (live) setReadyKey(key);
    });
    return () => {
      live = false;
    };
  }, [key]);
  return !key || readyKey === key;
}
