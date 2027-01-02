// Easy reading for the HB1 and HB3 lessons (data/hb1-lessons/, data/hb3-lessons/). Those lessons are already pages of
// lists, tables and boxes, so only their paragraphs are set out again:
//   - a long paragraph has its own easy-reading text (classes/<course>.ts), found by the paragraph's own words. When the
//     paragraph is edited later its text no longer matches, and the edited paragraph is shown instead: nothing goes out of date
//   - any other paragraph of two sentences or more becomes one fact a line
//   - semicolons become full stops
// The usual notes never pass through here. Pure, for tests (tests/easy-reading-classes.test.mjs).
import { blockOf } from '@/data/hb2-study';
import type { Block, LegacySection } from '@/data/legacy-study';
import { markSegments, marksToTags } from '@/data/lesson-marks';
import { mapShape } from '@/data/reading-blocks';

/** Lesson id → the paragraph's key (`paragraphKey`) → its easy-reading text (line syntax: data/lesson-marks.ts). */
export type EasyParagraphs = Record<string, Record<string, string>>;

/** A short name for a paragraph, from its own words. */
export function paragraphKey(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

const bare = (text: string) => text.replace(/<[^>]+>/g, '');

/** A lesson about punctuation shows semicolons on purpose, and a quoted example is never changed. */
function keepsStops(text: string): boolean {
  const words = bare(text).replace(/&(?:[a-z]+|#\d+);/gi, '');
  return /semi-?colon/i.test(words) || (words.match(/“[^”]*”|"[^"]*"/g) ?? []).some((quote) => quote.includes(';'));
}

/** Lesson markup without semicolons: each part its own sentence, a comma inside brackets. */
export function plainMarkup(text: string): string {
  if (!text.includes(';') || keepsStops(text)) return text;
  let depth = 0;
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const entity = ch === '&' ? /^&(?:[a-z]+|#\d+);/i.exec(text.slice(i, i + 10)) : null;
    if (entity) { out += entity[0]; i += entity[0].length - 1; continue; }
    if (ch === '(' || ch === '[') depth += 1;
    if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    const gap = ch === ';' ? /^;((?:<\/?[a-z]+>)*\s+(?:<\/?[a-z]+>)*)/.exec(text.slice(i)) : null;
    if (!gap) { out += ch; continue; }
    if (depth) { out += ','; continue; }
    out += `.${gap[1]}`;
    i += gap[0].length - 1;
    // The next sentence starts with a capital, unless its first word is a symbol like pH, mRNA or n-hexane.
    if (/^(?:a |[a-z]{2,}(?:[ ,.:’'<-]|$))/.test(text.slice(i + 1))) { out += text[i + 1].toUpperCase(); i += 1; }
  }
  return out;
}

const SHORT_FORM = /(?:^|[\s(])(?:[A-Z]|e\.g|i\.e|etc|vs|cf|ca|approx|Dr|Prof|Mr|Mrs|St|Fig|No|sp|spp|var|ch|p|pp|al)\.$/;
const OPEN = /<(b|i|mark|sub|sup|frac|n|d|term)(?:\s[^>]*)?>|<\/(b|i|mark|sub|sup|frac|n|d|term)>/g;

/** The sentences of a paragraph. Never splits inside brackets, quotes or a bold, italic or highlighted run. */
export function sentencesOf(text: string): string[] {
  const out: string[] = [];
  let from = 0;
  for (const match of text.matchAll(/[.!?](?:<\/[a-z]+>)*\s+(?=(?:<[a-z]+>)*[A-Z0-9“])/g)) {
    const end = match.index + match[0].length;
    const part = text.slice(from, end);
    const words = bare(part).trim();
    const count = (sign: string) => part.split(sign).length - 1;
    let open = 0;
    for (const tag of part.matchAll(OPEN)) open += tag[1] ? 1 : -1;
    if (open !== 0 || count('(') > count(')') || count('“') > count('”') || count('[') > count(']') || SHORT_FORM.test(words) || /^\d+\.$/.test(words)) continue;
    out.push(part.trim());
    from = end;
  }
  const rest = text.slice(from).trim();
  if (rest) out.push(rest);
  return out;
}

/** Shorter paragraphs are easy to read as they are. */
const SHORT = 110;

function easyParagraph(block: Extract<Block, { k: 'p' }>, written: Record<string, string>): Block[] {
  const text = written[paragraphKey(block.x)];
  if (text) {
    let first = true;
    return markSegments(text).map((segment): Block => {
      if (segment.kind !== 'text') return blockOf(segment, marksToTags, marksToTags);
      const lede = first && block.lede;
      first = false;
      return { k: 'p', x: marksToTags(segment.text), ...(lede ? { lede: 1 as const } : {}) };
    });
  }
  const neat = plainMarkup(block.x);
  if (bare(neat).length <= SHORT) return [{ ...block, x: neat }];
  const lines = sentencesOf(neat);
  if (lines.length < 2) return [{ ...block, x: neat }];
  // The opening of a page stays a sentence of its own, above its facts.
  if (block.lede || lines[0].includes('<mark>')) return [{ ...block, x: lines[0] }, ...(lines.length === 2 ? [{ k: 'p' as const, x: lines[1] }] : [{ k: 'ul' as const, items: lines.slice(1) }])];
  return [{ k: 'ul', items: lines }];
}

/** A page's blocks with every paragraph set out for easy reading. Everything else stays where it is. */
export function easyBlocks(blocks: readonly Block[], written: Record<string, string>): Block[] {
  return blocks.flatMap((block): Block[] => {
    switch (block.k) {
      case 'p': return easyParagraph(block, written);
      case 'box': case 'reveal': return [{ ...block, blocks: easyBlocks(block.blocks, written) }];
      case 'step': return [block.blocks ? { ...block, blocks: easyBlocks(block.blocks, written) } : block];
      case 'cards': return [{ ...block, items: block.items.map((item) => ({ ...item, blocks: easyBlocks(item.blocks, written) })) }];
      default: return [block];
    }
  });
}

/** Every line of a page without semicolons (after short forms are spelled out, which may add some). */
export function plainBlocks(blocks: readonly Block[]): Block[] {
  return blocks.map((block): Block => {
    switch (block.k) {
      case 'p': case 'h': return { ...block, x: plainMarkup(block.x) };
      case 'ul': return { ...block, items: block.items.map(plainMarkup) };
      case 'table': return { ...block, head: block.head.map(plainMarkup), rows: block.rows.map((row) => ({ c: row.c.map(plainMarkup) })) };
      case 'term': return { ...block, def: plainMarkup(block.def) };
      case 'box': case 'reveal': return { ...block, title: plainMarkup(block.title), blocks: plainBlocks(block.blocks) };
      case 'step': return { ...block, title: plainMarkup(block.title), ...(block.blocks ? { blocks: plainBlocks(block.blocks) } : {}) };
      case 'cards': return { ...block, items: block.items.map((item) => ({ ...item, title: plainMarkup(item.title), blocks: plainBlocks(item.blocks) })) };
      case 'illus': return { ...block, cap: plainMarkup(block.cap), ...(block.note ? { note: plainMarkup(block.note) } : {}) };
      default: return mapShape(block, plainMarkup);
    }
  });
}

export const easySections = (sections: readonly LegacySection[], written: Record<string, string> = {}): LegacySection[] =>
  sections.map((section) => ({ ...section, blocks: easyBlocks(section.blocks, written) }));
