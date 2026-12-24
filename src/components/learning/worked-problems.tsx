import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { InlineNotice } from '@/components/ui/state-views';
import { Text, TextInput } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { markStudyActivity } from '@/data/progress';
import { makeRng, markStep, type ProblemTemplate, readNumber, show } from '@/data/worked-problems/types';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// Worked problems with changing numbers (owner, 2026-12-23), a tab on HB1 lessons that have them
// (data/worked-problems/). One step at a time: a wrong answer is told what went wrong when it is a
// slip we know, and the working shows once the step is right or the learner asks. Practice: not
// recorded as questions, but a finished problem keeps the streak.

const newSeed = () => Math.floor(Math.random() * 1e9);

export function WorkedProblems({ templates }: { templates: readonly ProblemTemplate[] }) {
  const styles = useThemedStyles(createStyles);
  const [picked, setPicked] = useState(templates[0].id);
  const [seed, setSeed] = useState(newSeed);
  const template = templates.find((item) => item.id === picked) ?? templates[0];
  return (
    <View style={styles.wrap}>
      {templates.length > 1 ? (
        <List accessibilityLabel="Kinds of problem">
          {templates.map((item) => (
            <ListRow
              key={item.id}
              title={item.name}
              detail={item.id === template.id ? 'Open below' : undefined}
              onPress={() => { setPicked(item.id); setSeed(newSeed()); }}
            />
          ))}
        </List>
      ) : null}
      <ProblemCard key={`${template.id}:${seed}`} template={template} seed={seed} onAnother={() => setSeed(newSeed())} />
    </View>
  );
}

type Done = { first: boolean; shown: boolean; slip?: string };

function ProblemCard({ template, seed, onAnother }: { template: ProblemTemplate; seed: number; onAnother: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [problem] = useState(() => template.make(makeRng(seed)));
  const [done, setDone] = useState<Done[]>([]);
  const [typed, setTyped] = useState('');
  const [note, setNote] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const [slip, setSlip] = useState<string | undefined>();
  const at = done.length;
  const step = problem.steps[at];

  const next = (shown: boolean) => {
    const all = [...done, { first: tries === 0 && !shown, shown, slip }];
    setDone(all);
    setTyped('');
    setNote(null);
    setTries(0);
    setSlip(undefined);
    if (all.length === problem.steps.length && all.some((item) => !item.shown)) void markStudyActivity().catch(() => undefined);
  };
  const check = (picked?: number) => {
    const value = picked ?? readNumber(typed);
    if (value === null) return setNote('Type a number, for example 12, −3, 0.75 or 3/4.');
    const mark = markStep(step, value);
    if (mark.right) {
      correctFeedback();
      return next(false);
    }
    wrongFeedback();
    setTries((n) => n + 1);
    if (mark.why) setSlip(mark.why);
    setNote(mark.why ?? 'Not yet. Check the working once more, or see how this step is done.');
  };
  const missed = done.flatMap((item, index) => (item.first ? [] : [{ ...item, index }]));

  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">{template.name}</Text>
      <Text style={styles.idea}>{template.idea}</Text>
      <Text style={styles.problem}>{problem.text}</Text>
      {problem.steps.slice(0, at).map((item, index) => (
        <View key={index} style={styles.done}>
          <Icon name={done[index].shown ? 'info' : 'check'} size={18} color={done[index].shown ? colors.textSecondary : colors.success} />
          <View style={styles.flex}>
            <Text style={styles.small}>{item.ask}</Text>
            <Text style={styles.answer}>{item.choices ? item.choices[item.answer] : `${show(item.answer)}${item.unit ? ` ${item.unit}` : ''}`}</Text>
            <Text style={styles.body}>{item.how}</Text>
          </View>
        </View>
      ))}
      {step ? (
        <View style={styles.step}>
          <Text style={styles.small}>{`Step ${at + 1} of ${problem.steps.length}`}</Text>
          <Text style={styles.ask}>{step.ask}</Text>
          {step.choices ? (
            <View style={styles.choices}>
              {step.choices.map((label, index) => <Button key={label} label={label} size="sm" variant="secondary" onPress={() => check(index)} />)}
            </View>
          ) : (
          <View style={styles.row}>
            <TextInput
              key={at}
              value={typed}
              onChangeText={setTyped}
              onSubmitEditing={() => check()}
              placeholder="Your answer"
              placeholderTextColor={colors.textTertiary}
              accessibilityLabel={`Your answer to step ${at + 1}`}
              autoComplete="off"
              maxLength={24}
              style={styles.input}
            />
            {step.unit ? <Text style={styles.body}>{step.unit}</Text> : null}
            <Button label="Check" size="sm" onPress={() => check()} disabled={!typed.trim()} />
          </View>
          )}
          {note ? <InlineNotice tone="warning" message={note} /> : null}
          <Button label="Show me this step" size="sm" variant="ghost" onPress={() => next(true)} style={styles.left} />
        </View>
      ) : (
        <View style={styles.step}>
          <InlineNotice
            tone={missed.length ? 'info' : 'success'}
            title={missed.length ? `${done.length - missed.length} of ${done.length} steps right first time` : 'Every step right first time'}
            message={missed.length ? `Where it went wrong: ${missed.map((item) => `step ${item.index + 1}${item.slip ? ` (${item.slip.replace(/\.$/, '')})` : ''}`).join('; ')}. Try another with new numbers.` : 'Do one more with new numbers, then move on.'}
          />
          <Button label="Another one, new numbers" onPress={onAnother} />
        </View>
      )}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 14 },
    flex: { flex: 1 },
    left: { alignSelf: 'flex-start' },
    card: { gap: 12 },
    title: { ...Type.headline, color: colors.text },
    idea: { ...Type.body, color: colors.textSecondary },
    problem: { ...Type.body, fontSize: 18, lineHeight: 27, color: colors.text },
    done: { flexDirection: 'row', gap: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.hairline },
    step: { gap: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.hairline },
    small: { ...Type.caption, color: colors.textSecondary },
    ask: { ...Type.headline, color: colors.text },
    answer: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
    choices: { gap: 8, alignItems: 'flex-start' },
    input: { minWidth: 150, flexGrow: 1, maxWidth: 260, minHeight: 46, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, fontSize: 17 },
  });
}
