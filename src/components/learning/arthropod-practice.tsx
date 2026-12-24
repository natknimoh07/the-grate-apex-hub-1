import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { arthropodPicture, round, SPECIMENS, type Specimen, specimen, specimensOf, type Station } from '@/data/arthropod-id';
import { markStudyActivity } from '@/data/progress';
import { useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// "Name the arthropod" on the Entomology lessons (owner, 2026-12-23): look at the pictures first, then
// name them, say which feature decides it and what the animal carries. Rules: data/arthropod-id.ts.

const ROUND = 8;
const newSeed = () => Math.floor(Math.random() * 1e9);
type Scope = 'lesson' | 'all';

export function ArthropodPractice({ lessonId }: { lessonId: string }) {
  const [mode, setMode] = useState<'learn' | 'name'>('learn');
  const mine = useMemo(() => specimensOf(lessonId), [lessonId]);
  const [scope, setScope] = useState<Scope>(mine.length > 1 ? 'lesson' : 'all');
  const set = scope === 'lesson' ? mine : SPECIMENS;
  return (
    <View style={{ gap: 14 }}>
      <SegmentedControl label="Arthropod practice" options={[{ value: 'learn' as const, label: 'Look first' }, { value: 'name' as const, label: 'Name it' }]} value={mode} onChange={setMode} />
      {mine.length > 1 ? <SegmentedControl label="Which ones" options={[{ value: 'lesson' as const, label: `This lesson (${mine.length})` }, { value: 'all' as const, label: `All (${SPECIMENS.length})` }]} value={scope} onChange={setScope} /> : null}
      {mode === 'learn' ? <Guide set={set} onReady={() => setMode('name')} /> : <Round key={scope} ids={set.map((item) => item.id)} />}
    </View>
  );
}

function Picture({ id, label, height = 240 }: { id: string; label: string; height?: number }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.paper}>
      <Image source={{ uri: arthropodPicture(id) }} style={{ width: '100%', height }} contentFit="contain" accessibilityLabel={label} />
    </View>
  );
}

function Facts({ item }: { item: Specimen }) {
  const styles = useThemedStyles(createStyles);
  const close = specimen(item.like[0]);
  return (
    <View style={styles.facts}>
      <Text style={styles.body}><Text style={styles.strong}>It is decided by: </Text>{item.decides}.</Text>
      <Text style={styles.body}><Text style={styles.strong}>Also look for: </Text>{item.look.join('. ')}.</Text>
      <Text style={styles.body}><Text style={styles.strong}>Carries or causes: </Text>{item.harm}.</Text>
      <Text style={styles.body}><Text style={styles.strong}>Easily mixed up with: </Text>{close.name}. {close.decides}.</Text>
    </View>
  );
}

