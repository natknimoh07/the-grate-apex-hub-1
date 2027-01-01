import { type ReactNode, useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Text, TextInput } from '@/components/ui/text';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { NOTE_TITLES } from '@/components/learning/reading-layer';
import { type AiLesson, ExplainSimplyButton } from '@/components/learning/ai-study';
import { FigureExplorer } from '@/components/learning/figure-view';
import { IllustrationFigure } from '@/components/learning/illustration';
import { LessonTable } from '@/components/learning/legacy-blocks';
import { WrongStatement } from '@/components/learning/wrong-statement';
import { MarkedText } from '@/components/learning/marked-text';
import { markLearnDone } from '@/data/learn-done';
import { SimulationStepView } from '@/components/learning/simulations/simulation-step';
import { ExplainPoint, PointAiContext } from '@/components/learning/explain-point';
import { LegacyBlocks } from '@/components/learning/legacy-blocks';
import { PathwaySteps } from '@/components/pathway-steps';
import { QuestionCard } from '@/components/question-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { InlineNotice } from '@/components/ui/state-views';
import { isWeb } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import type { InteractiveStep, LessonTerm } from '@/data/lesson-types';
import { recordAnswer, recordRecall } from '@/data/learning/actions';
import { type GuidedLesson, type GuidedPart, partOfStep } from '@/data/learning/guided-parts';
import { type LessonSession, saveLessonSession } from '@/data/learning/lesson-sessions';
import { type Answer, correctAnswerOf, isAnswerComplete, isAnswerCorrect, type Question } from '@/data/questions';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { gradeRecallWithAi, type RecallGrade } from '@/lib/ai-study-api';

// Layer 1 of a lesson: learn by thinking and doing.
//
// The lesson is split into short parts, one per reading section (data/learning/guided-parts.ts). The
// part list at the top lets the learner jump to any part; skipped parts are listed at the end, with
// the parts to read again and a five-question past-exam round.
//
// One step at a time. 'learn' cards teach a small piece; 'ask' steps make
// the learner retrieve / predict / reason BEFORE the explanation is shown;
// 'recall' steps ask for open recall: the learner types an answer in their own
// words, the AI marks it against the lecture slides first (api/ai.mjs mode
// 'grade'), then the learner compares it with the model answer and rates it; 'simulate' steps ask for predictions (checkpoints), then let the
// learner explore a model (components/learning/simulations/). A checkpoint missed on the first try comes back once at the end
// (spaced retrieval inside the lesson), and every answer feeds the memory
// model, so missed concepts return in Review. Progress is saved after
// every step, so leaving half-way never loses the learner's place.
//
// "Previous" looks back at earlier steps, read-only (owner's request,
// 2026-10-19): explanations and model answers are shown, nothing is answered
// or counted again, and "Next" returns to the step the learner was on, with
// anything already chosen there kept.

