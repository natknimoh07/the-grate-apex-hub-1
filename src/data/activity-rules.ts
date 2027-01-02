// Friend activity: what a learner shows their friends (owner, 2026-12-21: the Connect "Friend
// activity" card was always empty because nothing recorded or read it).
//
// A learner's app keeps their few latest milestones on their own profile document
// (`users/{uid}.recentActivity`), so a friend's profile read, which Connect already does, brings
// them along with no extra database read. A milestone is a lesson finished, a topic finished, an
// Apex Challenge taken, or one of the major ones friends can congratulate (owner, 2026-12-23):
// a topic finished, a streak of 7, 30 or 100 days, a league promotion, a new level, or a lesson
// count (10, 25, 50, 100). The learner can switch it off (`share_activity`, Friends page).
// Only a title and a time are kept: never answers, scores or XP.
//
// A major milestone also has a key (`m`, letters, digits and hyphens only) that is repeated in the
// profile's `milestoneKeys`: a congratulation is a bell note whose id carries that key, and the
// database rules accept it only while the key is there (firestore.grate-apex.rules `notificationOk`).

export type ActivityKind = 'lesson' | 'topic' | 'apex' | 'streak' | 'league' | 'level' | 'lessons';
export type RecentActivity = { k: ActivityKind; t: string; at: number; m?: string };

export const ACTIVITY_DAYS = 7;
export const ACTIVITY_KEPT = 6;
/** How many milestone keys the profile keeps (the newest). */
export const MILESTONE_KEYS_KEPT = 12;
const DAY_MS = 86_400_000;
const KINDS: readonly string[] = ['lesson', 'topic', 'apex', 'streak', 'league', 'level', 'lessons'];
const MAJOR: readonly string[] = ['topic', 'streak', 'league', 'level', 'lessons'];
const KEY_FORMAT = /^[a-z0-9-]{1,60}$/;

/** Streak days, lesson counts and levels that count as major. */
export const STREAK_MILESTONES = [7, 30, 100] as const;
export const LESSON_COUNT_MILESTONES = [10, 25, 50, 100] as const;
/** Every 5th level (5, 10, 15…): a level is only 150 XP, so every one would flood the feed. */
export const LEVEL_EVERY = 5;

/** What the profile holds, cleaned: only well-formed items from the last 7 days, newest first. */
export function parseRecent(value: unknown, now = Date.now()): RecentActivity[] {
  if (!Array.isArray(value)) return [];
  const items: RecentActivity[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const { k, t, at, m } = item as { k?: unknown; t?: unknown; at?: unknown; m?: unknown };
    if (typeof k !== 'string' || !KINDS.includes(k) || typeof at !== 'number' || !Number.isFinite(at)) continue;
    if (typeof t !== 'string' || t.length > 120) continue;
    if (at > now + DAY_MS || now - at > ACTIVITY_DAYS * DAY_MS) continue;
    const key = typeof m === 'string' && KEY_FORMAT.test(m) ? m : undefined;
    items.push({ k: k as ActivityKind, t: t.replace(/<\/?(?:i|b|sub|sup)>/g, '').trim(), at: Math.round(at), ...(key ? { m: key } : {}) });
  }
  return items.sort((a, b) => b.at - a.at);
}

/** The list after a new milestone: the same milestone is kept once (its newest time), at most 6, none older than 7 days. */
export function addRecent(current: unknown, item: RecentActivity, now = Date.now()): RecentActivity[] {
  const title = item.t.trim().slice(0, 120);
  const kept = parseRecent(current, now).filter((old) => !(old.k === item.k && old.t === title));
  return parseRecent([{ ...item, t: title }, ...kept], now).slice(0, ACTIVITY_KEPT);
}

/** What the card says after the friend's name. */
export function describeRecent(item: Pick<RecentActivity, 'k' | 't'>): string {
  if (item.k === 'topic') return item.t ? `finished the topic “${item.t}”` : 'finished a topic';
  if (item.k === 'apex') return item.t ? `took on the Apex Challenge in ${item.t}` : 'took on the Apex Challenge';
  if (item.k === 'streak') return item.t ? `reached a ${item.t}` : 'reached a streak milestone';
  if (item.k === 'league') return item.t ? `was promoted to the ${item.t}` : 'was promoted to a higher league';
  if (item.k === 'level') return item.t ? `reached ${item.t}` : 'reached a new level';
  if (item.k === 'lessons') return item.t ? `has now completed ${item.t}` : 'passed a lesson count';
  return item.t ? `completed “${item.t}”` : 'completed a lesson';
}

