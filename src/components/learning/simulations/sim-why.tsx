import { type ReactNode, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { stableShuffle } from '@/data/questions';
import type { Reason } from '@/data/simulations/reasons';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { useBringIntoView } from './use-bring-into-view';

// "Why?" — the learner picks the mechanism. `picked` holds every option tried (indexes
// into the reason; 0 is the right one). With `retry` a wrong pick is ruled out and the
// learner tries again (challenges); without it the first pick settles it (predictions).
export function WhyQuestion({ title, reason, seed, picked, onPick, retry }: { title: string; reason: Reason; seed: string; picked: number[]; onPick: (index: number) => void; retry?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const ref = useBringIntoView(useReducedMotion());
  const order = useMemo(() => stableShuffle(reason.length, `why:${seed}`), [reason, seed]);
  const settled = picked.includes(0) || (!retry && picked.length > 0);
  return (
    <View ref={ref} style={styles.wrap} accessibilityRole="radiogroup" accessibilityLabel={title}>
      <Text style={styles.title}>{title}</Text>
      {order.map((index) => {
        const tried = picked.includes(index);
        const right = settled && index === 0;
        const wrong = tried && index !== 0;
        return (
          <Interactive
            key={index}
            onPress={() => onPick(index)}
            disabled={settled || tried}
            dimDisabled={false}
            accessibilityRole="radio"
            accessibilityState={{ checked: tried, disabled: settled || tried }}
            style={[styles.option, right && styles.right, wrong && styles.wrong]}
          >
            <View style={styles.row}>
              <Text style={[styles.text, (right || wrong) && styles.strong]}>{reason[index]}</Text>
              {right ? <Icon name="check" size={17} color={colors.success} strokeWidth={2.6} /> : wrong ? <Icon name="close" size={15} color={colors.warningStrong} strokeWidth={2.4} /> : null}
            </View>
          </Interactive>
        );
      })}
      {picked.length && !settled ? <Text style={styles.note}>Not that one. Look at the picture and the numbers, then try again.</Text> : null}
    </View>
  );
}

/** A block that scrolls itself into view when it appears. */
export function Appear({ children }: { children: ReactNode }) {
  const ref = useBringIntoView(useReducedMotion());
  return (
    <View ref={ref} style={{ gap: 10 }}>
      {children}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 8 },
    title: { fontSize: 16, lineHeight: 23, fontWeight: '800', color: colors.text },
    option: { borderRadius: 12, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 11, paddingHorizontal: 13 },
    right: { borderColor: colors.success, backgroundColor: colors.successSubtle },
    wrong: { borderColor: colors.warningBorder, backgroundColor: colors.warningSubtle },
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    text: { flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21, fontWeight: '600', color: colors.text },
    strong: { fontWeight: '800' },
    note: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
  });
}
