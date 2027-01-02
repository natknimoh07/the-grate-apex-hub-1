// Written (short answer and essay) questions from past papers. The learner writes an answer, compares
// it with the model answer and rates themselves; nothing is scored or recorded.

export type WrittenQuestion = {
  /** Never change an id once it is live. */
  id: string;
  /** As printed on the paper. */
  q: string;
  /** The case the question is about, as printed on the paper. */
  story?: string;
  /** A figure printed with the question, under public/. */
  img?: string;
  marks?: number;
  /** The points a good answer makes. */
  answer: string[];
  /** The lesson that teaches it. */
  lesson?: string;
  /** Anything the learner should know about the question or this answer. */
  note?: string;
};

export type WrittenPaper = { id: string; course: string; label: string; about?: string; questions: WrittenQuestion[] };
