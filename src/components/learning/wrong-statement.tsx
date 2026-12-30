// The wrong half of a common confusion, lightly struck through so that nobody learns it by mistake (owner,
// 2026-12-30). The right statement under it is never struck.
import { StyleSheet, type TextStyle } from 'react-native';

import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-theme';

/** The light line through a wrong statement, for text drawn elsewhere (the study aids). */
export const useWrongLine = () => useThemedStyles(createStyles).struck;

export function WrongStatement({ text, style }: { text: string; style?: TextStyle }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Text style={style} accessibilityLabel={`Wrong: ${text}`}>
      ✗ <Text style={styles.struck}>{text}</Text>
    </Text>
  );
}

/** A study-aid line written "<b>Wrong idea</b> — what is right" (data/hb2-study.ts), in its two halves. */
export function splitAidLine(line: string): [string, string] | null {
  const split = /^<b>([\s\S]+?)<\/b>\s*[—–:-]\s*([\s\S]+)$/.exec(line);
  return split ? [split[1], split[2]] : null;
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    struck: { textDecorationLine: 'line-through', textDecorationColor: colors.textTertiary, ...webStyle({ textDecorationThickness: '1px' }) } as TextStyle,
  });
