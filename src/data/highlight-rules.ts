// The learner's own highlights in a lesson (owner, 2026-12-30). A highlight is the words themselves with a
// little of the text around them, not a position on the page, so it is found again at any screen size and on
// every page that shows the same words (Read, the section reader, Learn by answering, LAMLA). Pure.

/** `q` the words, `p` / `s` the text just before and after, `o` where they were, `c` the colour (HIGHLIGHTS in note-format.ts; none = the theme's own). */
export type TextHighlight = { q: string; p: string; s: string; o: number; c?: number };
export type LessonHighlights = { at: number; items: TextHighlight[] };
export type AllHighlights = Record<string, LessonHighlights>;
export type Span = { start: number; end: number };

const AROUND = 24;
/** Words this long are recognised by themselves; shorter ones need some of the text around them to match too. */
const LONG_ENOUGH = 30;
const MIN_AROUND = 10;
/** The longest text one highlight may hold. */
export const MAX_HIGHLIGHT = 3000;
/** The account's copy sits in a record read at every sign-in, so it stays small; the device keeps everything. */
const ACCOUNT_CHARACTERS = 60_000;

function sharedEnd(a: string, b: string) {
  let n = 0;
  while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n += 1;
  return n;
}
function sharedStart(a: string, b: string) {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
  return n;
}

/** Where a highlight is in `text` (null when these words are not on this page). */
export function findHighlight(text: string, item: TextHighlight): Span | null {
  if (!item.q) return null;
  const wanted = Math.min(MIN_AROUND, item.p.length + item.s.length);
  let best: { start: number; around: number; away: number } | null = null;
  for (let start = text.indexOf(item.q); start !== -1; start = text.indexOf(item.q, start + 1)) {
    const end = start + item.q.length;
    const around = sharedEnd(text.slice(Math.max(0, start - AROUND), start), item.p) + sharedStart(text.slice(end, end + AROUND), item.s);
    if (item.q.length < LONG_ENOUGH && around < wanted) continue;
    const away = Math.abs(start - item.o);
    if (!best || around > best.around || (around === best.around && away < best.away)) best = { start, around, away };
  }
  return best ? { start: best.start, end: best.start + item.q.length } : null;
}

/** The selected span without the spaces at its ends (null when nothing is left). */
export function trimSpan(text: string, span: Span): Span | null {
  let { start, end } = span;
  while (start < end && /\s/.test(text[start])) start += 1;
  while (end > start && /\s/.test(text[end - 1])) end -= 1;
  return end > start ? { start, end } : null;
}

/** Highlights `span`; highlights it runs into become one with it, and so do those of its colour right beside it. */
export function addHighlight(text: string, items: readonly TextHighlight[], span: Span, c?: number): TextHighlight[] {
  let { start, end } = span;
  const kept: TextHighlight[] = [];
  for (const item of items) {
    const found = findHighlight(text, item);
    if (found && (item.c === c ? found.start <= end && found.end >= start : found.start < end && found.end > start)) {
      start = Math.min(start, found.start);
      end = Math.max(end, found.end);
    } else kept.push(item);
  }
  return [...kept, { q: text.slice(start, end), p: text.slice(Math.max(0, start - AROUND), start), s: text.slice(end, end + AROUND), o: start, ...(c ? { c } : {}) }];
}

/** The highlight that holds all of `span` (a tapped letter, or a selection inside one). */
export function highlightAt(text: string, items: readonly TextHighlight[], span: Span): TextHighlight | undefined {
  return items.find((item) => {
    const found = findHighlight(text, item);
    return found !== null && found.start <= span.start && found.end >= span.end;
  });
}

/** Two copies (device and account) together: for each lesson, the one changed last. */
export function mergeHighlights(a: AllHighlights, b: AllHighlights | undefined): AllHighlights {
  const out = { ...a };
  for (const [lessonId, record] of Object.entries(b ?? {})) {
    if (!record || !Array.isArray(record.items)) continue;
    if (!out[lessonId] || record.at > out[lessonId].at) out[lessonId] = record;
  }
  return out;
}

/** What goes to the account: the lessons highlighted last, up to a fixed size. */
export function accountCopy(all: AllHighlights): AllHighlights {
  const out: AllHighlights = {};
  let size = 0;
  for (const [lessonId, record] of Object.entries(all).sort((a, b) => b[1].at - a[1].at)) {
    size += JSON.stringify(record).length + lessonId.length;
    if (size > ACCOUNT_CHARACTERS) break;
    out[lessonId] = record;
  }
  return out;
}