export function InteractiveLayer({
  lesson,
  session,
  onFinished,
  aiLesson,
  guided,
  completed,
  completing,
  onComplete,
  onSummary,
  startTerms,
  gradeText,
  onOpenSection,
  round,
  run,
}: {
  lesson: { id: string; title: string; description: string };
  session: LessonSession;
  /** Words shown with the big idea before the first step. */
  startTerms: LessonTerm[];
  /** The lesson as text, for the AI to mark a recall against. */
  gradeText: () => string;
  /** Opens a reading section (0-based). */
  onOpenSection: (section: number) => void;
  /** The past-question round shown once every part is done. */
  round: ReactNode;
  /** Set when this lesson is one of a whole topic's run (/learn/topic-learn): its end leads to the next lesson. */
  run?: { index: number; count: number; next: string | null; busy: boolean; onDone: () => void; onLater: () => void };
  /** The lesson's parts and their steps; the session's queue points into these. */
  guided: GuidedLesson;
  completed: boolean;
  completing: boolean;
  onComplete: () => void;
  /** Opens LAMLA mode (the last-minute revision view). */
  onSummary: () => void;
  onFinished: () => void;
  /** The lesson as text for the AI: adds "Explain it more simply" to the learn steps. */
  aiLesson?: AiLesson;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduceMotion = useReducedMotion();
  // Phones: the step's buttons stack full width (a row ran off the screen, hiding some).
  const narrow = useWindowDimensions().width < 520;
  const { steps, parts } = guided;
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [recallShown, setRecallShown] = useState(false);
  // A recall step: what the learner typed, and the AI's mark for it.
  const [typed, setTyped] = useState('');
  const [grade, setGrade] = useState<RecallGrade | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [simReady, setSimReady] = useState(false);
  // The earlier step the learner is looking back at (null = the current step).
  const [peek, setPeek] = useState<number | null>(null);
  const [showParts, setShowParts] = useState(false);

  const { queue, position } = session;
  const finished = position >= queue.length;
  const entry = finished ? null : queue[position];
  const step: InteractiveStep | undefined = entry ? steps[entry.step] : undefined;
  // Queue positions already passed (parts can be taken in any order).
  const done = new Set(session.done ?? Array.from({ length: position }, (_, i) => i));
  const lookingBack = peek !== null && !finished;
  const pastEntry = lookingBack ? queue[peek] : null;
  const pastStep: InteractiveStep | undefined = pastEntry ? steps[pastEntry.step] : undefined;
  const earlier = [...done].filter((p) => p < (peek ?? position)).sort((x, y) => y - x)[0];
  const previous = () => setPeek(earlier ?? peek);
  const next = () => {
    const later = [...done].filter((p) => p > (peek ?? 0)).sort((x, y) => x - y)[0];
    setPeek(later === undefined || ((peek ?? 0) < position && later >= position) ? null : later);
  };
  const sessionId = `lesson:${lesson.id}:${session.startedAt}`;
  const currentPart = entry ? partOfStep(parts, entry.step) : -1;
  const partDone = (part: GuidedPart) => Array.from({ length: part.to - part.from }, (_, i) => part.from + i).every((p) => done.has(p));
  const skipped = parts.filter((part) => !partDone(part));
  // Every part done: the lesson keeps a tick for it (data/learn-done.ts).
  const allDone = finished && queue.length > 0 && skipped.length === 0;
  useEffect(() => {
    if (allDone) void markLearnDone(lesson.id);
  }, [allDone, lesson.id]);

  function clearStep() {
    setAnswer(undefined);
    setRevealed(false);
    setRecallShown(false);
    setTyped('');
    setGrade(null);
    setGradeError(null);
    setSimReady(false);
  }

  function advance(patch: Partial<LessonSession> = {}) {
    clearStep();
    const passed = new Set(done).add(position);
    const length = (patch.queue ?? session.queue).length;
    let nextPosition = position + 1;
    while (nextPosition < length && passed.has(nextPosition)) nextPosition += 1;
    saveLessonSession({ ...session, ...patch, done: [...passed], position: nextPosition });
  }

  // A part from the list: go to its first step not yet done, or look back at it if it is finished.
  function openPart(part: GuidedPart) {
    setShowParts(false);
    for (let p = part.from; p < part.to; p += 1) {
      if (done.has(p)) continue;
      clearStep();
      setPeek(null);
      saveLessonSession({ ...session, done: [...done], position: p });
      return;
    }
    setPeek(part.from);
  }

  // A prediction in a simulation step: a first-try checkpoint (no retry
  // queue — the simulation itself shows the answer).
  async function predicted(question: Question, value: Answer) {
    const correct = isAnswerCorrect(question, value);
    await recordAnswer(question, value, 'interactive', sessionId);
    saveLessonSession({
      ...session,
      checkpoints: session.checkpoints + 1,
      firstTryCorrect: session.firstTryCorrect + (correct ? 1 : 0),
      missed: correct || session.missed.includes(question.concept) ? session.missed : [...session.missed, question.concept],
    });
  }

  async function check() {
    if (!step || step.type !== 'ask' || !entry || revealed || busy) return;
    if (!isAnswerComplete(step.question, answer)) return;
    setBusy(true);
    const correct = isAnswerCorrect(step.question, answer);
    setRevealed(true);
    await recordAnswer(step.question, answer, entry.retry ? 'interactive-retry' : 'interactive', sessionId);
    if (!entry.retry) {
      saveLessonSession({
        ...session,
        checkpoints: session.checkpoints + 1,
        firstTryCorrect: session.firstTryCorrect + (correct ? 1 : 0),
        queue: correct ? session.queue : [...session.queue, { step: entry.step, retry: true }],
        missed:
          correct || session.missed.includes(step.question.concept)
            ? session.missed
            : [...session.missed, step.question.concept],
      });
    }
    setBusy(false);
  }

  // "Check my answer": the AI marks the typed answer against the slides, then the model answer is shown.
  async function checkRecall() {
    if (!step || step.type !== 'recall' || grading || !typed.trim()) return;
    setGrading(true);
    setGradeError(null);
    try {
      const result = await gradeRecallWithAi(
        { title: lesson.title, text: gradeText() },
        { prompt: step.recall.prompt, model: step.recall.answer, answer: typed.trim() }
      );
      setGrade(result);
      setRecallShown(true);
    } catch (error) {
      setGradeError(error instanceof Error ? error.message : 'The AI could not mark that right now.');
    } finally {
      setGrading(false);
    }
  }

  async function rate(rating: 'yes' | 'partial' | 'no') {
    if (!step || step.type !== 'recall' || busy) return;
    setBusy(true);
    await recordRecall(step.recall, rating, sessionId);
    setBusy(false);
    advance({
      recalled: { ...session.recalled, [step.recall.id]: rating },
      missed:
        rating === 'no' && !session.missed.includes(step.recall.concept)
          ? [...session.missed, step.recall.concept]
          : session.missed,
    });
  }

  const canCheck = step?.type === 'ask' && isAnswerComplete(step.question, answer);
  useKeyboardShortcuts(
    {
      Enter: () => {
        if (lookingBack) return next();
        if (!step) return;
        if (step.type === 'ask') {
          if (!revealed && canCheck) void check();
          else if (revealed) advance();
        } else if (step.type === 'learn') advance();
        else if (step.type === 'recall' && !recallShown) {
          if (typed.trim()) void checkRecall();
          else setRecallShown(true);
        }
        else if (step.type === 'simulate' && simReady) advance();
      },
    },
    !finished,
    // Enter in a typed checkpoint answer checks it; in a recall answer it starts a new line.
    step?.type === 'recall' ? [] : ['Enter']
  );

  if (finished) {
    // Parts with a checkpoint that was missed first time (they were queued again).
    const weak = [...new Set(queue.filter((item) => item.retry).map((item) => partOfStep(parts, item.step)))]
      .map((index) => parts[index])
      .filter(Boolean);
    return (
      <View style={styles.finished}>
        <Card style={styles.summary}>
          {skipped.length === 0 ? (
            <View style={styles.doneMark} accessibilityLabel="Done"><Icon name="check" size={30} color="#FFFFFF" strokeWidth={3} /></View>
          ) : null}
          <Text style={styles.kicker}>{skipped.length ? 'ALMOST THERE' : run ? `LESSON ${run.index + 1} OF ${run.count} DONE` : 'DONE · ALL PARTS COMPLETE'}</Text>
          <Text style={styles.summaryTitle}>{skipped.length ? `${skipped.length} part${skipped.length === 1 ? '' : 's'} still to do` : run ? lesson.title : 'You worked through the whole lesson.'}</Text>
          {session.checkpoints > 0 ? (
            <Text style={styles.body}>
              {session.firstTryCorrect} of {session.checkpoints} question{session.checkpoints === 1 ? '' : 's'} right on the first try.
            </Text>
          ) : null}
          {skipped.map((part) => (
            <Button key={part.from} label={`Do: ${part.title}`} trailing="→" onPress={() => openPart(part)} />
          ))}
          {weak.length > 0 ? (
            <View style={styles.revisit}>
              <Text style={styles.revisitTitle}>READ THESE SECTIONS AGAIN</Text>
              {weak.map((part) => (
                <Button
                  key={part.from}
                  label={part.title}
                  variant="secondary"
                  trailing="→"
                  onPress={() => onOpenSection(part.sections[0])}
                />
              ))}
            </View>
          ) : skipped.length === 0 ? (
            <Text style={styles.body}>No weak parts this time.</Text>
          ) : null}
        </Card>

        {!run && skipped.length === 0 ? round : null}

        {run ? (
          <Card style={styles.summary}>
            {run.next ? <Text style={styles.body}>Next: {run.next}</Text> : null}
            {skipped.length === 0 ? (
              <Button label={run.next ? 'Carry on' : 'Finish the topic'} trailing="→" variant="gold" size="lg" loading={run.busy} onPress={run.onDone} />
            ) : run.next ? (
              <Button label="Go on, do these later" variant="secondary" onPress={run.onLater} />
            ) : null}
          </Card>
        ) : <Card style={styles.summary}>
          {!completed && skipped.length === 0 ? (
            <Button label="Complete lesson" variant="gold" size="lg" loading={completing} onPress={onComplete} />
          ) : null}
          <Button label="LAMLA mode (quick revision)" variant="secondary" onPress={onSummary} />
          <Button label="Read section by section" variant="ghost" onPress={onFinished} />
        </Card>}
      </View>
    );
  }

  const progressValue = queue.length ? position / queue.length : 0;
  const stepLabel = lookingBack
    ? `Step ${peek + 1} of ${queue.length} · looking back`
    : entry?.retry ? 'One more try' : `Step ${Math.min(position + 1, queue.length)} of ${queue.length}`;
  const previousButton = earlier !== undefined ? (
    <Button label="Previous" variant="secondary" icon={<Icon name="chevronLeft" size={16} color={colors.text} strokeWidth={2.2} />} onPress={previous} />
  ) : null;

  if (lookingBack && pastStep && pastEntry) {
    return (
      <View>
        <View style={styles.progressRow}>
          <ProgressBar value={progressValue} style={styles.flex} label="Interactive lesson progress" />
          <Text style={styles.progressText}>{stepLabel}</Text>
        </View>
        <Animated.View key={`back:${peek}`} entering={reduceMotion ? undefined : FadeInDown.duration(220)}>
          {pastStep.type === 'learn' ? <LearnCard step={pastStep} styles={styles} aiLesson={aiLesson} /> : null}
          {pastStep.type === 'ask' ? (
            <>
              <QuestionCard
                question={pastStep.question}
                value={correctAnswerOf(pastStep.question)}
                onChange={() => undefined}
                revealed
                heading="ALREADY ANSWERED · THE ANSWER"
                shuffleSeed={`${lesson.id}:${pastStep.question.id}:${pastEntry.retry ? 'retry' : 'first'}`}
                reviewNote={null}
              />
              {pastStep.reveal ? (
                <Card tone="primary" style={styles.revealCard}>
                  {pastStep.reveal.map((paragraph, index) => <Text key={index} style={styles.body}>{paragraph}</Text>)}
                </Card>
              ) : null}
            </>
          ) : null}
          {pastStep.type === 'simulate' ? (
            // Looking back: the model to explore again; predictions here are not recorded.
            <SimulationStepView step={pastStep} shuffleSeed={`${lesson.id}:${pastEntry.step}:back`} onPredict={() => undefined} onPredictionsDone={() => undefined} />
          ) : null}
          {pastStep.type === 'recall' ? (
            <Card style={styles.learnCard}>
              <Text style={styles.kicker}>RECALL · FROM MEMORY</Text>
              <Text style={styles.learnTitle}>{pastStep.recall.prompt}</Text>
              <View style={styles.modelAnswer}>
                <Text style={styles.modelTitle}>MODEL ANSWER</Text>
                {pastStep.recall.answer.map((point, index) => <Text key={index} style={styles.modelPoint}>• {point}</Text>)}
              </View>
            </Card>
          ) : null}
        </Animated.View>
        <View style={[styles.actions, narrow && styles.actionsNarrow]}>
          {previousButton}
          <Button label="Next" trailing="→" onPress={next} shortcut={isWeb ? 'Enter' : undefined} />
        </View>
      </View>
    );
  }

  return (
    <View>
      <View style={styles.progressRow}>
        <ProgressBar value={progressValue} style={styles.flex} label="Interactive lesson progress" />
        <Text style={styles.progressText}>{stepLabel}</Text>
      </View>

      {currentPart >= 0 ? (
        <Card style={styles.partCard}>
          <Interactive
            onPress={() => setShowParts(!showParts)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showParts }}
            accessibilityLabel={`Part ${currentPart + 1} of ${parts.length}: ${parts[currentPart].title}. Shows all parts.`}
            style={styles.partHead}
          >
            <View style={styles.flex}>
              <Text style={styles.partCount}>PART {currentPart + 1} OF {parts.length}</Text>
              <Text style={styles.partTitle}>{parts[currentPart].title}</Text>
            </View>
            <Text style={styles.partToggle}>{showParts ? 'Hide' : 'All parts'}</Text>
          </Interactive>
          {showParts
            ? parts.map((part, i) => (
                <Interactive key={part.from} onPress={() => openPart(part)} accessibilityRole="button" style={[styles.partRow, i === currentPart && styles.partRowActive]}>
                  <Text style={styles.partMark}>{partDone(part) ? '✓' : i + 1}</Text>
                  <Text style={[styles.partName, styles.flex]}>{part.title}</Text>
                </Interactive>
              ))
            : null}
        </Card>
      ) : null}

      {position === 0 ? <StartSimple description={lesson.description} words={startTerms} styles={styles} /> : null}

      <Animated.View key={`${position}`} entering={reduceMotion ? undefined : FadeInDown.duration(220)}>
        {step?.type === 'learn' ? <LearnCard step={step} styles={styles} aiLesson={aiLesson} /> : null}
        {step?.type === 'learn' && aiLesson ? (
          <View style={styles.simpler}>
            <ExplainSimplyButton lesson={aiLesson} focus={step.title} />
          </View>
        ) : null}

        {step?.type === 'ask' ? (
          <>
            <QuestionCard
              question={step.question}
              value={answer}
              onChange={setAnswer}
              revealed={revealed}
              retry={entry?.retry}
              heading={entry?.retry ? undefined : 'CHECKPOINT · ANSWER FIRST'}
              shuffleSeed={`${lesson.id}:${step.question.id}:${entry?.retry ? 'retry' : 'first'}`}
              onSubmitTyped={() => void check()}
              keyboard={isWeb}
              reviewNote={entry?.retry ? null : 'This concept comes back for review tomorrow.'}
            />
            {revealed && step.reveal ? (
              <Card tone="primary" style={styles.revealCard}>
                {step.reveal.map((paragraph, index) => (
                  <Text key={index} style={styles.body}>
                    {paragraph}
                  </Text>
                ))}
              </Card>
            ) : null}
            {revealed && aiLesson ? (
              <View style={styles.simpler}>
                <ExplainSimplyButton lesson={aiLesson} focus={step.question.concept} />
              </View>
            ) : null}
          </>
        ) : null}

        {step?.type === 'simulate' && entry ? (
          <SimulationStepView
            step={step}
            shuffleSeed={`${lesson.id}:${entry.step}`}
            lessonId={lesson.id}
            onPredict={predicted}
            onPredictionsDone={() => setSimReady(true)}
          />
        ) : null}

        {step?.type === 'recall' ? (
          <Card style={styles.learnCard}>
            <Text style={styles.kicker}>RECALL · FROM MEMORY</Text>
            <Text style={styles.learnTitle}>{step.recall.prompt}</Text>
            {!recallShown ? (
              <>
                <Text style={styles.body}>Answer in your own words. The AI marks it against your slides.</Text>
                <TextInput
                  value={typed}
                  onChangeText={setTyped}
                  placeholder="Type your answer here"
                  placeholderTextColor={colors.textTertiary}
                  accessibilityLabel="Your answer, in your own words"
                  multiline
                  maxLength={3000}
                  editable={!grading}
                  style={styles.recallInput}
                />
                {gradeError ? <InlineNotice tone="error" message={`${gradeError} You can still compare with the model answer yourself.`} /> : null}
              </>
            ) : (
              <>
              {typed.trim() ? (
                <View style={styles.yourAnswer}>
                  <Text style={styles.modelTitle}>YOUR ANSWER</Text>
                  <Text style={styles.modelPoint}>{typed.trim()}</Text>
                </View>
              ) : null}
              {grade ? (
                <View style={[styles.aiMark, grade.verdict === 'yes' ? styles.aiMarkGood : grade.verdict === 'no' ? styles.aiMarkLow : null]}>
                  <View style={styles.aiMarkHead}>
                    <Icon name="sparkle" size={15} color={colors.accentText} />
                    <Text style={styles.modelTitle}>AI MARK · FROM YOUR SLIDES</Text>
                  </View>
                  <Text style={styles.aiVerdict}>{VERDICT_LABEL[grade.verdict]}</Text>
                  <Text style={styles.modelPoint}>{grade.feedback}</Text>
                  {grade.missing.length ? (
                    <>
                      <Text style={styles.aiSub}>From the slides, add:</Text>
                      {grade.missing.map((point, index) => <Text key={index} style={styles.modelPoint}>• {point}</Text>)}
                    </>
                  ) : null}
                  {grade.beyond ? <Text style={styles.aiSub}>Beyond your slides (check your notes): {grade.beyond}</Text> : null}
                </View>
              ) : null}
              <View style={styles.modelAnswer}>
                <Text style={styles.modelTitle}>MODEL ANSWER</Text>
                {step.recall.answer.map((point, index) => (
                  <Text key={index} style={styles.modelPoint}>
                    • {point}
                  </Text>
                ))}
                <Text style={styles.ratePrompt}>{grade ? `How much did you recall? The AI says “${RATE_LABEL[grade.verdict]}” — keep it or choose your own.` : 'How much of that did you recall?'}</Text>
                <View style={styles.rateRow}>
                  {(['yes', 'partial', 'no'] as const).map((rating) => (
                    <Button
                      key={rating}
                      label={RATE_LABEL[rating]}
                      variant={(grade ? grade.verdict === rating : rating === 'yes') ? 'primary' : 'secondary'}
                      onPress={() => void rate(rating)}
                      disabled={busy}
                    />
                  ))}
                </View>
              </View>
              </>
            )}
          </Card>
        ) : null}
      </Animated.View>

      <View style={[styles.actions, narrow && styles.actionsNarrow]}>
        {previousButton}
        {step?.type === 'learn' ? (
          <Button label="Continue" trailing="→" onPress={() => advance()} shortcut={isWeb ? 'Enter' : undefined} />
        ) : null}
        {step?.type === 'ask' ? (
          revealed ? (
            <Button label="Continue" trailing="→" onPress={() => advance()} shortcut={isWeb ? 'Enter' : undefined} />
          ) : (
            <Button label="Check" onPress={() => void check()} disabled={!canCheck || busy} shortcut={isWeb ? 'Enter' : undefined} />
          )
        ) : null}
        {step?.type === 'simulate' ? (
          <Button
            label={simReady ? 'Continue' : 'Answer the predictions to continue'}
            trailing={simReady ? '→' : undefined}
            onPress={() => advance()}
            disabled={!simReady}
            shortcut={isWeb && simReady ? 'Enter' : undefined}
          />
        ) : null}
        {step?.type === 'recall' && !recallShown ? (
          typed.trim() ? (
            <>
              <Button label="Show the model answer" variant="secondary" onPress={() => setRecallShown(true)} disabled={grading} />
              <Button label="Check my answer" icon={<Icon name="sparkle" size={16} color={colors.onPrimary} />} onPress={() => void checkRecall()} loading={grading} disabled={grading} />
            </>
          ) : (
            <Button label="Show the model answer" onPress={() => setRecallShown(true)} shortcut={isWeb ? 'Enter' : undefined} />
          )
        ) : null}
      </View>
    </View>
  );
}

