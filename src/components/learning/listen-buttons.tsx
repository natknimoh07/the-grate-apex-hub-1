import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { canReadAloud, type Pace, readAloud, stopReading, useReading } from '@/lib/read-aloud';

/** "Listen" and "Slowly" for the words that are selected; the one being read says Stop. */
export function ListenButtons({ text }: { text: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reading = useReading();
  // The voice stops with the buttons: nothing is left on the screen to stop it with.
  useEffect(() => stopReading, []);
  if (!canReadAloud()) return null;
  const button = (pace: Pace, label: string, name: string) => {
    const on = reading === pace;
    const main = pace === 'normal';
    return (
      <Interactive onPress={() => (on ? stopReading() : readAloud(text, pace))} accessibilityLabel={on ? 'Stop reading' : name} style={({ hovered }) => [styles.button, main && styles.main, hovered && styles.hover]}>
        <Icon name={on ? 'pause' : 'volume'} size={15} color={main ? colors.onPrimary : colors.text} />
        <Text style={[styles.label, main && styles.mainLabel]}>{on ? 'Stop' : label}</Text>
      </Interactive>
    );
  };
  return (
    <View style={styles.row}>
      {button('normal', 'Listen', 'Listen to the selected words')}
      {button('slow', 'Slowly', 'Listen slowly')}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: 6 },
    button: { flex: 1, minHeight: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 12, borderRadius: 10, backgroundColor: colors.surfaceMuted },
    main: { backgroundColor: colors.primary },
    hover: { opacity: 0.88 },
    label: { fontSize: 13.5, fontWeight: '700', color: colors.text },
    mainLabel: { color: colors.onPrimary },
  });
