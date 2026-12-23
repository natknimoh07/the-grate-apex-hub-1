// A short round on one lesson (or topic): five past exam questions, one at a time, then what was missed
// and which reading sections to go back to. Ends "Learn by answering" and LAMLA mode, in HB1 and HB2.
// Past questions come first; where there are fewer than five, the lesson's own quiz questions fill the
// round (and the heading says so).
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { QuestionCard } from '@/components/question-card';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { isWeb } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import { findLesson, getLessonPastQuestions, getLessonQuestions } from '@/data/curriculum';
import { hb2LessonById } from '@/data/hb2-study';
import { recordAnswer } from '@/data/learning/actions';
import { questionText, sectionMatcher } from '@/data/learning/section-match';
import { seededShuffle } from '@/data/learning/selection';
import { type Answer, isAnswerComplete, isAnswerCorrect, type Question } from '@/data/questions';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const ROUND = 5;

/** A reading section to go back to. */
export type RoundSection = { key: string; title: string; open: () => void };

function pick(past: readonly Question[], own: readonly Question[], seed: string): Question[] {
  const first = seededShuffle(past, seed).slice(0, ROUND);
  return [...first, ...seededShuffle(own, seed).slice(0, ROUND - first.length)];
}

/** The round for HB2 lessons, from the curriculum. */
export function Hb2QuestionRound({ lessonIds }: { lessonIds: readonly string[] }) {
  function sectionOf(item: Question): RoundSection | null {
    const lesson = findLesson(item.lessonId)?.lesson ?? findLesson(lessonIds.find((id) => getLessonPastQuestions(id).some((q) => q.id === item.id)))?.lesson;
    if (!lesson?.chunks.length) return null;
    const section = sectionMatcher(lesson.chunks).best(questionText(item)).index;
    const open = () => router.push(hb2LessonById(lesson.id) ? routes.legacyLesson(lesson.id, section + 1) : routes.lesson(lesson.id, { layer: 'read' }));
    return { key: `${lesson.id}:${section}`, title: lesson.chunks[section].title, open };
  }
  return (
    <QuestionRound
      past={lessonIds.flatMap(getLessonPastQuestions)}
      own={lessonIds.flatMap((id) => getLessonQuestions(id).filter((question) => question.usage !== 'learn' && !question.figure))}
      sectionOf={sectionOf}
    />
  );
}

export function QuestionRound({ past, own, sectionOf }: { past: readonly Question[]; own: readonly Question[]; sectionOf: (question: Question) => RoundSection | null }) {
  const styles = useThemedStyles(createStyles);
  const [run, setRun] = useState<{ seed: string; questions: Question[] } | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [missed, setMissed] = useState<Question[]>([]);
  const pastCount = past.length;
  const title = pastCount >= ROUND ? '5 past exam questions' : pastCount > 0 ? '5 exam-style questions' : '5 questions to finish';

  function start() {
    const seed = `round:${Date.now()}`;
    setRun({ seed, questions: pick(past, own, seed) });
    setIndex(0);
    setAnswer(undefined);
    setRevealed(false);
    setMissed([]);
  }

  if (!run) {
    return (
      <Card tone="primary" style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>
          {pastCount > 0 ? 'See how the exam asks this. ' : 'Check what stuck. '}At the end you are told which sections to read again.
        </Text>
        <Button label="Start the questions" onPress={start} />
      </Card>
    );
  }

  const question = run.questions[index];
  if (!question) {
    // Sections to go back to, from the questions missed.
    const weak = new Map<string, RoundSection>();
    for (const item of missed) {
      const section = sectionOf(item);
      if (section) weak.set(section.key, section);
    }
    return (
      <Card style={styles.card}>
        <Text style={styles.title}>
          {run.questions.length - missed.length} of {run.questions.length} right
        </Text>
        {weak.size ? (
          <>
            <Text style={styles.body}>You missed some. Read these sections again:</Text>
            {[...weak.values()].map((item) => (
              <Button key={item.key} label={item.title} variant="secondary" trailing="→" onPress={item.open} />
            ))}
          </>
        ) : (
          <Text style={styles.body}>All correct.</Text>
        )}
        <Button label="Try five more" variant="ghost" onPress={start} />
      </Card>
    );
  }

  async function check() {
    if (revealed || !isAnswerComplete(question, answer)) return;
    setRevealed(true);
    if (!isAnswerCorrect(question, answer)) setMissed((list) => [...list, question]);
    await recordAnswer(question, answer, 'practice', run!.seed);
  }

  return (
    <View style={styles.round}>
      <Text style={styles.count}>
        Question {index + 1} of {run.questions.length}
      </Text>
      <QuestionCard
        key={question.id}
        question={question}
        value={answer}
        onChange={setAnswer}
        revealed={revealed}
        shuffleSeed={`${run.seed}:${question.id}`}
        onSubmitTyped={() => void check()}
        keyboard={isWeb}
      />
      {revealed ? (
        <Button
          label={index + 1 === run.questions.length ? 'See how I did' : 'Next question'}
          trailing="→"
          onPress={() => {
            setIndex(index + 1);
            setAnswer(undefined);
            setRevealed(false);
          }}
        />
      ) : (
        <Button label="Check" onPress={() => void check()} disabled={!isAnswerComplete(question, answer)} />
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 10, alignItems: 'flex-start' },
    round: { gap: 10 },
    title: { fontSize: 19, fontWeight: '800', color: colors.text },
    body: { fontSize: 15, lineHeight: 23, color: colors.textSecondary },
    count: { fontSize: 12, fontWeight: '700', color: colors.textTertiary },
  });
}