const RATE_LABEL = { yes: 'All of it', partial: 'Partly', no: 'Not really' } as const;
const VERDICT_LABEL = { yes: 'Well recalled', partial: 'Partly there', no: 'Not yet' } as const;

/** A teaching card (the current step, or an earlier one when looking back). */
/**
 * Before the first step: the lesson from zero (owner, 2026-10-24: "as though the
 * learner knew nothing, then move on to the complex stuff"). Built only from the
 * lesson's own lecture material: its big idea, the words it uses with their plain
 * meanings, and what the learner will be able to do. Shown above step 1 rather than
 * as a step, so lessons already in progress keep their place.
 */
function StartSimple({ description, words, styles }: { description: string; words: LessonTerm[]; styles: ReturnType<typeof createStyles> }) {
  return (
    <Card tone="insight" style={styles.learnCard}>
      <Text style={styles.kicker}>START SIMPLE · NO BACKGROUND NEEDED</Text>
      <Text style={styles.learnTitle}>The big idea</Text>
      <Text style={styles.body}>{description}</Text>
      {words.length ? (
        <>
          <Text style={styles.simpleHeading}>Words you will meet</Text>
          <View style={styles.terms}>
            {words.map((term) => (
              <View key={term.term} style={styles.term}>
                <Text style={styles.termName}>{term.term}</Text>
                <Text style={styles.termMeaning}>{term.meaning}</Text>
              </View>
            ))}
          </View>
        </>
      ) : null}
      <Text style={styles.body}>Small steps, from the basics. If a question comes first, just guess: nothing is lost.</Text>
    </Card>
  );
}

