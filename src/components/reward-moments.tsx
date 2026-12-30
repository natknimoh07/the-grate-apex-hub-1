import { type Href, router, usePathname } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CoinShopRows } from '@/components/coin-shop-rows';
import { badgeArt, boostArt, RewardArt, type RewardArtName } from '@/components/reward-art';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Text } from '@/components/ui/text';
import { ORadius } from '@/constants/originate';
import { elevation, Radius, type ThemeColors, Type } from '@/constants/theme';
import { coinsOf, onCoinsGained, restoreStreakWithCoins } from '@/data/apex-coins';
import { openBag } from '@/data/daily-quest';
import { NEW_OPEN_AFTER_MS } from '@/data/feature-card-rules';
import { activatePowerup, useActiveBoost, usePowerups } from '@/data/learning/powerups';
import { canRestore, dayKeyOf, MAX_FREEZES, missedDays, RESTORE_COST, streakStatus, weekKeyOf } from '@/data/learning/streak-rules';
import { getProgressSnapshot, STREAK_POWERUPS, streakProtection, useProgress, waitForProgressSync } from '@/data/progress';
import { markMomentShown, newOpening, offerMoment, openReward, useRewardMoments } from '@/data/reward-moments';
import { freezeLine, logFor, missedDayKeys, momentWords, nextMoment, nextStreakBoost, type RewardMoment, SAME_STUDY_MS, type WeekMark, weekMarks } from '@/data/reward-moments-rules';
import { clearStreakCelebration, getPendingStreakCelebration, type StreakCelebrationData, subscribeStreakCelebration } from '@/data/streak-celebration';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { useWeeklyChallenge } from '@/hooks/use-weekly-challenge';
import { useCloseOnBack } from '@/lib/close-on-back';
import { friendlyError } from '@/lib/errors';
import { routes } from '@/lib/routes';

/** Lets the page settle, and lets a lesson's boost or freeze arrive so the most important comes first. */
const SETTLE_MS = 1200;

/**
 * The reward pop-ups: streak, freezes, boosts and coins, explained when they happen (owner, 2026-12-30).
 * Rules, limits and words: data/reward-moments-rules.ts. Mounted once in _layout.tsx.
 */
export function RewardMoments() {
  const uid = useAuth().user?.uid ?? null;
  // Another learner on this device starts afresh.
  return <Moments key={uid ?? 'nobody'} uid={uid} />;
}

