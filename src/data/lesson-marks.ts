// Bold, italics, highlights, bullets and numbers in lesson text (owner, 2026-11-17: "add bullets and
// numbering in the lessons as well as highlighting [and] italicising important stuff, so when the
// user is reading they are able to identify the key points … more easily").
//
// Written in a lesson's text (teaching paragraphs, lecture paragraphs, key points) as:
//   **bold**         a key term or number
//   *italic*         a contrast or emphasis ("*not*", "*before*")
//   ==highlight==    the one line to remember in a section
//   "\n- item"       a bulleted list (one item per line)
//   "\n1. item"      a numbered list (the numbers are counted for you)
// The shapes of a page that is easy to read (owner, 2027-01-02: "the words are so clumped together … you
// skip important information"), one line each, chosen by what the lesson says there:
//   "### Title"                        a small heading
//   "| a | b |"                        a table (the first line is its head)
//   ">> A" ">> (then) B :: note || C"  a flow chart: "(words)" on the arrow, "||" side by side, "::" a note
//   ":: Title | fact | fact"           a card (two or more in a row)
//   "?? Question" then "=> Answer"     questions and answers
//   "@@ Key word | fact"               the section in short: key word at the left, fact at the right
//   "!! text"                          the thing to remember, or the trap
// Lines before or after a list are ordinary text. Text without marks is shown as before, so topics
// that have no marks are unchanged. Pure, for tests (tests/lesson-marks.test.mjs).

/** One step of a flow chart: what stands side by side at that step, and the words on the arrow into it. */
export type FlowStep = { label?: string; boxes: { title: string; detail?: string }[] };

export type MarkSegment =
  | { kind: 'text'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'heading'; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'flow'; steps: FlowStep[] }
  | { kind: 'cards'; cards: { title: string; lines: string[] }[] }
  | { kind: 'qa'; items: { q: string; a: string[] }[] }
  | { kind: 'keys'; rows: { key: string; fact: string }[] }
  | { kind: 'remember'; text: string };

const BULLET = /^-\s+(.*)$/;
const NUMBERED = /^\d+[.)]\s+(.*)$/;
const ROW = /^\|(.+)\|$/;
const cellsOf = (text: string) => text.split('|').map((cell) => cell.trim());

function flowStep(text: string): FlowStep {
  const arrow = /^\(((?:[^()]|\([^()]*\))+)\)\s+(.*)$/.exec(text);
  const boxes = (arrow?.[2] ?? text).split('||').map((box) => {
    const [title, ...detail] = box.split('::').map((part) => part.trim());
    return detail.length ? { title, detail: detail.join(' ') } : { title };
  });
  return arrow ? { label: arrow[1].trim(), boxes } : { boxes };
}

/**
 * No semicolons on a lesson page (owner, 2027-01-02): each part becomes its own sentence, and inside
 * brackets a comma is enough. Used for Easy reading (data/easy-reading/).
 */
export function plainStops(text: string): string {
  if (!text.includes(';')) return text;
  let depth = 0;
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '(') depth += 1;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch !== ';' || !/^;[*=]*\s/.test(text.slice(i, i + 5))) { out += ch; continue; }
    if (depth) { out += ','; continue; }
    out += '.';
    // The next sentence starts with a capital, unless its first word is a symbol like pH or mRNA.
    const next = /^([*=]*\s+[*=]*(?:and |but )?)([a-z])([a-z]*[ ,.:’'-]|[a-z]+$)/.exec(text.slice(i + 1));
    if (next) {
      const lead = next[1].replace(/and |but /, (word) => word[0].toUpperCase() + word.slice(1));
      out += lead + (lead === next[1] ? next[2].toUpperCase() : next[2]);
      i += next[1].length + 1;
    }
  }
  return out;
}

