import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { BUILT_WITH_NOTES } from '@/data/app-update';
import { useThemedStyles } from '@/hooks/use-theme';

const FIRST = 5;

/** The real update notes (public/whats-new.json), the same ones the "Update ready" popup shows. */
export function UpdateNotes() {
  const styles = useThemedStyles(createStyles);
  const [shown, setShown] = useState(FIRST);
  return (
    <Card style={styles.card}>
      {BUILT_WITH_NOTES.slice(0, shown).map((note, index) => (
        <View key={note.id} style={[styles.note, index > 0 && styles.divider]}>
          <Text style={styles.date}>{new Date(`${note.date}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
          <Text style={styles.title}>{note.title}</Text>
          {note.points.map((point) => (
            <View key={point} style={styles.point}>
              <View style={styles.dot} />
              <Text style={styles.text}>{point}</Text>
            </View>
          ))}
        </View>
      ))}
      {shown < BUILT_WITH_NOTES.length ? (
        <Button label="Show earlier updates" variant="secondary" size="sm" onPress={() => setShown((count) => count + 10)} style={styles.more} />
      ) : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { padding: 18 },
    note: { gap: 5, paddingVertical: 14 },
    divider: { borderTopWidth: 1, borderTopColor: colors.divider },
    date: { fontSize: 12.5, color: colors.textTertiary },
    title: { ...Type.headline, color: colors.text },
    point: { flexDirection: 'row', gap: 10 },
    dot: { width: 5, height: 5, borderRadius: 3, marginTop: 8, backgroundColor: colors.primaryText },
    text: { flex: 1, minWidth: 0, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    more: { alignSelf: 'flex-start', marginTop: 6 },
  });
}
