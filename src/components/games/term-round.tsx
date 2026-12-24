import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { builds, capital, type Part, type Question, reading, starsFor, type Term } from '@/data/med-term-builder';
import { useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

import { Choices, Count } from './cell-levels';

/** One tap on a tile adds it to the answer; a tap on the answer takes it back. */
function Tiles({ items, used, onTap, big }: { items: { key: number; label: string }[]; used: number[]; onTap: (key: number) => void; big?: boolean }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.tiles}>
      {items.map((item) => {
        const gone = used.includes(item.key);
        return (
          <Interactive key={item.key} disabled={gone} dimDisabled={false} onPress={() => onTap(item.key)} accessibilityLabel={item.label} style={[styles.tile, big && styles.letter, gone && styles.gone]}>
            <Text style={[styles.tileText, gone && styles.goneText]}>{item.label}</Text>
          </Interactive>
        );
      })}
    </View>
  );
}

function Explained({ term, ok, said }: { term: Term; ok: boolean; said?: string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.explained, ok ? styles.good : styles.bad]} accessibilityLiveRegion="polite">
      <Text style={styles.strong}>{ok ? 'Right.' : said ?? 'Not quite.'} {capital(term.word)}: {term.means}.</Text>
      {term.parts.map((part) => <Text key={part.text} style={styles.body}><Text style={styles.partText}>{part.text}</Text>  {part.means}</Text>)}
    </View>
  );
}

function BuildCard({ question, onAnswer, done }: { question: Extract<Question, { kind: 'build' }>; onAnswer: (ok: boolean) => void; done: boolean }) {
  const styles = useThemedStyles(createStyles);
  const { term, tray } = question;
  const [chosen, setChosen] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const parts = chosen.map((i) => tray[i]);
  const full = chosen.length === term.parts.length;
  const check = () => {
    if (builds(term, parts)) {
      setOk(true);
      setHint(null);
      return onAnswer(tries === 0);
    }
    if (tries) { setHint(null); return onAnswer(false); }
    setTries(1);
    wrongFeedback();
    const wrong = parts.find((part: Part, i) => part.text !== term.parts[i].text)!;
    const misplaced = term.parts.some((part) => part.text === wrong.text);
    setHint(misplaced ? `The right parts are there, but look at the order: “${wrong.text}” moves.` : `“${wrong.text}” means ${wrong.means}. Is that in the meaning?`);
    setChosen(chosen.filter((i, at) => tray[i].text === term.parts[at].text));
  };
  return (
    <View style={styles.card}>
      <Text style={styles.small}>Build the term that means</Text>
      <Text style={styles.prompt}>{capital(term.means)}</Text>
      <View style={styles.slots} accessibilityLabel={`Your term so far: ${parts.map((part) => part.text).join(' ') || 'empty'}`}>
        {term.parts.map((_, i) => (
          <Interactive key={i} disabled={done || !parts[i]} dimDisabled={false} onPress={() => setChosen(chosen.filter((__, at) => at !== i))} accessibilityLabel={parts[i] ? `Take back ${parts[i].text}` : `Place ${i + 1}, empty`} style={[styles.slot, !!parts[i] && styles.slotFull]}>
            <Text style={styles.slotText}>{parts[i]?.text ?? ' '}</Text>
          </Interactive>
        ))}
      </View>
      {done ? <Explained term={term} ok={ok && tries === 0} said={ok ? 'Got it the second time.' : undefined} /> : (
        <>
          {hint ? <Text accessibilityLiveRegion="polite" style={styles.hint}>{hint}</Text> : null}
          <Tiles items={tray.map((part, key) => ({ key, label: part.text }))} used={chosen} onTap={(key) => { if (!full) setChosen([...chosen, key]); }} />
          <Button label={full ? 'Check' : `Choose ${term.parts.length} parts, in order`} disabled={!full} onPress={check} fullWidth />
        </>
      )}
    </View>
  );
}

