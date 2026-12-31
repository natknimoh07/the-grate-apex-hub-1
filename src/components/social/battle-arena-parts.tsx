import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { flame, LastFive } from '@/components/social/battle-form';
import { arena, ArenaText, BattlePicture } from '@/components/social/battle-stage';
import { PersonAvatar } from '@/components/social/profile-card';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webData, webStyle } from '@/components/ui/web';
import { BLUE, GOLD, PANEL, PANEL_LINE, RED } from '@/data/battle-arena-colors';
import { tierName } from '@/data/battle-race-rules';
import { type RaceForm, raceMode, type RaceRoom, type RaceSide, raceView } from '@/data/battle-rooms';

// The pieces of the battle arena: the fighters in their corners, the race at the top of the screen, and the
// answers. Used by the battle room and the page that sets a battle up.

export const CORNERS = [BLUE, RED, GOLD] as const;
export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const at = (name: string | null | undefined) => (name ? `@${name}` : 'your rival');

/** A player's portrait, lit in the colour of their corner. */
export function Portrait({ uid, name, uri, corner, size, dim = false }: { uid?: string; name: string | null; uri?: string | null; corner: string; size: number; dim?: boolean }) {
  const line = size >= 70 ? 4 : 2;
  const inner = size - line * 2;
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, borderWidth: line, borderColor: corner, backgroundColor: '#0D1430', opacity: dim ? 0.55 : 1 }, webStyle({ boxShadow: `0 0 ${Math.round(size / 3.2)}px ${corner}AA, 0 0 ${Math.round(size / 1.4)}px ${corner}44` })]}>
      {uid ? <PersonAvatar uid={uid} name={name ?? 'Learner'} uri={uri ?? undefined} size={inner} /> : <Avatar uri={uri} name={name} size={inner} />}
    </View>
  );
}

