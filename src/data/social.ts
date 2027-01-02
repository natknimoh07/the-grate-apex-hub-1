import type { Href } from 'expo-router';
import { currentStreak, dayKeyOf } from '@/data/learning/streak-rules';
import { useEffect, useSyncExternalStore } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';

import { subscribeToLearningAuthChanges } from '@/data/learning-sync';
import { rankSuggestions, relationshipOf } from '@/data/friend-suggestions';
import { changeKeptList, keptList } from '@/data/kept-list';
import { readPerson, readPersonNow, rememberedPerson } from '@/data/people-cache';
import { CLOSED_KEEP_MS, freshPerson, PEOPLE_KEEP_MS, stillTrue } from '@/data/people-cache-rules';
import { describeRecent, isMajor, parseRecent } from '@/data/activity-rules';
import { freshestWeeklyXp, friendWeeklyXp } from '@/data/friend-weekly-xp';
import { readLeagueTable, weekKey } from '@/data/leagues';
import { rankAndFilterCandidates, tokenizeWords } from '@/data/social-search';
import type { AppNotification } from '@/data/notifications';
import { chooseUsername } from '@/lib/accounts';
import { API_BASE } from '@/lib/live-site';
import { auth, db } from '@/lib/firebase';
import { feedDb, feedReady } from '@/data/feed-home';
import { friendshipEnded } from '@/data/friendship-ended';
import { grateApex5FirebaseConfigured } from '@/lib/grate-apex-5-firebase';
import { ALERTS_ON_GRATE_APEX_8, sendBellNote } from '@/data/alerts-home';
import { readPresenceMany } from '@/data/presence-store';
import { mergePresence, ONLINE_WITHIN_MS, type PresenceFields } from '@/lib/presence';
import { announceFollow } from '@/lib/web-push';

export type Relationship = 'none' | 'friends' | 'outgoing' | 'incoming';

export type SocialPerson = {
  userId: string;
  friendshipId: string | null;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  relationship: Relationship;
  totalXp: number | null;
  weeklyXp: number | null;
  /** The league tier on their profile when it was read (to find their row in the live league table). */
  leagueTier?: number | null;
  streak: number | null;
  since: number | null;
  isOnline: boolean;
};

export type SocialRecommendation = SocialPerson & {
  sameClass: boolean;
  sharedConnections: number;
  /** Why it is suggested, e.g. "Follows you" or "Same class: HB1". */
  reason?: string;
};

export type SocialActivity = {
  id: string;
  userId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  type: string;
  eventType?: 'lesson' | 'topic' | 'apex' | string;
  name: string;
  at: number;
  title: string;
  subtitle: string;
  xpEarned: number;
  occurredAt: number;
  /** Set on a major milestone a friend can congratulate. */
  milestoneKey?: string;
  topicId?: string;
  lessonId?: string;
};

export type FriendActivity = SocialActivity;

export type SocialNotification = {
  id: string;
  type: string;
  actorName: string;
  actorAvatarUrl: string | null;
  readAt: number | null;
  createdAt: number;
  title: string;
  body: string;
  href: Href;
};

type State = {
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
  userId: string | null;
  username: string | null;
  shareActivity: boolean;
  people: SocialPerson[];
  activity: SocialActivity[];
  activityError: string | null;
  notifications: SocialNotification[];
};

const EMPTY: State = {
  status: 'idle',
  error: null,
  userId: null,
  username: null,
  shareActivity: true,
  people: [],
  activity: [],
  activityError: null,
  notifications: [],
};

let state: State = EMPTY;
const listeners = new Set<() => void>();

