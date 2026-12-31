import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, type Href } from 'expo-router';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { LeagueGem } from '@/components/league-gem';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { LEAGUE_TIERS, loadLeague, requestLeagueSettlement, type LeagueView, savedLeague, saveWeeklyLeagueXp, weekKey } from '@/data/leagues';
import { markNotificationsRead, type AppNotification } from '@/data/notifications';
import { useProgress } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { useThemedStyles } from '@/hooks/use-theme';

// League promotions: when a learner finishes a week in the top 20% they move up
// a league. The app settles the week when it next runs (data/leagues.ts), then:
//  - adds "Promoted to … League" to the bell, which also alerts the phone or
//    laptop if the app is in the background (DeviceNotificationBridge), and
//  - shows a congratulations card when the app is open — unless the learner
//    already came in by tapping that notification.

const KEY = 'grateapex_league_congrats'; // the last promotion week congratulated
const WEEK_CHECK_MS = 30 * 60_000; // notices a new week while the app stays open (no reads)
// My weekly XP is saved on my league entry and in the shared live table this long after it last
// changed, so everyone's league table is up to date without reading anyone's leaderboard entry.
// A write, no reads (20 s, not 2 min: owner, 2026-11-14, the table should feel live).
const WEEKLY_XP_SAVE_MS = 20_000;
// While XP keeps coming in (a quiz, a sprint) it is saved at most this often: each save is two reads and two
// writes in grate-apex-3, and a read for everyone looking at that table (2026-12-31).
const WEEKLY_XP_GAP_MS = 90_000;
let weeklyXpSavedAt = 0;

let items: AppNotification[] = [];
const listeners = new Set<() => void>();
const setItems = (next: AppNotification[]) => { items = next; listeners.forEach((listener) => listener()); };

export function usePromotionNotifications() {
  return useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => items, () => items);
}

type Promotion = { week: string; id: string; tier: number; prevTier: number; position: number; size: number; weeklyXp: number };

function promotionOf(view: Pick<LeagueView, 'tier' | 'prev'>): Promotion | null {
  if (!view.prev || view.prev.outcome !== 'promoted') return null;
  return { week: view.prev.week, id: `league:${view.prev.week}`, tier: view.tier, prevTier: view.prev.tier, position: view.prev.position, size: view.prev.size, weeklyXp: view.prev.weeklyXp };
}

/** Came in from the promotion notification (its link carries ?leagueCongrats=<week>). */
const openedFromNotification = (week: string) =>
  Platform.OS === 'web' && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('leagueCongrats') === week;

