// Which parts of GrAte Apex each learner uses (owner, 2026-12-12: Apex Wrapped "a page
// where users see the features they've used the most and ones they have not used").
// Pure: tests/feature-use.test.mjs. The store is data/feature-use.ts.
//
// A feature counts as used when its page is opened (at most once every 20 minutes, so
// moving around inside it counts once), or when its action happens (a stump sent, a
// story posted). Each device keeps its own counts and the account keeps them all
// (`synced.featureUse`), so two devices add up instead of overwriting each other.
// Older use from before the tally existed is filled in from the quiz history and the
// other records (backfillCounts): the quiz history, every XP reward the account was given,
// starred questions, stories seen and chats pinned. A learner can also mark a feature as
// used themselves from "Not tried yet", for what none of these show.

export const FEATURE_IDS = [
  'lessons', 'practice', 'highYield', 'mock', 'review', 'flashcards', 'apexChallenge', 'daily', 'ai', 'focus',
  'readiness', 'weakest', 'spotter', 'sprint', 'pairs', 'customQuiz', 'scheduledMock', 'label', 'drills', 'tutor', 'planner',
  'simulations', 'starred', 'battles', 'liveQuiz', 'groups', 'messages', 'stumps', 'stories', 'games', 'goals',
] as const;

export type FeatureId = (typeof FEATURE_IDS)[number];

export type Feature = {
  id: FeatureId;
  name: string;
  /** One line on what it is, for "Not tried yet". */
  blurb: string;
  /** Where "Try it" opens. */
  href: string;
};

/** In the order "Not tried yet" suggests them: the most useful for exams first. */
export const FEATURES: readonly Feature[] = [
  { id: 'lessons', name: 'Lessons', blurb: 'Learn a topic step by step, with a quiz at the end.', href: '/learn?part=courses&open=lesson' },
  { id: 'practice', name: 'Practice questions', blurb: 'Questions from your courses, with the answers explained.', href: '/learn?part=courses&open=practice' },
  { id: 'highYield', name: 'Apex High Yield', blurb: 'Real past papers and predicted papers, sat like the exam.', href: '/learn/past-questions' },
  { id: 'mock', name: 'Mock exams', blurb: 'A timed paper, marked by topic so you know what to revise.', href: '/learn/mock-exam' },
  { id: 'review', name: 'Spaced review', blurb: 'What you are most likely to forget comes back first.', href: '/learn/review' },
  { id: 'flashcards', name: 'Flashcards', blurb: 'Open a lesson and choose Flashcards.', href: '/learn?part=courses&open=flashcards' },
  { id: 'apexChallenge', name: 'Apex Challenge', blurb: 'Ten seconds a question. How far can you go?', href: '/learn/apex' },
  { id: 'daily', name: 'Daily 10', blurb: 'Ten questions a day from what you have studied.', href: '/learn?part=practise&open=daily' },
  { id: 'ai', name: 'Apex AI', blurb: 'Ask anything: concepts, memory tricks and quick quizzes.', href: '/learn/chat' },
  { id: 'focus', name: 'Focus timer', blurb: '25 minutes of study, 5 of rest. It keeps your streak.', href: '/learn/focus' },
  { id: 'readiness', name: 'Exam readiness', blurb: 'How ready you are for each course, and what to study next.', href: '/learn/readiness' },
  { id: 'weakest', name: 'Your weakest 20', blurb: 'The questions you miss most, worst first.', href: '/learn?part=practise&open=weakest' },
  { id: 'spotter', name: 'Spotter', blurb: 'Timed stations on pictures and 3D models, on the topic you pick.', href: '/learn/spotter' },
  { id: 'sprint', name: '2-minute sprint', blurb: 'As many right answers as you can in two minutes.', href: '/learn/quiz?exam=sprint' },
  { id: 'pairs', name: 'Confused pairs', blurb: 'Terms you mix up, drilled side by side.', href: '/learn?part=practise&open=pairs' },
  { id: 'customQuiz', name: 'Custom quiz', blurb: 'Pick the lessons, the number of questions and a timer.', href: '/learn/custom-quiz' },
  { id: 'scheduledMock', name: 'Scheduled mock exams', blurb: 'One-attempt mocks that open at a set time, with your class.', href: '/learn/mocks' },
  { id: 'label', name: 'Label a diagram', blurb: 'A lecture diagram with its labels covered.', href: '/learn/label' },
  { id: 'drills', name: 'Anatomy drills', blurb: 'Find each part in 3D, work out what an injury hits, learn to read micrographs, and put Embryology in order.', href: '/learn/anatomy-drills' },
  { id: 'tutor', name: 'Voice tutor', blurb: 'Talk a topic through out loud.', href: '/learn/tutor' },
  { id: 'planner', name: 'Timetable and plans', blurb: 'Your weekly calendar and a lesson path for your goals.', href: '/learn/planner' },
  { id: 'simulations', name: 'Simulations', blurb: 'See physiology move instead of reading about it.', href: '/learn/physiology?tab=simulations' },
  { id: 'starred', name: 'Starred questions', blurb: 'Star a question while practising to go over it again.', href: '/learn/starred' },
  { id: 'battles', name: 'Battles', blurb: 'Race a classmate on the same questions.', href: '/social/new-battle' },
  { id: 'liveQuiz', name: 'Live Quiz', blurb: 'Join a quiz everyone answers at the same time.', href: '/live' },
  { id: 'groups', name: 'Study groups', blurb: 'Study and talk with your classmates.', href: '/social/groups' },
  { id: 'messages', name: 'Messages', blurb: 'Chat one to one with a classmate.', href: '/social/messages' },
  { id: 'stumps', name: 'Stump a friend', blurb: 'After a quiz, send a friend the question that got you.', href: '/learn' },
  { id: 'stories', name: 'Stories', blurb: 'Share a study moment with your classmates.', href: '/?open=story' },
  { id: 'games', name: 'Games', blurb: 'Learn with quick games like Med Term Scramble.', href: '/games' },
  { id: 'goals', name: 'Goals', blurb: 'Set a target and watch yourself reach it.', href: '/goals' },
];

