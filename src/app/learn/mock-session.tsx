import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, StyleSheet, View } from 'react-native';

import { type SessionProgress, type SessionResult, QuestionSession } from '@/components/learning/question-session';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { submitQuiz } from '@/data/learning/actions';
import type { QuizDraft } from '@/data/quiz-drafts';
import { recordQuizAttempt, type QuizAttempt } from '@/data/quiz-history';
import { isAnswerComplete, isAnswerCorrect } from '@/data/questions';
import { createLearningRecordId } from '@/data/learning-sync';
import { claimScheduledMockAttempt, getScheduledMockAttempt, saveScheduledMockAttempt, submitScheduledMockAttempt } from '@/data/scheduled-mock-api';
import { mockAttemptKey, mockWindowState, SCHEDULED_MOCKS } from '@/data/mock-exams/scheduled-mocks';
import { routes } from '@/lib/routes';
import { useThemedStyles } from '@/hooks/use-theme';

const exitWarning = {
  title: 'Leave and submit this mock?',
  body: 'This exercise simulates how online exams are conducted at KNUST. Leaving now submits the answers saved so far and uses your one attempt. Correct answers are shown only after submission. For more practice, find questions in Apex High Yield or try the follow-up quiz when it is available without a timer.',
  confirmLabel: 'Submit and leave',
};

