import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { QUESTIONS_PER_ROUND, type SignQuestion, signPicture, signRows } from '@/data/sign-questions';
import { useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// Sign language questions (owner, 2026-12-24): a drawing of a sign, a signed sentence, the exercise for a
// video, or a fact; pick the answer, see how the sign is made. Ten at a time, and no question comes back
// until all have been asked, except the missed ones on request. Nothing is recorded.
// `make` gives the questions; a new round is made afresh so the options change places.
export function SignQuiz({ make, onClose }: { make: () => SignQuestion[]; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [deck, setDeck] = useState(make);
  const [from, setFrom] = useState(0);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [missed, setMissed] = useState<readonly SignQuestion[]>([]);
  const round = deck.slice(from, from + QUESTIONS_PER_ROUND);
  const left = deck.length - from - round.length;

  function begin(next: SignQuestion[], start = 0) {
    setDeck(next);
    setFrom(start);
    setAt(0);
    setPicked(null);
    setMissed([]);
  }

  if (at >= round.length) {
    return (
      <View style={styles.sheet}>
        <Text style={styles.done} accessibilityRole="header">{round.length - missed.length} of {round.length} right</Text>
        {missed.length ? <Text style={styles.note}>Look at these again:</Text> : null}
        {missed.map((question) => (
          <View key={question.id} style={styles.missed}>
            {question.picture ? <Image source={{ uri: signPicture(question.picture) }} style={styles.small} contentFit="contain" accessibilityLabel={`The sign for ${question.options[question.answer]}`} /> : null}
            <View style={styles.flex}>
              {question.picture ? null : <Text style={styles.note}>{question.lead ?? question.ask}</Text>}
              <Text style={styles.answer}>{question.options[question.answer]}</Text>
              {question.why ? <Text style={styles.note}>{question.why}</Text> : null}
            </View>
          </View>
        ))}
        <View style={styles.actions}>
          {left ? <Button label={`Next ${Math.min(left, QUESTIONS_PER_ROUND)}`} size="sm" onPress={() => begin(deck, from + round.length)} /> : null}
          {missed.length ? <Button label="Try the missed again" size="sm" variant={left ? 'secondary' : 'primary'} onPress={() => begin([...missed, ...deck.slice(from + round.length)])} /> : null}
          {left ? null : <Button label="Start again" size="sm" variant="secondary" onPress={() => begin(make())} />}
          <Button label="Close" size="sm" variant="ghost" onPress={onClose} />
        </View>
      </View>
    );
  }

  const question = round[at];
  const answered = picked !== null;
  const right = question.options[question.answer];
  return (
    <View style={styles.sheet}>
      <ProgressBar value={(from + at) / deck.length} height={5} label="Questions answered" />
      <Text style={styles.note}>{from + at + 1} of {deck.length}</Text>
      {question.picture ? (
        <View style={styles.paper}>
          <Image source={{ uri: signPicture(question.picture) }} style={styles.picture} contentFit="contain" accessibilityLabel={answered ? `The sign for ${right}` : 'Drawing of a sign to name'} />
        </View>
      ) : null}
      <Text style={styles.ask}>{question.ask}</Text>
      {question.lead ? <Text style={styles.lead}>{question.lead}</Text> : null}
      <View style={styles.options}>
        {question.options.map((option, index) => {
          const good = answered && index === question.answer;
          const bad = picked === index && !good;
          return (
            <Interactive
              key={`${question.id}-${option}`}
              disabled={answered}
              dimDisabled={false}
              onPress={() => {
                setPicked(index);
                if (index === question.answer) correctFeedback();
                else { wrongFeedback(); setMissed([...missed, question]); }
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: picked === index }}
              accessibilityLabel={`${option}${good ? ', the right answer' : bad ? ', not right' : ''}`}
              style={[styles.option, good && styles.optionRight, bad && styles.optionWrong]}
            >
              <Text style={styles.optionText}>{good ? '✓ ' : bad ? '✕ ' : ''}{option}</Text>
            </Interactive>
          );
        })}
      </View>
      {answered && (question.why || picked !== question.answer) ? <InlineNotice tone={picked === question.answer ? 'success' : 'warning'} title={right} message={question.why ?? ''} /> : null}
      <View style={styles.actions}>
        {answered ? <Button label={at + 1 < round.length ? 'Next' : 'See how you did'} size="sm" onPress={() => { setAt(at + 1); setPicked(null); }} /> : null}
        <Button label="Close" size="sm" variant="ghost" onPress={onClose} />
      </View>
    </View>
  );
}

/** Every drawing of a lesson with its name and how it is made, to learn from before the questions. */
export function SignGallery({ lessonId, onClose }: { lessonId: string; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.sheet}>
      <View style={styles.grid}>
        {signRows(lessonId).map(([picture, name, how]) => (
          <View key={picture} style={styles.tile}>
            <View style={styles.paper}><Image source={{ uri: signPicture(picture) }} style={styles.tilePicture} contentFit="contain" accessibilityLabel={`The sign for ${name}`} /></View>
            <Text style={styles.answer}>{name}</Text>
            {how ? <Text style={styles.note}>{how}</Text> : null}
          </View>
        ))}
      </View>
      <View style={styles.actions}><Button label="Close" size="sm" variant="ghost" onPress={onClose} /></View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    sheet: { gap: 12, padding: 16, borderRadius: Radius.md, backgroundColor: colors.surfaceMuted, maxWidth: 860 },
    note: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    done: { ...Type.headline, color: colors.text },
    ask: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: colors.text },
    lead: { fontSize: 17, lineHeight: 25, letterSpacing: 0.4, color: colors.text },
    answer: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: colors.text },
    // The drawings are black lines, so they lie on white paper in every theme.
    paper: { borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: '#ffffff', padding: 10 },
    picture: { width: '100%', height: 230 },
    options: { gap: 8 },
    option: { minHeight: 44, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    optionRight: { borderColor: colors.success, borderWidth: 2 },
    optionWrong: { borderColor: colors.error, borderWidth: 2 },
    optionText: { fontSize: 15, lineHeight: 22, color: colors.text },
    missed: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    small: { width: 84, height: 66, borderRadius: 8, backgroundColor: '#ffffff' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
    tile: { flexGrow: 1, flexBasis: 150, maxWidth: 260, gap: 4 },
    tilePicture: { width: '100%', height: 120 },
    actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  });
}
