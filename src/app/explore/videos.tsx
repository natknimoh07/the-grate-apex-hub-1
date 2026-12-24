import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { VideoCard } from '@/components/explore/video-card';
import { BackLink } from '@/components/learning/nav-bits';
import { useLayoutWidth } from '@/components/side-panel-store';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { PageHeader, Screen } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text, TextInput } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import type { ApexSubjectId } from '@/data/apex-explained';
import { searchVideos, videosBy, videoSubjects, videoTeachers } from '@/data/video-library';
import { usePagePart } from '@/hooks/use-page-part';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const PAGE = 12;

type Chip<Id extends string> = { id: Id | null; label: string; count: number };

/** A row of choices: it slides sideways on phones and wraps on wider screens. */
function Chips<Id extends string>({ label, items, chosen, onPick }: { label: string; items: readonly Chip<Id>[]; chosen: Id | null; onPick: (id: Id | null) => void }) {
  const styles = useThemedStyles(createStyles);
  const wide = useLayoutWidth() >= 700;
  const chips = items.map((item) => {
    const active = item.id === chosen;
    return (
      <Interactive key={item.id ?? 'all'} onPress={() => onPick(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} accessibilityLabel={`${item.label}, ${item.count} ${item.count === 1 ? 'video' : 'videos'}`} style={({ hovered }) => [styles.chip, active && styles.chipOn, hovered && !active && styles.chipHover]}>
        <Text style={[styles.chipText, active && styles.chipTextOn]}>{item.label} {item.count}</Text>
      </Interactive>
    );
  });
  return (
    <View style={styles.group} accessibilityLabel={label}>
      <Text style={styles.label}>{label}</Text>
      {wide ? <View style={styles.wrap}>{chips}</View> : <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>{chips}</ScrollView>}
    </View>
  );
}

// /explore/videos[?tab=teachers] — Apex Explained, the video library (owner, 2026-12-24): our own videos, and
// the ones by other teachers on YouTube, by teacher and subject, with a search. Each opens its own page
// (explore/watch.tsx).
export default function VideosScreen() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [tab, setTab] = usePagePart('tab', ['ours', 'teachers'] as const, 'ours');
  const [subject, setSubject] = useState<ApexSubjectId | null>(null);
  const [teacher, setTeacher] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const others = tab === 'teachers';
  const by = others ? teacher : null;
  const subjects = videoSubjects(tab, by);
  // A subject this teacher (or the other tab) does not have falls back to all of them.
  const chosen = subjects.some((item) => item.id === subject) ? subject : null;
  const videos = searchVideos(videosBy(tab, chosen, by), others ? query : '');
  const fromTop = <Value,>(set: (value: Value) => void) => (value: Value) => { set(value); setShown(PAGE); };
  return (
    <Screen width="content">
      <BackLink fallback="/explore" />
      <PageHeader title="Apex Explained" subtitle={others ? 'Videos by other YouTube teachers that match your lessons.' : 'Video lessons made by The GrAte Apex Team.'} />
      <SegmentedControl label="Whose videos" value={tab} onChange={fromTop(setTab)} options={[{ value: 'ours', label: 'Our videos' }, { value: 'teachers', label: 'Other teachers' }]} />
      <View style={styles.filters}>
        {others ? (
          <>
            <View style={styles.search}>
              <Icon name="search" size={18} color={colors.textTertiary} />
              <TextInput style={styles.input} value={query} onChangeText={fromTop(setQuery)} placeholder="Search videos" placeholderTextColor={colors.textTertiary} accessibilityLabel="Search videos by title or teacher" autoCorrect={false} />
              {query ? (
                <Interactive onPress={() => fromTop(setQuery)('')} accessibilityRole="button" accessibilityLabel="Clear the search" style={styles.clear}>
                  <Icon name="close" size={16} color={colors.textSecondary} />
                </Interactive>
              ) : null}
            </View>
            <Chips label="Teacher" chosen={teacher} onPick={fromTop(setTeacher)} items={[{ id: null, label: 'All', count: videosBy(tab).length }, ...videoTeachers().map(({ name, count }) => ({ id: name, label: name, count }))]} />
          </>
        ) : null}
        <Chips label="Subject" chosen={chosen} onPick={fromTop(setSubject)} items={[{ id: null, label: 'All', count: videosBy(tab, null, by).length }, ...subjects]} />
      </View>
      {videos.length ? null : <Text style={styles.none}>No video matches “{query.trim()}” here. Try another word, or choose All.</Text>}
      <CardGrid minItemWidth={250} maxColumns={3}>
        {videos.slice(0, shown).map((video) => <VideoCard key={video.id} video={video} onPress={() => router.push(routes.watch(video.id))} />)}
      </CardGrid>
      {videos.length > shown ? <Button label={`Show ${Math.min(PAGE, videos.length - shown)} more`} variant="secondary" style={styles.more} onPress={() => setShown(shown + PAGE)} /> : null}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    filters: { gap: 14, marginVertical: 16 },
    search: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    input: { flex: 1, minWidth: 0, minHeight: 44, fontSize: 16, color: colors.text, ...(webStyle({ outlineStyle: 'none' }) as object) },
    clear: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
    group: { gap: 8 },
    label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    strip: { gap: 8, paddingRight: 8 },
    chip: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipHover: { borderColor: colors.primaryBorder },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: 14, fontWeight: '600', color: colors.text },
    chipTextOn: { color: colors.onPrimary },
    none: { fontSize: 14, color: colors.textSecondary },
    more: { alignSelf: 'center', marginTop: 18 },
  });
}
