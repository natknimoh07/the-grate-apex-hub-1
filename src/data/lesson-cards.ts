// The flashcards of a lesson (owner, 2026-12-22: "at least 30 cards per lesson", and not only words:
// pictures too). Pure: they are made from the lesson's own text, never invented.
//
//   term      a key word and its meaning (the glossary, as before — same ids, so schedules are kept)
//   key       the line the lesson highlights in each section
//   picture   a lesson picture: name it, then flip (the micrograph atlas pages carry their answer)
//   table     a table fact: the row and the column are the question
//   blank     a sentence with one **bold** key word hidden
//   fact      a key-facts or mnemonic group;  step  one step of the lesson's process
//   question  one of the lesson's own practice questions, as a question and its answer
import { shapeLines } from '@/data/reading-blocks';
import { type CardImage, type Flashcard, hash } from '@/data/flashcards';
import { parseRich, plainText, type Run } from '@/data/legacy-questions';

type AnyBlock = {
  k: string; x?: string; items?: unknown[]; name?: string; def?: string; title?: string; blocks?: AnyBlock[]; head?: string[]; rows?: { c: string[] }[];
  src?: string; img?: string; w?: number; h?: number; cap?: string; note?: string; credit?: string; real?: boolean; alt?: string;
};
type AnySection = { title: string; blocks: readonly AnyBlock[] };
type Extras = { mnemonics?: { h: string; lines: string[] }[]; facts?: { h: string; lines: string[] }[]; steps?: { title: string; items: { t: string; d: string }[] } };
/** A question as a card needs it (a choice question from the app's bank or from a lesson's own list). */
export type DeckQuestion = { prompt: string; options: readonly string[]; answer: number; explanation?: string };

export const MIN_CARDS = 30;
const MAX_BLANKS = 80;
const MAX_TABLE = 40;
const MAX_QUESTIONS = 40;

const clip = (text: string, max: number) => {
  const clean = text.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return `${(stop > max * 0.5 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, ''))}…`;
};
const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9α-ω]+/g, ' ').trim();

type Span = { start: number; end: number; kind: 'b' | 'hl' };

/** The words of a rich string as one line of plain text, with where the bold and highlighted parts lie. */
function flatten(rich: string): { text: string; spans: Span[] } {
  const runs: Run[] = parseRich(rich);
  let text = '';
  const spans: Span[] = [];
  const push = (kind: 'b' | 'hl', start: number, end: number) => {
    const last = spans[spans.length - 1];
    // Neighbouring runs of the same kind (a bold word, then its bold subscript) are one.
    if (last && last.kind === kind && start - last.end <= 1) last.end = end;
    else spans.push({ start, end, kind });
  };
  for (const run of runs) {
    const start = text.length;
    text += run.t;
    if (run.b) push('b', start, text.length);
    if (run.hl) push('hl', start, text.length);
  }
  return { text, spans };
}

const ABBREVIATION = /\b(e\.g|i\.e|vs|fig|approx|etc|dr|no|cf|ca|eq)\.$/i;

/** Sentences with the character range each covers. */
function sentences(text: string): { start: number; end: number }[] {
  const out: { start: number; end: number }[] = [];
  const re = /[^.!?]+(?:[.!?]+(?=\s|$)|$)/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const last = out[out.length - 1];
    const piece = match[0];
    if (last && ABBREVIATION.test(text.slice(last.start, last.end).trim())) last.end = match.index + piece.length;
    else out.push({ start: match.index, end: match.index + piece.length });
  }
  return out;
}

const BLANK = '_____';

