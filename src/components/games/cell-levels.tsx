import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { levels } from '@/data/pathways/types';
import { FULL_MAPS } from '@/data/run-the-cell';
import { type Board, deal, hiddenCells, isStep, type Part, shuffled, starsFor } from '@/data/run-the-cell/board';
import { STAGES, VALVES } from '@/data/run-the-cell/day';
import { faults, runTasks, totals } from '@/data/run-the-cell/levels';
import { makeRng } from '@/data/worked-problems/types';
import { useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

import { CellBoard, type CellState } from './cell-board';
import { type Feedback, Tray } from './game-parts';

/** What a level hands back: how many misses, and the cells to repair on later days. */
export type Finish = (result: { stars: number; missed: number[] }) => void;
const seed = () => Math.floor(Math.random() * 1e9);

export function Count({ done, total, misses }: { done: number; total: number; misses: number }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.count}>
      <View style={styles.flex}><ProgressBar value={total ? done / total : 0} /></View>
      <Text style={styles.small}>{done} of {total} · {misses === 0 ? 'no misses' : misses === 1 ? '1 miss' : `${misses} misses`}</Text>
    </View>
  );
}

// ── Build it / Fill it ──────────────────────────────────────────────

export function BuildLevel({ board, part, onDone }: { board: Board; part: Part; onDone: Finish }) {
  const styles = useThemedStyles(createStyles);
  const [cards] = useState(() => deal(board, part, FULL_MAPS, makeRng(seed())));
  const [turn, setTurn] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const [misses, setMisses] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [flash, setFlash] = useState<{ cell: number; state: CellState } | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const card = cards[turn];
  const strangers = cards.some((item) => item.cell === null);
  const states: Record<number, CellState> = {};
  for (const cell of hiddenCells(board, part)) if (!placed.includes(cell)) states[cell] = 'covered';
  if (flash) states[flash.cell] = flash.state;

  const next = (nowPlaced: number[], nowMisses: number, nowMissed: number[]) => {
    setTries(0);
    setPlaced(nowPlaced);
    if (turn + 1 < cards.length) return setTurn(turn + 1);
    onDone({ stars: starsFor(nowMisses), missed: nowMissed });
  };
  const miss = (cell: number | null) => {
    wrongFeedback();
    setMisses(misses + 1);
    const list = cell === null || missed.includes(cell) ? missed : [...missed, cell];
    setMissed(list);
    return list;
  };
  const between = (cell: number) => `${board.cells[cell - 1].label} → ${board.cells[cell + 1]?.label ?? 'the end'}`;

  const place = (cell: number) => {
    if (!states[cell] || states[cell] !== 'covered') {
      setFlash(null);
      return setFeedback({ tone: 'plain', text: board.cells[cell].info ? `${board.cells[cell].label}: ${board.cells[cell].info}` : board.cells[cell].label });
    }
    if (card.cell === cell) {
      correctFeedback();
      setFlash({ cell, state: 'right' });
      setFeedback({ tone: 'good', text: `Right. ${board.cells[cell].info ?? ''}`.trim() });
      return next([...placed, cell], misses, missed);
    }
    if (card.cell === null) {
      miss(null);
      setFlash(null);
      setFeedback({ tone: 'bad', text: `${card.label} is not on this map. It works in: ${card.from}.` });
      return next(placed, misses + 1, missed);
    }
    const list = miss(card.cell);
    if (tries >= 1) {
      setFlash({ cell: card.cell, state: 'wrong' });
      setFeedback({ tone: 'bad', text: `It goes here${isStep(card.cell) ? `, for ${between(card.cell)}` : `, made by ${board.cells[card.cell - 1].label}`}. It will come back another day.` });
      return next([...placed, card.cell], misses + 1, list);
    }
    setTries(1);
    setFlash({ cell, state: 'wrong' });
    setFeedback({ tone: 'bad', text: `Not there. ${card.cell < cell ? 'It comes earlier.' : 'It comes later.'} One more try.` });
  };
  const refuse = () => {
    setFlash(null);
    if (card.cell === null) {
      correctFeedback();
      setFeedback({ tone: 'good', text: `Right. ${card.label} works in: ${card.from}.` });
      return next(placed, misses, missed);
    }
    miss(card.cell);
    setTries(1);
    setFeedback({ tone: 'bad', text: 'It does belong here. Find its place.' });
  };

  return (
    <View style={styles.level}>
      <Count done={turn} total={cards.length} misses={misses} />
      <CellBoard board={board} states={states} onCell={place} />
      {board.back ? <Text style={styles.back}>↻ {board.back}</Text> : null}
      <Tray feedback={feedback ?? { tone: 'plain', text: 'Tap the empty place where this card belongs.' }}>
        <View style={styles.card}><Text style={styles.cardText}>{card.label}</Text></View>
        {strangers ? <Button label="Not on this map" variant="secondary" onPress={refuse} fullWidth /> : null}
      </Tray>
    </View>
  );
}

