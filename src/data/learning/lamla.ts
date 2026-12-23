// LAMLA mode: the last-minute revision view of a lesson (owner, 2026-12-23; it replaces the lesson
// summary). For each section: the few lines that matter, each with its answer covered ("say it, then
// tap"), one line of why, how often the section's ideas appear in past questions (most examined
// first) and its table; then the common confusions. Every line is the lesson's own text. Pure, for
// tests (tests/lamla.test.mjs).
import { markSegments, stripMarks } from '@/data/lesson-marks';
import type { Lesson, LessonChunk, LessonTable } from '@/data/lesson-types';
import { contentWords, sectionMatcher } from '@/data/learning/section-match';

export type LamlaPoint = {
  /** The line with its answer covered. */
  front: string;
  /** The whole line (with its bold and highlight marks). */
  full: string;
  /** Why it is so, from the section's own explanation (not every line has one). */
  why?: string;
};

export type LamlaSection = { index: number; title: string; asked: number; points: LamlaPoint[]; table?: LessonTable };

export type Lamla = { minutes: number; sections: LamlaSection[]; confusions: NonNullable<Lesson['confusions']> };

const MOST_POINTS = 7;
const BLANK = '_____';

/** Covers the answer in a line: what follows ":" / "=" / "→", else the bold words, else the numbers, else the second half. */
export function cover(point: string): string {
  const plain = stripMarks(point);
  const split = /^(.{2,80}?)( = |: | — | → )(.{3,})$/.exec(plain);
  if (split) return `${split[1]}${split[2]}${BLANK}`;
  let bold = 0;
  const blanked = point.replace(/\*\*([^*]+)\*\*/g, (whole, words) => (bold++ < 3 ? BLANK : words));
  if (bold && contentWords(blanked.replace(/_+/g, '')).length >= 2) return stripMarks(blanked);
  let numbers = 0;
  const unnumbered = plain.replace(/\b\d+(?:[.,–-]\d+)*(?:\s?(?:%|mmHg|mL(?:\/min)?|µm|mm|cm|days?|weeks?|hours?))?/g, (number) => (numbers++ < 3 ? BLANK : number));
  if (numbers) return unnumbered;
  const words = plain.split(' ');
  return `${words.slice(0, Math.ceil(words.length / 2)).join(' ')} ${BLANK}`;
}

/** Two lines that say the same thing. */
function same(a: string, b: string) {
  const x = contentWords(a);
  const y = new Set(contentWords(b));
  if (!x.length || !y.size) return stripMarks(a) === stripMarks(b);
  return x.filter((word) => y.has(word)).length / Math.min(x.length, y.size) >= 0.8;
}

const sentences = (text: string) =>
  markSegments(text).flatMap((segment) => (segment.kind === 'list' ? segment.items : segment.text.split(/(?<=[.!?])\s+(?=[A-Z0-9*=])/)));

const BECAUSE = /\b(because|so that|which is why|this is why|that is why|therefore|which means|this means|so the|so that|in order to)\b/i;

/** The sentence of the section's explanation that says why the line is so. */
function whyFor(point: string, chunk: LessonChunk): string | undefined {
  const words = contentWords(point);
  let best: string | undefined;
  let score = 1; // at least two words in common
  for (const sentence of (chunk.teach ?? chunk.paragraphs ?? []).flatMap(sentences)) {
    const plain = stripMarks(sentence);
    if (!BECAUSE.test(plain) || plain.length > 240 || same(point, plain)) continue;
    const set = new Set(contentWords(plain));
    const shared = words.filter((word) => set.has(word)).length;
    if (shared > score) {
      score = shared;
      best = plain;
    }
  }
  return best;
}

export function buildLamla(lesson: Lesson, pastTexts: readonly string[] = []): Lamla {
  const chunks = lesson.chunks;
  const matcher = sectionMatcher(chunks);
  const asked = chunks.map(() => 0);
  for (const text of pastTexts) if (chunks.length) asked[matcher.best(text).index] += 1;

  // The lesson's own revision lines, each put with the section it belongs to.
  const listed = chunks.map(() => [] as string[]);
  for (const line of [...(lesson.highYield ?? []), ...(lesson.pastFacts ?? []), ...(lesson.summary ?? [])]) {
    if (chunks.length) listed[matcher.best(line).index].push(line);
  }

  const sections: LamlaSection[] = chunks.map((chunk, index) => {
    const highlight = /==([^=]+)==/.exec([...(chunk.teach ?? []), ...(chunk.paragraphs ?? [])].join(' '))?.[1];
    const lines: string[] = [];
    const add = (line: string) => {
      if (stripMarks(line).trim() && lines.length < MOST_POINTS && !lines.some((other) => same(other, line))) lines.push(line);
    };
    listed[index].slice(0, 4).forEach(add);
    if (highlight) add(highlight);
    (chunk.keyPoints ?? []).forEach(add);
    listed[index].slice(4).forEach(add);
    // A section with little picked out: its opening sentences.
    for (const paragraph of chunk.paragraphs ?? chunk.teach ?? []) {
      if (lines.length >= 3) break;
      const [first] = sentences(paragraph);
      if (first) add(first);
    }
    return {
      index,
      title: chunk.title,
      asked: asked[index],
      points: lines.map((full) => ({ full, front: cover(full), why: whyFor(full, chunk) })),
      table: chunk.table,
    };
  });
  sections.sort((a, b) => b.asked - a.asked || a.index - b.index);

  const lines = sections.reduce((total, section) => total + section.points.length, 0);
  const confusions = lesson.confusions ?? [];
  // About 15 seconds a line, 20 a confusion, and 3 minutes for the five questions.
  return { minutes: Math.max(3, Math.round((lines * 15 + confusions.length * 20 + 180) / 60)), sections, confusions };
}