/** Fill-in-the-blank cards from one rich string: each bold key word hidden in turn. */
function blanksOf(rich: string, from: string): Flashcard[] {
  const { text, spans } = flatten(rich);
  const cards: Flashcard[] = [];
  for (const sentence of sentences(text)) {
    const body = text.slice(sentence.start, sentence.end).trim();
    // An instruction to the reader ("Say the organ before you tap.") is not a fact.
    if (body.length < 30 || body.length > 280 || /^(say|look|guess|tap|find|notice|try|read|first|next|then|now)\b/i.test(body)) continue;
    const inside = spans.filter((span) => span.kind === 'b' && span.start >= sentence.start && span.end <= sentence.end);
    let made = 0;
    for (const span of inside) {
      const term = text.slice(span.start, span.end).trim();
      // A bold label ("Shows:", "Example:") is a heading, not a key word.
      if (term.length < 2 || term.length > 45 || /[:：]$/.test(term) || (/^[\d\s.,%-]+$/.test(term) && term.length < 3)) continue;
      // Hide every place the word occurs in this sentence, so the rest of the sentence does not give it away.
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const hidden = body.replace(new RegExp(escaped, 'gi'), BLANK);
      const left = hidden.replace(new RegExp(BLANK, 'g'), '').trim();
      if (left.length < 20 || !hidden.includes(BLANK)) continue;
      cards.push({ id: '', kind: 'blank', from, front: hidden, back: `${term}\n\n${body}` });
      if (++made >= 2) break;
    }
  }
  return cards;
}

/** The highlighted line(s) of a rich string. */
function highlightOf(rich: string): string {
  const { text, spans } = flatten(rich);
  return spans.filter((span) => span.kind === 'hl').map((span) => text.slice(span.start, span.end).trim()).join(' ').trim();
}

const richOf = (value: unknown): string | null => (typeof value === 'string' ? value : null);

type Gathered = { text: string[]; blocks: AnyBlock[] };

/** Every rich string of a block tree, and the blocks of interest (pictures, reveals, tables). */
function gather(blocks: readonly AnyBlock[], out: Gathered = { text: [], blocks: [] }): Gathered {
  for (const block of blocks) {
    if (block.k === 'box' && /check this/i.test(plainText(block.title ?? ''))) continue; // a slide error is not a card
    if (['illus', 'fig', 'reveal', 'table'].includes(block.k)) out.blocks.push(block);
    if (block.k === 'p' || block.k === 'h') {
      const text = richOf(block.x);
      if (text) out.text.push(text);
    }
    if (block.k === 'ul') for (const item of block.items ?? []) {
      const text = richOf(item);
      if (text) out.text.push(text);
    }
    out.text.push(...shapeLines(block));
    if (block.k === 'term' && block.def) out.text.push(block.def);
    if (block.k === 'step') out.text.push(...(block.blocks ? gather(block.blocks).text : []));
    if (block.blocks && block.k !== 'reveal') gather(block.blocks, out);
    if (block.k === 'cards') for (const item of block.items ?? []) {
      const sub = (item as { blocks?: AnyBlock[] }).blocks;
      if (sub) gather(sub, out);
    }
  }
  return out;
}

const textOfBlocks = (blocks: readonly AnyBlock[]): string => {
  const parts: string[] = [];
  const walk = (list: readonly AnyBlock[]) => {
    for (const block of list) {
      if (block.k === 'p' && block.x) parts.push(plainText(block.x));
      else if (block.k === 'ul') {
        for (const item of block.items ?? []) if (typeof item === 'string') parts.push(`• ${plainText(item)}`);
      } else if (shapeLines(block).length) parts.push(...shapeLines(block).map((line) => `• ${plainText(line)}`));
      else if (block.k === 'box' && block.title) parts.push(plainText(block.title));
      if (block.blocks) walk(block.blocks);
    }
  };
  walk(blocks);
  return parts.join('\n');
};

/** A picture card from an `illus` or `fig` block; a section's reveal (the atlas answer) is its back. */
function pictureCard(block: AnyBlock, reveal: AnyBlock | undefined, from: string): Flashcard | null {
  const src = block.k === 'illus' ? block.src : block.img;
  if (!src || block.real || !block.w || !block.h) return null; // real dissection photos are blurred in lessons: not on cards
  const image: CardImage = { src, w: block.w, h: block.h, ...(block.credit ? { credit: block.credit } : {}) };
  const caption = plainText(block.cap ?? block.alt ?? '');
  const answer = reveal ? textOfBlocks(reveal.blocks ?? []) : '';
  const revealTitle = plainText(reveal?.title ?? '');
  // "Guess first, then tap to reveal" is the page's instruction, not part of the answer.
  const back = [answer && (/guess|tap to/i.test(revealTitle) ? answer : `${revealTitle}\n${answer}`), caption, block.note && `What to notice: ${plainText(block.note)}`].filter(Boolean).join('\n\n');
  if (!back.trim()) return null;
  return {
    id: '', kind: 'picture', from, image,
    front: reveal ? 'What organ or tissue is this, and how can you tell?' : 'What does this picture show? Say it in your own words, then flip.',
    back: clip(back, 900),
  };
}

