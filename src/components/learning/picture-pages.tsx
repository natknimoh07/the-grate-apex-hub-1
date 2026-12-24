// "Pictures, one page at a time": each picture of an anatomy lesson on its own page, the picture
// on the right (first on phones, as in Organology) and what to notice beside it. Data: data/picture-pages.ts.
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { IllustrationFigure } from '@/components/learning/illustration';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import type { Lesson } from '@/data/lesson-types';
import { picturePagesFor } from '@/data/picture-pages';
import { useThemedStyles } from '@/hooks/use-theme';

const WIDE = 860;

/** `section`: the section being read, so the pages open at its first picture. */
export function PicturePages({ lesson, section }: { lesson: Lesson; section?: string }) {
  const styles = useThemedStyles(createStyles);
  const { width } = useWindowDimensions();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const pages = picturePagesFor(lesson);
  if (!pages.length) return null;
  const page = pages[Math.min(index, pages.length - 1)];
  const at = Math.min(index, pages.length - 1);
  const wide = width >= WIDE;

  return (
    <View style={styles.entry}>
      <Button
        label={`Pictures, one page at a time (${pages.length})`}
        variant="secondary"
        onPress={() => {
          setIndex(Math.max(0, pages.findIndex((entry) => entry.section === section)));
          setOpen(true);
        }}
      />
      <Sheet
        visible={open}
        onClose={() => setOpen(false)}
        title={`Picture ${at + 1} of ${pages.length}`}
        subtitle={lesson.title}
        width={1040}
        footer={
          <View style={styles.nav}>
            <Button label="Previous" variant="secondary" disabled={at === 0} onPress={() => setIndex(at - 1)} />
            <Button label={at === pages.length - 1 ? 'Done' : 'Next picture'} onPress={() => (at === pages.length - 1 ? setOpen(false) : setIndex(at + 1))} />
          </View>
        }
      >
        <View style={wide ? styles.row : styles.column}>
          <View style={wide ? styles.words : null}>
            <Text style={styles.section} accessibilityRole="header">
              {page.section}
            </Text>
            {page.item.note ? <Text style={styles.note}>{page.item.note}</Text> : null}
          </View>
          <View style={wide ? styles.picture : null}>
            {/* Keyed by picture, so a real dissection photo starts hidden on every page. */}
            <IllustrationFigure key={page.item.src} item={{ ...page.item, note: undefined, label: undefined }} side />
          </View>
        </View>
      </Sheet>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    entry: { alignSelf: 'flex-start', marginVertical: 4 },
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: 24 },
    column: { flexDirection: 'column-reverse', gap: 12 },
    words: { flex: 2, minWidth: 0, gap: 10 },
    picture: { flex: 3, minWidth: 0 },
    section: { ...Type.title2, color: colors.text },
    note: { fontSize: 15, lineHeight: 23, color: colors.text, marginTop: 8 },
    nav: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  });
}
