// "This week" on Study and Connect (owner, 2026-12-30): the weekly challenge that earns a streak freeze,
// the quest shared with a friend, and the month's badge. Each says what to do, what it pays and how far
// the learner is.
import { type Href, router } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { badgeArt, RewardArt, type RewardArtName } from '@/components/reward-art';
import { PersonAvatar } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { type FriendQuest, myQuestXp, startFriendQuest, useFriendQuest } from '@/data/friend-quest';
import { MAX_FREEZES } from '@/data/learning/streak-rules';
import { weeklyTitle } from '@/data/learning/weekly-rules';
import { localDay } from '@/data/learning/weakest';
import { useMonthlyBadges } from '@/data/monthly-badge';
import { BADGE_QUESTS, FIRST_BADGE_MONTH, monthName, monthOf, questsInMonth } from '@/data/monthly-badge-rules';
import { useProgress } from '@/data/progress';
import { personName, useSocial } from '@/data/social';
import { useWeeklyChallenge } from '@/hooks/use-weekly-challenge';
import { useThemedStyles } from '@/hooks/use-theme';
import { chatHref } from '@/lib/chat-links';
import { friendlyError } from '@/lib/errors';

export function ThisWeekCard() {
  const styles = useThemedStyles(createStyles);
  return (
    <Card style={styles.card}>
      <Text style={styles.heading} accessibilityRole="header">This week</Text>
      <WeeklyRow />
      <FriendRow />
      <BadgeRow />
    </Card>
  );
}

function Row({ art, title, text, children, action }: { art: RewardArtName; title: string; text: string; children?: ReactNode; action?: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.row}>
      <RewardArt name={art} size={52} />
      <View style={styles.words}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
        {children}
      </View>
      {action}
    </View>
  );
}

function WeeklyRow() {
  const challenge = useWeeklyChallenge();
  const { earned, freezes, complete, done, target } = challenge;
  const full = freezes >= MAX_FREEZES;
  const text = earned
    ? 'Done. You earned a streak freeze.'
    : complete
      ? `Done. You already hold ${MAX_FREEZES} freezes, the most you can.`
      : `${done} of ${target}. ${full ? `You hold ${MAX_FREEZES} freezes, the most you can.` : 'Earns a streak freeze.'}`;
  return (
    <Row art="freeze" title={weeklyTitle(challenge)} text={text}>
      <ProgressBar value={earned ? 1 : done / target} height={8} label={`Weekly challenge: ${done} of ${target}`} />
    </Row>
  );
}

function FriendRow() {
  const { open, quest } = useFriendQuest();
  const social = useSocial();
  const [picking, setPicking] = useState(false);
  if (!open) return null;
  if (quest) return <Together quest={quest} />;
  const friends = social.people.filter((person) => person.relationship === 'friends');
  return (
    <>
      <Row
        art="coins"
        title="Quest with a friend"
        text="Earn XP towards one target together. 20 Apex Coins each."
        action={<Button size="sm" variant="secondary" label={friends.length ? 'Pick a friend' : 'Find friends'} onPress={() => { if (friends.length) setPicking(true); else router.push('/social/friends' as Href); }} />}
      />
      <FriendPicker visible={picking} onClose={() => setPicking(false)} />
    </>
  );
}

function Together({ quest }: { quest: FriendQuest }) {
  const styles = useThemedStyles(createStyles);
  useProgress(); // my own XP counts here as soon as it is earned
  const mine = myQuestXp(quest);
  const sum = mine + quest.theirs;
  const name = quest.friend.name ? `@${quest.friend.name}` : 'your friend';
  const [myPart, theirPart] = [mine, quest.theirs].map((xp) => Math.min(100, (xp / Math.max(quest.target, sum)) * 100));
  return (
    <Row
      art="coins"
      title={`You and ${name}`}
      text={quest.done
        ? `Done together. ${quest.coins} Apex Coins each.`
        : sum >= quest.target
          ? `Target reached. You each need at least ${quest.leastEach} XP.`
          : `${sum.toLocaleString()} of ${quest.target.toLocaleString()} XP. ${quest.coins} Apex Coins each.`}
      action={quest.done ? null : <Button size="sm" variant="ghost" label="Cheer" onPress={() => router.push(chatHref('friend', quest.friend.uid, quest.friend.name) as Href)} accessibilityLabel={`Message ${name}`} />}
    >
      <View style={styles.pair} accessibilityRole="progressbar" accessibilityLabel={`You ${mine} XP, ${name} ${quest.theirs} XP, target ${quest.target}`}>
        <View style={[styles.mine, { width: `${myPart}%` }]} />
        <View style={[styles.theirs, { width: `${theirPart}%` }]} />
      </View>
      <Text style={styles.split}>You {mine.toLocaleString()} · {name} {quest.theirs.toLocaleString()}</Text>
    </Row>
  );
}

