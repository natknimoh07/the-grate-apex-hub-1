import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { LogoMark } from '@/components/logo-mark';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { dismissMenuCard, useMenuCardSeen } from '@/data/navigation-settings';
import { useAuth } from '@/hooks/use-auth';
import { useThemedStyles } from '@/hooks/use-theme';

// Shown once beside the side menu: the logo keeps it open or slims it (owner, 2026-12-30).
// "Got it", or tapping the logo, closes it for good on this device.
export function MenuLogoCard() {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const seen = useMenuCardSeen();
  if (!user || seen) return null;
  return (
    <View style={styles.card} accessibilityRole="alert">
      <View style={styles.head}>
        <LogoMark height={26} />
        <Text style={styles.title}>Tap the logo</Text>
      </View>
      <Text style={styles.text}>
        Tap the GrAte Apex logo at the top of the menu to keep the menu open. Tap it again to make it slim; it then opens while your pointer is on it.
      </Text>
      <View style={styles.actions}>
        <Button label="Got it" size="sm" onPress={() => void dismissMenuCard()} />
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { position: 'absolute', top: 16, left: 12, width: 300, zIndex: 64, gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, boxShadow: `0px 12px 32px ${colors.shadowStrong}` },
    head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    title: { ...Type.headline, color: colors.text },
    text: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    actions: { flexDirection: 'row', justifyContent: 'flex-end' },
  });
}
