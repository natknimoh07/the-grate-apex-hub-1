import { type Href, router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { setTabBarLocked } from '@/components/tab-bar-visibility';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { InlineNotice, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { readClassSelection } from '@/data/class-curriculum';
import { XP_RULES } from '@/data/learning/xp-rules';
import { awardXp } from '@/data/progress';
import { FULL_MAPS, HB1_MAPS, HB2_MAPS, loadMoreMaps } from '@/data/run-the-cell';
import type { Board } from '@/data/run-the-cell/board';
import { type LevelId, LEVELS, levelsOf } from '@/data/run-the-cell/levels';
import { dueRepairs, repairKey, starKey, waitingRepairs, withMisses, withRepair, withStars } from '@/data/run-the-cell/records';
import { changeCellRecords, useCellRecords } from '@/data/run-the-cell/store';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

import { BuildLevel, DayLevel, FixLevel, RepairLevel, type RepairItem, RunLevel } from './cell-levels';
import { LevelDone, Stars } from './game-parts';

const HOME = '/games/run-the-cell';
const open = (map?: string, level?: string) => router.navigate(`${HOME}${map ? `?map=${map}${level ? `&level=${level}` : ''}` : ''}` as Href);
// Parameters left out of an address can be kept from the page before, so they are cleared by name.
const goHome = () => router.navigate({ pathname: HOME, params: { map: '', level: '' } } as unknown as Href);
const goMap = (map: string) => router.navigate({ pathname: HOME, params: { map, level: '' } } as unknown as Href);

const DAY = 'day';
const REPAIR = 'repair';
const isLevel = (value: string | undefined): value is LevelId => !!value && value in LEVELS;

function useMoreMaps(wanted: boolean) {
  const [maps, setMaps] = useState<Board[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    setFailed(false);
    loadMoreMaps().then(setMaps).catch(() => setFailed(true));
  }, []);
  useEffect(() => { if (wanted && !maps) load(); }, [wanted, maps, load]);
  return { maps, failed, load };
}

export function RunTheCell({ mapId, level }: { mapId?: string; level?: string }) {
  const full = FULL_MAPS.find((map) => map.id === mapId);
  const special = mapId === DAY || mapId === REPAIR;
  const [browse, setBrowse] = useState(false);
  const more = useMoreMaps(browse || mapId === REPAIR || (!!mapId && !full && !special));
  const board = full ?? more.maps?.find((map) => map.id === mapId);
  const playing = special || (!!board && isLevel(level));

  // Playing takes the whole window: the bottom bar would sit on the cards.
  useFocusEffect(useCallback(() => {
    setTabBarLocked(playing);
    return () => setTabBarLocked(false);
  }, [playing]));

  if (mapId === DAY) return <Playing key="day" title="One liver, from dinner to starvation" onBack={goHome}><Day /></Playing>;
  if (mapId === REPAIR) return <Playing key="repair" title="Repairs" onBack={goHome}><Repairs more={more.maps} failed={more.failed} /></Playing>;
  if (mapId && !board) return <Playing key="wait" title="Run the Cell" onBack={goHome}>{more.failed ? <><InlineNotice tone="warning" message="This map did not download. Check your internet and try again." /><Button label="Try again" onPress={more.load} /></> : more.maps ? <InlineNotice message="There is no such map." /> : <LoadingState />}</Playing>;
  if (board && isLevel(level)) return <Playing key={`${board.id}-${level}`} title={`${board.name}: ${LEVELS[level].title.toLowerCase()}`} onBack={() => goMap(board.id)}><Level board={board} level={level} /></Playing>;
  if (board) return <MapPage key={board.id} board={board} />;
  return <Home browse={browse} onBrowse={() => setBrowse(true)} more={more} />;
}

function BackTo({ label, onPress }: { label: string; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <Interactive onPress={onPress} accessibilityLabel={label} style={styles.back}>
      <Icon name="chevronLeft" size={16} color={colors.textSecondary} strokeWidth={2.2} />
      <Text style={styles.backText}>{label}</Text>
    </Interactive>
  );
}

function Playing({ title, onBack, children }: { title: string; onBack: () => void; children: React.ReactNode }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Screen width="learning">
      <BackTo label="Leave" onPress={onBack} />
      <Text style={styles.playTitle} accessibilityRole="header">{title}</Text>
      {children}
    </Screen>
  );
}

