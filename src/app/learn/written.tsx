import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { QuestionImage } from '@/components/learning/figure-view';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { PageHeader, Screen } from '@/components/ui/screen';
import { ProgressBar } from '@/components/ui/progress-bar';
import { InlineNotice } from '@/components/ui/state-views';
import { Text, TextInput } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { LEGACY_COURSES } from '@/data/legacy-study';
import { writtenPapers, type WrittenPaper, type WrittenQuestion } from '@/data/written-questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { gradeRecallWithAi, type RecallGrade } from '@/lib/ai-study-api';
import { param, routes } from '@/lib/routes';

type Rating = 'yes' | 'partial' | 'no';
const RATE_LABEL: Record<Rating, string> = { yes: 'Got it', partial: 'Partly', no: 'Missed it' };
const VERDICT_LABEL: Record<Rating, string> = { yes: 'Well answered', partial: 'Partly there', no: 'Not yet' };

// Written (short answer) questions from past papers. Nothing here is recorded and no XP is paid:
// write, compare with the model answer, and say how it went.
export default function WrittenQuestionsScreen() {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const courseId = param(params.course) ?? '';
  const course = LEGACY_COURSES.find((item) => item.id === courseId);
  const papers = writtenPapers(courseId);
  const [chosen, setChosen] = useState<string | null>(null);
  const styles = useThemedStyles(createStyles);
  const paper = papers.find((item) => item.id === chosen) ?? (papers.length === 1 ? papers[0] : null);
  const back = course ? routes.legacyCourse(course.id) : routes.learn();

  return (
    <Screen width="learning">
      <BackLink fallback={back} />
      <PageHeader title="Written questions" subtitle={course ? course.name : 'Past papers'} />
      {!papers.length ? (
        <Card style={styles.card}>
          <Text style={styles.body}>There are no written questions for this course yet.</Text>
        </Card>
      ) : paper ? (
        <PaperRun key={`${courseId}:${paper.id}`} paper={paper} onChooseAnother={papers.length > 1 ? () => setChosen(null) : undefined} />
      ) : (
        <View style={styles.list}>
          {papers.map((item) => (
            <Interactive key={item.id} style={styles.paperRow} onPress={() => setChosen(item.id)} accessibilityLabel={`${item.label}, ${item.questions.length} questions`}>
              <Text style={styles.question}>{item.label}</Text>
              <Text style={styles.meta}>{item.questions.length} questions{item.about ? ` · ${item.about}` : ''}</Text>
            </Interactive>
          ))}
        </View>
      )}
    </Screen>
  );
}