function setState(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

export function personName(
  person: { username?: string | null; displayName?: string | null } | null | undefined
): string {
  if (!person) return 'Learner';
  return person.displayName?.trim() || person.username?.trim() || 'Learner';
}

// ─── Follows (shared with the original app) ──────────────────────────────
// follows/{followerUid}_{followeeUid} = { follower, followee, followerName,
// followeeName, createdAt }. Only the follower can create or delete it; it is
// never edited. Two people who follow each other are friends.

const followId = (follower: string, followee: string) => `${follower}_${followee}`;
const millis = (value: any): number | null => (value?.toMillis ? value.toMillis() : typeof value === 'number' ? value : null);
const DISMISSED_KEY = 'grateapex_dismissed_follow_requests';

type FollowEdge = { uid: string; username: string | null; since: number | null };

type Direction = 'following' | 'followers';
const followsOf = (uid: string, direction: Direction) => query(collection(db, 'follows'), where(direction === 'following' ? 'follower' : 'followee', '==', uid));

async function readFollows(uid: string, direction: Direction, max: number): Promise<{ items: FollowEdge[]; fromCache: boolean }> {
  const mine = direction === 'following';
  const snap = await getDocs(query(followsOf(uid, direction), limit(max)));
  const items = snap.docs.map((item) => {
    const d = item.data();
    return {
      uid: String(mine ? d.followee : d.follower),
      username: (mine ? d.followeeName : d.followerName) || null,
      since: millis(d.createdAt),
    };
  });
  return { items, fromCache: snap.metadata.fromCache };
}

const followEdges = async (uid: string, direction: Direction, max = 500): Promise<FollowEdge[]> => (await readFollows(uid, direction, max)).items;

/** How many follow someone, or how many they follow, counted by the database: one read, not one each. */
const countFollows = async (uid: string, direction: Direction) => (await getCountFromServer(followsOf(uid, direction))).data().count;

// My own two lists are kept on the device (data/kept-list-rules.ts, 2026-12-31): every start used to read all
// of them, up to 500 each way, from the main project. Now a start asks only how many there are.
const MY_FOLLOWS_MAX = 500;
const myListName = (uid: string, direction: Direction) => `${direction}:${uid}`;
const myFollows = (uid: string, direction: Direction, fresh = false) => keptList<FollowEdge>(myListName(uid, direction), {
  read: () => readFollows(uid, direction, MY_FOLLOWS_MAX),
  count: () => countFollows(uid, direction),
  max: MY_FOLLOWS_MAX,
}, fresh);
const putFollow = (uid: string, direction: Direction, edge: FollowEdge) => changeKeptList<FollowEdge>(myListName(uid, direction), (items) => [...items.filter((item) => item.uid !== edge.uid), edge]);
const dropFollow = (uid: string, direction: Direction, other: string) => changeKeptList<FollowEdge>(myListName(uid, direction), (items) => items.filter((item) => item.uid !== other));

/** Blocking someone removes both follows (data/community.ts): the lists on this device follow. */
export async function followsRemoved(uid: string, other: string) {
  await Promise.all([dropFollow(uid, 'following', other), dropFollow(uid, 'followers', other)]);
  if (state.userId === uid) void loadSocial(uid);
}

// Requests "declined" on this device. The rules let only the follower delete a
// follow, so declining hides the request here; they still follow you.
async function readDismissed(userId: string): Promise<Set<string>> {
  try {
    const saved = await AsyncStorage.getItem(`${DISMISSED_KEY}:${userId}`);
    return new Set(saved ? (JSON.parse(saved) as string[]) : []);
  } catch {
    return new Set();
  }
}

type PersonData = { profile: Record<string, any>; score: Record<string, any>; presence?: PresenceFields | null };

// Profiles and scores come from the device's copy while it is fresh (data/people-cache.ts), so a
// start no longer reads every follower again. `readAt` is the age of the oldest profile used.
// Whose presence is read (one read each in grate-apex-5): the people whose online dot is shown (`dots`), and
// those whose copy is due to be read again, because someone whose app has been closed since can't have changed.
const noPresence = { available: false, found: new Map<string, PresenceFields>() };
async function readPeople(uids: string[], dots: (uid: string) => boolean = () => true): Promise<Map<string, PersonData> & { readAt: number }> {
  const unique = [...new Set(uids)];
  const kept = await Promise.all(unique.map((uid) => Promise.all([rememberedPerson('users', uid), rememberedPerson('scores', uid)])));
  const now = Date.now();
  const ask = unique.filter((uid, i) => dots(uid) || kept[i].some((entry) => entry && !freshPerson(entry, now, PEOPLE_KEEP_MS)));
  const presence = await readPresenceMany(ask).catch(() => noPresence);
  const keepMs = (uid: string, entry: (typeof kept)[number][number]) => (stillTrue(entry, presence.found.get(uid), now) ? CLOSED_KEEP_MS : PEOPLE_KEEP_MS);
  const [profiles, scores] = await Promise.all([
    Promise.all(unique.map((uid, i) => readPerson('users', uid, keepMs(uid, kept[i][0])))),
    Promise.all(unique.map((uid, i) => readPerson('scores', uid, keepMs(uid, kept[i][1])))),
  ]);
  const people = Object.assign(new Map<string, PersonData>(), { readAt: Math.min(Date.now(), ...profiles.flatMap((item) => (item ? [item.at] : []))) });
  unique.forEach((uid, i) => people.set(uid, { profile: profiles[i]?.data ?? {}, score: scores[i]?.data ?? {}, presence: presence.found.get(uid) ?? null }));
  return people;
}

/** Online now: their app said so within the last few minutes (an app closed without saying goodbye drops off). */
function onlineNow(profile: Record<string, any>): boolean {
  return profile.isOnline === true && typeof profile.lastSeen === 'number' && Date.now() - profile.lastSeen < ONLINE_WITHIN_MS;
}

/** A friend's learning streak as it stands today: 0 once they have missed a day no freeze covers. */
function friendStudyStreak(score: Record<string, any>): number | null {
  if (typeof score.streak !== 'number') return null;
  if (typeof score.streakDay !== 'string' || !score.streakDay) return score.streak;
  return currentStreak({ streak: score.streak, lastActivityDate: score.streakDay, freezes: Number(score.streakFreezes) || 0 }, dayKeyOf(Date.now()));
}

function toPerson(uid: string, relationship: Relationship, friendshipId: string | null, since: number | null, fallbackName: string | null, data?: PersonData): SocialPerson {
  const profile = data?.profile ?? {};
  const score = data?.score ?? {};
  const username = profile.username || score.username || fallbackName || null;
  return {
    userId: uid,
    friendshipId,
    username,
    displayName: profile.displayName || username,
    avatarUrl: profile.avatar_url || profile.photo || null,
    relationship,
    totalXp: typeof score.xp === 'number' ? score.xp : null,
    weeklyXp: friendWeeklyXp(profile.league, weekKey()), // from their league entry (data/friend-weekly-xp.ts)
    leagueTier: typeof profile.league?.tier === 'number' ? profile.league.tier : null,
    streak: friendStudyStreak(score),
    since,
    isOnline: onlineNow(mergePresence(profile, data?.presence)),
  };
}

async function loadSocial(userId: string, attempt = 0, fresh = false): Promise<void> {
  try {
    // Opening a page directly (or the installed app resuming) can query before
    // the sign-in is ready; wait for it so the friends list doesn't fail.
    await auth.authStateReady();
    const [userSnap, following, followers, dismissed] = await Promise.all([
      getDoc(doc(db, 'users', userId)),
      myFollows(userId, 'following', fresh),
      myFollows(userId, 'followers', fresh),
      readDismissed(userId),
    ]);
    const userData = userSnap.data() || {};
    const iFollow = new Map(following.map((edge) => [edge.uid, edge]));
    const followsMe = new Map(followers.map((edge) => [edge.uid, edge]));
    const uids = [...new Set([...iFollow.keys(), ...followsMe.keys()])].filter((uid) => uid !== userId);
    const details = await readPeople(uids, (uid) => iFollow.has(uid) && followsMe.has(uid));

    const people = uids.flatMap((uid) => {
      const mine = iFollow.get(uid);
      const theirs = followsMe.get(uid);
      const relationship = relationshipOf(Boolean(mine), Boolean(theirs));
      if (relationship === 'incoming' && dismissed.has(uid)) return [];
      // The follow the actions work on: mine when I follow them, theirs for a request.
      const friendshipId = mine ? followId(userId, uid) : followId(uid, userId);
      const since = relationship === 'friends' ? Math.max(mine?.since ?? 0, theirs?.since ?? 0) || null : (mine ?? theirs)?.since ?? null;
      return [toPerson(uid, relationship, friendshipId, since, mine?.username ?? theirs?.username ?? null, details.get(uid))];
    });

    // Older copies count as older reads, so Connect fetches fresh dots and activity when opened.
    presenceReadAt = details.readAt;
    activityReadAt = details.readAt;
    setState({
      status: 'ready',
      error: null,
      username: userData.username || null,
      shareActivity: userData.share_activity !== false,
      people,
      activity: friendActivity(people, (uid) => details.get(uid)?.profile),
      notifications: [],
    });
  } catch (err) {
    console.warn('Could not load friends:', err);
    // Try again twice before saying so; a list already loaded stays on screen.
    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 1200 * (attempt + 1)));
      if (state.userId === userId) return loadSocial(userId, attempt + 1, fresh);
      return;
    }
    if (state.people.length) setState({ status: 'ready', error: null });
    else setState({ status: 'error', error: 'Your friends could not be loaded. Check your connection and try again.' });
  }
}