// ── Run it ──────────────────────────────────────────────────────────

const NORMAL = 1.6;
const SPEED = { faster: 0.6, slower: 4.5 };

export function RunLevel({ board, onDone }: { board: Board; onDone: Finish }) {
  const styles = useThemedStyles(createStyles);
  const pathway = board.pathway!;
  const tasks = useMemo(() => runTasks(pathway), [pathway]);
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [stage, setStage] = useState<'ask' | 'way' | 'after'>('ask');
  const [misses, setMisses] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [energy, setEnergy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const task = tasks[turn];
  const states: Record<number, CellState> = {};
  const badges: Record<number, string> = {};
  if (energy) pathway.steps.forEach((step, i) => {
    const text = Object.entries(step.energy ?? {}).map(([name, n]) => `${n > 0 ? '+' : '−'}${Math.abs(n)} ${name === 'H⁺ pumped' ? 'H⁺' : name}`).join(', ');
    if (text) badges[i * 2 + 1] = text;
  });
  const answers = task.kind === 'tap' ? task.cells : [task.cell];
  if (stage === 'after') {
    for (const cell of picked) if (!(task.kind === 'tap' ? task.cells : task.accept).includes(cell)) states[cell] = 'wrong';
    for (const cell of answers) states[cell] = 'right';
  } else for (const cell of picked) states[cell] = 'picked';

  const settle = (ok: boolean, cells: number[], text: string) => {
    if (ok) correctFeedback();
    else {
      wrongFeedback();
      setMisses((n) => n + 1);
      setMissed((list) => [...new Set([...list, ...cells])]);
    }
    setFeedback({ tone: ok ? 'good' : 'bad', text: `${ok ? 'Right.' : 'Not quite.'} ${text}` });
    setStage('after');
  };
  const tap = (cell: number) => {
    if (stage !== 'ask') return;
    if (task.kind === 'tap' && task.cells.length > 1) return setPicked(picked.includes(cell) ? picked.filter((item) => item !== cell) : [...picked, cell]);
    setPicked([cell]);
    if (task.kind === 'tap') return settle(cell === task.cells[0], task.cells, task.why);
    if (!task.accept.includes(cell)) return settle(false, [task.cell], `It acts on ${board.cells[task.cell].label}, which runs ${task.signal.effect}. ${task.signal.why}`);
    setFeedback({ tone: 'good', text: `Yes, it acts on ${board.cells[cell].label}. Which way?` });
    setStage('way');
  };
  const check = () => {
    if (task.kind !== 'tap') return;
    settle(picked.length === task.cells.length && picked.every((cell) => task.cells.includes(cell)), task.cells.filter((cell) => !picked.includes(cell)), task.why);
  };
  const go = () => {
    // Once the energy questions are over, the numbers stay on the map.
    if (task.kind === 'tap' && tasks[turn + 1]?.kind !== 'tap') setEnergy(true);
    if (turn + 1 >= tasks.length) return onDone({ stars: starsFor(misses), missed });
    setTurn(turn + 1);
    setPicked([]);
    setStage('ask');
    setFeedback(null);
  };
  const seconds = stage === 'after' && task.kind === 'signal' ? SPEED[task.signal.effect] : NORMAL;
  const sums = totals(pathway);

  return (
    <View style={styles.level}>
      <Count done={turn} total={tasks.length} misses={misses} />
      {energy && sums.length ? <Text style={styles.sums}>For {pathway.per}: {sums.map(([name, n]) => `${n > 0 ? '+' : '−'}${Math.abs(n)} ${name}`).join(' · ')}</Text> : null}
      <CellBoard board={board} states={states} badges={badges} flow={{ seconds }} onCell={tap} canTap={(cell) => stage === 'ask' && isStep(cell)} />
      {board.back ? <Text style={styles.back}>↻ {board.back}</Text> : null}
      <Tray feedback={feedback}>
        {stage === 'after' ? null : <Text style={styles.question}>{task.kind === 'tap' ? task.q : stage === 'way' ? `${task.signal.label}: does the step run faster or slower?` : `${task.signal.label}. Tap the step it acts on.`}</Text>}
        {stage === 'ask' && task.kind === 'tap' && task.cells.length > 1 ? <Button label={`Check (${picked.length} of ${task.cells.length} chosen)`} disabled={!picked.length} onPress={check} fullWidth /> : null}
        {stage === 'way' && task.kind === 'signal' ? (
          <View style={styles.row}>
            {(['faster', 'slower'] as const).map((way) => <Button key={way} label={way === 'faster' ? 'Faster' : 'Slower'} variant="secondary" style={styles.half} onPress={() => settle(way === task.signal.effect, [task.cell], `It runs ${task.signal.effect}: watch the flow. ${task.signal.why}`)} />)}
          </View>
        ) : null}
        {stage === 'after' ? <Button label={turn + 1 < tasks.length ? 'Next' : 'Finish'} trailing="→" onPress={go} fullWidth /> : null}
      </Tray>
    </View>
  );
}

// ── Fix it ──────────────────────────────────────────────────────────

export function FixLevel({ board, onDone }: { board: Board; onDone: Finish }) {
  const styles = useThemedStyles(createStyles);
  const pathway = board.pathway!;
  const [cases] = useState(() => faults(pathway, makeRng(seed())));
  const [turn, setTurn] = useState(0);
  const [stage, setStage] = useState<'find' | 'pile' | 'after'>('find');
  const [wrong, setWrong] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const fault = cases[turn];
  const states: Record<number, CellState> = {};
  if (stage === 'after') {
    const level = levels(pathway, fault.enzyme);
    board.cells.forEach((cell, i) => { if (!isStep(i) && level[cell.label] !== 'normal') states[i] = level[cell.label] as CellState; });
  }
  for (const cell of stage === 'after' ? [] : wrong) states[cell] = 'wrong';
  if (stage !== 'find') states[fault.cell] = 'stopped';
  const miss = () => {
    wrongFeedback();
    setMisses((n) => n + 1);
    setMissed((list) => [...new Set([...list, fault.cell])]);
  };
  const tap = (cell: number) => {
    if (stage === 'find') {
      if (cell === fault.cell) {
        correctFeedback();
        setFeedback({ tone: 'good', text: `Found it: ${fault.name}.` });
        setWrong([]);
        return setStage('pile');
      }
      miss();
      if (wrong.length) {
        setFeedback({ tone: 'bad', text: `It is ${fault.enzyme}: ${fault.name}.` });
        setWrong([]);
        return setStage('pile');
      }
      setWrong([cell]);
      return setFeedback({ tone: 'bad', text: `Not that one. The break is ${fault.cell < cell ? 'earlier' : 'later'}. ${fault.hint ?? ''}`.trim() });
    }
    const ok = fault.up.includes(cell);
    if (ok) correctFeedback();
    else miss();
    setFeedback({ tone: ok ? 'good' : 'bad', text: `${ok ? 'Right.' : `No: ${board.cells[fault.up[0]].label}, just behind the break.`} ${fault.why}` });
    setStage('after');
  };
  const go = () => {
    if (turn + 1 >= cases.length) return onDone({ stars: starsFor(misses), missed });
    setTurn(turn + 1);
    setStage('find');
    setWrong([]);
    setFeedback(null);
  };
  return (
    <View style={styles.level}>
      <Count done={turn} total={cases.length} misses={misses} />
      <CellBoard board={board} states={states} flow={{ seconds: NORMAL, stopAt: stage === 'find' ? undefined : fault.cell - 1 }} onCell={tap} canTap={(cell) => (stage === 'find' ? isStep(cell) : stage === 'pile' && !isStep(cell))} />
      {board.back ? <Text style={styles.back}>↻ {board.back}</Text> : null}
      <Tray feedback={feedback}>
        {stage === 'find' ? <><Text style={styles.body}>{fault.sign}.</Text><Text style={styles.question}>Which step is broken? Tap it.</Text></> : null}
        {stage === 'pile' ? <Text style={styles.question}>{fault.ask} Tap it on the map.</Text> : null}
        {stage === 'after' ? <Button label={turn + 1 < cases.length ? 'Next patient' : 'Finish'} trailing="→" onPress={go} fullWidth /> : null}
      </Tray>
    </View>
  );
}

// ── One liver, from dinner to starvation ────────────────────────────

export function Choices({ options, answer, picked, onPick }: { options: string[]; answer: string; picked: string | null; onPick: (option: string) => void }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.choices}>
      {options.map((option) => {
        const right = picked !== null && option === answer;
        const wrong = picked === option && !right;
        return (
          <Interactive key={option} disabled={picked !== null} dimDisabled={false} onPress={() => onPick(option)} accessibilityLabel={`${option}${right ? ', the right answer' : wrong ? ', not right' : ''}`} style={[styles.option, right && styles.optionRight, wrong && styles.optionWrong]}>
            <Text style={styles.optionText}>{right ? '✓ ' : wrong ? '✕ ' : ''}{option}</Text>
          </Interactive>
        );
      })}
    </View>
  );
}