function PaperRun({ paper, onChooseAnother }: { paper: WrittenPaper; onChooseAnother?: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [queue, setQueue] = useState<WrittenQuestion[]>(paper.questions);
  const [index, setIndex] = useState(0);
  const [ratings, setRatings] = useState<Record<string, Rating>>({});
  const question = queue[index];

  function restart(questions: WrittenQuestion[]) {
    setQueue(questions);
    setIndex(0);
    setRatings({});
  }

  if (!question) {
    const count = (rating: Rating) => queue.filter((item) => ratings[item.id] === rating).length;
    const again = queue.filter((item) => ratings[item.id] !== 'yes');
    return (
      <Card style={styles.card}>
        <Text style={styles.question}>You have been through {queue.length === 1 ? 'the question' : `all ${queue.length} questions`}</Text>
        <Text style={styles.body}>{`${count('yes')} got it · ${count('partial')} partly · ${count('no')} missed`}</Text>
        <View style={styles.actions}>
          {again.length ? <Button label={`Try the ${again.length} again`} onPress={() => restart(again)} /> : null}
          <Button label="Start from the top" variant="secondary" onPress={() => restart(paper.questions)} />
          {onChooseAnother ? <Button label="Other papers" variant="ghost" onPress={onChooseAnother} /> : null}
        </View>
      </Card>
    );
  }

  return (
    <View style={styles.list}>
      <View style={styles.progress}>
        <Text style={styles.meta}>{`${paper.label} · question ${index + 1} of ${queue.length}`}</Text>
        <ProgressBar value={index / queue.length} height={6} label="Questions done" />
      </View>
      <QuestionView
        key={question.id}
        question={question}
        onRate={(rating) => {
          setRatings((current) => ({ ...current, [question.id]: rating }));
          setIndex((current) => current + 1);
        }}
        onPrevious={index > 0 ? () => setIndex(index - 1) : undefined}
      />
    </View>
  );
}

function QuestionView({ question, onRate, onPrevious }: { question: WrittenQuestion; onRate: (rating: Rating) => void; onPrevious?: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [typed, setTyped] = useState('');
  const [shown, setShown] = useState(false);
  const [grading, setGrading] = useState(false);
  const [grade, setGrade] = useState<RecallGrade | null>(null);
  const [gradeError, setGradeError] = useState<string | null>(null);

  async function check() {
    if (grading || !typed.trim()) return;
    setGrading(true);
    setGradeError(null);
    try {
      const points = question.answer.map((point) => `- ${point}`).join('\n');
      const result = await gradeRecallWithAi(
        { title: 'Past written question', text: `${question.story ? `${question.story}\n` : ''}${question.q}\n${points}${question.note ? `\n${question.note}` : ''}` },
        { prompt: `${question.q}${question.marks ? ` (${question.marks} marks)` : ''}`, model: question.answer, answer: typed.trim() }
      );
      setGrade(result);
      setShown(true);
    } catch (error) {
      setGradeError(error instanceof Error ? error.message : 'The AI could not mark that right now.');
    } finally {
      setGrading(false);
    }
  }

  return (
    <Card style={styles.card}>
      {question.story ? (
        <View style={styles.block}>
          <Text style={styles.heading}>The case</Text>
          <Text style={styles.body}>{question.story}</Text>
        </View>
      ) : null}
      <Text style={styles.question}>{question.q}</Text>
      {question.img ? <QuestionImage src={question.img} /> : null}
      {question.marks ? <Text style={styles.meta}>{`${question.marks} mark${question.marks === 1 ? '' : 's'}`}</Text> : null}
      <TextInput
        value={typed}
        onChangeText={setTyped}
        placeholder="Write your answer here"
        placeholderTextColor={colors.textTertiary}
        accessibilityLabel="Your answer"
        multiline
        maxLength={3000}
        editable={!grading}
        style={styles.input}
      />
      {gradeError ? <InlineNotice tone="error" message={`${gradeError} You can still compare with the model answer yourself.`} /> : null}
      {!shown ? (
        <View style={styles.actions}>
          {onPrevious ? <Button label="Previous" variant="ghost" onPress={onPrevious} /> : null}
          <Button label="Show the model answer" variant={typed.trim() ? 'secondary' : 'primary'} onPress={() => setShown(true)} disabled={grading} />
          {typed.trim() ? <Button label="Check with AI" onPress={() => void check()} loading={grading} disabled={grading} /> : null}
        </View>
      ) : (
        <>
          {grade ? (
            <View style={styles.block}>
              <Text style={styles.heading}>{`AI: ${VERDICT_LABEL[grade.verdict]}`}</Text>
              <Text style={styles.body}>{grade.feedback}</Text>
              {grade.missing.map((point) => (
                <Text key={point} style={styles.body}>{`•  ${point}`}</Text>
              ))}
              {grade.beyond ? <Text style={styles.meta}>{grade.beyond}</Text> : null}
            </View>
          ) : null}
          <View style={styles.block}>
            <Text style={styles.heading}>Model answer</Text>
            {question.answer.map((point) => (
              <Text key={point} style={styles.body}>{`•  ${point}`}</Text>
            ))}
            {question.note ? <Text style={styles.meta}>{question.note}</Text> : null}
          </View>
          <Text style={styles.heading}>How did you do?</Text>
          <View style={styles.actions}>
            {(['yes', 'partial', 'no'] as const).map((rating) => (
              <Button key={rating} label={RATE_LABEL[rating]} variant={grade?.verdict === rating ? 'primary' : 'secondary'} onPress={() => onRate(rating)} />
            ))}
          </View>
        </>
      )}
    </Card>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    list: { gap: 12 },
    progress: { gap: 6 },
    card: { gap: 10 },
    paperRow: { gap: 4, padding: 16, borderWidth: 1, borderColor: colors.border, borderRadius: 16, backgroundColor: colors.surface },
    question: { ...Type.headline, color: colors.text },
    heading: { ...Type.headline, fontSize: 15, color: colors.text },
    body: { ...Type.body, color: colors.text },
    meta: { ...Type.caption, color: colors.textSecondary },
    block: { gap: 6, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14 },
    input: { minHeight: 110, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: 12, backgroundColor: colors.surfaceSunken, padding: 12, color: colors.text, fontSize: 15.5, lineHeight: 22, textAlignVertical: 'top' },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  });
