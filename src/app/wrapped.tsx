import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Href, router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { type ThemeColors, Type } from '@/constants/theme';
import { computeMetrics, NO_LEGACY } from '@/data/achievements';
import { useAchievementStore } from '@/data/achievements-store';
import { syncedValue } from '@/data/account-sync';
import { getTopic } from '@/data/curriculum';
import { backfillCounts, combinedCounts, type Feature, rankFeatures, useFeatureUseTotals } from '@/data/feature-use';
import { loadFocusLog } from '@/data/focus';
import { useLearning } from '@/data/learning/use-learning';
import { LEAGUE_TIERS } from '@/data/leagues';
import { legacyCourse } from '@/data/legacy-study';
import { grouped, hasWrapped, topicResults, type WrappedStats, wrappedSeason, wrappedShareCard, wrappedStats } from '@/data/wrapped-rules';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { auth } from '@/lib/firebase';
import { LIVE_SITE } from '@/lib/live-site';
import { shareCardOutside, shareNotice } from '@/lib/share-card';

// /wrapped — Apex Wrapped (owner, 2026-12-12): the learner's year as story pages, the
// features they use most and the ones they have not tried, and a picture to share.
// Hidden; reached from the Study card (Dec 16 – Jan 10) and from Profile. The numbers
// are worked out on the device from what the app already keeps (data/wrapped-rules.ts,
// data/feature-use-rules.ts): no extra Firebase reads.

type PageId = 'intro' | 'study' | 'streak' | 'topics' | 'league' | 'mostUsed' | 'notTried' | 'share';

const FLASHCARDS_KEY = 'grateapex_flashcards';

/** Older use that the tally did not see: focus sessions and scheduled flashcards. */
function useOlderUse() {
  const [value, setValue] = useState({ focusSessions: 0, flashcards: 0 });
  useEffect(() => {
    let live = true;
    void (async () => {
      const log = await loadFocusLog().catch(() => null);
      const focusSessions = log ? Object.values(log.sessions ?? {}).reduce((sum, n) => sum + (Number(n) || 0), 0) : 0;
      const local = await AsyncStorage.getItem(FLASHCARDS_KEY).then((raw) => (raw ? (JSON.parse(raw) as Record<string, unknown>) : {})).catch(() => ({}));
      const remote = (await syncedValue<Record<string, unknown>>('flashcards').catch(() => undefined)) ?? {};
      const flashcards = new Set([...Object.keys(local), ...Object.keys(remote)]).size;
      if (live) setValue({ focusSessions, flashcards });
    })();
    return () => { live = false; };
  }, []);
  return value;
}

