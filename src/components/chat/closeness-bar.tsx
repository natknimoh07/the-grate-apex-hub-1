import { StyleSheet, View } from 'react-native';

import { BestieBadge } from '@/components/social/bestie-badge';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { type ThemeColors } from '@/constants/theme';
import { BESTIE_LEVELS, type Closeness } from '@/data/besties-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Under a friend's name: how close you are and how far to the next badge. Tap for how it works. */
export function ClosenessBar({ closeness, onPress }: { closeness: Closeness; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { level, next, points } = closeness;
  const floor = level?.at ?? 0;
  const share = next ? (points - floor) / (next.at - floor) : 1;
  const words = next ? `${next.at - points} to ${next.name}` : 'Top level';
  return (
    <Interactive onPress={onPress} accessibilityRole="button" accessibilityLabel={`${level?.name ?? 'Not yet study buddies'}, ${points} points, ${words}. How besties work`} style={styles.bar}>
      <BestieBadge level={level?.id ?? BESTIE_LEVELS[0].id} size={20} faded={!level} />
      <Text style={styles.words} numberOfLines={1}>{level ? `${level.name} · ${words}` : words}</Text>
      <View style={styles.track}><View style={[styles.fill, { width: `${Math.round(Math.min(1, Math.max(0.03, share)) * 100)}%` }]} /></View>
      <Icon name="chevronRight" size={16} color={colors.textTertiary} />
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    bar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 12, marginBottom: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
    words: { flexShrink: 1, fontSize: 12.5, fontWeight: '600', color: colors.text },
    track: { flex: 1, minWidth: 40, height: 5, borderRadius: 3, backgroundColor: colors.track, overflow: 'hidden' },
    fill: { height: 5, borderRadius: 3, backgroundColor: colors.accent },
  });
}
