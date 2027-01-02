import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { DrawingPad } from '@/components/learning/drawing-pad';
import { NoteWords } from '@/components/learning/note-words';
import { pageHeightFor, type Stroke } from '@/data/lesson-pads-rules';
import { type Span, trimRich } from '@/data/note-format';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** A lesson note to read: its words, then its drawing (my own, or a friend's copy). */
export function NoteContent({ text, spans, strokes, lines }: { text: string; spans?: readonly Span[]; strokes: readonly Stroke[]; /** Show only so many lines of the words. */ lines?: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const inks = useMemo(() => [colors.text, colors.primaryText, colors.error, colors.successText], [colors]);
  const words = useMemo(() => trimRich({ text, spans: [...(spans ?? [])] }), [text, spans]);
  const lowest = strokes.reduce((most, s) => s.p.reduce((m, v, i) => (i % 2 ? Math.max(m, v) : m), most), 0);
  return (
    <>
      {words.text ? <NoteWords rich={words} lines={lines} /> : null}
      {strokes.length ? (
        // To look at only: it takes no touches, so the page still scrolls over it.
        <View pointerEvents="none" style={styles.drawing}>
          <DrawingPad strokes={strokes as Stroke[]} onChange={() => undefined} tool={0} inks={inks} height={Math.min(pageHeightFor(strokes), lowest + 60)} paper={colors.surfaceSunken} />
        </View>
      ) : null}
    </>
  );
}

function createStyles() {
  return StyleSheet.create({
    drawing: { borderRadius: 12, overflow: 'hidden', maxWidth: 560, width: '100%' },
  });
}
