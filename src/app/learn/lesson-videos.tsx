import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useRef, useState } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { NotesHere, useNotesDocked } from '@/components/learning/notes-here';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Columns, Screen, SectionHeader } from '@/components/ui/screen';
import { ErrorScreen } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { YoutubePlayer } from '@/components/ui/youtube-player';
import { Type, type ThemeColors } from '@/constants/theme';
import { chapterSeconds, thumbnailUrl, videoPartsFor, watchUrl } from '@/data/apex-explained';
import { findLesson } from '@/data/curriculum';
import { type LibraryVideo, lessonVideosFor } from '@/data/video-library';
import { useHb1Titles } from '@/hooks/use-hb1-titles';
import { useLessonPadInfos } from '@/hooks/use-lesson-pad-infos';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/lesson-videos?lesson=<id>[&v=<YouTube id>] — every video that matches one lesson (owner,
// 2026-12-24). With `v` that video plays; without it the first one waits for a tap.
export default function LessonVideosRoute() {
  const params = useLocalSearchParams<{ lesson?: string | string[]; v?: string | string[] }>();
  const lessonId = param(params.lesson);
  const chosen = param(params.v);
  const videos = lessonVideosFor(lessonId);
  if (!lessonId || !videos.length) return <ErrorScreen title="No videos here" message="This lesson has no videos yet." primary={{ label: 'See all videos', onPress: () => router.replace(routes.videos()) }} />;
  return <LessonVideosScreen lessonId={lessonId} videos={videos} chosen={chosen} />;
}

function LessonVideosScreen({ lessonId, videos, chosen }: { lessonId: string; videos: LibraryVideo[]; chosen?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const found = findLesson(lessonId);
  const hb1 = useHb1Titles(found ? [] : [lessonId]);
  const lessonTitle = found?.lesson.title ?? hb1[lessonId];
  const playing = videos.find((video) => video.id === chosen);
  const video = playing ?? videos[0];
  const others = videos.filter((item) => item !== video);
  const scroll = useRef<ScrollView>(null);
  const notes = useLessonPadInfos([lessonId]);
  const notesOpen = useNotesDocked();
  // Changing the link in place keeps Back going to the lesson.
  const play = (id: string) => {
    router.setParams({ v: id });
    scroll.current?.scrollTo({ y: 0, animated: true });
  };
  // With the notes open at the side, the other videos move to a row just under the one playing, so they
  // stay in view and the video stays big (owner, 2027-01-01: "the notes shouldnt cover the other lesson videos").
  const strip = others.length ? (
    <View style={styles.strip}>
      <Text style={styles.stripTitle} accessibilityRole="header">More on this lesson</Text>
      <ScrollView horizontal contentContainerStyle={styles.stripRow}>
        {others.map((item) => (
          <Interactive key={item.id} onPress={() => play(item.id)} accessibilityRole="button" accessibilityLabel={`Watch ${item.title}, by ${item.channel ?? 'The GrAte Apex Team'}`} style={({ hovered }) => [styles.stripItem, hovered && styles.rowHover]}>
            <View style={[styles.thumb, styles.stripThumb]}>
              <Image source={{ uri: thumbnailUrl(item.id) }} loading="lazy" contentFit="cover" style={StyleSheet.absoluteFill} />
              <View style={styles.playSmall}><Icon name="play" size={12} color={colors.apexText} filled /></View>
            </View>
            <Text style={styles.stripName} numberOfLines={2}>{item.title}</Text>
          </Interactive>
        ))}
      </ScrollView>
    </View>
  ) : null;
  return (
    <Screen width="content" ref={scroll}>
      <BackLink fallback={found ? routes.lesson(lessonId) : routes.legacyLesson(lessonId)} label="Back to the lesson" />
      <View style={styles.head}>
        <Text style={styles.page} accessibilityRole="header">Videos</Text>
        {lessonTitle ? <Text style={styles.meta}>{lessonTitle}</Text> : null}
      </View>
      <Columns
        stacked={notesOpen}
        sideWidth={360}
        main={<Player video={video} lessonId={lessonId} playing={!!playing} onPlay={() => play(video.id)} under={<><NotesHere infos={notes} style={styles.notes} inPage />{notesOpen ? strip : null}</>} />}
        side={notesOpen ? null : (
          <View style={styles.side}>
            {others.length ? <SectionHeader title="More on this lesson" style={styles.sideTitle} /> : null}
            {others.map((item) => (
              <Interactive
                key={item.id}
                onPress={() => play(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Watch ${item.title}, by ${item.channel ?? 'The GrAte Apex Team'}`}
                style={({ hovered }) => [styles.row, hovered && styles.rowHover]}
              >
                <View style={styles.thumb}>
                  <Image source={{ uri: thumbnailUrl(item.id) }} loading="lazy" contentFit="cover" style={StyleSheet.absoluteFill} />
                  <View style={styles.playSmall}><Icon name="play" size={12} color={colors.apexText} filled /></View>
                </View>
                <View style={styles.words}>
                  <Text style={styles.rowTitle} numberOfLines={4}>{item.title}</Text>
                  <Text style={styles.rowBy} numberOfLines={2}>{item.channel ?? 'Apex Explained'}</Text>
                </View>
              </Interactive>
            ))}
            <Interactive onPress={() => router.push(routes.videos(video.channel ? 'teachers' : 'ours'))} accessibilityRole="link" style={styles.link}>
              <Text style={styles.linkText}>See all videos in the app</Text>
            </Interactive>
          </View>
        )}
      />
    </Screen>
  );
}

function Player({ video, lessonId, playing, onPlay, under }: { video: LibraryVideo; lessonId: string; playing: boolean; onPlay: () => void; under: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const parts = video.channel ? [] : videoPartsFor(lessonId, video.id);
  // -1 is the whole video; otherwise the part of it that this lesson needs.
  const [picked, setPicked] = useState({ video: video.id, part: 0 });
  const part = picked.video === video.id ? picked.part : 0;
  const current = parts[part];
  const choose = (index: number) => { setPicked({ video: video.id, part: index }); onPlay(); };
  return (
    <View>
      {playing ? (
        <YoutubePlayer
          id={video.id}
          title={current ? `${video.title}: ${current.label}` : video.title}
          start={current ? chapterSeconds(current.start) : 0}
          end={current?.end ? chapterSeconds(current.end) : 0}
        />
      ) : (
        <Interactive onPress={onPlay} accessibilityRole="button" accessibilityLabel={`Play ${video.title}`} style={styles.poster}>
          <Image source={{ uri: thumbnailUrl(video.id) }} contentFit="cover" style={StyleSheet.absoluteFill} />
          <View style={styles.playBig}><Icon name="play" size={26} color={colors.apexText} filled /></View>
        </Interactive>
      )}
      {under}
      {parts.length ? (
        <View style={styles.parts}>
          {[...parts.map((item) => ({ label: item.label, start: item.start })), { label: 'Whole video', start: '' }].map((item, index) => {
            const value = index === parts.length ? -1 : index;
            const active = value === part;
            return (
              <Interactive
                key={item.label}
                onPress={() => choose(value)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ hovered }) => [styles.part, hovered && styles.partHover, active && styles.partOn]}
              >
                {item.start ? <Text style={[styles.partTime, active && styles.partTextOn]}>{item.start}</Text> : null}
                <Text style={[styles.partText, active && styles.partTextOn]} numberOfLines={1}>{item.label}</Text>
              </Interactive>
            );
          })}
        </View>
      ) : null}
      <Text style={styles.title} accessibilityRole="header">{video.title}</Text>
      <Text style={styles.meta}>{video.channel ? `Video by ${video.channel} on YouTube` : 'Apex Explained, by The GrAte Apex Team'}</Text>
      <Interactive onPress={() => void Linking.openURL(watchUrl(video.id, current ? chapterSeconds(current.start) : 0)).catch(() => {})} accessibilityRole="link" style={styles.link}>
        <Text style={styles.linkText}>Open on YouTube</Text>
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    head: { marginTop: 8, marginBottom: 16, gap: 2 },
    notes: { marginTop: 10 },
    page: { ...Type.title1, color: colors.text },
    meta: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    poster: { width: '100%', aspectRatio: 16 / 9, borderRadius: 14, overflow: 'hidden', backgroundColor: colors.apexBackground, alignItems: 'center', justifyContent: 'center' },
    playBig: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.apexSurface, alignItems: 'center', justifyContent: 'center' },
    playSmall: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.apexSurface, alignItems: 'center', justifyContent: 'center' },
    title: { ...Type.title3, color: colors.text, marginTop: 14 },
    link: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
    linkText: { fontSize: 14, fontWeight: '600', color: colors.primaryText },
    parts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
    part: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 40, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, maxWidth: '100%' },
    partHover: { borderColor: colors.primaryBorder },
    partOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    partTime: { fontSize: 12.5, fontWeight: '600', color: colors.primaryText },
    partText: { flexShrink: 1, fontSize: 13.5, fontWeight: '600', color: colors.text },
    partTextOn: { color: colors.onPrimary },
    strip: { marginTop: 10, gap: 4 },
    stripTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
    stripRow: { gap: 6, paddingBottom: 6 },
    stripItem: { width: 140, padding: 4, gap: 4, borderRadius: 12 },
    stripThumb: { width: '100%' },
    stripName: { fontSize: 12, lineHeight: 16, fontWeight: '500', color: colors.text },
    side: { gap: 4 },
    sideTitle: { marginTop: 0, marginBottom: 4 },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, marginHorizontal: -8, borderRadius: 12 },
    rowHover: { backgroundColor: colors.surfaceMuted },
    thumb: { width: 132, aspectRatio: 16 / 9, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.apexBackground, alignItems: 'center', justifyContent: 'center' },
    words: { flex: 1, minWidth: 0, gap: 3 },
    rowTitle: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: colors.text },
    rowBy: { fontSize: 12.5, lineHeight: 17, color: colors.textSecondary },
  });
}
