// LAMLA mode: last-minute revision, for one lesson or a whole topic (data/learning/lamla.ts). Each
// section is read first (a short explanation and the lines that matter), then tested: the same lines
// hide their answers until tapped. Sections asked most in past questions come first; then the common
// confusions and five past questions.
import { router } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { TopicGlyph } from '@/components/learning/glyphs';
import { LessonTable } from '@/components/learning/legacy-blocks';
import { MarkedText } from '@/components/learning/marked-text';
import { BackLink, Breadcrumbs } from '@/components/learning/nav-bits';
import { Hb2QuestionRound } from '@/components/learning/question-round';
import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { getLessonPastQuestions, getLessonQuestions } from '@/data/curriculum';
import { buildLamla, type Lamla, lamlaSourceOf } from '@/data/learning/lamla';
import { stripMarks } from '@/data/lesson-marks';
import type { Question } from '@/data/questions';
import { questionText } from '@/data/learning/section-match';
import type { Lesson, Topic } from '@/data/lesson-types';
import { pastCourseForSubject } from '@/data/past-question-topics';
import { usePastQuestions } from '@/data/past-questions';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

/** LAMLA mode for any lesson. `round` ends it (five past questions). */
export function LamlaView({ lamla, round }: { lamla: Lamla; round?: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const [testing, setTesting] = useState<ReadonlySet<number>>(new Set());

  /** Starts (or leaves) a section's test; a new test starts with everything covered again. */
  const test = (index: number, on: boolean) => {
    setTesting((current) => {
      const next = new Set(current);
      if (on) next.add(index);
      else next.delete(index);
      return next;
    });
    setOpen((current) => new Set([...current].filter((key) => !key.startsWith(`${index}:`))));
  };

  return (
    <View style={styles.container}>
      <Card tone="primary" style={styles.intro}>
        <Text style={styles.kicker}>LAMLA MODE</Text>
        {lamla.about ? <Text style={styles.pointText}>{lamla.about}</Text> : null}
        <Text style={styles.introText}>Haven’t read this yet? That’s fine. Read a part, then tap “Now test me” and say the missing words.</Text>
      </Card>

      {lamla.sections.map((section) => (
        <Card key={section.index} style={styles.group}>
          <Text style={styles.groupTitle} accessibilityRole="header">{section.title}</Text>
          {section.asked > 0 ? <Pill label={`${section.asked} past question${section.asked === 1 ? '' : 's'}`} tone="primary" /> : null}

          {!testing.has(section.index) ? (
            <>
              <Text style={styles.kicker}>1 · READ</Text>
              {section.intro.map((line, i) => <MarkedText key={i} text={line} style={styles.pointText} />)}
              {section.points.map((point, i) => (
                <View key={i} style={styles.line}>
                  <Text style={styles.bullet}>•</Text>
                  <View style={styles.flex}>
                    <MarkedText text={point.full} style={styles.pointText} />
                    {point.why ? <Text style={styles.why}>Why: {point.why}</Text> : null}
                  </View>
                </View>
              ))}
              {section.tables.map((table, i) => <LessonTable key={i} head={table.head} rows={table.rows} />)}
              {section.points.length ? <Button label="Now test me" onPress={() => test(section.index, true)} /> : null}
            </>
          ) : (
            <>
              <Text style={styles.kicker}>2 · SAY IT, THEN TAP</Text>
              {section.points.map((point, i) => {
                const key = `${section.index}:${i}`;
                const shown = open.has(key);
                return (
                  <Interactive
                    key={key}
                    onPress={() => setOpen((current) => new Set(current).add(key))}
                    accessibilityRole="button"
                    accessibilityLabel={shown ? stripMarks(point.full) : `${point.front}. Shows the answer.`}
                    style={[styles.point, shown && styles.pointShown]}
                  >
                    {shown ? (
                      <>
                        <Text style={styles.answer}>{point.answers.join('  ·  ')}</Text>
                        <MarkedText text={point.full} style={styles.pointText} />
                      </>
                    ) : (
                      <Text style={styles.pointText}>{point.front}</Text>
                    )}
                  </Interactive>
                );
              })}
              <Button label="Read it again" variant="secondary" size="sm" onPress={() => test(section.index, false)} />
            </>
          )}
        </Card>
      ))}

      {lamla.confusions.length ? (
        <Card style={styles.group}>
          <Text style={styles.groupTitle}>Don’t confuse these</Text>
          {lamla.confusions.map((item, i) => (
            <View key={i} style={styles.confusion}>
              <Text style={styles.wrong}>✗ {item.confusion}</Text>
              <Text style={styles.pointText}>✓ {item.clarification}</Text>
            </View>
          ))}
        </Card>
      ) : null}

      {round}
    </View>
  );
}

/** The short right answers of some questions: words worth covering. */
export const shortAnswers = (questions: readonly Question[]) =>
  questions.flatMap((question) => (question.type === 'choice' ? [question.options[question.answer]] : question.type === 'type' ? [question.accept[0]] : []));

/** One HB2 lesson in LAMLA mode. `round`: end with five past questions. */
export function LamlaLesson({ lesson, round = true }: { lesson: Lesson; round?: boolean }) {
  // The past questions about this lesson (once their course has loaded) decide the order.
  const past = getLessonPastQuestions(lesson.id);
  const lamla = buildLamla(lamlaSourceOf(lesson), past.map(questionText), shortAnswers([...getLessonQuestions(lesson.id), ...past]));
  return <LamlaView lamla={lamla} round={round ? <Hb2QuestionRound lessonIds={[lesson.id]} /> : null} />;
}

/** Compact entry point on the topic page; keeps the lesson list visible. */
export function TopicSummaryLink({ topic }: { topic: Topic }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Card style={styles.topicCard} tone="primary">
      <View style={styles.topicHeader}>
        <View style={styles.flex}>
          <Text style={styles.kicker}>SHORT ON TIME?</Text>
          <Text style={styles.topicTitle}>LAMLA mode</Text>
        </View>
        <Pill label={`${topic.lessons.length} lessons`} />
      </View>
      <Text style={styles.topicDescription}>Last-minute revision of the whole topic: read each part, test yourself on it, then five past questions.</Text>
      <Button label="Open LAMLA mode" trailing="chevronRight" onPress={() => router.push(routes.topicSummary(topic.id))} />
    </Card>
  );
}