export default function WrappedScreen() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { user } = useAuth();
  const { progress, attempts, quizzes, now } = useLearning();
  const { legacy, legacyFor } = useAchievementStore();
  const { totals } = useFeatureUseTotals();
  const older = useOlderUse();
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const uid = auth.currentUser?.uid ?? null;
  const legacyStats = uid && legacyFor === uid && legacy ? legacy : NO_LEGACY;
  const battles = useMemo(() => progress.awardedKeys.filter((key) => key.startsWith('quiz:battle-room:')).length, [progress.awardedKeys]);

  const ranked = useMemo(() => {
    const backfill = backfillCounts({ quizzes, lessonsCompleted: progress.lessonsCompleted, battles, focusSessions: older.focusSessions, flashcards: older.flashcards });
    return rankFeatures(combinedCounts(totals, backfill));
  }, [quizzes, progress.lessonsCompleted, battles, older, totals]);

  const stats: WrappedStats = useMemo(() => {
    const metrics = computeMetrics(
      {
        answers: attempts,
        quizzes,
        xp: progress.xp,
        lessonsCompleted: progress.lessonsCompleted,
        lessonCompletedAt: Object.values(progress.lessonCompletedAt),
        topicsCompleted: 0,
        conceptsMastered: 0,
      },
      legacyStats
    );
    const topics = topicResults(attempts, (id) => getTopic(id)?.title ?? legacyCourse(id)?.name);
    const tier = user?.profile?.league?.tier;
    const league = typeof tier === 'number' && LEAGUE_TIERS[tier] ? { name: LEAGUE_TIERS[tier].name, emoji: LEAGUE_TIERS[tier].emoji } : null;
    return wrappedStats({
      year: wrappedSeason(now).year,
      lessons: metrics.lessonsStarted,
      answered: metrics.answered,
      correct: metrics.correct,
      longestStreak: metrics.longestStreak,
      studyDays: metrics.studyDays,
      bestDay: metrics.bestDay,
      xp: metrics.xp,
      strongest: topics.strongest,
      weakest: topics.weakest,
      league,
      battles,
      used: ranked.used,
    });
  }, [attempts, quizzes, progress.xp, progress.lessonsCompleted, progress.lessonCompletedAt, legacyStats, user?.profile?.league, now, battles, ranked.used]);

  const pages: PageId[] = useMemo(() => {
    const list: PageId[] = ['intro'];
    if (stats.lessons > 0 || stats.answered > 0) list.push('study');
    if (stats.studyDays > 0) list.push('streak');
    if (stats.strongest) list.push('topics');
    if (stats.league || stats.battles > 0) list.push('league');
    if (stats.mostUsed.length) list.push('mostUsed');
    if (ranked.unused.length) list.push('notTried');
    list.push('share');
    return list;
  }, [stats, ranked.unused.length]);

  const page = pages[Math.min(index, pages.length - 1)];
  const last = index >= pages.length - 1;
  const next = () => setIndex((i) => Math.min(pages.length - 1, i + 1));
  const back = () => setIndex((i) => Math.max(0, i - 1));

  async function share() {
    if (sharing) return;
    setSharing(true);
    setNotice(null);
    try {
      setNotice(shareNotice(await shareCardOutside(wrappedShareCard(stats, `${LIVE_SITE}/wrapped`))));
    } catch {
      setNotice('Could not share right now. Please try again.');
    } finally {
      setSharing(false);
    }
  }

  const open = (feature: Feature) => router.push(feature.href as Href);
  const empty = !hasWrapped(stats);

  return (
    <Screen width="content" contentStyle={styles.page}>
      <BackLink fallback={'/profile' as Href} label="Close" />
      <View style={styles.bars} accessibilityLabel={`Page ${index + 1} of ${pages.length}`}>
        {pages.map((id, i) => <View key={id} style={[styles.bar, i <= index && styles.barOn]} />)}
      </View>
      <View style={[styles.story, page === 'share' && styles.storyGold]}>
        {/* Tap the left side to go back and the right side to go on, as in Stories. */}
        {page !== 'notTried' && page !== 'share' ? (
          <View style={styles.tapZones}>
            <Pressable style={styles.tapBack} onPress={back} accessibilityRole="button" accessibilityLabel="Previous page" />
            <Pressable style={styles.tapNext} onPress={next} accessibilityRole="button" accessibilityLabel="Next page" />
          </View>
        ) : null}
        <View style={styles.body}>
          {page === 'intro' ? (
            <>
              <Text style={styles.kicker}>APEX WRAPPED</Text>
              <Text style={styles.huge}>Your {stats.year} on GrAte Apex</Text>
              <Text style={styles.lead}>{empty ? 'Finish a lesson or answer a few questions, and your Wrapped fills up.' : 'A look back at how you studied, what you used most and what is waiting for you. Tap to go on.'}</Text>
            </>
          ) : null}
          {page === 'study' ? (
            <>
              <Text style={styles.kicker}>YOU STUDIED</Text>
              <Big value={grouped(stats.lessons)} label={stats.lessons === 1 ? 'lesson' : 'lessons'} />
              <Big value={grouped(stats.answered)} label={stats.answered === 1 ? 'question answered' : 'questions answered'} />
              {stats.answered > 0 ? <Text style={styles.lead}>You got {stats.accuracy}% of them right.</Text> : null}
            </>
          ) : null}
          {page === 'streak' ? (
            <>
              <Text style={styles.kicker}>YOU KEPT GOING</Text>
              <Big value={grouped(stats.longestStreak)} label={stats.longestStreak === 1 ? 'day: your longest streak' : 'days in a row: your longest streak'} />
              <Text style={styles.lead}>You studied on {grouped(stats.studyDays)} {stats.studyDays === 1 ? 'day' : 'different days'}{stats.bestDay > 0 ? `, and your biggest day had ${grouped(stats.bestDay)} answers` : ''}.</Text>
            </>
          ) : null}
          {page === 'topics' && stats.strongest ? (
            <>
              <Text style={styles.kicker}>YOUR STRONGEST AREA</Text>
              <Text style={styles.huge}>{stats.strongest.name}</Text>
              <Text style={styles.lead}>{stats.strongest.accuracy}% right over {grouped(stats.strongest.answered)} answers.</Text>
              {stats.weakest ? (
                <View style={styles.note}>
                  <Text style={styles.noteTitle}>Worth another look: {stats.weakest.name}</Text>
                  <Text style={styles.noteText}>{stats.weakest.accuracy}% right so far. Only you see this.</Text>
                </View>
              ) : null}
            </>
          ) : null}
          {page === 'league' ? (
            <>
              <Text style={styles.kicker}>YOU COMPETED</Text>
              {stats.league ? <Big value={stats.league.emoji} label={`${stats.league.name} league`} /> : null}
              {stats.battles > 0 ? <Text style={styles.lead}>You fought {grouped(stats.battles)} {stats.battles === 1 ? 'battle' : 'battles'} against classmates.</Text> : null}
            </>
          ) : null}
          {page === 'mostUsed' ? (
            <>
              <Text style={styles.kicker}>YOUR MOST-USED FEATURES</Text>
              {stats.mostUsed.map((feature, i) => (
                <View key={feature.id} style={styles.row}>
                  <Text style={styles.rank}>{i + 1}</Text>
                  <Text style={styles.rowName} numberOfLines={1}>{feature.name}</Text>
                  <Text style={styles.rowCount}>{grouped(feature.count)}×</Text>
                </View>
              ))}
              <Text style={styles.small}>Counted each time you opened them. Lessons and quizzes include everything you did before; AI chats, groups and messages count from December 2026.</Text>
            </>
          ) : null}
          {page === 'notTried' ? (
            <>
              <Text style={styles.kicker}>NOT TRIED YET</Text>
              <Text style={styles.lead}>{ranked.unused.length === 1 ? 'One feature is still waiting for you.' : `${ranked.unused.length} features are still waiting for you.`} Only you see this.</Text>
              {(showAll ? ranked.unused : ranked.unused.slice(0, 5)).map((feature) => (
                <View key={feature.id} style={styles.tryRow}>
                  <View style={styles.tryCopy}>
                    <Text style={styles.rowName}>{feature.name}</Text>
                    <Text style={styles.noteText}>{feature.blurb}</Text>
                  </View>
                  <Button label="Try it" size="sm" variant="gold" onPress={() => open(feature)} />
                </View>
              ))}
              {!showAll && ranked.unused.length > 5 ? <Button label={`Show all ${ranked.unused.length}`} size="sm" variant="ghost" onPress={() => setShowAll(true)} /> : null}
            </>
          ) : null}
          {page === 'share' ? (
            <>
              <Text style={[styles.kicker, styles.onGold]}>THAT WAS YOUR {stats.year}</Text>
              <Text style={[styles.huge, styles.onGold]}>Share your Wrapped</Text>
              <Text style={[styles.lead, styles.onGold]}>A picture with your highlights and the GrAte Apex logo. What you have not tried yet and your weakest area stay off it.</Text>
              <Button label="Share" variant="primary" onPress={() => void share()} loading={sharing} icon={<Icon name="share" size={16} color={colors.onPrimary} />} />
              {notice ? <Text style={[styles.small, styles.onGold]}>{notice}</Text> : null}
            </>
          ) : null}
        </View>
      </View>
      <View style={styles.nav}>
        <Button label="Back" variant="ghost" size="sm" onPress={back} disabled={index === 0} />
        {last ? (
          <Button label="Done" size="sm" onPress={() => router.replace('/learn' as Href)} />
        ) : (
          <Button label="Next" size="sm" trailing="chevronRight" onPress={next} />
        )}
      </View>
    </Screen>
  );
}

