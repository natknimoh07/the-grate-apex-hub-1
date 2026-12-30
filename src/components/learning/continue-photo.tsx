// The photo behind Study's "Continue where you left off" tile (owner, 2026-12-30: an open book and notebook).
// The file is an SVG holding the photo; it fills whatever size the tile already has, cutting off the edges,
// and never changes that size. A dark layer keeps the words readable in every theme.
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { ThemeColors } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-theme';
import { SITE_BASE } from '@/lib/live-site';

export function ContinuePhoto() {
  const styles = useThemedStyles(createStyles);
  return (
    <View pointerEvents="none" style={styles.fill} aria-hidden>
      <Image source={{ uri: `${SITE_BASE}/images/study/continue-reading.svg` }} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="center" />
      <View style={styles.shade} />
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    fill: { ...StyleSheet.absoluteFill, overflow: 'hidden', borderRadius: 'inherit' as never, backgroundColor: colors.apexBackground },
    shade: { ...StyleSheet.absoluteFill, backgroundColor: colors.apexBackground, opacity: 0.66 },
  });