// ── Home ────────────────────────────────────────────────────────────

function MapCard({ board }: { board: Board }) {
  const styles = useThemedStyles(createStyles);
  const { stars } = useCellRecords();
  const list = levelsOf(board);
  const got = list.reduce((sum, level) => sum + (stars[starKey(board.id, level)] ?? 0), 0);
  const steps = Math.floor(board.cells.length / 2);
  return (
    <PressableCard onPress={() => goMap(board.id)} accessibilityLabel={`${board.name}, ${steps} steps, ${got} of ${list.length * 3} stars`} style={styles.map}>
      <Text style={styles.mapName}>{board.name}</Text>
      <Text style={styles.small}>{steps} steps{board.ring === undefined ? '' : ' · goes round'}</Text>
      <View style={styles.dots}>
        {list.map((level) => <View key={level} style={[styles.dot, !!stars[starKey(board.id, level)] && styles.dotOn]} />)}
        <Text style={styles.mapStars}>{got} / {list.length * 3} stars</Text>
      </View>
    </PressableCard>
  );
}

function Home({ browse, onBrowse, more }: { browse: boolean; onBrowse: () => void; more: ReturnType<typeof useMoreMaps> }) {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const records = useCellRecords();
  const hb1Only = readClassSelection(user?.user_metadata)?.classId === 'HB1';
  const due = dueRepairs(records, Date.now()).length;
  const waiting = waitingRepairs(records);
  const day = records.stars[DAY] ?? 0;
  const sections: [string, string, readonly Board[]][] = [['HB1 Biochemistry', hb1Only ? 'From your lessons.' : 'From the HB1 lessons, good for revision.', HB1_MAPS]];
  if (!hb1Only) sections.unshift(['HB2 Biochemistry', 'From your lessons.', HB2_MAPS]);
  const subjects = [...new Set((more.maps ?? []).map((map) => map.subject ?? ''))];
  return (
    <Screen width="content">
      <BackLink fallback={'/games' as Href} label="Games" />
      <PageHeader eyebrow="Games" title="Run the Cell" subtitle="Build a pathway, run it, then find what broke." />

      {due ? (
        <Card tone="primary" style={styles.banner}>
          <View style={styles.flex}>
            <Text style={styles.mapName}>{due === 1 ? '1 step needs repair' : `${due} steps need repair`}</Text>
            <Text style={styles.small}>You missed them before. A quick go now keeps them.</Text>
          </View>
          <Button label="Repair" onPress={() => open(REPAIR)} />
        </Card>
      ) : waiting ? <Text style={styles.small}>{waiting === 1 ? '1 step you missed comes back on a later day.' : `${waiting} steps you missed come back on later days.`}</Text> : null}

      {sections.map(([title, subtitle, maps]) => (
        <View key={title}>
          <SectionHeader title={title} subtitle={subtitle} style={styles.section} />
          <CardGrid minItemWidth={220} maxColumns={4} gap={12}>{maps.map((map) => <MapCard key={map.id} board={map} />)}</CardGrid>
        </View>
      ))}

      <SectionHeader title="Put it all together" style={styles.section} />
      <PressableCard onPress={() => open(DAY)} accessibilityLabel={`One liver, from dinner to starvation, ${day} of 3 stars`} style={styles.map}>
        <Text style={styles.mapName}>One liver, from dinner to starvation</Text>
        <Text style={styles.body}>Seven pathways, five states. Set every valve: after dinner, before breakfast, two days without food, three weeks, and in a patient with no insulin.</Text>
        <Stars count={day} />
      </PressableCard>

      <SectionHeader title="More maps to build" subtitle="Body routes, hormones, nerves, immunity and more biochemistry, from the first Pathway Lab. These have the two building levels." style={styles.section} />
      {!browse ? <Button label="Show the maps" variant="secondary" onPress={onBrowse} /> : more.failed ? <><InlineNotice tone="warning" message="The maps did not download. Check your internet and try again." /><Button label="Try again" onPress={more.load} /></> : !more.maps ? <LoadingState /> : null}
      {browse ? subjects.map((subject) => (
        <View key={subject} style={styles.subject}>
          <Text style={styles.subjectName}>{subject}</Text>
          <CardGrid minItemWidth={220} maxColumns={4} gap={12}>{more.maps!.filter((map) => map.subject === subject).map((map) => <MapCard key={map.id} board={map} />)}</CardGrid>
        </View>
      )) : null}

      <Button label="Play the first Pathway Lab instead" variant="ghost" onPress={() => router.push('/games/pathway-lab' as Href)} style={styles.section} />
    </Screen>
  );
}

