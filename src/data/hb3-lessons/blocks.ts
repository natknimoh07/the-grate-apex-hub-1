// Short ways to write the blocks of an HB3 lesson (the same blocks HB1 lessons use).
import type { Block, LegacySection } from '@/data/legacy-study';
import { HB3_PICTURE_SIZES } from '@/data/hb3-lessons/picture-sizes';

export const lede = (x: string): Block => ({ k: 'p', x, lede: 1 });
export const p = (x: string): Block => ({ k: 'p', x });
export const h = (x: string): Block => ({ k: 'h', x, l: 3 });
export const ul = (...items: string[]): Block => ({ k: 'ul', items });
export const ol = (...items: string[]): Block => ({ k: 'ul', ol: 1, items });
export const table = (head: string[], ...rows: string[][]): Block => ({ k: 'table', head, rows: rows.map((c) => ({ c })) });
export const term = (name: string, def: string): Block => ({ k: 'term', name, def });
export const step = (n: number, title: string, text: string): Block => ({ k: 'step', n: String(n), title, blocks: [{ k: 'p', x: text }] });
/** Something worth remembering, or a common mix-up. */
export const box = (title: string, tone: 'recall' | 'trap', ...paragraphs: string[]): Block => ({ k: 'box', title, tone, blocks: paragraphs.map(p) });
/** A mistake in the lecture slides, shown in red with the right version. */
export const check = (...paragraphs: string[]): Block => ({ k: 'box', title: 'Check this slide', tone: 'red', blocks: paragraphs.map(p) });
export const sec = (id: string, title: string, kicker: string, ...blocks: Block[]): LegacySection => ({ id, title, kicker, blocks });
export const points = (...lines: string[]) => ({ facts: [{ h: 'Key points to remember', lines }] });
/**
 * A picture from the lecture slides, beside the text on wide screens, with a note on how to read it.
 * `file` is its name under public/figures/hb3/ (listed in scripts/hb3-pictures/plan-*.mjs); `deck` and
 * `slide` say where it comes from.
 */
export const pic = (file: string, cap: string, deck: string, slide: number | string, note: string): Block => {
  const size = HB3_PICTURE_SIZES[file];
  if (!size) throw new Error(`HB3 picture ${file} is not built: run scripts/hb3-pictures/build.mjs`);
  return { k: 'illus', src: `/figures/hb3/${file}`, w: size[0], h: size[1], cap, credit: `Lecture slide ${slide}, ${deck}`, url: '', side: 1, note };
};