/** Someone in their corner: portrait, name, tier, their last 5 battles. */
export function Fighter({ uid, name, label, uri, corner, size = 104, tier, form, status, enter }: {
  uid?: string;
  name: string | null;
  label: string;
  uri?: string | null;
  corner: string;
  size?: number;
  tier?: string | null;
  form?: RaceForm | null;
  status?: { done: boolean; text: string } | null;
  enter?: 'from-left' | 'from-right' | 'up';
}) {
  const small = size < 90;
  return (
    <View {...(enter ? arena(enter) : {})} style={[styles.fighter, { width: small ? 98 : 132 }]}>
      <Portrait uid={uid} name={name} uri={uri} corner={corner} size={size} />
      <Text style={[styles.name, small && styles.nameSmall]} numberOfLines={1}>{form?.crown ? '👑 ' : ''}{label}{flame(form?.streak)}</Text>
      {tier ? (
        <View style={styles.tierRow}>
          <BattlePicture name={`tier-${tier}`} width={small ? 26 : 34} />
          <Text style={styles.tier}>{tierName(tier)}</Text>
        </View>
      ) : null}
      {form ? <LastFive last={form.last} size={small ? 14 : 19} onDark /> : null}
      {status ? (
        <View style={[styles.status, status.done && { backgroundColor: corner, borderColor: corner }]}>
          {status.done ? <Icon name="check" size={13} color="#06102B" /> : null}
          <Text style={[styles.statusText, status.done && styles.statusDone]}>{status.text}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** A corner nobody stands in yet. */
export function EmptyCorner({ label, corner, size = 104, onPress }: { label: string; corner: string; size?: number; onPress?: () => void }) {
  return (
    <Interactive onPress={onPress} disabled={!onPress} dimDisabled={false} accessibilityLabel={`${label}: not chosen yet`} style={[styles.fighter, { width: size < 90 ? 98 : 132 }]}>
      <View {...webData({ arena: 'breathe' })} style={[styles.empty, { width: size, height: size, borderRadius: size / 2, borderColor: corner }]}>
        <ArenaText size={size * 0.42} color={corner}>?</ArenaText>
      </View>
      <Text style={[styles.name, size < 90 && styles.nameSmall, styles.waiting]} numberOfLines={1}>{label}</Text>
    </Interactive>
  );
}

/** Everyone in the battle, in their corners, with VS between them. */
export function Versus({ room, uid, status }: { room: RaceRoom; uid: string; status?: 'accepted' | 'ready' }) {
  const { teams } = raceView(room, uid);
  const mode = raceMode(room);
  const duel = mode === 'duel';
  return (
    <View style={[styles.versus, !duel && styles.versusTight]}>
      {teams.map((team, i) => (
        <View key={team.id} style={styles.team}>
          {i > 0 ? <View {...arena('slam')} style={duel ? styles.vsBig : styles.vsSmall}><BattlePicture name="vs" width={duel ? 116 : 44} height={duel ? 130 : 49} /></View> : null}
          <View style={styles.corner}>
            {mode === 'tag' ? <Text style={[styles.teamLabel, { color: CORNERS[i] }]}>{team.mine ? 'Your team' : 'Against'}</Text> : null}
            {team.players.map((player) => {
              const done = status === 'ready' ? room.ready?.[player.uid] === true : room.accepted?.[player.uid] === true;
              return (
                <Fighter
                  key={player.uid}
                  uid={player.uid}
                  name={player.name}
                  label={player.uid === uid ? 'You' : at(player.name)}
                  corner={CORNERS[i]}
                  size={duel ? 108 : 68}
                  tier={room.tiers?.[player.uid]}
                  form={room.form?.[player.uid]}
                  enter={i === 0 ? 'from-left' : 'from-right'}
                  status={status ? { done, text: status === 'ready' ? (done ? 'Ready' : 'Not ready') : done ? 'Accepted' : 'Invited' } : null}
                />
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

/** One question each: a full bar for right, a short one for wrong, an outline for a skip. */
function Track({ side, count, corner, flip = false, label }: { side: RaceSide; count: number; corner: string; flip?: boolean; label: string }) {
  return (
    <View style={[styles.track, flip && styles.flip, count > 20 && styles.trackTight]} accessible accessibilityRole="progressbar" accessibilityLabel={`${label}: ${side.pos} of ${count} answered`}>
      {Array.from({ length: count }, (_, i) => {
        const mark = side.marks[i];
        return (
          <View key={i} style={[styles.segment, side.finishedAt && !mark ? styles.segmentGone : null]}>
            {mark ? <View style={[styles.mark, mark === 'r' ? [{ backgroundColor: corner }, webStyle({ boxShadow: `0 0 8px ${corner}` })] : mark === 'w' ? styles.markWrong : styles.markSkip]} /> : null}
          </View>
        );
      })}
    </View>
  );
}

/** Who is ahead, like the bars at the top of a fighting game. */
export function RaceBar({ room, uid, middle }: { room: RaceRoom; uid: string; middle?: ReactNode }) {
  const { teams } = raceView(room, uid);
  const state = (side: RaceSide) => (side.finishedAt ? (side.left ? 'left' : 'finished') : `${side.pos}/${room.count}`);
  if (raceMode(room) === 'duel') {
    const [me, rival] = teams.map((team) => team.players[0]);
    const [mine, theirs] = [room.sides[me.uid], room.sides[rival.uid]];
    return (
      <View style={styles.race} accessibilityLiveRegion="polite">
        <View style={styles.duelRow}>
          <Portrait uid={me.uid} name={me.name} corner={BLUE} size={46} />
          <View style={styles.duelScore}>
            <ArenaText key={mine.score} size={27} color={BLUE} style={styles.alignLeft} label={`You: ${mine.score} XP`}>{mine.score}</ArenaText>
            <Text style={styles.duelName} numberOfLines={1}>You</Text>
            <Text style={styles.duelState}>{state(mine)}</Text>
          </View>
          <View style={styles.duelMiddle}>{middle}</View>
          <View style={styles.duelScore}>
            <ArenaText key={theirs.score} size={27} color={RED} style={styles.alignRight} label={`${at(rival.name)}: ${theirs.score} XP`}>{theirs.score}</ArenaText>
            <Text style={[styles.duelName, styles.alignRight]} numberOfLines={1}>{at(rival.name)}</Text>
            <Text style={[styles.duelState, styles.alignRight]}>{state(theirs)}</Text>
          </View>
          <Portrait uid={rival.uid} name={rival.name} corner={RED} size={46} />
        </View>
        <View style={styles.duelTracks}>
          <Track side={mine} count={room.count} corner={BLUE} label="You" />
          <Track side={theirs} count={room.count} corner={RED} flip label={at(rival.name)} />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.race} accessibilityLiveRegion="polite">
      {middle ? <View style={styles.manyMiddle}>{middle}</View> : null}
      {teams.map((team, i) => (
        <View key={team.id} style={styles.raceTeam}>
          {team.players.length > 1 ? <View style={styles.teamScore}><Text style={[styles.teamLabel, { color: CORNERS[i] }]}>{team.mine ? 'Your team' : 'Against'}</Text><ArenaText size={20} color={CORNERS[i]}>{team.score}</ArenaText></View> : null}
          {team.players.map((person) => {
            const side = room.sides[person.uid];
            const label = person.uid === uid ? 'You' : at(person.name);
            return (
              <View key={person.uid} style={styles.manyRow}>
                <Portrait uid={person.uid} name={person.name} corner={CORNERS[i]} size={30} />
                <View style={styles.flex}>
                  <View style={styles.manyHead}><Text style={styles.manyName} numberOfLines={1}>{label}</Text><Text style={styles.manyState}>{state(side)}</Text></View>
                  <Track side={side} count={room.count} corner={CORNERS[i]} label={label} />
                </View>
                <ArenaText size={20} color={CORNERS[i]} style={styles.manyScore} label={`${side.score} XP`}>{side.score}</ArenaText>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export type AnswerTone = 'right' | 'wrong' | 'chosen' | 'dim' | null;

/** The four answers of a question, big enough to hit at speed. */
export function Answers({ options, tone, note, disabled, onPick, name }: { options: readonly string[]; tone: (i: number) => AnswerTone; note?: (i: number) => string | null; disabled: boolean; onPick: (i: number) => void; name: string }) {
  return (
    <View style={styles.options}>
      {options.map((words, i) => {
        // Some questions write the letter in the answer too ("A. Both…").
        const option = words.startsWith(`${LETTERS[i]}. `) ? words.slice(3) : words;
        const now = tone(i);
        const extra = note?.(i);
        return (
          <Interactive
            key={`${name}:${i}`}
            onPress={() => onPick(i)}
            disabled={disabled}
            dimDisabled={false}
            accessibilityLabel={`${LETTERS[i]}: ${option}`}
            style={({ hovered }) => [styles.option, hovered && !disabled && styles.optionHover, now === 'right' ? styles.optionRight : now === 'wrong' ? styles.optionWrong : now === 'chosen' ? styles.optionChosen : now === 'dim' ? styles.optionDim : null]}
          >
            <View style={[styles.letter, now === 'right' ? styles.letterRight : now === 'wrong' ? styles.letterWrong : null]}>
              {now === 'right' || now === 'wrong' ? <Icon name={now === 'right' ? 'check' : 'close'} size={17} color="#06102B" /> : <ArenaText size={16} color={GOLD}>{LETTERS[i]}</ArenaText>}
            </View>
            <Text style={styles.optionText}>{option}</Text>
            {extra ? <View {...webData({ arena: 'up' })}><ArenaText size={18} color={now === 'wrong' ? '#FF9D97' : '#6CEBA5'}>{extra}</ArenaText></View> : null}
          </Interactive>
        );
      })}
    </View>
  );
}

/** A dark glass panel over the arena. */
export const panel = { padding: 16, borderRadius: 20, backgroundColor: PANEL, borderWidth: 1, borderColor: PANEL_LINE } as const;

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  fighter: { alignItems: 'center', gap: 7 },
  name: { fontSize: 16, fontWeight: '800', color: '#FFFFFF', textAlign: 'center', marginTop: 4, maxWidth: '100%', textShadowColor: 'rgba(0,0,0,0.8)', textShadowRadius: 6 },
  nameSmall: { fontSize: 13 },
  waiting: { color: '#C5D2F7' },
  tierRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tier: { fontSize: 13, fontWeight: '700', color: '#FFE3A0' },
  status: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(180,196,244,0.4)', backgroundColor: 'rgba(9,14,34,0.7)' },
  statusText: { fontSize: 12.5, fontWeight: '700', color: '#C5D2F7' },
  statusDone: { color: '#06102B' },
  empty: { alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderStyle: 'dashed', backgroundColor: 'rgba(9,14,34,0.6)' },
  versus: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' },
  versusTight: { gap: 0 },
  team: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' },
  vsBig: { marginHorizontal: -14, marginTop: -8, zIndex: 2 },
  vsSmall: { marginHorizontal: -10, marginTop: 32, zIndex: 2 },
  corner: { alignItems: 'center', gap: 14 },
  teamLabel: { fontSize: 13, fontWeight: '800' },
  race: { ...panel, padding: 12, gap: 10 },
  duelRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  duelScore: { flex: 1, minWidth: 0 },
  duelName: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  duelState: { fontSize: 12, fontWeight: '600', color: '#C5D2F7' },
  duelMiddle: { alignItems: 'center', minWidth: 52 },
  alignLeft: { textAlign: 'left' },
  alignRight: { textAlign: 'right' },
  duelTracks: { flexDirection: 'row', gap: 10 },
  track: { flex: 1, flexDirection: 'row', gap: 3, height: 14 },
  trackTight: { gap: 1 },
  flip: { flexDirection: 'row-reverse' },
  segment: { flex: 1, justifyContent: 'flex-end', borderRadius: 3, backgroundColor: 'rgba(148,176,255,0.16)', overflow: 'hidden' },
  segmentGone: { backgroundColor: 'rgba(148,176,255,0.06)' },
  mark: { height: '100%', borderRadius: 3 },
  markWrong: { height: '38%', backgroundColor: '#8B93B5' },
  markSkip: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#8B93B5' },
  manyMiddle: { alignItems: 'center' },
  raceTeam: { gap: 8 },
  teamScore: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  manyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  manyHead: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginBottom: 3 },
  manyName: { flexShrink: 1, fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  manyState: { fontSize: 12, color: '#B4C4F4' },
  manyScore: { width: 44, textAlign: 'right' },
  options: { gap: 10 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 58, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1.5, borderColor: 'rgba(148,176,255,0.3)', backgroundColor: 'rgba(20,29,66,0.92)' },
  optionHover: { borderColor: GOLD, backgroundColor: 'rgba(32,44,92,0.96)' },
  optionChosen: { borderColor: GOLD },
  optionRight: { borderColor: '#3DDC84', backgroundColor: 'rgba(16,84,52,0.96)', ...webStyle({ boxShadow: '0 0 26px rgba(61,220,132,.5)' }) },
  optionWrong: { borderColor: '#FF7A73', backgroundColor: 'rgba(98,24,30,0.96)' },
  optionDim: { opacity: 0.5 },
  letter: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(6,10,26,0.9)', borderWidth: 1, borderColor: 'rgba(255,198,61,0.4)' },
  letterRight: { backgroundColor: '#3DDC84', borderColor: '#3DDC84' },
  letterWrong: { backgroundColor: '#FF7A73', borderColor: '#FF7A73' },
  optionText: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '600', color: '#FFFFFF' },
});