function LettersCard({ question, onAnswer, done }: { question: Extract<Question, { kind: 'letters' }>; onAnswer: (ok: boolean) => void; done: boolean }) {
  const styles = useThemedStyles(createStyles);
  const { term, letters, fixed } = question;
  const [chosen, setChosen] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const [ok, setOk] = useState(false);
  const typed = chosen.map((i) => letters[i]).join('');
  const tap = (key: number) => {
    const next = [...chosen, key];
    setChosen(next);
    if (next.length < letters.length) return;
    if (next.map((i) => letters[i]).join('') + fixed === term.word) {
      setOk(true);
      return onAnswer(tries === 0);
    }
    if (tries) return onAnswer(false);
    wrongFeedback();
    setTries(1);
    // The letters that were right from the start stay.
    let right = 0;
    while (letters[next[right]] === term.word[right]) right += 1;
    setChosen(next.slice(0, right));
  };
  return (
    <View style={styles.card}>
      <Text style={styles.small}>Warm-up: put the letters in order</Text>
      <Text style={styles.prompt}>{capital(term.means)}</Text>
      <Interactive disabled={done || !chosen.length} dimDisabled={false} onPress={() => setChosen(chosen.slice(0, -1))} accessibilityLabel={`${typed || 'empty'}, then ${fixed}. Tap to take back the last letter`} style={styles.word}>
        <Text style={styles.wordText}>{done ? term.word : `${typed}${'·'.repeat(letters.length - typed.length)}${fixed}`}</Text>
      </Interactive>
      {done ? <Explained term={term} ok={ok && tries === 0} said={ok ? 'Got it the second time.' : undefined} /> : (
        <>
          <Text style={styles.small}>{tries ? 'Not yet. The letters that fit from the start stay. ' : ''}Tap the word to take back a letter.</Text>
          <Tiles big items={letters.map((label, key) => ({ key, label }))} used={chosen} onTap={tap} />
        </>
      )}
    </View>
  );
}

/** A run of questions of any kind; `onDone` gets the words missed and the words right at once. */
export function TermRound({ questions, onDone }: { questions: readonly Question[]; onDone: (result: { stars: number; missed: string[]; right: string[] }) => void }) {
  const styles = useThemedStyles(createStyles);
  const [turn, setTurn] = useState(0);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const [right, setRight] = useState<string[]>([]);
  const [misses, setMisses] = useState(0);
  const question = questions[turn];
  const answer = (ok: boolean) => {
    if (ok) correctFeedback();
    else wrongFeedback();
    setDone(true);
    if (ok) return setRight([...right, question.term.word]);
    setMisses(misses + 1);
    setMissed([...new Set([...missed, question.term.word])]);
  };
  const next = () => {
    if (turn + 1 >= questions.length) return onDone({ stars: starsFor(misses), missed, right: right.filter((word) => !missed.includes(word)) });
    setTurn(turn + 1);
    setDone(false);
    setPicked(null);
  };
  return (
    <View style={styles.card}>
      <Count done={turn} total={questions.length} misses={misses} />
      {question.kind === 'build' ? <BuildCard key={turn} question={question} onAnswer={answer} done={done} />
        : question.kind === 'letters' ? <LettersCard key={turn} question={question} onAnswer={answer} done={done} />
          : (
            <View key={turn} style={styles.card}>
              {question.kind === 'choose' ? <Text style={styles.small}>{question.ask}</Text> : null}
              <Text style={styles.prompt}>{question.prompt}</Text>
              <Choices options={question.options} answer={question.answer} picked={picked} onPick={(option) => { setPicked(option); answer(option === question.answer); }} />
              {done && question.kind === 'choose' ? <Explained term={question.term} ok={picked === question.answer} /> : null}
              {done && question.kind === 'part' ? <Text style={styles.body}>{capital(question.term.word)} is {reading(question.term)}: {question.term.means}.</Text> : null}
            </View>
          )}
      {done ? <Button label={turn + 1 < questions.length ? 'Next' : 'Finish'} trailing="→" onPress={next} fullWidth /> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 14 },
    small: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { ...Type.body, fontWeight: '700', color: colors.text },
    prompt: { fontSize: 20, lineHeight: 28, fontWeight: '700', color: colors.text },
    hint: { fontSize: 15, lineHeight: 21, fontWeight: '600', color: colors.error },
    slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    slot: { minWidth: 70, minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, borderRadius: 10, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.borderStrong },
    slotFull: { borderStyle: 'solid', borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    slotText: { fontSize: 19, lineHeight: 25, fontWeight: '700', color: colors.primaryText },
    word: { minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: colors.primarySubtle },
    wordText: { fontSize: 26, lineHeight: 34, fontWeight: '700', letterSpacing: 2, color: colors.primaryText },
    tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    tile: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10, borderWidth: 1.5, borderColor: colors.borderStrong, backgroundColor: colors.surface },
    letter: { minWidth: 48, alignItems: 'center', paddingHorizontal: 8 },
    tileText: { fontSize: 18, lineHeight: 24, fontWeight: '600', color: colors.text },
    gone: { borderStyle: 'dashed', borderColor: colors.border, backgroundColor: 'transparent' },
    goneText: { color: 'transparent' },
    explained: { gap: 4, padding: 14, borderRadius: 10, borderWidth: 1.5 },
    good: { borderColor: colors.success, backgroundColor: colors.successSubtle },
    bad: { borderColor: colors.error, backgroundColor: colors.errorSubtle },
    partText: { fontWeight: '700', color: colors.text },
  });
}
