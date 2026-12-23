import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ComputerTip } from '@/components/learning/computer-tip';
import { type BuilderBlock, ExamBuilder } from '@/components/learning/exam-builder';
import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import {
  DEFAULT_SPOTTER_SECONDS,
  EXAM_BANKS,
  EXAM_SUBJECTS,
  SPOTTER_MAX_SECONDS,
  SPOTTER_MIN_SECONDS,
  SPOTTER_SECONDS,
  SPOTTER_STATIONS,
  spotterStations,
  spotterTopics,
  type StationKind,
  stationTime,
  stepStationTime,
  SUBJECT_NAME,
} from '@/data/exam-practice';
import type { SubjectId } from '@/data/lesson-types';
import { usePastQuestions } from '@/data/past-questions';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// /learn/spotter — spotter mode for practicals: timed stations on pictures (the lecture diagrams with a
// part marked, micrographs, past-paper pictures) and on the Anatomy drills' 3D models. The learner picks
// the subject, any of its topics, the kind of station and the time at each (owner, 2026-12-23). Each
// station has its own clock and moves on when it runs out, like the real practical; answers come at the
// end (data/exam-practice.ts).
export default function SpotterBuilderScreen() {
  const styles = useThemedStyles(createStyles);
  const ready = usePastQuestions(EXAM_BANKS);
  const [subject, setSubject] = useState<SubjectId | 'all'>('anatomy');
  const [picked, setPicked] = useState<string[]>([]);
  const [show, setShow] = useState<StationKind | 'both'>('both');
  const [size, setSize] = useState('20');
  const [seconds, setSeconds] = useState<number>(DEFAULT_SPOTTER_SECONDS);

  const all = ready ? spotterStations({ subject }) : [];
  const topics = subject === 'all' ? [] : spotterTopics(subject, all);
  const inTopics = picked.length ? all.filter((station) => picked.includes(station.topicId)) : all;
  const models = inTopics.filter((station) => station.kind === '3d').length;
  // The kind is only a choice where the topics have both.
  const mixed = models > 0 && models < inTopics.length;
  const stations = mixed && show !== 'both' ? show : undefined;
  const available = stations === '3d' ? models : stations === 'pictures' ? inTopics.length - models : inTopics.length;
  const count = Math.min(Number(size), available);
  const total = count * seconds;

  const toggle = (id: string) => setPicked((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));
  const chip = (key: string, label: string, on: boolean, onPress: () => void, role: 'checkbox' | 'radio', spoken = label) => (
    <Interactive
      key={key}
      onPress={onPress}
      accessibilityRole={role}
      accessibilityState={{ checked: on }}
      accessibilityLabel={spoken}
      style={({ hovered }) => [styles.chip, on && styles.chipOn, hovered && !on && styles.chipHover]}
    >
      <Text style={[styles.chipText, on && styles.chipTextOn]}>{label}</Text>
    </Interactive>
  );

  const topicBlock: BuilderBlock = {
    label: 'Topic',
    hint: 'Pick one or more. The number is how many stations it has; topics with no pictures yet are not listed.',
    body: (
      <View style={styles.chips}>
        {chip('all', 'All topics', picked.length === 0, () => setPicked([]), 'checkbox')}
        {topics.map((topic) => chip(topic.id, `${topic.title} · ${topic.count}`, picked.includes(topic.id), () => toggle(topic.id), 'checkbox', `${topic.title}, ${topic.count} stations`))}
      </View>
    ),
  };
  const timeBlock: BuilderBlock = {
    label: 'Time at each station',
    hint: 'Tap a time, or use the buttons to set your own.',
    body: (
      <View style={styles.time}>
        <View style={styles.chips}>
          {SPOTTER_SECONDS.map((value) => chip(String(value), value < 60 ? `${value} s` : `${value / 60} min`, seconds === value, () => setSeconds(value), 'radio', stationTime(value)))}
        </View>
        <View style={styles.stepper}>
          <Button label="− 15 s" size="sm" variant="secondary" onPress={() => setSeconds((now) => stepStationTime(now, -1))} disabled={seconds <= SPOTTER_MIN_SECONDS} accessibilityLabel="15 seconds less" />
          <Text style={styles.timeText} accessibilityLiveRegion="polite">{stationTime(seconds)}</Text>
          <Button label="+ 15 s" size="sm" variant="secondary" onPress={() => setSeconds((now) => stepStationTime(now, 1))} disabled={seconds >= SPOTTER_MAX_SECONDS} accessibilityLabel="15 seconds more" />
        </View>
      </View>
    ),
  };

  return (
    <ExamBuilder
      eyebrow="Practical practice"
      title="Spotter"
      subtitle="Timed stations, like a practical exam: look at the picture or 3D model, name what is marked or tap the part asked for, and move on when the clock runs out. Each clock starts once its picture has loaded."
      ready={ready}
      choices={[
        {
          label: 'Subject',
          body: (
            <View style={styles.chips}>
              {([...EXAM_SUBJECTS, 'all'] as const).map((item) => chip(item, item === 'all' ? 'All subjects' : SUBJECT_NAME[item], subject === item, () => { setSubject(item); setPicked([]); }, 'radio'))}
            </View>
          ),
        },
        ...(topics.length > 0 ? [topicBlock] : []),
        ...(mixed
          ? [
              {
                label: 'Kind of station',
                value: show,
                options: [
                  { value: 'both', label: 'Both' },
                  { value: '3d', label: '3D models' },
                  { value: 'pictures', label: 'Pictures' },
                ],
                onChange: setShow,
              },
            ]
          : []),
        { label: 'Stations', value: size, options: SPOTTER_STATIONS.map((value) => ({ value: String(value), label: String(value) })), onChange: setSize },
        timeBlock,
      ]}
      available={available}
      summary={`${count} ${count === 1 ? 'station' : 'stations'} drawn from ${available.toLocaleString()} ${stations === '3d' || models === inTopics.length ? 'on 3D models' : stations || !models ? 'pictures' : `(${models} on 3D models)`}, ${stationTime(seconds)} each: up to ${total < 60 ? `${total} seconds` : `${Math.round(total / 60)} min`} in all.`}
      emptyMessage="No pictures for this subject yet."
      startLabel="Start the spotter"
      onStart={() =>
        router.push(
          routes.exam({ kind: 'spotter', subject, size: Number(size), seconds, ...(picked.length ? { topics: picked } : {}), ...(stations ? { stations } : {}) })
        )
      }
    >
      {models > 0 && stations !== 'pictures' ? <ComputerTip id="drills" /> : null}
    </ExamBuilder>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipHover: { borderColor: colors.primaryBorder },
    chipText: { fontSize: 13, fontWeight: '600', color: colors.text },
    chipTextOn: { color: colors.onPrimary },
    time: { gap: 10 },
    stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    timeText: { fontSize: 15, fontWeight: '600', color: colors.text, minWidth: 92, textAlign: 'center' },
  });
}
