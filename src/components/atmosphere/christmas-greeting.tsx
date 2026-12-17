import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Compact seasonal note used on Feed and Study. */
export function ChristmasGreeting() {
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.card}>
      <View style={styles.mark}><Icon name="sparkle" size={17} color={colors.successText} /></View>
      <View style={styles.copy}>
        <Text style={styles.kicker}>APEX WINTER</Text>
        <Text style={styles.message}>Season’s greetings. Keep reaching your Apex.</Text>
      </View>
      <Icon name="star" size={17} color={colors.accentText} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
      minHeight: 58,
      paddingHorizontal: 13,
      paddingVertical: 9,
      marginBottom: 16,
      borderWidth: 1,
      borderLeftWidth: 3,
      borderColor: colors.successBorder,
      borderLeftColor: colors.successText,
      borderRadius: Radius.md,
      backgroundColor: colors.surfaceElevated,
    },
    mark: { width: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.successSubtle },
    copy: { flex: 1, minWidth: 0, gap: 2 },
    kicker: { ...Type.overline, color: colors.successText, fontSize: 10, lineHeight: 13 },
    message: { ...Type.callout, color: colors.textSecondary },
  });
}
