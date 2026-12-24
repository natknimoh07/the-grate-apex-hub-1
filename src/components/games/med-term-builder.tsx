import { type Href, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Card, PressableCard } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { XP_RULES } from '@/data/learning/xp-rules';
import { localDay } from '@/data/learning/weakest';
import { ALL_TERMS, levelQuestions, mixQuestions, type Pack, TERM_LEVEL_IDS, TERM_LEVELS, TERM_PACKS, type TermLevel, termOf } from '@/data/med-term-builder';
import { awardXp } from '@/data/progress';
import { dueRepairs, starKey, waitingRepairs, withMisses, withRepair, withStars } from '@/data/run-the-cell/records';
import { changeTermRecords, useTermRecords } from '@/data/run-the-cell/store';
import { makeRng } from '@/data/worked-problems/types';
import { useBackNavigation } from '@/hooks/use-back-navigation';
import { useThemedStyles } from '@/hooks/use-theme';

import { BackTo, LevelDone, LevelRow, usePlayingFull, useVisit } from './game-parts';
import { TermRound } from './term-round';

const HOME = '/games/med-term-builder';
const packHref = (pack: string) => `/games/med-term-builder-pack?pack=${pack}`;
const goPlay = (pack: string, level = '') => router.navigate({ pathname: '/games/med-term-builder-play', params: { pack, level } } as unknown as Href);
const MIX = 'mix';
const isLevel = (value: string | undefined): value is TermLevel => !!value && value in TERM_LEVELS;
/** Terms asked in the last round of each pack (this visit), so the next round asks others. */
const recent = new Map<string, string[]>();

/** /games/med-term-builder-pack?pack=<id> and /games/med-term-builder-play?pack=<id>&level=<level>: pages of their own, so Back goes one step. */
export function MedTermPack({ packId, level, play }: { packId?: string; level?: string; play?: boolean }) {
  const pack = TERM_PACKS.find((item) => item.id === packId);
  const visit = useVisit();
  usePlayingFull(!!play);
  if (play && packId === MIX) return <Round key={`mix-${visit}`} title="Ten from everywhere" />;
  if (play && pack && isLevel(level)) return <Round key={`${pack.id}-${level}-${visit}`} title={`${pack.title}: ${TERM_LEVELS[level].title.toLowerCase()}`} pack={pack} level={level} />;
  return pack ? <PackPage key={pack.id} pack={pack} /> : <MedTermBuilder />;
}

/** /games/med-term-builder */
export function MedTermBuilder() {
  const styles = useThemedStyles(createStyles);
  const records = useTermRecords();
  const due = dueRepairs(records, Date.now()).length;
  const waiting = waitingRepairs(records);
  return (
    <Screen width="content">
      <BackLink fallback={'/games' as Href} label="Games" />
      <PageHeader eyebrow="Games" title="Med Term Builder" subtitle="Long medical words are short parts put together. Learn the parts and you can read words you have never seen." />
      <Card tone={due ? 'primary' : undefined} style={styles.banner}>
        <View style={styles.flex}>
          <Text style={styles.name}>Ten from everywhere</Text>
          <Text style={styles.small}>{due ? `${due === 1 ? '1 term you missed is' : `${due} terms you missed are`} back. They come first.` : waiting ? `${waiting === 1 ? '1 missed term comes' : `${waiting} missed terms come`} back on later days. Until then, a mix of all packs.` : 'A mix of all packs, asked in three ways.'}</Text>
        </View>
        <Button label="Play" onPress={() => goPlay(MIX)} />
      </Card>
      <SectionHeader title="Packs" subtitle={`${ALL_TERMS.length} terms, all from your lessons.`} style={styles.section} />
      <CardGrid minItemWidth={220} maxColumns={4} gap={12}>
        {TERM_PACKS.map((pack) => {
          const stars = TERM_LEVEL_IDS.map((level) => records.stars[starKey(pack.id, level)] ?? 0);
          const got = stars.reduce((sum, n) => sum + n, 0);
          return (
            <PressableCard key={pack.id} onPress={() => router.navigate(packHref(pack.id) as Href)} accessibilityLabel={`${pack.title}. ${pack.about}. ${pack.terms.length} terms, ${got} of 12 stars`} style={styles.pack}>
              <Text style={styles.name}>{pack.title}</Text>
              <Text style={styles.small}>{pack.about}</Text>
              <Text style={styles.small}>{pack.terms.length} terms · {got} / 12 stars</Text>
            </PressableCard>
          );
        })}
      </CardGrid>
      <SectionHeader title="Race a friend" subtitle="The same questions for both of you, live, in Battles." style={styles.section} />
      <Button label="Race on medical terms" variant="secondary" onPress={() => router.push('/social?battle=med-terms' as Href)} />
      <Button label="Play the first Med Term Scramble instead" variant="ghost" onPress={() => router.push('/games/med-term-scramble' as Href)} style={styles.section} />
    </Screen>
  );
}

