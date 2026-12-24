import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { blockedSteps, buildsUp, levels, type Pathway, questionsFor, runsOut, type Signal, type Step, wordsOf } from '@/data/pathways/types';
import { markStudyActivity } from '@/data/progress';
import { makeRng } from '@/data/worked-problems/types';
import { useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// The Pathways tab of a lesson (owner, 2026-12-23): block one enzyme and say what follows before
// looking; change a signal (a meal, fasting, no oxygen) and say what it does; or read a case and tap
// the enzyme that is missing. Every fact is in data/pathways/. Practice: nothing is recorded.

type Mode = 'block' | 'signal' | 'case';
const MODES: Record<Mode, string> = { block: 'Block one', signal: 'Signals', case: 'Find it' };
const seed = () => Math.floor(Math.random() * 1e9);
const studied = () => void markStudyActivity().catch(() => undefined);
const list = (items: string[]) => items.join('; ');

export function PathwayPractice({ pathways }: { pathways: readonly Pathway[] }) {
  const [id, setId] = useState(pathways[0].id);
  const [mode, setMode] = useState<Mode>('block');
  const pathway = pathways.find((item) => item.id === id) ?? pathways[0];
  const modes = (Object.keys(MODES) as Mode[]).filter((value) => value !== 'signal' || pathway.signals?.length);
  const open = modes.includes(mode) ? mode : 'block';
  return (
    <View style={{ gap: 14 }}>
      {pathways.length > 1 ? <SegmentedControl label="Pathway" options={pathways.map((item) => ({ value: item.id, label: item.name }))} value={pathway.id} onChange={setId} /> : null}
      <SegmentedControl label="What to do" options={modes.map((value) => ({ value, label: MODES[value] }))} value={open} onChange={setMode} />
      {open === 'block' ? <BlockIt key={pathway.id} pathway={pathway} /> : open === 'signal' ? <SignalIt key={pathway.id} pathway={pathway} /> : <CaseIt key={pathway.id} pathway={pathway} />}
    </View>
  );
}

/** The pathway as a column: substance, enzyme, substance. */
function Chain({ pathway, blocked, signal, onPick, picked }: { pathway: Pathway; blocked: string | null; signal?: Signal | null; onPick?: (enzyme: string) => void; picked?: string[] }) {
  const styles = useThemedStyles(createStyles);
  const level = levels(pathway, blocked);
  const words = wordsOf(pathway);
  const substance = (name: string) => {
    const state = level[name];
    return (
      <View style={[styles.substance, state === 'high' && styles.high, state === 'low' && styles.low]}>
        <Text style={[styles.substanceText, state === 'low' && styles.lowText]}>{name}</Text>
        {state === 'normal' ? null : <Text style={[styles.tag, state === 'high' ? styles.tagHigh : styles.lowText]}>{state === 'high' ? `▲ ${words.up}` : `▼ ${words.down}`}</Text>}
      </View>
    );
  };
  const branches = (name: string) =>
    (pathway.side ?? []).filter((branch) => branch.at === name).map((branch) => (
      <View key={branch.to} style={styles.branch}>
        <Text style={styles.enzyme}>{branch.enzyme}</Text>
        <Text style={styles.substanceText}>→ {branch.to}</Text>
        {branch.does ? <Text style={styles.does}>{branch.does}</Text> : null}
      </View>
    ));
  const enzyme = (step: Step, index: number) => {
    const stopped = step.enzyme === blocked;
    const acted = signal?.acts === step.enzyme ? signal.effect : null;
    const tried = !stopped && picked?.includes(step.enzyme);
    const row = (
      <View style={styles.enzymeRow}>
        <View style={[styles.arrow, (stopped || acted === 'slower') && styles.arrowStopped, acted === 'faster' && styles.arrowFaster]} />
        <View style={styles.flex}>
          <Text style={[styles.enzyme, stopped && styles.stopped, tried && styles.tried]}>{step.enzyme}{stopped ? ' (blocked)' : acted ? ` (${acted})` : ''}</Text>
          {step.where ? <Text style={styles.tiny}>{step.where}</Text> : null}
          {step.does && !onPick ? <Text style={styles.does}>{step.does}</Text> : null}
        </View>
      </View>
    );
    return onPick ? (
      <Interactive onPress={() => onPick(step.enzyme)} accessibilityRole="button" accessibilityLabel={`The missing enzyme is ${step.enzyme}`} style={styles.enzymeTap}>{row}</Interactive>
    ) : (
      <View accessible accessibilityLabel={`Step ${index + 1}: ${step.enzyme}${stopped ? ', blocked' : ''}`}>{row}</View>
    );
  };
  return (
    <View style={styles.chain}>
      {substance(pathway.start)}
      {onPick ? null : branches(pathway.start)}
      {pathway.steps.map((step, index) => (
        <View key={step.enzyme}>
          {enzyme(step, index)}
          {substance(step.to)}
          {onPick ? null : branches(step.to)}
        </View>
      ))}
    </View>
  );
}

function Ask({ question, options, answer, onDone }: { question: string; options: string[]; answer: number; onDone: (right: boolean) => void }) {
  const styles = useThemedStyles(createStyles);
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <View style={styles.ask}>
      <Text style={styles.question}>{question}</Text>
      {options.map((label, index) => {
        const right = picked !== null && index === answer;
        const wrong = picked === index && !right;
        return (
          <Interactive
            key={label}
            disabled={picked !== null} dimDisabled={false}
            onPress={() => {
              setPicked(index);
              if (index === answer) correctFeedback();
              else wrongFeedback();
              onDone(index === answer);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: picked === index }}
            accessibilityLabel={`${label}${right ? ', the right answer' : wrong ? ', not right' : ''}`}
            style={[styles.option, right && styles.optionRight, wrong && styles.optionWrong]}
          >
            <Text style={styles.optionText}>{right ? '✓ ' : wrong ? '✕ ' : ''}{label}</Text>
          </Interactive>
        );
      })}
    </View>
  );
}

