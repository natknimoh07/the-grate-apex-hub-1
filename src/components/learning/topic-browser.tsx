import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TopicGlyph } from '@/components/learning/glyphs';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { SectionHeader } from '@/components/ui/screen';
import { Text, TextInput } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import type { SubjectId } from '@/data/lesson-types';
import { type TopicProgress, TOPIC_STATUS_LABEL } from '@/data/learning/progress-model';
import { describeAgo } from '@/data/learning/time';
import { subjects } from '@/data/subjects';
import { countByStatus, filterTopics, type TopicFilter } from '@/data/topic-filter';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const FIRST = 8;
const FILTERS: readonly { value: TopicFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Completed' },
  { value: 'not-started', label: 'Not started' },
];

/** My Progress → Topics: every topic, narrowed by status, subject or name (data/topic-filter.ts). */
export function TopicBrowser({ topics, now }: { topics: readonly TopicProgress[]; now: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [status, setStatus] = useState<TopicFilter>('all');
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [query, setQuery] = useState('');
  const [all, setAll] = useState(false);

  const inSubject = useMemo(() => topics.filter((topic) => !subject || topic.topic.subject === subject), [topics, subject]);
  const counts = useMemo(() => countByStatus(inSubject), [inSubject]);
  const found = useMemo(() => filterTopics(inSubject, status, query), [inSubject, status, query]);
  const shown = all ? found : found.slice(0, FIRST);
  const present = subjects.filter((item) => topics.some((topic) => topic.topic.subject === item.id));

  const chip = (key: string, label: string, selected: boolean, onPress: () => void) => (
    <Interactive key={key} onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} style={({ hovered }) => [styles.chip, hovered && styles.chipHover, selected && styles.chipOn]}>
      <Text style={[styles.chipText, selected && styles.chipTextOn]}>{label}</Text>
    </Interactive>
  );

  if (topics.length === 0) {
    return <Card style={styles.card}><SectionHeader title="Topics" style={styles.noMargin} /><Text style={styles.meta}>No published topics yet.</Text></Card>;
  }
  return (
    <Card style={styles.card}>
      <SectionHeader title="Topics" subtitle="Open one to continue it, or narrow the list." style={styles.noMargin} />
      <View style={styles.search}>
        <Icon name="search" size={17} color={colors.textTertiary} />
        <TextInput style={styles.input} value={query} onChangeText={setQuery} placeholder="Search topics" placeholderTextColor={colors.textTertiary} autoCorrect={false} autoCapitalize="none" maxLength={60} accessibilityLabel="Search topics" />
      </View>
      <View style={styles.chips} accessibilityLabel="Status">
        {FILTERS.map((item) => chip(item.value, `${item.label} ${counts[item.value]}`, status === item.value, () => setStatus(item.value)))}
      </View>
      {present.length > 1 ? (
        <View style={styles.chips} accessibilityLabel="Subject">
          {chip('all-subjects', 'All subjects', subject === null, () => setSubject(null))}
          {present.map((item) => chip(item.id, item.name, subject === item.id, () => setSubject(item.id)))}
        </View>
      ) : null}
      <View>
        {shown.map((topic) => (
          <Interactive
            key={topic.topic.id}
            onPress={() => router.push(routes.topic(topic.topic.id))}
            accessibilityRole="link"
            style={({ hovered }) => [styles.row, hovered && styles.rowHover]}
          >
            <TopicGlyph title={topic.topic.title} subject={topic.topic.subject} size={38} />
            <View style={styles.flex}>
              <View style={styles.rowTop}>
                <Text style={styles.name} numberOfLines={1}>{topic.topic.title}</Text>
                {topic.status === 'not-started' ? null : (
                  <Pill label={TOPIC_STATUS_LABEL[topic.status]} tone={topic.status === 'mastered' ? 'gold' : topic.status === 'completed' ? 'success' : 'neutral'} />
                )}
              </View>
              <Text style={styles.meta}>
                {topic.status === 'not-started'
                  ? `${topic.total} lesson${topic.total === 1 ? '' : 's'} · not started`
                  : `${topic.completed}/${topic.total} lessons · mastery ${Math.round(topic.mastery * 100)}% · ${topic.due} due${topic.lastRevisedAt ? ` · revised ${describeAgo(topic.lastRevisedAt, now)}` : ''}`}
              </Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ))}
      </View>
      {found.length === 0 ? <Text style={styles.meta}>No topics match. Try another word or choose All.</Text> : null}
      {found.length > FIRST ? <Button label={all ? 'Show fewer' : `Show all ${found.length} topics`} variant="ghost" size="sm" onPress={() => setAll(!all)} /> : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 12 },
    noMargin: { marginBottom: 0 },
    flex: { flex: 1, minWidth: 0 },
    search: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    input: { flex: 1, minWidth: 0, minHeight: 40, fontSize: 15, color: colors.text, ...(webStyle({ outlineStyle: 'none' }) as object) },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { maxWidth: '100%', minHeight: 36, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
    chipHover: { backgroundColor: colors.surfaceMuted },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
    chipTextOn: { color: colors.primaryText },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 9, paddingHorizontal: 6, borderRadius: 10 },
    rowHover: { backgroundColor: colors.surfaceMuted },
    rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 3 },
    name: { flex: 1, fontSize: 14.5, fontWeight: '700', color: colors.text },
    meta: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
  });
}
