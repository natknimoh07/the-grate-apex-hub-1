import { router, usePathname } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AppState, Image, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { notificationsDue, snoozeNotificationPrompt } from '@/components/notification-prompt';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { readClassSelection } from '@/data/class-curriculum';
import { dailyMixPool, myConfusedPairs } from '@/data/daily-practice';
import { weakestCount } from '@/data/exam-practice';
import { cardFeatures, NEW_OPEN_AFTER_MS, nextCard } from '@/data/feature-card-rules';
import { answerLivelyCard, cardsAreOff, livelyCardDue, loadCardsOff, noteCardShown, noteLivelyCardShown, readCardLog, setLaunchCard, useLaunchCard } from '@/data/feature-cards';
import type { FeatureId } from '@/data/feature-use-rules';
import { tipForPage, useFirstTimeTip } from '@/data/first-time-tips';
import { curriculumProgress } from '@/data/learning/progress-model';
import { studiedLessonIds } from '@/data/learning/selection';
import { useLearning } from '@/data/learning/use-learning';
import { LIVELY_SCENES, livelyArt } from '@/data/lively-themes';
import { waitForProgressSync } from '@/data/progress';
import { useRewardMoments } from '@/data/reward-moments';
import { useLivelyThemesPreference, usePushNotificationsPreference } from '@/data/settings';
import { useAuth } from '@/hooks/use-auth';
import { useCornerCard } from '@/hooks/use-corner-card';
import { useFeatureStanding } from '@/hooks/use-feature-standing';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { freshLink } from '@/lib/routes';

const SOCIAL: readonly FeatureId[] = ['battles', 'liveQuiz', 'groups', 'messages', 'stories'];
const iconFor = (id: FeatureId): IconName => (id === 'ai' ? 'sparkle' : id === 'focus' ? 'timer' : id === 'planner' ? 'calendar' : id === 'lessons' ? 'lesson' : SOCIAL.includes(id) ? 'social' : 'reinforce');

/** After the first page has settled. */
const AFTER_OPENING_MS = 2500;
/** How long the account's own progress may take; after that only a device that already knows this learner decides. */
const SYNC_WAIT_MS = 10_000;

/**
 * Each time the app is opened (loaded, or returned to after half an hour), one small card about a feature
 * the learner is not using (owner, 2026-12-23: for new and existing learners). A different one each time.
 */
export function LaunchCard() {
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [opening, setOpening] = useState(0);
  const [due, setDue] = useState<string | null>(null);
  const { hidden } = useCornerCard();
  const pathname = usePathname();
  const tip = useFirstTimeTip(user ? tipForPage(pathname) : null);
  // A streak pop-up was this opening's message (reward-moments.tsx): the card waits for the next one.
  const { openingShown } = useRewardMoments();
  // The device's own copy of the profile will do when the database can't be reached (it has the username).
  const known = Boolean(user?.profileLoaded || user?.user_metadata?.username);
  const key = uid && known ? `${uid}:${opening}` : null;

  useEffect(() => {
    let leftAt = 0;
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') { if (!leftAt) leftAt = Date.now(); return; }
      if (leftAt && Date.now() - leftAt >= NEW_OPEN_AFTER_MS) setOpening((count) => count + 1);
      leftAt = 0;
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    setLaunchCard(null);
    if (!key) return;
    const timer = setTimeout(() => setDue(key), AFTER_OPENING_MS);
    return () => clearTimeout(timer);
  }, [key]);

  // A first-time tip is already on screen, or the learner is in the middle of something: wait.
  const choosing = key !== null && due === key && !hidden && !tip && !openingShown;
  return (
    <>
      {choosing && uid ? <Chooser key={key} uid={uid} classId={readClassSelection(user?.user_metadata)?.classId ?? null} onDone={() => setDue(null)} /> : null}
      <FeatureCard blocked={hidden || Boolean(tip) || openingShown} />
      <LivelyCard uid={uid} blocked={hidden || Boolean(tip) || openingShown} />
    </>
  );
}