/** The right answer among up to three, shuffled the same way for one round. */
function choices(right: string, wrong: string[], round: number): { options: string[]; answer: number } {
  const rng = makeRng(round);
  const pool = [...new Set(wrong)].filter((item) => item !== right);
  const options: string[] = [];
  while (options.length < 2 && pool.length) options.push(...pool.splice(rng.int(0, pool.length - 1), 1));
  const answer = rng.int(0, options.length);
  options.splice(answer, 0, right);
  return { options, answer };
}

function BlockIt({ pathway }: { pathway: Pathway }) {
  const styles = useThemedStyles(createStyles);
  const steps = blockedSteps(pathway);
  const [blocked, setBlocked] = useState<string | null>(null);
  const [round, setRound] = useState(seed);
  const [stage, setStage] = useState(0); // questions answered, 0–3
  const [missed, setMissed] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const step = steps.find((item) => item.enzyme === blocked);
  const words = wordsOf(pathway);
  const asks = useMemo(() => (blocked ? questionsFor(pathway, blocked).map((ask, i) => ({ q: ask.q, ...choices(ask.right, ask.wrong, round + i) })) : []), [pathway, blocked, round]);
  const start = (enzyme: string) => {
    setBlocked(enzyme);
    setStage(0);
    setMissed(0);
    setRound(seed());
  };
  const finished = stage >= 3;
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">{pathway.name}</Text>
      <Text style={styles.body}>{pathway.intro}</Text>
      <View style={styles.choose}>
        <Text style={styles.question}>Which one shall we block?</Text>
        <Text style={styles.small}>{done.length ? `${done.length} of ${steps.length} predicted correctly` : 'You will say what happens before you see it.'}</Text>
        <View style={styles.chips}>
          {steps.map((item) => (
            <Interactive key={item.enzyme} onPress={() => start(item.enzyme)} accessibilityRole="button" accessibilityState={{ selected: item.enzyme === blocked }} style={[styles.chip, item.enzyme === blocked && styles.chipOn]}>
              <Text style={[styles.chipText, item.enzyme === blocked && styles.chipTextOn]}>{done.includes(item.enzyme) ? '✓ ' : ''}{item.enzyme}</Text>
            </Interactive>
          ))}
        </View>
      </View>
      {step
        ? asks.slice(0, Math.min(stage + 1, 3)).map((ask, index) => (
            <Ask
              key={`${blocked}${round}${index}`}
              question={ask.q}
              options={ask.options}
              answer={ask.answer}
              onDone={(right) => {
                const misses = missed + (right ? 0 : 1);
                setMissed(misses);
                setStage(index + 1);
                if (index < 2) return;
                studied();
                if (!misses) setDone((list) => [...new Set([...list, step.enzyme])]);
              }}
            />
          ))
        : null}
      {step && finished ? (
        <View style={styles.result}>
          <InlineNotice tone={missed ? 'info' : 'success'} title={step.block.name} message={step.block.why} />
          <Text style={styles.body}><Text style={styles.strong}>{words.up}: </Text>{list(buildsUp(pathway, step.enzyme))}.</Text>
          <Text style={styles.body}><Text style={styles.strong}>{words.down}: </Text>{list(runsOut(pathway, step.enzyme))}.</Text>
          {step.block.test ? <Text style={styles.body}><Text style={styles.strong}>In the laboratory: </Text>{step.block.test}</Text> : null}
          {missed ? <Button label="Try this one again" variant="secondary" onPress={() => start(step.enzyme)} /> : null}
        </View>
      ) : null}
      <Chain pathway={pathway} blocked={finished ? blocked : null} />
      <Text style={styles.body}><Text style={styles.strong}>Remember: </Text>{pathway.note}</Text>
    </Card>
  );
}

