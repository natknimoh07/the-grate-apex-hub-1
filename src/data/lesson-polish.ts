// Making a lesson easy to read (owner, 2026-12-07: "do the same formatting for the other physiology
// topics … and all biochemistry topics, including the images and everything").
//
// The lesson files keep the lecture's own wording. When a topic is built, each reading section is
// polished in this order (nothing here changes a fact):
//   1. rewrites     — a paragraph written out again as a list or with **bold** by hand (`POLISH` per topic)
//   2. highlight    — one sentence of the section's teaching, the one to remember, in ==marks==
//   3. bold         — the section's own key words (`terms`) and numbers with units, first use only
//   4. spell out    — short forms get their meaning in brackets the first time (src/data/spell-out.ts)
// A paragraph that already carries marks (**, ==, a list) is never touched by steps 2 and 3.
//
// Per topic: `topics/<topic>/polish.ts` exports `POLISH` (by "<lesson number>.<section index>") and
// `MEANINGS` for the spell-out; `topics/<topic>/index.ts` ends with `withPolish(built, polishChunk)`.
// tests/lesson-polish.test.mjs.
import { lazyChunk } from '@/data/lazy-chunk';
import { isEasyReading } from '@/data/lesson-marks';
import type { LessonChunk } from '@/data/lesson-types';
import { COMMON_MEANINGS, makeSpellOut, type Meanings } from '@/data/spell-out';

export type SectionPolish = {
  /** A teaching paragraph (by index) replaced by new text, e.g. a list. */
  teach?: Record<number, string>;
  /** A lecture paragraph (by index) replaced by new text. */
  paragraphs?: Record<number, string>;
  /** Key words to put in **bold** (first use in the teaching and in the lecture notes). */
  bold?: string[];
  /** [teaching paragraph, sentence] to put in ==highlight== (sentences counted by `splitSentences`). */
  hl?: [number, number];
};

/** Sentences of a paragraph, as [text, separator] pairs joined back by `joinSentences`. */
export function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])(?:\s+)(?=[A-Z“"(*=])/);
}

const marked = (text: string) => /\*\*|==|(^|\n)(- |\d+\. )/.test(text);
/** Bold or a list already there: leave the paragraph's own bold alone (a highlight alone does not stop bold). */
const hasBold = (text: string) => /\*\*|(^|\n)(- |\d+\. )/.test(text);

const UNIT = String.raw`(?:%|mmHg|mmol\/L|mEq\/L|g\/dL|g\/L|kPa|mV|mL|ml|µm|mm|cm|L\b|litres?|seconds?|minutes?|hours?|days?|years?|weeks?|°C)`;
const NUMBER = new RegExp(String.raw`(?<![\w.*=\/-])(\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?\s?${UNIT})(?![\w*])`, 'g');

/**
 * The app counts a numbered list from 1 in every paragraph, so a list that carries on from an earlier
 * paragraph ("3. …" on its own) would show a wrong number. Such a run is written as bullets that keep
 * their own number in bold ("- **3.** …").
 */
export function keepOwnNumbers(text: string): string {
  const lines = text.split('\n');
  let expected = 0;
  let wrong = false;
  for (const line of lines) {
    const m = /^\s*(\d+)[.)]\s+/.exec(line);
    if (m) {
      expected += 1;
      if (Number(m[1]) !== expected) wrong = true;
    } else expected = 0;
  }
  if (!wrong) return text;
  return lines.map((line) => line.replace(/^\s*(\d+)[.)]\s+/, '- **$1.** ')).join('\n');
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** **Bold** for the section's key words and the numbers with units, once each, in a paragraph without marks. */
function boldKeys(text: string, keys: RegExp | null, used: Set<string>): string {
  if (hasBold(text)) return text;
  let out = text;
  if (keys) {
    out = out.replace(keys, (hit: string) => {
      const k = hit.toLowerCase();
      if (used.has(k)) return hit;
      used.add(k);
      return `**${hit}**`;
    });
  }
  let numbers = 0;
  out = out.replace(NUMBER, (hit: string, _g: string, offset: number, whole: string) => {
    const inside = (whole.slice(0, offset).match(/\*\*/g) ?? []).length % 2 === 1;
    if (inside || numbers >= 3) return hit;
    numbers += 1;
    return `**${hit}**`;
  });
  return out;
}

function keyPattern(chunk: LessonChunk, extra: string[] = []): RegExp | null {
  const words = [...extra, ...(chunk.terms ?? []).map((t) => t.term.replace(/\s*\([^)]*\)\s*/g, ' ').trim())]
    .filter((t) => t.length >= 4 && t.length <= 40 && !/[*=]/.test(t))
    .sort((a, b) => b.length - a.length);
  if (!words.length) return null;
  return new RegExp(`(?<![\\w*=-])(${words.map(escape).join('|')})(?![\\w*=-])`, 'i');
}

/** The polish step for one topic: (section, lesson number, section index) → polished section. */
export function makePolish(topicMeanings: Meanings, polish: Record<string, SectionPolish>) {
  const spell = makeSpellOut(topicMeanings);
  return (chunk: LessonChunk, lessonNumber: number, index: number): LessonChunk => {
    const p = polish[`${lessonNumber}.${index}`];
    let teach = chunk.teach ? [...chunk.teach] : undefined;
    let paragraphs = chunk.paragraphs ? [...chunk.paragraphs] : undefined;
    // A section rewritten for easy reading (it has its own headings) already has its lists, bold and highlights.
    const easy = isEasyReading(teach);
    if (p?.teach && teach && !easy) for (const [i, text] of Object.entries(p.teach)) teach[Number(i)] = text;
    if (p?.paragraphs && paragraphs) for (const [i, text] of Object.entries(p.paragraphs)) paragraphs[Number(i)] = text;
    if (p?.hl && teach && !easy) {
      const [pi, si] = p.hl;
      const sentences = splitSentences(teach[pi] ?? '');
      if (teach[pi] && !marked(teach[pi]) && sentences[si]) {
        // Rebuild the paragraph, keeping its original spacing.
        const parts = teach[pi].split(/(?<=[.!?])(\s+)(?=[A-Z“"(*=])/);
        const at = si * 2;
        parts[at] = `==${parts[at]}==`;
        teach[pi] = parts.join('');
      }
    }
    const keys = keyPattern(chunk, p?.bold);
    const usedTeach = new Set<string>();
    const usedNotes = new Set<string>();
    if (teach && !easy) teach = teach.map((t) => boldKeys(keepOwnNumbers(t), keys, usedTeach));
    if (paragraphs) paragraphs = paragraphs.map((t) => boldKeys(keepOwnNumbers(t), keys, usedNotes));
    return spell({ ...chunk, ...(teach ? { teach } : {}), ...(paragraphs ? { paragraphs } : {}) });
  };
}

/** A built topic with every reading section polished (see the top of this file). */
export function withPolish<T extends { topic: { lessons: { chunks: LessonChunk[] }[] } }>(
  built: T,
  polish: (chunk: LessonChunk, lessonNumber: number, index: number) => LessonChunk,
): T {
  return {
    ...built,
    topic: {
      ...built.topic,
      lessons: built.topic.lessons.map((lesson, li) => ({ ...lesson, chunks: lesson.chunks.map((chunk, ci) => lazyChunk(chunk, (c) => polish(c, li + 1, ci))) })),
    },
  };
}

export { COMMON_MEANINGS };
