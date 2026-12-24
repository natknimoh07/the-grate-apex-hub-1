import { router, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { SignPractice } from '@/components/learning/sign-practice';
import { SignGallery, SignQuiz } from '@/components/learning/sign-quiz';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import { YoutubePlayer } from '@/components/ui/youtube-player';
import { setPendingXpReward } from '@/components/xp-toast';
import { Type, type ThemeColors } from '@/constants/theme';
import { markQuest } from '@/data/daily-quest';
import { lessonCompletionXp } from '@/data/learning/xp-rules';
import { completeLesson, useProgress } from '@/data/progress';
import { SIGN_LANGUAGE_CHANNEL, signLesson, signLessonsOf, type SignLesson } from '@/data/sign-language';
import { lessonSheet, MIXED_SIZE, mixedSheet, spellingSheet } from '@/data/sign-practice';
import { DEAFNESS, exerciseQuestions, factCount, factQuestions, mixedPictureQuestions, pictureQuestions, sentenceCount, sentenceQuestions, signRows } from '@/data/sign-questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/sign-language?semester=1|2[&lesson=gsl-01] — Ghanaian Sign Language, HB1 (data/sign-language.ts):
// a list of video lessons; the open one shows its video, the signs it teaches, its questions
// (data/sign-questions.ts), its practice sheets (data/sign-practice.ts) and "I have learned these signs".
// At the end, signs from the lessons done, mixed together.
export default function SignLanguageRoute() {
  const params = useLocalSearchParams<{ semester?: string | string[]; lesson?: string | string[] }>();
  const lesson = signLesson(param(params.lesson));
  const semester = lesson?.semester ?? (param(params.semester) === '2' ? 2 : 1);
  // The page stays mounted between visits: a new link starts it afresh.
  return <SignLanguageScreen key={`${semester}:${lesson?.id ?? ''}`} semester={semester} first={lesson?.id ?? null} />;
}

function SignLanguageScreen({ semester, first }: { semester: 1 | 2; first: string | null }) {
  const styles = useThemedStyles(createStyles);
  const progress = useProgress();
  const [openId, setOpenId] = useState<string | null>(first);
  const lessons = signLessonsOf(semester);
  const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const finished = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id));
  const mixed = mixedSheet(finished);
  const drawn = finished.filter((lesson) => lesson.part === 'Lessons' && signRows(lesson.id).length).map((lesson) => lesson.id);
  const parts = [...new Set(lessons.map((lesson) => lesson.part))];

  return (
    <Screen width="content">
      <BackLink fallback={routes.learn()} />
      <Card style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Ghanaian Sign Language</Text>
          <Pill label={`HB1 · Semester ${semester}`} tone="primary" />
        </View>
        <Text style={styles.text}>Watch, copy each sign, then sign it back without looking.</Text>
        <View style={styles.progressRow}>
          <ProgressBar value={done / lessons.length} height={6} style={styles.flex} label="Sign language lessons completed" />
          <Text style={styles.meta}>{done}/{lessons.length} lessons</Text>
        </View>
        <Interactive onPress={() => void Linking.openURL(SIGN_LANGUAGE_CHANNEL.url).catch(() => {})} accessibilityRole="link">
          <Text style={styles.link}>Videos by {SIGN_LANGUAGE_CHANNEL.teacher}, {SIGN_LANGUAGE_CHANNEL.name} on YouTube</Text>
        </Interactive>
      </Card>
      {semester === 1 ? (
        <View style={styles.part}>
          <SectionHeader title="Deafness and sign language" />
          <Card style={styles.header}>
            <Text style={styles.text}>Hearing, hearing loss, Deaf culture and the story of sign language in Ghana.</Text>
            <Tools tools={[{ id: 'facts', label: `Answer ${factCount(DEAFNESS)} questions`, open: (close) => <SignQuiz make={() => factQuestions(DEAFNESS)} onClose={close} /> }]} />
          </Card>
        </View>
      ) : null}
      {parts.map((part) => (
        <View key={part} style={styles.part}>
          <SectionHeader title={part} />
          {lessons.filter((lesson) => lesson.part === part).map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              open={openId === lesson.id}
              done={progress.completedLessons.includes(lesson.id)}
              onToggle={() => setOpenId(openId === lesson.id ? null : lesson.id)}
              onNext={() => setOpenId(lessons[lessons.indexOf(lesson) + 1]?.id ?? null)}
              last={lesson === lessons[lessons.length - 1]}
            />
          ))}
        </View>
      ))}
      <View style={styles.part}>
        <SectionHeader title="Mixed practice" />
        {mixed || drawn.length ? (
          <Tools tools={[
            ...(drawn.length ? [{ id: 'pictures', label: 'Name the signs, mixed', open: (close: () => void) => <SignQuiz make={() => mixedPictureQuestions(drawn)} onClose={close} /> }] : []),
            ...(mixed ? [{ id: 'sheet', label: `Practise ${Math.min(MIXED_SIZE, mixed.items.length)} signs`, open: (close: () => void) => <SignPractice sheet={mixed} size={MIXED_SIZE} onClose={close} /> }] : []),
          ]} />
        ) : <Text style={styles.text}>Finish a lesson, then practise its signs here mixed with the others.</Text>}
      </View>
      {semester === 1 ? <Button label="Go on to Lessons 11 to 20" variant="secondary" style={styles.more} onPress={() => router.push(routes.signLanguage(2))} /> : null}
    </Screen>
  );
}

