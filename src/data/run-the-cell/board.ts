// Run the Cell (owner, 2026-12-24: the new Pathway Lab): a pathway as a map of cells. Substances and
// steps take turns, so odd cells are the steps. Pure; tests/run-the-cell.test.mjs.
import { chainOf, type Pathway } from '@/data/pathways/types';
import type { Rng } from '@/data/worked-problems/types';

export type Cell = { label: string; info?: string };
export type Board = {
  id: string;
  name: string;
  intro: string;
  cells: Cell[];
  /** Cells from here on make a ring: the last one goes back to this one. */
  ring?: number;
  back?: string;
  /** The full pathway, when the map can also be run and broken. */
  pathway?: Pathway;
  /** The older Pathway Lab maps: the subject they are listed under. */
  subject?: string;
};

export const isStep = (index: number) => index % 2 === 1;

export function boardOf(pathway: Pathway): Board {
  const chain = chainOf(pathway);
  const cells: Cell[] = [{ label: chain[0] }];
  for (const step of pathway.steps) {
    cells.push({ label: step.enzyme, info: [step.where ? `${step.where}.` : '', step.does ?? ''].filter(Boolean).join(' ') || undefined }, { label: step.to });
  }
  return { id: pathway.id, name: pathway.name, intro: pathway.intro, cells, ...(pathway.loop ? { ring: pathway.loop.from * 2 + 1, back: pathway.loop.back } : null), pathway };
}

// ── Where each cell goes ────────────────────────────────────────────

export type Spot = { col: number; row: number };
export type Layout = { spots: Spot[]; rows: number; cols: number; edges: [number, number][] };

/** A snake for a chain, a real ring for a cycle: neighbours are always side by side or one above the other. */
export function layoutOf(board: Pick<Board, 'cells' | 'ring'>, cols: number): Layout {
  const total = board.cells.length;
  const lead = board.ring ?? total;
  const spots: Spot[] = [];
  for (let i = 0; i < lead; i++) {
    const row = Math.floor(i / cols);
    const along = i % cols;
    spots.push({ row, col: row % 2 ? cols - 1 - along : along });
  }
  const edges: [number, number][] = Array.from({ length: total - 1 }, (_, i) => [i, i + 1]);
  if (board.ring !== undefined) {
    const count = total - lead;
    const across = Math.min(cols, count / 2);
    const down = count / 2 - across + 2;
    const top = spots[lead - 1].row + 1;
    const startCol = spots[lead - 1].col;
    const left = Math.min(startCol, cols - across);
    // Clockwise from the top left corner.
    const ring: Spot[] = [];
    for (let c = 0; c < across; c++) ring.push({ row: top, col: left + c });
    for (let r = 1; r < down; r++) ring.push({ row: top + r, col: left + across - 1 });
    for (let c = across - 2; c >= 0; c--) ring.push({ row: top + down - 1, col: left + c });
    for (let r = down - 2; r > 0; r--) ring.push({ row: top + r, col: left });
    const first = startCol - left;
    for (let i = 0; i < count; i++) spots.push(ring[(first + i) % count]);
    edges.push([total - 1, lead]);
  }
  return { spots, cols, rows: Math.max(...spots.map((spot) => spot.row)) + 1, edges };
}

// ── The cards of a building level ───────────────────────────────────

export type Card = { label: string; /** Its cell, or null when it is not on this map. */ cell: number | null; /** For a stranger: the map it comes from. */ from?: string };
export type Part = 'steps' | 'substances';

/** The covered cells: every step, or every substance but the first. */
export const hiddenCells = (board: Board, part: Part) => board.cells.map((_, i) => i).filter((i) => (part === 'steps' ? isStep(i) : !isStep(i) && i > 0));

const plain = (text: string) => text.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9α-ω]+/g, ' ').trim();
const kindOf = (label: string) => plain(label).split(' ').pop() ?? '';

/** Enzymes of the other maps that this map does not have under any name: true look-alikes, nearest kind first. */
export function strangersFor(board: Board, all: readonly Board[]): { label: string; from: string; alike: boolean }[] {
  if (!board.pathway) return [];
  const own = board.cells.map((cell) => plain(cell.label));
  const pathway = board.pathway;
  const text = plain([board.intro, pathway.note, ...board.cells.map((cell) => `${cell.label} ${cell.info ?? ''}`), ...(pathway.side ?? []).map((side) => `${side.enzyme} ${side.does ?? ''}`)].join(' '));
  const kinds = new Set(board.cells.filter((_, i) => isStep(i)).map((cell) => kindOf(cell.label)));
  const seen = new Set<string>();
  return all.flatMap((other) =>
    other === board || !other.pathway ? [] : other.cells.flatMap((cell, i) => {
      const name = plain(cell.label);
      if (!isStep(i) || seen.has(name) || !/ase$/.test(name) || / and |,/.test(cell.label) || cell.label.length > 48) return [];
      if (text.includes(name) || own.some((mine) => mine.includes(name) || name.includes(mine))) return [];
      seen.add(name);
      return [{ label: cell.label, from: other.name, alike: kinds.has(kindOf(cell.label)) }];
    }),
  );
}

export function shuffled<T>(list: readonly T[], rng: Rng): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = rng.int(0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function deal(board: Board, part: Part, all: readonly Board[], rng: Rng): Card[] {
  const cards: Card[] = hiddenCells(board, part).map((cell) => ({ label: board.cells[cell].label, cell }));
  if (part === 'steps') {
    const pool = shuffled(strangersFor(board, all), rng).sort((a, b) => Number(b.alike) - Number(a.alike));
    cards.push(...pool.slice(0, 2).map(({ label, from }) => ({ label, from, cell: null })));
  }
  const dealt = shuffled(cards, rng);
  // The last card always belongs: with no place left, a stranger would give itself away.
  const last = dealt.length - 1;
  if (dealt[last].cell === null) {
    const swap = dealt.findIndex((card) => card.cell !== null);
    [dealt[last], dealt[swap]] = [dealt[swap], dealt[last]];
  }
  return dealt;
}

export const starsFor = (misses: number) => (misses === 0 ? 3 : misses <= 2 ? 2 : 1);