const escapeText = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function LearnCard({ step, styles, aiLesson }: { step: Extract<InteractiveStep, { type: 'learn' }>; styles: ReturnType<typeof createStyles>; aiLesson?: AiLesson }) {
  const [open, setOpen] = useState(false);
  return (
    <PointAiContext.Provider value={aiLesson ?? null}>
    <Card style={styles.learnCard}>
      <Text style={styles.kicker}>LEARN</Text>
      <Text style={styles.learnTitle}>{step.title}</Text>
      {step.blocks ? <LegacyBlocks blocks={step.blocks} /> : null}
      {step.body.map((paragraph, index) => (
        <MarkedText key={index} text={paragraph} style={styles.body} />
      ))}
      {step.images?.map((item) => <IllustrationFigure key={item.src} item={item} />)}
      {step.steps ? <PathwaySteps steps={step.steps} /> : null}
      {step.figures?.map((id) => <FigureExplorer key={id} figureId={id} />)}
      {step.table ? <LessonTable head={step.table.columns.map(escapeText)} rows={step.table.rows.map((row) => ({ c: row.map(escapeText) }))} /> : null}
      {step.terms ? (
        <View style={styles.terms}>
          {step.terms.map((term) => (
            <View key={term.term} style={styles.term}>
              <Text style={styles.termName}>{term.term}</Text>
              <Text style={styles.termMeaning}>{term.meaning}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {step.keyPoint ? (
        <View style={styles.keyPoint}>
          <Text style={styles.keyPointText}>★ {step.keyPoint}</Text>
        </View>
      ) : null}
      {step.asked?.length ? (
        <View style={styles.extra}>
          <Text style={styles.modelTitle}>ASKED IN PAST PAPERS</Text>
          {step.asked.map((point, index) => (
            <View key={index}>
              <Text style={styles.modelPoint}>• {point}</Text>
              <ExplainPoint point={point} />
            </View>
          ))}
        </View>
      ) : null}
      {step.confusions?.length ? (
        <View style={styles.extra}>
          <Text style={styles.modelTitle}>DON’T CONFUSE THESE</Text>
          {step.confusions.map((item, index) => (
            <View key={index}>
              <WrongStatement text={item.confusion} style={styles.wrong} />
              <Text style={styles.modelPoint}>✓ {item.clarification}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {step.explain?.length ? (
        <>
          <Button label={open ? 'Hide the full explanation' : 'Explain it fully'} variant="ghost" size="sm" onPress={() => setOpen(!open)} />
          {open ? step.explain.map((paragraph, index) => <MarkedText key={index} text={paragraph} style={styles.body} />) : null}
        </>
      ) : null}
      {step.notes?.map((note, index) => (
        <View key={index} style={[styles.note, note.kind === 'check' && styles.noteCheck]}>
          <Text style={[styles.modelTitle, note.kind === 'check' && styles.noteCheckTitle]}>{NOTE_TITLES[note.kind]}</Text>
          <Text style={styles.modelPoint}>{note.text}</Text>
        </View>
      ))}
      {step.textbookNote ? (
        <View style={styles.extra}>
          <Text style={styles.modelTitle}>FROM THE TEXTBOOK (SUMMARISED)</Text>
          <Text style={styles.modelPoint}>{step.textbookNote}</Text>
        </View>
      ) : null}
    </Card>
    </PointAiContext.Provider>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
    progressText: { fontSize: 12, fontWeight: '700', color: colors.textTertiary },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary, marginBottom: 8 },
    learnCard: { marginBottom: 16, gap: 4 },
    simpler: { alignItems: 'flex-start', marginTop: -8, marginBottom: 12 },
    simpleHeading: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: 8, marginBottom: 6 },
    learnTitle: { fontSize: 21, fontWeight: '800', lineHeight: 28, color: colors.text, marginBottom: 8 },
    body: { fontSize: 16, lineHeight: 25, color: colors.textSecondary, marginBottom: 10 },
    terms: { gap: 8, marginTop: 4 },
    term: { borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: 10 },
    termName: { fontSize: 14, fontWeight: '800', color: colors.text },
    termMeaning: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    note: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, marginTop: 8, gap: 4 },
    noteCheck: { borderColor: colors.errorBorder, backgroundColor: colors.errorSubtle },
    noteCheckTitle: { color: colors.error },
    keyPoint: { backgroundColor: colors.accentSubtle, borderRadius: 12, padding: 12, marginTop: 6 },
    keyPointText: { fontSize: 14, lineHeight: 20, fontWeight: '700', color: colors.accentText },
    revealCard: { marginTop: -6, marginBottom: 16 },
    modelAnswer: { backgroundColor: colors.surfaceMuted, borderRadius: 14, padding: 14, gap: 6 },
    modelTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.textTertiary },
    modelPoint: { fontSize: 15, lineHeight: 22, color: colors.text },
    ratePrompt: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 8 },
    rateRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    recallInput: { minHeight: 110, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: 12, backgroundColor: colors.surfaceSunken, padding: 12, color: colors.text, fontSize: 15.5, lineHeight: 22, textAlignVertical: 'top', marginBottom: 8 },
    yourAnswer: { borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14, gap: 6, marginBottom: 10 },
    aiMark: { borderWidth: 1, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle, borderRadius: 14, padding: 14, gap: 6, marginBottom: 10 },
    aiMarkGood: { borderColor: colors.successBorder, backgroundColor: colors.successSubtle },
    aiMarkLow: { borderColor: colors.warningBorder, backgroundColor: colors.warningSubtle },
    aiMarkHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    aiVerdict: { fontSize: 16, fontWeight: '700', color: colors.text },
    aiSub: { fontSize: 13.5, fontWeight: '600', color: colors.textSecondary, marginTop: 4 },
    actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 10 },
    // Stacked, main action on top (it is the last button in the row).
    actionsNarrow: { flexDirection: 'column-reverse', alignItems: 'stretch' },
    summary: { gap: 10 },
    finished: { gap: 14 },
    doneMark: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: colors.success },
    partCard: { marginBottom: 14, gap: 6 },
    partHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    partCount: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText },
    partTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
    partToggle: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
    partRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 8, borderRadius: 10 },
    partRowActive: { backgroundColor: colors.primarySubtle },
    partMark: { width: 22, textAlign: 'center', fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    partName: { fontSize: 14, color: colors.text },
    extra: { gap: 6, marginTop: 8 },
    wrong: { fontSize: 14, lineHeight: 20, color: colors.error, fontWeight: '600' },
    summaryTitle: { fontSize: 21, fontWeight: '800', color: colors.text },
    revisit: { backgroundColor: colors.primarySubtle, borderRadius: 14, padding: 14, gap: 8 },
    revisitTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText, marginBottom: 6 },
    revisitItem: { fontSize: 14, lineHeight: 21, color: colors.text },
  });
}
