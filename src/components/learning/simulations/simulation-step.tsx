import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { AiExplain } from '@/components/learning/ai-explain';
import { QuestionReportLink } from '@/components/learning/question-report';
import { explainItem, QuestionCard } from '@/components/question-card';
import { Button } from '@/components/ui/button';
import { ComputerTip } from '@/components/learning/computer-tip';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { isWeb, webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import { aiLessonForQuestion } from '@/data/ai-context';
import type { SimulationStep } from '@/data/lesson-types';
import { type Answer, isAnswerComplete, isAnswerCorrect, type Question } from '@/data/questions';
import { saveChallenge, savePredictions, useSimulationRecords } from '@/data/simulation-progress';
import { GRAPH_GUIDES } from '@/data/simulations/graph-guides';
import { getSimulation, predictionValues } from '@/data/simulations';
import { CHANGE_OPTIONS, changedControls, changeOf, coreReadouts, type GuideActivity, scenarioReadout } from '@/data/simulations/guide-activities';
import { statusOf } from '@/data/simulations/progress-rules';
import { CHALLENGE_REASONS, PREDICTION_REASONS } from '@/data/simulations/reasons';
import { formatChange, formatReadout, goalMet, type SimDefinition, type SimReadout, type SimValues } from '@/data/simulations/types';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { GraphHelp } from './graph-guide';
import { SimulationGraphic } from './graphics';
import { GraphView } from './graphics/graph-view';
import { PHONE_LAYOUTS } from './graphics/label-sizes';
import { SimControls } from './sim-controls';
import { SimStage } from './sim-stage';
import { Appear, WhyQuestion } from './sim-why';
import { type GuideSection, SimulationGuide } from './simulation-guide';
import { useSimClock } from './use-sim-clock';

// A "simulate" step of the interactive layer:
//   Learn     — opens first: the idea in plain words, how to read the screen, and three
//               guided experiments (practice).
//   Predict   — answer a checkpoint first; the model then runs the change; then "why did
//               that happen?"; only then the explanation (owner, 2026-12-23: learners
//               tapped without knowing the reason).
//   Explore   — a situation from the lecture asks for a guess before it shows itself, or
//               move any control.
//   Challenge — reach a goal, press "Check my settings", and give the reason; a wrong reason
//               means doing the challenge again.
// Missed predictions come back at once ("fixing"), and the simulation is finished only when
// each one has been answered right, with the right reason.
// Explore and Challenge open once the predictions are answered (now or on an earlier day).
// With a `lessonId`, what was finished and what was missed is kept (data/simulation-progress.ts).
// The picture and the number that matters stay in view while the learner answers (SimStage).

type Mode = 'learn' | 'predict' | 'explore' | 'challenge';

const TWEEN_MS = 1300;
const WIDE = 860; // two columns from this card width

type StepProps = {
  step: SimulationStep;
  shuffleSeed: string;
  onPredict: (question: Question, answer: Answer) => Promise<void> | void;
  onPredictionsDone: () => void;
  /** Keep this lesson's simulation progress. Left out when only looking back. */
  lessonId?: string;
};

export function SimulationStepView(props: StepProps) {
  const definition = getSimulation(props.step.sim);
  if (!definition) {
    return <InlineNotice tone="warning" message="This simulation is not available in this version of the app." />;
  }
  return <SimulationBody definition={definition} {...props} />;
}

function SimulationBody({ definition, step, shuffleSeed, onPredict, onPredictionsDone, lessonId }: StepProps & { definition: SimDefinition }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduceMotion = useReducedMotion();
  const predictions = step.predictions;
  const hasPredictions = predictions.length > 0;
  const records = useSimulationRecords();
  const record = lessonId ? records[lessonId] : undefined;
  const challengeIds = useMemo(() => definition.challenges.map((item) => item.id), [definition]);

  const [cardWidth, setCardWidth] = useState(0);
  const wide = cardWidth >= WIDE;
  const [mode, setMode] = useState<Mode>('learn');
  const [section, setSection] = useState<GuideSection>('idea');
  const [graphPart, setGraphPart] = useState<string | null>(null); // the part of the graph being explained
  const [activity, setActivity] = useState<GuideActivity | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [running, setRunning] = useState(false);
  const [why, setWhy] = useState<number[]>([]);
  const [answered, setAnswered] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [fixing, setFixing] = useState(false); // answering only the missed predictions again
  const [round, setRound] = useState(0); // options are shuffled again each time
  const [scenario, setScenario] = useState<string | null>(null);
  const [guess, setGuess] = useState<number | null>(null);
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [checked, setChecked] = useState(false);

  const [large, setLarge] = useState(false);
  const [values, setValues] = useState<SimValues>(definition.initial);
  const [baselineValues, setBaselineValues] = useState<SimValues>(definition.initial);

  const doneNow = answered >= predictions.length;
  const unlocked = doneNow || Boolean(record?.predicted);
  const reported = useRef(false);
  const fixedAll = fixing && missed.length === 0;
  useEffect(() => {
    if ((doneNow || fixedAll) && !reported.current) {
      reported.current = true;
      onPredictionsDone();
    }
  }, [doneNow, fixedAll, onPredictionsDone]);

  // Coming back after a few days: straight to the predictions, without the teaching.
  const touched = useRef(false);
  const [revisit, setRevisit] = useState(false);
  const [openedAt] = useState(() => Date.now());
  const due = statusOf(record, openedAt) === 'due';
  useEffect(() => {
    if (!due || touched.current || !hasPredictions) return;
    touched.current = true;
    const { before } = predictionValues(definition, predictions[0]);
    setRevisit(true);
    setMode('predict');
    setValues(before);
    setBaselineValues(before);
  }, [due, hasPredictions, definition, predictions]);

  // Smoothly move the controls to new values (instantly under reduced motion).
  const tween = useRef<number | null>(null);
  useEffect(() => () => {
    if (tween.current !== null) cancelAnimationFrame(tween.current);
  }, []);
  function animateTo(target: SimValues, done?: () => void) {
    animateFrom(values, target, done);
  }
  function animateFrom(from: SimValues, target: SimValues, done?: () => void) {
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    const sliders = new Set(definition.controls.filter((c) => c.kind === 'slider').map((c) => c.key));
    if (reduceMotion) {
      setValues(target);
      done?.();
      return;
    }
    let start: number | null = null;
    const frame = (now: number) => {
      if (start === null) start = now;
      const k = Math.min(1, (now - start) / TWEEN_MS);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const next: SimValues = { ...target };
      for (const key of Object.keys(target)) {
        if (sliders.has(key) && from[key] !== undefined) next[key] = from[key] + (target[key] - from[key]) * e;
      }
      setValues(k >= 1 ? target : next);
      if (k < 1) tween.current = requestAnimationFrame(frame);
      else {
        tween.current = null;
        done?.();
      }
    };
    tween.current = requestAnimationFrame(frame);
  }

  const state = useMemo(() => definition.model(values), [definition, values]);
  const baseline = useMemo(() => definition.model(baselineValues), [definition, baselineValues]);
  const animating = Boolean(definition.animated) && !reduceMotion && !(values.paused === 1);
  const time = useSimClock(animating);

  const prediction = mode === 'predict' ? predictions[index] : undefined;
  const reason = prediction ? PREDICTION_REASONS[definition.id]?.[prediction.question.id.split(':')[1] ?? ''] : undefined;
  const challenge = mode === 'challenge' ? definition.challenges[challengeIndex] : undefined;
  const challengeReason = challenge ? CHALLENGE_REASONS[definition.id]?.[challenge.id] : undefined;
  const canCheck = Boolean(prediction && !revealed && !running && isAnswerComplete(prediction.question, answer));
  const explained = revealed && !running && (!reason || why.length > 0);

  async function check() {
    if (!prediction || !canCheck || answer === undefined) return;
    setRevealed(true);
    setRunning(true);
    // Only the first attempt counts as a checkpoint; repeats are practice.
    if (index >= answered && !fixing) await onPredict(prediction.question, answer);
    const { after } = predictionValues(definition, prediction);
    animateTo(after, () => {
      setRunning(false);
      if (!reason) settle(true);
    });
  }

  // The prediction and its reason are both given: note what to go over again.
  function settle(reasonRight: boolean) {
    if (!prediction || answer === undefined) return;
    const id = prediction.question.id;
    const right = reasonRight && isAnswerCorrect(prediction.question, answer);
    const nextMissed = right ? missed.filter((item) => item !== id) : [...missed.filter((item) => item !== id), id];
    const count = fixing ? answered : Math.max(answered, index + 1);
    setMissed(nextMissed);
    setAnswered(count);
    if (lessonId && (fixing || count >= predictions.length)) void savePredictions(lessonId, nextMissed, challengeIds);
  }

  function pickReason(option: number) {
    setWhy([option]);
    settle(option === 0);
  }

  // The missed predictions again, the current one last so it is not only copied from the screen.
  const nextMissedIndex = () => {
    const at = (id: string) => predictions.findIndex((item) => item.question.id === id);
    const list = missed.map(at).filter((i) => i >= 0).sort((a, b) => a - b);
    return list.find((i) => i > index) ?? list[0] ?? 0;
  };
  function fixMissed(at: number) {
    setFixing(true);
    startPrediction(at);
  }

  function startPrediction(next: number) {
    setRound((n) => n + 1);
    const { before } = predictionValues(definition, predictions[next]);
    setIndex(next);
    setAnswer(undefined);
    setRevealed(false);
    setWhy([]);
    setValues(before);
    setBaselineValues(before);
  }

  function openMode(next: Mode) {
    if (next !== 'predict' && next !== 'learn' && !unlocked) return;
    touched.current = true;
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    setRunning(false);
    setMode(next);
    setScenario(null);
    setGuess(null);
    if (next === 'predict') {
      const left = !doneNow && !answered && !due && record?.predicted ? record.missed : missed;
      const first = predictions.findIndex((item) => left.includes(item.question.id));
      if (first >= 0 && (doneNow || !answered)) {
        // Answered before with some missed: only those are asked again.
        setMissed(left);
        fixMissed(first);
      } else {
        setFixing(false);
        startPrediction(doneNow ? 0 : answered);
      }
    }
    else if (next === 'challenge') startChallenge(Math.max(0, challengeIds.findIndex((id) => !record?.solved.includes(id))));
    else {
      if (next === 'learn') setSection('idea');
      setActivity(null);
      setValues(definition.initial);
      setBaselineValues(definition.initial);
    }
  }

  function startChallenge(next: number) {
    const item = definition.challenges[next];
    if (!item) return;
    setRound((n) => n + 1);
    setChallengeIndex(next);
    setChecked(false);
    setWhy([]);
    setValues(item.start);
    setBaselineValues(item.start);
  }

  function pickChallengeReason(option: number) {
    setWhy([option]);
    if (option === 0 && challenge && lessonId) void saveChallenge(lessonId, challenge.id, challengeIds);
  }

  // Explore: a situation starts from normal and waits for a guess.
  function openScenario(id: string) {
    const item = definition.scenarios.find((entry) => entry.id === id);
    if (!item) return;
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    setRunning(false);
    setScenario(id);
    setGuess(null);
    setValues(definition.initial);
    setBaselineValues(definition.initial);
  }

  function runScenario(pick: number) {
    if (!scenarioInfo) return;
    setGuess(pick);
    setRunning(true);
    animateFrom(definition.initial, scenarioInfo.values, () => setRunning(false));
  }

  function backToNormal() {
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    setRunning(false);
    setScenario(null);
    setGuess(null);
    setValues(definition.initial);
    setBaselineValues(definition.initial);
  }

  function change(key: string, value: number) {
    touched.current = true;
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    setRunning(false);
    setValues((current) => ({ ...current, [key]: value }));
    if (mode === 'explore') setScenario(null);
    if (mode === 'challenge' && !solvedNow && !wrongReason) {
      setChecked(false);
      setWhy([]);
    }
  }

  useKeyboardShortcuts({ Enter: () => void check() }, mode === 'predict' && canCheck, ['Enter']);

  const onSection = useCallback((next: GuideSection) => {
    touched.current = true;
    setSection(next);
    if (next !== 'try') setActivity(null);
    if (next === 'idea' || next === 'read') {
      setValues(definition.initial);
      setBaselineValues(definition.initial);
    }
  }, [definition]);
  // The graph is explained at the settings that show the part; "before" stays at normal.
  const onGraph = useCallback((focus: string | null, next: SimValues) => {
    if (tween.current !== null) cancelAnimationFrame(tween.current);
    setRunning(false);
    setGraphPart(focus);
    setValues(next);
    setBaselineValues(definition.initial);
  }, [definition]);

  const scenarioInfo = definition.scenarios.find((item) => item.id === scenario);
  const scenarioWatch = scenarioInfo ? scenarioReadout(definition, definition.initial, scenarioInfo.values) : undefined;
  const isNormal = Boolean(scenarioInfo && changedControls(definition, scenarioInfo.values).length === 0);
  const scenarioAnswer =
    scenarioInfo && scenarioWatch
      ? changeOf(definition.model(definition.initial).readouts[scenarioWatch.key], definition.model(scenarioInfo.values).readouts[scenarioWatch.key], scenarioWatch.decimals ?? 0, scenarioWatch.key)
      : null;
  const moved = mode === 'explore' && !scenarioInfo ? changedControls(definition, values) : [];
  const goalsMet = challenge ? challenge.goals.every((goal) => goalMet(goal, state.readouts)) : false;
  const wrongReason = Boolean(challenge && checked && goalsMet && challengeReason && why.length && !why.includes(0));
  const challengesLeft = challengeIds.filter((id) => !record?.solved.includes(id)).length;
  const leftToFix = record?.predicted ? record.missed.length : 0;
  const solvedNow = Boolean(challenge && checked && goalsMet && (!challengeReason || why.includes(0)));

  const readout = (key: string | undefined) => definition.readouts.find((item) => item.key === key);
  const watched =
    mode === 'learn' ? (section === 'try' ? readout(activity?.readout) : undefined)
    : prediction ? readout(prediction.watch)
    : challenge ? readout((challenge.goals.find((goal) => !goalMet(goal, baseline.readouts)) ?? challenge.goals[0])?.readout)
    : scenarioWatch ?? definition.readouts.find((item) => item.primary && !item.hidden);
  const reading = mode === 'learn' && section !== 'try' && section !== 'graph';
  const graph = GRAPH_GUIDES[definition.id];
  const graphView = useMemo(() => ({ only: mode === 'learn' && section === 'graph', focus: mode === 'learn' && section === 'graph' ? graphPart : null }), [mode, section, graphPart]);
  const tiles = <ReadoutTiles definition={definition} watched={watched?.key} now={state.readouts} before={baseline.readouts} />;

  const tabs: { mode: Mode; label: string; shown: boolean }[] = [
    { mode: 'learn', label: 'Learn', shown: true },
    { mode: 'predict', label: 'Predict', shown: hasPredictions },
    { mode: 'explore', label: 'Explore', shown: definition.scenarios.length > 0 },
    { mode: 'challenge', label: 'Challenge', shown: definition.challenges.length > 0 },
  ];

  return (
    <Card style={styles.card}>
      <View onLayout={(event) => setCardWidth(event.nativeEvent.layout.width)}>
        <Text style={styles.kicker}>{`SIMULATE · ${definition.name.toUpperCase()}`}</Text>
        <Text style={styles.title}>{step.title}</Text>
        {mode === 'learn' ? <Text style={styles.body}>{step.intro}</Text> : null}
        {revisit && mode === 'predict' && !doneNow ? <Text style={styles.body}>Welcome back. Answer the predictions again without rereading: what you still remember is what you have learned.</Text> : null}
      </View>

      {mode === 'learn' ? <ComputerTip id="simulations" /> : null}
      <View style={styles.tabs} accessibilityRole="tablist">
        {tabs
          .filter((tab) => tab.shown)
          .map((tab) => {
            const selected = tab.mode === mode;
            const locked = tab.mode !== 'predict' && tab.mode !== 'learn' && !unlocked;
            return (
              <Interactive
                key={tab.mode}
                onPress={() => openMode(tab.mode)}
                disabled={locked}
                dimDisabled={false}
                accessibilityRole="tab"
                accessibilityState={{ selected, disabled: locked }}
                accessibilityLabel={locked ? `${tab.label} (answer the predictions first)` : tab.label}
                style={[styles.tab, selected && styles.tabOn]}
              >
                <View style={styles.tabInner}>
                  {locked ? <Icon name="lock" size={11} color={colors.textTertiary} /> : null}
                  <Text numberOfLines={1} style={[styles.tabText, selected && styles.tabTextOn, locked && styles.tabTextLocked]}>{tab.label}</Text>
                </View>
              </Interactive>
            );
          })}
      </View>

      <View style={wide ? styles.columns : styles.column}>
        <View style={wide ? styles.pictureSide : reading || large ? null : styles.pictureTop}>
          <SimStage compact={!wide} fits={PHONE_LAYOUTS.has(step.sim) && !graphView.only} whole={graphView.only} large={large} onLarge={setLarge} watched={watched} now={state.readouts} before={baseline.readouts}>
            <GraphView.Provider value={graphView}>
              <SimulationGraphic id={step.sim} state={state} baseline={baseline} values={values} time={time} reduceMotion={reduceMotion} />
            </GraphView.Provider>
          </SimStage>
        </View>

        <View style={wide ? styles.workSide : styles.work}>
          {mode === 'learn' ? (
            <SimulationGuide
              definition={definition}
              running={running}
              section={section}
              onSection={onSection}
              onActivity={setActivity}
              onGraph={onGraph}
              onRun={(from, to) => {
                setBaselineValues(from);
                setValues(from);
                if (from === to) return;
                setRunning(true);
                // Start from `from` on the next frame so the move is visible.
                requestAnimationFrame(() => animateFrom(from, to, () => setRunning(false)));
              }}
              onDone={() => openMode(hasPredictions ? 'predict' : 'explore')}
              doneLabel={hasPredictions ? 'Now make your predictions' : 'Explore it yourself'}
            />
          ) : null}

          {prediction ? (
            <View style={styles.panel}>
              {!revealed ? <Text style={styles.body}>Say your answer and the reason aloud, then tap.</Text> : null}
              <QuestionCard
                question={prediction.question}
                value={answer}
                onChange={setAnswer}
                revealed={revealed}
                holdExplanation
                heading={fixing ? `TRY AGAIN · PREDICTION ${index + 1}` : `PREDICT FIRST · ${index + 1} OF ${predictions.length}`}
                shuffleSeed={`${shuffleSeed}:${prediction.question.id}${fixing ? `:${round}` : ''}`}
                keyboard={isWeb && !revealed}
                reviewNote={null}
              />
              {revealed && !running && reason ? <WhyQuestion key={`${prediction.question.id}:${round}`} title="Why did that happen?" reason={reason} seed={`${prediction.question.id}:${round}`} picked={why} onPick={pickReason} /> : null}
              {explained ? (
                <Appear key={`explained:${prediction.question.id}`}>
                  <View style={styles.result}>
                    <Text style={styles.resultLabel}>{!reason || why[0] === 0 ? 'HOW IT WORKS' : 'NOT THAT REASON — HOW IT WORKS'}</Text>
                    <Text style={styles.explanation}>{prediction.question.explanation}</Text>
                  </View>
                  <AiExplain item={explainItem(prediction.question, answer)} getLesson={() => aiLessonForQuestion(prediction.question)} />
                  <QuestionReportLink question={prediction.question} place="Simulation" />
                </Appear>
              ) : null}
              {explained && (fixing || index === predictions.length - 1) ? (
                <View style={styles.result}>
                  <Text style={styles.resultLabel}>{missed.length ? 'STILL TO GET RIGHT, WITH THE REASON' : 'ALL RIGHT, WITH THE RIGHT REASONS'}</Text>
                  {missed.map((id) => {
                    const at = predictions.findIndex((item) => item.question.id === id);
                    return at < 0 ? null : (
                      <Interactive key={id} onPress={() => fixMissed(at)} accessibilityRole="button" style={styles.again}>
                        <Text style={styles.againText}>{`${at + 1}. ${predictions[at].question.concept}`}</Text>
                      </Interactive>
                    );
                  })}
                </View>
              ) : null}
              <View style={styles.actions}>
                {!revealed ? (
                  <Button label="Check and run it" onPress={() => void check()} disabled={!canCheck} shortcut={isWeb && wide ? 'Enter' : undefined} />
                ) : !explained ? null : !fixing && index < predictions.length - 1 ? (
                  <Button label="Next prediction" trailing="→" onPress={() => startPrediction(index + 1)} />
                ) : missed.length ? (
                  <Button label={missed.length === 1 ? 'Try the missed one again' : `Try the ${missed.length} missed again`} trailing="→" onPress={() => fixMissed(nextMissedIndex())} />
                ) : unlocked ? (
                  revisit && definition.challenges.length ? (
                    <Button label="Now the challenge" trailing="→" onPress={() => openMode('challenge')} />
                  ) : (
                    <Button label="Explore it yourself" trailing="→" onPress={() => openMode('explore')} />
                  )
                ) : null}
              </View>
            </View>
          ) : null}

          {mode === 'explore' ? (
            <View style={styles.panel}>
              <Text style={styles.kicker}>PICK A SITUATION, OR CHANGE ONE CONTROL AT A TIME</Text>
              <View style={styles.chips}>
                {definition.scenarios.map((item) => {
                  const selected = item.id === scenario;
                  return (
                    <Interactive key={item.id} onPress={() => openScenario(item.id)} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.chip, selected && styles.chipOn]}>
                      <Text style={[styles.chipText, selected && styles.chipTextOn]}>{item.label}</Text>
                    </Interactive>
                  );
                })}
              </View>
              {scenarioInfo && !isNormal && guess === null ? (
                scenarioWatch ? (
                  <>
                    <Text style={styles.question}>{`Before you look: from normal, what will “${scenarioWatch.label}” do in “${scenarioInfo.label}”?`}</Text>
                    <View style={styles.chips}>
                      {CHANGE_OPTIONS.map((label, option) => (
                        <Interactive key={label} onPress={() => runScenario(option)} accessibilityRole="button" style={styles.chip}>
                          <Text style={styles.chipText}>{label}</Text>
                        </Interactive>
                      ))}
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={styles.question}>{`Before you look: say what you expect in “${scenarioInfo.label}”, and why.`}</Text>
                    <View style={styles.actions}>
                      <Button label="Show me" size="sm" onPress={() => runScenario(0)} />
                    </View>
                  </>
                )
              ) : null}
              {scenarioInfo && (isNormal || (guess !== null && !running)) ? (
                <>
                  {!isNormal && scenarioWatch && scenarioAnswer !== null ? (
                    <Text style={styles.question}>
                      {`${guess === scenarioAnswer ? 'Right' : 'Not quite'}: ${scenarioWatch.label} goes ${formatChange(scenarioWatch, baseline.readouts, state.readouts)}`}
                    </Text>
                  ) : null}
                  <Text style={styles.body}>{scenarioInfo.caption}</Text>
                </>
              ) : null}
              {!scenarioInfo && moved.length === 0 ? <Text style={styles.body}>Everything is at normal. Before you move a control, say what you expect.</Text> : null}
              {moved.length === 1 ? <Text style={styles.body}>{`Only “${moved[0].label}” is changed. Say it as a chain: ${moved[0].label} changed, so … , so … .`}</Text> : null}
              {moved.length > 1 ? <InlineNotice tone="warning" message={`${moved.length} things are changed at once (${moved.map((control) => control.label).join(', ')}), so you cannot tell which one did what. Go back to normal and change one.`} /> : null}
              {moved.length || (scenarioInfo && guess !== null && !running) ? (
                <View style={styles.actions}>
                  <Button label="Back to normal" size="sm" variant="secondary" onPress={backToNormal} />
                </View>
              ) : null}
            </View>
          ) : null}

          {challenge ? (
            <View style={styles.panel}>
              {definition.challenges.length > 1 ? (
                <View style={styles.chips}>
                  {definition.challenges.map((item, i) => {
                    const selected = i === challengeIndex;
                    const done = record?.solved.includes(item.id);
                    return (
                      <Interactive key={item.id} onPress={() => startChallenge(i)} accessibilityState={{ selected }} style={[styles.chip, styles.chipRow, selected && styles.chipOn]}>
                        {done ? <Icon name="check" size={13} color={colors.success} strokeWidth={2.6} /> : null}
                        <Text style={[styles.chipText, selected && styles.chipTextOn]}>{`${i + 1} · ${item.label}`}</Text>
                      </Interactive>
                    );
                  })}
                </View>
              ) : null}
              <Text style={styles.question}>{challenge.prompt}</Text>
              {challenge.rules.map((rule) => (
                <Text key={rule} style={styles.rule}>{`• ${rule}`}</Text>
              ))}
              <View style={styles.goals}>
                {challenge.goals.map((goal) => {
                  const met = checked && goalMet(goal, state.readouts);
                  return (
                    <View key={goal.label} style={styles.goal}>
                      <View style={[styles.goalMark, met && styles.goalMarkOn]}>{met ? <Icon name="check" size={13} color={colors.onPrimary} /> : null}</View>
                      <Text style={[styles.goalText, met && styles.goalTextOn]}>{goal.label}</Text>
                    </View>
                  );
                })}
              </View>
              {checked && !goalsMet ? <Text style={styles.body}>Not yet. Look at which goal has no tick, decide what would move it, then change one control.</Text> : null}
              {checked && goalsMet && challengeReason ? <WhyQuestion key={round} title="The settings work. Why?" reason={challengeReason} seed={`${definition.id}:${challenge.id}:${round}`} picked={why} onPick={pickChallengeReason} redo /> : null}
              {wrongReason ? <Text style={styles.body}>That is not why, so this try does not count yet. Do the challenge again, and watch what each change does to the picture and the numbers.</Text> : null}
              {solvedNow ? (
                <View style={styles.success}>
                  <Text style={styles.successTitle}>Challenge complete</Text>
                  <Text style={styles.successText}>{challenge.debrief}</Text>
                  {!challengesLeft && leftToFix ? <Text style={styles.successText}>{`To finish this simulation, get the ${leftToFix === 1 ? 'missed prediction' : `${leftToFix} missed predictions`} right.`}</Text> : null}
                </View>
              ) : null}
              <View style={styles.actions}>
                {wrongReason ? <Button label="Do it again" size="sm" onPress={() => startChallenge(challengeIndex)} /> : <Button label="Start again" size="sm" variant="ghost" onPress={() => startChallenge(challengeIndex)} />}
                {!(checked && goalsMet) ? (
                  <Button label="Check my settings" size="sm" onPress={() => setChecked(true)} />
                ) : solvedNow && challengeIndex < definition.challenges.length - 1 ? (
                  <Button label="Next challenge" trailing="→" size="sm" onPress={() => startChallenge(challengeIndex + 1)} />
                ) : solvedNow && !challengesLeft && leftToFix ? (
                  <Button label="Try the missed again" trailing="→" size="sm" onPress={() => openMode('predict')} />
                ) : null}
              </View>
            </View>
          ) : null}

          {/* The model's remarks explain what happened, so they wait for the learner's own reason. */}
          {(prediction && !explained) || (challenge && checked && goalsMet && !solvedNow) || (mode === 'explore' && scenarioInfo && !isNormal && guess === null)
            ? null
            : state.notes.map((note) => <InlineNotice key={note} tone="info" message={note} />)}

          {/* While a question waits, only the question: the controls would be locked anyway. */}
          {mode === 'predict' && !explained ? null : reading || graphView.only ? null : (
            <SimControls
              definition={definition}
              values={values}
              onChange={change}
              lockAll={running || solvedNow || wrongReason}
              challenge={challenge}
              checkEffect={!running && mode !== 'challenge'}
              show={mode === 'learn' ? (activity ? [activity.control] : undefined) : prediction ? Object.keys(prediction.set) : undefined}
            />
          )}

          {reading || graphView.only ? null : tiles}
          {graph && mode !== 'learn' && !running ? <GraphHelp guide={graph} readouts={state.readouts} values={values} /> : null}
          <Text style={styles.note}>{definition.modelNote}</Text>
        </View>
      </View>
    </Card>
  );
}

