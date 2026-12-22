import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { SET_COUNTS } from '@/data/practice-modes';
import { loadSeenPools, poolState } from '@/data/question-rotation';
import { findPractice, resumeHref, resumeLabel, useQuizDrafts } from '@/hooks/use-quiz-drafts';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

export type QuestionSet = { id: string; name: string; count: number };

/**
 * A course's question sets behind one button (owner, 2026-12-22: "too many question sets pile up beneath and make
 * scrolling hectic"). Pick how many questions to answer, then a set. The app remembers every question answered, so
 * the next time a set gives only new questions until it has all been answered.
 */
export function QuestionSetsSheet({ visible, onClose, courseId, sets, subtitle }: { visible: boolean; onClose: () => void; courseId: string; sets: readonly QuestionSet[]; subtitle?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const drafts = useQuizDrafts();
  const [count, setCount] = useState('30');
  const [, setLoaded] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let live = true;
    void loadSeenPools().then(() => { if (live) setLoaded((value) => value + 1); });
    return () => { live = false; };
  }, [visible]);

  function open(set: QuestionSet) {
    onClose();
    const saved = findPractice(drafts, courseId, set.id);
    router.push(saved ? resumeHref(saved) : routes.legacyPractice({ course: courseId, set: set.id, setCount: count === '0' ? 'all' : Number(count) }));
  }

  return (
    <Sheet visible={visible} onClose={onClose} title="Question sets" subtitle={subtitle ?? 'Choose how many questions, then a set.'}>
      <View style={styles.body}>
        <Text style={styles.label}>How many questions?</Text>
        <SegmentedControl label="How many questions?" options={[...SET_COUNTS.map((value) => ({ value: String(value), label: String(value) })), { value: '0', label: 'All' }]} value={count} onChange={setCount} />
        <Text style={styles.note}>The app remembers every question you answer, on this device and your account. Come back any time: you only get new questions from a set until you have been through all of it, then a new round starts with the ones you missed first.</Text>
        {sets.map((set) => {
          const saved = findPractice(drafts, courseId, set.id);
          const done = Math.min(poolState(`${courseId}:set:${set.id}`)?.seen.length ?? 0, set.count);
          return (
            <Interactive key={set.id} onPress={() => open(set)} accessibilityRole="button" accessibilityLabel={`${set.name}, ${set.count} questions`} style={({ hovered }) => [styles.row, hovered && styles.rowHover]}>
              <View style={styles.flex}>
                <Text style={styles.name}>{set.name}</Text>
                <Text style={styles.meta}>{saved ? `Resume · ${resumeLabel(saved)}` : done > 0 ? `${done.toLocaleString()} of ${set.count.toLocaleString()} answered` : `${set.count.toLocaleString()} questions`}</Text>
              </View>
              <Icon name="chevronRight" size={16} color={colors.textTertiary} />
            </Interactive>
          );
        })}
      </View>
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    body: { gap: 10 },
    flex: { flex: 1, minWidth: 0 },
    label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4, color: colors.textSecondary, textTransform: 'uppercase' },
    note: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    rowHover: { borderColor: colors.primaryBorder },
    name: { fontSize: 15, fontWeight: '800', color: colors.text },
    meta: { fontSize: 12.5, color: colors.textTertiary, marginTop: 2 },
  });
}
