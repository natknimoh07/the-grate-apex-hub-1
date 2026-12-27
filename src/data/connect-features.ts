import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
} from 'firebase/firestore';

import { weekStart } from '@/data/learning/time';
import { getProgressSnapshot, preloadProgress } from '@/data/progress';
import { getRankProgress, RANKS } from '@/data/ranks';
import { auth, db } from '@/lib/firebase';

export type WeeklyChallengeStatus = {
  week_start: string;
  lessons_completed: number;
  lesson_target: number;
  freeze_balance: number;
  reward_claimed: boolean;
};

export type WeeklyLeagueEntry = {
  rank_id: string;
  rank_name: string;
  user_id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  lifetime_xp: number;
  weekly_xp: number;
  league_position: number;
  league_size: number;
  is_viewer: boolean;
};

export type FriendBattleScore = { xp: number };
export type FriendBattleResults = {
  challenger: FriendBattleScore | null;
  opponent: FriendBattleScore | null;
};

/**
 * This calendar week's challenge: lessons of this app completed since Monday
 * (from the learner's real progress). There is no trusted freeze balance yet,
 * so the reward is shown as coming soon (claimWeeklyChallengeReward).
 */
export async function loadWeeklyChallengeStatus(): Promise<WeeklyChallengeStatus> {
  await preloadProgress();
  const start = weekStart();
  const { lessonCompletedAt } = getProgressSnapshot();
  const thisWeek = auth.currentUser ? Object.values(lessonCompletedAt).filter((time) => time >= start).length : 0;
  const monday = new Date(start);
  return {
    week_start: `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`,
    lessons_completed: thisWeek,
    lesson_target: 5,
    freeze_balance: 0,
    reward_claimed: false,
  };
}

/** Not connected yet: there is no trusted freeze balance to add to. */
export async function claimWeeklyChallengeReward(): Promise<never> {
  throw new Error('The streak-freeze reward is coming soon.');
}

/**
 * The league: learners of your rank, ordered by total XP, from the shared
 * leaderboard (scores/{uid}, the same entries the original app shows). There
 * is no weekly XP in either app, so `weekly_xp` is the total until weekly
 * standings exist.
 */
// The top 300 leaderboard entries are kept for 30 minutes, also across restarts: each load is 300
// Firebase reads (quota work, 2026-12-27; before, 3 minutes and lost at every restart). The
// viewer's own entry is always read fresh.
const TOP_KEY = 'grateapex_top_scores';
const TOP_KEEP_MS = 30 * 60_000;
type ScoreEntry = { id: string; data: Record<string, any> };
let topScores: { at: number; rows: Promise<ScoreEntry[]> } | null = null;

async function readTop(entry: { at: number }): Promise<ScoreEntry[]> {
  const saved = await AsyncStorage.getItem(TOP_KEY).then((text) => JSON.parse(text ?? 'null') as { at: number; rows: ScoreEntry[] } | null).catch(() => null);
  if (saved?.rows?.length && Date.now() - saved.at >= 0 && Date.now() - saved.at < TOP_KEEP_MS) {
    entry.at = saved.at;
    return saved.rows;
  }
  const snap = await getDocs(query(collection(db, 'scores'), orderBy('xp', 'desc'), limit(300)));
  const rows = snap.docs.map((item) => ({ id: item.id, data: item.data() }));
  if (!snap.metadata.fromCache) void AsyncStorage.setItem(TOP_KEY, JSON.stringify({ at: entry.at, rows })).catch(() => undefined);
  return rows;
}

function leaderboardTop() {
  if (!topScores || Date.now() - topScores.at > TOP_KEEP_MS) {
    const entry = { at: Date.now() } as { at: number; rows: Promise<ScoreEntry[]> };
    entry.rows = readTop(entry);
    entry.rows.catch(() => { if (topScores === entry) topScores = null; });
    topScores = entry;
  }
  return topScores.rows;
}

export async function loadWeeklyLeague(): Promise<WeeklyLeagueEntry[]> {
  const viewerId = auth.currentUser?.uid ?? null;
  const rows = [...(await leaderboardTop())];
  if (viewerId) {
    const mine = await getDoc(doc(db, 'scores', viewerId)).catch(() => null);
    if (mine?.exists()) {
      const at = rows.findIndex((row) => row.id === viewerId);
      rows.splice(at < 0 ? rows.length : at, at < 0 ? 0 : 1, { id: mine.id, data: mine.data() });
    }
  }
  const rankOf = (xp: unknown) => getRankProgress(Number(xp) || 0)?.rank ?? RANKS[0];
  const viewerRow = rows.find((row) => row.id === viewerId);
  const myRank = rankOf(viewerRow?.data.xp);
  const league = rows
    .filter((row) => rankOf(row.data.xp).id === myRank.id)
    .sort((a, b) => (Number(b.data.xp) || 0) - (Number(a.data.xp) || 0));
  return league.map((row, index) => ({
    rank_id: myRank.id,
    rank_name: myRank.name,
    user_id: row.id,
    username: row.data.username || null,
    display_name: row.data.username || null,
    avatar_url: null,
    lifetime_xp: Number(row.data.xp) || 0,
    weekly_xp: Number(row.data.xp) || 0,
    league_position: index + 1,
    league_size: league.length,
    is_viewer: row.id === viewerId,
  }));
}

export async function loadFriendBattleResults(challengeId: string): Promise<FriendBattleResults> {
  try {
    const snap = await getDoc(doc(db, 'battles', challengeId));
    if (!snap.exists()) return { challenger: null, opponent: null };
    const d = snap.data();
    return {
      challenger: d.challengerScore ? { xp: Number(d.challengerScore) } : null,
      opponent: d.opponentScore ? { xp: Number(d.opponentScore) } : null,
    };
  } catch {
    return { challenger: null, opponent: null };
  }
}
