// The learner's lessons as readiness rows (data/learning/readiness.ts), from the
// memory model (HB2 concepts) and the HB1 lesson ideas.
import { publishedTopics, getCourseInfo } from '@/data/curriculum';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import type { ConceptMemory, MemoryModel } from '@/data/learning/memory';
import type { ReadinessRow } from '@/data/learning/readiness';
import type { MemoryState } from '@/data/learning/scheduler';
import { legacyCourse } from '@/data/legacy-study';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';

function lessonState(list: readonly ConceptMemory[]): MemoryState {
  if (list.length === 0) return 'new';
  for (const state of ['struggling', 'learning', 'remembered', 'mastered'] as const) {
    if (list.some((concept) => concept.state === state)) return state;
  }
  return 'new';
}

export function hb2ReadinessRows(memory: MemoryModel): ReadinessRow[] {
  const past = new Map<string, number>();
  for (const lessons of Object.values(PAST_QUESTION_LESSONS)) {
    for (const [lessonId, ids] of Object.entries(lessons)) past.set(lessonId, ids.split(' ').length);
  }
  const rows: ReadinessRow[] = [];
  for (const topic of publishedTopics) {
    for (const lesson of topic.lessons) {
      const concepts = lesson.concepts.filter((concept) => concept.relevance !== 'needs-review');
      const known = concepts.map((concept) => memory.concepts.get(`${topic.id}/${concept.id}`)).filter((c): c is ConceptMemory => Boolean(c));
      rows.push({
        lessonId: lesson.id,
        title: lesson.title,
        course: getCourseInfo(topic.courseId)?.title ?? topic.title,
        past: past.get(lesson.id) ?? 0,
        mastery: concepts.length ? known.reduce((sum, concept) => sum + concept.mastery, 0) / concepts.length : 0,
        state: lessonState(known),
        due: known.some((concept) => concept.due),
      });
    }
  }
  return rows;
}

export function hb1ReadinessRows(ideas: ReadonlyMap<string, ConceptMemory>): ReadinessRow[] {
  return Object.entries(HB1_IDEAS).map(([lessonId, [course, title, past]]) => {
    const idea = ideas.get(lessonId);
    return {
      lessonId,
      title,
      course: legacyCourse(course)?.name ?? course,
      past,
      mastery: idea?.mastery ?? 0,
      state: idea?.state ?? 'new',
      due: idea?.due ?? false,
    };
  });
}