/** Splits a paragraph into its pieces: "Two reasons:\n1. a\n2. b" → text, then a numbered list. */
export function markSegments(text: string): MarkSegment[] {
  const out: MarkSegment[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const last = out[out.length - 1];
    const sign = line.slice(0, line.indexOf(' ') < 0 ? line.length : line.indexOf(' '));
    const rest = line.slice(sign.length).trim();
    const row = ROW.exec(line);
    const bullet = BULLET.exec(line);
    const numbered = NUMBERED.exec(line);
    if (sign === '###') out.push({ kind: 'heading', text: rest });
    else if (sign === '!!') out.push({ kind: 'remember', text: rest });
    else if (sign === '>>') {
      if (last?.kind === 'flow') last.steps.push(flowStep(rest));
      else out.push({ kind: 'flow', steps: [flowStep(rest)] });
    } else if (sign === '::') {
      const [title, ...lines] = cellsOf(rest);
      if (last?.kind === 'cards') last.cards.push({ title, lines });
      else out.push({ kind: 'cards', cards: [{ title, lines }] });
    } else if (sign === '??') {
      if (last?.kind === 'qa') last.items.push({ q: rest, a: [] });
      else out.push({ kind: 'qa', items: [{ q: rest, a: [] }] });
    } else if (sign === '=>' && last?.kind === 'qa') last.items[last.items.length - 1].a.push(rest);
    else if (sign === '@@') {
      const [key, ...fact] = cellsOf(rest);
      if (last?.kind === 'keys') last.rows.push({ key, fact: fact.join(' ') });
      else out.push({ kind: 'keys', rows: [{ key, fact: fact.join(' ') }] });
    } else if (row) {
      const cells = cellsOf(row[1]);
      if (last?.kind === 'table') last.rows.push(cells);
      else out.push({ kind: 'table', head: cells, rows: [] });
    } else if (bullet || numbered) {
      const item = (bullet ?? numbered)![1].trim();
      const ordered = !bullet;
      if (last?.kind === 'list' && last.ordered === ordered) last.items.push(item);
      else out.push({ kind: 'list', ordered, items: [item] });
    } else if (last?.kind === 'text') last.text = `${last.text} ${line}`;
    else out.push({ kind: 'text', text: line });
  }
  return out;
}

const ended = (text: string) => (/[.?!:)”’]$/.test(text.replace(/\*\*|==|\*/g, '')) ? text : `${text}.`);

/** Every separate statement of a piece, each readable on its own ("Mast cell: It releases histamine."). Headings are not statements. */
export function statementsOf(segment: MarkSegment): string[] {
  switch (segment.kind) {
    case 'heading': return [];
    case 'text': return [segment.text];
    case 'remember': return [segment.text];
    case 'list': return segment.items;
    case 'table': return segment.rows.map(([first, ...rest]) => {
      const named = rest.length > 1;
      const cells = rest.map((cell, i) => (cell && named && segment.head[i + 1] ? `${segment.head[i + 1]}, ${cell}` : cell)).filter(Boolean);
      return ended(`${first}: ${cells.map(ended).join(' ')}`.trim());
    });
    case 'flow': return segment.steps.map(({ label, boxes }) => ended([label ? `${label}:` : '', boxes.map(({ title, detail }) => (detail ? `${title} (${detail})` : title)).join(', ')].filter(Boolean).join(' ')));
    case 'cards': return segment.cards.map(({ title, lines }) => `${title}: ${lines.map(ended).join(' ')}`);
    case 'qa': return segment.items.map(({ q, a }) => `${q} ${a.map(ended).join(' ')}`);
    case 'keys': return segment.rows.map(({ key, fact }) => ended(`${key}: ${fact}`));
  }
}

/** Every separate bit of writing in a piece, for checking its marks. */
function writingIn(segment: MarkSegment): string[] {
  switch (segment.kind) {
    case 'heading': case 'text': case 'remember': return [segment.text];
    case 'list': return segment.items;
    case 'table': return [...segment.head.slice(1), ...segment.rows.flat().filter(Boolean)];
    case 'flow': return segment.steps.flatMap(({ boxes }) => boxes.flatMap(({ title, detail }) => (detail === undefined ? [title] : [title, detail])));
    case 'cards': return segment.cards.flatMap(({ title, lines }) => [title, ...(lines.length ? lines : [''])]);
    case 'qa': return segment.items.flatMap(({ q, a }) => [q, ...(a.length ? a : [''])]);
    case 'keys': return segment.rows.flatMap(({ key, fact }) => [key, fact]);
  }
}

const MARKS = [
  { mark: '**', tag: 'b' },
  { mark: '==', tag: 'mark' },
  { mark: '*', tag: 'i' },
] as const;

