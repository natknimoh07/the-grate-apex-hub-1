// What an Embryology drill shows once it is answered (2026-12-24): for "Which day or week?" a strip of the
// whole pregnancy with the right time (and the learner's, if wrong) marked on it, and for any drill the
// lesson's own picture of that step. Loaded only when a drill is answered (question-card.tsx).
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { IllustrationFigure } from '@/components/learning/illustration';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { drillsFor } from '@/data/anatomy-drills';
import { daysOf, placeOf, STRETCHES, stretchOf } from '@/data/anatomy-drills/timeline';
import { findLesson } from '@/data/curriculum';
import { illustrationsFor, type Illustration } from '@/data/illustrations';
import type { Answer, Question } from '@/data/questions';
import { useThemedStyles } from '@/hooks/use-theme';

export default function DrillAfter({ question, value }: { question: Question; value: Answer | undefined }) {
  const styles = useThemedStyles(createStyles);
  const [, topicId, kind, id] = question.id.split(':');
  return (
    <View style={styles.wrap}>
      {kind === 'when' && question.type === 'choice' ? <Timeline right={question.options[question.answer]} picked={typeof value === 'number' && value !== question.answer ? question.options[value] : undefined} /> : null}
      <DrillPhoto topicId={topicId} kind={kind} id={id} />
    </View>
  );
}

/** The lesson picture a drill names, if it names one. */
export function DrillPhoto({ topicId, kind, id }: { topicId: string; kind: string; id: string }) {
  const item = useMemo<Illustration | undefined>(() => {
    const drills = drillsFor(topicId);
    const list = drills && (kind === 'layers' ? drills.layers : kind === 'cases' ? drills.cases : kind === 'when' ? drills.when : kind === 'why' ? drills.why : undefined);
    const drill = list?.find((entry) => entry.id === id);
    if (!drill?.picture) return undefined;
    const lesson = findLesson(drill.lessonId)?.lesson;
    return lesson?.chunks.flatMap((chunk) => illustrationsFor(lesson.id, chunk.title)).find((picture) => picture.src === drill.picture);
  }, [topicId, kind, id]);
  return item ? <IllustrationFigure item={item} /> : null;
}

function Timeline({ right, picked }: { right: string; picked?: string }) {
  const styles = useThemedStyles(createStyles);
  const days = daysOf(right);
  if (!days) return null;
  const mine = picked ? daysOf(picked) : null;
  const here = stretchOf(days);
  return (
    <View style={styles.timeline} accessible accessibilityRole="image" accessibilityLabel={`Timeline of development. ${right}: ${here.stage.toLowerCase()} stage.${picked ? ` You said ${picked}.` : ''}`}>
      {mine ? <Mark text={`You: ${picked}`} days={mine} mine /> : null}
      <View style={styles.strip}>
        {STRETCHES.map((stretch) => (
          <View key={stretch.title} style={[styles.stretch, stretch === here && styles.stretchOn]} />
        ))}
        {mine ? <Band days={mine} mine /> : null}
        <Band days={days} />
      </View>
      <Mark text={right} days={days} />
      <View style={styles.names}>
        {STRETCHES.map((stretch) => (
          <Text key={stretch.title} style={[styles.name, stretch === here && styles.nameOn]}>{stretch.title}</Text>
        ))}
      </View>
      <Text style={styles.stage}>{here.stage} stage. The first weeks are drawn wider, because most of it happens there.</Text>
    </View>
  );
}

function Band({ days, mine }: { days: readonly [number, number]; mine?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const from = placeOf(days[0]), to = placeOf(days[1]);
  return <View style={[styles.band, mine && styles.bandMine, { left: `${from * 100}%`, width: `${(to - from) * 100}%` }]} />;
}

/** A time's name, kept inside the strip: it grows away from the nearer edge. */
function Mark({ text, days, mine }: { text: string; days: readonly [number, number]; mine?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const at = placeOf((days[0] + days[1]) / 2);
  return (
    <View style={styles.markRow}>
      <Text style={[styles.mark, mine && styles.markMine, at < 0.5 ? { left: `${Math.max(0, at * 100 - 6)}%` } : { right: `${Math.max(0, 94 - at * 100)}%` }]} numberOfLines={1}>{text}</Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    wrap: { gap: 10 },
    timeline: { gap: 4, marginTop: 4 },
    strip: { height: 14, flexDirection: 'row', gap: 2 },
    stretch: { flex: 1, borderRadius: 4, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    stretchOn: { borderColor: colors.success },
    band: { position: 'absolute', top: 0, bottom: 0, minWidth: 6, borderRadius: 4, backgroundColor: colors.success },
    bandMine: { backgroundColor: colors.warningStrong },
    markRow: { height: 18 },
    mark: { position: 'absolute', fontSize: 12.5, lineHeight: 18, fontWeight: '700', color: colors.success },
    markMine: { color: colors.warningStrong },
    names: { flexDirection: 'row', gap: 2 },
    name: { flex: 1, fontSize: 11, lineHeight: 14, color: colors.textSecondary, textAlign: 'center' },
    nameOn: { fontWeight: '700', color: colors.text },
    stage: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
  });