/** A whole topic in LAMLA mode: a lesson opens when tapped, then five past questions from the topic. */
export function TopicSummaryPage({ topic }: { topic: Topic }) {
  const styles = useThemedStyles(createStyles);
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  usePastQuestions([pastCourseForSubject(topic.subject)]);
  return (
    <Screen width="content">
      <BackLink fallback={routes.topic(topic.id)} />
      <Breadcrumbs items={[{ label: 'Study', href: routes.learn() }, { label: topic.title, href: routes.topic(topic.id) }, { label: 'LAMLA mode' }]} style={styles.crumbs} />

      <Card tone="primary" style={styles.hero}>
        <View style={styles.heroTop}>
          <TopicGlyph title={topic.title} subject={topic.subject} size={48} />
          <View style={styles.flex}>
            <Text style={styles.kicker}>LAMLA MODE</Text>
            <Text style={styles.heroTitle} accessibilityRole="header">{topic.title}</Text>
          </View>
        </View>
        <Text style={styles.heroDescription}>Last-minute revision. Open a lesson, read each part, then test yourself on it. Finish with five past questions at the bottom.</Text>
        <Pill label={`${topic.lessons.length} lessons`} />
      </Card>

      <View style={styles.topicLessons}>
        {topic.lessons.map((lesson, index) => {
          const open = openLesson === lesson.id;
          const asked = getLessonPastQuestions(lesson.id).length;
          return (
            <View key={lesson.id} style={styles.topicLessons}>
              <Card style={styles.topicLesson}>
                <Interactive onPress={() => setOpenLesson(open ? null : lesson.id)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.lessonHeading}>
                  <View style={styles.lessonNumber}>
                    <Text style={styles.lessonNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.flex}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                    {asked > 0 ? <Text style={styles.topicDescription}>{asked} past questions</Text> : null}
                  </View>
                  <Text style={styles.kicker}>{open ? 'CLOSE' : 'OPEN'}</Text>
                </Interactive>
              </Card>
              {open ? <LamlaLesson lesson={lesson} round={false} /> : null}
            </View>
          );
        })}
      </View>

      <Hb2QuestionRound lessonIds={topic.lessons.map((lesson) => lesson.id)} />
      <View style={styles.endCard}>
        <Button label="Back to all lessons" variant="secondary" onPress={() => router.replace(routes.topic(topic.id))} />
      </View>
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { gap: 12 },
    intro: { gap: 8, alignItems: 'flex-start' },
    kicker: { ...Type.overline, color: colors.primaryText },
    introText: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    group: { gap: 8 },
    groupTitle: { ...Type.title3, color: colors.text },
    line: { flexDirection: 'row', gap: 8 },
    bullet: { fontSize: 15, lineHeight: 22, color: colors.primaryText },
    point: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, gap: 6 },
    pointShown: { backgroundColor: colors.surfaceMuted },
    pointText: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: 0 },
    answer: { fontSize: 15, fontWeight: '800', color: colors.primaryText },
    why: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    confusion: { gap: 3, paddingVertical: 4 },
    wrong: { fontSize: 14, lineHeight: 20, color: colors.error, fontWeight: '600' },
    topicCard: { gap: 12, marginBottom: 20 },
    topicHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    flex: { flex: 1, minWidth: 0 },
    topicTitle: { ...Type.title2, color: colors.text, marginTop: 2 },
    topicDescription: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    crumbs: { marginBottom: 14 },
    hero: { gap: 14, marginBottom: 18, padding: 20 },
    heroTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    heroTitle: { ...Type.title1, color: colors.text, marginTop: 2 },
    heroDescription: { fontSize: 15, lineHeight: 24, color: colors.textSecondary },
    topicLessons: { gap: 12, marginBottom: 2 },
    topicLesson: { padding: 14 },
    lessonHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    lessonNumber: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    lessonNumberText: { fontSize: 14, fontWeight: '800', color: colors.primaryText },
    lessonTitle: { fontSize: 16, lineHeight: 22, fontWeight: '800', color: colors.text },
    endCard: { marginTop: 14, marginBottom: 18, alignItems: 'flex-start' },
  });
}
