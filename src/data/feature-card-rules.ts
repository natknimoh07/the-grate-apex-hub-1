// The card shown when the app is opened: a feature this learner is not using (owner, 2026-12-23: for new
// and existing learners, "about the features they've not been making use of", each time the app opens).
// Pure: tests/feature-cards.test.mjs. The store is data/feature-cards.ts, the card components/launch-card.tsx.
import { type Feature, type FeatureId, FEATURES, type FeatureTally, spottableUnused, TALLY_TRUSTED_AFTER_MS } from '@/data/feature-use-rules';

/** Coming back after this long away counts as opening the app again (installed apps are resumed, not reloaded). */
export const NEW_OPEN_AFTER_MS = 30 * 60_000;
/** A feature last used longer ago than this is "not used for a while". */
export const LAPSED_AFTER_MS = 30 * 24 * 60 * 60_000;

// These run on the HB2 lessons, so an HB1 learner is not sent to them.
const HB2_ONLY: ReadonlySet<FeatureId> = new Set<FeatureId>(['mock', 'label', 'apexChallenge', 'drills', 'simulations']);
// Starts from the end of a quiz, so there is no page to open.
const NO_PAGE: ReadonlySet<FeatureId> = new Set<FeatureId>(['stumps']);

export type CardFeature = Feature & { reason: 'never' | 'lapsed' };

export type CardInput = {
  unused: readonly Feature[];
  tally: FeatureTally;
  now: number;
  classId: string | null | undefined;
  /** What this learner's own study makes possible today. */
  can: { review: boolean; daily: boolean; weakest: boolean; pairs: boolean };
  /** A lesson already completed, for its flashcards. */
  lastLessonId?: string | null;
};

/** The newest use of each feature, across the account's devices. */
export function lastUses(tally: FeatureTally): Partial<Record<FeatureId, number>> {
  const out: Partial<Record<FeatureId, number>> = {};
  for (const device of Object.values(tally.devices)) {
    for (const [id, use] of Object.entries(device.uses)) out[id as FeatureId] = Math.max(out[id as FeatureId] ?? 0, use.last);
  }
  return out;
}

/** Features worth a card: never used (only where the app can tell), then not used for a month. */
export function cardFeatures(input: CardInput): CardFeature[] {
  const { tally, now, can } = input;
  const possible = (feature: Feature) => {
    const { id } = feature;
    if (NO_PAGE.has(id) || (input.classId === 'HB1' && HB2_ONLY.has(id))) return false;
    if (id === 'review' || id === 'sprint') return can.review;
    if (id === 'daily') return can.daily;
    if (id === 'weakest') return can.weakest;
    if (id === 'pairs') return can.pairs;
    if (id === 'flashcards') return Boolean(input.lastLessonId);
    return true;
  };
  const opens = (feature: Feature) =>
    feature.id === 'flashcards' ? `/learn/hb-lesson?lesson=${encodeURIComponent(input.lastLessonId ?? '')}&tab=cards` : feature.href;
  const never = spottableUnused(input.unused, tally.since, now).list;
  // Longer ago than a month: by its last counted use, or (used before counting began) once a month has been counted.
  const last = lastUses(tally);
  const counted = typeof tally.since === 'number' && now - tally.since >= TALLY_TRUSTED_AFTER_MS;
  const unusedIds = new Set(input.unused.map((feature) => feature.id));
  const lapsed = FEATURES.filter((feature) => !unusedIds.has(feature.id) && (last[feature.id] ? now - last[feature.id]! > LAPSED_AFTER_MS : counted));
  return [
    ...never.filter(possible).map((feature) => ({ ...feature, href: opens(feature), reason: 'never' as const })),
    ...lapsed.filter(possible).map((feature) => ({ ...feature, href: opens(feature), reason: 'lapsed' as const })),
  ];
}

export type CardLog = { shown: Partial<Record<FeatureId, number>> };

/** A different one each time: those not shown yet in order, then the one shown longest ago. */
export function nextCard(list: readonly CardFeature[], log: CardLog): CardFeature | null {
  let best: CardFeature | null = null;
  for (const feature of list) {
    if (!best || (log.shown[feature.id] ?? 0) < (log.shown[best.id] ?? 0)) best = feature;
  }
  return best;
}

/** The lively-themes card comes back at most this many times if it is never answered. */
export const LIVELY_CARD_TIMES = 4;
/** `seen`: how often this device has shown it ('0', '1'…), or 'answered' once the learner tapped or closed it. */
export function livelyCardWanted(seen: string | null) {
  if (seen === null) return true;
  const times = Number(seen);
  return Number.isInteger(times) && times >= 0 && times < LIVELY_CARD_TIMES;
}
