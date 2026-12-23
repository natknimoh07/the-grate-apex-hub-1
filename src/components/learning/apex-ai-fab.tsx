import { router } from 'expo-router';
import { StyleSheet, useWindowDimensions } from 'react-native';

import { useTabBarClearance } from '@/components/floating-tab-bar';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { elevation, isDesktopWidth, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Apex AI, always in the lower right corner of Study (owner, 2026-12-23). The same place and look as "Ask AI" in a lesson. */
export function ApexAiFab() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const clearance = useTabBarClearance();
  const bottom = isDesktopWidth(useWindowDimensions().width) ? 28 : clearance + 14;
  return (
    <Interactive
      onPress={() => router.push('/learn/chat' as never)}
      accessibilityRole="link"
      accessibilityLabel="Open Apex AI"
      style={({ hovered, pressed }) => [styles.fab, { bottom }, elevation(colors, 3), hovered && styles.hover, pressed && styles.pressed]}
    >
      <Icon name="sparkle" size={18} color={colors.onPrimary} />
      <Text style={styles.text}>Apex AI</Text>
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    fab: { position: 'absolute', right: 20, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 18, borderRadius: 999, backgroundColor: colors.primary, zIndex: 20 },
    hover: { opacity: 0.92 },
    pressed: { transform: [{ scale: 0.97 }] },
    text: { fontSize: 15, fontWeight: '800', color: colors.onPrimary },
  });
}
