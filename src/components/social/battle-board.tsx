import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PersonAvatar, PersonLink, useUsernames } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { type BoardRow, type BoardTable, loadBattleBoard } from '@/data/battle-rooms';
import { startBattle } from '@/data/battle-start';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

// The battle leaderboard (owner, 2026-12-27): most battle wins since Monday, by class, with a crown
// for number 1. The server keeps it (api/_battle-rules.mjs, addToBoard); it is read only when opened.
export function BattleBoardCard() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <>
      <PressableCard onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel="Top battlers this week" style={styles.entry}>
        <Text style={styles.crown}>👑</Text>
        <View style={styles.flex}>
          <Text style={styles.entryTitle}>Top battlers this week</Text>
          <Text style={styles.entryText}>Most wins in your class wears the crown. Starts again on Monday.</Text>
        </View>
        <Icon name="chevronRight" size={18} color={colors.textTertiary} />
      </PressableCard>
      <BattleBoardSheet visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

function BattleBoardSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Top battlers this week" subtitle="Most battle wins since Monday. Your first 5 wins over the same person count.">
      {visible ? <Board onClose={onClose} /> : null}
    </Sheet>
  );
}

function Board({ onClose }: { onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const uid = useAuth().user?.uid ?? '';
  const [tables, setTables] = useState<BoardTable[] | null>(null);
  const [shown, setShown] = useState('all');
  const [error, setError] = useState<string | null>(null);
  const [asked, setAsked] = useState(0);
  useEffect(() => {
    let live = true;
    loadBattleBoard().then((board) => {
      if (!live) return;
      setTables(board.tables);
      setError(null);
      // My own class first, when it is on the board.
      setShown(board.tables.some((table) => table.id === board.myClass) ? board.myClass! : 'all');
    }).catch((problem) => { if (live) setError(friendlyError(problem, 'The board could not be loaded.')); });
    return () => { live = false; };
  }, [asked]);

  const table = tables?.find((item) => item.id === shown) ?? null;
  const rows = table?.top ?? [];
  const mine = table?.mine && !rows.some((row) => row.uid === uid) ? table.mine : null;
  const nameOf = useUsernames(rows);

  const line = (row: BoardRow) => {
    const me = row.uid === uid;
    const name = nameOf(row.uid, row.name);
    const label = me ? 'You' : `@${name ?? '…'}`;
    return (
      <View key={row.uid} style={[styles.row, row.place === 1 && styles.first, me && styles.me]}>
        <Text style={styles.place}>{row.place}</Text>
        <PersonAvatar uid={row.uid} name={name ?? 'Learner'} size={38} ring={row.place === 1 ? 'gold' : undefined} />
        <PersonLink uid={me ? null : row.uid} label={label} style={styles.flex}>
          <Text style={styles.name} numberOfLines={1}>{label}{row.place === 1 ? ' 👑' : ''}</Text>
          <Text style={styles.small}>{row.wins}W · {row.losses}L{row.draws ? ` · ${row.draws}D` : ''}</Text>
        </PersonLink>
        <Text style={styles.wins}>{row.wins} {row.wins === 1 ? 'win' : 'wins'}</Text>
        {!me ? <Button label="Battle" size="sm" variant="secondary" accessibilityLabel={`Battle ${label}`} onPress={() => { onClose(); startBattle({ person: { userId: row.uid, name: label } }); }} /> : null}
      </View>
    );
  };

  if (error) return <View style={styles.list}><Text style={styles.error}>{error}</Text><Button label="Try again" size="sm" variant="secondary" onPress={() => { setError(null); setAsked((n) => n + 1); }} /></View>;
  if (!tables) return <Text style={styles.small}>Loading the board…</Text>;
  return (
    <View style={styles.list}>
      {tables.length > 1 ? <SegmentedControl label="Class" value={shown} onChange={setShown} options={tables.map((item) => ({ value: item.id, label: item.id === 'all' ? 'Everyone' : item.id }))} /> : null}
      {rows.length ? rows.map(line) : (
        <View style={styles.empty}>
          <Text style={styles.name}>Nobody has won a battle yet this week.</Text>
          <Text style={styles.small}>Win one and the crown is yours.</Text>
          <Button label="Start a battle" variant="apex" onPress={() => { onClose(); startBattle({}); }} />
        </View>
      )}
      {mine ? <>{mine.place > rows.length + 1 ? <Text style={styles.gap}>⋯</Text> : null}{line(mine)}</> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    entry: { flexDirection: 'row', alignItems: 'center', gap: 14, borderColor: colors.accent + '66' },
    crown: { fontSize: 30, lineHeight: 38 },
    entryTitle: { ...Type.headline, color: colors.text },
    entryText: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    list: { gap: 8 },
    row: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    first: { borderColor: colors.accent, borderWidth: 2 },
    me: { backgroundColor: colors.primarySubtle },
    place: { width: 24, textAlign: 'center', fontSize: 15, fontWeight: '900', color: colors.text },
    name: { fontSize: 14.5, fontWeight: '800', color: colors.text },
    small: { fontSize: 12.5, color: colors.textSecondary },
    wins: { fontSize: 13.5, fontWeight: '800', color: colors.text },
    gap: { textAlign: 'center', color: colors.textTertiary },
    empty: { alignItems: 'center', gap: 8, paddingVertical: 24 },
    error: { fontSize: 13.5, color: colors.error },
  });
}
