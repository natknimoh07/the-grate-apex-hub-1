import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { drawSheet, type SignSheet } from '@/data/sign-practice';
import { useThemedStyles } from '@/hooks/use-theme';

// A sign language practice sheet: one word at a time, signed from memory. The learner says whether
// they had it; the ones they did not come back at the end, until none is left. Nothing is recorded.
export function SignPractice({ sheet, size, onClose }: { sheet: SignSheet; size?: number; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [round, setRound] = useState(() => drawSheet(sheet.items, size));
  const [left, setLeft] = useState(round);
  const [missed, setMissed] = useState<readonly string[]>([]);
  const known = round.length - left.length;

  function restart(items: string[]) {
    setRound(items);
    setLeft(items);
    setMissed([]);
  }

  if (!left.length) {
    return (
      <View style={styles.sheet}>
        <Text style={styles.done}>{missed.length ? `All ${round.length} done. Watch these again:` : `All ${round.length} right first time.`}</Text>
        {missed.length ? <Text style={styles.note}>{missed.join(', ')}</Text> : null}
        <View style={styles.actions}>
          {missed.length ? <Button label="Practise the missed ones" size="sm" onPress={() => restart(drawSheet(missed))} /> : null}
          <Button label="Start again" size="sm" variant="secondary" onPress={() => restart(drawSheet(sheet.items, size))} />
          <Button label="Close" size="sm" variant="ghost" onPress={onClose} />
        </View>
      </View>
    );
  }

  const word = left[0];
  return (
    <View style={styles.sheet}>
      <ProgressBar value={known / round.length} height={5} label="Signs practised" />
      <Text style={styles.note}>{sheet.prompt}, without the video · {left.length} left</Text>
      <Text style={styles.word} accessibilityLiveRegion="polite">{word}</Text>
      <View style={styles.actions}>
        <Button label="I got it right" size="sm" onPress={() => setLeft(left.slice(1))} />
        <Button
          label="Not yet"
          size="sm"
          variant="secondary"
          onPress={() => {
            if (!missed.includes(word)) setMissed([...missed, word]);
            setLeft([...left.slice(1), word]);
          }}
        />
        <Button label="Close" size="sm" variant="ghost" onPress={onClose} />
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    sheet: { gap: 12, padding: 16, borderRadius: Radius.md, backgroundColor: colors.surfaceMuted, maxWidth: 860 },
    note: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    word: { ...Type.title1, color: colors.text, textAlign: 'center', paddingVertical: 18 },
    done: { ...Type.headline, color: colors.text },
    actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  });
}