type Tool = { id: string; label: string; open: (close: () => void) => ReactNode };

/** The ways to practise, as buttons; the one that is open takes their place. */
function Tools({ tools }: { tools: readonly Tool[] }) {
  const styles = useThemedStyles(createStyles);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = tools.find((tool) => tool.id === openId);
  if (open) return <>{open.open(() => setOpenId(null))}</>;
  return (
    <View style={styles.actions}>
      {tools.map((tool, index) => <Button key={tool.id} label={tool.label} size="sm" variant={index ? 'secondary' : 'primary'} onPress={() => setOpenId(tool.id)} />)}
    </View>
  );
}

/** What a lesson can be practised with: only what the course book and the video give for it. */
function lessonTools(lesson: SignLesson): Tool[] {
  const { id } = lesson;
  const pictures = signRows(id).length;
  const exercise = exerciseQuestions(id).length;
  const sheet = lessonSheet(lesson);
  const spelling = spellingSheet(lesson);
  const tools: (Tool | false | null)[] = [
    exercise > 0 && { id: 'exercise', label: `Answer the ${exercise} questions`, open: (close) => <SignQuiz make={() => exerciseQuestions(id)} onClose={close} /> },
    pictures > 0 && { id: 'pictures', label: `What is being signed? · ${pictures} pictures`, open: (close) => <SignQuiz make={() => pictureQuestions(id)} onClose={close} /> },
    pictures > 0 && { id: 'look', label: 'Look at the signs', open: (close) => <SignGallery lessonId={id} onClose={close} /> },
    sentenceCount(id) > 0 && { id: 'sentences', label: `Read ${sentenceCount(id)} signed sentences`, open: (close) => <SignQuiz make={() => sentenceQuestions(id)} onClose={close} /> },
    factCount(id) > 0 && { id: 'facts', label: factCount(id) === 1 ? 'One quick question' : `${factCount(id)} quick questions`, open: (close) => <SignQuiz make={() => factQuestions(id)} onClose={close} /> },
    sheet && { id: 'sheet', label: `Practice sheet · ${sheet.items.length} signs`, open: (close) => <SignPractice sheet={sheet} onClose={close} /> },
    spelling && { id: 'spelling', label: `Finger-spell ${spelling.items.length} words`, open: (close) => <SignPractice sheet={spelling} onClose={close} /> },
  ];
  return tools.filter((tool): tool is Tool => Boolean(tool));
}

