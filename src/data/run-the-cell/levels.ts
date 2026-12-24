// Run the Cell: which levels a map has, and what its Run and Fix levels ask. Everything comes from
// data/pathways (the lessons' own facts). Pure; tests/run-the-cell.test.mjs.
import { blockedSteps, buildsUp, chainOf, type Currency, type Pathway, type Signal, wordsOf } from '@/data/pathways/types';
import type { Rng } from '@/data/worked-problems/types';

import { type Board, shuffled } from './board';

export type LevelId = 'steps' | 'substances' | 'run' | 'fix';
export const LEVELS: Record<LevelId, { title: string; detail: string }> = {
  steps: { title: 'Build it', detail: 'Put every step in its place. Some cards do not belong.' },
  substances: { title: 'Fill it', detail: 'The steps are there. Now place what they make.' },
  run: { title: 'Run it', detail: 'Count the energy, then answer the signals.' },
  fix: { title: 'Fix it', detail: 'Something broke. Find it from the patient.' },
};

const stepCell = (pathway: Pathway, enzyme: string) => pathway.steps.findIndex((step) => step.enzyme === enzyme) * 2 + 1;

export type TapTask = { kind: 'tap'; q: string; cells: number[]; why: string };
export type SignalTask = { kind: 'signal'; signal: Signal; cell: number; accept: number[] };
export type RunTask = TapTask | SignalTask;

const amount = (n: number) => `${n > 0 ? '+' : '−'}${Math.abs(n)}`;

/** The energy of the whole pathway, in the order its currencies first appear. */
export function totals(pathway: Pathway, upTo = pathway.steps.length): [Currency, number][] {
  const sums = new Map<Currency, number>();
  for (const step of pathway.steps.slice(0, upTo)) for (const [name, n] of Object.entries(step.energy ?? {}) as [Currency, number][]) sums.set(name, (sums.get(name) ?? 0) + n);
  return [...sums];
}

export function runTasks(pathway: Pathway): RunTask[] {
  const tasks: RunTask[] = [];
  const groups = new Map<string, { name: Currency; made: boolean; cells: number[]; parts: string[] }>();
  pathway.steps.forEach((step, i) => {
    for (const [name, n] of Object.entries(step.energy ?? {}) as [Currency, number][]) {
      const key = `${name}${n > 0}`;
      const group = groups.get(key) ?? { name, made: n > 0, cells: [], parts: [] };
      group.cells.push(i * 2 + 1);
      group.parts.push(`${step.enzyme}: ${amount(n)}`);
      groups.set(key, group);
    }
  });
  for (const { name, made, cells, parts } of groups.values()) {
    const verb = name === 'H⁺ pumped' ? 'pumps H⁺ out' : `${made ? 'makes' : 'uses'} ${name}`;
    const net = totals(pathway).find(([currency]) => currency === name)![1];
    const both = groups.has(`${name}${!made}`);
    tasks.push({
      kind: 'tap',
      q: cells.length === 1 ? `Tap the step that ${verb}.` : `Tap every step that ${verb}. There are ${cells.length}.`,
      cells,
      why: `${parts.join('. ')}. ${both ? 'Net' : 'Altogether'} for ${pathway.per}: ${amount(net)} ${name}.`,
    });
  }
  const oneWay = pathway.steps.flatMap((step, i) => (step.oneWay ? [i * 2 + 1] : []));
  if (oneWay.length) tasks.push({ kind: 'tap', q: `Tap the ${oneWay.length} steps that cannot run backwards.`, cells: oneWay, why: 'These are the control points. Going the other way needs different enzymes.' });
  for (const signal of pathway.signals ?? []) {
    const cell = stepCell(pathway, signal.acts);
    tasks.push({ kind: 'signal', signal, cell, accept: [cell, ...(signal.also ?? []).map((enzyme) => stepCell(pathway, enzyme))] });
  }
  return tasks;
}

export type Fault = { cell: number; enzyme: string; name: string; sign: string; hint?: string; why: string; ask: string; /** Every substance that does pile up, the main one first. */ up: number[] };

export function faults(pathway: Pathway, rng: Rng, most = 5): Fault[] {
  const chain = chainOf(pathway);
  return shuffled(blockedSteps(pathway), rng).slice(0, most).map((step) => ({
    cell: stepCell(pathway, step.enzyme),
    enzyme: step.enzyme,
    name: step.block.name,
    sign: step.block.signs[0],
    hint: step.block.test,
    why: step.block.why,
    ask: wordsOf(pathway).askUp,
    up: buildsUp(pathway, step.enzyme).map((name) => chain.indexOf(name) * 2).filter((cell) => cell >= 0),
  }));
}

export function levelsOf(board: Board): LevelId[] {
  const pathway = board.pathway;
  if (!pathway) return ['steps', 'substances'];
  return ['steps', 'substances', ...(runTasks(pathway).length >= 2 ? (['run'] as const) : []), 'fix'];
}
