import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Pill } from '@/components/ui/pill';
import { PressableCard } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { useAppGlow } from '@/hooks/use-app-glow';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type Props = {
  title: string;
  description: string;
  actionLabel: string;
  highlighted?: boolean;
};

/** A theme-aware entry point for Apex High Yield, shared by Study and Feed. */
export function ApexHighYieldBeacon({ title, description, actionLabel, highlighted = true }: Props) {
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);
  const { glowing, seenRef } = useAppGlow('high-yield-beacon', highlighted);

  return (
    <PressableCard
      accessibilityLabel={`Apex High Yield. ${title}. ${actionLabel}.`}
      accessibilityHint="Opens past and predicted papers for your courses."
      onPress={() => router.push('/learn/past-questions' as never)}
      tone={highlighted ? 'primary' : 'outline'}
      style={[
        styles.card,
        highlighted && { borderColor: colors.primary },
        // The halo is for the first minute after it is seen.
        highlighted && glowing && {
          boxShadow: `0px 0px 0px 2px ${colors.primarySubtle}, 0px 0px 24px 3px ${colors.primaryBorder}, 0px 8px 24px ${colors.shadowStrong}`,
        },
      ]}
    >
      <View ref={seenRef} style={styles.topRow}>
        <View style={styles.icon}><Icon name="book" size={20} color={colors.primaryText} /></View>
        <View style={styles.copy}>
          <View style={styles.kickerRow}>
            <Text style={styles.kicker}>APEX HIGH YIELD</Text>
            {highlighted ? <Pill label="MID-SEM PREP" tone="gold" /> : null}
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <View style={styles.sparkle}><Icon name="sparkle" size={16} color={colors.accentText} /></View>
      </View>
      <View style={styles.actionRow}>
        <Text style={styles.action}>{actionLabel}</Text>
        <View style={styles.arrow}><Icon name="arrowRight" size={16} color={colors.onPrimary} /></View>
      </View>
    </PressableCard>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 14, borderWidth: 1.5, borderColor: colors.border },
    topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    icon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
    copy: { flex: 1, minWidth: 0, gap: 5 },
    kickerRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7 },
    kicker: { ...Type.overline, color: colors.primaryText },
    title: { ...Type.title3, color: colors.text },
    description: { ...Type.body, color: colors.textSecondary },
    sparkle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentSubtle },
    actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 11, borderTopWidth: 1, borderTopColor: colors.primaryBorder },
    action: { ...Type.headline, fontSize: 14, color: colors.primaryText },
    arrow: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  });
}
