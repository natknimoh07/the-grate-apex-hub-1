// XP battles as the app shows them. The rules themselves are applied only by the
// server (api/_battle-rules.mjs); these copies are for labels and must match it
// (tests/battle-race.test.mjs checks). Pure, for tests.

export type BattleDifficulty = 'easy' | 'medium' | 'hard' | 'mixed';
export type BattleCount = 10 | 20 | 30;

export const BATTLE_RULES = {
  right: 5,
  wrong: -2,
  skip: 0,
  winBonus: 20,
  counts: [10, 20, 30] as BattleCount[],
  inviteMinutes: 5,
  idleSeconds: 90,
  /** Right answers in a row, and what each is then worth. */
  combo: [{ from: 5, xp: 8 }, { from: 3, xp: 6 }],
  revenge: 10,
  revengeHours: 24,
  breaker: 10,
  flameFrom: 3,
  coinStreak: 5,
  streakCoins: 10,
  giantPoints: 2,
  suddenSeconds: 20,
  /** Extra rules, each off unless the challenger picks it. */
  stakes: [10, 25, 50],
  mostStake: 50,
  dailyStake: 100,
  raiseSeconds: 30,
  allInRight: 15,
  allInWrong: -10,
  bountyDays: 7,
};

export type BattleMode = 'duel' | 'triple' | 'tag';
export const MODE_OPTIONS: { value: BattleMode; label: string; hint: string }[] = [
  { value: 'duel', label: 'One on one', hint: 'You against one person.' },
  { value: 'triple', label: 'Triple threat', hint: 'Three players, everyone for themselves. One winner.' },
  { value: 'tag', label: 'Tag team', hint: 'Two against two. Your team scores the average of your two answers.' },
];
export const modeName = (value: string | null | undefined) => MODE_OPTIONS.find((option) => option.value === value)?.label ?? 'One on one';

/** What a stake is played for. */
export type StakeKind = 'coins' | 'xp';
export const stakeWord = (kind: StakeKind | undefined) => (kind === 'xp' ? 'XP' : 'coins');

/** What a right answer is worth when it makes `streak` in a row. */
export const rightXp = (streak: number) => BATTLE_RULES.combo.find((step) => streak >= step.from)?.xp ?? BATTLE_RULES.right;

/** Each question's points from a player's marks ("rrws"), combos and their all in question included (null: skipped). */
export function pointsByQuestion(marks: string, allIn: number | null = null): (number | null)[] {
  let streak = 0;
  return [...marks].map((mark, i) => {
    streak = mark === 'r' ? streak + 1 : 0;
    if (i === allIn) return mark === 'r' ? BATTLE_RULES.allInRight : BATTLE_RULES.allInWrong;
    return mark === 'r' ? rightXp(streak) : mark === 'w' ? BATTLE_RULES.wrong : null;
  });
}

/** Tag team: what a question is worth to the team (see pairPoints in api/_battle-rules.mjs). */
export function pairPoints(a: number | null | undefined, b: number | null | undefined) {
  const [high, low] = [Math.max(a ?? 0, b ?? 0), Math.min(a ?? 0, b ?? 0)];
  return high > 0 && low === BATTLE_RULES.wrong ? (high - 1) / 2 : (high + low) / 2;
}

type ScoredSide = { score: number; marks: string; pos: number; finishedAt: number; allIn?: number | null };
/** A side's score: one player's own, or a tag team's (a question counts once both have answered it). */
export function sideScore(sides: readonly ScoredSide[], count: number) {
  if (sides.length === 1) return sides[0].score;
  const [a, b] = sides.map((side) => pointsByQuestion(side.marks, side.allIn));
  const settled = Math.min(...sides.map((side) => (side.finishedAt ? count : side.pos)));
  let score = 0;
  for (let i = 0; i < settled; i++) score += pairPoints(a[i], b[i]);
  return score;
}

/** The Monday of this week, as the server counts it (Ghana time is UTC). */
export function battleWeek(now: number) {
  const back = (new Date(now).getUTCDay() + 6) % 7;
  return new Date(now - back * 86_400_000).toISOString().slice(0, 10);
}