/**
 * Turns the marks into the lesson pages' tags (<b>, <i>, <mark>; parseRich in legacy-questions.ts).
 * Works on text that is already escaped and may hold tags (e.g. <term d="…">): marks inside a tag are left alone.
 */
export function marksToTags(text: string): string {
  const open = { b: false, mark: false, i: false };
  let out = '';
  let inTag = false;
  for (let i = 0; i < text.length; ) {
    const ch = text[i];
    if (inTag) {
      out += ch;
      if (ch === '>') inTag = false;
      i += 1;
      continue;
    }
    if (ch === '<') {
      inTag = true;
      out += ch;
      i += 1;
      continue;
    }
    // "***" that ends bold italics closes the italics first, as they were opened last.
    const both = open.b && open.i && text.startsWith('***', i) && out.lastIndexOf('<i>') > out.lastIndexOf('<b>');
    const hit = both ? MARKS[2] : MARKS.find(({ mark }) => text.startsWith(mark, i));
    if (hit) {
      out += open[hit.tag] ? `</${hit.tag}>` : `<${hit.tag}>`;
      open[hit.tag] = !open[hit.tag];
      i += hit.mark.length;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

/** The text without its marks, lists written as sentences on one line (for Ask AI, previews and search). */
export function stripMarks(text: string): string {
  return markSegments(text)
    .map((segment) => statementsOf(segment).join(' '))
    .join(' ')
    .replace(/\*\*|==|\*/g, '');
}

/** What is wrong with a text's marks (empty when they are fine): an unclosed mark, a space just inside one, an empty list item. */
export function marksProblems(text: string): string[] {
  const problems: string[] = [];
  for (const segment of markSegments(text)) {
    for (const part of writingIn(segment)) {
      const where = `"${part.slice(0, 70)}"`;
      if (!part.replace(/\*\*|==|\*/g, '').trim()) problems.push(`an empty line or list item in ${where}`);
      const open = { b: false, mark: false, i: false };
      for (let i = 0; i < part.length; ) {
        const hit = MARKS.find(({ mark }) => part.startsWith(mark, i));
        if (!hit) { i += 1; continue; }
        const after = part[i + hit.mark.length] ?? '';
        const before = part[i - 1] ?? '';
        if (!open[hit.tag] && (!after || /\s/.test(after))) problems.push(`a space after an opening ${hit.mark} in ${where}`);
        if (open[hit.tag] && /\s/.test(before)) problems.push(`a space before a closing ${hit.mark} in ${where}`);
        open[hit.tag] = !open[hit.tag];
        i += hit.mark.length;
      }
      for (const { mark, tag } of MARKS) if (open[tag]) problems.push(`an unclosed ${mark} in ${where}`);
    }
  }
  return problems;
}

/** Whether a section's teaching is the easy-reading text (it always has its own small headings). */
export const isEasyReading = (texts: readonly string[] | undefined) => texts?.some((text) => /^### /m.test(text)) ?? false;

/** True when the text uses any marks or list lines. */
export const hasMarks = (text: string) => /\*|==|\n|^(?:###|!!) /.test(text);

const nameKey = (text: string) => text.toLowerCase().replace(/\*\*|==|\*/g, '').replace(/[^a-z0-9 ]+/g, ' ').trim().split(/\s+/)[0] ?? '';

/** Whether the teaching already sets out these things (a table's rows) in a table, flow chart or cards of its own. */
export function alreadySetOut(names: readonly string[], texts: readonly string[]): boolean {
  const said = new Set<string>();
  for (const segment of texts.flatMap((text) => markSegments(text))) {
    if (segment.kind === 'table') segment.rows.forEach(([first]) => said.add(nameKey(first)));
    if (segment.kind === 'flow') segment.steps.forEach(({ boxes }) => boxes.forEach(({ title }) => said.add(nameKey(title)).add(title.toLowerCase())));
    if (segment.kind === 'cards') segment.cards.forEach(({ title }) => said.add(nameKey(title)));
  }
  const wanted = names.filter((name) => nameKey(name));
  return wanted.length > 0 && wanted.filter((name) => said.has(nameKey(name))).length / wanted.length >= 0.6;
}
