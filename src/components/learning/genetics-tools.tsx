import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';

import { WorkedProblems } from '@/components/learning/worked-problems';
import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { allele, type Child, CROSSES, gametes, makePedigree, type Mode, MODE_NAMES, MODES, type Pedigree, type Person, punnett, share, SHARES, shareText, tally, whyMode, whyNot } from '@/data/genetics-tools';
import { markStudyActivity } from '@/data/progress';
import { makeRng, type ProblemTemplate } from '@/data/worked-problems/types';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// Punnett squares and pedigrees on the Medical Genetics lessons (owner, 2026-12-23), beside their
// worked problems. Rules and answers: data/genetics-tools.ts. Practice: nothing is recorded.

type Tool = 'punnett' | 'pedigree' | 'problems';
const LABEL: Record<Tool, string> = { punnett: 'Punnett square', pedigree: 'Pedigrees', problems: 'Problems' };

/** Which tools each lesson has, the first one open. */
export const GENETICS_TOOLS: Record<string, Tool[]> = {
  'medgen-04': ['punnett', 'pedigree', 'problems'],
  'medgen-05': ['punnett', 'pedigree'],
  'medgen-probability': ['pedigree', 'punnett', 'problems'],
};

export function GeneticsTools({ tools, problems }: { tools: readonly Tool[]; problems: readonly ProblemTemplate[] }) {
  const [tool, setTool] = useState<Tool>(tools[0]);
  return (
    <View style={{ gap: 14 }}>
      <SegmentedControl label="Genetics tools" options={tools.map((value) => ({ value, label: LABEL[value] }))} value={tool} onChange={setTool} />
      {tool === 'punnett' ? <PunnettTool /> : tool === 'pedigree' ? <PedigreeTool /> : <WorkedProblems templates={problems} />}
    </View>
  );
}

