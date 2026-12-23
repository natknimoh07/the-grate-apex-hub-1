import { Platform, type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { setFindOpen } from '@/components/quick-find-store';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { ORadius } from '@/constants/originate';
import { DESKTOP_BREAKPOINT, type ThemeColors } from '@/constants/theme';
import { useLayoutWidth } from '@/components/side-panel-store';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Looks like a search box; opens "Find anything" (components/quick-find.tsx). */
export function FindField({ label = 'Find a lesson, tool or setting', style }: { label?: string; style?: StyleProp<ViewStyle> }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const wide = useLayoutWidth() >= DESKTOP_BREAKPOINT;
  const keys = Platform.OS === 'web' && wide;
  return (
    <Interactive onPress={() => setFindOpen(true)} accessibilityRole="button" accessibilityLabel={label} style={({ hovered }) => [styles.field, hovered && styles.hover, style]}>
      <Icon name="search" size={18} color={colors.textTertiary} />
      <Text style={styles.text} numberOfLines={1}>{label}</Text>
      {keys ? <View style={styles.key}><Text style={styles.keyText}>Ctrl K</Text></View> : null}
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    field: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingHorizontal: 14, borderRadius: ORadius.card, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    hover: { borderColor: colors.primaryBorder },
    text: { flex: 1, minWidth: 0, fontSize: 14.5, color: colors.textSecondary },
    key: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 5, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted },
    keyText: { fontSize: 11.5, fontWeight: '600', color: colors.textSecondary },
  });
}
