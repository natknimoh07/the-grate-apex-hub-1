// How the battle's music and stage follow the battle. Pure: tests/battle-arena.test.mjs.

/** off · lobby (strings alone) · race (with drums) · blaze (everything) */
export type BattleMusic = 'off' | 'lobby' | 'race' | 'blaze';

export const LAYER_LEVELS: Record<BattleMusic, { pulse: number; drums: number; glory: number }> = {
  off: { pulse: 0, drums: 0, glory: 0 },
  lobby: { pulse: 0.8, drums: 0, glory: 0 },
  race: { pulse: 0.72, drums: 0.8, glory: 0 },
  blaze: { pulse: 0.7, drums: 1, glory: 1 },
};

/** The brass comes in on a combo of 3 or for the last three questions. */
export const raceMusic = (streak: number, index: number, count: number): BattleMusic => (streak >= 3 || index >= count - 3 ? 'blaze' : 'race');

// D minor pentatonic steps, so a run of right answers climbs in tune with the score.
const STEPS = [0, 0, 3, 5, 7, 10, 12];
/** How much faster (higher) the right-answer sound plays for this many in a row. */
export const comboPitch = (streak: number) => 2 ** (STEPS[Math.max(0, Math.min(STEPS.length - 1, streak))] / 12);

/** The sound a right answer makes: the third and the fifth in a row (and every fifth after) are announced. */
export const comboSound = (streak: number): 'combo3' | 'combo5' | null => (streak === 3 ? 'combo3' : streak >= 5 && streak % 5 === 0 ? 'combo5' : null);

/** Words for a run of right answers, shown big for a moment. */
export function comboCall(streak: number) {
  if (streak >= 15) return 'LEGENDARY';
  if (streak >= 10) return 'UNSTOPPABLE';
  if (streak >= 5) return 'ON FIRE';
  if (streak >= 3) return 'COMBO';
  return null;
}

/** How hot the stage burns: 0 calm, 1 on a combo, 2 from five in a row. */
export const heat = (streak: number): 0 | 1 | 2 => (streak >= 5 ? 2 : streak >= 3 ? 1 : 0);