const EFFECTS = ['It speeds up', 'It slows down'];

function SignalIt({ pathway }: { pathway: Pathway }) {
  const styles = useThemedStyles(createStyles);
  const signals = pathway.signals ?? [];
  const [id, setId] = useState<string | null>(null);
  const [round, setRound] = useState(seed);
  const [stage, setStage] = useState(0);
  const signal = signals.find((item) => item.id === id) ?? null;
  const acts = useMemo(() => (signal ? choices(signal.acts, pathway.steps.map((step) => step.enzyme), round) : null), [signal, pathway, round]);
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">{pathway.name}</Text>
      <Text style={styles.body}>Nothing is broken here. One thing in the body changes, and the pathway answers it.</Text>
      <View style={styles.choose}>
        <Text style={styles.question}>What changes?</Text>
        <View style={styles.chips}>
          {signals.map((item) => (
            <Interactive key={item.id} onPress={() => { setId(item.id); setStage(0); setRound(seed()); }} accessibilityRole="button" accessibilityState={{ selected: item.id === id }} style={[styles.chip, item.id === id && styles.chipOn]}>
              <Text style={[styles.chipText, item.id === id && styles.chipTextOn]}>{item.label}</Text>
            </Interactive>
          ))}
        </View>
      </View>
      {signal && acts ? (
        <>
          <Ask key={`e${round}`} question="What happens to the pathway?" options={EFFECTS} answer={signal.effect === 'faster' ? 0 : 1} onDone={() => setStage(1)} />
          {stage >= 1 ? <Ask key={`a${round}`} question="Which step does it act on?" options={acts.options} answer={acts.answer} onDone={() => { setStage(2); studied(); }} /> : null}
          {stage >= 2 ? <InlineNotice tone="info" title={`${signal.acts} goes ${signal.effect}`} message={signal.why} /> : null}
        </>
      ) : null}
      <Chain pathway={pathway} blocked={null} signal={stage >= 2 ? signal : null} />
    </Card>
  );
}