function Guide({ set, onReady }: { set: readonly Specimen[]; onReady: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [at, setAt] = useState(0);
  const index = Math.min(at, set.length - 1);
  const item = set[index];
  return (
    <Card style={styles.card}>
      <Text style={styles.small}>{index + 1} of {set.length}</Text>
      <Text style={styles.title} accessibilityRole="header">{item.name}</Text>
      <Picture id={item.id} label={`Drawing of ${item.name}`} />
      <Facts item={item} />
      <View style={styles.row}>
        <Button label="Back" variant="secondary" disabled={index === 0} onPress={() => setAt(index - 1)} />
        {index < set.length - 1 ? <Button label="Next" trailing="→" onPress={() => setAt(index + 1)} /> : <Button label="Now name them" trailing="→" onPress={onReady} />}
      </View>
      <Text style={styles.small}>Drawings, not to scale: real specimens are smaller and less tidy. Learn the feature, not the colour.</Text>
    </Card>
  );
}

function Round({ ids }: { ids: readonly string[] }) {
  const styles = useThemedStyles(createStyles);
  const [stations, setStations] = useState<Station[]>(() => round(ids, ROUND, newSeed()));
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);

  const start = (from: readonly string[]) => {
    setStations(round(from, ROUND, newSeed()));
    setAt(0); setStep(0); setPicked(null); setRight(0); setMissed([]);
  };

  if (at >= stations.length) {
    const total = stations.length * 3;
    return (
      <Card style={styles.card}>
        <Text style={styles.title} accessibilityRole="header">{right} of {total} right</Text>
        <Text style={styles.body}>{missed.length ? 'Look at these once more, then try them again:' : 'Every picture named, explained and matched. Try the full set, or come back tomorrow and see what you still remember.'}</Text>
        {missed.map((id) => (
          <View key={id} style={styles.missed}>
            <Text style={styles.strongLine}>{specimen(id).name}</Text>
            <Picture id={id} label={`Drawing of ${specimen(id).name}`} height={150} />
            <Text style={styles.body}>{specimen(id).decides}. Carries or causes: {specimen(id).harm}.</Text>
          </View>
        ))}
        <View style={styles.row}>
          {missed.length ? <Button label="Try the missed again" onPress={() => start(missed)} /> : null}
          <Button label="New round" variant={missed.length ? 'secondary' : 'primary'} onPress={() => start(ids)} />
        </View>
      </Card>
    );
  }

  const station = stations[at];
  const item = specimen(station.id);
  const ask = station.steps[step];
  const answered = picked !== null;
  const next = () => {
    setPicked(null);
    if (step < station.steps.length - 1) { setStep(step + 1); return; }
    setStep(0);
    setAt(at + 1);
    if (at + 1 >= stations.length) void markStudyActivity().catch(() => undefined);
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.small}>Picture {at + 1} of {stations.length} · question {step + 1} of 3</Text>
      <Picture id={station.id} label={step === 0 ? 'Drawing of an arthropod to identify' : `Drawing of ${item.name}`} />
      {step > 0 ? <Text style={styles.strongLine}>{item.name}</Text> : null}
      <Text style={styles.question}>{ask.question}</Text>
      {ask.options.map((option, index) => {
        const good = answered && index === ask.answer;
        const bad = picked === index && !good;
        return (
          <Interactive
            key={`${at}-${step}-${option}`}
            disabled={answered}
            dimDisabled={false}
            onPress={() => {
              setPicked(index);
              if (index === ask.answer) { correctFeedback(); setRight(right + 1); }
              else { wrongFeedback(); if (!missed.includes(station.id)) setMissed([...missed, station.id]); }
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: picked === index }}
            accessibilityLabel={`${option}${good ? ', the right answer' : bad ? ', not right' : ''}`}
            style={[styles.option, good && styles.optionRight, bad && styles.optionWrong]}
          >
            <Text style={styles.optionText}>{good ? '✓ ' : bad ? '✕ ' : ''}{option}</Text>
          </Interactive>
        );
      })}
      {answered && step === 0 ? <InlineNotice tone={picked === ask.answer ? 'success' : 'warning'} title={item.name} message={`Look at the picture again before you go on: what told you, or what would have told you?`} /> : null}
      {answered && step === 1 ? <InlineNotice tone={picked === ask.answer ? 'success' : 'warning'} title={`${item.decides}.`} message={`Also: ${item.look.join('. ')}.`} /> : null}
      {answered ? <Button label={step < 2 ? 'Next question' : at + 1 < stations.length ? 'Next picture' : 'See how you did'} trailing="→" onPress={next} /> : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 14 },
    title: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { fontWeight: '700', color: colors.text },
    strongLine: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: colors.text },
    small: { ...Type.caption, color: colors.textSecondary },
    facts: { gap: 8 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    // The drawings have dark outlines, so they lie on white paper in every theme (like the lesson pictures).
    paper: { borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: '#ffffff', padding: 8 },
    missed: { gap: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
    question: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: colors.text },
    option: { minHeight: 44, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    optionRight: { borderColor: colors.success, borderWidth: 2 },
    optionWrong: { borderColor: colors.error, borderWidth: 2 },
    optionText: { fontSize: 15, lineHeight: 22, color: colors.text },
  });
}