export type WeekScore = { name?: string | null; wins: number; losses: number; draws: number; at?: number };
type WeekRecord = { of: string; with: Record<string, WeekScore> } | null | undefined;
/** Rival of the week: whoever I have battled most one on one since Monday (at least twice). */
export function rivalOfWeek(week: WeekRecord, now: number) {
  if (!week || week.of !== battleWeek(now)) return null;
  const played = (score: WeekScore) => score.wins + score.losses + score.draws;
  const [uid, score] = Object.entries(week.with ?? {}).sort(([, a], [, b]) => played(b) - played(a) || (b.at ?? 0) - (a.at ?? 0))[0] ?? [];
  return uid && score && played(score) >= 2 ? { uid, ...score } : null;
}

export const DIFFICULTY_OPTIONS: { value: BattleDifficulty; label: string; hint: string }[] = [
  { value: 'mixed', label: 'Mixed', hint: 'Any level' },
  { value: 'easy', label: 'Easy', hint: 'Recall what was taught' },
  { value: 'medium', label: 'Medium', hint: 'Connect two ideas' },
  { value: 'hard', label: 'Hard', hint: 'Apply and tell apart · +1 tier point' },
];

export const difficultyName = (value: string | null | undefined) => DIFFICULTY_OPTIONS.find((option) => option.value === value)?.label ?? 'Mixed';

export const TIERS = [
  { id: 'bronze', name: 'Bronze', from: 0 },
  { id: 'silver', name: 'Silver', from: 10 },
  { id: 'gold', name: 'Gold', from: 25 },
  { id: 'platinum', name: 'Platinum', from: 50 },
  { id: 'diamond', name: 'Diamond', from: 90 },
  { id: 'apex', name: 'Apex', from: 150 },
] as const;

export type TierId = (typeof TIERS)[number]['id'];

export function tierFor(points = 0) {
  let index = 0;
  TIERS.forEach((tier, i) => {
    if (points >= tier.from) index = i;
  });
  const next = TIERS[index + 1] ?? null;
  return { id: TIERS[index].id as TierId, name: TIERS[index].name as string, points, next: next ? { name: next.name as string, needed: next.from - points } : null };
}

export const tierName = (id: string | null | undefined) => TIERS.find((tier) => tier.id === id)?.name ?? 'Bronze';

/** Topic counts from public/battle-bank/index.json. */
export type BankTopic = { id: string; title: string; easy: number; medium: number; hard: number; unrated: number };
export type BankCourse = { id: string; name: string; total: number; topics: BankTopic[] };

/** How many questions the chosen topics have at a difficulty (mixed = all). */
export function available(topics: readonly BankTopic[], selected: readonly string[], difficulty: BattleDifficulty) {
  const chosen = selected.length ? topics.filter((topic) => selected.includes(topic.id)) : topics;
  const total = chosen.reduce((sum, topic) => sum + topic.easy + topic.medium + topic.hard + topic.unrated, 0);
  const exact = difficulty === 'mixed' ? total : chosen.reduce((sum, topic) => sum + topic[difficulty], 0);
  return { total, exact };
}

/** "3 in a row" style lines for a run of right answers, with what the next one is worth. */
export function streakLine(streak: number) {
  if (streak >= 10) return `${streak} in a row. Unstoppable. +${rightXp(streak + 1)} each`;
  if (streak >= 5) return `${streak} in a row. On fire. +${rightXp(streak + 1)} each`;
  if (streak >= 2) return `${streak} in a row. Next one +${rightXp(streak + 1)}`;
  return null;
}

/** Accuracy and pace for the results card. */
export function battleSummary(side: { right: number; wrong: number; skipped: number; finishedAt: number; lastAt: number }, startAt: number) {
  const answered = side.right + side.wrong;
  const done = side.right + side.wrong + side.skipped;
  const end = side.finishedAt || side.lastAt || startAt;
  return {
    accuracy: answered ? Math.round((side.right / answered) * 100) : 0,
    seconds: Math.max(0, Math.round((end - startAt) / 1000)),
    perQuestion: done ? Math.round(((end - startAt) / 1000 / done) * 10) / 10 : 0,
  };
}
