// The boost at the top of everything that gives XP (owner, 2026-12-30: learners "do not usually see it
// being active", and could only start one on Study). Running: its drip bag, how much it pays and the
// time left. Waiting: a button that starts it here. Only a single-use one left: what it will do.
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { boostArt, RewardArt } from '@/components/reward-art';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { FLOATING_CONTROL, type ThemeColors } from '@/constants/theme';
import { clock } from '@/data/focus';
import { activatePowerup, type ActiveBoost, boostRemainingMs, useActiveBoost, usePowerups } from '@/data/learning/powerups';
import { useThemedStyles } from '@/hooks/use-theme';

/** Milliseconds left on the running boost, read again every second. */
export function useBoostLeft(boost: ActiveBoost | null): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!boost) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [boost]);
  return boost ? boostRemainingMs(boost, Math.max(now, boost.activatedAt)) : 0;
}

/** `single`: this activity uses up a single-use boost when it is finished, so say that one is ready. */
export function BoostChip({ single = false }: { single?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const boost = useActiveBoost();
  const left = useBoostLeft(boost);
  const inventory = usePowerups();
  if (boost && left > 0) {
    return (
      <View style={styles.chip} accessible accessibilityLabel={`×${boost.multiplier} XP boost running, ${Math.max(1, Math.round(left / 60_000))} minutes left`}>
        <RewardArt name={boostArt(boost.multiplier)} size={30} />
        <View>
          <Text style={styles.name}>×{boost.multiplier} XP</Text>
          <Text style={styles.time}>{clock(left / 1000)}</Text>
        </View>
      </View>
    );
  }
  const waiting = inventory.find((item) => item.kind === 'timed');
  if (waiting) {
    const minutes = Math.round((waiting.durationSeconds ?? 0) / 60);
    return (
      <Interactive
        // Two boosts can't run at once: a second tap finds this one started already.
        onPress={() => void activatePowerup(waiting.id).catch(() => undefined)}
        accessibilityRole="button"
        accessibilityLabel={`Use your ×${waiting.multiplier} XP boost now, ${minutes} minutes`}
        style={({ hovered }) => [styles.chip, styles.waiting, hovered && styles.hover]}
      >
        <RewardArt name={boostArt(waiting.multiplier)} size={30} />
        <View>
          <Text style={styles.name}>Use ×{waiting.multiplier}</Text>
          <Text style={styles.time}>{minutes} min</Text>
        </View>
      </Interactive>
    );
  }
  const next = single ? inventory.find((item) => item.kind !== 'timed') : undefined;
  if (!next) return null;
  return (
    <View style={styles.chip} accessible accessibilityLabel={`Your ×${next.multiplier} XP boost is used on this one`}>
      <RewardArt name={boostArt(next.multiplier)} size={30} />
      <View>
        <Text style={styles.name}>×{next.multiplier} XP</Text>
        <Text style={styles.time}>on this one</Text>
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chip: { height: FLOATING_CONTROL, borderRadius: FLOATING_CONTROL / 2, flexDirection: 'row', alignItems: 'center', gap: 5, paddingLeft: 7, paddingRight: 13, backgroundColor: colors.accentSubtle, borderWidth: 1, borderColor: colors.accent },
    // A button, not a clock: dashed until it is started.
    waiting: { borderStyle: 'dashed', borderWidth: 1.5 },
    hover: { backgroundColor: colors.surfaceMuted },
    name: { fontSize: 13, lineHeight: 16, fontWeight: '800', color: colors.accentText },
    time: { fontSize: 12, lineHeight: 14, fontWeight: '600', color: colors.textSecondary, fontVariant: ['tabular-nums'] },
  });
}
