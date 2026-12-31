import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PreviousNext } from '@/components/learning/previous-next';
import { BackLinkWithTimer } from '@/components/learning/focus-timer-chip';
import { lessonTools, Tools } from '@/components/learning/sign-tools';
import { Button } from '@/components/ui/button';
import { Pill } from '@/components/ui/pill';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { ErrorScreen } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { YoutubePlayer } from '@/components/ui/youtube-player';
import { setPendingXpReward } from '@/components/xp-toast';
import { Type, type ThemeColors } from '@/constants/theme';
import { markQuest } from '@/data/daily-quest';
import { lessonCompletionXp } from '@/data/learning/xp-rules';
import { withBoost } from '@/data/learning/powerups';
import { completeLesson, useProgress } from '@/data/progress';
import { SIGN_LANGUAGE_CHANNEL, SIGN_LESSONS, signLesson, type SignLesson } from '@/data/sign-language';
import { useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/sign-lesson?lesson=gsl-01 — one Ghanaian Sign Language lesson (owner, 2026-12-24): its video, the
// signs it teaches, its practice (components/learning/sign-tools.tsx) and the lessons before and after it.
export default function SignLessonRoute() {
  const id = param(useLocalSearchParams<{ lesson?: string | string[] }>().lesson);
  const lesson = signLesson(id);
  if (!lesson) return <ErrorScreen title="Lesson not found" message="This sign language lesson does not exist." primary={{ label: 'See all lessons', onPress: () => router.replace(routes.signLanguage(1)) }} />;
  // Each lesson starts afresh, from the top of the page.
  return <SignLessonScreen key={lesson.id} lesson={lesson} />;
}

function SignLessonScreen({ lesson }: { lesson: SignLesson }) {
  const styles = useThemedStyles(createStyles);
  const done = useProgress().completedLessons.includes(lesson.id);
  const [videoId, setVideoId] = useState(lesson.videos[0].id);
  const [saving, setSaving] = useState(false);
  const [openedAt] = useState(() => Date.now()); // a boost that ends during the video still counts
  const video = lesson.videos.find((item) => item.id === videoId) ?? lesson.videos[0];
  const at = SIGN_LESSONS.indexOf(lesson);
  const tools = lessonTools(lesson);
  // Changing the link in place keeps Back going to the list, however many lessons were opened.
  const open = (item: SignLesson | undefined) => item && { title: item.title, onPress: () => router.setParams({ lesson: item.id }) };

  async function finish() {
    if (saving) return;
    setSaving(true);
    try {
      // HB1 lessons are recorded the same way (hb-lesson.tsx); the subject is not used for them.
      const { xp } = await withBoost(done ? 0 : lessonCompletionXp(undefined), async (amount) => ((await completeLesson(lesson.id, 'biochemistry', amount, undefined, `Sign Language: ${lesson.title}`)) ? amount : 0), openedAt);
      void markQuest('lesson').catch(() => undefined);
      if (xp > 0) setPendingXpReward({ amount: xp, message: `Lesson completed · ${lesson.title}` });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen width="learning">
      <BackLinkWithTimer fallback={routes.signLanguage(lesson.semester)} paid={done} />
      <View style={styles.head}>
        <Text style={styles.meta}>Ghanaian Sign Language · Semester {lesson.semester} · {lesson.part}</Text>
        <Text style={styles.title} accessibilityRole="header">{lesson.title}</Text>
      </View>
      {lesson.videos.length > 1 ? (
        <SegmentedControl label="Which video" value={video.id} onChange={setVideoId} options={lesson.videos.map((item) => ({ value: item.id, label: item.label ?? 'Lesson video' }))} />
      ) : null}
      <View style={styles.video}><YoutubePlayer id={video.id} title={`${lesson.title}, by ${SIGN_LANGUAGE_CHANNEL.name}`} /></View>
      <Text style={styles.meta}>Video by {SIGN_LANGUAGE_CHANNEL.teacher}, {SIGN_LANGUAGE_CHANNEL.name} on YouTube</Text>
      {video.about ? <Text style={styles.text}>{video.about}</Text> : null}
      {video.words ? (
        <View style={styles.part}>
          <SectionHeader title={video.more ? 'Some of the signs in this video' : 'Signs in this video'} />
          <View style={styles.words}>{video.words.map((word) => <View key={word} style={styles.word}><Text style={styles.wordText}>{word}</Text></View>)}</View>
        </View>
      ) : null}
      {tools.length ? (
        <View style={styles.part}>
          <SectionHeader title="Practise" subtitle={lesson.part === 'Exercises' ? 'Play the video, stop it after each sign, and choose what was signed.' : undefined} />
          <Tools tools={tools} />
        </View>
      ) : null}
      <View style={[styles.part, styles.finish]}>
        {done ? <Pill label="Completed" tone="success" /> : <Button label={lesson.part === 'Exercises' ? 'I have done this exercise' : 'I have learned these signs'} variant="secondary" disabled={saving} onPress={() => void finish()} />}
      </View>
      <PreviousNext previous={open(SIGN_LESSONS[at - 1])} next={open(SIGN_LESSONS[at + 1])} />
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    head: { gap: 4, marginTop: 8, marginBottom: 14 },
    title: { ...Type.title1, color: colors.text },
    text: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary, marginTop: 10 },
    meta: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
    // The whole video fits a laptop's window.
    video: { width: '100%', maxWidth: 860, marginTop: 10, marginBottom: 8 },
    part: { gap: 10, marginTop: 22 },
    finish: { alignItems: 'flex-start' },
    words: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    word: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.surfaceMuted },
    wordText: { fontSize: 13, color: colors.text },
  });
}
