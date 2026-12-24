// Pathway Lab (Godot game): the lessons' pathways as maps of cells, exported by scripts/games/export-content.mjs. Substances and
// steps take turns, so odd cells are the steps. Pure; tests/pathway-lab-maps.test.mjs.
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
