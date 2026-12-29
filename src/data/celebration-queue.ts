// The "you reached a milestone" signal: data/progress.ts and data/learning/actions.ts send it,
// CelebrationPopup (components/celebration-popup.tsx) shows it. Kept apart from the drawing so
// the saving rules can be tested without the screens.
import type { Celebration } from '@/data/celebration-rules';

let waiting: readonly Celebration[] = [];
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export function celebrate(item: Celebration) {
  if (waiting.some((old) => old.id === item.id)) return;
  waiting = [...waiting, item];
  notify();
}

export function closeCelebration(id: string) {
  waiting = waiting.filter((item) => item.id !== id);
  notify();
}

export function clearCelebrations() {
  if (!waiting.length) return;
  waiting = [];
  notify();
}

export const waitingCelebrations = () => waiting;

export function watchCelebrations(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