function Moments({ uid }: { uid: string | null }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const { waiting: queued, log, openingShown, tapped } = useRewardMoments();
  const inventory = usePowerups();
  // A boost already started or given away (from Study or Achievements) is no longer news.
  const waiting = useMemo(() => queued.filter((item) => item.kind !== 'boost' || inventory.some((boost) => boost.id === item.boostId)), [queued, inventory]);
  const [current, setCurrent] = useState<(RewardMoment & { at: number }) | null>(null);
  const [opening, setOpening] = useState(0);
  const [active, setActive] = useState(true);
  // When the last few were shown, to know which belong to the same bit of study.
  const [shownAt, setShownAt] = useState<readonly number[]>([]);
  const balance = user ? coinsOf(user.profile) : null;
  const latestBalance = useRef(balance);
  useEffect(() => { latestBalance.current = balance; });

  // The streak: from data/progress.ts once a day, or a tap on the streak tile (shown at once, not counted).
  useEffect(() => {
    const take = (data: StreakCelebrationData | null) => {
      if (!data) return;
      clearStreakCelebration();
      const moment: RewardMoment = { kind: 'streak', id: `streak:${dayKeyOf(Date.now())}`, streak: data.streak, isNew: data.isNew, freezesUsed: data.freezesUsed ?? 0 };
      if (data.isNew) offerMoment(moment);
      else openReward({ ...moment, id: 'streak:tapped' });
    };
    take(getPendingStreakCelebration());
    return subscribeStreakCelebration(take);
  }, []);

  // The first time there are enough coins to save a streak, say what they are for.
  useEffect(() => onCoinsGained(() => {
    setTimeout(() => {
      const coins = latestBalance.current ?? 0;
      if (coins >= RESTORE_COST) offerMoment({ kind: 'coins', id: 'coins:first-100', balance: coins });
    }, 800);
  }), []);

  // A new opening: the app loads, or the learner comes back after half an hour.
  useEffect(() => {
    let leftAt = 0;
    const sub = AppState.addEventListener('change', (state) => {
      setActive(state === 'active');
      if (state !== 'active') { if (!leftAt) leftAt = Date.now(); return; }
      if (leftAt && Date.now() - leftAt >= NEW_OPEN_AFTER_MS) { newOpening(); setOpening((count) => count + 1); }
      leftAt = 0;
    });
    return () => sub.remove();
  }, []);
  const known = Boolean(user?.profileLoaded || user?.profile?.username);
  useEffect(() => {
    if (!uid || !known) return;
    let live = true;
    // Only once the account's own progress is in: this device's copy may be days old.
    void waitForProgressSync().then(() => {
      if (!live) return;
      const now = Date.now();
      const today = dayKeyOf(now);
      const progress = getProgressSnapshot();
      const state = { streak: progress.streak, lastActivityDate: progress.lastActivityDate, freezes: progress.streakFreezes };
      const lost = progress.lostStreak;
      if (streakStatus(state, today) === 'frozen') {
        offerMoment({ kind: 'freezeHolding', id: `holding:${today}`, streak: progress.streak, missed: missedDays(progress.lastActivityDate, today), freezes: progress.streakFreezes });
      } else if (lost && canRestore(lost, today)) {
        offerMoment({ kind: 'streakLost', id: `lost:${lost.on}:${lost.streak}`, lost });
      }
    });
    return () => { live = false; };
  }, [uid, known, opening]);

  const choose = useCallback((from: readonly RewardMoment[], now: number) => nextMoment(from, {
    log: logFor(log, dayKeyOf(now)),
    recent: shownAt.filter((at) => now - at < SAME_STUDY_MS).length,
    openingShown: openingShown ? 1 : 0,
    pathname,
  }), [log, shownAt, openingShown, pathname]);

  const show = useCallback((moment: RewardMoment) => {
    const onOpening = moment.kind === 'streakLost' || moment.kind === 'freezeHolding';
    if (!onOpening) setShownAt((old) => [...old, Date.now()].slice(-5));
    setCurrent({ ...moment, at: Date.now() });
    void markMomentShown(moment, onOpening);
  }, []);

  useEffect(() => {
    if (!uid || !log || current || tapped || !active || waiting.length === 0) return;
    const timer = setTimeout(() => {
      const moment = choose(waiting, Date.now());
      if (moment) show(moment);
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [uid, log, current, tapped, active, waiting, choose, show]);

  if (pathname.startsWith('/games/')) return null;
  if (tapped) return <RewardMomentCard moment={tapped} balance={balance} hasNext={false} onNext={() => openReward(null)} onClose={() => openReward(null)} />;
  if (!current) return null;
  const next = choose(waiting.filter((item) => item.id !== current.id), current.at);
  return (
    <RewardMomentCard
      moment={current}
      balance={balance}
      hasNext={Boolean(next)}
      onNext={() => { if (next) show(next); else setCurrent(null); }}
      onClose={() => setCurrent(null)}
    />
  );
}

export function RewardMomentCard({ moment, balance, hasNext, onNext, onClose }: { moment: RewardMoment; balance: number | null; hasNext: boolean; onNext: () => void; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const originate = useExperience() === 'originate';
  useCloseOnBack(true, onClose);
  const [today] = useState(() => dayKeyOf(Date.now()));
  const words = momentWords(moment, { today, balance });
  const art = height < 640 ? 132 : 184;

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={[styles.backdrop, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" />
        <View accessibilityViewIsModal style={[styles.card, elevation(colors, 3), originate && styles.cardOriginate]}>
          <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false} bounces={false}>
            <Enter key={moment.id} kind="rise" style={styles.content}>
              <Enter kind="pop"><RewardArt name={artOf(moment)} size={art} /></Enter>
              <MomentBody moment={moment} words={words} balance={balance} hasNext={hasNext} onNext={onNext} onClose={onClose} />
            </Enter>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function artOf(moment: RewardMoment): RewardArtName {
  switch (moment.kind) {
    case 'streak': return moment.freezesUsed > 0 ? 'freeze-used' : 'streak';
    case 'freezeHolding': return 'freeze';
    case 'freezeEarned': return 'freeze';
    case 'boost': return boostArt(moment.multiplier);
    case 'streakLost': return 'revive';
    case 'badge': return badgeArt(moment.month);
    case 'friendQuest': return 'coins';
    case 'bag': return moment.got ? 'bag-open' : 'bag';
    case 'coins': return 'coins';
  }
}

type BodyProps = { moment: RewardMoment; words: { title: string; body: string }; balance: number | null; hasNext: boolean; onNext: () => void; onClose: () => void };

function MomentBody(props: BodyProps) {
  const { moment, words, hasNext, onNext, onClose } = props;
  const goStudy = () => { onClose(); router.push(routes.learn()); };
  if (moment.kind === 'boost') return <BoostBody {...props} moment={moment} goStudy={goStudy} />;
  if (moment.kind === 'streakLost') return <LostBody {...props} goStudy={goStudy} />;
  if (moment.kind === 'streak' || moment.kind === 'freezeHolding') {
    return (
      <Frame {...words} primary={hasNext ? { label: 'Continue', onPress: onNext } : { label: moment.kind === 'streak' ? 'Keep studying' : 'Study now', onPress: goStudy }} secondary={hasNext ? undefined : { label: moment.kind === 'streak' ? 'Done for now' : 'Later', onPress: onClose }}>
        <Week holding={moment.kind === 'freezeHolding'} />
        <FreezeSlots />
        {moment.kind === 'streak' ? <NextBoost streak={moment.streak} /> : null}
      </Frame>
    );
  }
  if (moment.kind === 'bag') return <BagBody {...props} moment={moment} />;
  if (moment.kind === 'badge') {
    return <Frame {...words} primary={{ label: hasNext ? 'Continue' : 'Got it', onPress: onNext }} secondary={hasNext ? undefined : { label: 'See my badges', onPress: () => { onClose(); router.push('/achievements' as Href); } }} />;
  }
  if (moment.kind === 'freezeEarned') {
    return <Frame {...words} primary={{ label: hasNext ? 'Continue' : 'Got it', onPress: onNext }}><FreezeSlots /></Frame>;
  }
  return <Frame {...words} primary={{ label: hasNext ? 'Continue' : 'Got it', onPress: onNext }} secondary={hasNext ? undefined : { label: 'See my coins', onPress: () => { onClose(); router.push('/profile' as Href); } }} />;
}

type Action = { label: string; onPress: () => void; loading?: boolean };
function Frame({ title, body, primary, secondary, error, children }: { title: string; body: string; primary: Action; secondary?: Action; error?: string | null; children?: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  return (
    <>
      <View accessibilityLiveRegion="polite" style={styles.words}>
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        <Text style={styles.text}>{body}</Text>
      </View>
      {children}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actions}>
        <Button {...primary} fullWidth />
        {secondary ? <Button {...secondary} variant="ghost" fullWidth /> : null}
      </View>
    </>
  );
}

function BoostBody({ moment, words, hasNext, onNext, onClose, goStudy }: BodyProps & { moment: Extract<RewardMoment, { kind: 'boost' }>; goStudy: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const running = useActiveBoost();
  const [error, setError] = useState<string | null>(null);
  const later: Action = { label: hasNext ? 'Continue' : 'Save for later', onPress: onNext };
  if (!moment.durationSeconds) return <Frame {...words} primary={{ label: hasNext ? 'Continue' : 'Got it', onPress: onNext }}><Note icon="check" text="It is used by itself. You don’t need to do anything." /></Frame>;
  if (running) return <Frame {...words} primary={{ ...later, label: hasNext ? 'Continue' : 'Got it' }}><Note icon="timer" text="Another boost is running now. This one waits on Study until you start it." /></Frame>;
  async function start() {
    try {
      await activatePowerup(moment.boostId);
      goStudy();
    } catch (caught) {
      setError(friendlyError(caught, 'Could not start this boost.'));
    }
  }
  return (
    <Frame {...words} error={error} primary={{ label: 'Use it now', onPress: () => void start() }} secondary={{ ...later, onPress: hasNext ? onNext : onClose }}>
      <View style={styles.note}>
        <Icon name="timer" size={20} color={colors.accentText} />
        <Text style={styles.noteText}><Text style={styles.strong}>It waits for you.</Text> The clock starts when you press Use it now.</Text>
      </View>
    </Frame>
  );
}

/** The doctor's bag: tapped open, then what was inside. */
function BagBody({ moment, words, hasNext, onNext }: BodyProps & { moment: Extract<RewardMoment, { kind: 'bag' }> }) {
  const [error, setError] = useState<string | null>(null);
  if (moment.got) {
    return (
      <Frame {...words} primary={{ label: hasNext ? 'Continue' : 'Got it', onPress: onNext }}>
        <Got art="coin" text={`+${moment.got.coins} Apex Coins`} />
        {moment.got.xp > 0 ? <Got art="streak" text={`+${moment.got.xp} XP`} /> : null}
      </Frame>
    );
  }
  async function open() {
    const got = await openBag(moment.step).catch(() => null);
    if (!got) { setError('This bag is already open. Its coins are on your account.'); return; }
    openReward({ ...moment, id: 'bag:open', got });
    onNext();
  }
  return <Frame {...words} error={error} primary={error ? { label: 'Got it', onPress: onNext } : { label: 'Open the bag', onPress: () => void open() }} secondary={error ? undefined : { label: 'Later', onPress: onNext }} />;
}

function Got({ art, text }: { art: RewardArtName; text: string }) {
  const styles = useThemedStyles(createStyles);
  return <View style={styles.note}><RewardArt name={art} size={40} /><Text style={[styles.noteText, styles.got]}>{text}</Text></View>;
}

function LostBody({ words, balance, onClose, goStudy }: BodyProps & { goStudy: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [back, setBack] = useState<number | null>(null);
  if (back !== null) {
    return <Frame title={`Your ${back}-day streak is back`} body="Study today to keep it going." primary={{ label: 'Study now', onPress: goStudy }} secondary={{ label: 'Later', onPress: onClose }}><Week holding={false} /></Frame>;
  }
  const enough = (balance ?? 0) >= RESTORE_COST;
  async function revive() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      setBack((await restoreStreakWithCoins()).streak);
    } catch (caught) {
      setError(friendlyError(caught, 'Could not bring this streak back.'));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Frame
      {...words}
      error={error}
      primary={enough ? { label: `Revive for ${RESTORE_COST} coins`, onPress: () => void revive(), loading: busy } : { label: 'Study to earn coins', onPress: goStudy }}
      secondary={{ label: enough ? 'Start a new streak' : 'Not now', onPress: onClose }}
    >
      {balance !== null ? <Note icon="xp" text={`You have ${balance.toLocaleString()} Apex ${balance === 1 ? 'Coin' : 'Coins'}. A lesson pays 10 and a quest pays 5.`} /> : null}
    </Frame>
  );
}

function Note({ icon, text }: { icon: 'check' | 'timer' | 'xp'; text: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return <View style={styles.note}><Icon name={icon} size={20} color={colors.accentText} /><Text style={styles.noteText}>{text}</Text></View>;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MARK_WORDS: Record<WeekMark, string> = { done: 'studied', frozen: 'saved by a freeze', open: 'not studied' };

function Week({ holding }: { holding: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const progress = useProgress();
  const { frozenDays } = useRewardMoments();
  const [now] = useState(() => Date.now());
  const today = dayKeyOf(now);
  const monday = weekKeyOf(now);
  // Days a freeze is holding right now are only written down once the learner studies.
  const held = holding && progress.lastActivityDate ? missedDayKeys(progress.lastActivityDate, today) : [];
  const marks = weekMarks({ today, monday, streak: progress.streak, lastActivityDate: progress.lastActivityDate, frozenDays: [...frozenDays, ...held] });
  const todayIndex = (new Date(now).getDay() + 6) % 7;
  return (
    <View style={styles.week} accessible accessibilityLabel={`This week: ${marks.slice(0, todayIndex + 1).map((mark, i) => `${DAYS[i]} ${MARK_WORDS[mark]}`).join(', ')}`}>
      {marks.map((mark, i) => (
        <View key={DAYS[i]} style={styles.day}>
          <Text style={[styles.dayName, i === todayIndex && styles.dayToday]}>{DAYS[i][0]}</Text>
          <View style={[styles.dot, mark === 'done' && styles.dotDone, mark === 'frozen' && styles.dotFrozen, i === todayIndex && mark === 'open' && styles.dotToday]}>
            {mark === 'done' ? <Icon name="check" size={16} color={colors.onSecondary === '#FFFFFF' ? '#1B1300' : colors.onSecondary} strokeWidth={2.6} /> : null}
            {mark === 'frozen' ? <RewardArt name="freeze" size={26} /> : null}
          </View>
        </View>
      ))}
    </View>
  );
}

function FreezeSlots() {
  const styles = useThemedStyles(createStyles);
  const progress = useProgress();
  const protection = useMemo(() => streakProtection(), [progress]); // eslint-disable-line react-hooks/exhaustive-deps
  const challenge = useWeeklyChallenge();
  return (
    <>
    <View style={styles.note}>
      <View style={styles.slots}>
        {Array.from({ length: MAX_FREEZES }, (_, i) => <RewardArt key={i} name={i < protection.freezes ? 'freeze' : 'freeze-empty'} size={42} />)}
      </View>
      <Text style={styles.noteText}>
        <Text style={styles.strong}>{protection.freezes} of {MAX_FREEZES} freezes ready. </Text>
        {freezeLine({ freezes: protection.freezes, challenge, earnedThisWeek: protection.freezeEarnedThisWeek })}
      </Text>
    </View>
    {/* An empty place can be filled with coins (owner, 2026-12-30). */}
    {protection.freezes < MAX_FREEZES ? <CoinShopRows items={['freeze']} /> : null}
    </>
  );
}

function NextBoost({ streak }: { streak: number }) {
  const styles = useThemedStyles(createStyles);
  const next = nextStreakBoost(streak, STREAK_POWERUPS);
  if (!next) return null;
  return (
    <View style={styles.next}>
      <View style={styles.nextRow}>
        <Text style={styles.noteText}><Text style={styles.strong}>{next.left} more {next.left === 1 ? 'day' : 'days'}</Text> to a ×{next.multiplier} XP boost</Text>
        <RewardArt name={boostArt(next.multiplier)} size={34} />
      </View>
      <ProgressBar value={next.part} height={8} label={`${next.left} days to the next streak boost`} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, backgroundColor: colors.overlay },
    // The surface, border and corners of the app's other pop-ups (ui/sheet.tsx), in the learner's theme.
    card: { width: '100%', maxWidth: 400, maxHeight: '100%', borderRadius: Radius.xl, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.surfaceElevated, overflow: 'hidden' },
    cardOriginate: { borderRadius: ORadius.overlay, borderColor: colors.border },
    body: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 18 },
    content: { alignItems: 'center', gap: 14 },
    words: { alignItems: 'center', gap: 6 },
    title: { ...Type.title2, color: colors.text, textAlign: 'center' },
    text: { fontSize: 15, lineHeight: 22, color: colors.textSecondary, textAlign: 'center' },
    strong: { fontWeight: '700', color: colors.text },
    error: { fontSize: 14, lineHeight: 20, color: colors.error, textAlign: 'center' },
    actions: { width: '100%', gap: 6, marginTop: 4 },
    week: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: 320 },
    day: { alignItems: 'center', gap: 5 },
    dayName: { fontSize: 12, color: colors.textSecondary },
    dayToday: { fontWeight: '700', color: colors.text },
    dot: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.track },
    dotDone: { backgroundColor: colors.accent },
    dotFrozen: { backgroundColor: colors.infoSubtle },
    dotToday: { borderWidth: 2, borderColor: colors.accent, backgroundColor: 'transparent' },
    note: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: Radius.md, backgroundColor: colors.surfaceMuted },
    noteText: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    slots: { flexDirection: 'row' },
    got: { fontSize: 16, fontWeight: '700', color: colors.text },
    next: { width: '100%', gap: 6 },
    nextRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  });
}
