import { type Href, router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Card, PressableCard } from '@/components/ui/interactive';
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
import { useBackNavigation } from '@/hooks/use-back-navigation';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

import { BuildLevel, DayLevel, FixLevel, RepairLevel, type RepairItem, RunLevel } from './cell-levels';
import { BackTo, LevelDone, LevelRow, Stars, usePlayingFull, useVisit } from './game-parts';

const HOME = '/games/run-the-cell';
const mapHref = (map: string) => `/games/run-the-cell-map?map=${map}`;
const goPlay = (map: string, level = '') => router.navigate({ pathname: '/games/run-the-cell-play', params: { map, level } } as unknown as Href);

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

/** /games/run-the-cell */
export function RunTheCell() {
  const [browse, setBrowse] = useState(false);
  const more = useMoreMaps(browse);
  return <Home browse={browse} onBrowse={() => setBrowse(true)} more={more} />;
}

/** /games/run-the-cell-map?map=<id> and /games/run-the-cell-play?map=<id>&level=<level>: pages of their own, so Back goes one step. */
export function RunTheCellMap({ mapId, level, play }: { mapId?: string; level?: string; play?: boolean }) {
  const { returnTo } = useBackNavigation();
  const full = FULL_MAPS.find((map) => map.id === mapId);
  const special = !!play && (mapId === DAY || mapId === REPAIR);
  const more = useMoreMaps(mapId === REPAIR || (!full && !special));
  const board = full ?? more.maps?.find((map) => map.id === mapId);
  const visit = useVisit();
  usePlayingFull(!!play);
  const home = () => returnTo(HOME);

  if (special && mapId === DAY) return <Playing key={`day-${visit}`} title="One liver, from dinner to starvation" onBack={home}><Day onHome={home} /></Playing>;
  if (special) return <Playing key={`repair-${visit}`} title="Repairs" onBack={home}><Repairs more={more.maps} failed={more.failed} onHome={home} /></Playing>;
  if (!board) return <Playing title="Run the Cell" onBack={home}>{more.failed ? <><InlineNotice tone="warning" message="This map did not download. Check your internet and try again." /><Button label="Try again" onPress={more.load} /></> : more.maps ? <InlineNotice message="There is no such map." /> : <LoadingState />}</Playing>;
  if (play && isLevel(level)) {
    const toMap = () => returnTo(mapHref(board.id));
    return <Playing key={`${board.id}-${level}-${visit}`} title={`${board.name}: ${LEVELS[level].title.toLowerCase()}`} onBack={toMap}><Level board={board} level={level} onMap={toMap} /></Playing>;
  }
  return <MapPage key={board.id} board={board} onHome={home} />;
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
    <PressableCard onPress={() => router.navigate(mapHref(board.id) as Href)} accessibilityLabel={`${board.name}, ${steps} steps, ${got} of ${list.length * 3} stars`} style={styles.map}>
      <Text style={styles.mapName}>{board.name}</Text>
      <Text style={styles.small}>{steps} steps on the map{board.ring === undefined ? '' : ' · goes round'}</Text>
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
          <Button label="Repair" onPress={() => goPlay(REPAIR)} />
        </Card>
      ) : waiting ? <Text style={styles.small}>{waiting === 1 ? '1 step you missed comes back on a later day.' : `${waiting} steps you missed come back on later days.`}</Text> : null}

      {sections.map(([title, subtitle, maps]) => (
        <View key={title}>
          <SectionHeader title={title} subtitle={subtitle} style={styles.section} />
          <CardGrid minItemWidth={220} maxColumns={4} gap={12}>{maps.map((map) => <MapCard key={map.id} board={map} />)}</CardGrid>
        </View>
      ))}

      <SectionHeader title="Put it all together" style={styles.section} />
      <PressableCard onPress={() => goPlay(DAY)} accessibilityLabel={`One liver, from dinner to starvation, ${day} of 3 stars`} style={styles.map}>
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

function MapPage({ board, onHome }: { board: Board; onHome: () => void }) {
  const styles = useThemedStyles(createStyles);
  const { stars } = useCellRecords();
  const list = levelsOf(board);
  const next = list.find((level) => !stars[starKey(board.id, level)]) ?? null;
  const lesson = board.pathway?.lessons[0];
  const hb1 = HB1_MAPS.includes(board);
  return (
    <Screen width="learning">
      <BackTo label="All maps" onPress={onHome} />
      <PageHeader eyebrow="Run the Cell" title={board.name} subtitle={board.intro} />
      <View style={styles.levels}>
        {list.map((level, i) => <LevelRow key={level} n={i + 1} title={LEVELS[level].title} detail={LEVELS[level].detail} stars={stars[starKey(board.id, level)] ?? 0} next={level === next} onPress={() => goPlay(board.id, level)} />)}
      </View>
      {board.pathway ? <InlineNotice title="Hold on to this" message={board.pathway.note} /> : null}
      {lesson ? <Button label="Read the lesson first" variant="secondary" onPress={() => router.push(hb1 ? routes.legacyLesson(lesson) : routes.lesson(lesson))} style={styles.lesson} /> : null}
    </Screen>
  );
}

// ── Playing ─────────────────────────────────────────────────────────

const award = (id: string, amount: number, label: string) => void awardXp({ sourceType: 'practice', sourceId: `run-the-cell:${id}`, amount, label }).catch(() => undefined);
const praise = (stars: number) => (stars === 3 ? 'Not one miss.' : stars === 2 ? 'Nearly perfect.' : 'Finished.');

function Level({ board, level, onMap }: { board: Board; level: LevelId; onMap: () => void }) {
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
        next={after ? { label: `Next: ${LEVELS[after].title.toLowerCase()}`, onPress: () => goPlay(board.id, after) } : undefined}
        onAgain={() => { setResult(null); setRound(round + 1); }}
        onMap={onMap}
      />
    );
  }
  const props = { board, onDone: done };
  if (level === 'run' && board.pathway) return <RunLevel key={round} {...props} />;
  if (level === 'fix' && board.pathway) return <FixLevel key={round} {...props} />;
  return <BuildLevel key={round} {...props} part={level === 'substances' ? 'substances' : 'steps'} />;
}

function Day({ onHome }: { onHome: () => void }) {
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);
  if (stars) return <LevelDone stars={stars} title={praise(stars)} message="You took one liver from dinner to starvation. The state decides the pathway, every time." onAgain={() => { setStars(0); setRound(round + 1); }} onMap={onHome} mapLabel="All maps" />;
  return (
    <DayLevel key={round} onDone={(value) => {
      setStars(value.stars);
      void changeCellRecords((records) => withStars(records, DAY, value.stars));
      award(DAY, XP_RULES.runTheCell.day, 'Run the Cell: from dinner to starvation');
    }} />
  );
}

function Repairs({ more, failed, onHome }: { more: Board[] | null; failed: boolean; onHome: () => void }) {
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
  if (right !== null && items) return <LevelDone stars={right === items.length ? 3 : right * 2 >= items.length ? 2 : 1} title={`${right} of ${items.length} repaired`} message="The ones you got right wait longer before they come back. The others return tomorrow." onAgain={onHome} onMap={onHome} mapLabel="All maps" />;
  if (!items) return more || failed ? <InlineNotice message="Nothing needs repair now." /> : <LoadingState />;
  return <RepairLevel items={items} onAnswer={(key, ok) => void changeCellRecords((value) => withRepair(value, key, ok, Date.now()))} onDone={setRight} />;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, gap: 3 },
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
    lesson: { marginTop: 12, alignSelf: 'flex-start' },
  });
}
