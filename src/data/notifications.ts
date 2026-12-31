import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Href } from 'expo-router';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useSyncExternalStore } from 'react';

import type { IconName } from '@/components/ui/icon';
import { progressCopy } from '@/data/account-sync';
import { getTopic } from '@/data/curriculum';
import { getExploreItems, isNewItem } from '@/data/explore';
import type { LearningEvent } from '@/data/learning/events';
import type { MemoryModel } from '@/data/learning/memory';
import { dayKey, DAY_MS, endOfDay, startOfDay } from '@/data/learning/time';
import { getStreakStatus } from '@/data/progression';
import { getRankProgress } from '@/data/ranks';
import { type DailyLine, dayVoice, say } from '@/data/two-voices';
import { auth, db } from '@/lib/firebase';
import { routes } from '@/lib/routes';

// Notifications are DERIVED from real learning state (what is due, the
// streak, milestones, new GRATEAPEX features) — nothing is invented. Only
// the "read" marks are stored: on this device and on the account, so every
// device signed in to the account agrees on what has been read.

export type NotificationGroup = 'learning' | 'updates';

export type AppNotification = {
  id: string; // stable, so read marks survive re-derivation
  group: NotificationGroup;
  title: string;
  body: string;
  at: number;
  href?: Href;
  icon: IconName;
  tone: 'primary' | 'gold' | 'warning' | 'success';
};

type Inputs = {
  memory: MemoryModel;
  events: readonly LearningEvent[];
  streak: number;
  lastActivityDate: string | null;
  xp: number;
  now: number;
  /** A review was done today: the "reinforcement is ready" reminder stops for the day. */
  reviewedToday?: boolean;
  /**
   * Today's quest state (owner, 2026-12-22): the bell asks "have you done your Daily 10 / weakest 20 /
   * stamped a friend?" while they are undone, from the hour each one is first asked about.
   */
  quest?: { dailyDone: boolean; dailyPossible: boolean; weakestDone: boolean; weakestLeft: number | null; stampDone: boolean };
  /** Finished simulations waiting to be repeated, newest first (data/simulations/progress-rules.ts). */
  simulations?: { lessonId: string; dueAt: number; revisits: number; name: string }[];
};

/** The local hours from which the bell asks about each daily habit, matching the server's reminder slots. */
export const QUEST_ASK_FROM = { daily: 8, weakest: 15, stamp: 17 } as const;