const BY_ID = new Map(FEATURES.map((feature) => [feature.id, feature]));
export const featureById = (id: string): Feature | undefined => BY_ID.get(id as FeatureId);
export const isFeatureId = (id: unknown): id is FeatureId => typeof id === 'string' && BY_ID.has(id as FeatureId);

type Params = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

const EXAM_KINDS: Record<string, FeatureId> = {
  mock: 'mock', spotter: 'spotter', daily: 'daily', sprint: 'sprint', pairs: 'pairs', weakest: 'weakest', drill: 'drills', micro: 'drills',
};

/** Practice on an original course (/learn/hb-practice), from its query. */
function coursePracticeFeature(get: (key: string) => string | undefined): FeatureId {
  if (get('apex') === '1') return 'apexChallenge';
  if (get('review')) return 'review';
  if (get('custom') === '1') return 'customQuiz';
  if (get('ptopic') || get('set') || get('mock') || get('paper') || get('exam')) return 'highYield';
  return 'practice';
}

const PAGES: Record<string, FeatureId> = {
  '/learn/lesson': 'lessons',
  '/learn/topic-learn': 'lessons',
  '/learn/flashcards': 'flashcards',
  '/learn/past-questions': 'highYield',
  '/learn/high-yield': 'highYield',
  '/learn/apex': 'apexChallenge',
  '/learn/mock-exam': 'mock',
  '/learn/mocks': 'scheduledMock',
  '/learn/mock-session': 'scheduledMock',
  '/learn/spotter': 'spotter',
  '/learn/readiness': 'readiness',
  '/learn/review': 'review',
  '/learn/custom-quiz': 'customQuiz',
  '/learn/label': 'label',
  '/learn/anatomy-drills': 'drills',
  '/learn/chat': 'ai',
  '/learn/tutor': 'tutor',
  '/learn/focus': 'focus',
  '/learn/sign-language': 'lessons',
  '/learn/lesson-videos': 'lessons',
  '/learn/sign-lesson': 'lessons',
  '/learn/planner': 'planner',
  '/learn/simulation': 'simulations',
  '/learn/starred': 'starred',
  '/social/battle': 'battles',
  '/social/new-battle': 'battles',
  '/live': 'liveQuiz',
  '/live/host': 'liveQuiz',
  '/social/groups': 'groups',
  '/social/group': 'groups',
  '/social/messages': 'messages',
  '/social/message': 'messages',
  '/games': 'games',
  '/goals': 'goals',
};