function Big({ value, label }: { value: string; label: string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.big}>
      <Text style={styles.bigValue}>{value}</Text>
      <Text style={styles.bigLabel}>{label}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    page: { gap: 14, paddingBottom: 32 },
    bars: { flexDirection: 'row', gap: 4 },
    bar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.border },
    barOn: { backgroundColor: colors.primary },
    story: { minHeight: 520, borderRadius: 24, backgroundColor: colors.primary, overflow: 'hidden', position: 'relative' },
    storyGold: { backgroundColor: colors.accent },
    tapZones: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row', zIndex: 1 },
    tapBack: { flex: 1 },
    tapNext: { flex: 2 },
    body: { flex: 1, padding: 28, gap: 14, justifyContent: 'center', zIndex: 2, pointerEvents: 'box-none' },
    kicker: { ...Type.overline, color: colors.onPrimaryMuted },
    huge: { ...Type.display, color: colors.onPrimary },
    lead: { ...Type.body, color: colors.onPrimary },
    small: { ...Type.caption, color: colors.onPrimaryMuted },
    onGold: { color: '#1B1400' },
    big: { gap: 2 },
    bigValue: { ...Type.numeral, fontSize: 56, lineHeight: 62, color: colors.onPrimary },
    bigLabel: { ...Type.headline, color: colors.onPrimary },
    note: { marginTop: 8, padding: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.14)', gap: 2 },
    noteTitle: { ...Type.headline, color: colors.onPrimary },
    noteText: { ...Type.callout, color: colors.onPrimaryMuted },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.18)' },
    rank: { ...Type.numeral, fontSize: 22, width: 26, color: colors.accent },
    rowName: { ...Type.headline, flex: 1, color: colors.onPrimary },
    rowCount: { ...Type.numeral, fontSize: 16, color: colors.onPrimaryMuted },
    tryRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.12)' },
    tryCopy: { flex: 1, minWidth: 0, gap: 2 },
    nav: { flexDirection: 'row', justifyContent: 'space-between' },
  });
}
