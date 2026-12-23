// "Learn" tab of a simulation (owner, 2026-10-31: "most people do not
// understand the physiology simulations — explain them and teach them, add
// activities"). Shown first, before Predict:
//   1. The idea      what the physiology is (data/simulations/guides.ts)
//   2. The graph     (when there is one) each axis, why it is there, each part of the line, one
//                    point read, a check (data/simulations/graph-guides.ts, graph-guide.tsx)
//   3. Reading it    what the picture, each control and each tile mean
//   4. Try it        three guided runs of the real model, one change each: guess what a
//                    number will do, watch it happen, say why as a chain, then compare
//                    (data/simulations/experiments.ts, guide-activities.ts)
// Experiments are practice: nothing is recorded.
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { CONTROL_HINTS } from '@/data/simulations/control-hints';
import { type GuideActivity, guideActivities } from '@/data/simulations/guide-activities';
import { GRAPH_GUIDES } from '@/data/simulations/graph-guides';
import { SIMULATION_GUIDES } from '@/data/simulations/guides';
import { formatChange, type SimControl, type SimDefinition, type SimValues } from '@/data/simulations/types';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { GraphLesson } from './graph-guide';
import { Appear } from './sim-why';

export type GuideSection = 'idea' | 'graph' | 'read' | 'try';

function controlRangeText(control: SimControl) {
  if (control.kind === 'choice') return control.options.map((option) => option.label).join(' · ');
  const show = (value: number) => (control.format ? control.format(value) : String(value));
  return `${show(control.min)} to ${show(control.max)}${control.unit ? ` ${control.unit}` : ''}`;
}

