// Formatting in lesson notes (owner, 2027-01-02: bold, italic, underline, font, size, highlighter, letter
// colour, bullets and numbers, undo and redo). Pure, checked by tests/note-format.test.mjs.
//
// A note stays plain text (`text`), so searching, sharing and older copies of the app keep working. The
// formatting is a list of spans over that text. Bullets and numbers are part of the text itself
// ("• item", "1. item").

/** b bold, i italic, u underline, z size (none = BASE_SIZE), f font, h highlighter, c letter colour (numbers into the lists below). */
export type Marks = { b?: 1; i?: 1; u?: 1; z?: number; f?: number; h?: number; c?: number };
/** start, end, marks. Sorted, never overlapping. */
export type Span = [number, number, Marks];
export type Rich = { text: string; spans: Span[] };

export const BASE_SIZE = 14;
export const SIZES = [12, 14, 16, 18, 21, 24, 28] as const;
/** The sizes offered by name in the size list; − and + go through all of SIZES. */
export const SIZE_CHOICES = [12, 14, 18, 24] as const;

/** 0 is the app's own letters. The others are files in public/fonts (licences beside them). */
export const NOTE_FONTS = [
  { name: 'Clean', family: '' },
  { name: 'Book', family: '"Notes Book", Georgia, serif' },
  { name: 'Handwriting', family: '"Notes Hand", "Comic Sans MS", cursive' },
  { name: 'Typewriter', family: '"Notes Type", "Courier New", monospace' },
] as const;

/** The same five on every theme, like a real marker: the words on them are always dark. */
export const HIGHLIGHTS = [
  { name: 'Yellow', color: '#FFE066' },
  { name: 'Green', color: '#A8EBB0' },
  { name: 'Pink', color: '#FFB8D2' },
  { name: 'Blue', color: '#A9D8FF' },
  { name: 'Orange', color: '#FFCB94' },
] as const;
export const ON_HIGHLIGHT = '#14193A';

/** Letter colours; `dark` is used on dark themes, where the first would be hard to read. */
export const LETTERS = [
  { name: 'Red', light: '#C41E2A', dark: '#FF8A8F' },
  { name: 'Green', light: '#0F7034', dark: '#6FDC93' },
  { name: 'Blue', light: '#1242C4', dark: '#8FB4FF' },
  { name: 'Purple', light: '#7A28B3', dark: '#D2A0FF' },
] as const;

const KEYS = ['b', 'i', 'u', 'z', 'f', 'h', 'c'] as const;
const sameMarks = (a: Marks, b: Marks) => KEYS.every((key) => a[key] === b[key]);
const isPlain = (marks: Marks) => KEYS.every((key) => marks[key] === undefined);

/** Only marks this app knows; the rest may come from someone else's app. */
function knownMarks(value: unknown): Marks {
  const v = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const out: Marks = {};
  for (const key of ['b', 'i', 'u'] as const) if (v[key] === 1) out[key] = 1;
  const pick = (key: 'f' | 'h' | 'c', most: number) => {
    const n = v[key];
    if (typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= most) out[key] = n;
  };
  pick('f', NOTE_FONTS.length - 1);
  pick('h', HIGHLIGHTS.length);
  pick('c', LETTERS.length);
  if ((SIZES as readonly unknown[]).includes(v.z) && v.z !== BASE_SIZE) out.z = v.z as number;
  return out;
}

/** Inside the text, in order, equal neighbours joined. Earlier spans win where two overlap. */
export function tidy(text: string, spans: readonly Span[]): Span[] {
  const out: Span[] = [];
  for (const [from, to, marks] of [...spans].sort((a, b) => a[0] - b[0])) {
    const last = out[out.length - 1];
    const start = Math.max(from, last ? last[1] : 0, 0);
    const end = Math.min(to, text.length);
    if (end <= start || isPlain(marks)) continue;
    if (last && last[1] === start && sameMarks(last[2], marks)) last[1] = end;
    else out.push([start, end, marks]);
  }
  return out;
}

/** The text in pieces, each with its marks; together they are the whole of `start`–`end`. */
export function pieces({ text, spans }: Rich, start = 0, end = text.length): { start: number; text: string; marks: Marks }[] {
  const out: { start: number; text: string; marks: Marks }[] = [];
  const add = (from: number, to: number, marks: Marks) => { if (to > from) out.push({ start: from, text: text.slice(from, to), marks }); };
  let at = start;
  for (const [from, to, marks] of spans) {
    if (to <= at) continue;
    if (from >= end) break;
    add(at, Math.max(at, from), {});
    add(Math.max(at, from), Math.min(to, end), marks);
    at = Math.min(to, end);
  }
  add(at, end, {});
  return out;
}

