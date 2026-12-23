import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ComputerTip } from '@/components/learning/computer-tip';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import type { SubjectId } from '@/data/lesson-types';
import { type SimulationEntry, simulationLibrary } from '@/data/simulation-library';
import { useSimulationRecords } from '@/data/simulation-progress';
import { type SimulationRecord, type SimulationStatus, statusOf } from '@/data/simulations/progress-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The Simulations tab (Physiology): every lesson simulation, grouped by
// topic in course order. Each opens on its own page (/learn/simulation).
export function SimulationLibrary({ subject = 'physiology' }: { subject?: SubjectId }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const groups = useMemo(() => simulationLibrary(subject), [subject]);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  const records = useSimulationRecords();
  const [now] = useState(() => Date.now());
  const all = groups.flatMap((group) => group.items);
  const status = (id: string) => statusOf(records[id], now);
  const due = all.filter((item) => status(item.lesson.id) === 'due');
  const finished = all.filter((item) => ['done', 'due'].includes(status(item.lesson.id))).length;

  const row = (item: SimulationEntry) => {
    const text = statusText(records[item.lesson.id], status(item.lesson.id), item.challenges);
    return (
      <ListRow
        key={item.lesson.id}
        title={item.name}
        detail={text ? `${item.lesson.title} · ${text}` : item.lesson.title}
        leading={status(item.lesson.id) === 'done' ? <Icon name="check" size={18} color={colors.success} strokeWidth={2.6} /> : undefined}
        onPress={() => router.push(routes.simulation(item.lesson.id))}
        accessibilityLabel={`${item.name}, from the lesson ${item.lesson.title}${text ? `. ${text}` : ''}`}
      />
    );
  };

  if (!total) {
    return (
      <Card tone="insight" style={styles.intro}>
        <Text style={styles.title}>Simulations are on the way</Text>
        <Text style={styles.body}>Interactive models of each lesson will appear here as they are built.</Text>
      </Card>
    );
  }

  return (
    <View style={styles.wrap}>
      <Card style={styles.intro}>
        <Text style={styles.title}>Simulations</Text>
        <Text style={styles.body}>
          {`Read the lesson, then open its simulation: predict, watch, and say why. A few days later, come back and do only the predictions and the challenge. ${finished} of ${total} finished.`}
        </Text>
      </Card>
      <ComputerTip id="simulations" />
      {due.length ? (
        <View style={styles.group}>
          <SectionHeader title="Come back to these" subtitle="Finished a few days ago: answer the predictions again to keep them" />
          <List accessibilityLabel="Simulations to come back to">{due.map(row)}</List>
        </View>
      ) : null}
      {groups.map((group) => (
        <View key={group.topic.id} style={styles.group}>
          <SectionHeader title={group.topic.title} subtitle={`${group.items.length} simulation${group.items.length === 1 ? '' : 's'}`} />
          <List accessibilityLabel={`${group.topic.title} simulations`}>
            {group.items.map(row)}
          </List>
        </View>
      ))}
    </View>
  );
}

function statusText(record: SimulationRecord | undefined, status: SimulationStatus, challenges: number) {
  if (!record || status === 'new') return '';
  const parts = [record.predicted ? 'Predictions done' : '', challenges ? `${Math.min(record.solved.length, challenges)} of ${challenges} challenge${challenges === 1 ? '' : 's'}` : '', record.missed.length ? `${record.missed.length} to go over again` : ''];
  return parts.filter(Boolean).join(', ');
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 18 },
    group: { gap: 8 },
    intro: { gap: 6 },
    title: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
  });
}
