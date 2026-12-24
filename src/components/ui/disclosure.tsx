import { type ReactNode, useState } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { cssTransition, MOTION } from '@/constants/motion';
import { OControl, ORadius, OSpace } from '@/constants/originate';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** One line that opens to show more: background information that should not push the page's main thing down. */
export function Disclosure({ title, children, style }: { title: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={[styles.box, style]}>
      <Interactive onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={title} style={({ hovered }) => [styles.head, hovered && styles.hover]}>
        <Text style={styles.title}>{title}</Text>
        <View style={[open && styles.turned, webStyle(cssTransition('transform', MOTION.standard))]}>
          <Icon name="chevronDown" size={18} color={colors.textSecondary} />
        </View>
      </Interactive>
      {open ? <Enter style={styles.body}>{children}</Enter> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    box: { borderRadius: ORadius.card, backgroundColor: colors.surfaceMuted, overflow: 'hidden' },
    head: { flexDirection: 'row', alignItems: 'center', gap: OSpace.sm, minHeight: OControl.md, paddingHorizontal: OSpace.lg },
    hover: { backgroundColor: colors.surfaceSunken },
    title: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
    turned: { transform: [{ rotate: '180deg' }] },
    body: { gap: OSpace.xs, paddingHorizontal: OSpace.lg, paddingBottom: OSpace.lg },
  });
}
