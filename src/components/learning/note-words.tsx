import { StyleSheet } from 'react-native';

import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { pieces, type Rich } from '@/data/note-format';
import { useThemedStyles } from '@/hooks/use-theme';

/** A note's words to read. The web app (note-words.web.tsx) shows everything; here bold, italic and underline. */
export function NoteWords({ rich, lines }: { rich: Rich; lines?: number }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Text style={styles.text} selectable numberOfLines={lines}>
      {pieces(rich).map(({ start, text, marks }) => (
        <Text key={start} style={[marks.b && styles.bold, marks.i && styles.italic, marks.u && styles.underline]}>{text}</Text>
      ))}
    </Text>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    text: { fontSize: 15, lineHeight: 23, color: colors.text },
    bold: { fontWeight: '700' },
    italic: { fontStyle: 'italic' },
    underline: { textDecorationLine: 'underline' },
  });