function CaseIt({ pathway }: { pathway: Pathway }) {
  const styles = useThemedStyles(createStyles);
  const steps = blockedSteps(pathway);
  const [first] = useState(() => makeRng(seed()).int(0, steps.length - 1));
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  // Steps through every case of the pathway before one comes back.
  const stride = steps.length > 2 && steps.length % 2 ? 2 : 1;
  const step = steps[(first + turn * stride) % steps.length];
  const words = wordsOf(pathway);
  const solved = picked.includes(step.enzyme);
  const last = picked[picked.length - 1];
  const other = !solved && last ? pathway.steps.find((item) => item.enzyme === last) : undefined;
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">Case {(turn % steps.length) + 1} of {steps.length}</Text>
      <View style={styles.caseBox}>
        {[...step.block.signs, ...(step.block.test ? [step.block.test] : [])].map((line) => <Text key={line} style={styles.sign}>{line}</Text>)}
      </View>
      <Text style={styles.small}>Which step has stopped? Tap it below.</Text>
      {solved ? (
        <View style={styles.result}>
          <InlineNotice tone="success" title={step.block.name} message={step.block.why} />
          <Text style={styles.body}><Text style={styles.strong}>{words.up}: </Text>{list(buildsUp(pathway, step.enzyme))}.</Text>
          <Button label="Next case" onPress={() => { setTurn(turn + 1); setPicked([]); }} />
        </View>
      ) : other ? (
        <InlineNotice tone="warning" title={`Not ${other.enzyme}`} message={other.block ? `Losing that step gives this instead: ${other.block.signs[0]}.` : 'Think about which substance is left behind, then try the step just after it.'} />
      ) : null}
      <Chain
        pathway={pathway}
        blocked={solved ? step.enzyme : null}
        picked={picked}
        onPick={(enzyme) => {
          if (solved || picked.includes(enzyme)) return;
          setPicked([...picked, enzyme]);
          if (enzyme !== step.enzyme) return wrongFeedback();
          correctFeedback();
          studied();
        }}
      />
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    card: { gap: 14 },
    title: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { fontWeight: '700', color: colors.text },
    small: { ...Type.caption, color: colors.textSecondary },
    tiny: { fontSize: 12, lineHeight: 16, color: colors.textTertiary },
    does: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    choose: { gap: 6 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
    chip: { maxWidth: '100%', minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
    chipTextOn: { color: colors.primaryText },
    chain: { gap: 0 },
    substance: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted },
    substanceText: { flexShrink: 1, fontSize: 15, fontWeight: '700', color: colors.text },
    high: { borderColor: colors.error, borderWidth: 2 },
    low: { borderStyle: 'dashed', backgroundColor: 'transparent' },
    lowText: { color: colors.textTertiary },
    tag: { fontSize: 12.5, fontWeight: '700' },
    tagHigh: { color: colors.error },
    enzymeRow: { flexDirection: 'row', gap: 12, paddingVertical: 2, minHeight: 34 },
    enzymeTap: { borderRadius: 8, minHeight: 44 },
    arrow: { width: 2, marginLeft: 18, backgroundColor: colors.borderStrong },
    arrowStopped: { width: 4, marginLeft: 17, backgroundColor: colors.error },
    arrowFaster: { width: 6, marginLeft: 16, backgroundColor: colors.success },
    enzyme: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: colors.textSecondary, marginTop: 4 },
    stopped: { color: colors.error, fontWeight: '700' },
    tried: { textDecorationLine: 'line-through', color: colors.textTertiary },
    branch: { marginLeft: 32, marginVertical: 6, paddingLeft: 10, gap: 2, borderLeftWidth: 2, borderLeftColor: colors.border },
    ask: { gap: 8 },
    question: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: colors.text },
    option: { minHeight: 44, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    optionRight: { borderColor: colors.success, borderWidth: 2 },
    optionWrong: { borderColor: colors.error, borderWidth: 2 },
    optionText: { fontSize: 15, lineHeight: 22, color: colors.text },
    result: { gap: 10 },
    caseBox: { gap: 8, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted },
    sign: { fontSize: 16, lineHeight: 24, color: colors.text },
  });
}
