// "Built from: CIRCULATION 1 (slides 41–58)" — the lecture slides a lesson was built from,
// shown on lesson cards and lesson openings before the learner starts (owner, 2026-11-14).
// The text comes from data/lesson-lecture.ts (HB2 lessons) or an HB1 lesson's `source`.
// A lesson built on past questions says so on a second line (owner, 2026-12-22; data/past-built.ts).
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { isPastBuiltLesson, PAST_BUILT_LABEL } from '@/data/past-built';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export function LectureSource({ text, lessonId, lines, style }: { text?: string | null; lessonId?: string | null; lines?: number; style?: StyleProp<ViewStyle> }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const past = isPastBuiltLesson(lessonId, text);
  if (!text && !past) return null;
  return (
    <View style={[styles.column, style]}>
      {past ? (
        <View style={styles.row} accessible accessibilityLabel={`${PAST_BUILT_LABEL}: this lesson teaches what past exam questions asked`}>
          <Icon name="challenge" size={13} color={colors.primary} style={styles.icon} />
          <Text style={[styles.text, styles.past]} numberOfLines={lines}>{PAST_BUILT_LABEL}</Text>
        </View>
      ) : null}
      {text ? (
        <View style={styles.row} accessible accessibilityLabel={`Built from the lecture: ${text}`}>
          <Icon name="book" size={13} color={colors.textTertiary} style={styles.icon} />
          <Text style={styles.text} numberOfLines={lines}>
            <Text style={styles.label}>{past ? 'Sources: ' : 'Built from: '}</Text>
            {text}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    column: { gap: 4 },
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
    icon: { marginTop: 2.5 },
    text: { flex: 1, minWidth: 0, fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
    label: { fontWeight: '600', color: colors.textSecondary },
    past: { fontWeight: '600', color: colors.primary },
  });
}