function FriendPicker({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const social = useSocial();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // The friends who study most lately first: a quest needs both of you.
  const friends = social.people.filter((person) => person.relationship === 'friends').sort((a, b) => (b.weeklyXp ?? 0) - (a.weeklyXp ?? 0));
  async function start(uid: string) {
    if (busy) return;
    setBusy(uid);
    setError(null);
    try {
      await startFriendQuest(uid);
      onClose();
    } catch (caught) {
      setError(friendlyError(caught, 'Could not start this quest. Try again.'));
    } finally {
      setBusy(null);
    }
  }
  return (
    <Sheet visible={visible} onClose={onClose} title="Quest with a friend" subtitle="One target for the two of you, until Sunday. One quest a week each." width={460}>
      {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}
      {friends.map((person) => (
        <Interactive key={person.userId} onPress={() => void start(person.userId)} disabled={Boolean(busy)} accessibilityLabel={`Start a quest with ${personName(person)}`} style={({ hovered }) => [styles.person, hovered && styles.personHover]}>
          <PersonAvatar uid={person.userId} name={personName(person)} uri={person.avatarUrl} size={38} />
          <View style={styles.words}>
            <Text style={styles.title} numberOfLines={1}>{personName(person)}</Text>
            <Text style={styles.text}>{(person.weeklyXp ?? 0).toLocaleString()} XP this week</Text>
          </View>
          <Text style={styles.go}>{busy === person.userId ? 'Starting…' : 'Start'}</Text>
        </Interactive>
      ))}
    </Sheet>
  );
}

function BadgeRow() {
  const record = useMonthlyBadges();
  const [month] = useState(() => monthOf(localDay()));
  const styles = useThemedStyles(createStyles);
  const started = month >= FIRST_BADGE_MONTH;
  const shown = started ? month : FIRST_BADGE_MONTH;
  const count = questsInMonth(record, month);
  const earned = Boolean(record.earned[month]);
  return (
    <Interactive onPress={() => router.push('/achievements' as Href)} accessibilityLabel={`${monthName(shown)} badge. ${earned ? 'Earned' : started ? `${count} of ${BADGE_QUESTS} quests` : 'Starts next month'}`} style={styles.link}>
      <Row
        art={badgeArt(shown)}
        title={`${monthName(shown)} badge`}
        text={earned ? 'Yours to keep.' : started ? `${count} of ${BADGE_QUESTS} quests this month.` : `Starts in ${monthName(shown)}: do ${BADGE_QUESTS} quests in the month to keep it.`}
      >
        {started && !earned ? <ProgressBar value={count / BADGE_QUESTS} height={8} label={`${count} of ${BADGE_QUESTS} quests`} /> : null}
      </Row>
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 14 },
    heading: { fontSize: 16, fontWeight: '700', color: colors.text },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    link: { borderRadius: 12 },
    words: { flex: 1, minWidth: 0, gap: 4 },
    title: { fontSize: 15, fontWeight: '700', color: colors.text },
    text: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    pair: { flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.track },
    mine: { height: '100%', backgroundColor: colors.primary },
    theirs: { height: '100%', backgroundColor: colors.accent },
    split: { fontSize: 12, color: colors.textSecondary },
    person: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 9, paddingHorizontal: 6, borderRadius: 10 },
    personHover: { backgroundColor: colors.surfaceMuted },
    go: { fontSize: 14, fontWeight: '700', color: colors.primaryText },
    error: { fontSize: 14, lineHeight: 20, color: colors.error },
  });
}
