import type { Lesson } from '@/data/lesson-types';
import { ANATOMY_FACTS, ANATOMY_SKIPS } from '@/data/past-facts/anatomy';
import { BIOCHEMISTRY_FACTS, BIOCHEMISTRY_SKIPS } from '@/data/past-facts/biochemistry';
import { PHYSIOLOGY_FACTS, PHYSIOLOGY_SKIPS } from '@/data/past-facts/physiology';
import type { PastFact, PastFactsByLesson, PastSkips } from '@/data/past-facts/types';

export type { PastFact, PastFactsByLesson, PastSkips } from '@/data/past-facts/types';

/** Every "Asked in past papers" statement, by lesson id. */
export const PAST_FACTS: PastFactsByLesson = { ...BIOCHEMISTRY_FACTS, ...ANATOMY_FACTS, ...PHYSIOLOGY_FACTS };

/** Past questions that are deliberately not taught, with the reason. */
export const PAST_SKIPS: PastSkips = { ...BIOCHEMISTRY_SKIPS, ...ANATOMY_SKIPS, ...PHYSIOLOGY_SKIPS };

export function pastFactQuestionIds(fact: PastFact): string[] {
  return fact.q.split(/\s+/).filter(Boolean);
}

/** Puts each lesson's statements on the lesson (`lesson.pastFacts`), once, when the topics are built. */
export function applyPastFacts(built: readonly { topic: { lessons: Lesson[] } }[]): void {
  for (const { topic } of built) {
    for (const lesson of topic.lessons) {
      const facts = PAST_FACTS[lesson.id];
      if (facts?.length) lesson.pastFacts = facts.map((f) => f.t);
    }
  }
}
