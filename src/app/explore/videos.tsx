import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { VideoCard } from '@/components/explore/video-card';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Interactive } from '@/components/ui/interactive';
import { PageHeader, Screen } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import type { ApexSubjectId } from '@/data/apex-explained';
import { videosBy, videoSubjects } from '@/data/video-library';
import { usePagePart } from '@/hooks/use-page-part';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const PAGE = 12;

// /explore/videos[?tab=teachers] — Apex Explained, the video library (owner, 2026-12-24): our own videos, and
// the ones by other teachers on YouTube, by subject. Each opens its own page (explore/watch.tsx).
export default function VideosScreen() {
  const styles = useThemedStyles(createStyles);
  const [tab, setTab] = usePagePart('tab', ['ours', 'teachers'] as const, 'ours');
  const [subject, setSubject] = useState<ApexSubjectId | null>(null);
  const [shown, setShown] = useState(PAGE);
  const subjects = videoSubjects(tab);
  // A subject the other tab does not have falls back to all of them.
  const chosen = subjects.some((item) => item.id === subject) ? subject : null;
  const videos = videosBy(tab, chosen);
  const total = videosBy(tab).length;
  const pick = (id: ApexSubjectId | null) => { setSubject(id); setShown(PAGE); };
  return (
    <Screen width="content">
      <BackLink fallback="/explore" />
      <PageHeader title="Apex Explained" subtitle={tab === 'ours' ? 'Video lessons made by The GrAte Apex Team.' : 'Videos by other YouTube teachers that match your lessons.'} />
      <SegmentedControl label="Whose videos" value={tab} onChange={(value) => { setTab(value); setShown(PAGE); }} options={[{ value: 'ours', label: 'Our videos' }, { value: 'teachers', label: 'Other teachers' }]} />
      <View style={styles.chips}>
        {[{ id: null, label: 'All', count: total }, ...subjects].map((item) => {
          const active = item.id === chosen;
          return (
            <Interactive key={item.label} onPress={() => pick(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} accessibilityLabel={`${item.label}, ${item.count} ${item.count === 1 ? 'video' : 'videos'}`} style={({ hovered }) => [styles.chip, active && styles.chipOn, hovered && !active && styles.chipHover]}>
              <Text style={[styles.chipText, active && styles.chipTextOn]}>{item.label} {item.count}</Text>
            </Interactive>
          );
        })}
      </View>
      <CardGrid minItemWidth={250} maxColumns={3}>
        {videos.slice(0, shown).map((video) => <VideoCard key={video.id} video={video} onPress={() => router.push(routes.watch(video.id))} />)}
      </CardGrid>
      {videos.length > shown ? <Button label={`Show ${Math.min(PAGE, videos.length - shown)} more`} variant="secondary" style={styles.more} onPress={() => setShown(shown + PAGE)} /> : null}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 16 },
    chip: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipHover: { borderColor: colors.primaryBorder },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: 14, fontWeight: '600', color: colors.text },
    chipTextOn: { color: colors.onPrimary },
    more: { alignSelf: 'center', marginTop: 18 },
  });
}
