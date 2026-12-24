import { useEffect, useState } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { isWeb, webStyle } from '@/components/ui/web';
import { CSS_EASE, cssTransition } from '@/constants/motion';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

const FILL_MS = 600;

// The fill slides in from the left. On the web the browser moves it (a CSS transition of transform), so a
// page with thirty bars does not run thirty JavaScript animations; phones' native builds use Reanimated.
function WebFill({ value, color, radius }: { value: number; color: string; radius: number }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? value : 0);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(value));
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <View
      style={[
        { width: '100%', height: '100%', borderRadius: radius, backgroundColor: color, transform: [{ translateX: `${(shown - 1) * 100}%` }] },
        webStyle(cssTransition('transform, background-color', reduceMotion ? 0 : FILL_MS, CSS_EASE.standard)),
      ]}
    />
  );
}

function NativeFill({ value, color, radius }: { value: number; color: string; radius: number }) {
  const reduceMotion = useReducedMotion();
  const width = useSharedValue(reduceMotion ? value : 0);
  useEffect(() => {
    width.value = reduceMotion ? value : withTiming(value, { duration: FILL_MS });
  }, [value, reduceMotion, width]);
  const fill = useAnimatedStyle(() => ({ width: `${width.value * 100}%` }));
  return <Animated.View style={[{ height: '100%', borderRadius: radius, backgroundColor: color }, fill]} />;
}

const Fill = isWeb ? WebFill : NativeFill;

// A progress bar whose fill animates to its value (instantly when the
// learner prefers reduced motion).
export function ProgressBar({
  value,
  color,
  height = 8,
  style,
  label,
}: {
  value: number; // 0–1
  color?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
  label?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const clamped = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

  return (
    <View
      style={[styles.track, { height, borderRadius: height / 2 }, style]}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
    >
      <Fill value={clamped} color={color ?? colors.primary} radius={height / 2} />
    </View>
  );
}

// Several values stacked in one bar (e.g. memory states).
export function StackedBar({
  segments,
  height = 10,
  style,
  label,
}: {
  segments: { value: number; color: string }[];
  height?: number;
  style?: StyleProp<ViewStyle>;
  label?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const total = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
  return (
    <View
      style={[styles.track, styles.stacked, { height, borderRadius: height / 2 }, style]}
      accessibilityLabel={label}
    >
      {total > 0 &&
        segments
          .filter((segment) => segment.value > 0)
          .map(({ value, color }, index) => (
            <View key={index} style={{ flex: value, backgroundColor: color }} />
          ))}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    track: {
      width: '100%',
      backgroundColor: colors.track,
      overflow: 'hidden',
    },
    stacked: {
      flexDirection: 'row',
    },
  });
}
