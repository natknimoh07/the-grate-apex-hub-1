// The words of the easy-reading blocks (flow charts, cards, questions with answers, key facts), for everything
// that reads a lesson page without drawing it: Ask AI, flashcards, Learn by answering. Pure.
import type { Block } from '@/data/legacy-study';

type Shape = {
  k: string; x?: string;
  steps?: { label?: string; boxes: { title: string; detail?: string }[] }[];
  cards?: { title: string; lines: string[] }[];
  pairs?: { key: string; fact: string }[];
  items?: unknown[];
};

/** Each line as lesson text with its tags, or none when the block is not one of these. */
export function shapeLines(block: unknown): string[] {
  const shape = block as Shape;
  switch (shape.k) {
    case 'flow': return (shape.steps ?? []).map(({ label, boxes }) => `${label ? `${label}: ` : ''}${boxes.map(({ title, detail }) => (detail ? `${title} (${detail})` : title)).join(', ')}`);
    case 'facts': return (shape.cards ?? []).map(({ title, lines }) => `<b>${title}</b>: ${lines.join(' ')}`);
    case 'qa': return ((shape.items ?? []) as { q: string; a: string[] }[]).map(({ q, a }) => `${q} ${a.join(' ')}`);
    case 'keys': return (shape.pairs ?? []).map(({ key, fact }) => `<b>${key}</b>: ${fact}`);
    case 'remember': return shape.x ? [shape.x] : [];
    default: return [];
  }
}

/** One of these blocks with every line of writing changed by `fix`. Any other block is returned as it is. */
export function mapShape(block: Block, fix: (text: string) => string): Block {
  switch (block.k) {
    case 'flow': return { ...block, steps: block.steps.map((step) => ({ ...step, boxes: step.boxes.map((box) => ({ title: fix(box.title), ...(box.detail ? { detail: fix(box.detail) } : {}) })) })) };
    case 'facts': return { ...block, cards: block.cards.map((card) => ({ ...card, lines: card.lines.map(fix) })) };
    case 'qa': return { ...block, items: block.items.map((item) => ({ ...item, a: item.a.map(fix) })) };
    case 'keys': return { ...block, pairs: block.pairs.map((pair) => ({ ...pair, fact: fix(pair.fact) })) };
    case 'remember': return { ...block, x: fix(block.x) };
    default: return block;
  }
}
