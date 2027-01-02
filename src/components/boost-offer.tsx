// "Use your ×2 boost now?" when an activity that gives XP is opened, wherever that is (owner,
// 2026-12-30: until then a boost could only be started on Study). A small card, not a pop-up: the page
// stays usable, and it folds away by itself. The chip in the page's header (boost-chip.tsx) stays.
import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';

import { boostArt, RewardArt } from '@/components/reward-art';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { IconButton } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { FAB, Type, type ThemeColors } from '@/constants/theme';
import { activityKey, boostToOffer, earnsXpHere, IGNORED_MS, isLessonPage, NOT_NOW_MS, offerWords, startedWords } from '@/data/boost-offer-rules';
import { activatePowerup, type ActiveBoost, type Powerup, useActiveBoost, usePowerups } from '@/data/learning/powerups';
import { useProgress } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { useCornerCard } from '@/hooks/use-corner-card';
import { useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

/** Long enough to read and decide; the page is drawn first. */
const FOLDS_AFTER_MS = 14_000;
const SAYS_SO_MS = 5_000;
const AFTER_OPENING_MS = 700;
/** The buttons at the foot of a battle room (battle-stage.tsx). */
const BATTLE_BUTTONS = 124;

// Something against the clock is running (an Apex run, a battle, a timed paper): nothing slides over it.
let holds = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

/** Keeps the offer away while `held`. */
export function useHoldBoostOffer(held: boolean) {
  useEffect(() => {
    if (!held) return;
    holds += 1;
    emit();
    return () => { holds -= 1; emit(); };
  }, [held]);
}

export function BoostOffer() {
  const { user } = useAuth();
  const pathname = usePathname();
  const params = useGlobalSearchParams<Record<string, string | string[]>>();
  const done = useProgress().completedLessons;
  const waiting = usePowerups();
  const running = useActiveBoost();
  const held = useSyncExternalStore(subscribe, () => holds > 0, () => false);
  const [quietUntil, setQuietUntil] = useState(0);
  // The activity whose opening has settled: the card is worked out once for it.
  const [opened, setOpened] = useState<{ key: string; at: number } | null>(null);
  const here = Boolean(user) && !held && earnsXpHere(pathname, params, (id) => done.includes(id));
  const key = here ? activityKey(pathname, params) : null;

  useEffect(() => {
    if (!key) return;
    const timer = setTimeout(() => setOpened({ key, at: Date.now() }), AFTER_OPENING_MS);
    return () => clearTimeout(timer);
  }, [key]);

  const boost = opened && opened.key === key ? boostToOffer({ here, running: running !== null, waiting, quietUntil, now: opened.at }) : null;
  // Just started from the card: it says so for a moment, then goes.
  const [startedIn, setStartedIn] = useState<string | null>(null);
  const started = running !== null && key !== null && startedIn === key;
  if (!boost && !started) return null;
  return (
    <OfferCard
      key={`${key}:${started ? 'on' : boost!.id}`}
      boost={boost}
      on={started ? running : null}
      more={waiting.filter((item) => item.kind === 'timed').length - 1}
      over={isLessonPage(pathname) ? 'lesson' : pathname === '/social/battle' ? 'battle' : null}
      onStarted={() => setStartedIn(key)}
      onClose={(ms) => { setStartedIn(null); if (ms) setQuietUntil(Date.now() + ms); }}
    />
  );
}

function OfferCard({ boost, on, more, over, onStarted, onClose }: { boost: Powerup | null; on: ActiveBoost | null; more: number; over: 'lesson' | 'battle' | null; onStarted: () => void; onClose: (quietMs: number) => void }) {
  const styles = useThemedStyles(createStyles);
  const { place, desktop } = useCornerCard();
  const lift = desktop || !over ? 0 : over === 'battle' ? BATTLE_BUTTONS : FAB.size + FAB.gap;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const words = on ? startedWords(on) : offerWords(boost!, more);

  useEffect(() => {
    const timer = setTimeout(() => onClose(on ? 0 : IGNORED_MS), on ? SAYS_SO_MS : FOLDS_AFTER_MS);
    return () => clearTimeout(timer);
    // Once per card: the parent's callback changes on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function start() {
    if (!boost) return;
    setBusy(true);
    setError(null);
    try {
      onStarted();
      await activatePowerup(boost.id); // the chip at the top carries on from here
    } catch (caught) {
      setError(friendlyError(caught, 'Could not start this boost.'));
      setBusy(false);
    }
  }

  return (
    // Above what the page keeps down here: Ask AI on lessons, the main button of a battle room.
    <View style={[styles.layer, place, lift > 0 && { bottom: place.bottom + lift }]} pointerEvents="box-none">
      <Enter style={styles.card}>
        <RewardArt name={boostArt((on ?? boost)!.multiplier)} size={48} />
        <View style={styles.words} accessibilityRole="alert">
          <Text style={styles.title}>{words.title}</Text>
          <Text style={[styles.text, error && styles.error]}>{error ?? words.text}</Text>
        </View>
        {on ? null : <Button label="Use it" variant="gold" size="sm" onPress={() => void start()} loading={busy} />}
        <IconButton icon="close" label={on ? 'Close' : 'Not now'} size={30} onPress={() => onClose(on ? 0 : NOT_NOW_MS)} />
      </Enter>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    layer: { zIndex: 64 },
    card: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9, paddingLeft: 11, paddingRight: 6, borderRadius: 18, backgroundColor: colors.surfaceElevated, borderWidth: 1.5, borderColor: colors.accent, boxShadow: `0px 12px 32px ${colors.shadowStrong}` },
    words: { flex: 1, minWidth: 0, gap: 1 },
    title: { ...Type.callout, fontWeight: '700', color: colors.text },
    text: { fontSize: 13, lineHeight: 17, color: colors.textSecondary },
    error: { color: colors.error },
  });
}
