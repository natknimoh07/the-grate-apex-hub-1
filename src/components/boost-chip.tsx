// The boost that is running, at the top of lessons and quizzes (owner, 2026-12-30: learners "do not
// usually see it being active"): its drip bag, how much it pays and the time left. Nothing when none runs.
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { boostArt, RewardArt } from '@/components/reward-art';
import { Text } from '@/components/ui/text';
import { FLOATING_CONTROL, type ThemeColors } from '@/constants/theme';
import { clock } from '@/data/focus';
import { type ActiveBoost, boostRemainingMs, useActiveBoost } from '@/data/learning/powerups';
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

export function BoostChip() {
  const styles = useThemedStyles(createStyles);
  const boost = useActiveBoost();
  const left = useBoostLeft(boost);
  if (!boost || left <= 0) return null;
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

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chip: { height: FLOATING_CONTROL, borderRadius: FLOATING_CONTROL / 2, flexDirection: 'row', alignItems: 'center', gap: 5, paddingLeft: 7, paddingRight: 13, backgroundColor: colors.accentSubtle, borderWidth: 1, borderColor: colors.accent },
    name: { fontSize: 13, lineHeight: 16, fontWeight: '800', color: colors.accentText },
    time: { fontSize: 12, lineHeight: 14, fontWeight: '600', color: colors.textSecondary, fontVariant: ['tabular-nums'] },
  });
}