/** Works out this opening's card, then goes away (it reads all the learning records, so it never stays mounted). */
function Chooser({ uid, classId, onDone }: { uid: string; classId: string | null; onDone: () => void }) {
  const { progress, inputs, memory, now, historyReady } = useLearning();
  const { ranked, tally, ready } = useFeatureStanding();
  const pushOn = usePushNotificationsPreference();
  const lively = useLivelyThemesPreference();
  const [synced, setSynced] = useState<'waiting' | 'yes' | 'slow'>('waiting');
  const decided = useRef(false);

  useEffect(() => {
    let live = true;
    void Promise.all([waitForProgressSync(), loadCardsOff()]).then(() => { if (live) setSynced('yes'); });
    const timer = setTimeout(() => { if (live) setSynced((value) => (value === 'yes' ? value : 'slow')); }, SYNC_WAIT_MS);
    return () => { live = false; clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (decided.current || synced === 'waiting' || !ready || !historyReady) return;
    decided.current = true;
    void (async () => {
      // The new lively themes come first, until the learner has answered (or already wears one).
      if (!cardsAreOff() && !lively && (await livelyCardDue(uid))) {
        setLaunchCard({ kind: 'lively' });
        await noteLivelyCardShown(uid);
        onDone();
        return;
      }
      const log = await readCardLog(uid);
      const shownBefore = Object.keys(log.shown).length > 0;
      // About once a week, and never for a learner who has not finished a lesson, this opening's card is notifications.
      if ((shownBefore || cardsAreOff()) && await notificationsDue(pushOn, progress.lessonsCompleted)) {
        setLaunchCard({ kind: 'notifications' });
        // Shown counts as asked: ignored, it must not take the feature card's place at the next opening too.
        await snoozeNotificationPrompt();
      } else if (!cardsAreOff() && (synced === 'yes' || progress.awardedKeys.length > 0)) {
        const studied = studiedLessonIds(progress.completedLessons, memory);
        const lastLessonId = [...progress.completedLessons].sort((a, b) => (progress.lessonCompletedAt[b] ?? 0) - (progress.lessonCompletedAt[a] ?? 0))[0] ?? null;
        const feature = nextCard(cardFeatures({
          unused: ranked.unused, tally, now, classId, lastLessonId,
          can: {
            review: curriculumProgress(inputs).counts.tracked > 0,
            daily: dailyMixPool(memory, studied).length > 0,
            weakest: weakestCount(memory) > 0,
            pairs: myConfusedPairs().length > 0,
          },
        }), log);
        if (feature) {
          setLaunchCard({ kind: 'feature', feature });
          await noteCardShown(uid, feature.id, Date.now());
        }
      }
      onDone();
    })();
  });
  return null;
}

function FeatureCard({ blocked }: { blocked: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const card = useLaunchCard();
  const { place } = useCornerCard();
  const reduceMotion = useReducedMotion();
  if (blocked || card?.kind !== 'feature') return null;
  const { feature } = card;
  const close = () => setLaunchCard(null);
  return (
    <Animated.View entering={reduceMotion ? undefined : FadeInDown.duration(260)} style={[styles.card, place]} accessibilityRole="alert">
      <View style={styles.head}>
        <View style={styles.icon}><Icon name={iconFor(feature.id)} size={18} color={colors.primaryText} /></View>
        <View style={styles.flex}>
          <Text style={styles.reason}>{feature.reason === 'never' ? 'You haven’t tried this yet' : 'You haven’t used this for a while'}</Text>
          <Text style={styles.title}>{feature.name}</Text>
          <Text style={styles.text}>{feature.blurb}</Text>
        </View>
        <IconButton icon="close" label="Close" size={32} onPress={close} />
      </View>
      <View style={styles.actions}>
        <Button label="Not now" variant="ghost" size="sm" onPress={close} />
        <Button
          label={feature.reason === 'never' ? 'Try it' : 'Open it'}
          size="sm"
          onPress={() => {
            close();
            router.push(freshLink(feature.href));
          }}
        />
      </View>
    </Animated.View>
  );
}

const SHOWN_ON_CARD = ['legacy:desert', 'legacy:aurora', 'legacy:cyberpunk', 'legacy:pink'] as const;

/** The invitation to the lively themes: tapping it opens Settings at the themes, where Plain or Lively is chosen. */
function LivelyCard({ uid, blocked }: { uid: string | null; blocked: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const card = useLaunchCard();
  const { place } = useCornerCard();
  const reduceMotion = useReducedMotion();
  if (blocked || !uid || card?.kind !== 'lively') return null;
  const answer = () => {
    setLaunchCard(null);
    void answerLivelyCard(uid);
  };
  const open = () => {
    answer();
    router.push(freshLink('/settings?section=themes'));
  };
  return (
    <Animated.View entering={reduceMotion ? undefined : FadeInDown.duration(260)} style={[styles.card, place]} accessibilityRole="alert">
      <Interactive onPress={open} accessibilityRole="button" accessibilityLabel="Try the lively themes. Opens Settings, Themes." style={styles.pictures}>
        {SHOWN_ON_CARD.map((key) => (
          <Image key={key} source={{ uri: livelyArt(LIVELY_SCENES[key]).preview }} style={styles.picture} accessibilityIgnoresInvertColors />
        ))}
      </Interactive>
      <View style={styles.head}>
        <View style={styles.icon}><Icon name="sparkle" size={18} color={colors.primaryText} /></View>
        <View style={styles.flex}>
          <Text style={styles.reason}>New</Text>
          <Text style={styles.title}>Themes that move</Text>
          <Text style={styles.text}>Sand, rain, northern lights and more, at the top of your Feed. Choose Lively in Themes.</Text>
        </View>
        <IconButton icon="close" label="Close" size={32} onPress={answer} />
      </View>
      <View style={styles.actions}>
        <Button label="Not now" variant="ghost" size="sm" onPress={answer} />
        <Button label="See themes" size="sm" onPress={open} />
      </View>
    </Animated.View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { zIndex: 63, gap: 10, padding: 14, borderRadius: 14, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, boxShadow: `0px 12px 32px ${colors.shadowStrong}` },
    head: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
    icon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    flex: { flex: 1, minWidth: 0, gap: 2 },
    reason: { fontSize: 12.5, lineHeight: 17, color: colors.textSecondary },
    title: { ...Type.headline, color: colors.text },
    text: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    pictures: { flexDirection: 'row', gap: 6 },
    picture: { flex: 1, height: 58, borderRadius: 9 },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  });
}
