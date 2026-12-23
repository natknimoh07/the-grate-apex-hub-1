// The picture of an Anatomy drill (owner, 2026-12-23): a 3D model made from the atlas, or one of the
// topic's labelled lecture diagrams. Which one, and what is on it: data/anatomy-drills/visuals/.
//   What gets hit?    tap the part you think is hit (or pick it from the list); once checked, the part
//                     lights up, and some cases ask what the patient loses.
//   Stack the layers  each part is numbered as you place it; at the end the layers come off one by one,
//                     or the route lights up step by step.
//   Find it           tap the named part. Its options are never listed, so the names do not give it away.
//   Name the lit part the Spotter's 3D stations: one part is lit, its name is picked from the list.
// Loaded only when a drill is opened (question-card.tsx). A drill with no honest picture shows none.
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { closestPins, FigureBoard, type BoardPin } from '@/components/learning/figure-view';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { DRILL_SCENES } from '@/data/anatomy-drills/scenes';
import type { AfterQuestion, CaseVisual, DrillPicture, LayerVisual, WhyVisual } from '@/data/anatomy-drills/visual-types';
import { DRILL_VISUALS } from '@/data/anatomy-drills/visuals';
import { getFigure } from '@/data/figures';
import { type Answer, type ChoiceQuestion, type OrderQuestion, stableShuffle } from '@/data/questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { DRILL_MODELS, DrillModel } from './drill-model';
import type { DrillModelState } from './drill-model-types';

const listOf = (value: string | readonly string[] | null | undefined): readonly string[] => (value ? (typeof value === 'string' ? [value] : value) : []);
const STEP_MS = 1400;
const PHONE = 700;

type StageProps = { question: ChoiceQuestion | OrderQuestion; value: Answer | undefined; onChange: (value: Answer) => void; revealed: boolean; /** The 3D model has loaded (a station's clock starts then). */ onReady?: () => void };

export default function DrillStage({ question, value, onChange, revealed, onReady }: StageProps) {
  const [, topicId, kind, ...rest] = question.id.split(':');
  const visuals = DRILL_VISUALS[topicId];
  if (question.type === 'choice' && question.find) return <FindStage question={question} topicId={topicId} value={value} onChange={onChange} revealed={revealed} onReady={onReady} />;
  if (question.type === 'choice' && question.model) return <NameStage question={question} topicId={topicId} value={value} revealed={revealed} onReady={onReady} />;
  const id = rest.join(':');
  if (question.type === 'choice' && kind === 'cases' && visuals?.cases[id]) return <CaseStage question={question} topicId={topicId} visual={visuals.cases[id]} value={value} onChange={onChange} revealed={revealed} />;
  if (question.type === 'order' && kind === 'layers' && visuals?.layers[id]) return <LayerStage question={question} topicId={topicId} visual={visuals.layers[id]} value={value} onChange={onChange} revealed={revealed} />;
  return null;
}

