// Which reading section of a lesson a piece of text (a question, a point, a recall prompt) is about:
// shared words, rarer words counting for more. Used to build the Learn parts (guided-parts.ts),
// LAMLA mode (lamla.ts) and "read these sections" after a question round. Pure, for tests.
import { stripMarks } from '@/data/lesson-marks';
import type { LessonChunk } from '@/data/lesson-types';
import type { Question } from '@/data/questions';

const STOP = new Set(
  'the and that with from which this are for its into has have was were will can may not but they their there than then when what how why does also more most less one two three each other such only over under between after before during because about these those them being been both all any out use used called known means following true false statement correct answer option reason assertion'.split(' ')
);

export const contentWords = (text: string): string[] => [
  ...new Set(
    stripMarks(text)
      .toLowerCase()
      .split(/[^a-z0-9α-ω]+/)
      .filter((word) => word.length > 2 && !STOP.has(word))
      .map((word) => (word.length > 4 ? word.replace(/(ies|es|s)$/, '') : word))
  ),
];

/** Everything a section says, as one text. */
export const chunkText = (chunk: LessonChunk): string =>
  [
    chunk.title,
    ...(chunk.paragraphs ?? []),
    ...(chunk.keyPoints ?? []),
    ...(chunk.steps ?? []).flatMap((step) => [step.label, step.detail ?? '']),
    ...(chunk.terms ?? []).flatMap((term) => [term.term, term.meaning]),
    ...(chunk.table ? [...chunk.table.columns, ...chunk.table.rows.flat()] : []),
    ...(chunk.teach ?? []),
  ].join(' ');

export const questionText = (question: Question): string => {
  const answer =
    question.type === 'choice'
      ? question.options[question.answer]
      : question.type === 'multi'
        ? question.answers.map((i) => question.options[i]).join(' ')
        : question.type === 'type'
          ? question.accept[0]
          : question.type === 'order'
            ? question.items.join(' ')
            : question.pairs.map((pair) => `${pair.left} ${pair.right}`).join(' ');
  return `${question.prompt} ${answer} ${question.explanation ?? ''}`;
};

/** A matcher over a lesson's sections: `best(text)` is the index of the closest one (0 if none shares a word). */
export function sectionMatcher(chunks: readonly LessonChunk[]) {
  const sets = chunks.map((chunk) => new Set(contentWords(chunkText(chunk))));
  const used = new Map<string, number>();
  for (const set of sets) for (const word of set) used.set(word, (used.get(word) ?? 0) + 1);
  const weight = (word: string) => Math.log(1 + sets.length / (used.get(word) ?? sets.length));
  return {
    best(text: string): { index: number; score: number } {
      const words = contentWords(text);
      let index = 0;
      let score = 0;
      sets.forEach((set, i) => {
        const total = words.reduce((sum, word) => (set.has(word) ? sum + weight(word) : sum), 0);
        if (total > score) {
          score = total;
          index = i;
        }
      });
      return { index, score };
    },
  };
}