/** Reads the friends list again. `fresh`: from the database (Try again), not this device's follow lists. */
export async function refreshSocial(fresh = true) {
  if (!state.userId) return;
  await loadSocial(state.userId, 0, fresh);
}

// Friends' online dots: read with the friends list, then again when Connect or the chats
// open, at most every 10 minutes and for at most 30 friends (free plan: every read counts).
const PRESENCE_REFRESH_MS = 10 * 60_000;
let presenceReadAt = 0;

export async function refreshFriendPresence() {
  const uid = state.userId;
  if (!uid || state.status !== 'ready' || Date.now() - presenceReadAt < PRESENCE_REFRESH_MS) return;
  presenceReadAt = Date.now();
  const friends = state.people.filter((person) => person.relationship === 'friends').slice(0, 30);
  if (!friends.length) return;
  // Online status is read from grate-apex-5. A friend with no presence there has not opened the app since it
  // moved (2026-12-17), so they are not online and nothing is asked of the main project; only a build without
  // grate-apex-5 reads their profiles, as before.
  const presence = await readPresenceMany(friends.map((person) => person.userId)).catch(() => noPresence);
  const rest = grateApex5FirebaseConfigured ? [] : friends;
  const snaps = await Promise.all(rest.map((person) => getDoc(doc(db, 'users', person.userId)).catch(() => null)));
  if (state.userId !== uid) return;
  const online = new Map<string, boolean>([
    ...friends.flatMap((person) => {
      const fields = presence.found.get(person.userId);
      return fields ? [[person.userId, onlineNow(mergePresence({}, fields))] as const] : [];
    }),
    ...rest.flatMap((person, i) => (snaps[i]?.exists() ? [[person.userId, onlineNow(snaps[i]!.data())] as const] : [])),
  ]);
  if (!online.size) return;
  setState({ people: state.people.map((person) => (online.has(person.userId) ? { ...person, isOnline: online.get(person.userId)! } : person)) });
}