// ── One map ─────────────────────────────────────────────────────────

function MapPage({ board }: { board: Board }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { stars } = useCellRecords();
  const list = levelsOf(board);
  const next = list.find((level) => !stars[starKey(board.id, level)]) ?? null;
  const lesson = board.pathway?.lessons[0];
  const hb1 = HB1_MAPS.includes(board);
  return (
    <Screen width="learning">
      <BackTo label="All maps" onPress={goHome} />
      <PageHeader eyebrow="Run the Cell" title={board.name} subtitle={board.intro} />
      <View style={styles.levels}>
        {list.map((level, i) => {
          const got = stars[starKey(board.id, level)] ?? 0;
          return (
            <PressableCard key={level} onPress={() => open(board.id, level)} tone={level === next ? 'primary' : undefined} accessibilityLabel={`Level ${i + 1}, ${LEVELS[level].title}. ${LEVELS[level].detail} ${got} of 3 stars`} style={styles.level}>
              <View style={styles.number}><Text style={styles.numberText}>{i + 1}</Text></View>
              <View style={styles.flex}>
                <Text style={styles.mapName}>{LEVELS[level].title}{level === next ? (i ? ' · next' : ' · start here') : ''}</Text>
                <Text style={styles.small}>{LEVELS[level].detail}</Text>
                <Stars count={got} size={15} />
              </View>
              <Icon name="chevronRight" size={18} color={colors.textTertiary} />
            </PressableCard>
          );
        })}
      </View>
      {board.pathway ? <InlineNotice title="Hold on to this" message={board.pathway.note} /> : null}
      {lesson ? <Button label="Read the lesson first" variant="secondary" onPress={() => router.push(hb1 ? routes.legacyLesson(lesson) : routes.lesson(lesson))} style={styles.lesson} /> : null}
    </Screen>
  );
}

// ── Playing ─────────────────────────────────────────────────────────

const award = (id: string, amount: number, label: string) => void awardXp({ sourceType: 'practice', sourceId: `run-the-cell:${id}`, amount, label }).catch(() => undefined);
const praise = (stars: number) => (stars === 3 ? 'Not one miss.' : stars === 2 ? 'Nearly perfect.' : 'Finished.');

function Level({ board, level }: { board: Board; level: LevelId }) {
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ stars: number; missed: number[] } | null>(null);
  const { stars } = useCellRecords();
  const list = levelsOf(board);
  const [first] = useState(() => !stars[starKey(board.id, level)]);
  const after = list[list.indexOf(level) + 1];
  const done = (value: { stars: number; missed: number[] }) => {
    setResult(value);
    const now = Date.now();
    void changeCellRecords((records) => withMisses(withStars(records, starKey(board.id, level), value.stars), value.missed.map((cell) => repairKey(board.id, board.cells[cell].label)), now));
    award(`${board.id}:${level}`, XP_RULES.runTheCell.level, `Run the Cell: ${board.name}`);
  };
  if (result) {
    return (
      <LevelDone
        stars={result.stars}
        title={praise(result.stars)}
        message={`${LEVELS[level].title} is done for ${board.name}.${first && round === 0 ? ` +${XP_RULES.runTheCell.level} XP.` : ''}`}
        missed={{ title: 'These come back tomorrow:', items: result.missed.map((cell) => board.cells[cell].label) }}
        next={after ? { label: `Next: ${LEVELS[after].title.toLowerCase()}`, onPress: () => open(board.id, after) } : undefined}
        onAgain={() => { setResult(null); setRound(round + 1); }}
        onMap={() => goMap(board.id)}
      />
    );
  }
  const props = { board, onDone: done };
  if (level === 'run' && board.pathway) return <RunLevel key={round} {...props} />;
  if (level === 'fix' && board.pathway) return <FixLevel key={round} {...props} />;
  return <BuildLevel key={round} {...props} part={level === 'substances' ? 'substances' : 'steps'} />;
}