export function SimulationGuide({
  definition,
  running,
  section,
  onSection,
  onActivity,
  onRun,
  onGraph,
  onDone,
  doneLabel,
}: {
  definition: SimDefinition;
  running: boolean;
  section: GuideSection;
  onSection: (section: GuideSection) => void;
  /** The experiment on screen, so the page can keep its number and its control in view. */
  onActivity: (activity: GuideActivity | null) => void;
  /** Sets the model to `from`, then moves it smoothly to `to`. */
  onRun: (from: SimValues, to: SimValues) => void;
  /** The part of the graph being explained, and the settings that show it. */
  onGraph: (focus: string | null, values: SimValues) => void;
  onDone: () => void;
  doneLabel: string;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const guide = SIMULATION_GUIDES[definition.id];
  const graph = GRAPH_GUIDES[definition.id];
  const activities = useMemo(() => guideActivities(definition), [definition]);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [ran, setRan] = useState(false);
  const [chainShown, setChainShown] = useState(false);
  const [score, setScore] = useState(0);

  const activity = activities[step];
  const watched = activity ? definition.readouts.find((readout) => readout.key === activity.readout) : undefined;
  const sections: { id: GuideSection; label: string }[] = [
    { id: 'idea', label: 'The idea' },
    ...(graph ? [{ id: 'graph' as const, label: 'The graph' }] : []),
    { id: 'read', label: graph ? 'Controls and tiles' : 'Reading the screen' },
    ...(activities.length ? [{ id: 'try' as const, label: 'Try it' }] : []),
  ];

  function startActivity(index: number) {
    setStep(index);
    setPicked(null);
    setRan(false);
    setChainShown(false);
    if (index === 0) setScore(0);
    const next = activities[index];
    onActivity(next ?? null);
    if (next) onRun(next.from, next.from);
  }

  function run(answer: number) {
    if (!activity) return;
    setPicked(answer);
    if (answer === activity.answer) setScore((value) => value + 1);
    setRan(true);
    onRun(activity.from, activity.to);
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.sectionRow}>
        {sections.map((item, index) => {
          const on = item.id === section;
          return (
            <Interactive
              key={item.id}
              onPress={() => {
                onSection(item.id);
                if (item.id === 'try') startActivity(step);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={[styles.sectionChip, on && styles.sectionChipOn]}
            >
              <Text style={[styles.sectionText, on && styles.sectionTextOn]}>{`${index + 1} · ${item.label}`}</Text>
            </Interactive>
          );
        })}
      </View>

      {section === 'idea' ? (
        <View style={styles.block}>
          <Text style={styles.kicker}>THE IDEA</Text>
          {(guide?.idea ?? []).map((paragraph) => (
            <Text key={paragraph.slice(0, 40)} style={styles.body}>{paragraph}</Text>
          ))}
          <View style={styles.actions}>
            <Button label={graph ? 'How to read the graph' : 'How to read the screen'} trailing="→" variant="secondary" size="sm" onPress={() => onSection(graph ? 'graph' : 'read')} />
          </View>
        </View>
      ) : null}

      {section === 'graph' && graph ? <GraphLesson definition={definition} guide={graph} onShow={onGraph} onDone={() => onSection('read')} /> : null}

      {section === 'read' ? (
        <View style={styles.block}>
          <Text style={styles.kicker}>READING THE SCREEN</Text>
          {guide?.look ? <Text style={styles.body}>{guide.look}</Text> : null}
          <Text style={styles.subhead}>The controls (what you change)</Text>
          {definition.controls.map((control) => (
            <View key={control.key} style={styles.item}>
              <Icon name="chevronRight" size={14} color={colors.primaryText} />
              <View style={styles.itemText}>
                <Text style={styles.itemTitle}>{control.label}</Text>
                <Text style={styles.itemBody}>{`${control.hint ?? CONTROL_HINTS[definition.id]?.[control.key] ?? ''} (${controlRangeText(control)})`.trim()}</Text>
              </View>
            </View>
          ))}
          <Text style={styles.subhead}>The number tiles (what the body does)</Text>
          <Text style={styles.itemBody}>
            Each tile is a result of the model. The highlighted ones matter most. “↑ +3” or “↓ 3” under a number is the change from where you started.
          </Text>
          <View style={styles.readoutList}>
            {definition.readouts
              .filter((readout) => !readout.hidden)
              .map((readout) => (
                <View key={readout.key} style={[styles.readoutPill, readout.primary && styles.readoutPillOn]}>
                  <Text style={[styles.readoutText, readout.primary && styles.readoutTextOn]}>{readout.label}</Text>
                </View>
              ))}
          </View>
          <View style={styles.actions}>
            {activities.length ? (
              <Button label="Try the experiments" trailing="→" variant="secondary" size="sm" onPress={() => { onSection('try'); startActivity(0); }} />
            ) : (
              <Button label={doneLabel} trailing="→" size="sm" onPress={onDone} />
            )}
          </View>
        </View>
      ) : null}

      {section === 'try' && activity ? (
        <View style={styles.block}>
          <Text style={styles.kicker}>{`EXPERIMENT ${step + 1} OF ${activities.length}`}</Text>
          {activity.scene ? <Text style={styles.itemBody}>{`Set up first: ${activity.scene}`}</Text> : null}
          <Text style={styles.body}>{activity.instruction}</Text>
          <Text style={styles.question}>{activity.question}</Text>
          <Text style={styles.itemBody}>Say your answer and the reason aloud, then tap.</Text>
          <View style={styles.options}>
            {activity.options.map((label, index) => {
              const chosen = picked === index;
              const right = ran && index === activity.answer;
              const wrong = ran && chosen && index !== activity.answer;
              return (
                <Interactive
                  key={label}
                  disabled={ran}
                  dimDisabled={false}
                  onPress={() => run(index)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: chosen, disabled: ran }}
                  style={[styles.option, chosen && styles.optionOn, right && styles.optionRight, wrong && styles.optionWrong]}
                >
                  <Text style={[styles.optionText, (right || wrong) && styles.optionTextStrong]}>{label}</Text>
                </Interactive>
              );
            })}
          </View>
          {ran && watched ? (
            <View style={styles.result}>
              <Text style={styles.resultLabel}>{running ? 'RUNNING THE MODEL… WATCH THE PICTURE' : picked === activity.answer ? 'RIGHT' : 'NOT QUITE'}</Text>
              <Text style={styles.resultText}>
                {`${watched.label}: ${formatChange(watched, definition.model(activity.from).readouts, definition.model(activity.to).readouts)}`}
              </Text>
            </View>
          ) : null}
          {ran && !running && !chainShown ? (
            <>
              <Appear>
                <Text style={styles.question}>Now say why, as a chain: what changed first, and what did that lead to?</Text>
              </Appear>
              <View style={styles.actions}>
                <Button label="Watch it again" size="sm" variant="ghost" onPress={() => onRun(activity.from, activity.to)} />
                <Button label="Compare with the chain" size="sm" onPress={() => setChainShown(true)} />
              </View>
            </>
          ) : null}
          {chainShown ? (
            <Appear>
            <View style={styles.chain}>
              {activity.chain.map((link, index) => (
                <View key={link} style={styles.link}>
                  <Text style={styles.linkMark}>{index === 0 ? '•' : '↓'}</Text>
                  <Text style={[styles.linkText, index === activity.chain.length - 1 && styles.linkLast]}>{link}</Text>
                </View>
              ))}
            </View>
            </Appear>
          ) : null}
          {chainShown && !running ? (
            <>
              {step === activities.length - 1 ? <Text style={styles.itemBody}>{`You guessed ${score} of ${activities.length} right. Experiments are practice: nothing is recorded.`}</Text> : null}
              <View style={styles.actions}>
                <Button label="Watch it again" size="sm" variant="ghost" onPress={() => onRun(activity.from, activity.to)} />
                {step < activities.length - 1 ? (
                  <Button label="Next experiment" trailing="→" size="sm" onPress={() => startActivity(step + 1)} />
                ) : (
                  <Button label={doneLabel} trailing="→" size="sm" onPress={onDone} />
                )}
              </View>
            </>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { backgroundColor: colors.surfaceMuted, borderRadius: 16, padding: 14, gap: 12 },
    sectionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    sectionChip: { borderRadius: 999, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 7, paddingHorizontal: 12 },
    sectionChipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    sectionText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    sectionTextOn: { color: colors.primaryText },
    block: { gap: 8 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.primaryText },
    subhead: { fontSize: 14, fontWeight: '800', color: colors.text, marginTop: 6 },
    body: { fontSize: 15, lineHeight: 23, color: colors.text },
    question: { fontSize: 16, lineHeight: 23, fontWeight: '800', color: colors.text },
    item: { flexDirection: 'row', alignItems: 'flex-start', gap: 6 },
    itemText: { flex: 1, minWidth: 0 },
    itemTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
    itemBody: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    readoutList: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    readoutPill: { borderRadius: 999, paddingVertical: 4, paddingHorizontal: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
    readoutPillOn: { backgroundColor: colors.primarySubtle, borderColor: colors.primaryBorder },
    readoutText: { fontSize: 12.5, fontWeight: '700', color: colors.textSecondary },
    readoutTextOn: { color: colors.primaryText },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    option: { flexGrow: 1, flexBasis: 150, borderRadius: 12, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 10, paddingHorizontal: 12, alignItems: 'center' },
    optionOn: { borderColor: colors.primary },
    optionRight: { borderColor: colors.success, backgroundColor: colors.successSubtle },
    optionWrong: { borderColor: colors.error, backgroundColor: colors.errorSubtle },
    optionText: { fontSize: 14, fontWeight: '700', color: colors.text },
    optionTextStrong: { fontWeight: '900' },
    result: { backgroundColor: colors.primarySubtle, borderRadius: 12, padding: 12, gap: 4 },
    resultLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText },
    resultText: { fontSize: 15, lineHeight: 22, fontWeight: '800', color: colors.text },
    chain: { gap: 6, borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: 12, paddingVertical: 4 },
    link: { flexDirection: 'row', gap: 8 },
    linkMark: { width: 14, fontSize: 15, lineHeight: 22, fontWeight: '900', color: colors.primaryText },
    linkText: { flex: 1, minWidth: 0, fontSize: 15, lineHeight: 22, color: colors.text },
    linkLast: { fontWeight: '800' },
    actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 },
  });
}