// Friend activity (owner, 2026-12-21): each friend's latest milestones sit on their own profile
// (data/activity-rules.ts), which the friends list already reads, so this costs no extra reads.
// A friend who has switched "Share my activity" off shows nothing.
const ACTIVITY_TYPE = {
  lesson: 'LESSON_COMPLETED',
  topic: 'TOPIC_COMPLETED',
  apex: 'APEX_CHALLENGE_COMPLETED',
  streak: 'STREAK_MILESTONE',
  league: 'LEAGUE_PROMOTION',
  level: 'LEVEL_REACHED',
  lessons: 'LESSON_COUNT',
} as const;

function friendActivity(people: readonly SocialPerson[], profileOf: (uid: string) => Record<string, any> | undefined): SocialActivity[] {
  return people
    .flatMap((person) => {
      const profile = profileOf(person.userId);
      if (person.relationship !== 'friends' || !profile || profile.share_activity === false) return [];
      const name = personName(person);
      return parseRecent(profile.recentActivity).map((item): SocialActivity => ({
        id: `${person.userId}:${item.k}:${item.at}`,
        userId: person.userId,
        username: person.username,
        displayName: person.displayName,
        avatarUrl: person.avatarUrl,
        type: ACTIVITY_TYPE[item.k],
        eventType: item.k,
        name,
        at: item.at,
        title: item.t,
        subtitle: describeRecent(item),
        xpEarned: 0,
        occurredAt: item.at,
        // A major milestone friends can congratulate (data/activity-rules.ts).
        ...(isMajor(item) ? { milestoneKey: item.m } : {}),
      }));
    })
    .sort((a, b) => b.at - a.at)
    .slice(0, 40);
}

// Looked up again when Connect opens, at most every 20 minutes and for at most 25 friends (the
// friends list is read once when the app starts, so new milestones would not show until then).
// Friends whose app has been closed since their profile was read have nothing new: they are not read.
const ACTIVITY_REFRESH_MS = 20 * 60_000;
let activityReadAt = 0;

export async function refreshFriendActivity() {
  const uid = state.userId;
  if (!uid || state.status !== 'ready' || Date.now() - activityReadAt < ACTIVITY_REFRESH_MS) return;
  activityReadAt = Date.now();
  const friends = state.people.filter((person) => person.relationship === 'friends').slice(0, 25);
  if (!friends.length) return;
  const presence = await readPresenceMany(friends.map((person) => person.userId)).catch(() => noPresence);
  const now = Date.now();
  const snaps = await Promise.all(friends.map(async (person) => {
    const entry = await rememberedPerson('users', person.userId);
    return entry && stillTrue(entry, presence.found.get(person.userId), now) ? (entry as { at: number; data: Record<string, any> }) : readPersonNow('users', person.userId);
  }));
  if (state.userId !== uid) return;
  const fresh = new Map(friends.flatMap((person, i) => (snaps[i]?.data.username ? [[person.userId, snaps[i]!.data] as const] : [])));
  if (!fresh.size) { activityReadAt = 0; return; } // nothing came back: try again at the next visit
  // Friends that could not be read keep what was shown before.
  const kept = state.activity.filter((item) => !fresh.has(item.userId));
  const updated = friendActivity(friends, (id) => fresh.get(id));
  setState({ activity: [...updated, ...kept].sort((a, b) => b.at - a.at).slice(0, 40) });
}

// Friends' XP for the week, refreshed when Connect opens (owner, 2026-12-21: friends had earned XP
// but Connect still showed 0). The friends list is read once when the app starts, so those figures
// were frozen at that moment. The live league tables hold the newest figure: one read per tier your
// friends are in (a handful at most), at most every 2 minutes.
const WEEKLY_REFRESH_MS = 2 * 60_000;
let weeklyReadAt = 0;

export async function refreshFriendWeeklyXp() {
  const uid = state.userId;
  if (!uid || state.status !== 'ready' || Date.now() - weeklyReadAt < WEEKLY_REFRESH_MS) return;
  const friends = state.people.filter((person) => person.relationship === 'friends');
  const tiers = [...new Set(friends.flatMap((person) => (typeof person.leagueTier === 'number' ? [person.leagueTier] : [])))];
  if (!tiers.length) return;
  weeklyReadAt = Date.now();
  const week = weekKey();
  const tables = await Promise.all(tiers.map((tier) => readLeagueTable(week, tier)));
  if (state.userId !== uid) return;
  const row = new Map(tables.flat().map((item) => [item.userId, item.weeklyXp]));
  if (!row.size) { weeklyReadAt = 0; return; } // nothing came back: try again at the next visit
  setState({ people: state.people.map((person) => {
    const next = freshestWeeklyXp(person.weeklyXp, row.get(person.userId));
    return next === person.weeklyXp ? person : { ...person, weeklyXp: next };
  }) });
}

