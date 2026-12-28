// What follows the friends' questions full screen (components/social/question-reel.tsx): the questions
// this learner got wrong while studying (owner, 2026-12-28) and has not got right since. Multiple choice
// only, because they are answered with one tap.
import { conceptKeyForItem, getQuestion } from '@/data/curriculum';
import { askableBankQuestion, isBankTopic } from '@/data/learning/bank-ideas';
import type { ConceptMemory } from '@/data/learning/memory';
import { currentMemoryModel } from '@/data/learning/state';
import { nowMs } from '@/data/learning/time';
import { loadPastQuestions } from '@/data/past-questions';
import { ensureQuestionHistoryLoaded, getQuestionHistory } from '@/data/question-history';
import { REVIEWS_MAX, wrongToReview } from '@/data/question-reel-rules';
import type { ChoiceQuestion } from '@/data/questions';
import { canStump } from '@/data/stumps';

export async function reviewReel({ bankIdeas, skip }: {
  bankIdeas: ReadonlyMap<string, ConceptMemory>;
  /** Questions already shown in this opening. */
  skip: ReadonlySet<string>;
}): Promise<ChoiceQuestion[]> {
  await ensureQuestionHistoryLoaded();
  // HB1 questions are only known once their course's bank is loaded.
  const courses = new Set(getQuestionHistory().filter((item) => !item.correct && isBankTopic(item.topicId)).map((item) => item.topicId.slice('hb1:'.length)));
  await Promise.all([...courses].map((course) => loadPastQuestions(course).catch(() => null)));

  const model = currentMemoryModel(nowMs());
  const isDue = (id: string) => {
    const question = getQuestion(id);
    const idea = isBankTopic(question?.topicId ?? '') ? bankIdeas.get(`hb1:${question?.lessonId}`) : model.concepts.get(conceptKeyForItem(id) ?? '');
    return Boolean(idea?.due);
  };
  const found: ChoiceQuestion[] = [];
  for (const id of wrongToReview(model.questions.values(), isDue)) {
    const question = getQuestion(id);
    if (!question || skip.has(id) || !canStump(question) || question.usage === 'learn' || question.reviewEligible === false) continue;
    if (isBankTopic(question.topicId ?? '') && !askableBankQuestion(question)) continue;
    found.push(question);
    if (found.length === REVIEWS_MAX) break;
  }
  return found;
}
