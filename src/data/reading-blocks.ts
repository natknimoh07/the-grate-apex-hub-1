// The words of the easy-reading blocks (flow charts, cards, questions with answers, key facts), for everything
// that reads a lesson page without drawing it: Ask AI, flashcards, Learn by answering. Pure.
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
