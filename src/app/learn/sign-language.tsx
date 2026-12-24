import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { SignPractice } from '@/components/learning/sign-practice';
import { SignQuiz } from '@/components/learning/sign-quiz';
import { Tools } from '@/components/learning/sign-tools';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { useProgress } from '@/data/progress';
import { SIGN_LANGUAGE_CHANNEL, signLesson, signLessonsOf, type SignLesson } from '@/data/sign-language';
import { MIXED_SIZE, mixedSheet } from '@/data/sign-practice';
import { DEAFNESS, factCount, factQuestions, mixedPictureQuestions, signRows } from '@/data/sign-questions';
import { usePagePart } from '@/hooks/use-page-part';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/sign-language?semester=1|2 — Ghanaian Sign Language, HB1 (data/sign-language.ts): the lessons of
// a semester, each opening its own page (learn/sign-lesson.tsx), and signs from the lessons done, mixed.
// Older links with &lesson=gsl-01 go to that lesson's page.
export default function SignLanguageRoute() {
  const lesson = signLesson(param(useLocalSearchParams<{ lesson?: string | string[] }>().lesson));
  return lesson ? <Redirect href={routes.signLesson(lesson.id)} /> : <SignLanguageScreen />;
}

function SignLanguageScreen() {
  const styles = useThemedStyles(createStyles);
  const progress = useProgress();
  const [part, setPart] = usePagePart('semester', ['1', '2'] as const, '1');
  const lessons = signLessonsOf(part === '2' ? 2 : 1);
  const finished = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id));
  const next = lessons.find((lesson) => !finished.includes(lesson));
  const mixed = mixedSheet(finished);
  const drawn = finished.filter((lesson) => lesson.part === 'Lessons' && signRows(lesson.id).length).map((lesson) => lesson.id);
  const parts = [...new Set(lessons.map((lesson) => lesson.part))];

  return (
    <Screen width="content">
      <BackLink fallback={routes.learn()} />
      <Card style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Ghanaian Sign Language</Text>
        <Text style={styles.text}>Watch, copy each sign, then sign it back without looking.</Text>
        <SegmentedControl label="Semester" value={part} onChange={setPart} options={[{ value: '1', label: 'Semester 1' }, { value: '2', label: 'Semester 2' }]} />
        <View style={styles.progressRow}>
          <ProgressBar value={finished.length / lessons.length} height={6} style={styles.flex} label="Sign language lessons completed" />
          <Text style={styles.meta}>{finished.length}/{lessons.length} lessons</Text>
        </View>
        {next ? <Button label={`${finished.length ? 'Continue' : 'Start'}: ${next.title}`} trailing="→" style={styles.start} onPress={() => router.push(routes.signLesson(next.id))} /> : null}
        <Interactive onPress={() => void Linking.openURL(SIGN_LANGUAGE_CHANNEL.url).catch(() => {})} accessibilityRole="link">
          <Text style={styles.link}>Videos by {SIGN_LANGUAGE_CHANNEL.teacher}, {SIGN_LANGUAGE_CHANNEL.name} on YouTube</Text>
        </Interactive>
      </Card>
      {parts.map((name) => (
        <View key={name} style={styles.part}>
          <SectionHeader title={name} />
          <CardGrid minItemWidth={300} maxColumns={2} gap={10}>
            {lessons.filter((lesson) => lesson.part === name).map((lesson) => <LessonRow key={lesson.id} lesson={lesson} done={finished.includes(lesson)} />)}
          </CardGrid>
        </View>
      ))}
      <View key={`mixed-${part}`} style={styles.part}>
        <SectionHeader title="Mixed practice" />
        {mixed || drawn.length ? (
          <Tools tools={[
            ...(drawn.length ? [{ id: 'pictures', label: 'Name the signs, mixed', open: (close: () => void) => <SignQuiz make={() => mixedPictureQuestions(drawn)} onClose={close} /> }] : []),
            ...(mixed ? [{ id: 'sheet', label: `Practise ${Math.min(MIXED_SIZE, mixed.items.length)} signs`, open: (close: () => void) => <SignPractice sheet={mixed} size={MIXED_SIZE} onClose={close} /> }] : []),
          ]} />
        ) : <Text style={styles.text}>Finish a lesson, then practise its signs here mixed with the others.</Text>}
      </View>
      {part === '1' ? (
        <View style={styles.part}>
          <SectionHeader title="Deafness and sign language" subtitle="Hearing loss, Deaf culture and sign language in Ghana." />
          <Tools tools={[{ id: 'facts', label: `Answer ${factCount(DEAFNESS)} questions`, open: (close) => <SignQuiz make={() => factQuestions(DEAFNESS)} onClose={close} /> }]} />
        </View>
      ) : null}
    </Screen>
  );
}

function LessonRow({ lesson, done }: { lesson: SignLesson; done: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const pictures = signRows(lesson.id).length;
  return (
    <PressableCard onPress={() => router.push(routes.signLesson(lesson.id))} accessibilityRole="link" accessibilityLabel={`${lesson.title}. ${done ? 'Completed' : 'Not done yet'}`} style={styles.row}>
      <View style={[styles.mark, done && styles.markDone]}><Icon name={done ? 'check' : 'play'} size={15} color={done ? colors.background : colors.primaryText} filled={!done} /></View>
      <View style={styles.flex}>
        <Text style={styles.name} numberOfLines={2}>{lesson.title}</Text>
        <Text style={styles.meta}>{lesson.videos[0].length} video{pictures ? ` · ${pictures} pictures` : ''}</Text>
      </View>
      <Icon name="chevronRight" size={18} color={colors.textTertiary} />
    </PressableCard>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    header: { gap: 12, marginTop: 8 },
    title: { ...Type.title1, color: colors.text },
    text: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    start: { alignSelf: 'flex-start', maxWidth: '100%' },
    meta: { fontSize: 12.5, color: colors.textSecondary },
    link: { fontSize: 13, fontWeight: '600', color: colors.primaryText },
    part: { gap: 10, marginTop: 22 },
    row: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
    mark: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    markDone: { backgroundColor: colors.success },
    name: { ...Type.headline, color: colors.text },
  });
}
