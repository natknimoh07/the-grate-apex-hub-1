import { router, usePathname } from 'expo-router';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';

import { flame, LastFive } from '@/components/social/battle-form';
import { useUsernames } from '@/components/social/profile-card';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { type ThemeColors } from '@/constants/theme';
import { markAccountNotificationsRead, useAccountNotifications } from '@/data/account-notifications';
import { inviteToShow, invitesToCheck } from '@/data/battle-invite-rules';
import { BATTLE_RULES, modeName, stakeWord } from '@/data/battle-race-rules';
import { acceptRace, answeredInvites, declineRace, getRace, raceMode, type RaceRoom, serverNow, watchAnsweredInvites } from '@/data/battle-rooms';
import { solidApexSurface } from '@/data/contrast';
import { useNotificationPreferences } from '@/data/settings';
import { useSocial } from '@/data/social';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';
import { announceRace } from '@/lib/web-push';

// A challenge slides down over whatever the learner is doing (owner, 2026-12-27), with Accept and
// Decline. It waits during quizzes, mocks, games and battles. It costs no extra listener: the bell
// is already live, and each invite's room is read once.
export function BattleInvitePopup() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const uid = useAuth().user?.uid ?? '';
  const pathname = usePathname();
  const wanted = useNotificationPreferences().battles !== false;
  const notes = useAccountNotifications();
  const { people } = useSocial();
  const [rooms, setRooms] = useState<RaceRoom[]>([]);
  const [shut, setShut] = useState<string[]>([]);
  const answered = useSyncExternalStore(watchAnsweredInvites, answeredInvites, answeredInvites);
  const closed = [...shut, ...answered];
  const [busy, setBusy] = useState<'accept' | 'decline' | null>(null);
  const [problem, setProblem] = useState<{ id: string; text: string } | null>(null);
  const [now, setNow] = useState(() => serverNow());
  const asked = useRef(new Set<string>());

  useEffect(() => {
    if (!uid || !wanted) return;
    for (const id of invitesToCheck(notes, asked.current, Date.now())) {
      asked.current.add(id);
      void getRace(id).then((room) => setRooms((current) => [room, ...current.filter((item) => item.id !== room.id)])).catch(() => undefined);
    }
  }, [notes, uid, wanted]);

  const room = wanted ? inviteToShow(rooms, uid, closed, now, pathname) : null;
  const waiting = rooms.some((item) => item.expiresAt > now && !closed.includes(item.id));
  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setNow(serverNow()), 1_000);
    return () => clearInterval(timer);
  }, [waiting]);

  const from = room?.challenger ?? null;
  const nameOf = useUsernames(from ? [from] : []);
  if (!room || !from) return null;

  const name = nameOf(from.uid, from.name);
  const form = room.form?.[from.uid];
  const mode = raceMode(room);
  const left = Math.max(0, room.expiresAt - now);
  const seconds = Math.ceil(left / 1000);
  const close = () => {
    setShut((current) => [...current, room.id]);
    void markAccountNotificationsRead([`acct:race_${room.id}`]);
  };
  const answer = async (kind: 'accept' | 'decline') => {
    if (busy) return;
    setBusy(kind);
    setProblem(null);
    try {
      if (kind === 'accept') {
        await acceptRace(room.id);
        void announceRace('race-accepted', room.id, from.uid);
      } else await declineRace(room.id);
      close();
      if (kind === 'accept') router.push({ pathname: '/social/battle', params: { room: room.id } } as never);
    } catch (error) {
      setProblem({ id: room.id, text: friendlyError(error, 'That did not work. Try again.') });
    } finally {
      setBusy(null);
    }
  };
  const extras = [room.stake ? `${room.stake} ${stakeWord(room.stakeIn)} each` : null, room.canRaise ? 'raise or fold' : null, room.allInRule ? 'all in' : null].filter(Boolean).join(' · ');

  return (
    <View style={styles.layer} pointerEvents="box-none">
      <Enter key={room.id} style={styles.width}>
        <View style={styles.card} accessibilityRole="alert" accessibilityLiveRegion="assertive">
          <View style={styles.row}>
            <Avatar uri={people.find((person) => person.userId === from.uid)?.avatarUrl} name={name ?? 'Learner'} size={48} ring="gold" />
            <View style={styles.flex}>
              <Text style={styles.title} numberOfLines={2}>{form?.crown ? '👑 ' : ''}@{name ?? '…'}{flame(form?.streak)} wants to battle!</Text>
              <Text style={styles.text}>{mode === 'duel' ? '' : `${modeName(mode)} · `}{room.course.name} · {room.count} questions</Text>
              {extras ? <Text style={styles.stake}>{extras}</Text> : null}
              {form ? <LastFive last={form.last} size={18} onDark /> : null}
            </View>
            <Interactive onPress={close} accessibilityRole="button" accessibilityLabel="Close. The challenge stays under the bell" style={styles.x}><Icon name="close" size={16} color={colors.apexMuted} /></Interactive>
          </View>
          {problem?.id === room.id ? <Text style={styles.text}>{problem.text}</Text> : null}
          <View style={styles.row}>
            <Button label="Accept" variant="apex" loading={busy === 'accept'} disabled={busy === 'decline'} onPress={() => void answer('accept')} style={styles.flex} />
            <Button label="Decline" onDark variant="secondary" loading={busy === 'decline'} disabled={busy === 'accept'} onPress={() => void answer('decline')} style={[styles.flex, styles.decline]} />
          </View>
          <View style={styles.track}><View style={[styles.fill, { width: `${Math.min(100, (left / (BATTLE_RULES.inviteMinutes * 60_000)) * 100)}%` }]} /></View>
          <Text style={styles.left}>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')} left</Text>
        </View>
      </Enter>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    layer: { position: 'absolute', top: 12, left: 0, right: 0, zIndex: 80, alignItems: 'center', paddingHorizontal: 12 },
    width: { width: '100%', maxWidth: 420 },
    card: { gap: 12, padding: 16, borderRadius: 22, backgroundColor: solidApexSurface(colors), borderWidth: 1.5, borderColor: colors.apexGlow, boxShadow: `0px 14px 34px ${colors.shadowStrong}` },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    flex: { flex: 1, minWidth: 0, gap: 3 },
    decline: { backgroundColor: colors.apexBackground },
    title: { fontSize: 16, lineHeight: 21, fontWeight: '800', color: colors.apexText },
    text: { fontSize: 13, lineHeight: 18, color: colors.apexMuted },
    stake: { fontSize: 13, fontWeight: '800', color: colors.apexGlow },
    x: { alignSelf: 'flex-start', padding: 6, borderRadius: 999 },
    track: { height: 5, borderRadius: 5, backgroundColor: colors.apexMuted + '33', overflow: 'hidden' },
    fill: { height: 5, borderRadius: 5, backgroundColor: colors.apexGlow },
    left: { fontSize: 12.5, color: colors.apexMuted, textAlign: 'center' },
  });
}