function Day() {
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);
  if (stars) return <LevelDone stars={stars} title={praise(stars)} message="You took one liver from dinner to starvation. The state decides the pathway, every time." onAgain={() => { setStars(0); setRound(round + 1); }} onMap={goHome} mapLabel="All maps" />;
  return (
    <DayLevel key={round} onDone={(value) => {
      setStars(value.stars);
      void changeCellRecords((records) => withStars(records, DAY, value.stars));
      award(DAY, XP_RULES.runTheCell.day, 'Run the Cell: from dinner to starvation');
    }} />
  );
}

function Repairs({ more, failed }: { more: Board[] | null; failed: boolean }) {
  const records = useCellRecords();
  const [items, setItems] = useState<RepairItem[] | null>(null);
  const [right, setRight] = useState<number | null>(null);
  const boards = useMemo(() => [...FULL_MAPS, ...(more ?? [])], [more]);
  // Fixed when the session starts: answers change what is due.
  useEffect(() => {
    if (items || (!more && !failed)) return;
    const found = dueRepairs(records, Date.now()).flatMap((key) => {
      const [map, label] = [key.slice(0, key.indexOf('|')), key.slice(key.indexOf('|') + 1)];
      const board = boards.find((item) => item.id === map);
      const cell = board?.cells.findIndex((item) => item.label === label) ?? -1;
      return board && cell > 0 ? [{ key, board, cell }] : [];
    });
    if (found.length) setItems(found.slice(0, 12));
  }, [items, more, failed, records, boards]);
  if (right !== null && items) return <LevelDone stars={right === items.length ? 3 : right * 2 >= items.length ? 2 : 1} title={`${right} of ${items.length} repaired`} message="The ones you got right wait longer before they come back. The others return tomorrow." onAgain={goHome} onMap={goHome} mapLabel="All maps" />;
  if (!items) return more || failed ? <InlineNotice message="Nothing needs repair now." /> : <LoadingState />;
  return <RepairLevel items={items} onAnswer={(key, ok) => void changeCellRecords((value) => withRepair(value, key, ok, Date.now()))} onDone={setRight} />;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, gap: 3 },
    back: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 44, paddingRight: 12 },
    backText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
    playTitle: { ...Type.title2, color: colors.text, marginBottom: 12 },
    section: { marginTop: 24 },
    banner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    map: { gap: 6, flexGrow: 1 },
    mapName: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: colors.text },
    mapStars: { fontSize: 12.5, color: colors.textSecondary, marginLeft: 4, fontVariant: ['tabular-nums'] },
    small: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    body: { ...Type.body, color: colors.textSecondary },
    dots: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
    dot: { width: 9, height: 9, borderRadius: 5, borderWidth: 1.5, borderColor: colors.borderStrong },
    dotOn: { borderColor: colors.success, backgroundColor: colors.success },
    subject: { gap: 10, marginTop: 14 },
    subjectName: { fontSize: 15, fontWeight: '700', color: colors.text },
    levels: { gap: 10, marginBottom: 16 },
    level: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    number: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    numberText: { fontSize: 15, fontWeight: '800', color: colors.onPrimary },
    lesson: { marginTop: 12, alignSelf: 'flex-start' },
  });
}
