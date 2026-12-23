// Recall, not just recognition (2026-12-23): once a learner has picked a
// question's right answer twice in a row, the spaced sessions ask them to type
// it. Only answers that can be typed fairly (short, one clear thing) qualify.
import type { Question, TypeQuestion } from '@/data/questions';
import { EXTRA_TYPED_ANSWERS } from '@/data/legacy-questions';
import { NOT_TYPED_STEM, OPEN_WHICH, typedAcceptVariants } from '@/data/true-false';

export const TYPED_AFTER_RIGHT = 2;

export function typedForm(question: Question): TypeQuestion | null {
  if (question.type !== 'choice' || question.fixedOrder || question.options.length < 3 || question.image || question.figure) return null;
  const answer = question.options[question.answer];
  const prompt = question.prompt;
  if (!answer || answer.length > 28 || answer.split(/\s+/).length > 4) return null;
  if (/^(true|false|yes|no)$/i.test(answer) || /\b(all|none|both|neither)\b/i.test(answer)) return null;
  if (/\bexcept\b|\bnot\b|which of the following/i.test(prompt) || OPEN_WHICH.test(prompt) || NOT_TYPED_STEM.test(prompt) || prompt.includes('____')) return null;
  return {
    ...question,
    id: `${question.id}:type`,
    type: 'type',
    accept: [...typedAcceptVariants(answer), ...(EXTRA_TYPED_ANSWERS[question.id] ?? [])],
    label: 'Type the answer',
    reviewEligible: false,
  } as TypeQuestion;
}
