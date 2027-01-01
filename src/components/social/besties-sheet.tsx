import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { Confetti } from '@/components/confetti';
import { BestieBadge } from '@/components/social/bestie-badge';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { type ThemeColors } from '@/constants/theme';
import { BESTIE_DAYS, BESTIE_LEVELS, type BestieLevel, type Closeness, nextStep, POINTS } from '@/data/besties-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// How besties work (owner, 2026-12-30: "users should be aware that stamping and messaging make
// besties"): the loop, the three badges, and where you stand with a friend.

const STEPS: { icon: IconName; title: string; detail: string }[] = [
  { icon: 'comment', title: 'Message', detail: `You both chat: +${POINTS.bothMessage}` },
  { icon: 'challenge', title: 'Stamp or notes', detail: `A question, or your review notes: +${POINTS.stamp} each` },
  { icon: 'check', title: 'Answer', detail: `Answer theirs: +${POINTS.answer} each` },
  { icon: 'heart', title: 'Get closer', detail: 'Come back tomorrow' },
];
const STEP_MS = 800;

/** The loop, lighting up step by step, twice; still with reduced motion. */
function Loop() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced || tick >= STEPS.length * 2) return;
    const timer = setTimeout(() => setTick((value) => value + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [tick, reduced]);
  const lit = reduced || tick >= STEPS.length * 2 ? -1 : tick % STEPS.length;
  return (
    <View style={styles.loop} accessibilityLabel="Message, stamp, answer, get closer, then again">
      {STEPS.map((step, index) => (
        <View key={step.title} style={[styles.step, lit === index && styles.stepLit]}>
          <View style={[styles.stepIcon, lit === index && styles.stepIconLit]}><Icon name={step.icon} size={20} color={lit === index ? colors.onPrimary : colors.primaryText} /></View>
          <View style={styles.stepText}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.small}>{step.detail}</Text>
          </View>
          {index < STEPS.length - 1 ? <Icon name="chevronDown" size={14} color={colors.textTertiary} /> : <Icon name="repost" size={14} color={colors.textTertiary} />}
        </View>
      ))}
    </View>
  );
}

export function BestiesSheet({ visible, onClose, friend, closeness }: { visible: boolean; onClose: () => void; friend?: string; closeness?: Closeness | null }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Sheet visible={visible} onClose={onClose} title="Make a bestie" subtitle="Messages, stamps and notes bring you closer." width={440} footer={<Button label="Got it" onPress={onClose} />}>
      {friend && closeness ? (
        <View style={styles.now}>
          <Text style={styles.stepTitle}>You and {friend}: {closeness.points} points{closeness.level ? ` · ${closeness.level.name}` : ''}</Text>
          <Text style={styles.small}>{nextStep(closeness.today, friend)}</Text>
        </View>
      ) : null}
      {visible ? <Loop /> : null}
      <View style={styles.levels}>
        {BESTIE_LEVELS.map((level) => (
          <View key={level.id} style={styles.level}>
            <BestieBadge level={level.id} size={52} />
            <Text style={styles.levelName}>{level.name}</Text>
            <Text style={styles.small}>{level.at} points</Text>
          </View>
        ))}
      </View>
      <Text style={styles.small}>Points count over the last {BESTIE_DAYS} days, on days you both join in. Messages alone stop at Close friend: stamps or notes make a Bestie. Only the two of you see it.</Text>
    </Sheet>
  );
}

const INTRO_KEY = (uid: string) => `grateapex_besties_intro:${uid}`;

// While the card about besties is open, a celebration waits its turn.
let introOpen = false;
const introListeners = new Set<() => void>();
const setIntroOpen = (open: boolean) => { introOpen = open; introListeners.forEach((listener) => listener()); };
const useIntroOpen = () => useSyncExternalStore((listener) => { introListeners.add(listener); return () => { introListeners.delete(listener); }; }, () => introOpen, () => false);

/** The card shown by itself once, the first time a learner with friends opens Messages. */
export function BestiesIntro({ uid, ready }: { uid: string | null | undefined; ready: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!uid || !ready) return;
    let live = true;
    AsyncStorage.getItem(INTRO_KEY(uid)).then((seen) => { if (live && !seen) { setShow(true); setIntroOpen(true); } }).catch(() => {});
    return () => { live = false; setIntroOpen(false); };
  }, [uid, ready]);
  const close = () => {
    setShow(false);
    setIntroOpen(false);
    if (uid) void AsyncStorage.setItem(INTRO_KEY(uid), '1').catch(() => {});
  };
  return <BestiesSheet visible={show} onClose={close} />;
}

const SEEN_KEY = (me: string, friend: string) => `grateapex_bestie_level:${me}:${friend}`;

/** A celebration the first time a friendship reaches each level (kept on the device). */
export function BestieLevelUp({ me, friendId, friend, level }: { me: string; friendId: string; friend: string; level: BestieLevel | null }) {
  const styles = useThemedStyles(createStyles);
  const [reached, setReached] = useState<BestieLevel | null>(null);
  const id = level?.id;
  const waiting = useIntroOpen();
  useEffect(() => {
    if (!level) return;
    let live = true;
    const key = SEEN_KEY(me, friendId);
    AsyncStorage.getItem(key).then((saved) => {
      if (!live || level.at <= Number(saved || 0)) return;
      setReached(level);
      return AsyncStorage.setItem(key, String(level.at));
    }).catch(() => {});
    return () => { live = false; };
    // `id` stands for the level.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me, friendId, id]);
  return (
    <Sheet visible={reached !== null && !waiting} onClose={() => setReached(null)} title="You got closer" width={380} footer={<Button label="Nice" onPress={() => setReached(null)} />}>
      {reached ? (
        <View style={styles.party}>
          <Confetti />
          <BestieBadge level={reached.id} size={132} />
          <Text style={styles.partyName}>{reached.name}</Text>
          <Text style={styles.small}>You and {friend} are now {reached.name === 'Bestie' ? 'besties' : `${reached.name.toLowerCase()}s`}.</Text>
        </View>
      ) : null}
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    now: { gap: 2, padding: 12, borderRadius: 14, backgroundColor: colors.primarySubtle },
    loop: { gap: 6, marginTop: 12 },
    step: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, borderRadius: 14, borderWidth: 1.5, borderColor: colors.border },
    stepLit: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    stepIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
    stepIconLit: { backgroundColor: colors.primary },
    stepText: { flex: 1, minWidth: 0 },
    stepTitle: { fontSize: 14.5, fontWeight: '600', color: colors.text },
    small: { fontSize: 12.5, color: colors.textSecondary, textAlign: 'left' },
    levels: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 16 },
    level: { alignItems: 'center', gap: 4 },
    levelName: { fontSize: 13, fontWeight: '600', color: colors.text },
    party: { alignItems: 'center', gap: 8, paddingVertical: 8 },
    partyName: { fontSize: 24, fontWeight: '600', color: colors.text },
  });
}
