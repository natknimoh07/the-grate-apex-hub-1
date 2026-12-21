// A compact way to write lessons from a textbook (owner, 2026-12-20: "build them from the textbooks in
// the folder"). A lesson is written as plain data: its sections (key facts + teaching paragraphs +
// questions) and one recall prompt. This file turns that into everything buildTopic needs: lesson
// drafts, concepts (one per section), the quiz bank, the learn-by-answering steps, the teaching text
// (data/teaching/) and the textbook page references (data/textbook-refs/).
import type { LessonChunkKind, LessonTable, SourceReference } from '@/data/lesson-types';
import {
  ask,
  assertionReason,
  learn,
  mcq,
  recall,
  tf,
  type AssertionReasonAnswer,
  type ConceptDraft,
  type InteractiveDraft,
  type LessonDraft,
  type QuestionDraft,
} from '@/data/topics/build';
import type { Teaching } from '@/data/teaching/types';
import type { TextbookNotes } from '@/data/textbook-notes/types';
import type { TextbookPages } from '@/data/textbook-refs/types';

// [question, right answer, three wrong answers, explanation]
export type CMcq = [prompt: string, right: string, wrong: [string, string, string], explanation: string];
// A true/false statement.
export type CTf = { tf: string; a: boolean; e: string };
// An assertion–reason question.
export type CAr = { ar: [assertion: string, reason: string, answer: AssertionReasonAnswer]; e: string };
export type CQuestion = CMcq | CTf | CAr;

export type CSection = {
  title: string;
  kind?: LessonChunkKind;
  facts: string[]; // the key points of the section (shown after the teaching)
  teach: string[]; // 2–6 teaching paragraphs, 80–1200 characters each
  terms?: [term: string, meaning: string][];
  table?: LessonTable;
  key?: string; // the one line for the "learn" card (default: the first fact)
  questions: CQuestion[];
  // Textbook pages that cover the section: [book id in the catalog, printed pages].
  pages?: [sourceId: string, pages: number[]][];
  // What the textbook pages add, in our own words (120–700 characters; shown as "From the textbook").
  note?: string;
};

export type CLesson = {
  title: string;
  description: string;
  objectives: string[];
  minutes?: number;
  highYield: string[];
  confusions?: { confusion: string; clarification: string }[];
  recall: [prompt: string, points: string[]];
  sections: CSection[];
};

// Marks (data/lesson-marks.ts): ==the one line to remember== (the first sentence of the teaching, unless the
// author marked one) and **bold** on the section's key terms (first mention of each).
function marked(section: CSection): string[] {
  const text = [...section.teach];
  if (!text.join('\n').includes('==')) {
    // The first sentence of the first paragraph that has at least 30 characters.
    for (let i = 0; i < text.length; i += 1) {
      const sentence = /[^.!?]{30,}?[.!?](?=\s|$)/.exec(text[i]);
      if (sentence) {
        const lead = sentence[0].length - sentence[0].trimStart().length;
        const start = sentence.index + lead;
        const end = sentence.index + sentence[0].length;
        text[i] = `${text[i].slice(0, start)}==${text[i].slice(start, end)}==${text[i].slice(end)}`;
        break;
      }
    }
  }
  if (!text.join('\n').includes('**')) {
    for (const [term] of section.terms ?? []) {
      const re = new RegExp(`(?<![*=\\w])(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\const slug = (text: string) =>')})(?![*\\w])`, 'i');
      for (let i = 0; i < text.length; i += 1) {
        if (re.test(text[i])) { text[i] = text[i].replace(re, '**$1**'); break; }
      }
    }
  }
  if (!text.join('\n').includes('**')) {
    // No term was found in the text: bold the longest word of the section title that the text uses.
    const words = section.title.split(/[^A-Za-zÀ-ÿ’-]+/).filter((w) => w.length >= 6).sort((x, y) => y.length - x.length);
    for (const word of words) {
      const re = new RegExp(`(?<![*=\\w])(${word})(?![*\\w])`, 'i');
      const at = text.findIndex((t) => re.test(t));
      if (at >= 0) { text[at] = text[at].replace(re, '**$1**'); break; }
    }
  }
  return text;
}

const slug = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

export type Compact = {
  lessons: LessonDraft<string>[];
  concepts: Record<string, ConceptDraft>;
  questions: QuestionDraft<string>[];
  teaching: Teaching;
  textbookPages: TextbookPages;
  notes: TextbookNotes;
};

/**
 * Builds the pieces of lessons numbered from `first` (so new lessons can be added to a topic that
 * already has some). `refs` are the topic's source references (for example the textbook as a whole).
 */
export function compactLessons(topicId: string, first: number, specs: CLesson[], refs: SourceReference[]): Compact {
  const out: Compact = { lessons: [], concepts: {}, questions: [], teaching: {}, textbookPages: {}, notes: {} };

  specs.forEach((spec, lessonIndex) => {
    const number = first + lessonIndex;
    const lessonId = `${topicId}-${number}`;
    const chunkConcepts: string[] = [];
    const questions: QuestionDraft<string>[] = [];
    const steps: InteractiveDraft<string>[] = [];
    out.teaching[lessonId] = {};
    out.textbookPages[lessonId] = {};
    out.notes[lessonId] = {};
    let q = 0;

    spec.sections.forEach((section, index) => {
      const conceptId = `l${number}-${slug(section.title)}`;
      chunkConcepts.push(conceptId);
      out.concepts[conceptId] = {
        lessonId,
        name: section.title,
        category: 'core',
        relevance: 'core',
        sourceRefs: refs,
      };
      out.teaching[lessonId][index] = marked(section);
      if (section.pages?.length) out.textbookPages[lessonId][index] = section.pages;
      if (section.note) out.notes[lessonId][index] = section.note;

      section.questions.forEach((item) => {
        q += 1;
        const id = `q${number}-${String(q).padStart(2, '0')}`;
        if (Array.isArray(item)) {
          questions.push(mcq(id, conceptId, item[0], item[1], [...item[2]], { explanation: item[3] }));
        } else if ('tf' in item) {
          questions.push(tf({ id, conceptId, statement: item.tf, answer: item.a, explanation: item.e }));
        } else {
          questions.push(assertionReason(id, conceptId, item.ar[0], item.ar[1], item.ar[2], item.e));
        }
      });

      steps.push(learn(section.title, [section.key ?? section.facts[0]], { sourceRefs: refs }));
      const first = section.questions.find((item): item is CMcq => Array.isArray(item));
      if (first && index < 4) {
        steps.push(
          ask(mcq(`i${number}-${String(index + 1).padStart(2, '0')}`, conceptId, first[0], first[1], [...first[2]], { explanation: first[3] }))
        );
      }
    });

    const lastConcept = chunkConcepts[chunkConcepts.length - 1];
    steps.push(recall(`r${number}-01`, lastConcept, spec.recall[0], spec.recall[1], refs));
    out.questions.push(...questions);

    out.lessons.push({
      id: lessonId,
      title: spec.title,
      description: spec.description,
      xp: 25,
      estimatedMinutes: spec.minutes ?? 15,
      sourceRefs: refs,
      objectives: spec.objectives,
      highYield: spec.highYield,
      confusions: spec.confusions,
      chunks: spec.sections.map((section) => ({
        title: section.title,
        kind: section.kind ?? 'overview',
        paragraphs: section.facts,
        terms: section.terms?.map(([term, meaning]) => ({ term, meaning })),
        table: section.table,
        sourceRefs: refs,
      })),
      interactive: steps,
    } as LessonDraft<string>);
  });

  return out;
}