// The numbers: the highlighted ones and the one being watched first, the rest on request.
function ReadoutTiles({ definition, watched, now, before }: { definition: SimDefinition; watched?: string; now: Record<string, number>; before: Record<string, number> }) {
  const styles = useThemedStyles(createStyles);
  const [all, setAll] = useState(false);
  const shown: SimReadout[] = definition.readouts.filter((readout) => !readout.hidden);
  const core = useMemo(() => coreReadouts(definition), [definition]);
  const first = all ? shown : shown.filter((readout) => core.includes(readout.key) || readout.key === watched);
  return (
    <View style={styles.tileWrap}>
      <View style={styles.tiles}>
        {first.map((readout) => {
          const value = now[readout.key] ?? 0;
          const was = before[readout.key] ?? 0;
          const decimals = readout.decimals ?? 0;
          const diff = Number((value - was).toFixed(decimals));
          const delta = readout.noDelta || readout.text ? null : diff === 0 ? 'no change' : `${diff > 0 ? '↑ +' : '↓ '}${diff.toFixed(decimals)}`;
          const changedText = readout.text && formatReadout(readout, now) !== formatReadout(readout, before);
          return (
            <View key={readout.key} style={[styles.tile, readout.primary && styles.tilePrimary]}>
              <Text style={styles.tileLabel}>{readout.label.toUpperCase()}</Text>
              <Text style={[styles.tileValue, readout.primary && styles.tileValuePrimary, readout.text && styles.tileValueText]}>{formatReadout(readout, now)}</Text>
              {delta ? <Text style={styles.tileDelta}>{delta}</Text> : changedText ? <Text style={styles.tileDelta}>{`was: ${formatReadout(readout, before)}`}</Text> : null}
            </View>
          );
        })}
      </View>
      {core.length < shown.length ? <Button label={all ? 'Fewer numbers' : `More numbers (${shown.length - first.length})`} size="sm" variant="ghost" onPress={() => setAll((value) => !value)} /> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { marginBottom: 16, gap: 14 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.primaryText, marginBottom: 6 },
    title: { fontSize: 21, fontWeight: '800', lineHeight: 28, color: colors.text, marginBottom: 6 },
    body: { fontSize: 15, lineHeight: 23, color: colors.textSecondary },
    tabs: { flexDirection: 'row', backgroundColor: colors.surfaceSunken, borderRadius: 14, padding: 4, gap: 4 },
    tab: { flexGrow: 1, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 4, alignItems: 'center' },
    tabOn: { backgroundColor: colors.surface },
    tabInner: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    tabText: { fontSize: 13.5, fontWeight: '800', color: colors.textSecondary },
    tabTextOn: { color: colors.primaryText },
    tabTextLocked: { color: colors.textTertiary },
    columns: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
    column: { gap: 12 },
    pictureSide: { flex: 1, minWidth: 0, gap: 12, ...webStyle({ position: 'sticky', top: 12 }) },
    pictureTop: { ...webStyle({ position: 'sticky', top: 0 }), zIndex: 5 },
    workSide: { flex: 1, minWidth: 0, gap: 14 },
    work: { gap: 14 },
    panel: { backgroundColor: colors.surfaceMuted, borderRadius: 16, padding: 14, gap: 10 },
    question: { fontSize: 16, lineHeight: 23, fontWeight: '800', color: colors.text },
    rule: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 },
    result: { backgroundColor: colors.primarySubtle, borderRadius: 12, padding: 12, gap: 4 },
    resultLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText },
    again: { paddingVertical: 6 },
    againText: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: colors.primaryText },
    explanation: { fontSize: 15, lineHeight: 23, color: colors.text },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { maxWidth: '100%', borderRadius: 999, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 9, paddingHorizontal: 14 },
    chipRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    chipTextOn: { color: colors.primaryText },
    goals: { gap: 6 },
    goal: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    goalMark: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
    goalMarkOn: { backgroundColor: colors.success, borderColor: colors.success },
    goalText: { fontSize: 14, fontWeight: '700', color: colors.textSecondary, flexShrink: 1 },
    goalTextOn: { color: colors.successText },
    success: { backgroundColor: colors.successSubtle, borderColor: colors.successBorder, borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 },
    successTitle: { fontSize: 15, fontWeight: '900', color: colors.successText },
    successText: { fontSize: 14, lineHeight: 21, color: colors.text },
    tileWrap: { gap: 4, alignItems: 'stretch' },
    tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    tile: { flexGrow: 1, flexBasis: 124, minWidth: 0, backgroundColor: colors.surfaceMuted, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, gap: 2 },
    tilePrimary: { backgroundColor: colors.primarySubtle },
    tileLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6, color: colors.textTertiary },
    tileValue: { fontSize: 20, fontWeight: '900', color: colors.text, fontVariant: ['tabular-nums'] },
    tileValuePrimary: { color: colors.primaryText },
    tileValueText: { fontSize: 15, lineHeight: 21 },
    tileDelta: { fontSize: 12, fontWeight: '800', color: colors.textTertiary, fontVariant: ['tabular-nums'] },
    note: { fontSize: 12, lineHeight: 18, color: colors.textTertiary },
  });
}