/** The feature a page belongs to (null for pages that are not a feature, like Home or Settings). */
export function featureForRoute(pathname: string, params: Params = {}): FeatureId | null {
  const path = (pathname.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  const get = (key: string) => one(params[key]);
  if (path === '/learn/hb-lesson') return get('tab') === 'cards' ? 'flashcards' : 'lessons';
  if (path === '/learn/hb-practice') return coursePracticeFeature(get);
  if (path === '/learn/quiz') {
    const exam = get('exam');
    if (exam) return EXAM_KINDS[exam] ?? 'practice';
    return get('lesson') && !get('practice') ? 'lessons' : 'practice';
  }
  if (path.startsWith('/games/')) return 'games';
  return PAGES[path] ?? null;
}

// ── The tally ───────────────────────────────────────────────────────────────

export type UseCount = { n: number; last: number };
export type DeviceUses = { at: number; uses: Record<string, UseCount> };
/** `since`: when this account's tally first counted a use (the earliest of its copies). */
export type FeatureTally = { devices: Record<string, DeviceUses>; since?: number };

/** The same feature opened again within this time counts once. */
export const COUNT_GAP_MS = 20 * 60_000;
/** Only the devices used most recently are kept (an account rarely has more). */
export const MAX_DEVICES = 5;

export const emptyTally = (): FeatureTally => ({ devices: {} });

const count = (value: unknown): UseCount | null => {
  const v = value as Partial<UseCount> | null | undefined;
  if (!v || typeof v !== 'object') return null;
  const n = typeof v.n === 'number' && Number.isFinite(v.n) ? Math.max(0, Math.floor(v.n)) : 0;
  const last = typeof v.last === 'number' && Number.isFinite(v.last) ? v.last : 0;
  return n > 0 ? { n, last } : null;
};

/** A tally read from storage or the account, with anything malformed left out. */
export function cleanTally(value: unknown): FeatureTally {
  const out = emptyTally();
  const devices = (value as Partial<FeatureTally> | null | undefined)?.devices;
  if (!devices || typeof devices !== 'object') return out;
  for (const [device, entry] of Object.entries(devices)) {
    if (!entry || typeof entry !== 'object' || !device) continue;
    const uses: Record<string, UseCount> = {};
    for (const [feature, raw] of Object.entries((entry as DeviceUses).uses ?? {})) {
      const c = count(raw);
      if (c && isFeatureId(feature)) uses[feature] = c;
    }
    const at = typeof (entry as DeviceUses).at === 'number' ? (entry as DeviceUses).at : 0;
    out.devices[device] = { at, uses };
  }
  const since = (value as Partial<FeatureTally> | null | undefined)?.since;
  if (typeof since === 'number' && Number.isFinite(since) && since > 0) out.since = since;
  return prune(out);
}

function prune(tally: FeatureTally): FeatureTally {
  const entries = Object.entries(tally.devices);
  if (entries.length <= MAX_DEVICES) return tally;
  entries.sort((a, b) => b[1].at - a[1].at);
  return withSince({ devices: Object.fromEntries(entries.slice(0, MAX_DEVICES)) }, tally.since);
}

const withSince = (tally: FeatureTally, since: number | undefined): FeatureTally => (since ? { ...tally, since } : tally);

/** One use of a feature on this device. `changed` is false when it was counted moments ago. */
export function addUse(tally: FeatureTally, device: string, feature: FeatureId, now: number): { tally: FeatureTally; changed: boolean } {
  const mine = tally.devices[device] ?? { at: 0, uses: {} };
  const before = mine.uses[feature];
  if (before && now - before.last < COUNT_GAP_MS && now >= before.last) return { tally, changed: false };
  const next: DeviceUses = { at: Math.max(mine.at, now), uses: { ...mine.uses, [feature]: { n: (before?.n ?? 0) + 1, last: now } } };
  return { tally: prune(withSince({ devices: { ...tally.devices, [device]: next } }, tally.since ?? now)), changed: true };
}

/** Two copies of the tally (this device's and the account's): each device keeps its larger counts. */
export function mergeTallies(a: FeatureTally | undefined, b: FeatureTally | undefined): FeatureTally {
  const left = cleanTally(a);
  const right = cleanTally(b);
  const devices: Record<string, DeviceUses> = { ...left.devices };
  for (const [device, entry] of Object.entries(right.devices)) {
    const mine = devices[device];
    if (!mine) { devices[device] = entry; continue; }
    const uses: Record<string, UseCount> = { ...mine.uses };
    for (const [feature, c] of Object.entries(entry.uses)) {
      const have = uses[feature];
      uses[feature] = !have ? c : { n: Math.max(have.n, c.n), last: Math.max(have.last, c.last) };
    }
    devices[device] = { at: Math.max(mine.at, entry.at), uses };
  }
  const starts = [left.since, right.since].filter((n): n is number => typeof n === 'number');
  return prune(withSince({ devices }, starts.length ? Math.min(...starts) : undefined));
}

/** Uses of each feature across all devices. */
export function tallyTotals(tally: FeatureTally): Partial<Record<FeatureId, number>> {
  const out: Partial<Record<FeatureId, number>> = {};
  for (const entry of Object.values(tally.devices)) {
    for (const [feature, c] of Object.entries(entry.uses)) {
      if (isFeatureId(feature)) out[feature] = (out[feature] ?? 0) + c.n;
    }
  }
  return out;
}

// ── Use from before the tally ───────────────────────────────────────────────

export type BackfillInput = {
  quizzes: readonly {
    kind: string;
    customQuiz?: { exam?: { kind: string } } | null;
    coursePractice?: { retake: string } | null;
  }[];
  lessonsCompleted: number;
  /** Battles finished (XP awarded for a battle room). */
  battles: number;
  focusSessions: number;
  /** Flashcards with a review schedule. */
  flashcards: number;
  /** Every XP reward key the account was ever given (progress.awardedKeys, already loaded). */
  awardKeys?: readonly string[];
  /** Other signs of use that are already on the device or in the account copy. */
  signs?: UseSigns;
};

/** Small records that show a feature was used, without any extra reads. */
export type UseSigns = {
  starred?: number;
  storiesSeen?: number;
  /** Chats the learner pinned, archived or muted: ids with "_" are one-to-one chats, others groups. */
  chatIds?: readonly string[];
  stumpShortcuts?: number;
  examDateSet?: boolean;
};

/** What one finished quiz was, from how it was saved. */
export function featureForQuiz(quiz: BackfillInput['quizzes'][number]): FeatureId {
  if (quiz.kind === 'apex') return 'apexChallenge';
  if (quiz.kind === 'review') return 'review';
  const exam = quiz.customQuiz?.exam?.kind;
  if (exam) return EXAM_KINDS[exam] ?? 'practice';
  if (quiz.coursePractice?.retake) {
    const query = quiz.coursePractice.retake.split('?')[1] ?? '';
    const params = new URLSearchParams(query);
    return coursePracticeFeature((key) => params.get(key) ?? undefined);
  }
  if (quiz.customQuiz) return 'customQuiz';
  return 'practice';
}

/** Which feature an XP reward was for, from its key (`${sourceType}:${sourceId}`). */
export function featureForAwardKey(key: string): FeatureId | null {
  if (key.startsWith('milestone:')) return null;
  if (key.startsWith('practice:cheer:')) return null; // the thank-you XP for congratulating a friend is not practice
  if (key.startsWith('quiz:battle-room:') || key.startsWith('quiz:battle:')) return 'battles';
  if (key.startsWith('apex:')) return 'apexChallenge';
  if (key.startsWith('review:')) return 'review';
  if (key.startsWith('practice:label-diagram:')) return 'label';
  if (key.startsWith('practice:game:')) return 'games';
  if (key.startsWith('practice:ai-questions:')) return 'ai';
  const course = /^practice:hb:[^:]+:(.+):[^:]+$/.exec(key);
  if (course) {
    const mode = course[1];
    if (mode === 'apex') return 'apexChallenge';
    if (mode === 'custom') return 'customQuiz';
    if (mode.startsWith('review-')) return 'review';
    if (/^(mock\d+|paper-|topic-)/.test(mode)) return 'highYield';
    return 'practice';
  }
  if (key.startsWith('practice:')) return 'practice';
  // A lesson or topic quiz: its key is the attempt's id.
  if (key.startsWith('quiz:')) return 'lessons';
  return null;
}

/** Counts that the app's other records already show, for the time before the tally. */
export function backfillCounts(input: BackfillInput): Partial<Record<FeatureId, number>> {
  // The quiz history (this device) and the XP keys (the account) see the same quizzes,
  // so each feature takes the larger of the two rather than both.
  const fromQuizzes: Partial<Record<FeatureId, number>> = {};
  for (const quiz of input.quizzes) {
    const feature = featureForQuiz(quiz);
    fromQuizzes[feature] = (fromQuizzes[feature] ?? 0) + 1;
  }
  const fromKeys: Partial<Record<FeatureId, number>> = {};
  for (const key of input.awardKeys ?? []) {
    const feature = featureForAwardKey(key);
    if (feature) fromKeys[feature] = (fromKeys[feature] ?? 0) + 1;
  }
  const out: Partial<Record<FeatureId, number>> = {};
  const add = (feature: FeatureId, n: number) => { if (n > 0) out[feature] = Math.max(out[feature] ?? 0, n); };
  for (const feature of FEATURE_IDS) add(feature, Math.max(fromQuizzes[feature] ?? 0, fromKeys[feature] ?? 0));
  add('lessons', Math.max(out.lessons ?? 0, input.lessonsCompleted));
  add('battles', Math.max(out.battles ?? 0, input.battles));
  add('focus', input.focusSessions);
  // A card scheduled means the flashcards were used; ten cards count as one sitting.
  add('flashcards', Math.ceil(input.flashcards / 10));
  const signs = input.signs ?? {};
  add('starred', signs.starred ?? 0);
  add('stories', Math.ceil((signs.storiesSeen ?? 0) / 5));
  add('stumps', signs.stumpShortcuts ?? 0);
  add('planner', signs.examDateSet ? 1 : 0);
  const chats = signs.chatIds ?? [];
  add('messages', chats.filter((id) => id.includes('_')).length);
  add('groups', chats.filter((id) => !id.includes('_')).length);
  return out;
}

/** The tally and the backfill together: the larger of the two per feature (they count the same use). */
export function combinedCounts(tally: Partial<Record<FeatureId, number>>, backfill: Partial<Record<FeatureId, number>>) {
  const out: Partial<Record<FeatureId, number>> = {};
  for (const feature of FEATURE_IDS) {
    const n = Math.max(tally[feature] ?? 0, backfill[feature] ?? 0);
    if (n > 0) out[feature] = n;
  }
  return out;
}

export type RankedFeature = Feature & { count: number };

/** Most used first (ties in catalogue order), and the ones never used, in catalogue order. */
export function rankFeatures(counts: Partial<Record<FeatureId, number>>): { used: RankedFeature[]; unused: Feature[] } {
  const used = FEATURES.filter((feature) => (counts[feature.id] ?? 0) > 0)
    .map((feature, index) => ({ feature: { ...feature, count: counts[feature.id] ?? 0 }, index }))
    .sort((a, b) => b.feature.count - a.feature.count || a.index - b.index)
    .map((item) => item.feature);
  const unused = FEATURES.filter((feature) => !(counts[feature.id] ?? 0));
  return { used, unused };
}

// ── What "Not spotted yet" may list ────────────────────────────────────────

/**
 * Features whose earlier use the app can see in its own records (the quiz history, the
 * XP rewards, the focus log and the flashcard schedule). Anything else is only counted
 * once the tally runs, so it is listed as not used only after the tally has watched for
 * TALLY_TRUSTED_AFTER_MS (owner, 2026-12-12: show only what is tracked, not "I've used it").
 */
export const HISTORY_FEATURES: ReadonlySet<FeatureId> = new Set<FeatureId>([
  'lessons', 'practice', 'highYield', 'mock', 'review', 'flashcards', 'apexChallenge', 'daily', 'focus',
  'weakest', 'spotter', 'sprint', 'pairs', 'customQuiz', 'label', 'drills', 'battles',
]);

export const TALLY_TRUSTED_AFTER_MS = 30 * 24 * 60 * 60_000;

/** The unused features the app can vouch for, and how many more it cannot tell about yet. */
export function spottableUnused(unused: readonly Feature[], tallySince: number | null | undefined, now: number): { list: Feature[]; unsure: number } {
  const trusted = typeof tallySince === 'number' && now - tallySince >= TALLY_TRUSTED_AFTER_MS;
  const list = unused.filter((feature) => trusted || HISTORY_FEATURES.has(feature.id));
  return { list, unsure: unused.length - list.length };
}