export default function MockSessionScreen() {
  const params = useLocalSearchParams<{ mock?: string | string[] }>();
  const mock = SCHEDULED_MOCKS.find((item) => item.id === (Array.isArray(params.mock) ? params.mock[0] : params.mock));
  const styles = useThemedStyles(createStyles);
  const [saved, setSaved] = useState<QuizDraft | null>(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [progress, setProgress] = useState<SessionProgress | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const allowNavigation = useRef(false);
  const [exitRequest, setExitRequest] = useState(0);
  useEffect(() => {
    if (!progress || saved?.mockEvent?.status !== 'started') return;
    const back = () => { setExitRequest((count) => count + 1); return true; };
    const subscription = BackHandler.addEventListener('hardwareBackPress', back);
    if (typeof window !== 'undefined') {
      const onPopState = () => {
        if (allowNavigation.current) return;
        setExitRequest((count) => count + 1);
        window.history.pushState({ scheduledMock: true }, '', window.location.href);
      };
      window.history.pushState({ scheduledMock: true }, '', window.location.href);
      window.addEventListener('popstate', onPopState);
      return () => { subscription.remove(); window.removeEventListener('popstate', onPopState); };
    }
    return () => subscription.remove();
  }, [Boolean(progress), saved?.mockEvent?.status]);

  useEffect(() => {
    if (!mock) { setLoading(false); return; }
    let live = true;
    getScheduledMockAttempt(mock.id).then((draft) => {
      if (!live) return;
      setSaved(draft);
      if (draft?.mockEvent?.status === 'started') {
        const at = draft.mockEvent.startedAt;
        const elapsed = Math.max(draft.elapsed ?? 0, Math.floor((Date.now() - at) / 1000));
        setStartedAt(at);
        setProgress({ index: draft.index, answers: draft.answers as SessionProgress['answers'], checked: draft.checked, skipped: draft.skipped, recorded: draft.recorded, timedOut: draft.timedOut, elapsed, confidence: draft.confidence });
      }
    }).catch(() => setError('We could not load your saved mock. Check your connection and try again.')).finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [mock?.id]);

  async function start() {
    if (!mock || starting || progress) return;
    if (mockWindowState(mock) !== 'open') { setError('This mock is not open yet.'); return; }
    setStarting(true); setError(null);
    const at = Date.now();
    const next: QuizDraft = {
      key: mockAttemptKey(mock.id), lessonId: null, title: mock.title,
      query: `mock=${encodeURIComponent(mock.id)}`, path: '/learn/mock-session',
      seed: `${mock.id}:${at}`, mode: 'submit', itemIds: mock.questions.map((q) => q.id),
      index: 0, answers: {}, checked: [], skipped: [], recorded: [], timedOut: [], elapsed: 0,
      savedAt: at, mockEvent: { status: 'started', startedAt: at },
    };
    try {
      const claimed = await claimScheduledMockAttempt(next);
      if (!claimed) {
        const existing = await getScheduledMockAttempt(mock.id).catch(() => null);
        setSaved(existing);
        if (existing?.mockEvent?.status === 'started') {
          setStartedAt(existing.mockEvent.startedAt);
          const elapsed = Math.max(existing.elapsed ?? 0, Math.floor((Date.now() - existing.mockEvent.startedAt) / 1000));
          setProgress({ index: existing.index, answers: existing.answers as SessionProgress['answers'], checked: existing.checked, skipped: existing.skipped, recorded: existing.recorded, timedOut: existing.timedOut, elapsed, confidence: existing.confidence });
        } else setError('This attempt has already been started or submitted on another device.');
        setStarting(false);
        return;
      }
      setSaved(claimed); setStartedAt(claimed.mockEvent!.startedAt);
      setProgress({ index: 0, answers: {}, checked: [], skipped: [], recorded: [], timedOut: [], elapsed: 0, confidence: {} });
    } catch (problem) {
      console.warn('Could not reserve scheduled mock:', problem);
      setError(reservationErrorMessage(problem));
    }
    setStarting(false);
  }

  function saveProgress(next: SessionProgress) {
    setProgress(next);
    if (!mock || !saved?.mockEvent || saved.mockEvent.status !== 'started') return;
    const elapsed = Math.floor((Date.now() - saved.mockEvent.startedAt) / 1000);
    const draft: QuizDraft = { ...saved, ...next, elapsed, savedAt: Date.now(), mockEvent: saved.mockEvent };
    setSaved(draft);
    saveQueue.current = saveQueue.current.then(() => saveScheduledMockAttempt(draft)).catch((problem) => {
      console.warn('Could not save mock progress:', problem);
    });
  }

  async function submit(result: SessionResult) {
    if (!mock || !saved?.mockEvent || saved.mockEvent.status !== 'started') return;
    try {
      const attemptId = saved.mockEvent.attemptId ?? createLearningRecordId();
      const submitting: QuizDraft = { ...saved, mockEvent: { ...saved.mockEvent, attemptId } };
      setSaved(submitting);
      const courseId = mock.id.startsWith('genetics') ? 'medgen' : mock.id.startsWith('commskills') ? 'commskills' : 'algebra';
      let attempt: QuizAttempt;
      try {
        const outcome = await submitQuiz({
          kind: 'practice', mode: 'practice', sessionId: `scheduled-mock:${mock.id}:${saved.mockEvent.startedAt}`,
          attemptId, awardRewards: false, courseId,
          questions: mock.questions, answers: result.answers, recordedIds: result.recordedIds,
          timeSeconds: Math.floor((Date.now() - saved.mockEvent.startedAt) / 1000),
          feedbackMode: 'timed', practice: true,
        });
        attempt = outcome.attempt;
      } catch (problem) {
        // Learning-history or reward sync must not prevent the exam from being handed in.
        console.warn('Could not sync scheduled mock to learning history; saving its local result:', problem);
        const answered = mock.questions.filter((question) => isAnswerComplete(question, result.answers[question.id]));
        const correct = answered.filter((question) => isAnswerCorrect(question, result.answers[question.id]));
        const wrong = answered.filter((question) => !isAnswerCorrect(question, result.answers[question.id]));
        attempt = await recordQuizAttempt({
          id: attemptId, kind: 'practice', lessonId: '', topicId: '', courseId,
          score: correct.length, total: mock.questions.length, answered: answered.length,
          percentage: mock.questions.length ? Math.round((correct.length / mock.questions.length) * 100) : 0,
          timeSeconds: result.timeSeconds,
          wrongConcepts: [...new Set(wrong.map((question) => question.concept))],
          wrongQuestionIds: wrong.map((question) => question.id), questionIds: mock.questions.map((question) => question.id),
          answers: result.answers, confidence: result.confidence, feedbackMode: 'timed', practice: true,
          xp: { net: 0, lines: [] }, questions: mock.questions,
        });
      }
      const done: QuizDraft = { ...submitting, answers: result.answers, elapsed: result.timeSeconds, savedAt: Date.now(), mockEvent: { status: 'submitted', startedAt: saved.mockEvent.startedAt, attemptId: attempt.id, score: attempt.score } };
      const stored = await submitScheduledMockAttempt(done);
      setSaved(stored ?? done);
      allowNavigation.current = true;
      router.replace(routes.results(stored?.mockEvent?.attemptId ?? attempt.id));
    } catch (problem) {
      console.warn('Could not submit scheduled mock:', problem);
      setError('Your saved answers are safe. We could not submit the mock yet; stay on this page and try again.');
      throw problem;
    }
  }

  if (!mock) return <Screen width="learning"><Text style={styles.title}>Mock not found</Text><Button label="View scheduled mocks" onPress={() => router.replace(routes.scheduledMocks())} /></Screen>;
  if (loading) return <Screen width="learning"><ActivityIndicator /><Text style={styles.muted}>Loading your mock…</Text></Screen>;
  if (saved?.mockEvent?.status === 'submitted') return (
    <Screen width="learning"><Card style={styles.card}><Text style={styles.title}>Attempt already used</Text><Text style={styles.muted}>This mock allows one attempt per student.</Text>{saved.mockEvent.attemptId ? <Button label="Review your result" onPress={() => router.replace(routes.results(saved.mockEvent!.attemptId!))} /> : null}<Button label="Back to mocks" variant="secondary" onPress={() => router.replace(routes.scheduledMocks())} /></Card></Screen>
  );

  if (!progress) {
    const state = mockWindowState(mock);
    return (
      <Screen width="learning">
        <Card style={styles.card}>
          <Text style={styles.title}>{mock.title}</Text>
          <Text style={styles.muted}>{mock.course} · {mock.questions.length} questions · {Math.floor(mock.seconds / 60)} minutes</Text>
          <Text style={styles.muted}>Answers save as you go. You will see the correct answers after you submit or the timer runs out.</Text>
          {mock.preview ? <Text style={styles.muted}>This is a one-time test mock to check the exam flow.</Text> : null}
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button label={state === 'open' ? 'Start my one attempt' : state === 'upcoming' ? 'This mock is not open yet' : 'This mock is closed'} disabled={state !== 'open' || starting} loading={starting} onPress={() => void start()} />
          <Button label="Back to scheduled mocks" variant="secondary" onPress={() => router.replace(routes.scheduledMocks())} />
        </Card>
      </Screen>
    );
  }

  return (
    <QuestionSession
      key={`${mock.id}:${startedAt}`}
      items={mock.questions.map((question) => ({ question }))}
      mode="submit"
      attemptMode="practice"
      sessionId={`scheduled-mock:${mock.id}:${startedAt}`}
      seed={`${mock.id}:${startedAt}`}
      initial={progress}
      onProgress={saveProgress}
      onSubmit={submit}
      onSaveExit={(state) => submit({
        answers: state.answers,
        recordedIds: new Set(state.recorded),
        timeSeconds: Math.floor((Date.now() - startedAt) / 1000),
        confidence: state.confidence ?? {},
      })}
      exitWarning={exitWarning}
      exitRequest={exitRequest}
      submitLabel="Submit mock"
      timeLimitSeconds={mock.seconds}
      bestEffortAiOnSubmit
      header={<View style={styles.header}><Text style={styles.title}>{mock.title}</Text><Text style={styles.muted}>KNUST-style online exam practice · answers at the end</Text>{error ? <Text style={styles.error}>{error}</Text> : null}</View>}
    />
  );
}

function reservationErrorMessage(problem: unknown) {
  const error = problem as { code?: unknown; message?: unknown } | null;
  const code = String(error?.code ?? '').toLowerCase();
  if (code.includes('permission-denied')) {
    return 'The mock could not be reserved because the database rejected the request. Please send this message to the app administrator.';
  }
  if (code.includes('unauthenticated')) {
    return 'Your sign-in expired before the attempt could be reserved. Sign in again, then retry.';
  }
  if (code.includes('resource-exhausted') || /quota exceeded|resource_exhausted|429/i.test(String(error?.message ?? ''))) {
    return 'The learning database has reached its current quota, so it could not reserve your attempt. Please try again later.';
  }
  if (code.includes('unavailable') || code.includes('deadline-exceeded')) {
    return 'The learning database is not responding yet. Your internet may be working; wait a moment and retry.';
  }
  const detail = code || (typeof error?.message === 'string' ? error.message : 'unknown error');
  return `We could not reserve your attempt (${detail}). Please retry or send this message to the app administrator.`;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 12 },
    header: { gap: 6, marginBottom: 12 },
    title: { fontSize: 22, lineHeight: 28, fontWeight: '800', color: colors.text },
    muted: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    error: { color: colors.error, fontSize: 13, lineHeight: 19 },
  });
}
