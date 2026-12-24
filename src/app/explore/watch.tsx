import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { VideoCard } from '@/components/explore/video-card';
import { BackLink } from '@/components/learning/nav-bits';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { ErrorScreen } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { YoutubePlayer } from '@/components/ui/youtube-player';
import { Type, type ThemeColors } from '@/constants/theme';
import { APEX_SUBJECTS, chapterSeconds, watchUrl } from '@/data/apex-explained';
import { findLesson } from '@/data/curriculum';
import { loadLegacyLessonList } from '@/data/legacy-study';
import { type LibraryVideo, libraryVideo, ownerOf, watchNext } from '@/data/video-library';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /explore/watch?v=<YouTube id> — one video (data/video-library.ts): the player, its chapters, the lessons
// it matches and what to watch next. The player loads here because the learner chose this video.
export default function WatchRoute() {
  const video = libraryVideo(param(useLocalSearchParams<{ v?: string | string[] }>().v));
  if (!video) return <ErrorScreen title="Video not found" message="This video is not in the app any more." primary={{ label: 'See all videos', onPress: () => router.replace(routes.videos()) }} />;
  return <WatchScreen key={video.id} video={video} />;
}

/** The names of a video's HB1 lessons. HB2 names are in the app; HB1's list is the one Study already reads. */
function useHb1Titles(ids: readonly string[]) {
  const [titles, setTitles] = useState<Record<string, string>>({});
  const wanted = ids.join();
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    loadLegacyLessonList()
      .then((list) => { if (live) setTitles(Object.fromEntries(list.filter((lesson) => wanted.split(',').includes(lesson.id)).map((lesson) => [lesson.id, lesson.title]))); })
      .catch(() => undefined);
    return () => { live = false; };
  }, [wanted]);
  return titles;
}

function WatchScreen({ video }: { video: LibraryVideo }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [start, setStart] = useState(0);
  const hb1 = useHb1Titles(video.lessonIds.filter((id) => !findLesson(id)));
  const subject = APEX_SUBJECTS.find((item) => item.id === video.subject)?.label;
  return (
    <Screen width="learning">
      <BackLink fallback={routes.videos(ownerOf(video))} />
      <View style={styles.video}><YoutubePlayer id={video.id} title={video.title} start={start} /></View>
      <Text style={styles.title} accessibilityRole="header">{video.title}</Text>
      <Text style={styles.meta}>{[video.channel ? `Video by ${video.channel} on YouTube` : 'By The GrAte Apex Team', subject, video.length].filter(Boolean).join(' · ')}</Text>
      {video.summary ? <Text style={styles.text}>{video.summary}</Text> : null}
      <Interactive onPress={() => void Linking.openURL(watchUrl(video.id)).catch(() => {})} accessibilityRole="link" style={styles.youtube}>
        <Text style={styles.link}>Open on YouTube</Text>
      </Interactive>

      {video.lessonIds.length ? (
        <View style={styles.part}>
          <SectionHeader title={video.lessonIds.length === 1 ? 'The lesson it goes with' : 'The lessons it goes with'} />
          <List>
            {video.lessonIds.map((id) => {
              const found = findLesson(id);
              return (
                <ListRow
                  key={id}
                  title={found?.lesson.title ?? hb1[id] ?? 'Open the lesson'}
                  detail={found ? found.topic.title : 'HB1'}
                  onPress={() => router.push(found ? routes.lesson(id) : routes.legacyLesson(id))}
                />
              );
            })}
          </List>
        </View>
      ) : null}

      {video.chapters?.length ? (
        <View style={styles.part}>
          <SectionHeader title="Chapters" />
          <View>
            {video.chapters.map((chapter) => {
              const active = start > 0 && start === chapterSeconds(chapter.at);
              return (
                <Interactive key={chapter.at} onPress={() => setStart(chapterSeconds(chapter.at))} accessibilityRole="button" accessibilityState={{ selected: active }} accessibilityLabel={`Jump to ${chapter.label} at ${chapter.at}`} style={({ hovered }) => [styles.chapter, (hovered || active) && styles.chapterOn]}>
                  <Text style={styles.chapterTime}>{chapter.at}</Text>
                  <Text style={styles.chapterLabel}>{chapter.label}</Text>
                  <Icon name="play" size={13} color={colors.textTertiary} />
                </Interactive>
              );
            })}
          </View>
        </View>
      ) : null}

      <View style={styles.part}>
        <SectionHeader title="Watch next" />
        <CardGrid minItemWidth={220} maxColumns={4}>
          {/* Changing the link in place keeps Back going to the page the first video was opened from. */}
          {watchNext(video).map((item) => <VideoCard key={item.id} video={item} onPress={() => router.setParams({ v: item.id })} />)}
        </CardGrid>
      </View>
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // The whole video fits a laptop's window.
    video: { width: '100%', maxWidth: 860, marginTop: 8 },
    title: { ...Type.title2, color: colors.text, marginTop: 14 },
    meta: { fontSize: 13, lineHeight: 19, color: colors.textSecondary, marginTop: 4 },
    text: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary, marginTop: 10 },
    youtube: { alignSelf: 'flex-start', minHeight: 40, justifyContent: 'center' },
    link: { fontSize: 13, fontWeight: '600', color: colors.primaryText },
    part: { gap: 10, marginTop: 22 },
    chapter: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44, paddingHorizontal: 10, borderRadius: 10 },
    chapterOn: { backgroundColor: colors.surfaceMuted },
    chapterTime: { width: 48, fontSize: 13, fontWeight: '700', color: colors.primaryText },
    chapterLabel: { flex: 1, minWidth: 0, fontSize: 14, color: colors.text },
  });
}
