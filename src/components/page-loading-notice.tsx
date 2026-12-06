import { useSyncExternalStore } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { elevation, Radius, Type, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { pageLoadState, reloadPage, subscribePageLoads } from '@/lib/page-loads';

// "Opening…" while a page the learner tapped is still downloading, and "Try again" if it takes very
// long (lib/page-loads.ts). Before, a slow download left a blank page and the tap looked dead
// (owner, 2026-12-06). Shown at the top, never blocks the page.
export function PageLoadingNotice() {
  const loadState = useSyncExternalStore(subscribePageLoads, pageLoadState, () => 'idle' as const);
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  if (Platform.OS !== 'web' || loadState === 'idle') return null;
  const slow = loadState === 'slow';
  return (
    <View pointerEvents="box-none" style={styles.layer}>
      <View style={styles.pill} accessibilityRole="alert" accessibilityLiveRegion="polite">
        <ActivityIndicator size="small" color={colors.primary} />
        <Text style={styles.text}>{slow ? 'Still opening… your connection may be slow.' : 'Opening…'}</Text>
        {slow ? (
          <Pressable onPress={reloadPage} accessibilityRole="button" style={styles.retry} hitSlop={8}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    layer: {
      position: 'absolute',
      top: 12,
      left: 12,
      right: 12,
      alignItems: 'center',
      zIndex: 1000,
    },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      maxWidth: 520,
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: Radius.lg,
      backgroundColor: colors.surfaceElevated,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      ...elevation(colors, 2),
    },
    text: { ...Type.callout, color: colors.text, flexShrink: 1 },
    retry: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: Radius.md, backgroundColor: colors.primary },
    retryText: { ...Type.callout, fontWeight: '600', color: colors.onPrimary },
  });
