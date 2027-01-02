// LAMLA mode: the last-minute revision view of a lesson (owner, 2026-12-23; it replaces the lesson
// summary). It is for someone who has not read the lesson (owner), so each section is read first — a
// short explanation and the few lines that matter, in full, with why — and only then tested, the same
// lines with their key words covered ("say it, then tap"). Also how often the section's ideas appear in past questions (most examined
// first) and its tables; then the common confusions. Every line is the lesson's own text. Pure, for
// tests (tests/lamla.test.mjs).
import { alreadySetOut, markSegments, marksToTags, statementsOf, stripMarks } from '@/data/lesson-marks';
import type { Lesson } from '@/data/lesson-types';
import { contentWords, sectionMatcher } from '@/data/learning/section-match';

export type LamlaPoint = {
  /** The line with its key words covered. */
  front: string;
  /** What was covered. */
  answers: string[];
  /** The whole line (with its bold and highlight marks). */
  full: string;
  /** Why it is so, from the section's own explanation (not every line has one). */
  why?: string;
};

/** A table as the lesson pages draw it (cells in the lesson markup). */
export type LamlaTable = { head: string[]; rows: { c: string[] }[] };

export type LamlaSection = {
  index: number;
  title: string;
  asked: number;
  /** A short explanation to read before anything is covered (with its marks). */
  intro: string[];
  points: LamlaPoint[];
  tables: LamlaTable[];
};

export type Lamla = { about: string; sections: LamlaSection[]; confusions: NonNullable<Lesson['confusions']> };

/** What LAMLA mode reads from a lesson, HB1 or HB2. Text carries the marks of data/lesson-marks.ts. */
export type LamlaSource = {
  /** The lesson's big idea, in a sentence or two. */
  about: string;
  sections: { title: string; highlights: string[]; keyPoints: string[]; paragraphs: string[]; explain: string[]; tables: LamlaTable[] }[];
  /** The lesson's own revision lines, not yet put with a section. */
  listed: string[];
  /** Words worth covering: the lesson's key terms. */
  terms: string[];
  confusions: NonNullable<Lesson['confusions']>;
};

const MOST_POINTS = 7;
const BLANK = '_____';

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The tables written in the teaching itself. */
const tablesIn = (texts: readonly string[]) =>
  texts.flatMap((text) => markSegments(text)).flatMap((segment) => (segment.kind === 'table' ? [{ head: segment.head.map((cell) => marksToTags(escapeHtml(cell))), rows: segment.rows.map((row) => ({ c: row.map((cell) => marksToTags(escapeHtml(cell))) })) }] : []));

/** The words a lesson puts in bold: what it wants remembered. */
export const boldWords = (texts: readonly string[]) =>
  texts.flatMap((text) => [...text.matchAll(/\*\*([^*]+)\*\*/g)].map((match) => match[1].replace(/[.,;:]$/, '').trim())).filter((word) => word.length >= 3 && word.length <= 40);

export function lamlaSourceOf(lesson: Lesson): LamlaSource {
  return {
    about: lesson.description,
    sections: lesson.chunks.map((chunk) => ({
      title: chunk.title,
      highlights: [...[...(chunk.teach ?? []), ...(chunk.paragraphs ?? [])].join(' ').matchAll(/==([^=]+)==/g)].map((match) => match[1]).slice(0, 1),
      keyPoints: chunk.keyPoints ?? [],
      paragraphs: chunk.paragraphs ?? chunk.teach ?? [],
      explain: chunk.teach ?? chunk.paragraphs ?? [],
      tables: [...tablesIn(chunk.teach ?? []), ...(chunk.table && !alreadySetOut(chunk.table.rows.map((row) => row[0]), chunk.teach ?? []) ? [{ head: chunk.table.columns.map(escapeHtml), rows: chunk.table.rows.map((row) => ({ c: row.map(escapeHtml) })) }] : [])],
    })),
    listed: [...(lesson.highYield ?? []), ...(lesson.pastFacts ?? []), ...(lesson.summary ?? [])],
    terms: [...boldWords(lesson.chunks.flatMap((chunk) => [...(chunk.teach ?? []), ...(chunk.paragraphs ?? []), ...(chunk.keyPoints ?? [])])), ...lesson.chunks.flatMap((chunk) => (chunk.terms ?? []).map((item) => item.term)), ...lesson.concepts.map((concept) => concept.name)],
    confusions: lesson.confusions ?? [],
  };
}

type Span = { from: number; to: number; rank: number };