function Choices<T extends string | number>({ label, options, value, onPick, text = String }: { label: string; options: readonly T[]; value: T | null; onPick: (value: T) => void; text?: (value: T) => string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.choiceGroup}>
      <Text style={styles.small}>{label}</Text>
      <View style={styles.choices}>
        {options.map((option) => {
          const on = option === value;
          return (
            <Interactive key={String(option)} onPress={() => onPick(option)} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${label}: ${text(option)}`} style={[styles.chip, on && styles.chipOn]}>
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{text(option)}</Text>
            </Interactive>
          );
        })}
      </View>
    </View>
  );
}

function PunnettTool() {
  const styles = useThemedStyles(createStyles);
  const [kindId, setKindId] = useState(CROSSES[0].id);
  const kind = CROSSES.find((item) => item.id === kindId) ?? CROSSES[0];
  const [mother, setMother] = useState(kind.mothers[1]);
  const [father, setFather] = useState(kind.fathers[1]);
  const [answer, setAnswer] = useState<number | null>(null);
  const boxes = punnett(mother, father);
  const right = share(kind, mother, father);
  const shown = answer !== null;
  const outcomes = tally(boxes.flat().map(kind.phenotype));

  return (
    <Card style={styles.card}>
      <Choices label="Trait" options={CROSSES.map((item) => item.id)} value={kindId} text={(id) => CROSSES.find((item) => item.id === id)?.name ?? id} onPick={(id) => {
        const next = CROSSES.find((item) => item.id === id) ?? CROSSES[0];
        setKindId(next.id);
        setMother(next.mothers[1]);
        setFather(next.fathers[next.id === 'xlinked' ? 0 : 1]);
        setAnswer(null);
      }} />
      <Text style={styles.body}>{kind.about}</Text>
      <Choices label="Mother" options={kind.mothers} value={mother} text={allele} onPick={(value) => { setMother(value); setAnswer(null); }} />
      <Choices label="Father" options={kind.fathers} value={father} text={allele} onPick={(value) => { setFather(value); setAnswer(null); }} />
      <View style={styles.square} accessibilityLabel={shown ? `Punnett square: ${outcomes.map((item) => `${item.count} in 4 ${item.name}`).join(', ')}` : 'Punnett square with empty boxes'}>
        <View style={styles.squareRow}>
          <View style={styles.corner}><Text style={styles.tiny}>Eggs ↓ Sperm →</Text></View>
          {gametes(father).map((g, i) => <View key={i} style={styles.head}><Text style={styles.gamete}>{allele(g)}</Text></View>)}
        </View>
        {boxes.map((row, i) => (
          <View key={i} style={styles.squareRow}>
            <View style={styles.side}><Text style={styles.gamete}>{allele(gametes(mother)[i])}</Text></View>
            {row.map((genotype, j) => {
              const hit = shown && kind.phenotype(genotype) === kind.target;
              return (
                <View key={j} style={[styles.box, hit && styles.boxHit]}>
                  <Text style={styles.genotype}>{shown ? allele(genotype) : '?'}</Text>
                  {shown ? <Text style={styles.tiny}>{kind.phenotype(genotype)}</Text> : null}
                </View>
              );
            })}
          </View>
        ))}
      </View>
      <Choices label={`Fill the boxes in your head. What is the chance that a child is: ${kind.target.toLowerCase().replace('group o', 'group O')}?`} options={SHARES} value={answer} text={shareText} onPick={(value) => {
        setAnswer(value);
        if (value === right) { correctFeedback(); void markStudyActivity().catch(() => undefined); } else wrongFeedback();
      }} />
      {shown ? (
        <InlineNotice
          tone={answer === right ? 'success' : 'warning'}
          title={answer === right ? 'Right' : `It is ${shareText(right).toLowerCase()}`}
          message={`The boxes give ${outcomes.map((item) => `${item.count} in 4 ${item.name.toLowerCase().replace(/group (\w+)/, (_, g: string) => `group ${g.toUpperCase()}`)}`).join(', ')}. This is the chance for each child, however many they already have. Change a parent and try again.`}
        />
      ) : null}
    </Card>
  );
}

const newFamily = (last?: Mode): Pedigree => {
  const r = makeRng(Math.floor(Math.random() * 1e9));
  return makePedigree(r.pick(MODES.filter((mode) => mode !== last)), r);
};

function PedigreeTool() {
  const styles = useThemedStyles(createStyles);
  const [pedigree, setPedigree] = useState(() => newFamily());
  const [picked, setPicked] = useState<Mode[]>([]);
  const last = picked[picked.length - 1];
  const solved = last === pedigree.mode;
  const [help, setHelp] = useState(false);

  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">How is this trait inherited?</Text>
      <Text style={styles.body}>Squares are males, circles are females, and filled means affected. Look for the pattern, then choose.</Text>
      <PedigreeChart pedigree={pedigree} />
      <Button label={help ? 'Hide the questions to ask' : 'What should I look for?'} size="sm" variant="ghost" onPress={() => setHelp(!help)} style={styles.left} />
      {help ? (
        <View style={styles.list}>
          <Text style={styles.body}>1. Does an affected child have two unaffected parents? Then it is recessive.</Text>
          <Text style={styles.body}>2. Does an affected father have an affected son whose mother is unaffected? Then it is not X-linked.</Text>
          <Text style={styles.body}>3. Are only males affected, through unaffected mothers? Think X-linked recessive.</Text>
          <Text style={styles.body}>4. Are all of an affected father’s daughters affected and none of his sons? Think X-linked dominant.</Text>
          <Text style={styles.body}>5. Do affected mothers pass it to every child, and affected fathers to none? Think mitochondrial.</Text>
        </View>
      ) : null}
      <View style={styles.list}>
        {MODES.map((mode) => (
          <Button
            key={mode}
            label={MODE_NAMES[mode]}
            variant={solved && mode === pedigree.mode ? 'primary' : 'secondary'}
            disabled={solved ? mode !== pedigree.mode : picked.includes(mode)}
            onPress={() => {
              if (solved) return;
              setPicked([...picked, mode]);
              if (mode === pedigree.mode) { correctFeedback(); void markStudyActivity().catch(() => undefined); } else wrongFeedback();
            }}
          />
        ))}
      </View>
      {last && !solved ? <InlineNotice tone="warning" title={`Not ${MODE_NAMES[last].toLowerCase().replace(/^x/, 'X')}`} message={`${whyNot(pedigree, last)} Look again and choose another.`} /> : null}
      {solved ? (
        <>
          <InlineNotice tone="success" title={`${MODE_NAMES[pedigree.mode]}${picked.length === 1 ? ', first time' : ''}`} message={whyMode(pedigree.mode)} />
          <Text style={styles.small}>Why not the others</Text>
          {MODES.filter((mode) => mode !== pedigree.mode).map((mode) => (
            <Text key={mode} style={styles.body}><Text style={styles.strong}>{MODE_NAMES[mode]}: </Text>{whyNot(pedigree, mode)}</Text>
          ))}
          <Button label="Another family" onPress={() => { setPedigree(newFamily(pedigree.mode)); setPicked([]); }} />
        </>
      ) : null}
    </Card>
  );
}

const W = 360;
const H = 262;
const ROW = [34, 122, 210];
const R = 13;

function PedigreeChart({ pedigree: { top } }: { pedigree: Pedigree }) {
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);
  const at = useMemo(() => {
    const second = [68, 112, 155, 199, 242, 286];
    const place = new Map<string, { x: number; y: number }>([['I-1', { x: 155, y: ROW[0] }], ['I-2', { x: 199, y: ROW[0] }]]);
    second.forEach((x, i) => place.set(`II-${i + 1}`, { x, y: ROW[1] }));
    for (let i = 0; i < 8; i += 1) place.set(`III-${i + 1}`, { x: 24 + i * 44.5, y: ROW[2] });
    return place;
  }, []);
  const point = (person: Person) => at.get(person.label) ?? { x: 0, y: 0 };
  const line = { stroke: colors.textSecondary, strokeWidth: 1.6 };
  const symbol = (person: Person) => {
    const { x, y } = point(person);
    const look = { fill: person.affected ? colors.primary : colors.surface, stroke: colors.text, strokeWidth: 1.8 };
    return [
      person.sex === 'm' ? <Rect key={person.label} x={x - R + 1} y={y - R + 1} width={2 * R - 2} height={2 * R - 2} {...look} /> : <Circle key={person.label} cx={x} cy={y} r={R} {...look} />,
      <SvgText key={`${person.label}t`} x={x} y={y + R + 14} fontSize={11} fontWeight="600" fill={colors.textSecondary} textAnchor="middle">{person.label}</SvgText>,
    ];
  };
  const links = (father: Person, mother: Person, children: readonly Child[], key: string) => {
    const a = point(father);
    const b = point(mother);
    const middle = (a.x + b.x) / 2;
    const xs = children.map((child) => point(child).x);
    const bar = point(children[0]).y - 30;
    return [
      <Line key={`${key}m`} x1={a.x} x2={b.x} y1={a.y} y2={a.y} {...line} />,
      <Line key={`${key}d`} x1={middle} x2={middle} y1={a.y} y2={bar} {...line} />,
      <Line key={`${key}s`} x1={Math.min(middle, ...xs)} x2={Math.max(middle, ...xs)} y1={bar} y2={bar} {...line} />,
      ...xs.map((x, i) => <Line key={`${key}c${i}`} x1={x} x2={x} y1={bar} y2={point(children[i]).y} {...line} />),
    ];
  };
  const families = top.children.flatMap((child) => (child.family ? [child.family] : []));
  const second = [...top.children, ...families.flatMap((item) => [item.father, item.mother])].filter((person, i, all) => all.findIndex((other) => other.label === person.label) === i);
  const people = [top.father, top.mother, ...second, ...families.flatMap((item) => item.children)];
  const words = people.map((person) => `${person.label} ${person.affected ? 'affected' : 'unaffected'} ${person.sex === 'm' ? 'male' : 'female'}`).join(', ');
  return (
    <View style={styles.chart} accessible accessibilityRole="image" accessibilityLabel={`Family tree of three generations. ${words}.`}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
        {links(top.father, top.mother, top.children, 'top')}
        {families.map((item, i) => links(item.father, item.mother, item.children, `f${i}`))}
        {people.map(symbol)}
      </Svg>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 14 },
    left: { alignSelf: 'flex-start' },
    list: { gap: 8 },
    title: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { fontWeight: '700', color: colors.text },
    small: { ...Type.caption, color: colors.textSecondary },
    tiny: { fontSize: 11, lineHeight: 15, color: colors.textSecondary, textAlign: 'center' },
    choiceGroup: { gap: 6 },
    choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { maxWidth: '100%', minHeight: 40, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
    chipTextOn: { color: colors.primaryText },
    square: { width: '100%', maxWidth: 420, alignSelf: 'center' },
    squareRow: { flexDirection: 'row' },
    corner: { width: 64, justifyContent: 'center', padding: 4 },
    head: { flex: 1, minHeight: 40, alignItems: 'center', justifyContent: 'center' },
    side: { width: 64, alignItems: 'center', justifyContent: 'center' },
    gamete: { fontSize: 19, fontWeight: '700', color: colors.text },
    box: { flex: 1, minHeight: 76, margin: 2, padding: 6, gap: 2, alignItems: 'center', justifyContent: 'center', borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted },
    boxHit: { borderColor: colors.primary, borderWidth: 2, backgroundColor: colors.primarySubtle },
    genotype: { fontSize: 20, fontWeight: '700', color: colors.text },
    chart: { width: '100%', maxWidth: 620, alignSelf: 'center', aspectRatio: W / H },
  });
}