function PackPage({ pack }: { pack: Pack }) {
  const { returnTo } = useBackNavigation();
  const styles = useThemedStyles(createStyles);
  const { stars } = useTermRecords();
  const next = TERM_LEVEL_IDS.find((level) => !stars[starKey(pack.id, level)]);
  const [list, setList] = useState(false);
  return (
    <Screen width="learning">
      <BackTo label="All packs" onPress={() => returnTo(HOME)} />
      <PageHeader eyebrow="Med Term Builder" title={pack.title} subtitle={`${pack.about}. ${pack.terms.length} terms, ten at a time.`} />
      <View style={styles.levels}>
        {TERM_LEVEL_IDS.map((level, i) => <LevelRow key={level} n={i + 1} title={TERM_LEVELS[level].title} detail={TERM_LEVELS[level].detail} stars={stars[starKey(pack.id, level)] ?? 0} next={level === next} onPress={() => goPlay(pack.id, level)} />)}
      </View>
      <Button label={list ? 'Hide the terms' : 'See all the terms'} variant="secondary" onPress={() => setList(!list)} style={styles.start} />
      {list ? pack.terms.map((term) => (
        <View key={term.word} style={styles.term}>
          <Text style={styles.name}>{term.parts.map((part) => part.text).join(' · ')}</Text>
          <Text style={styles.small}>{term.means}</Text>
        </View>
      )) : null}
    </Screen>
  );
}

function Round({ title, pack, level }: { title: string; pack?: Pack; level?: TermLevel }) {
  const { returnTo } = useBackNavigation();
  const leave = () => returnTo(pack ? packHref(pack.id) : HOME);
  const styles = useThemedStyles(createStyles);
  const records = useTermRecords();
  const key = pack?.id ?? MIX;
  const deal = () => {
    const now = Date.now();
    const words = (keys: string[]) => keys.filter((word) => termOf(word));
    const rng = makeRng(Math.floor(Math.random() * 1e9));
    const waiting = words(Object.entries(records.repairs).filter(([, repair]) => repair.due).map(([word]) => word));
    return pack && level ? levelQuestions(pack, level, waiting, recent.get(key) ?? [], rng) : mixQuestions(words(dueRepairs(records, now)), recent.get(key) ?? [], rng);
  };
  const [questions, setQuestions] = useState(deal);
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ stars: number; missed: string[] } | null>(null);
  const [first] = useState(() => !!pack && !!level && !records.stars[starKey(pack.id, level)]);
  const after = level && TERM_LEVEL_IDS[TERM_LEVEL_IDS.indexOf(level) + 1];
  const finish = ({ stars, missed, right }: { stars: number; missed: string[]; right: string[] }) => {
    const now = Date.now();
    setResult({ stars, missed });
    recent.set(key, [...(recent.get(key) ?? []), ...questions.map((question) => question.term.word)].slice(-(pack ? pack.terms.length - 6 : 100)));
    void changeTermRecords((old) => {
      // Only a term that was due moves on: answering it again the same day proves little.
      const due = dueRepairs(old, now);
      let next = right.filter((word) => due.includes(word)).reduce((value, word) => withRepair(value, word, true, now), withMisses(old, missed, now));
      if (pack && level) next = withStars(next, starKey(pack.id, level), stars);
      return next;
    });
    const [id, amount] = pack && level ? [`${pack.id}:${level}`, XP_RULES.medTerms.level] : [`mix:${localDay(now)}`, XP_RULES.medTerms.mix];
    void awardXp({ sourceType: 'practice', sourceId: `med-terms:${id}`, amount, label: `Med Term Builder: ${title}` }).catch(() => undefined);
  };
  return (
    <Screen width="prose">
      <BackTo label="Leave" onPress={leave} />
      <Text style={styles.playTitle} accessibilityRole="header">{title}</Text>
      {result ? (
        <LevelDone
          stars={result.stars}
          title={result.stars === 3 ? 'Not one miss.' : result.stars === 2 ? 'Nearly perfect.' : 'Finished.'}
          message={first && round === 0 ? `Your first time through: +${XP_RULES.medTerms.level} XP.` : 'Each round asks other terms until you have met them all.'}
          missed={{ title: 'These come back tomorrow:', items: result.missed.map((word) => `${word}: ${termOf(word)?.means}`) }}
          next={pack && after ? { label: `Next: ${TERM_LEVELS[after].title.toLowerCase()}`, onPress: () => goPlay(pack.id, after) } : undefined}
          onAgain={() => { setQuestions(deal()); setRound(round + 1); setResult(null); }}
          onMap={leave}
          mapLabel={pack ? 'Back to the pack' : 'All packs'}
        />
      ) : <TermRound key={round} questions={questions} onDone={finish} />}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, gap: 3 },
    banner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    section: { marginTop: 24 },
    pack: { gap: 5, flexGrow: 1 },
    name: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: colors.text },
    small: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    levels: { gap: 10, marginBottom: 16 },
    start: { alignSelf: 'flex-start' },
    term: { paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.border },
    playTitle: { ...Type.title2, color: colors.text, marginBottom: 12 },
  });
}