export function buildNotifications({ memory, events, streak, lastActivityDate, xp, now, reviewedToday = false, quest, simulations = [] }: Inputs): AppNotification[] {
  const items: AppNotification[] = [];
  const today = startOfDay(now);
  const hour = new Date(now).getHours();
  // Half of these are in pidgin, by the day (data/two-voices.ts); phone alerts take the same turns.
  const inVoice = (line: DailyLine, english: { title: string; body: string }, pidgin: { title: string; body: string }) => say(dayVoice(dayKey(now), line), english, pidgin);
  if (quest) {
    const day = dayKey(now);
    if (!quest.dailyDone && quest.dailyPossible && hour >= QUEST_ASK_FROM.daily) {
      items.push({ id: `quest-daily-${day}`, group: 'learning', ...inVoice('daily', { title: 'Have you done your Daily 10 today?', body: 'Ten mixed questions on what you are about to forget. Takes about three minutes.' }, { title: 'Chale, how far? 👋', body: 'You learn finish anaa you still dey top? Your Daily 10 dey wait, three minutes and you finish.' }), at: today + QUEST_ASK_FROM.daily * 3_600_000, href: '/learn?open=daily' as Href, icon: 'reinforce', tone: 'primary' });
    }
    if (!quest.weakestDone && (quest.weakestLeft ?? 0) > 0 && hour >= QUEST_ASK_FROM.weakest) {
      items.push({ id: `quest-weakest-${day}`, group: 'learning', ...inVoice('weakest', { title: 'Have you practised your weakest 20?', body: 'The questions you miss most are waiting. A few minutes now makes them stick.' }, { title: 'Your weakest 20 dey wait 🎯', body: 'These questions hard small, but you go fit. Do them now, e go stick.' }), at: today + QUEST_ASK_FROM.weakest * 3_600_000, href: '/learn?open=weakest' as Href, icon: 'challenge', tone: 'warning' });
    }
    if (!quest.stampDone && hour >= QUEST_ASK_FROM.stamp) {
      items.push({ id: `quest-stamp-${day}`, group: 'learning', ...inVoice('evening', { title: 'Have you stamped a friend today?', body: 'Send a friend a question. Stamp every day for more XP each time.' }, { title: 'You stamp your friend today anaa? 👀', body: 'Send one question give your friend. Stamp every day, the XP go dey rise.' }), at: today + QUEST_ASK_FROM.stamp * 3_600_000, href: '/social' as Href, icon: 'sparkle', tone: 'gold' });
    }
  }
  const concepts = Array.from(memory.concepts.values()).filter((concept) => concept.dueAt !== null);
  const dueToday = concepts.filter((concept) => concept.dueAt! <= endOfDay(now));
  const overdue = dueToday.filter((concept) => concept.dueAt! < today);

  // Once a review was done today, today's reminder is gone (owner, 2026-10-19).
  if (dueToday.length > 0 && !reviewedToday) {
    items.push({
      id: `due-${dayKey(now)}`,
      group: 'learning',
      title: say(dayVoice(dayKey(now), 'review'), 'Your next reinforcement is ready.', 'Your review dey wait 🧠'),
      body: `${dueToday.length} concept${dueToday.length === 1 ? '' : 's'} due today${overdue.length ? ` · ${overdue.length} overdue` : ''}. ${say(dayVoice(dayKey(now), 'review'), 'Reviewing now protects your mastery.', 'Do am now, make you no forget.')}`,
      at: today,
      href: routes.review({ focus: 'due' }),
      icon: 'reinforce',
      tone: overdue.length ? 'warning' : 'primary',
    });
  }

  // One entry for all of them; it is new (unread) only when another simulation comes due.
  if (simulations.length) {
    const [latest] = simulations;
    const more = simulations.length - 1;
    items.push({
      id: `sim-due-${latest.lessonId}-${latest.revisits}`,
      group: 'learning',
      title: more ? `${simulations.length} simulations are ready to repeat.` : 'A simulation is ready to repeat.',
      body: `${latest.name}${more ? ` and ${more} more` : ''}: answer the predictions again and see what you still remember.`,
      at: latest.dueAt,
      href: more ? routes.simulations() : routes.simulation(latest.lessonId),
      icon: 'reinforce',
      tone: 'primary',
    });
  }

  if (getStreakStatus(streak, lastActivityDate, new Date(now)) === 'continueToday') {
    items.push({
      id: `streak-${dayKey(now)}`,
      group: 'learning',
      ...inVoice('evening', { title: 'Keep the momentum.', body: `Complete a lesson today to keep your ${streak}-day streak.` }, { title: `Your ${streak}-day streak 🔥`, body: 'Make you no let your streak die oo, do one quiz sharp.' }),
      at: today,
      href: routes.learn(),
      icon: 'streak',
      tone: 'gold',
    });
  }

  const rank = getRankProgress(xp);
  if (rank && !rank.isTopRank && rank.xpToNextRank !== null && (rank.percentToNextRank ?? 0) >= 85) {
    items.push({
      id: `rank-near-${rank.rank.id}`,
      group: 'learning',
      title: 'Your next rank is close.',
      body: `${rank.xpToNextRank.toLocaleString()} XP to go.`,
      at: today,
      href: routes.progress(),
      icon: 'rank',
      tone: 'gold',
    });
  }

  // Milestones from the last two weeks.
  const since = now - 14 * DAY_MS;
  for (const event of events) {
    if (event.at < since) break; // newest first
    const topic = event.topicId ? getTopic(event.topicId)?.title : undefined;
    const data = event.data ?? {};
    if (event.type === 'TOPIC_COMPLETED') {
      items.push({ id: `event-${event.id}`, group: 'learning', title: 'Topic completed', body: topic ? `You finished every lesson in ${topic}.` : 'You finished every lesson in a topic.', at: event.at, href: event.topicId ? routes.topic(event.topicId) : undefined, icon: 'achievement', tone: 'gold' });
    } else if (event.type === 'CONCEPT_MASTERED') {
      items.push({ id: `event-${event.id}`, group: 'learning', title: 'Concept mastered', body: topic ? `A concept in ${topic} reached mastery.` : 'A concept reached mastery.', at: event.at, icon: 'mastery', tone: 'success' });
    } else if (event.type === 'APEX_CHALLENGE_COMPLETED' && typeof data.percentage === 'number') {
      items.push({ id: `event-${event.id}`, group: 'learning', title: `Apex Challenge: ${data.percentage}%`, body: 'Your run is saved. See every answer in the results.', at: event.at, href: event.refId ? routes.results(event.refId) : undefined, icon: 'challenge', tone: 'gold' });
    } else if (event.type === 'QUIZ_COMPLETED' && typeof data.percentage === 'number' && data.percentage >= 90) {
      items.push({ id: `event-${event.id}`, group: 'learning', title: `Excellent quiz: ${data.percentage}%`, body: topic ? `Strong work in ${topic}.` : 'Strong work.', at: event.at, href: event.refId ? routes.results(event.refId) : undefined, icon: 'xp', tone: 'gold' });
    }
    if (items.length > 24) break;
  }

  // New GRATEAPEX features (the same items Explore marks "New").
  for (const item of getExploreItems()) {
    if (!isNewItem(item, new Date(now))) continue;
    items.push({
      id: `feature-${item.id}`,
      group: 'updates',
      title: `New: ${item.title}`,
      body: item.summary,
      at: new Date(`${item.publishedAt}T09:00:00`).getTime(),
      href: `/explore/discovery?id=${item.id}` as Href,
      icon: 'sparkle',
      tone: 'primary',
    });
  }

  return items.sort((a, b) => b.at - a.at);
}

