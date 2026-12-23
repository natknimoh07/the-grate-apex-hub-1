import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { BETTER_ON_COMPUTER, closeComputerTip, COMPUTER_WIDTH, type ComputerTipId, useComputerTipOpen } from '@/data/better-on-computer';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { LIVE_SITE_LABEL } from '@/lib/live-site';

/** On phones: "this is easier on a computer", in the page, until the learner closes it. */
export function ComputerTip({ id }: { id: ComputerTipId }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width } = useWindowDimensions();
  const open = useComputerTipOpen(id);
  if (!open || width >= COMPUTER_WIDTH) return null;
  return (
    <View style={styles.tip}>
      <Icon name="info" size={18} color={colors.primaryText} style={styles.icon} />
      <View style={styles.flex}>
        <Text style={styles.title}>Works here, easier on a computer</Text>
        <Text style={styles.text}>{BETTER_ON_COMPUTER[id].body}</Text>
        <Text style={styles.text}>{`Open ${LIVE_SITE_LABEL} and sign in with the same account.`}</Text>
        <Interactive onPress={() => closeComputerTip(id)} accessibilityRole="button" style={styles.close}>
          <Text style={styles.closeText}>Got it</Text>
        </Interactive>
      </View>
    </View>
  );
}

/** The whole list, for the app guide. */
export function BetterOnComputerCard() {
  const styles = useThemedStyles(createStyles);
  return (
    <Card style={styles.card}>
      <Text style={styles.text}>{`Everything works on your phone. These are easier on a laptop or desktop: open ${LIVE_SITE_LABEL} in its browser and sign in with the same account, and your progress is there too.`}</Text>
      {Object.values(BETTER_ON_COMPUTER).map((item) => (
        <View key={item.title}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.text}>{item.body}</Text>
        </View>
      ))}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    tip: { flexDirection: 'row', gap: 10, padding: 12, marginBottom: 12, borderRadius: 12, backgroundColor: colors.primarySubtle },
    icon: { marginTop: 2 },
    flex: { flex: 1, minWidth: 0, gap: 2 },
    title: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: colors.text },
    text: { ...Type.body, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    close: { alignSelf: 'flex-start', paddingVertical: 8, paddingRight: 16 },
    closeText: { fontSize: 14, fontWeight: '700', color: colors.primaryText },
    card: { gap: 12 },
  });
}