export function DayLevel({ onDone }: { onDone: Finish }) {
  const styles = useThemedStyles(createStyles);
  const [mix] = useState(() => STAGES.map((stage) => shuffled([stage.ask.right, ...stage.ask.wrong], makeRng(seed()))));
  const [turn, setTurn] = useState(0);
  const [set, setSet] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const stage = STAGES[turn];
  const valves = VALVES.filter((valve) => valve.id in stage.open);
  const ready = valves.every((valve) => valve.id in set);
  const wrong = valves.filter((valve) => set[valve.id] !== stage.open[valve.id]).length;
  const check = () => {
    setChecked(true);
    setMisses(misses + wrong);
    if (wrong) wrongFeedback();
    else correctFeedback();
  };
  const go = () => {
    if (turn + 1 >= STAGES.length) return onDone({ stars: starsFor(Math.floor(misses / 2)), missed: [] });
    setTurn(turn + 1);
    setSet({});
    setChecked(false);
    setPicked(null);
  };
  return (
    <View key={stage.id} style={styles.level}>
      <Count done={turn} total={STAGES.length} misses={misses} />
      <View style={styles.scene}>
        <Text style={styles.title} accessibilityRole="header">{stage.time}</Text>
        <Text style={styles.body}>{stage.scene}</Text>
        <Text style={styles.hormone}>{stage.hormone}</Text>
      </View>
      <Text style={styles.question}>Set the liver’s valves.</Text>
      {valves.map((valve) => {
        const ok = set[valve.id] === stage.open[valve.id];
        return (
          <View key={valve.id} style={[styles.valve, checked && (ok ? styles.valveRight : styles.valveWrong)]}>
            <View style={styles.valveRow}>
              <View style={styles.valveName}>
                <Text style={styles.strong}>{valve.name}</Text>
                <Text style={styles.small}>{valve.does}</Text>
              </View>
              <View style={styles.switch}>
                {[true, false].map((open) => (
                  <Interactive key={String(open)} disabled={checked} dimDisabled={false} onPress={() => setSet({ ...set, [valve.id]: open })} accessibilityState={{ selected: set[valve.id] === open }} accessibilityLabel={`${valve.name}: ${open ? 'on' : 'off'}`} style={[styles.side, set[valve.id] === open && styles.sideOn]}>
                    <Text style={[styles.sideText, set[valve.id] === open && styles.sideTextOn]}>{open ? 'On' : 'Off'}</Text>
                  </Interactive>
                ))}
              </View>
            </View>
            {checked ? <Text style={styles.small}>{ok ? '✓ ' : `✕ It is ${stage.open[valve.id] ? 'on' : 'off'}. `}{stage.why[valve.id]}</Text> : null}
          </View>
        );
      })}
      {checked ? (
        <View style={styles.level}>
          <Text style={styles.question}>{stage.ask.q}</Text>
          <Choices options={mix[turn]} answer={stage.ask.right} picked={picked} onPick={(option) => {
            setPicked(option);
            if (option === stage.ask.right) correctFeedback();
            else { wrongFeedback(); setMisses(misses + 1); }
          }} />
          {picked ? <Text style={styles.body}>{stage.ask.why}</Text> : null}
          {picked ? <Button label={turn + 1 < STAGES.length ? `Next: ${STAGES[turn + 1].time.toLowerCase()}` : 'Finish'} trailing="→" onPress={go} fullWidth /> : null}
        </View>
      ) : <Button label={ready ? 'Check the valves' : 'Set every valve first'} disabled={!ready} onPress={check} fullWidth />}
    </View>
  );
}

