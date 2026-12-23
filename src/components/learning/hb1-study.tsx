import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AiLesson } from '@/components/learning/ai-study';
import { InteractiveLayer } from '@/components/learning/interactive-layer';
import { QuestionRound, type RoundSection } from '@/components/learning/question-round';
import { LamlaView, shortAnswers } from '@/components/learning/quick-summaries';
import { Button } from '@/components/ui/button';
import { ErrorScreen, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { guidedVersion } from '@/data/guided-lesson';
import { guidedHb1, type Hb1Study, lamlaSourceHb1 } from '@/data/learning/guided-hb1';
import { openLessonSession, useLessonSessions } from '@/data/learning/lesson-sessions';
import { buildLamla } from '@/data/learning/lamla';
import { fits } from '@/data/learning/resume';
import { questionText, sectionMatcher } from '@/data/learning/section-match';
import { bankHasAll, bankQuestions, type LegacyLessonBody, type LegacyLessonMeta, lessonQuestionTest, loadLegacyBank, plainText, toQuestion } from '@/data/legacy-study';
import type { Question } from '@/data/questions';

// "Learn by answering" and LAMLA mode for an HB1 lesson (owner, 2026-12-23): built from the lesson's
// own pages and practice questions (data/learning/guided-hb1.ts). Shown as tabs on the lesson page.

/** The lesson's practice questions. `null` while loading; `failed` when the bank could not be had. */
function useLessonBank(meta: LegacyLessonMeta) {
  const [state, setState] = useState<{ questions: Question[] | null; failed: boolean }>({ questions: null, failed: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    void (async () => {
      try {
        let bank = await loadLegacyBank(meta.course);
        if (meta.qids && !bankHasAll(bank, meta.qids)) bank = await loadLegacyBank(meta.course, { fresh: true }).catch(() => bank);
        const mine = bankQuestions(bank).filter(lessonQuestionTest(meta));
        const questions = mine.map((q) => toQuestion(q, { course: meta.course, lessonId: meta.id, concept: q.t ?? '' })).filter((q) => q.type !== 'type' || q.accept[0]);
        if (live) setState({ questions, failed: false });
      } catch {
        if (live) setState({ questions: null, failed: true });
      }
    })();
    return () => { live = false; };
  }, [meta, attempt]);
  return { ...state, retry: () => { setState({ questions: null, failed: false }); setAttempt((n) => n + 1); } };
}

function study(meta: LegacyLessonMeta, body: LegacyLessonBody): Hb1Study {
  return { courseId: meta.course, lessonId: meta.id, title: meta.title, description: meta.summary, sections: body.sections, extras: body.extras };
}

function sectionOfFor(body: LegacyLessonBody, open: (section: number) => void) {
  const matcher = sectionMatcher(body.sections.map((section) => ({ title: plainText(section.title), paragraphs: [JSON.stringify(section.blocks)] })));
  return (question: Question): RoundSection => {
    const index = matcher.best(questionText(question)).index;
    return { key: String(index), title: plainText(body.sections[index].title), open: () => open(index) };
  };
}

function BankProblem({ retry }: { retry: () => void }) {
  return <ErrorScreen title="Questions not loaded" message="This lesson’s questions could not be loaded. Check your internet and try again; your place is kept." primary={{ label: 'Try again', onPress: retry }} />;
}

type Props = { meta: LegacyLessonMeta; body: LegacyLessonBody; onOpenSection: (section: number) => void };

export function Hb1Learn({ meta, body, aiLesson, completed, completing, onComplete, onRead, onLamla, onOpenSection }: Props & {
  aiLesson: AiLesson | null;
  completed: boolean;
  completing: boolean;
  onComplete: () => void;
  onRead: () => void;
  onLamla: () => void;
}) {
  const { questions, failed, retry } = useLessonBank(meta);
  const guided = useMemo(() => (questions ? guidedHb1(study(meta, body), questions) : null), [meta, body, questions]);
  const sessions = useLessonSessions();
  const [problem, setProblem] = useState(false);
  const saved = sessions[meta.id];
  const session = guided && saved && (saved.phase === 'complete' || fits(saved, guided.steps)) ? saved : undefined;

  // Start, or carry on from the saved place.
  useEffect(() => {
    if (!guided) return;
    void openLessonSession(meta.id, guided.steps, guidedVersion(1)).catch(() => setProblem(true));
  }, [meta.id, guided]);

  if (failed) return <BankProblem retry={retry} />;
  if (problem) return <InlineNotice tone="error" message="Your place could not be saved on this device." />;
  if (!guided || !session || !questions) return <LoadingState label="Getting your questions…" />;

  return (
    <View style={styles.stack}>
      {session.phase === 'complete' ? (
        <Button label="Start again from part 1" variant="secondary" onPress={() => void openLessonSession(meta.id, guided.steps, guidedVersion(1), { restart: true })} />
      ) : null}
      <InteractiveLayer
        lesson={{ id: meta.id, title: meta.title, description: meta.summary }}
        session={session}
        guided={guided}
        aiLesson={aiLesson ?? undefined}
        startTerms={[]}
        gradeText={() => aiLesson?.text ?? meta.summary}
        completed={completed}
        completing={completing}
        onComplete={onComplete}
        onFinished={onRead}
        onSummary={onLamla}
        onOpenSection={onOpenSection}
        round={<QuestionRound past={questions.filter((q) => q.past)} own={questions.filter((q) => !q.past)} sectionOf={sectionOfFor(body, onOpenSection)} />}
      />
    </View>
  );
}

export function Hb1Lamla({ meta, body, onOpenSection }: Props) {
  const { questions, failed, retry } = useLessonBank(meta);
  if (failed) return <BankProblem retry={retry} />;
  if (!questions) return <LoadingState label="Getting LAMLA mode ready…" />;
  const past = questions.filter((q) => q.past);
  const lamla = buildLamla(lamlaSourceHb1(study(meta, body)), past.map(questionText), shortAnswers(questions));
  return <LamlaView lamla={lamla} round={<QuestionRound past={past} own={questions.filter((q) => !q.past)} sectionOf={sectionOfFor(body, onOpenSection)} />} />;
}

const styles = StyleSheet.create({ stack: { gap: 12 } });