export function LeaguePromotionWatcher() {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const [card, setCard] = useState<Promotion | null>(null);

  // The league entry on the learner's own document is watched live (hooks/use-auth),
  // so a promotion already settled costs no reads. Only joining the week or settling
  // the one that ended needs the league itself (loadLeague: the whole tier, hundreds
  // of reads), about once a week. Before, that ran on every app open and every
  // return to the app, which used up Firebase's free daily reads.
  const uid = user?.uid ?? null;
  const profileLoaded = user?.profileLoaded ?? false;
  const league = user?.profile?.league;
  const leagueKey = JSON.stringify(league ?? null);
  const username = typeof user?.profile?.username === 'string' ? user.profile.username : null;
  const xp = useProgress().xp;
  useEffect(() => {
    if (!uid || !league) return;
    const wait = Math.max(WEEKLY_XP_SAVE_MS, Math.min(WEEKLY_XP_GAP_MS, weeklyXpSavedAt + WEEKLY_XP_GAP_MS - Date.now()));
    const timer = setTimeout(() => {
      weeklyXpSavedAt = Date.now();
      void saveWeeklyLeagueXp(league, username).catch(() => {});
    }, wait);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `league` is followed through leagueKey
  }, [uid, xp, leagueKey, username]);
  const [week, setWeek] = useState(weekKey);
  useEffect(() => {
    const timer = setInterval(() => setWeek(weekKey()), WEEK_CHECK_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!uid) {
      setItems([]);
      return;
    }
    if (!profileLoaded) return;
    let live = true;
    const check = async () => {
      try {
        const saved = savedLeague(league, week);
        let view: Pick<LeagueView, 'tier' | 'prev'> | typeof saved;
        if (saved.settled) {
          view = saved;
        } else {
          const before = await loadLeague();
          if (before.settling) {
            // The scheduled server job is the normal path. If it missed, any signed-in
            // learner can safely ask the same server calculation to finish the week.
            // At most once per half hour per device (requestLeagueSettlement); null when not asked.
            const asked = await requestLeagueSettlement();
            view = asked ? await loadLeague({ fresh: true }) : before;
          } else {
            view = before;
          }
        }
        const promotion = promotionOf(view);
        if (saved.settled) void saveWeeklyLeagueXp(league, username).catch(() => {});
        if (!live || !promotion) return;
        const tier = LEAGUE_TIERS[promotion.tier];
        // Friends can congratulate this (data/activity-rules.ts); written once per week's promotion.
        void import('@/data/activity-share').then((share) => share.shareActivity({ k: 'league', t: `${tier.name} League`, m: `league-${promotion.week}-${promotion.tier}`, at: Date.now() })).catch(() => undefined);
        setItems([{
          id: promotion.id,
          group: 'updates',
          title: `Promoted to the ${tier.name} League!`,
          body: `You finished #${promotion.position} of ${promotion.size} in ${LEAGUE_TIERS[promotion.prevTier].name} with ${promotion.weeklyXp.toLocaleString()} XP.`,
          at: Date.now(),
          href: `/social?leagueCongrats=${promotion.week}` as Href,
          icon: 'rank',
          tone: 'gold',
        }]);
        const shown = await AsyncStorage.getItem(KEY).catch(() => null);
        if (shown === promotion.week) return;
        if (openedFromNotification(promotion.week)) {
          await AsyncStorage.setItem(KEY, promotion.week).catch(() => {});
          markNotificationsRead([promotion.id]);
          return;
        }
        if (typeof document === 'undefined' || document.visibilityState === 'visible') setCard(promotion);
      } catch {
        // offline or signed out: try again later
      }
    };
    const first = setTimeout(() => void check(), 4000);
    return () => {
      live = false;
      clearTimeout(first);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `league` is followed through leagueKey
  }, [uid, profileLoaded, leagueKey, week]);

  function close(go?: boolean) {
    if (!card) return;
    void AsyncStorage.setItem(KEY, card.week).catch(() => {});
    markNotificationsRead([card.id]);
    setCard(null);
    if (go) router.push('/social' as Href);
  }

  const tier = card ? LEAGUE_TIERS[card.tier] : null;
  return (
    <Sheet visible={card !== null} onClose={() => close()} title="Promoted!" width={420} footer={<View style={styles.actions}><Button label="See the league" variant="secondary" onPress={() => close(true)} /><Button label="Nice!" onPress={() => close()} /></View>}>
      {card && tier ? (
        <View style={styles.body}>
          <View style={[styles.badge, { backgroundColor: `${tier.color}26`, borderColor: `${tier.color}80` }]}><LeagueGem tier={card.tier} size={60} /></View>
          <Text style={styles.title}>Welcome to the {tier.name} League</Text>
          <Text style={styles.text}>
            You finished #{card.position} of {card.size} in {LEAGUE_TIERS[card.prevTier].name} last week with {card.weeklyXp.toLocaleString()} XP and moved up a league. Keep earning XP this week to climb again.
          </Text>
        </View>
      ) : null}
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    body: { alignItems: 'center', gap: 12, paddingVertical: 6 },
    badge: { width: 76, height: 76, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
    title: { ...Type.title3, color: colors.text, textAlign: 'center' },
    text: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary, textAlign: 'center' },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  });
}