/** What all the selected letters share: what the toolbar shows as on. Line ends do not count. */
export function marksOf(rich: Rich, start: number, end: number): Marks {
  const seen = pieces(rich, start, end).filter((piece) => piece.text.trim());
  if (!seen.length) return {};
  const out: Marks = { ...seen[0].marks };
  for (const { marks } of seen) for (const key of KEYS) if (marks[key] !== out[key]) delete out[key];
  return out;
}

/** Sets marks on the selected letters; an undefined value takes that mark away. */
export function applyMarks(rich: Rich, start: number, end: number, change: Marks): Rich {
  const inside = pieces(rich, start, end).map((piece): Span => {
    const marks = { ...piece.marks, ...change };
    for (const key of KEYS) if (marks[key] === undefined) delete marks[key];
    return [piece.start, piece.start + piece.text.length, marks];
  });
  return { text: rich.text, spans: tidy(rich.text, [...cut(rich.spans, 0, start), ...inside, ...cut(rich.spans, end, rich.text.length)]) };
}

const cut = (spans: readonly Span[], from: number, to: number): Span[] =>
  spans.flatMap(([a, b, marks]): Span[] => (Math.min(b, to) > Math.max(a, from) ? [[Math.max(a, from), Math.min(b, to), marks]] : []));

/** One size up or down for the selection, from the size of its first letter. */
export function nextSize(now: number, up: boolean): number {
  const list = up ? SIZES.filter((size) => size > now) : SIZES.filter((size) => size < now).reverse();
  return list[0] ?? now;
}

/** Puts `insert` in place of `start`–`end`. New letters look like the ones before them, but a highlighter stops where it was put. */
export function replace(rich: Rich, start: number, end: number, insert: string): Rich {
  const text = rich.text.slice(0, start) + insert + rich.text.slice(end);
  const [, until, look] = rich.spans.find(([a, b]) => a < start && b >= start) ?? [0, 0, {}];
  const before = { ...look };
  if (until === start) delete before.h;
  const moved = cut(rich.spans, end, rich.text.length).map(([a, b, marks]): Span => [a - end + start + insert.length, b - end + start + insert.length, marks]);
  const fresh: Span[] = insert ? [[start, start + insert.length, before]] : [];
  return { text, spans: tidy(text, [...cut(rich.spans, 0, start), ...fresh, ...moved]) };
}

export function slice(rich: Rich, start: number, end: number): Rich {
  return { text: rich.text.slice(start, end), spans: cut(rich.spans, start, end).map(([a, b, marks]): Span => [a - start, b - start, marks]) };
}

/** Without the empty space around it. */
export function trimRich(rich: Rich): Rich {
  const start = rich.text.length - rich.text.trimStart().length;
  return slice(rich, start, Math.max(start, rich.text.trimEnd().length));
}

export function join(a: Rich, between: string, b: Rich): Rich {
  const move = a.text.length + between.length;
  const text = a.text + between + b.text;
  return { text, spans: tidy(text, [...a.spans, ...b.spans.map(([from, to, marks]): Span => [from + move, to + move, marks])]) };
}

// ── Bullets and numbers ──────────────────────────────────────────────

export type ListKind = 'bullet' | 'number';
const BULLET = '• ';
const ITEM = /^(?:(•) |(\d{1,3})\. )/;

/** The bullet or number a line starts with. */
export function listItem(line: string): { kind: ListKind; prefix: string; n: number } | null {
  const found = ITEM.exec(line);
  return found ? { kind: found[1] ? 'bullet' : 'number', prefix: found[0], n: Number(found[2] ?? 0) } : null;
}

export type Edit = { rich: Rich; start: number; end: number };

const lineStart = (text: string, at: number) => text.lastIndexOf('\n', at - 1) + 1;
const lineEnd = (text: string, at: number) => { const end = text.indexOf('\n', at); return end < 0 ? text.length : end; };

/** Swaps the start of the line at `at`, and keeps the selection on the same words. */
function setPrefix(edit: Edit, at: number, old: string, next: string): Edit {
  if (old === next) return edit;
  const move = (place: number) => (place >= at + old.length ? place + next.length - old.length : Math.min(place, at + next.length));
  const gone = replace(edit.rich, at, at + old.length, '');
  // Bullets and numbers themselves are plain: a highlighter starts at the words.
  const text = gone.text.slice(0, at) + next + gone.text.slice(at);
  const spans = tidy(text, [...cut(gone.spans, 0, at), ...cut(gone.spans, at, gone.text.length).map(([a, b, marks]): Span => [a + next.length, b + next.length, marks])]);
  return { rich: { text, spans }, start: move(edit.start), end: move(edit.end) };
}

