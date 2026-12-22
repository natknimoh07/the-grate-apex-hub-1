import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { MOTION, SPRING } from '@/constants/motion';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import type { Cheer } from '@/data/learning/cheers';
import { useThemedStyles, useTheme } from '@/hooks/use-theme';

const SHOW_MS = 3200;

/**
 * A short line of appreciation that slides in when a run of right answers reaches a milestone (3, 5, 10 …)
 * and fades by itself. Inline, never a pop-up: it does not block the next question. `cheer` is a new
 * object each time one is earned (owner, 2026-12-22: "keep it like Duolingo, do not overdo it").
 */
export function CheerBanner({ cheer }: { cheer: Cheer | null }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState<Cheer | null>(null);
  const opacity = useSharedValue(0);
  const lift = useSharedValue(reduceMotion ? 0 : 8);

  useEffect(() => {
    if (!cheer) return;
    setShown(cheer);
    const hide = (finished?: boolean) => {
      'worklet';
      if (finished) runOnJS(setShown)(null);
    };
    opacity.value = withSequence(withTiming(1, { duration: MOTION.standard }), withDelay(SHOW_MS, withTiming(0, { duration: MOTION.significant }, hide)));
    lift.value = reduceMotion ? 0 : 8;
    if (!reduceMotion) lift.value = withSpring(0, SPRING.pop);
    // A new cheer restarts it; the other values never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cheer]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ translateY: lift.value }] }));
  if (!shown) return null;
  return (
    <Animated.View style={[styles.banner, style]} accessibilityLiveRegion="polite" accessibilityLabel={`${shown.title}. ${shown.text}`} pointerEvents="none">
      <View style={styles.badge}><Icon name="sparkle" size={18} color={colors.onPrimary} /></View>
      <View style={styles.words}>
        <Text style={styles.title}>{shown.title}</Text>
        <Text style={styles.text}>{shown.text}</Text>
      </View>
    </Animated.View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    banner: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: Radius.md, borderWidth: 1, borderColor: colors.successBorder, backgroundColor: colors.successSubtle },
    badge: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.success },
    words: { flex: 1, minWidth: 0, gap: 1 },
    title: { ...Type.headline, color: colors.successText },
    text: { fontSize: 13.5, lineHeight: 19, color: colors.text },
  });
}
