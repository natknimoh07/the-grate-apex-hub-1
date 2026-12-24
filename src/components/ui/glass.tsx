import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { webData } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import { glassTint } from '@/data/glass-rules';
import { useTheme } from '@/hooks/use-theme';

/**
 * The material of floating layers (tab bar, Back, focus timer): what is behind shows through, blurred,
 * under a tint of the theme's own colour and a fine light edge. Put it first inside a view that has no
 * background of its own; `radius` is that view's corner.
 *
 * The tint is only as clear as the text on it allows (data/glass-rules.ts). Without backdrop-filter, on
 * phones' native builds and with "reduce transparency" it is a solid surface. Small layers only: a large
 * blurred area is slow on cheap phones.
 */
export function GlassLayer({ radius, inks }: { radius: number; inks?: (colors: ThemeColors) => readonly string[] }) {
  const colors = useTheme();
  const tint = useMemo(() => glassTint(colors, inks ? inks(colors) : [colors.text]), [colors, inks]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View {...webData({ glass: '1' })} style={[StyleSheet.absoluteFill, { borderRadius: radius }]} />
      <View {...webData({ glassTint: String(tint.step) })} style={[StyleSheet.absoluteFill, { borderRadius: radius, backgroundColor: tint.color }]} />
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, borderWidth: 1, borderColor: colors.navBorder, boxShadow: `inset 0px 1px 0px ${colors.highlight}` }]} />
    </View>
  );
}

/** Bars that hold words: the quieter text colour must read too. */
export const barInks = (colors: ThemeColors) => [colors.text, colors.textSecondary];