function startFor(userId: string | null) {
  if (userId === state.userId) return;
  state = { ...EMPTY, userId };
  listeners.forEach((listener) => listener());
  if (!userId) return;

  setState({ status: 'loading' });
  loading = loadSocial(userId);
}

let loading: Promise<void> = Promise.resolve();

/** Who `uid` follows, from the friends list already being loaded; null when it could not be. */
export async function followingFromSocial(uid: string): Promise<string[] | null> {
  ensureStarted();
  await loading;
  if (state.userId !== uid || state.status !== 'ready') return null;
  return state.people.filter((person) => person.relationship === 'friends' || person.relationship === 'outgoing').map((person) => person.userId);
}

let started = false;
function ensureStarted() {
  if (started) return;
  started = true;
  subscribeToLearningAuthChanges((userId) => startFor(userId));
  startFor(auth.currentUser?.uid ?? null);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Starts the store without React (used by the emulator checks). */
export function startSocial() {
  ensureStarted();
}

/** The current social state, outside React. */
export function socialState(): State {
  return state;
}

export function useSocial(): State {
  useEffect(ensureStarted, []);
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export function useSocialUsername(): string | null {
  const social = useSocial();
  return social.username;
}

export function useFriendList(): SocialPerson[] {
  const social = useSocial();
  return social.people;
}

/** Follow someone (a "friend request" until they follow back). Also tells them, as the original app does. */
export async function sendFriendRequest(targetUserId: string) {
  const me = auth.currentUser?.uid;
  if (!me) throw new Error('Sign in to add friends.');
  if (targetUserId === me) throw new Error('You can’t follow yourself.');
  const [mine, theirs] = await Promise.all([getDoc(doc(db, 'users', me)), getDoc(doc(db, 'users', targetUserId))]);
  const myName = mine.data()?.username ?? null;
  await setDoc(doc(db, 'follows', followId(me, targetUserId)), {
    follower: me,
    followee: targetUserId,
    followerName: myName,
    followeeName: theirs.data()?.username ?? null,
    createdAt: serverTimestamp(),
  });
  await putFollow(me, 'following', { uid: targetUserId, username: theirs.data()?.username ?? null, since: Date.now() });
  if (myName) {
    // Their bell (both apps). Best effort: the follow above is what matters. One note per
    // follower (id follow_<me>, checked by the rules since 2026-11-10), so following and
    // unfollowing again and again can't fill someone's bell.
    if (ALERTS_ON_GRATE_APEX_8) await sendBellNote({ to: targetUserId, type: 'follow', id: `follow_${me}` });
    else await setDoc(doc(db, 'users', targetUserId, 'notifications', `follow_${me}`), {
      type: 'follow', from: me, fromName: myName, read: false, createdAt: Date.now(),
    }).catch(() => undefined);
    // And a push to their phone, if they have alerts on (best effort).
    void announceFollow(targetUserId);
  }
  await refreshSocial(false);
}

/** Accept = follow them back. Decline = hide the request on this device (only they can remove their follow). */
export async function respondToFriendRequest(friendshipId: string, accept: boolean) {
  const me = auth.currentUser?.uid;
  if (!me) throw new Error('Sign in to manage friends.');
  const follower = friendshipId.split('_')[0];
  if (accept) {
    await sendFriendRequest(follower);
    return;
  }
  const dismissed = await readDismissed(me);
  dismissed.add(follower);
  await AsyncStorage.setItem(`${DISMISSED_KEY}:${me}`, JSON.stringify([...dismissed])).catch(() => undefined);
  await refreshSocial(false);
}

/** Unfollow: cancels a request, or ends a friendship from my side. Only my own follow can be removed. */
export async function removeFriendship(friendshipId: string) {
  const me = auth.currentUser?.uid;
  if (!me) throw new Error('Sign in to manage friends.');
  const [follower, followee] = friendshipId.split('_');
  if (follower !== me && followee !== me) throw new Error('That connection isn’t yours to remove.');
  const other = follower === me ? followee : follower;
  await deleteDoc(doc(db, 'follows', followId(me, other)));
  await dropFollow(me, 'following', other);
  friendshipEnded(other);
  await refreshSocial(false);
}

// Reserves the name and updates the profile in one batch, as the shared rules
// require (lib/accounts.ts). Throws a plain-language error when it can't.
export async function setUsername(username: string) {
  const saved = await chooseUsername(username);
  setState({ username: saved });
}

export async function setShareActivity(share: boolean) {
  const currentUid = auth.currentUser?.uid;
  if (!currentUid) return;
  await setDoc(doc(db, 'users', currentUid), { share_activity: share, ...(share ? {} : { recentActivity: deleteField() }) }, { merge: true }); // switching it off also removes what friends could already see
  setState({ shareActivity: share });
}

/** Every way a typed search may be stored (Firestore matches exactly): as typed, lower case, Capitalised. */
const searchSpellings = (text: string) => [...new Set([text, text.toLowerCase(), text[0].toUpperCase() + text.slice(1).toLowerCase()])];

let directory: { at: number; docs: Promise<{ id: string; data: Record<string, unknown> }[]> } | null = null;

/**
 * Learner accounts for matching part of a name in search. It comes from the server
 * (api/learners.mjs), which reads it once for everyone: reading every account from
 * each learner's app cost one Firebase read per account and helped use up the free
 * plan's daily reads (2026-10-26). If the server can't be reached, search relies on
 * the name-start lookups alone. Kept 30 minutes on the device.
 */
function learnerDirectory() {
  if (!directory || Date.now() - directory.at > 30 * 60_000) {
    directory = {
      at: Date.now(),
      docs: (async () => {
        const token = await auth.currentUser?.getIdToken();
        if (!token) return [];
        const response = await fetch(`${API_BASE}/api/learners`, { headers: { Authorization: `Bearer ${token}` } });
        if (!response.ok) return [];
        const body = (await response.json()) as { learners?: { id: string; username: string | null; displayName: string | null; avatar_url: string | null; discoverable: boolean }[] };
        return (body.learners ?? []).map((item) => ({ id: item.id, data: { username: item.username, displayName: item.displayName, avatar_url: item.avatar_url, discoverable: item.discoverable } as Record<string, unknown> }));
      })().catch(() => []),
    };
  }
  return directory.docs;
}

/**
 * Synchronous predictive search across known contacts or a supplied list.
 * Returns results ranked with Instagram-style predictive scoring in 0ms.
 */
export function predictLearners(searchQuery: string, candidates?: SocialPerson[]): SocialPerson[] {
  const list = candidates ?? state.people;
  return rankAndFilterCandidates(list, searchQuery, 20);
}

/**
 * Learners by username or name: smart predictive search (like Instagram profile search).
 * Predicts both name and username with word-boundary, initials, prefix and substring matching.
 * Prioritizes mutual friends and following, followed by classmates and other learners.
 * People who turned off "Let students find me" are left out (unless you know them).
 */
export async function searchLearners(searchQuery: string): Promise<SocialPerson[]> {
  const typed = searchQuery.trim().replace(/^@+/, '');
  if (typed.length < 1) return [];
  await auth.authStateReady();
  const me = auth.currentUser?.uid ?? null;
  if (!me) throw new Error('Sign in to search for learners.');

  const term = typed.toLowerCase();
  const queryTokens = tokenizeWords(typed);
  const known = new Map(state.people.map((person) => [person.userId, person]));

  // Spellings to query in Firestore (prefix queries)
  const spellingsToQuery = [...new Set([
    ...searchSpellings(typed),
    ...queryTokens.flatMap((t) => searchSpellings(t)),
  ])].slice(0, 6);

  const prefixQueries = spellingsToQuery.flatMap((spelling) =>
    ['username', 'displayName'].map((field) =>
      getDocs(query(collection(db, 'users'), where(field, '>=', spelling), where(field, '<=', `${spelling}`), limit(15)))
        .then((snap) => snap.docs.map((item) => ({ id: item.id, data: item.data() as Record<string, unknown> })))
        .catch(() => [])
    )
  );

  // Older accounts may only have their username on the leaderboard (scores).
  const scoreQuery = getDocs(query(collection(db, 'scores'), where('username', '>=', term), where('username', '<=', term + ''), limit(15)))
    .then((snap) => snap.docs.map((item) => ({ id: item.id, data: item.data() as Record<string, unknown> })))
    .catch(() => []);

  const [everyone, ...prefixed] = await Promise.all([learnerDirectory(), scoreQuery, ...prefixQueries]);
  const found = new Map<string, Record<string, unknown>>();

  // Include in-memory known contacts first so friends/follows are always searchable
  for (const person of state.people) {
    if (person.userId !== me) {
      found.set(person.userId, {
        username: person.username,
        displayName: person.displayName,
        avatar_url: person.avatarUrl,
        isOnline: person.isOnline,
        totalXp: person.totalXp,
      });
    }
  }

  for (const item of prefixed.flat()) {
    found.set(item.id, { ...item.data, ...(found.get(item.id) ?? {}) });
  }

  for (const item of everyone) {
    const username = String(item.data.username ?? '').toLowerCase();
    const name = String(item.data.displayName ?? '').toLowerCase();
    if (
      username.includes(term) ||
      name.includes(term) ||
      queryTokens.some((t) => username.includes(t) || name.includes(t))
    ) {
      found.set(item.id, { ...item.data, ...(found.get(item.id) ?? {}) });
    }
  }

  const hidden = (data: Record<string, unknown>) => {
    const privacy = (data.preferences as { privacy_preferences?: { discoverable?: boolean } } | undefined)?.privacy_preferences;
    return data.discoverable === false || privacy?.discoverable === false;
  };

  const candidates: SocialPerson[] = [];
  for (const [uid, data] of found.entries()) {
    if (uid === me) continue;
    const isKnown = known.has(uid);
    if (!isKnown && hidden(data)) continue;
    const person = known.get(uid) ?? toPerson(uid, 'none', null, null, null, { profile: data, score: {} });
    if (person.username || person.displayName) {
      candidates.push(person);
    }
  }

  return rankAndFilterCandidates(candidates, typed, 20);
}

/**
 * Suggestions, recovered from the original app: people who follow you, people
 * your follows follow, classmates in your hall, and top students (scores).
 * People you already follow and yourself are left out.
 */
let suggestions: { uid: string; list: Promise<SocialRecommendation[]> } | null = null;
const SUGGESTIONS_KEEP_MS = 24 * 60 * 60_000;
const suggestionsKey = (uid: string) => `grateapex_suggested:${uid}`;

async function savedOrBuiltSuggestions(me: string): Promise<SocialRecommendation[]> {
  const saved = await AsyncStorage.getItem(suggestionsKey(me)).then((text) => JSON.parse(text ?? 'null') as { at: number; people: SocialRecommendation[] } | null).catch(() => null);
  if (saved && Array.isArray(saved.people) && Date.now() >= saved.at && Date.now() - saved.at < SUGGESTIONS_KEEP_MS) return saved.people;
  const people = await buildRecommendedFriends(me);
  if (people.length) await AsyncStorage.setItem(suggestionsKey(me), JSON.stringify({ at: Date.now(), people })).catch(() => undefined);
  return people;
}

/**
 * Suggestions are built once a day and kept on the device (shared by Profile and the feed's side panel):
 * building them reads many follows and profiles in the main project. Until 2026-12-31 they were built again
 * at every start and after every follow, up to 700 reads each time. People followed since are left out.
 */
export async function getRecommendedFriends(): Promise<SocialRecommendation[]> {
  const me = auth.currentUser?.uid;
  if (!me) return [];
  if (!suggestions || suggestions.uid !== me) {
    const entry = { uid: me, list: savedOrBuiltSuggestions(me) };
    entry.list.catch(() => { if (suggestions === entry) suggestions = null; });
    suggestions = entry;
  }
  const list = await suggestions.list;
  const followed = new Set(state.people.filter((person) => person.relationship === 'friends' || person.relationship === 'outgoing').map((person) => person.userId));
  return list.filter((person) => !followed.has(person.userId));
}

/**
 * The longer list for the rows in the Feed: also people who follow the people
 * you follow, more of your class, and always some new people. It reads more, so
 * data/feed-suggestions.ts asks for it once every three days.
 */
export function getFeedRecommendations(): Promise<SocialRecommendation[]> {
  const me = auth.currentUser?.uid;
  return me ? buildRecommendedFriends(me, true) : Promise.resolve([]);
}

type ScoreRow = { uid: string; username?: string; hall?: string; semester?: number };

/** Learners in my class (not only the top students). */
async function classmatesOf(hall: unknown, semester: unknown): Promise<ScoreRow[]> {
  if (typeof hall !== 'string' || !hall) return [];
  const snap = await getDocs(query(collection(db, 'scores'), where('hall', '==', hall), ...(typeof semester === 'number' ? [where('semester', '==', semester)] : []), limit(25)));
  return snap.docs.map((item) => ({ uid: item.id, ...(item.data() as Omit<ScoreRow, 'uid'>) }));
}

async function buildRecommendedFriends(me: string, forFeed = false): Promise<SocialRecommendation[]> {
  const myDoc = getDoc(doc(db, 'users', me));
  const [mine, classmates, following, followers, top] = await Promise.all([
    myDoc,
    forFeed ? myDoc.then((snap) => classmatesOf(snap.data()?.hall, snap.data()?.semester)).catch(() => []) : Promise.resolve<ScoreRow[]>([]),
    myFollows(me, 'following'),
    myFollows(me, 'followers'),
    getDocs(query(collection(db, 'scores'), orderBy('xp', 'desc'), limit(30)))
      .then((snap) => snap.docs.map((item) => ({ uid: item.id, ...(item.data() as { username?: string; hall?: string; semester?: number }) })))
      .catch(() => []),
  ]);
  const secondDegree = await Promise.all(
    following.slice(0, 5).map(async (via) => {
      const [follows, fans] = await Promise.all([
        followEdges(via.uid, 'following', 25).catch(() => []),
        forFeed ? followEdges(via.uid, 'followers', 25).catch(() => []) : Promise.resolve([]),
      ]);
      return { via, follows, followers: fans };
    })
  );
  const topIds = new Set(top.map((row) => row.uid));
  const profile = mine.data() ?? {};
  const ranked = rankSuggestions({ me: { uid: me, hall: profile.hall || null, semester: profile.semester ?? null }, following, followers, secondDegree,
    top: [...top, ...classmates.filter((row) => !topIds.has(row.uid))],
    ...(forFeed ? { max: 16, mixNewFrom: Math.floor(Date.now() / 86_400_000) } : {}),
  });
  const details = await readPeople(ranked.map((suggestion) => suggestion.uid), () => false);
  const followsMe = new Set(followers.map((edge) => edge.uid));
  // "Let students find me" switched off: not suggested, unless they follow you.
  const findable = (uid: string) => followsMe.has(uid) || details.get(uid)?.profile.preferences?.privacy_preferences?.discoverable !== false;
  return ranked.filter((suggestion) => findable(suggestion.uid)).map((suggestion) => ({
    ...toPerson(
      suggestion.uid,
      followsMe.has(suggestion.uid) ? 'incoming' : 'none',
      followsMe.has(suggestion.uid) ? followId(suggestion.uid, me) : null,
      null,
      suggestion.username,
      details.get(suggestion.uid)
    ),
    sameClass: suggestion.sameClass,
    sharedConnections: suggestion.sharedConnections,
    reason: suggestion.reason,
  }));
}

export function toAppNotification(n: SocialNotification): AppNotification {
  return {
    id: n.id,
    group: 'updates',
    title: n.title,
    body: n.body,
    at: n.createdAt,
    href: n.href,
    icon: 'bell',
    tone: 'primary',
  };
}

export async function markNotificationRead(id: string) {}
export async function markAllNotificationsRead() {}
export function markSocialNotificationsRead(ids: string[]) {}
export function readSocialNotificationIds(records?: any): string[] {
  return [];
}
export function socialAppNotifications(records?: any): AppNotification[] {
  return [];
}

// ── Public profiles (any signed-in learner can view one) ────────────

export type PublicProfile = {
  userId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  classLabel: string | null;
  totalXp: number | null;
  followers: number;
  following: number;
  posts: number;
  /** I follow them / they follow me. */
  iFollow: boolean;
  followsMe: boolean;
};

/** A learner's profile with real follower and following counts (users, scores, follows — all readable when signed in). */
export async function getPublicProfile(uid: string): Promise<PublicProfile> {
  const me = auth.currentUser?.uid ?? null;
  // Counted by the database (one read each), and the two follows between us looked up by name: this used to
  // read every follower and everyone they follow, up to 1,000 reads each time a profile was opened (2026-12-31).
  const between = (follower: string | null, followee: string | null) => (follower && followee && follower !== followee
    ? getDoc(doc(db, 'follows', followId(follower, followee))).then((snap) => snap.exists())
    : Promise.resolve(false));
  const [people, followers, following, iFollow, followsMe, posts] = await Promise.all([
    readPeople([uid]),
    countFollows(uid, 'followers'),
    countFollows(uid, 'following'),
    between(me, uid),
    between(uid, me),
    feedReady().then(() => getCountFromServer(query(collection(feedDb, 'posts'), where('authorUid', '==', uid)))).then((snap) => snap.data().count).catch(() => 0),
  ]);
  const data = people.get(uid);
  const profile = data?.profile ?? {};
  const score = data?.score ?? {};
  const username = profile.username || score.username || null;
  const hall = typeof profile.hall === 'string' && profile.hall ? profile.hall : null;
  const semester = typeof profile.semester === 'number' ? profile.semester : null;
  return {
    userId: uid,
    username,
    displayName: profile.displayName || username,
    avatarUrl: profile.avatar_url || profile.photo || null,
    bio: typeof profile.bio === 'string' && profile.bio.trim() ? profile.bio.trim() : null,
    classLabel: hall ? `${hall}${semester ? ` · Semester ${semester}` : ''}` : null,
    totalXp: typeof score.xp === 'number' ? score.xp : null,
    followers,
    following,
    posts,
    iFollow,
    followsMe,
  };
}

/** Stops following someone (only the follower can remove their follow — the shared rules). */
export async function unfollowLearner(targetUserId: string) {
  const me = auth.currentUser?.uid;
  if (!me) throw new Error('Sign in first.');
  await deleteDoc(doc(db, 'follows', followId(me, targetUserId)));
  await dropFollow(me, 'following', targetUserId);
  friendshipEnded(targetUserId);
  await refreshSocial(false);
}

export type FollowUser = {
  userId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  totalXp: number | null;
  bio?: string | null;
};

/** Returns the real learners who follow a user or who the user follows. */
export async function getFollowList(uid: string, direction: 'followers' | 'following'): Promise<FollowUser[]> {
  const edges = uid === auth.currentUser?.uid ? await myFollows(uid, direction) : await followEdges(uid, direction);
  if (edges.length === 0) return [];
  const people = await readPeople(edges.map((e) => e.uid), () => false);
  return edges.map((edge) => {
    const data = people.get(edge.uid);
    const profile = data?.profile ?? {};
    const score = data?.score ?? {};
    const username = edge.username || profile.username || score.username || null;
    return {
      userId: edge.uid,
      username,
      displayName: profile.displayName || username || 'Learner',
      avatarUrl: profile.avatar_url || profile.photo || null,
      totalXp: typeof score.xp === 'number' ? score.xp : null,
      bio: typeof profile.bio === 'string' && profile.bio.trim() ? profile.bio.trim() : null,
    };
  });
}

