import { useEffect, useState } from 'react';
import { type LayoutChangeEvent, type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import { Text } from '@/components/ui/text';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { Interactive } from '@/components/ui/interactive';
import { webStyle } from '@/components/ui/web';
import { cssTransition, SPRING } from '@/constants/motion';
import { ORadius } from '@/constants/originate';
import { elevation, type ThemeColors } from '@/constants/theme';
import { segmentWidths } from '@/data/segment-widths';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// Equal-width segments with a thumb that springs to the selection. Where a
// label would be cut off, longer labels get more room, then a second line.
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  style,
  label,
}: {
  options: readonly { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
  label?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduceMotion = useReducedMotion();
  // Originate: a sunken track with a raised thumb, so the chosen part is the brightest in every theme.
  const originate = useExperience() === 'originate';
  const [width, setWidth] = useState(0);
  const index = Math.max(0, options.findIndex((option) => option.value === value));
  // The track has 3 px of padding and a 1 px border on each side.
  const { widths, wrap } = segmentWidths(options.map((option) => (option.count ? `${option.label} ${option.count}` : option.label)), width > 0 ? width - 8 : 0);
  const segment = widths[index] ?? 0;
  const left = widths.slice(0, index).reduce((sum, part) => sum + part, 0);
  const x = useSharedValue(0);

  useEffect(() => {
    x.value = reduceMotion ? left : withSpring(left, SPRING.snappy);
  }, [left, x, reduceMotion]);

  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  return (
    <View
      style={[styles.track, originate && styles.trackOriginate, style]}
      onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
      accessibilityRole="tablist"
      accessibilityLabel={label}
    >
      {segment > 0 ? <Animated.View style={[styles.thumb, elevation(colors, 1), originate && styles.thumbOriginate, { width: segment }, thumb]} /> : null}
      {options.map((option, i) => {
        const selected = option.value === value;
        return (
          <Interactive
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={option.count ? `${option.label}, ${option.count}` : option.label}
            style={[styles.segment, originate && styles.segmentOriginate, width > 0 && { flexGrow: 0, flexShrink: 0, flexBasis: widths[i] }]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={wrap ? 2 : 1}>
              {option.label}
              {option.count ? <Text style={styles.count}> {option.count}</Text> : null}
            </Text>
          </Interactive>
        );
      })}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    track: {
      flexDirection: 'row',
      padding: 3,
      borderRadius: 12,
      backgroundColor: colors.surfaceSunken,
      borderWidth: 1,
      borderColor: colors.hairline,
    },
    thumb: {
      position: 'absolute',
      left: 3,
      top: 3,
      bottom: 3,
      borderRadius: 9,
      backgroundColor: colors.surfaceElevated,
    },
    trackOriginate: { borderRadius: ORadius.control + 3, borderColor: colors.border, backgroundColor: colors.surfaceSunken },
    thumbOriginate: { borderRadius: ORadius.control, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.borderStrong },
    segmentOriginate: { minHeight: 38 },
    segment: { flex: 1, minHeight: 34, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
    label: { textAlign: 'center', fontSize: 13, fontWeight: '700', color: colors.textSecondary, ...webStyle(cssTransition('color')) },
    labelSelected: { color: colors.text },
    count: { color: colors.accentText, fontWeight: '800' },
  });
}
