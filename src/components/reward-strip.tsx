import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { boostArt, RewardArt, type RewardArtName } from '@/components/reward-art';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { coinsOf } from '@/data/apex-coins';
import { activatePowerup, boostRemainingMs, useActiveBoost, usePowerups } from '@/data/learning/powerups';
import { canRestore, dayKeyOf, RESTORE_COST } from '@/data/learning/streak-rules';
import { useProgress } from '@/data/progress';
import { restoreDaysLeft } from '@/data/reward-moments-rules';
import { openReward } from '@/data/reward-moments';
import { useAuth } from '@/hooks/use-auth';
import { useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

/**
 * One line on Study for a reward the learner can use now, so a pop-up that was closed is not the only
 * chance (owner, 2026-12-30): the boost that is running, a streak that can still be brought back, or a
 * boost waiting to be started. Nothing to use, nothing shown.
 */
export function RewardStrip() {
  const { user } = useAuth();
  const progress = useProgress();
  const running = useActiveBoost();
  const waiting = usePowerups().filter((item) => item.kind === 'timed');
  const [now, setNow] = useState(() => Date.now());
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [running]);

  const left = running ? boostRemainingMs(running, Math.max(now, running.activatedAt)) : 0;
  if (running && left > 0) {
    const seconds = Math.ceil(left / 1000);
    return <Strip art={boostArt(running.multiplier)} title={`×${running.multiplier} XP is on`} text={`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')} left. Every lesson and quiz pays more until then.`} part={seconds / running.durationSeconds} />;
  }
  const today = dayKeyOf(now);
  const lost = progress.lostStreak;
  if (lost && canRestore(lost, today)) {
    const days = restoreDaysLeft(lost, today);
    const coins = user ? coinsOf(user.profile) : 0;
    return <Strip art="revive" title={`Your ${lost.streak}-day streak can come back`} text={coins >= RESTORE_COST ? `${RESTORE_COST} coins, ${days} ${days === 1 ? 'day' : 'days'} left.` : `${RESTORE_COST - coins} more coins needed, ${days} ${days === 1 ? 'day' : 'days'} left.`} action={{ label: coins >= RESTORE_COST ? 'Revive' : 'See how', onPress: () => openReward({ kind: 'streakLost', id: 'lost:tapped', lost }) }} />;
  }
  const next = waiting[0];
  if (!next) return null;
  const minutes = Math.round((next.durationSeconds ?? 0) / 60);
  return (
    <Strip
      art={boostArt(next.multiplier)}
      title={`A ×${next.multiplier} XP boost is ready`}
      text={error ?? `${minutes} minutes of extra XP. The clock starts when you do${waiting.length > 1 ? `. ${waiting.length - 1} more waiting` : ''}.`}
      action={{ label: 'Use now', onPress: () => { setError(null); void activatePowerup(next.id).catch((caught) => setError(friendlyError(caught, 'Could not start this boost.'))); } }}
    />
  );
}

function Strip({ art, title, text, part, action }: { art: RewardArtName; title: string; text: string; part?: number; action?: { label: string; onPress: () => void } }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Card style={styles.card}>
      <RewardArt name={art} size={52} />
      <View style={styles.words}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
        {part !== undefined ? <ProgressBar value={part} height={6} label="Boost time left" /> : null}
      </View>
      {action ? <Button size="sm" label={action.label} onPress={action.onPress} accessibilityHint={title} /> : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 14 },
    words: { flex: 1, minWidth: 0, gap: 3 },
    title: { fontSize: 15, fontWeight: '700', color: colors.text },
    text: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
  });
}
