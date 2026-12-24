// The pictures of a Micrograph drill (owner, 2026-12-23; data/micrographs/):
//   Name it, Spotter  one micrograph; its options are the ordinary list under it.
//   Work it out       clue by clue: each answer rules tissues out until one is left.
//   Same or not?      two micrographs side by side.
//   Tap it            tap the named part anywhere it can be seen.
// Once an answer is checked the clues light up on the picture itself (the rest is dimmed), each with a number;
// MicrographNotes, in the feedback, says what each number is and why the learner's choice does not fit.
// Loaded only when such a question is shown (question-card.tsx, results.tsx).
import { useId, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, Ellipse, G, Mask, Polyline, Rect } from 'react-native-svg';

import { figureUri, LoadingPicture } from '@/components/learning/figure-view';
import { useLayoutWidth } from '@/components/side-panel-store';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Paper, Radius, type ThemeColors } from '@/constants/theme';
import { ANOTHER_PART, describeTissue, getMicrograph, type KeyStep, labelSpot, leavesOf, type Mark, type Micrograph, MICROGRAPHS, partAt, PARTS, pathTo, picturesOf, setOfTissue, type Spot, TISSUES } from '@/data/micrographs';
import type { Answer, ChoiceQuestion } from '@/data/questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type StageProps = { question: ChoiceQuestion; value: Answer | undefined; onChange: (value: Answer) => void; onClear?: () => void; revealed: boolean; onReady?: () => void };

export default function MicrographStage(props: StageProps) {
  const { question, revealed, onReady } = props;
  const pictures = picturesOf(question.id);
  if (!pictures.length) return null;
  if (question.micro?.drill === 'same') return <SameStage pictures={pictures} revealed={revealed} onReady={onReady} />;
  if (question.micro?.drill === 'tap') return <TapStage {...props} picture={pictures[0]} />;
  if (question.micro?.drill === 'work') return <WorkStage {...props} picture={pictures[0]} />;
  return (
    <View style={{ marginBottom: 10 }}>
      <MicroPicture picture={pictures[0]} lit={revealed} onReady={onReady} />
    </View>
  );
}