/** Draws a drill's picture, 3D or flat, from one description of what is on it. */
function Picture({ picture, topicId, state, onTap, onReady, hint }: { picture: DrillPicture; topicId: string; state: DrillModelState; onTap?: (ref: string) => void; onReady?: () => void; hint: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const phone = useWindowDimensions().width < PHONE;
  // One message per change of picture, not per render.
  const key = JSON.stringify(state);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shown = useMemo<DrillModelState>(() => ({ ...state, hide: picture.scene ? picture.hide : undefined, solid: picture.scene ? picture.solid : undefined, view: picture.scene ? { focus: picture.focus, dir: picture.dir, zoom: picture.zoom } : undefined }), [key, picture]);

  let body;
  let small = false;
  let note = '';
  if (picture.scene !== undefined) {
    if (!DRILL_MODELS) return null;
    const about = DRILL_SCENES[picture.scene];
    small = Boolean(about?.fine);
    if (about?.thickened) note = 'Thin nerves and vessels are drawn thicker than life so you can see them.';
    body = <DrillModel scene={picture.scene} state={shown} onTap={onTap} onReady={onReady} />;
  } else {
    const figure = getFigure(`${topicId}:${picture.figure}`);
    if (!figure) return null;
    const refs = [...new Set([...listOf(state.tap), ...Object.keys(state.badges ?? {}), ...listOf(state.glow), ...listOf(state.wrong), ...listOf(state.picked)])];
    small = Boolean(state.tap && closestPins(figure, state.tap, 330) < 30);
    const pins = refs.map((ref, i): BoardPin => {
      const lit = state.glow?.includes(ref), wrong = state.wrong?.includes(ref), picked = state.picked?.includes(ref);
      const name = state.names?.[ref];
      return {
        spot: ref,
        text: state.badges?.[ref] ?? (state.badges ? '' : lit ? '✓' : wrong ? '✗' : state.tap ? String.fromCharCode(65 + i) : ''),
        tone: lit ? 'done' : wrong ? 'wrong' : picked ? 'selected' : 'idle',
        onPress: state.tap?.includes(ref) && onTap ? () => onTap(ref) : undefined,
        label: name ?? `Pin ${String.fromCharCode(65 + i)}`,
      };
    });
    body = <FigureBoard figure={figure} pins={pins} uncovered={Object.keys(state.names ?? {})} />;
  }
  return (
    <View style={styles.stage}>
      {body}
      <Text style={styles.hint}>{[hint, note].filter(Boolean).join(' ')}</Text>
      {phone && small ? (
        <View style={styles.better}>
          <Icon name="info" size={14} color={colors.textTertiary} />
          <Text style={styles.hint}>Small parts here: this one is easier to see on a computer. {picture.scene ? 'On a phone, pinch to zoom in.' : ''}</Text>
        </View>
      ) : null}
    </View>
  );
}

const TURN = 'Drag to turn it, pinch or scroll to zoom.';

function CaseStage({ question, topicId, visual, value, onChange, revealed }: { question: ChoiceQuestion; topicId: string; visual: CaseVisual; value: Answer | undefined; onChange: (value: Answer) => void; revealed: boolean }) {
  const refs = [listOf(visual.hit), ...(visual.wrong ?? [null, null, null]).map(listOf)];
  const canTap = refs.filter((list) => list.length).length >= 3;
  const chosen = typeof value === 'number' ? value : null;
  const picked = chosen !== null ? refs[chosen] ?? [] : [];
  const scene = visual.scene !== undefined;
  const nameOf = (ref: string, option: number) => (visual.scene !== undefined ? DRILL_SCENES[visual.scene]?.parts[ref] : getFigure(`${topicId}:${visual.figure}`)?.spots.find((spot) => spot.id === ref)?.label) ?? question.options[option];
  const mark = visual.mark && (revealed || !visual.mark.after) ? { kind: visual.mark.kind, at: visual.mark.at } : null;
  const state: DrillModelState = revealed
    ? {
        tap: null,
        glow: refs[0],
        wrong: chosen ? picked : [],
        names: Object.fromEntries([...refs[0].map((ref) => [ref, nameOf(ref, 0)]), ...(chosen ? picked.map((ref) => [ref, nameOf(ref, chosen)]) : [])]),
        quiet: true,
        mark,
      }
    : { tap: canTap ? refs.flat() : null, picked: canTap ? picked : [], quiet: canTap, mark };
  const hint = revealed
    ? `${scene ? 'Red' : 'The tick'} shows what the answer is about.${chosen && picked.length ? ` ${scene ? 'Orange' : 'The cross'} is what you chose.` : ''}`
    : canTap
      ? `Tap the part you think it is, or pick from the list. ${picked.length ? 'Your choice is marked in both. ' : ''}${scene ? TURN : ''}`
      : `Look at where things lie, then pick from the list. ${scene ? TURN : ''}`;
  return (
    <>
      <Picture picture={visual} topicId={topicId} state={state} hint={hint} onTap={(ref) => { const option = refs.findIndex((list) => list.includes(ref)); if (option >= 0 && !revealed) onChange(option); }} />
      {revealed && visual.then ? <After question={visual.then} seed={question.id} /> : null}
    </>
  );
}

/** One part of a 3D model to be named: it alone is solid, and green; everything else is faded, so a deep part shows through what covers it. */
function NameStage({ question, topicId, value, revealed, onReady }: { question: ChoiceQuestion; topicId: string; value: Answer | undefined; revealed: boolean; onReady?: () => void }) {
  const { scene, refs } = question.model!;
  const right = refs[question.answer];
  const wrong = revealed && typeof value === 'number' && value !== question.answer ? [refs[value]] : [];
  const picture = useMemo<DrillPicture>(() => ({ scene, focus: refs, zoom: 0.85 }), [scene, refs]);
  const state: DrillModelState = revealed
    ? { tap: null, glow: [right], good: true, wrong, quiet: true, names: Object.fromEntries([right, ...wrong].map((ref) => [ref, question.options[refs.indexOf(ref)]])) }
    : { tap: null, glow: [right], good: true, quiet: true };
  const hint = revealed ? `Green is the part that was marked.${wrong.length ? ' Orange is what you chose.' : ''}` : `The part to name is solid green; everything else is faded. ${TURN}`;
  return <Picture picture={picture} topicId={topicId} state={state} onReady={onReady} hint={hint} />;
}

function FindStage({ question, topicId, value, onChange, revealed, onReady }: { question: ChoiceQuestion; topicId: string; value: Answer | undefined; onChange: (value: Answer) => void; revealed: boolean; onReady?: () => void }) {
  const find = question.find!;
  const { refs } = find;
  const chosen = typeof value === 'number' ? value : null;
  const wrong = chosen !== null && chosen !== question.answer ? [refs[chosen]] : [];
  const right = refs[question.answer];
  // The pins of a diagram are lettered in the order they lie, not with the answer first.
  const figure = 'figure' in find ? getFigure(find.figure) : undefined;
  const at = (ref: string) => figure?.spots.find((spot) => spot.id === ref);
  const tap = figure ? [...refs].sort((a, b) => (at(a)?.y ?? 0) - (at(b)?.y ?? 0) || (at(a)?.x ?? 0) - (at(b)?.x ?? 0)) : refs;
  const picture = useMemo<DrillPicture>(() => ('scene' in find ? { scene: find.scene, focus: find.refs, zoom: 0.85 } : { figure: find.figure.split(':')[1] }), [find]);
  const state: DrillModelState = revealed
    ? { tap: null, glow: [right], good: true, wrong, quiet: true, names: Object.fromEntries([right, ...wrong].map((ref) => [ref, question.options[refs.indexOf(ref)]])) }
    : { tap, picked: chosen !== null ? [refs[chosen]] : [], quiet: true };
  const scene = 'scene' in find;
  const hint = revealed
    ? `${scene ? 'Green' : 'The tick'} is the right part.${wrong.length ? ` ${scene ? 'Orange' : 'The cross'} is what you tapped.` : ''}`
    : `${chosen !== null ? 'Marked. Tap another to change it, or check your answer.' : scene ? 'The four parts you can tap are solid; the rest is faded.' : 'Tap the pin whose line points to it.'} ${scene ? TURN : ''}`;
  return <Picture picture={picture} topicId={topicId} state={state} hint={hint} onReady={onReady} onTap={(ref) => { if (!revealed && refs.includes(ref)) onChange(refs.indexOf(ref)); }} />;
}

function LayerStage({ question, topicId, visual, value, onChange, revealed }: { question: OrderQuestion; topicId: string; visual: LayerVisual; value: Answer | undefined; onChange: (value: Answer) => void; revealed: boolean }) {
  const styles = useThemedStyles(createStyles);
  const still = useReducedMotion();
  const placed = Array.isArray(value) ? (value as number[]) : [];
  const last = question.items.length - 1;
  // Walk through the right order once it is checked; an answer looked back at opens at the end.
  const [step, setStep] = useState(revealed || still ? last : -1);
  const [playing, setPlaying] = useState(!revealed && !still);
  useEffect(() => {
    if (!revealed || !playing) return;
    const timer = setTimeout(() => { if (step >= last) setPlaying(false); else setStep(step + 1); }, step < 0 ? 500 : STEP_MS);
    return () => clearTimeout(timer);
  }, [revealed, playing, step, last]);

  const refs = visual.steps.map(listOf);
  const missing = question.items.filter((_, i) => !refs[i].length);
  const peel = visual.how === 'peel' && visual.scene !== undefined;
  let state: DrillModelState;
  let hint: string;
  if (revealed) {
    const now = Math.max(0, step);
    const lit = step < 0 ? [] : refs[now];
    state = {
      tap: null,
      glow: lit,
      good: true,
      gone: peel ? refs.slice(0, now).flat() : [],
      // One number per step: the first part carries it.
      badges: Object.fromEntries(refs.flatMap((list, i) => (list.length && i <= step && !(peel && i < now) ? [[list[0], String(i + 1)]] : []))),
      names: visual.scene !== undefined ? {} : Object.fromEntries(lit.map((ref) => [ref, ''])),
    };
    hint = '';
  } else {
    state = {
      // Buried layers cannot be reached, so peeling drills are ordered from the list.
      tap: visual.how === 'trace' ? refs.filter((_, i) => !placed.includes(i)).flat() : null,
      picked: placed.length ? refs[placed[placed.length - 1]] : [],
      badges: Object.fromEntries(placed.flatMap((item, place) => refs[item].map((ref) => [ref, String(place + 1)]))),
    };
    hint = `${visual.how === 'trace' ? 'Tap the parts in order, or use the list: each gets its number here.' : 'Order them in the list: each gets its number here, and at the end the layers come off one by one.'} ${missing.length ? `Not on this picture: ${missing.join('; ')}. ` : ''}${visual.scene !== undefined ? TURN : ''}`;
  }
  return (
    <>
      <Picture picture={visual} topicId={topicId} state={state} hint={hint} onTap={(ref) => { const item = refs.findIndex((list) => list.includes(ref)); if (item >= 0 && !revealed && !placed.includes(item)) onChange([...placed, item]); }} />
      {revealed ? (
        <View style={styles.walk}>
          <Text style={styles.walkText} accessibilityLiveRegion="polite">
            {step < 0 ? 'The right order…' : `${step + 1}. ${question.items[step]}${refs[step].length ? '' : ' (not on this picture)'}`}
          </Text>
          <View style={styles.row}>
            <Button label={peel ? 'Layer before' : 'Step before'} size="sm" variant="secondary" disabled={step <= 0} onPress={() => { setPlaying(false); setStep(step - 1); }} />
            <Button label={peel ? 'Next layer' : 'Next step'} size="sm" variant="secondary" disabled={step >= last} onPress={() => { setPlaying(false); setStep(step + 1); }} />
            {!playing && step >= last ? <Button label={peel ? 'Peel it again' : 'Play again'} size="sm" variant="ghost" onPress={() => { setStep(still ? 0 : -1); setPlaying(!still); }} /> : null}
          </View>
        </View>
      ) : null}
    </>
  );
}

/** "What does the patient lose?": a second thought about the same injury. Practice only, not recorded. */
function After({ question, seed }: { question: AfterQuestion; seed: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [picked, setPicked] = useState<number | null>(null);
  const options = [question.right, ...question.wrong];
  const order = useMemo(() => stableShuffle(3, `${seed}:then`), [seed]);
  return (
    <View style={styles.after}>
      <Text style={styles.afterTitle}>{question.q}</Text>
      {order.map((index) => {
        const right = picked !== null && index === 0;
        const wrong = picked === index && index !== 0;
        return (
          <Interactive
            key={index}
            onPress={() => setPicked(index)}
            disabled={picked !== null}
            accessibilityRole="button"
            accessibilityLabel={options[index]}
            style={({ hovered }) => [styles.option, hovered && picked === null && styles.optionHover, right && styles.optionRight, wrong && styles.optionWrong]}
          >
            <Text style={styles.optionText}>{options[index]}</Text>
            {right ? <Icon name="check" size={15} color={colors.successText} /> : null}
          </Interactive>
        );
      })}
      <Text style={styles.hint}>{picked === null ? 'Extra practice: this one is not counted.' : `${picked === 0 ? 'Yes.' : 'Not quite.'} ${question.why}`}</Text>
    </View>
  );
}

/** The parts behind a "Why is it there?" reason, lit in place. */
export function WhyPicture({ topicId, id }: { topicId: string; id: string }) {
  const visual: WhyVisual | undefined = DRILL_VISUALS[topicId]?.why[id];
  if (!visual) return null;
  const names = Object.fromEntries(visual.show.map((ref) => [ref, visual.scene !== undefined ? DRILL_SCENES[visual.scene]?.parts[ref] ?? 'Here' : '']));
  return <Picture picture={visual} topicId={topicId} state={{ tap: null, picked: visual.show, names, quiet: true }} hint={visual.scene !== undefined ? `Lit: where it lies. ${TURN}` : 'The marked parts are the ones the reason is about.'} />;
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    stage: { gap: 6, marginTop: 4, marginBottom: 10 },
    hint: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary, flexShrink: 1 },
    better: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
    walk: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 10, marginBottom: 10, borderRadius: 10, backgroundColor: colors.surfaceMuted },
    walkText: { fontSize: 14.5, lineHeight: 20, fontWeight: '600', color: colors.text, flexShrink: 1, flexGrow: 1, minWidth: 180 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    after: { gap: 8, padding: 12, marginBottom: 10, borderRadius: 10, backgroundColor: colors.surfaceMuted },
    afterTitle: { fontSize: 15, lineHeight: 21, fontWeight: '600', color: colors.text },
    option: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    optionHover: { borderColor: colors.primaryBorder },
    optionRight: { borderColor: colors.success },
    optionWrong: { borderColor: colors.warningStrong },
    optionText: { fontSize: 14, lineHeight: 20, color: colors.text, flexShrink: 1 },
  });
