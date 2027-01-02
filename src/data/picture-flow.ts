// Pictures in the reading, set like a textbook (owner, 2026-12-26: "a diagram will not take an entire
// column but after the diagram the words can fill the entire width below it"): on wide web screens a
// picture sits at the right, the words run beside it and then use the full width under it. This decides
// the order and which pictures sit beside the words. Pure (tests/picture-flow.test.mjs).

type Shape = { k: string; side?: number; w?: number; h?: number };

/** Wider than this (width ÷ height), a picture beside the words would be too small to read: it keeps the full width. */
const WIDEST = 2;
/** What can run beside a picture. */
const WORDS = new Set(['p', 'h', 'ul', 'term', 'box', 'step', 'reveal', 'flow', 'facts', 'qa', 'keys', 'remember']);

/** Where picture number `index` of `pictures` goes among `parts` pieces of text: spread out, the first at the top. */
export const placeFor = (index: number, pictures: number, parts: number) => Math.floor((index * parts) / pictures);

/**
 * A section's blocks in reading order. A slide picture (`side`) goes to the top; several are spread through
 * the text, so they do not stack into a column. Another picture stays where it is, and sits beside the words
 * when words follow it. Every block is kept.
 */
export function flowBlocks<T extends Shape>(blocks: readonly T[]): { block: T; beside: boolean }[] {
  const isSlide = (block: T) => block.k === 'illus' && block.side === 1;
  const slides = blocks.filter(isSlide);
  const rest = blocks.filter((block) => !isSlide(block));
  const flow: { block: T; beside: boolean }[] = [];
  const addSlides = (at: number) => slides.forEach((block, i) => { if (placeFor(i, slides.length, rest.length) === at) flow.push({ block, beside: true }); });
  if (!rest.length) return slides.map((block) => ({ block, beside: false }));
  rest.forEach((block, at) => {
    addSlides(at);
    const next = rest[at + 1];
    const beside = block.k === 'illus' && Boolean(next && WORDS.has(next.k)) && (block.w ?? 1) / (block.h ?? 1) <= WIDEST;
    flow.push({ block, beside });
  });
  return flow;
}
