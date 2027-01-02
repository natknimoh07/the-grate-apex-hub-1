// For papers set as five true-or-false statements under one stem: the whole question is kept as
// printed and the learner selects all the true statements (never one question per statement).
// Write the options as one string split by "|", and the truth of each as T or F, e.g. 'TFTTF'.
import { note } from './pharm-kit.mjs';

export const T = (stem, statements, truth, why, tp, doubt) => {
  const options = statements.split('|');
  if (truth.length !== options.length) throw new Error(`truth does not match options: ${stem}`);
  const right = [...truth].flatMap((letter, i) => (letter === 'T' ? [i] : []));
  let explanation = doubt ? note(doubt) : why;
  if (!right.length) {
    options.push('None of these');
    right.push(options.length - 1);
    explanation = note(`none of the statements on the paper is true. ${why}`);
  }
  return [stem, options, right[0], explanation, tp, right];
};