const shape = (spot: Spot, tall: number, grow: number, fill: string, key: string) =>
  'line' in spot ? (
    <Polyline key={key} points={spot.line.map((n, i) => (i % 2 ? n * tall : n)).join(' ')} stroke={fill} strokeWidth={(spot.w + grow) * 2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
  ) : (
    <Ellipse key={key} cx={spot[0]} cy={spot[1] * tall} rx={spot[2] + grow} ry={spot[3] * tall + grow} fill={fill} />
  );

type Lit = { mark: Mark; tone: string; badge?: string };

/** The rest of the picture dimmed, the marked parts clear with a coloured edge. */
function Lights({ picture, lights }: { picture: Micrograph; lights: readonly Lit[] }) {
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);
  const id = `lit${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const tall = picture.height / picture.width;
  if (!lights.length) return null;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox={`0 0 100 ${100 * tall}`}>
        <Defs>
          <Mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={100} height={100 * tall}>
            <Rect x={0} y={0} width={100} height={100 * tall} fill="white" />
            {lights.flatMap(({ mark }) => mark.at.map((spot, i) => shape(spot, tall, 0, 'black', `${mark.part}${i}`)))}
          </Mask>
        </Defs>
        <G mask={`url(#${id})`}>
          <Rect x={0} y={0} width={100} height={100 * tall} fill={colors.overlay} />
          {lights.flatMap(({ mark, tone }) => mark.at.map((spot, i) => shape(spot, tall, 0.8, tone, `${mark.part}${i}`)))}
        </G>
      </Svg>
      {lights.map(({ mark, tone, badge }) => {
        if (!badge) return null;
        const [x, y] = labelSpot(mark.at[0]);
        return (
          <View key={mark.part} style={[styles.badge, { left: `${x}%`, top: `${y}%`, borderColor: tone }]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        );
      })}
    </View>
  );
}

/** The clues of a picture, all lit in one colour and numbered as MicrographNotes lists them. */
const clueLights = (picture: Micrograph, tone: string): Lit[] => picture.marks.map((mark, i) => ({ mark, tone, badge: String(i + 1) }));

/** One micrograph at its own shape, as large as the screen allows beside its question. */
function MicroPicture({ picture, lit, lights, onReady, onTap, dot, share = 1 }: { picture: Micrograph; lit?: boolean; lights?: readonly Lit[]; onReady?: () => void; onTap?: (x: number, y: number) => void; dot?: { x: number; y: number; tone: string } | null; /** Part of the usual height, where two are shown. */ share?: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { height } = useWindowDimensions();
  const box = useRef<View>(null);
  const aspect = picture.width / picture.height;
  const tallest = Math.max(240, Math.min(460, height * 0.5)) * share;
  const label = 'Micrograph for this question';
  function tapped(event: { nativeEvent: { locationX: number; locationY: number } }) {
    if (Platform.OS === 'web') {
      const rect = (box.current as unknown as HTMLElement | null)?.getBoundingClientRect();
      const { clientX, clientY } = event as unknown as MouseEvent;
      if (rect && rect.width && clientX) onTap?.(((clientX - rect.left) / rect.width) * 100, ((clientY - rect.top) / rect.height) * 100);
      return;
    }
    box.current?.measure((_x, _y, width, tall) => onTap?.((event.nativeEvent.locationX / width) * 100, (event.nativeEvent.locationY / tall) * 100));
  }
  const inside = (
    <>
      <LoadingPicture uri={figureUri(picture.src)} label={label} onReady={onReady} />
      <Lights picture={picture} lights={lights ?? (lit ? clueLights(picture, colors.accent) : [])} />
      {dot ? <View pointerEvents="none" style={[styles.dot, { left: `${dot.x}%`, top: `${dot.y}%`, borderColor: dot.tone }]} /> : null}
    </>
  );
  return (
    <View ref={box} style={[styles.canvas, { aspectRatio: aspect, maxWidth: tallest * aspect }]}>
      {inside}
      {onTap ? <Pressable onPress={tapped} accessibilityRole="imagebutton" accessibilityLabel="Micrograph: tap the part that is asked for" style={[StyleSheet.absoluteFill, styles.tapArea]} /> : null}
    </View>
  );
}

function SameStage({ pictures, revealed, onReady }: { pictures: readonly Micrograph[]; revealed: boolean; onReady?: () => void }) {
  const styles = useThemedStyles(createStyles);
  const loaded = useRef(new Set<string>());
  return (
    <View style={styles.pair}>
      {pictures.map((picture, i) => (
        <View key={picture.id} style={styles.half}>
          <MicroPicture picture={picture} share={0.72} onReady={() => { loaded.current.add(picture.id); if (loaded.current.size === pictures.length) onReady?.(); }} />
          <Text style={styles.caption}>{revealed ? `${i + 1}. ${TISSUES[picture.tissue].name}` : `Picture ${i + 1}`}</Text>
        </View>
      ))}
    </View>
  );
}

function TapStage({ question, picture, value, onChange, revealed, onReady }: StageProps & { picture: Micrograph }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const right = picture.marks.find((mark) => mark.part === question.micro?.part);
  const wrong = revealed && value !== question.answer;
  const chosen = typeof value === 'number' ? question.options[value] : null;
  const lights: Lit[] = revealed && right ? [{ mark: right, tone: colors.success }] : [];
  function tap(x: number, y: number) {
    setAt({ x, y });
    const part = partAt(picture, x, y);
    onChange(question.options.indexOf(part ? PARTS[part].name : ANOTHER_PART));
  }
  return (
    <View style={styles.stage}>
      <MicroPicture picture={picture} lights={lights} onReady={onReady} onTap={revealed ? undefined : tap} dot={at ? { ...at, tone: revealed ? (wrong ? colors.warning : colors.success) : colors.primary } : null} />
      <Text style={styles.hint} accessibilityLiveRegion="polite">
        {revealed
          ? `The lit part is right${right && right.at.length > 1 ? ' (any of them counts)' : ''}.${wrong && at && chosen ? ` You tapped: ${chosen[0].toLowerCase()}${chosen.slice(1)}.` : ''}`
          : value === undefined
            ? 'Tap it on the picture. If there are several, any one will do.'
            : 'Your tap is marked. Tap somewhere else to change it, or check your answer.'}
      </Text>
    </View>
  );
}

/** The steps from the top of a ladder along a path of options. */
function walk(key: KeyStep, path: readonly number[]) {
  const steps: KeyStep[] = [key];
  for (const option of path) {
    const next: KeyStep | string = steps[steps.length - 1].options[option].to;
    if (typeof next === 'string') return { steps, tissue: next };
    steps.push(next);
  }
  return { steps, tissue: null };
}

function WorkStage({ question, picture, value, onChange, onClear, revealed, onReady }: StageProps & { picture: Micrograph }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { key } = setOfTissue(picture.tissue);
  const all = leavesOf(key);
  // The picture beside the question where there is room.
  const wide = useLayoutWidth() >= 900;
  const [listed, setListed] = useState(false);
  const [path, setPath] = useState<number[]>(() => (typeof value === 'number' ? pathTo(key, all[value]) ?? [] : []));
  const { steps, tissue } = walk(key, path);
  const now = tissue === null ? steps[steps.length - 1] : null;
  const left = new Set(now ? leavesOf(now) : [tissue!]);
  const truth = pathTo(key, picture.tissue)!;
  const right = walk(key, truth).steps;

  function answer(option: number) {
    const next = [...path, option];
    setPath(next);
    const { tissue: found } = walk(key, next);
    if (found) onChange(all.indexOf(found));
  }
  function back(to: number) {
    setPath(path.slice(0, to));
    if (tissue !== null) onClear?.();
  }

  if (revealed) {
    // Each clue of the right way down, with where the learner turned off it.
    const off = truth.findIndex((option, i) => path[i] !== option);
    return (
      <View style={styles.stage}>
        <MicroPicture picture={picture} lit onReady={onReady} />
        <View style={styles.steps}>
          {right.map((step, i) => {
            const good = off < 0 || i < off;
            const said = i === off && path[i] !== undefined ? step.options[path[i]].label : null;
            return (
              <View key={step.ask} style={styles.step}>
                <Icon name={good ? 'check' : i === off ? 'close' : 'chevronRight'} size={15} color={good ? colors.success : i === off ? colors.warningStrong : colors.textTertiary} />
                <Text style={styles.stepText}>
                  {step.ask} <Text style={styles.stepAnswer}>{step.options[truth[i]].label}.</Text>
                  {said ? ` You said: ${said[0].toLowerCase()}${said.slice(1)}. This is where to look again.` : ''}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  }

  // One question at a time (owner, 2026-12-24: "I do not know if I am being asked a question or to
  // cross out certain possibilities"): the question and its answers in one box, what is ruled out
  // said in words, and the full list only when asked for.
  const list = (names: readonly string[]) => names.map((item) => TISSUES[item].name).join(', ');
  const beforeStep = path.length ? steps[path.length - 1] : null;
  const justOut = beforeStep ? leavesOf(beforeStep).filter((item) => !left.has(item)) : [];
  return (
    <View style={[styles.stage, wide && styles.stageWide]}>
      <View style={wide ? styles.sidePicture : undefined}>
        <MicroPicture picture={picture} onReady={onReady} />
      </View>
      <View style={[styles.sideAsk, wide && styles.sideAskWide]}>
        {now ? (
          <View style={styles.askBox}>
            <Text style={styles.askCount}>Question {path.length + 1} of {path.length + mostSteps(now)}{fewestSteps(now) !== mostSteps(now) ? ' at most' : ''}</Text>
            <Text style={styles.askText} accessibilityRole="header" accessibilityLiveRegion="polite">{now.ask}</Text>
            <Text style={styles.hint}>Look at the picture and tap one answer.</Text>
            {now.options.map((option, i) => (
              <Interactive key={option.label} onPress={() => answer(i)} accessibilityRole="button" accessibilityLabel={option.label} style={({ hovered }) => [styles.option, hovered && styles.optionHover]}>
                <View style={styles.letter}><Text style={styles.letterText}>{String.fromCharCode(65 + i)}</Text></View>
                <Text style={styles.optionText}>{option.label}</Text>
              </Interactive>
            ))}
          </View>
        ) : (
          <View style={styles.found}>
            <Text style={styles.askCount}>Your answers lead to</Text>
            <Text style={styles.foundText} accessibilityLiveRegion="polite">{TISSUES[tissue!].name}</Text>
            <Text style={styles.hint}>Happy with it? Press Check answer. If not, change one of your answers below.</Text>
          </View>
        )}
        {path.length ? (
          <View style={styles.answers}>
            <Text style={styles.noteTitle}>Your answers so far</Text>
            {path.map((option, i) => (
              <Interactive key={i} onPress={() => back(i)} accessibilityRole="button" accessibilityLabel={`Change: ${steps[i].ask} ${steps[i].options[option].label}`} style={({ hovered }) => [styles.step, hovered && styles.stepHover]}>
                <Text style={styles.stepText}>
                  {i + 1}. {steps[i].ask} <Text style={styles.stepAnswer}>{steps[i].options[option].label}</Text>
                </Text>
                <Text style={styles.change}>Change</Text>
              </Interactive>
            ))}
            {justOut.length ? <Text style={styles.hint}>Your last answer ruled out: {list(justOut)}.</Text> : null}
          </View>
        ) : null}
        {now ? (
          <View style={styles.answers}>
            <Interactive onPress={() => setListed(!listed)} accessibilityRole="button" accessibilityState={{ expanded: listed }} style={styles.listToggle}>
              <Text style={styles.change}>{listed ? 'Hide' : 'Show'} the {left.size} it could still be</Text>
            </Interactive>
            {listed ? <Text style={styles.hint}>{list([...left])}. The app works this list out from your answers: you do not cross anything out.</Text> : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

/** How many questions are still to come on a ladder, this one included. */
const mostSteps = (step: KeyStep): number => 1 + Math.max(...step.options.map((option) => (typeof option.to === 'string' ? 0 : mostSteps(option.to))));
const fewestSteps = (step: KeyStep): number => 1 + Math.min(...step.options.map((option) => (typeof option.to === 'string' ? 0 : fewestSteps(option.to))));

/** In the feedback: what to look for, what each number on the picture is, and what the learner's choice looks like instead. */
export function MicrographNotes({ question, value }: { question: ChoiceQuestion; value: Answer | undefined }) {
  const styles = useThemedStyles(createStyles);
  const pictures = picturesOf(question.id);
  if (!pictures.length) return null;
  const drill = question.micro?.drill;
  const picture = pictures[0];
  const { key } = setOfTissue(picture.tissue);
  const chosen =
    (drill === undefined || drill === 'work') && typeof value === 'number' && value !== question.answer
      ? leavesOf(key).find((tissue) => TISSUES[tissue].name === question.options[value])
      : undefined;
  const example = chosen ? exampleOf(chosen) : undefined;
  return (
    <View style={styles.notes}>
      {pictures.map((item, i) => (
        <View key={item.id} style={styles.noteBlock}>
          <Text style={styles.noteTitle}>{pictures.length > 1 ? `Look for in picture ${i + 1}` : drill === 'tap' ? 'This picture also shows' : 'Look for'}</Text>
          {item.clues.map((clue) => (
            <Text key={clue} style={styles.noteText}>• {clue}</Text>
          ))}
        </View>
      ))}
      {(drill === undefined || drill === 'work') && picture.marks.length ? (
        <View style={styles.noteBlock}>
          <Text style={styles.noteTitle}>Lit on the picture</Text>
          {picture.marks.map((mark, i) => (
            <Text key={mark.part} style={styles.noteText}>
              <Text style={styles.stepAnswer}>{i + 1}. {PARTS[mark.part].name}.</Text> {PARTS[mark.part].tell}
            </Text>
          ))}
        </View>
      ) : null}
      {chosen ? (
        <View style={styles.noteBlock}>
          <Text style={styles.noteTitle}>Why not your choice</Text>
          <View style={styles.compare}>
            {example ? <View style={styles.thumb}><MicroPicture picture={example} share={0.5} /></View> : null}
            <Text style={[styles.noteText, styles.compareText]}>{describeTissue(chosen)} Compare it with the picture above.</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

/** The clearest picture of a tissue, where it is not the first in the list. */
const EXAMPLE: Record<string, string> = { 'simple-cuboidal': 'bt035', 'columnar-goblet': 'bt041' };
const exampleOf = (tissue: string) => getMicrograph(EXAMPLE[tissue] ?? '') ?? MICROGRAPHS.find((picture) => picture.tissue === tissue);

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    stage: { gap: 10, marginTop: 4, marginBottom: 10 },
    canvas: { width: '100%', alignSelf: 'center', borderRadius: Radius.md, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, backgroundColor: Paper },
    tapArea: { ...(Platform.OS === 'web' ? ({ cursor: 'crosshair' } as object) : {}) },
    badge: { position: 'absolute', width: 20, height: 20, marginLeft: -10, marginTop: -10, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
    badgeText: { fontSize: 11, lineHeight: 14, fontWeight: '800', color: colors.text },
    dot: { position: 'absolute', width: 22, height: 22, marginLeft: -11, marginTop: -11, borderRadius: 11, borderWidth: 3 },
    pair: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4, marginBottom: 10, justifyContent: 'center' },
    half: { flexGrow: 1, flexBasis: 260, gap: 4, justifyContent: 'center' },
    caption: { fontSize: 12.5, lineHeight: 18, fontWeight: '600', color: colors.textSecondary, textAlign: 'center' },
    hint: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
    steps: { gap: 2 },
    step: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingVertical: 6, paddingHorizontal: 6, borderRadius: 8 },
    stepHover: { backgroundColor: colors.surfaceMuted },
    stepText: { flex: 1, minWidth: 0, fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    stepAnswer: { fontWeight: '700', color: colors.text },
    change: { fontSize: 12.5, lineHeight: 19, fontWeight: '600', color: colors.primaryText },
    stageWide: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
    sidePicture: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
    sideAsk: { gap: 14 },
    sideAskWide: { flexGrow: 1, flexBasis: 0, minWidth: 0 },
    askBox: { gap: 8, padding: 14, borderRadius: Radius.md, borderWidth: 1, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle },
    askCount: { fontSize: 12.5, lineHeight: 18, fontWeight: '700', color: colors.primaryText },
    askText: { fontSize: 19, lineHeight: 26, fontWeight: '700', color: colors.text },
    option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface },
    optionHover: { borderColor: colors.primary, backgroundColor: colors.surfaceMuted },
    letter: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.borderStrong },
    letterText: { fontSize: 13, lineHeight: 17, fontWeight: '700', color: colors.textSecondary },
    optionText: { flex: 1, minWidth: 0, fontSize: 15.5, lineHeight: 22, fontWeight: '600', color: colors.text },
    found: { gap: 4, padding: 14, borderRadius: Radius.md, borderWidth: 1, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle },
    foundText: { fontSize: 19, lineHeight: 26, fontWeight: '700', color: colors.text },
    answers: { gap: 2 },
    listToggle: { alignSelf: 'flex-start', paddingVertical: 4 },
    notes: { gap: 10, marginTop: 8 },
    noteBlock: { gap: 2 },
    noteTitle: { fontSize: 13, lineHeight: 19, fontWeight: '700', color: colors.text },
    noteText: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    compare: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 4 },
    thumb: { width: 150 },
    compareText: { flex: 1, minWidth: 160 },
  });
