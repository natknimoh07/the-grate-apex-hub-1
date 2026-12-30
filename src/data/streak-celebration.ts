// The "you kept your streak" signal: data/progress.ts sends it, StreakCelebrationWatcher
// (components/reward-moments.tsx) shows it. Kept apart from the drawing so the
// saving rules can be tested without the screens.

export type StreakCelebrationData = {
  streak: number;
  isNew: boolean; // true = streak grew today, false = already active today
  freezesUsed?: number; // freezes that covered missed days just now
};

let pendingCelebration: StreakCelebrationData | null = null;
const celebrationListeners = new Set<(data: StreakCelebrationData | null) => void>();

export function triggerStreakCelebration(data: StreakCelebrationData) {
  if (data.streak < 1) return;
  pendingCelebration = data;
  celebrationListeners.forEach((l) => l(data));
}

export function clearStreakCelebration() {
  pendingCelebration = null;
  celebrationListeners.forEach((l) => l(null));
}

export function subscribeStreakCelebration(fn: (data: StreakCelebrationData | null) => void) {
  celebrationListeners.add(fn);
  return () => { celebrationListeners.delete(fn); };
}

export function getPendingStreakCelebration() {
  return pendingCelebration;
}