/** Questions of the lesson as cards: the question, and the right answer with its reason. */
function questionCards(questions: readonly DeckQuestion[]): Flashcard[] {
  const out: Flashcard[] = [];
  for (const question of questions) {
    const right = question.options[question.answer];
    if (!right || question.options.length < 2) continue;
    const prompt = plainText(question.prompt).trim();
    if (prompt.length < 12 || prompt.length > 260) continue;
    // "Which of the following…" only makes sense with its options in front of you.
    const needsOptions = /following|above|below|these|all of|none of|except|true|false|statement/i.test(prompt);
    const front = needsOptions ? `${prompt}\n${question.options.map((option, i) => `${String.fromCharCode(65 + i)}. ${plainText(option)}`).join('\n')}` : prompt;
    if (front.length > 520) continue;
    const reason = question.explanation ? `\n\n${clip(plainText(question.explanation), 260)}` : '';
    out.push({ id: '', kind: 'question', front, back: `${needsOptions ? `${String.fromCharCode(65 + question.answer)}. ` : ''}${plainText(right)}${reason}` });
  }
  return out;
}

/** n items spread evenly over a list (so a long lesson is covered from start to end). */
function spread<T>(list: readonly T[], n: number): T[] {
  if (list.length <= n) return [...list];
  return Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)]);
}

export function buildLessonDeck(input: {
  lessonId: string;
  sections: readonly AnySection[];
  extras?: Extras;
  glossary: readonly { term: string; meaning: string }[];
  questions?: readonly DeckQuestion[];
}): Flashcard[] {
  const { lessonId, sections, extras, glossary, questions = [] } = input;
  const terms: Flashcard[] = glossary.map((entry) => ({ id: `${lessonId}:${hash(entry.term.toLowerCase())}`, kind: 'term', front: entry.term, back: entry.meaning }));
  const keys: Flashcard[] = [];
  const pictures: Flashcard[] = [];
  const tables: Flashcard[] = [];
  const blanks: Flashcard[] = [];
  for (const section of sections) {
    const title = plainText(section.title);
    const found = gather(section.blocks);
    for (const rich of found.text) {
      const line = highlightOf(rich);
      if (line.length >= 25 && line.length <= 320) keys.push({ id: '', kind: 'key', from: title, front: `What is the key point of “${title}”?`, back: line });
      blanks.push(...blanksOf(rich, title));
    }
    const reveals = found.blocks.filter((block) => block.k === 'reveal');
    let used = 0;
    for (const block of found.blocks) {
      if (block.k === 'illus' || (block.k === 'fig' && block.img)) {
        const card = pictureCard(block, reveals[Math.min(used, reveals.length - 1)], title);
        if (card) { pictures.push(card); used += 1; }
      } else if (block.k === 'table' && block.head && block.rows && block.head.length >= 2 && block.head.length <= 6) {
        const head = block.head.map((cell) => plainText(cell).trim());
        for (const row of block.rows) {
          const cells = row.c.map((cell) => plainText(cell).trim());
          for (let j = 1; j < cells.length; j += 1) {
            if (!cells[0] || !cells[j] || !head[j] || cells[0].length > 80 || cells[j].length > 160 || cells[j].length < 2) continue;
            tables.push({ id: '', kind: 'table', from: title, front: `${cells[0]} — ${head[j]}?`, back: cells[j] });
          }
        }
      }
    }
  }
  const facts: Flashcard[] = [];
  for (const group of [...(extras?.facts ?? []), ...(extras?.mnemonics ?? [])]) {
    const head = plainText(group.h).trim();
    if (!head) continue;
    blanks.push(...group.lines.flatMap((line) => blanksOf(line, head)));
    // Five points to a card, so a long list is not one wall of text.
    for (let at = 0; at < group.lines.length; at += 5) {
      const part = group.lines.slice(at, at + 5).map((line) => `• ${plainText(line).trim()}`).join('\n');
      if (!part.trim() || part.length > 900) continue;
      const label = group.lines.length > 5 ? `${head} (part ${at / 5 + 1})` : head;
      facts.push({ id: '', kind: 'fact', front: `Recall: ${label}`, back: part });
    }
  }
  const steps: Flashcard[] = [];
  for (const item of extras?.steps?.items ?? []) {
    const front = plainText(item.t).trim();
    const back = plainText(item.d).trim();
    if (front && back) steps.push({ id: '', kind: 'step', from: plainText(extras?.steps?.title ?? ''), front: `${plainText(extras?.steps?.title ?? 'Process')}: what happens at “${front}”?`, back });
  }

  const ordered = [
    ...terms, ...keys, ...pictures, ...facts, ...steps,
    ...spread(tables, MAX_TABLE), ...spread(blanks, MAX_BLANKS), ...spread(questionCards(questions), MAX_QUESTIONS),
  ];
  const seen = new Set<string>();
  const out: Flashcard[] = [];
  const add = (card: Flashcard) => {
    const key = norm(`${card.front} ${card.image?.src ?? ''}`);
    if (!key || seen.has(key) || !card.back.trim()) return;
    seen.add(key);
    out.push(card.id ? card : { ...card, id: `${lessonId}:${card.kind}:${hash(`${card.front}|${card.image?.src ?? ''}`)}` });
  };
  ordered.forEach(add);
  // A lesson with little bold text still gets a full deck (at least MIN_CARDS): a recap card for each
  // section, then plain sentences with their longest key word hidden.
  if (out.length < MIN_CARDS) {
    for (const section of sections) {
      const title = plainText(section.title);
      const first = gather(section.blocks).text.map((rich) => plainText(rich)).find((text) => text.length > 60);
      if (!first || title.length < 3) continue;
      add({ id: '', kind: 'key', from: title, front: `Explain “${title}” in your own words.`, back: clip(first, 420) });
    }
  }
  if (out.length < MIN_CARDS) {
    for (const section of sections) {
      const title = plainText(section.title);
      for (const rich of gather(section.blocks).text) {
        for (const card of plainBlanks(plainText(rich), title)) {
          if (out.length >= MIN_CARDS + 6) break;
          add(card);
        }
      }
    }
  }
  return out;
}