/** Small words that are never worth covering on their own. */
const DULL = new Set('because therefore between through without during always usually another which their these those other than would could should where while being about after before under over called known means including'.split(' '));

/**
 * Covers the key words of a line: its bold words, the lesson's terms, its numbers; or a short ending
 * after ":" or "="; or else its most distinctive word. Never half a sentence, and never so much that
 * the line no longer says what it is about.
 */
export function cover(point: string, terms: readonly string[] = [], rarity: (word: string) => number = () => 1): { front: string; answers: string[] } {
  const plain = stripMarks(point);
  const lower = plain.toLowerCase();
  const spans: Span[] = [];
  const add = (from: number, to: number, rank: number) => {
    const length = to - from;
    if (length < 1 || length > 60 || length > plain.length * 0.5) return;
    if (spans.some((span) => from < span.to && to > span.from)) return;
    spans.push({ from, to, rank });
  };
  const find = (words: string, rank: number) => {
    const needle = words.trim().toLowerCase();
    if (needle.length < 2) return;
    const at = lower.indexOf(needle);
    if (at < 0) return;
    const before = lower[at - 1] ?? ' ';
    const after = lower[at + needle.length] ?? ' ';
    // At the very start a word is the line's subject: left showing.
    if (/[a-z0-9]/.test(before) || /[a-z0-9]/.test(after) || at === 0) return;
    add(at, at + needle.length, rank);
  };
  for (const match of point.matchAll(/\*\*([^*]+)\*\*/g)) find(stripMarks(match[1]).replace(/[.,;:]$/, ''), 1);
  for (const term of [...terms].sort((a, b) => b.length - a.length)) if (term.length > 2) find(term, 2);
  for (const match of plain.matchAll(/(?<![\w.])\d+(?:[.,–-]\d+|\s\d{3}(?!\d))*(?!-[A-Za-z])(?:\s?(?:%|mmHg|mL\/min|mL|µm|mm|cm|kg|mg|g\/dL|°C|days?|weeks?|hours?|minutes?|seconds?|years?)(?![a-z]))?(?![A-Za-z])/g)) add(match.index, match.index + match[0].length, 3);

  if (!spans.length) {
    // A short ending: "X: y", "X = y", "X → y".
    const split = /^(.{2,160}?)( = |: | → | — )(.{2,60}?)([.;]?)$/.exec(plain);
    if (split && contentWords(split[1]).length >= 2) add(split[1].length + split[2].length, split[1].length + split[2].length + split[3].length, 4);
  }
  if (!spans.length) {
    // The most distinctive word (rare in the lesson, then long), not the first one.
    const words = [...plain.matchAll(/[A-Za-zα-ωΑ-Ω][\w'’α-ω+-]{3,}/g)].filter((match) => match.index > 0 && !DULL.has(match[0].toLowerCase()));
    const best = words.sort((a, b) => rarity(a[0].toLowerCase()) - rarity(b[0].toLowerCase()) || b[0].length - a[0].length)[0];
    if (best) spans.push({ from: best.index, to: best.index + best[0].length, rank: 5 });
  }
  if (!spans.length) {
    const last = plain.lastIndexOf(' ');
    spans.push({ from: last + 1, to: plain.length, rank: 6 });
  }

  const chosen = spans.sort((a, b) => a.rank - b.rank || a.from - b.from).slice(0, 2).sort((a, b) => a.from - b.from);
  let front = '';
  let end = 0;
  for (const span of chosen) {
    front += plain.slice(end, span.from) + BLANK;
    end = span.to;
  }
  return { front: front + plain.slice(end), answers: chosen.map((span) => plain.slice(span.from, span.to)) };
}

/** Two lines that say the same thing. */
function same(a: string, b: string) {
  const x = contentWords(a);
  const y = new Set(contentWords(b));
  if (!x.length || !y.size) return stripMarks(a) === stripMarks(b);
  return x.filter((word) => y.has(word)).length / Math.min(x.length, y.size) >= 0.8;
}

const sentences = (text: string) =>
  markSegments(text).flatMap((segment) => (segment.kind === 'text' ? segment.text.split(/(?<=[.!?])\s+(?=[A-Z0-9*=])/) : segment.kind === 'qa' ? [] : statementsOf(segment)));

/** A line without its pointers to the source ("(slide 11)"): they are no use to memorise. */
const tidy = (line: string) =>
  line
    .replace(/\s*\([^()]*\bslides?\s*\d[^()]*\)/gi, '')
    .replace(/[;,]?\s*\(?\b(?:AA\d\s)?slides?\s\d+(?:[–-]\d+)?\)?/gi, '')
    .trim();

/** Directions to the reader and notes about the exam or the atlas are not facts to test. */
const NOT_A_FACT = /\bslides?\b|^(?:\*\*)?(?:atlas\b|use the three clues|look for\b|picture after\b|in the labelled picture\b)|past (?:papers?|exams?|questions?) ask|before you tap|tap to reveal/i;

/** A line worth testing: a whole statement, not a lead-in, a fragment or a wall of text. */
function usable(line: string) {
  const plain = stripMarks(line).trim();
  return plain.length >= 20 && plain.length <= 260 && !/[:?]$/.test(plain) && plain.split(/\s+/).length >= 4 && !NOT_A_FACT.test(plain);
}

const BECAUSE = /\b(because|so that|which is why|this is why|that is why|therefore|which means|this means|so the|in order to)\b/i;

/** The sentence of the section's explanation that says why the line is so. */
function whyFor(point: string, explain: readonly string[]): string | undefined {
  const words = contentWords(point);
  let best: string | undefined;
  let score = 1; // at least two words in common
  for (const sentence of explain.flatMap(sentences)) {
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

/** About a minute's reading at most, for all the parts that make a section. */
const INTRO_WORDS = 70;
const INTRO_SENTENCES = 3;

/** The opening of the section's explanation: whole sentences in their own order, so it reads as a story. */
function introOf(explain: readonly string[]): string[] {
  const intro: string[] = [];
  let words = 0;
  for (const sentence of explain.flatMap(sentences)) {
    const line = tidy(sentence);
    const plain = stripMarks(line).trim();
    if (plain.length < 30 || /[:?]$/.test(plain) || NOT_A_FACT.test(plain) || intro.includes(line)) continue;
    const length = plain.split(/\s+/).length;
    if (intro.length && words + length > INTRO_WORDS) break;
    intro.push(line);
    words += length;
    if (intro.length >= INTRO_SENTENCES) break;
  }
  return intro;
}

export function buildLamla(source: LamlaSource, pastTexts: readonly string[] = [], answers: readonly string[] = []): Lamla {
  const input = source.sections;
  const matcher = sectionMatcher(input.map((section) => ({ title: section.title, paragraphs: section.explain, keyPoints: [...section.paragraphs, ...section.keyPoints] })));
  const asked = input.map(() => 0);
  for (const text of pastTexts) if (input.length) asked[matcher.best(text).index] += 1;

  const listed = input.map(() => [] as string[]);
  for (const line of source.listed) if (input.length) listed[matcher.best(line).index].push(line);

  // Words to cover: the lesson's terms and the short right answers of its questions.
  const terms = [...new Set([...source.terms, ...answers.filter((answer) => answer.length <= 40 && answer.split(' ').length <= 4 && !/^(true|false|yes|no|both|neither|all|none)\b/i.test(answer))])];
  const counts = new Map<string, number>();
  for (const section of input) for (const word of section.explain.join(' ').toLowerCase().split(/[^a-z0-9α-ω'’+-]+/)) counts.set(word, (counts.get(word) ?? 0) + 1);
  const rarity = (word: string) => counts.get(word) ?? 1;

  const sections: LamlaSection[] = input.map((section, index) => {
    const lines: string[] = [];
    const add = (raw: string) => {
      const line = tidy(raw);
      if (usable(line) && lines.length < MOST_POINTS && !lines.some((other) => same(other, line))) lines.push(line);
    };
    const whys = new Set<string>();
    listed[index].slice(0, 4).forEach(add);
    section.highlights.forEach(add);
    section.keyPoints.forEach(add);
    listed[index].slice(4).forEach(add);
    // A section with little picked out: its sentences, in order.
    for (const sentence of [...section.paragraphs, ...section.explain].flatMap(sentences)) {
      if (lines.length >= 3) break;
      add(sentence);
    }
    return {
      index,
      title: section.title,
      asked: asked[index],
      intro: introOf(section.explain),
      // The same "why" is given once.
      points: lines.map((full) => {
        const why = whyFor(full, section.explain);
        const said = why !== undefined && whys.has(why);
        if (why) whys.add(why);
        return { full, ...cover(full, terms, rarity), why: said ? undefined : why };
      }),
      tables: section.tables,
    };
  });
  sections.sort((a, b) => b.asked - a.asked || a.index - b.index);
  return { about: source.about, sections: sections.filter((section) => section.points.length || section.tables.length), confusions: source.confusions };
}