function LessonCard({ lesson, open, done, last, onToggle, onNext }: { lesson: SignLesson; open: boolean; done: boolean; last: boolean; onToggle: () => void; onNext: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [videoId, setVideoId] = useState(lesson.videos[0].id);
  const [saving, setSaving] = useState(false);
  const video = lesson.videos.find((item) => item.id === videoId) ?? lesson.videos[0];

  async function finish() {
    if (saving) return;
    setSaving(true);
    try {
      const xp = lessonCompletionXp(undefined);
      // HB1 lessons are recorded the same way (hb-lesson.tsx); the subject is not used for them.
      const awarded = await completeLesson(lesson.id, 'biochemistry', xp, undefined, `Sign Language: ${lesson.title}`);
      void markQuest('lesson').catch(() => undefined);
      if (awarded) setPendingXpReward({ amount: xp, message: `Lesson completed · ${lesson.title}` });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card style={styles.card}>
      <Interactive onPress={onToggle} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${lesson.title}. ${done ? 'Completed. ' : ''}${open ? 'Close' : 'Open the video'}`} style={({ hovered }) => [styles.row, hovered && styles.hovered]}>
        <View style={[styles.mark, done && styles.markDone]}><Icon name={done ? 'check' : 'play'} size={15} color={done ? colors.background : colors.primaryText} filled={!done} /></View>
        <View style={styles.flex}>
          <Text style={styles.name}>{lesson.title}</Text>
          <Text style={styles.meta}>{lesson.videos[0].length} video</Text>
        </View>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={18} color={colors.textSecondary} />
      </Interactive>
      {open ? (
        <View style={styles.body}>
          {lesson.videos.length > 1 ? (
            <SegmentedControl label="Which video" value={video.id} onChange={setVideoId} options={lesson.videos.map((item) => ({ value: item.id, label: item.label ?? 'Lesson video' }))} />
          ) : null}
          <View style={styles.video}><YoutubePlayer id={video.id} title={`${lesson.title}, by ${SIGN_LANGUAGE_CHANNEL.name}`} /></View>
          {video.about ? <Text style={styles.text}>{video.about}</Text> : null}
          {video.words ? (
            <View style={styles.wordsBlock}>
              <Text style={styles.wordsTitle}>{video.more ? 'Some of the signs in this video' : 'Signs in this video'}</Text>
              <View style={styles.words}>{video.words.map((word) => <View key={word} style={styles.word}><Text style={styles.wordText}>{word}</Text></View>)}</View>
            </View>
          ) : null}
          {lesson.part === 'Exercises' ? <Text style={styles.text}>Play the video, stop it after each sign, and choose what was signed.</Text> : null}
          <Tools tools={lessonTools(lesson)} />
          <View style={styles.actions}>
            {done ? <Pill label="Completed" tone="success" /> : <Button label={lesson.part === 'Exercises' ? 'I have done this exercise' : 'I have learned these signs'} size="sm" variant="secondary" disabled={saving} onPress={() => void finish()} />}
            {last ? null : <Button label="Next lesson" size="sm" variant="ghost" onPress={onNext} />}
          </View>
        </View>
      ) : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    header: { gap: 12, marginTop: 8 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
    title: { ...Type.title1, color: colors.text },
    text: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    meta: { fontSize: 12.5, color: colors.textSecondary },
    link: { fontSize: 13, fontWeight: '600', color: colors.primaryText },
    part: { gap: 10, marginTop: 22 },
    card: { padding: 0, overflow: 'hidden' },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
    hovered: { backgroundColor: colors.surfaceMuted },
    mark: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    markDone: { backgroundColor: colors.success },
    name: { ...Type.headline, color: colors.text },
    body: { gap: 14, padding: 14, paddingTop: 4 },
    // The whole video fits a laptop's window.
    video: { width: '100%', maxWidth: 860 },
    more: { marginTop: 20 },
    wordsBlock: { gap: 8 },
    wordsTitle: { fontSize: 13.5, fontWeight: '700', color: colors.text },
    words: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    word: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.surfaceMuted },
    wordText: { fontSize: 13, color: colors.text },
    actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  });
}