/** Counts a numbered list again, from the line at `at` on. */
function renumber(edit: Edit, at: number): Edit {
  let out = edit;
  let from = lineStart(out.rich.text, at);
  let n = listItem(out.rich.text.slice(from))?.n ?? 0;
  if (!n) return out;
  for (;;) {
    from = lineEnd(out.rich.text, from) + 1;
    if (from > out.rich.text.length) return out;
    const item = listItem(out.rich.text.slice(from, lineEnd(out.rich.text, from)));
    if (item?.kind !== 'number') return out;
    n += 1;
    out = setPrefix(out, from, item.prefix, `${n}. `);
  }
}

/** Makes the selected lines a list, or plain lines again when all of them are one already. */
export function toggleList(rich: Rich, start: number, end: number, kind: ListKind): Edit {
  const first = lineStart(rich.text, start);
  const last = Math.max(first, end > start && rich.text[end - 1] === '\n' ? end - 1 : end);
  const starts: number[] = [];
  for (let at = first; at <= last; at = lineEnd(rich.text, at) + 1) starts.push(at);
  const lines = starts.map((at) => ({ at, line: rich.text.slice(at, lineEnd(rich.text, at)) }));
  const used = lines.length > 1 ? lines.filter(({ line }) => line.trim()) : lines;
  const off = used.length > 0 && used.every(({ line }) => listItem(line)?.kind === kind);
  const above = first > 0 ? listItem(rich.text.slice(lineStart(rich.text, first - 1), first - 1)) : null;
  const from = kind === 'number' && above?.kind === 'number' ? above.n + 1 : 1;
  let out: Edit = { rich, start, end };
  // From the last line up, so the places of the lines above stay right.
  for (let i = used.length - 1; i >= 0; i -= 1) {
    const { at, line } = used[i];
    out = setPrefix(out, at, listItem(line)?.prefix ?? '', off ? '' : kind === 'bullet' ? BULLET : `${from + i}. `);
  }
  if (kind === 'number' && !off && used.length) out = renumber(out, used[0].at);
  return out;
}

/** Enter: a new line, which goes on with the list. Enter on an empty item ends the list. */
export function enter(rich: Rich, start: number, end: number): Edit {
  const from = lineStart(rich.text, start);
  const line = rich.text.slice(from, lineEnd(rich.text, start));
  const item = listItem(line);
  if (item && start === end && line.trim() === item.prefix.trim()) {
    return { ...setPrefix({ rich, start, end }, from, item.prefix, '') };
  }
  if (!item || start < from + item.prefix.length) {
    return { rich: replace(rich, start, end, '\n'), start: start + 1, end: start + 1 };
  }
  const next = item.kind === 'bullet' ? BULLET : `${item.n + 1}. `;
  const split = replace(rich, start, end, '\n');
  const made = setPrefix({ rich: split, start: start + 1, end: start + 1 }, start + 1, '', next);
  return item.kind === 'number' ? renumber(made, start + 1) : made;
}

/** "- " or "* " typed at the start of a line becomes a bullet. */
export function typedList(rich: Rich, at: number): Edit | null {
  const from = lineStart(rich.text, at);
  if (at !== from + 2 || !/^[-*] $/.test(rich.text.slice(from, at))) return null;
  return setPrefix({ rich, start: at, end: at }, from, rich.text.slice(from, at), BULLET);
}

// ── Keeping it ───────────────────────────────────────────────────────

/** More than any real note needs; past it a note is saved without its formatting, never without its words. */
export const MAX_FORMAT = 60_000;

/** `n` is the length of the text it was made for: an older app may have changed the words without it. */
export type SavedFormat = { n: number; s: Span[] };

export function packFormat(rich: Rich): SavedFormat | undefined {
  const s = tidy(rich.text, rich.spans);
  const saved = { n: rich.text.length, s };
  return s.length && JSON.stringify(saved).length <= MAX_FORMAT ? saved : undefined;
}

/** The spans saved for this text; none when they were made for other words, or are not readable. */
export function readFormat(text: string, value: unknown): Span[] {
  const saved = value as Partial<SavedFormat> | null | undefined;
  if (!saved || typeof saved !== 'object' || saved.n !== text.length || !Array.isArray(saved.s)) return [];
  return tidy(text, saved.s.slice(0, 5000).flatMap((span): Span[] =>
    Array.isArray(span) && Number.isInteger(span[0]) && Number.isInteger(span[1]) ? [[span[0], span[1], knownMarks(span[2])]] : []));
}
