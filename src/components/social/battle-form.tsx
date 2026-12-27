import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { type ThemeColors } from '@/constants/theme';
import { BATTLE_RULES } from '@/data/battle-race-rules';
import type { RaceResult } from '@/data/battle-rooms';
import { useThemedStyles } from '@/hooks/use-theme';

// A player's last 5 battles as five boxes (owner, 2026-12-27): green W for a win, red L for a
// loss, grey D for a draw. Oldest on the left, newest on the right. Boxes not filled yet stay empty.
const LETTER = { win: 'W', loss: 'L', draw: 'D' } as const;
const SPOKEN = { win: 'won', loss: 'lost', draw: 'drew' } as const;

/** `last` is newest first, as the server keeps it. `onDark`: on an arena page. */
export function LastFive({ last, size = 21, onDark = false }: { last: readonly RaceResult[]; size?: number; onDark?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const shown = [...last].slice(0, 5).reverse();
  return (
    <View
      style={[styles.row, size < 18 && styles.rowSmall]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={shown.length ? `Last ${shown.length} battles, oldest first: ${shown.map((result) => SPOKEN[result]).join(', ')}` : 'No battles yet'}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <View key={i} style={[styles.box, { width: size, height: size }, shown[i] ? styles[shown[i]] : onDark ? styles.emptyDark : styles.empty]}>
          {shown[i] ? <Text style={[styles.letter, { fontSize: size * 0.56, lineHeight: size * 0.8 }]}>{LETTER[shown[i]]}</Text> : null}
        </View>
      ))}
    </View>
  );
}

/** " 🔥4" beside a name from 3 wins in a row. */
export const flame = (streak: number | undefined) => (streak && streak >= BATTLE_RULES.flameFrom ? ` 🔥${streak}` : '');

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: 4 },
    rowSmall: { gap: 3 },
    box: { borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
    letter: { fontWeight: '900', color: '#FFFFFF' },
    // Fixed colours: white letters stay readable on them in every theme.
    win: { backgroundColor: '#15803D' },
    loss: { backgroundColor: '#C81E1E' },
    draw: { backgroundColor: '#64748B' },
    empty: { borderWidth: 1.5, borderColor: colors.border },
    emptyDark: { borderWidth: 1.5, borderColor: colors.apexMuted + '55' },
  });
}