// ── Read marks (this device and the account) ──────────────────────────
// Saved on the device and on the learner's private progress/{uid} document
// (`notificationsRead`, owner-only in the live rules), so a notification read
// on one device is read on every device signed in to the account. Other
// devices pick up new marks when the app opens, comes back to the screen, or
// at most every half hour while it is open.

const STORAGE_KEY = 'grateapex_notifications_read';
const LIMIT = 400;
// The first look uses the read of progress/{uid} the app makes at sign-in anyway; it is read again only this
// long after (every 2 minutes until 2026-12-31, on every return to the app).
const REMOTE_EVERY_MS = 30 * 60 * 1000;
let read = new Set<string>();
let owner: string | null | undefined; // the account `read` belongs to (undefined = not loaded)
let loading: Promise<void> | null = null;
let remoteAt = 0;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function idsOf(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
}

const keyFor = (uid: string | null) => (uid ? `${STORAGE_KEY}:${uid}` : STORAGE_KEY);

/** Adds marks; returns true when something new was added. */
function addMarks(ids: readonly string[]) {
  const fresh = ids.filter((id) => !read.has(id));
  if (!fresh.length) return false;
  read = new Set([...read, ...fresh]);
  notify();
  return true;
}

async function load() {
  await auth.authStateReady();
  const uid = auth.currentUser?.uid ?? null;
  if (owner !== uid) {
    owner = uid;
    read = new Set();
    remoteAt = 0;
    notify();
    try {
      // Marks saved before they were per account still count for this one.
      const [mine, older] = await Promise.all([AsyncStorage.getItem(keyFor(uid)), uid ? AsyncStorage.getItem(STORAGE_KEY) : null]);
      addMarks([...idsOf(JSON.parse(mine ?? '[]')), ...idsOf(JSON.parse(older ?? '[]'))]);
    } catch (problem) {
      console.warn('Could not load notification read marks:', problem);
    }
  }
  if (!uid || Date.now() - remoteAt < REMOTE_EVERY_MS) return;
  const first = remoteAt === 0;
  remoteAt = Date.now();
  try {
    const account = first ? await progressCopy() : (await getDoc(doc(db, 'progress', uid))).data() ?? {};
    if (!account) { remoteAt = 0; return; } // not read: never taken for "nothing read yet"
    const remote = idsOf(account.notificationsRead);
    if (owner !== uid) return;
    addMarks(remote);
    // This device read things the account doesn't know about yet.
    const known = new Set(remote);
    if ([...read].some((id) => !known.has(id))) void save();
  } catch {
    // Offline: the device marks still apply and are uploaded next time.
  }
}

function refresh() {
  if (!loading) loading = load().finally(() => { loading = null; });
  return loading;
}

async function save() {
  const uid = owner ?? null;
  const ids = Array.from(read).slice(-LIMIT);
  try {
    await AsyncStorage.setItem(keyFor(uid), JSON.stringify(ids));
  } catch (problem) {
    console.warn('Could not save notification read marks:', problem);
  }
  if (!uid) return;
  try {
    await setDoc(doc(db, 'progress', uid), { notificationsRead: ids }, { merge: true });
  } catch {
    // Offline: uploaded on the next load.
  }
}

export function markNotificationsRead(ids: string[]) {
  if (!addMarks(ids)) return;
  void save();
}

// Coming back to the app picks up marks made on other devices.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && listeners.size) void refresh();
  });
}

export function useReadNotifications(): ReadonlySet<string> {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void refresh();
      // No timer (it read the account every 2 minutes per open screen): marks from other
      // devices arrive at sign-in and whenever the app comes back to the front (above).
      const unsubscribe = auth.onAuthStateChanged(() => void refresh());
      return () => {
        listeners.delete(listener);
        unsubscribe();
      };
    },
    () => read,
    () => read
  );
}