// ── Major milestones and congratulations ─────────────────────────────────────────────────────

/** Can a friend congratulate this? Needs a key too (items written before this feature have none). */
export function isMajor(item: Pick<RecentActivity, 'k' | 'm'>): boolean {
  return MAJOR.includes(item.k) && typeof item.m === 'string' && KEY_FORMAT.test(item.m);
}

/** Letters, digits and hyphens only, so it can sit inside a note id (parts are split on "_"). */
export function slugKey(...parts: (string | number)[]): string {
  return parts.map((part) => String(part).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')).filter(Boolean).join('-').slice(0, 60);
}

/** The milestone reached when a streak goes from `previous` to `current`, if any. */
export function streakMilestone(previous: number, current: number): number | null {
  return [...STREAK_MILESTONES].reverse().find((days) => previous < days && current >= days) ?? null;
}

/** The lesson count reached when the count goes from `previous` to `current`, if any. */
export function lessonCountMilestone(previous: number, current: number): number | null {
  return [...LESSON_COUNT_MILESTONES].reverse().find((count) => previous < count && current >= count) ?? null;
}

/** The level reached (a multiple of LEVEL_EVERY) when the level goes from `previous` to `current`, if any. */
export function levelMilestone(previous: number, current: number): number | null {
  const reached = Math.floor(current / LEVEL_EVERY) * LEVEL_EVERY;
  return reached >= LEVEL_EVERY && previous < reached ? reached : null;
}

/** The profile's list of milestone keys after adding one (newest kept, each once). */
export function addMilestoneKey(current: unknown, key: string): string[] {
  const old = Array.isArray(current) ? current.filter((value): value is string => typeof value === 'string' && KEY_FORMAT.test(value)) : [];
  return [...old.filter((value) => value !== key), key].slice(-MILESTONE_KEYS_KEPT);
}

/** After "congratulated you on …" / "Congratulations on …". */
export function cheerSubject(item: Pick<RecentActivity, 'k' | 't'>): string {
  if (item.k === 'topic') return `finishing “${item.t}”`;
  if (item.k === 'streak') return `your ${item.t}`;
  if (item.k === 'league') return `reaching the ${item.t}`;
  if (item.k === 'level') return `reaching ${item.t}`;
  if (item.k === 'lessons') return `completing ${item.t}`;
  return item.t;
}

export type CheerId = 'party' | 'proud' | 'fire' | 'star';

export const CHEERS: readonly { id: CheerId; emoji: string; label: string }[] = [
  { id: 'party', emoji: '🎉', label: 'Congratulations' },
  { id: 'proud', emoji: '👏', label: 'So proud of you' },
  { id: 'fire', emoji: '🔥', label: 'You’re on fire' },
  { id: 'star', emoji: '🌟', label: 'Amazing work' },
];

/** The words in the friend's bell, at most 100 characters (the database rules' limit for a note's text). */
export function cheerText(cheer: CheerId, item: Pick<RecentActivity, 'k' | 't'>): string {
  const what = cheerSubject(item);
  const build = (subject: string) => {
    if (cheer === 'proud') return `👏 So proud of you for ${subject}!`;
    if (cheer === 'fire') return `🔥 You’re on fire — ${subject}! Keep it up!`;
    if (cheer === 'star') return `🌟 Amazing work: ${subject}!`;
    return `🎉 Congratulations on ${subject}!`;
  };
  const text = build(what);
  if (text.length <= 100) return text;
  // A very long topic title: shorten it, keeping the closing quote.
  const room = 100 - (build('').length) - 2;
  return build(`${what.slice(0, Math.max(8, room))}…”`).slice(0, 100);
}

/** The id of the bell note: one congratulation per sender per milestone. */
export function cheerNoteId(me: string, key: string): string {
  return `cheer_${me}_${key}`;
}

/** XP the sender earns for a congratulation, and how many a day pay it (owner, 2026-12-23). */
export const CHEER_XP = 5;
export const CHEER_XP_PER_DAY = 10;
