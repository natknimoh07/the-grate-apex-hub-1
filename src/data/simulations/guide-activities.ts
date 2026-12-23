// "Try it" experiments of every simulation, ready to run. The experiments are
// written by hand in experiments.ts (one change each, the number that matters,
// and the cause-and-effect chain); this file turns each into an instruction, a
// question and a marked answer. The answer is worked out by running the model,
// so it is always what the learner then sees on the screen. Pure (no React),
// checked by tests/simulation-guides.test.mjs.
import { EXPERIMENTS } from '@/data/simulations/experiments';
import { formatReadout, type SimControl, type SimDefinition, type SimReadout, type SimValues } from '@/data/simulations/types';

export const CHANGE_OPTIONS = ['It goes up', 'It goes down', 'It stays about the same'] as const;

export type GuideActivity = {
  id: string;
  title: string; // "Experiment 1 · PO₂"
  scene: string | null; // what is set first, when it differs from normal
  instruction: string; // the one change
  question: string; // what to predict
  readout: string; // readout key watched
  control: string; // control key moved
  from: SimValues;
  to: SimValues;
  options: string[];
  answer: number; // index into options
  chain: string[]; // cause → step → effect
};

/** A control's value in words, e.g. "115 mmHg" or "Aortic stenosis". */
export function controlText(control: SimControl, value: number): string {
  if (control.kind === 'choice') return control.options.find((option) => option.value === value)?.label ?? '';
  if (control.format) return control.format(value);
  const decimals = control.step < 1 ? Math.min(2, String(control.step).split('.')[1]?.length ?? 0) : 0;
  return `${value.toFixed(decimals)}${control.unit ? ` ${control.unit}` : ''}`;
}

/**
 * Up, down or about the same: a change smaller than 2% of the larger value (or half a
 * display step) counts as "the same". pH is a logarithm, so a change of 0.03 is real.
 */
export function changeOf(before: number, after: number, decimals = 0, key = ''): 0 | 1 | 2 {
  const step = Math.pow(10, -decimals) / 2;
  const threshold = key === 'ph' ? 0.03 : Math.max(step, 0.02 * Math.max(Math.abs(before), Math.abs(after)));
  if (after - before > threshold) return 0;
  if (before - after > threshold) return 1;
  return 2;
}

// The words a text readout can show when this control moves (at most four, the real answer among them).
function wordOptions(definition: SimDefinition, control: SimControl, readout: SimReadout, from: SimValues, to: SimValues): string[] {
  const values = control.kind === 'choice' ? control.options.map((option) => option.value) : Array.from({ length: 13 }, (_, i) => control.min + ((control.max - control.min) * i) / 12);
  const show = (all: SimValues) => formatReadout(readout, definition.model(all).readouts);
  const answer = show(to);
  const words = new Set([show(from), answer]);
  for (const value of values) {
    if (words.size >= 4) break;
    words.add(show({ ...from, [control.key]: value }));
  }
  return [...words].sort((a, b) => a.localeCompare(b));
}

export function guideActivities(definition: SimDefinition): GuideActivity[] {
  return (EXPERIMENTS[definition.id] ?? []).flatMap((item, index) => {
    const control = definition.controls.find((entry) => entry.key === item.control);
    const readout = definition.readouts.find((entry) => entry.key === item.watch);
    if (!control || !readout) return [];
    const from = { ...definition.initial, ...item.start };
    const to = { ...from, [item.control]: item.to };
    const before = definition.model(from).readouts;
    const after = definition.model(to).readouts;
    const scene = Object.entries(item.start ?? {})
      .filter(([key, value]) => value !== definition.initial[key])
      .map(([key, value]) => {
        const other = definition.controls.find((entry) => entry.key === key);
        return other ? `${other.label}: ${controlText(other, value)}` : '';
      })
      .filter(Boolean);
    const options = readout.text ? wordOptions(definition, control, readout, from, to) : [...CHANGE_OPTIONS];
    return [
      {
        id: `${item.control}:${index}`,
        title: `Experiment ${index + 1} · ${control.label}`,
        scene: scene.length ? scene.join(' · ') : null,
        instruction: `Change only “${control.label}”: from ${controlText(control, from[item.control])} to ${controlText(control, item.to)}.`,
        question: readout.text ? `What will “${readout.label}” show?` : `What happens to “${readout.label}”?`,
        readout: item.watch,
        control: item.control,
        from,
        to,
        options,
        answer: readout.text ? options.indexOf(formatReadout(readout, after)) : changeOf(before[item.watch], after[item.watch], readout.decimals ?? 0, item.watch),
        chain: item.why.split(' → '),
      },
    ];
  });
}

/** The controls the experiments use, in order: the ones a learner meets first. */
export function coreControls(definition: SimDefinition, limit = 3): string[] {
  const experiments = EXPERIMENTS[definition.id] ?? [];
  // A choice an experiment has to set first (labour or feeding, which disorder) comes first:
  // the other controls do nothing without it.
  const setting = definition.controls.filter((control) => control.kind === 'choice' && experiments.some((item) => item.start && control.key in item.start && item.start[control.key] !== definition.initial[control.key])).map((control) => control.key);
  const used = [...new Set([...setting, ...experiments.map((item) => item.control)])];
  const rest = definition.controls.map((control) => control.key).filter((key) => !used.includes(key));
  return definition.controls.length <= limit + 1 ? definition.controls.map((control) => control.key) : [...used, ...rest].slice(0, limit);
}

/** The number tiles shown first: the highlighted ones and those the experiments watch. */
export function coreReadouts(definition: SimDefinition): string[] {
  const shown = definition.readouts.filter((readout) => !readout.hidden);
  if (shown.length <= 5) return shown.map((readout) => readout.key);
  const watched = new Set((EXPERIMENTS[definition.id] ?? []).map((item) => item.watch));
  return shown.filter((readout) => readout.primary || watched.has(readout.key)).map((readout) => readout.key);
}

/**
 * Does moving this control change anything right now? "Severity" does nothing until a
 * disorder is chosen, and a slider that does nothing teaches that it does not matter.
 */
export function hasEffect(definition: SimDefinition, control: SimControl, values: SimValues): boolean {
  if (control.key === 'paused') return true;
  const tries = control.kind === 'choice' ? control.options.map((option) => option.value) : [0, 0.25, 0.5, 0.75, 1].map((k) => control.min + (control.max - control.min) * k);
  const seen = new Set(tries.map((value) => JSON.stringify(definition.model({ ...values, [control.key]: value }).readouts)));
  return seen.size > 1;
}

/** Controls moved away from the normal settings (Explore: change one thing at a time). */
export function changedControls(definition: SimDefinition, values: SimValues): SimControl[] {
  return definition.controls.filter((control) => control.key !== 'paused' && Math.abs((values[control.key] ?? 0) - (definition.initial[control.key] ?? 0)) > 1e-9);
}

/** What a situation is asked about before it is shown: the first highlighted number that moves, else the first. */
export function scenarioReadout(definition: SimDefinition, from: SimValues, to: SimValues): SimReadout | undefined {
  const numbers = definition.readouts.filter((readout) => !readout.hidden && !readout.text);
  const before = definition.model(from).readouts;
  const after = definition.model(to).readouts;
  const moves = (readout: SimReadout) => changeOf(before[readout.key], after[readout.key], readout.decimals ?? 0, readout.key) !== 2;
  return numbers.find((readout) => readout.primary && moves(readout)) ?? numbers.find(moves) ?? numbers.find((readout) => readout.primary) ?? numbers[0];
}