const COMMON = new Set('because between however therefore although through during within without another several different important following including requires produces becomes example known called called which where there their these those about after before other should would could while being using'.split(' '));

/** Plain sentences (no bold) with their longest uncommon word hidden. Only used to top a thin lesson up. */
function plainBlanks(text: string, from: string): Flashcard[] {
  const out: Flashcard[] = [];
  for (const sentence of sentences(text)) {
    const body = text.slice(sentence.start, sentence.end).trim();
    if (body.length < 45 || body.length > 220) continue;
    const word = (body.match(/[A-Za-zα-ω][A-Za-zα-ω-]{6,}/g) ?? []).filter((w) => !COMMON.has(w.toLowerCase())).sort((a, b) => b.length - a.length)[0];
    if (!word) continue;
    const hidden = body.replace(new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi'), BLANK);
    if (hidden === body) continue;
    out.push({ id: '', kind: 'blank', from, front: hidden, back: `${word}\n\n${body}` });
  }
  return out;
}

/** A lesson's questions from the app's bank, in the shape a card needs. */
export function deckQuestionsFrom(questions: readonly { type?: string; prompt: string; options?: readonly string[]; answer?: unknown; explanation?: string }[]): DeckQuestion[] {
  const out: DeckQuestion[] = [];
  for (const question of questions) {
    if (question.type !== 'choice' || !question.options || typeof question.answer !== 'number') continue;
    out.push({ prompt: question.prompt, options: question.options, answer: question.answer, explanation: question.explanation });
  }
  return out;
}

/** Questions from an original course's bank file (`q`, `o`, `a`, `e`). */
export function deckQuestionsFromBank(questions: readonly { q: string; o?: readonly string[]; a?: number; e?: string; kind?: string; img?: string; as?: readonly number[] }[]): DeckQuestion[] {
  const out: DeckQuestion[] = [];
  for (const question of questions) {
    if (question.kind === 'input' || question.as || question.img || !question.o || question.o.length < 2 || typeof question.a !== 'number' || question.a < 0) continue;
    out.push({ prompt: question.q, options: question.o, answer: question.a, explanation: question.e });
  }
  return out;
}
