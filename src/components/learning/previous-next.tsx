import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type Step = { title: string; onPress: () => void } | undefined;

/** The lesson before and the lesson after, side by side at the foot of a page. */
export function PreviousNext({ previous, next }: { previous: Step; next: Step }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <View style={styles.row}>
      {previous ? (
        <PressableCard onPress={previous.onPress} accessibilityRole="link" accessibilityLabel={`Previous: ${previous.title}`} style={styles.card}>
          <Icon name="chevronLeft" size={18} color={colors.primaryText} />
          <View style={styles.flex}>
            <Text style={styles.label}>Previous</Text>
            <Text style={styles.title} numberOfLines={2}>{previous.title}</Text>
          </View>
        </PressableCard>
      ) : <View style={styles.gap} />}
      {next ? (
        <PressableCard onPress={next.onPress} accessibilityRole="link" accessibilityLabel={`Next: ${next.title}`} style={styles.card}>
          <View style={styles.flex}>
            <Text style={[styles.label, styles.right]}>Next</Text>
            <Text style={[styles.title, styles.right]} numberOfLines={2}>{next.title}</Text>
          </View>
          <Icon name="chevronRight" size={18} color={colors.primaryText} />
        </PressableCard>
      ) : <View style={styles.gap} />}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: 10, marginTop: 24 },
    card: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
    gap: { flex: 1 },
    flex: { flex: 1, minWidth: 0 },
    label: { fontSize: 12.5, color: colors.textSecondary },
    title: { fontSize: 14, lineHeight: 19, fontWeight: '600', color: colors.text },
    right: { textAlign: 'right' },
  });
}