// ── Repairs: steps missed on earlier days ───────────────────────────

export type RepairItem = { key: string; board: Board; cell: number };

export function RepairLevel({ items, onAnswer, onDone }: { items: readonly RepairItem[]; onAnswer: (key: string, right: boolean) => void; onDone: (right: number) => void }) {
  const styles = useThemedStyles(createStyles);
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const { board, cell, key } = items[turn];
  const label = board.cells[cell].label;
  const options = useMemo(() => {
    const rng = makeRng(seed());
    const others = shuffled(board.cells.filter((_, i) => i !== cell && isStep(i) === isStep(cell) && i > 0), rng).slice(0, 3).map((item) => item.label);
    return shuffled([label, ...others], rng);
  }, [board, cell, label]);
  const before = board.cells[cell - 1].label;
  const after = board.cells[cell + 1]?.label;
  return (
    <View style={styles.level}>
      <Count done={turn} total={items.length} misses={turn + (picked ? 1 : 0) - right} />
      <Text style={styles.small}>{board.name}</Text>
      <Text style={styles.title}>{isStep(cell) ? `What comes between ${before} and ${after}?` : `What comes straight after ${before}?`}</Text>
      <Choices options={options} answer={label} picked={picked} onPick={(option) => {
        const ok = option === label;
        setPicked(option);
        if (ok) { correctFeedback(); setRight(right + 1); } else wrongFeedback();
        onAnswer(key, ok);
      }} />
      {picked && board.cells[cell].info ? <Text style={styles.body}>{board.cells[cell].info}</Text> : null}
      {picked ? <Button label={turn + 1 < items.length ? 'Next' : 'Finish'} trailing="→" fullWidth onPress={() => {
        if (turn + 1 >= items.length) return onDone(right);
        setTurn(turn + 1);
        setPicked(null);
      }} /> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    level: { gap: 14 },
    count: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    small: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { fontSize: 15, lineHeight: 20, fontWeight: '700', color: colors.text },
    title: { ...Type.headline, color: colors.text },
    question: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: colors.text },
    back: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    sums: { fontSize: 14, lineHeight: 20, fontWeight: '700', color: colors.primaryText, fontVariant: ['tabular-nums'] },
    card: { minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    cardText: { fontSize: 18, lineHeight: 23, fontWeight: '700', textAlign: 'center', color: colors.primaryText },
    row: { flexDirection: 'row', gap: 10 },
    half: { flex: 1 },
    scene: { gap: 6, padding: 14, borderRadius: 12, backgroundColor: colors.primarySubtle },
    hormone: { fontSize: 14, fontWeight: '700', color: colors.primaryText },
    valve: { gap: 6, padding: 12, borderRadius: 10, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface },
    valveRight: { borderColor: colors.success },
    valveWrong: { borderColor: colors.error },
    valveRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    valveName: { flex: 1 },
    switch: { flexDirection: 'row', gap: 6 },
    side: { minWidth: 52, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 8, borderWidth: 1, borderColor: colors.border },
    sideOn: { borderColor: colors.primary, backgroundColor: colors.primary },
    sideText: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
    sideTextOn: { color: colors.onPrimary },
    choices: { gap: 8 },
    option: { minHeight: 46, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface },
    optionRight: { borderColor: colors.success, backgroundColor: colors.successSubtle },
    optionWrong: { borderColor: colors.error, backgroundColor: colors.errorSubtle },
    optionText: { fontSize: 15, lineHeight: 21, color: colors.text },
  });
}
