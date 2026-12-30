// Stump a friend (data/stumps.ts):
//   StumpCard      the question inside a feed post or a chat message. Pick an
//                  option, check it, then see the answer and the explanation.
//                  The sender and everyone who has answered see the
//                  percentage who chose each option, never names.
//   StumpComposer  the sheet that sends a question — to the feed, to friends
//                  (each in your private chat) and to groups, in any mix.
//                  Opened from quiz results and from the stump button in a chat.
import { router } from 'expo-router';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { QuestionFigure } from '@/components/learning/figure-view';
import { FriendStreakBadge } from '@/components/social/friend-streak-badge';
import { PersonAvatar } from '@/components/social/profile-card';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import type { StumpRef } from '@/data/community';
import { useFriendStreakBadges } from '@/data/friend-streak-badges';
import { BestieBadge } from '@/components/social/bestie-badge';
import { type GroupSummary, listMyGroups } from '@/data/group-chat';
import type { ChoiceQuestion } from '@/data/questions';
import { personName, useSocial } from '@/data/social';
import { countPicks, stumpOptionPercentages } from '@/data/feed-suggestion-rules';
import { answerStump, canLoadStumpQuestion, LETTERS, listStumpAnswers, loadStumpQuestion, sendStump, stampCounts, STUMP_NOTE_MAX, stumpOptionOrder, stumpQuestion, type StumpAnswer, type StumpSendResult } from '@/data/stumps';
import { addStampShortcut, removeStampShortcut, SHORTCUT_LIMIT, SHORTCUT_NAME_MAX, useStampShortcuts } from '@/data/stamp-shortcuts';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

const errorText = (caught: unknown, fallback: string) => (caught instanceof Error && caught.message ? caught.message : fallback);

/** A stump inside a chat: its answers come from the chat's messages, and answering sends a message. */
export type ChatStumpSource = { groupId?: string; answers: readonly StumpAnswer[]; answer: (pick: number, question: ChoiceQuestion) => Promise<StumpAnswer> };

type StumpCardProps = {
  postId: string; // the feed post id, or the chat message id
  question: ChoiceQuestion;
  stump: StumpRef;
  authorId: string;
  ownId: string | null;
  /** Set for a stump sent in a chat. */
  chat?: ChatStumpSource;
  /** My answer, when it was just given somewhere else (the full-screen questions). */
  answered?: StumpAnswer;
  /** Phones, on the feed: a tap opens the question full screen (question-reel.tsx) instead of choosing here. */
  onOpen?: () => void;
};

/** A stump by its question id: loads a past-paper question first if needed; `fallback` when it can't be found. */
export function StumpById({ fallback, ...card }: Omit<StumpCardProps, 'question'> & { fallback: ReactNode }) {
  const question = useStumpQuestion(card.stump.qid);
  if (question === undefined) return <StumpLoading />;
  if (!question) return <>{fallback}</>;
  return <StumpCard {...card} question={question} />;
}

export function StumpCard({ postId, question, stump, authorId, ownId, chat, answered, onOpen }: StumpCardProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const order = useMemo(() => stumpOptionOrder(question), [question]);
  const [loaded, setLoaded] = useState<StumpAnswer[] | null>(null);
  const [savedHere, setSaved] = useState<StumpAnswer | null>(null);
  const saved = savedHere ?? answered ?? null;
  const [choice, setChoice] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (chat) return; // a chat stump reads its answers from the chat
    let live = true;
    listStumpAnswers(postId, authorId).then((list) => { if (live) setLoaded(list); }).catch(() => { if (live) setLoaded([]); });
    return () => { live = false; };
  }, [postId, chat, authorId]);

  const base = chat ? [...chat.answers] : loaded;
  const answers = base && saved && !base.some((item) => item.userId === saved.userId) ? [...base, saved] : base;
  const isMine = Boolean(ownId) && authorId === ownId;
  const mine = answers?.find((answer) => answer.userId === ownId) ?? null;
  const revealed = isMine || Boolean(mine);

  async function check() {
    if (choice === null || busy) return;
    setBusy(true);
    setError(null);
    try {
      const answer = chat ? await chat.answer(choice, question) : await answerStump(postId, question, choice, authorId);
      setSaved(answer);
      if (!chat) setLoaded((list) => [...(list ?? []).filter((item) => item.userId !== answer.userId), answer]);
    } catch (caught) {
      setError(errorText(caught, 'Could not save your answer.'));
    } finally {
      setBusy(false);
    }
  }

  // The share who chose each option, once I have answered (or if I sent it). In a direct chat both
  // people have the answers; everywhere else the server gives the counts.
  const groupId = chat?.groupId;
  const fromServer = revealed && (!chat || Boolean(groupId));
  const optionCount = question.options.length;
  const [counted, setCounted] = useState<number[] | null>(null);
  useEffect(() => {
    if (!fromServer || !ownId) return;
    let live = true;
    stampCounts(ownId, groupId ? { groupId, stumpId: postId } : { postId }, optionCount, isMine).then((counts) => { if (live) setCounted(counts); }).catch(() => undefined);
    return () => { live = false; };
  }, [fromServer, ownId, groupId, postId, optionCount, isMine]);
  const readable = countPicks((answers ?? []).filter((answer) => !fromServer || answer.old).map((answer) => answer.pick), optionCount);
  const counts = !revealed || !answers || (fromServer && !counted) ? null : readable.map((count, index) => count + (fromServer ? counted?.[index] ?? 0 : 0));
  const total = counts?.reduce((sum, count) => sum + count, 0) ?? 0;
  const shares = counts && total ? stumpOptionPercentages(counts) : null;

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Icon name="challenge" size={16} color={colors.primaryText} />
        <Text style={styles.kicker}>STAMP A FRIEND</Text>
        <Pill label={question.concept} style={styles.concept} />
      </View>
      {stump.note ? <Text style={styles.note}>{stump.note}</Text> : null}
      {onOpen ? <Interactive onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Open full screen: ${question.prompt}`}><Text style={styles.prompt}>{question.prompt}</Text></Interactive> : <Text style={styles.prompt}>{question.prompt}</Text>}
      {question.figure ? <QuestionFigure figure={question.figure} revealed={revealed} /> : null}
      <View style={styles.options}>
        {order.map((index, position) => {
          const isAnswer = index === question.answer;
          const picked = mine ? mine.pick === index : choice === index;
          const tone = revealed ? (isAnswer ? 'right' : picked ? 'wrong' : 'idle') : picked ? 'picked' : 'idle';
          return (
            <Interactive
              key={index}
              disabled={!onOpen && (revealed || busy)}
              dimDisabled={false}
              onPress={onOpen ?? (() => setChoice(index))}
              accessibilityRole={onOpen ? 'button' : 'radio'}
              accessibilityState={{ checked: picked }}
              accessibilityLabel={`Option ${LETTERS[position]}: ${question.options[index]}${shares ? `. ${shares[index]}% chose this` : ''}`}
              style={({ hovered }) => [styles.option, styles[tone], hovered && tone === 'idle' && styles.hover]}
            >
              <Text style={[styles.letter, tone === 'right' && styles.rightText, tone === 'wrong' && styles.wrongText]}>{LETTERS[position]}</Text>
              <View style={styles.optionBody}>
                <Text style={styles.optionText}>{question.options[index]}</Text>
                {shares ? <View style={styles.track}><View style={[styles.fill, isAnswer && styles.fillRight, { width: `${shares[index]}%` }]} /></View> : null}
              </View>
              {shares ? <Text style={[styles.share, isAnswer && styles.rightText]}>{shares[index]}%</Text> : null}
              {revealed && isAnswer ? <Icon name="check" size={16} color={colors.successText} /> : null}
              {revealed && picked && !isAnswer ? <Icon name="close" size={16} color={colors.error} /> : null}
            </Interactive>
          );
        })}
      </View>
      {!revealed && onOpen ? (
        <View style={styles.row}>
          <Button label="Answer full screen" size="sm" onPress={onOpen} />
          <Text style={styles.muted}>Then swipe for more questions.</Text>
        </View>
      ) : !revealed ? (
        <View style={styles.row}>
          <Button label="Check answer" size="sm" onPress={() => void check()} loading={busy} disabled={choice === null || busy || answers === null} />
          <Text style={styles.muted}>One try, and it counts as revision.</Text>
        </View>
      ) : (
        <View style={styles.reveal}>
          {mine ? <Text style={[styles.verdict, mine.ok ? styles.rightText : styles.wrongText]}>{mine.ok ? 'You got it.' : 'Not this time.'}</Text> : <Text style={styles.verdict}>Your question</Text>}
          {question.explanation ? <Text style={styles.explanation}>{question.explanation}</Text> : null}
        </View>
      )}
      {error ? <Text style={styles.errorLine}>{error}</Text> : null}
      {counts ? (
        <View style={styles.results}>
          <Text style={styles.resultsTitle}>
            {total === 0 ? 'Nobody has answered yet.' : `${total} ${total === 1 ? 'answer' : 'answers'}`}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

/**
 * The question a stump shares, by id. Past-paper questions are only known once
 * their paper's bank is loaded, so a friend who hasn't opened that paper gets
 * it loaded here first. undefined while loading, null when it can't be found.
 */
export function useStumpQuestion(questionId: string | null | undefined): ChoiceQuestion | null | undefined {
  const known = questionId ? stumpQuestion(questionId) : null;
  const [loaded, setLoaded] = useState<{ id: string; question: ChoiceQuestion | null } | null>(null);
  const needsLoading = Boolean(questionId) && !known && canLoadStumpQuestion(questionId ?? '');
  useEffect(() => {
    if (!needsLoading || !questionId) return;
    let live = true;
    void loadStumpQuestion(questionId).then((question) => { if (live) setLoaded({ id: questionId, question }); });
    return () => { live = false; };
  }, [needsLoading, questionId]);
  if (known || !questionId) return known;
  if (!needsLoading) return null;
  return loaded?.id === questionId ? loaded.question : undefined;
}

/** Shown while a stump's question loads. */
export function StumpLoading() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Icon name="challenge" size={16} color={colors.primaryText} />
        <Text style={styles.kicker}>STAMP A FRIEND</Text>
      </View>
      <Text style={styles.muted}>Loading the question…</Text>
    </View>
  );
}

/** A chat stump whose question has left the bank: just its text. */
export function StumpUnavailable({ text, note }: { text: string; note?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Icon name="challenge" size={16} color={colors.primaryText} />
        <Text style={styles.kicker}>STAMP A FRIEND</Text>
      </View>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      <Text style={styles.optionText}>{text}</Text>
      <Text style={styles.muted}>This question can’t be answered here any more.</Text>
    </View>
  );
}

/**
 * Sends a question to the feed, friends and groups. `friendIds` / `groupIds`
 * preselect where it goes (a chat preselects that chat); `feed` preselects the
 * feed (quiz results). `onAnother` adds a "Another question" button.
 */
export function StumpComposer({ question, onClose, feed = true, friendIds = [], groupIds = [], onAnother, onSent }: {
  question: ChoiceQuestion | null;
  onClose: () => void;
  feed?: boolean;
  friendIds?: readonly string[];
  groupIds?: readonly string[];
  onAnother?: () => void;
  onSent?: (result: StumpSendResult) => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const social = useSocial();
  const allFriends = social.people.filter((person) => person.relationship === 'friends');
  // Friend streaks and friendship badges beside each friend: your closest come first, then the longest streaks.
  const streaks = useFriendStreakBadges(allFriends.map((person) => person.userId));
  const friends = [...allFriends].sort((a, b) => (streaks[b.userId]?.points ?? 0) - (streaks[a.userId]?.points ?? 0) || (streaks[b.userId]?.streak ?? 0) - (streaks[a.userId]?.streak ?? 0));
  // Shortcuts: a saved set of friends, picked with one tap.
  const shortcuts = useStampShortcuts();
  const [naming, setNaming] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [toFeed, setToFeed] = useState(feed);
  const [pickedFriends, setPickedFriends] = useState<string[]>([...friendIds]);
  const [pickedGroups, setPickedGroups] = useState<string[]>([...groupIds]);
  const [groups, setGroups] = useState<GroupSummary[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<StumpSendResult | null>(null);
  const open = question !== null;

  // A fresh sheet each time it opens; a new question ("Another question") keeps
  // the chosen people and note. Reset while rendering, when the key changes.
  const session = `${open}|${feed}|${friendIds.join(',')}|${groupIds.join(',')}`;
  const [shownSession, setShownSession] = useState(session);
  if (shownSession !== session) {
    setShownSession(session);
    setToFeed(feed);
    setPickedFriends([...friendIds]);
    setPickedGroups([...groupIds]);
    setSent(null);
    setError(null);
    setNote('');
  }
  const [shownQuestion, setShownQuestion] = useState(question?.id);
  if (shownQuestion !== question?.id) {
    setShownQuestion(question?.id);
    setSent(null);
    setError(null);
  }
  useEffect(() => {
    if (!open || groups) return;
    let live = true;
    listMyGroups().then((list) => { if (live) setGroups(list); }).catch(() => { if (live) setGroups([]); });
    return () => { live = false; };
  }, [open, groups]);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  const count = (toFeed ? 1 : 0) + pickedFriends.length + pickedGroups.length;

  async function send() {
    if (!question || busy || !count) return;
    setBusy(true);
    setError(null);
    try {
      const result = await sendStump(question, note, { feed: toFeed, friendIds: pickedFriends, groupIds: pickedGroups });
      setSent(result);
      onSent?.(result);
    } catch (caught) {
      setError(errorText(caught, 'Could not send this question.'));
    } finally {
      setBusy(false);
    }
  }

  const summary = sent
    ? [sent.feed ? 'the feed' : null, sent.friends ? `${sent.friends} friend${sent.friends === 1 ? '' : 's'}` : null, sent.groups ? `${sent.groups} group${sent.groups === 1 ? '' : 's'}` : null].filter(Boolean).join(', ')
    : '';
  const order = question ? stumpOptionOrder(question) : [];

  return (
    <Sheet visible={open} onClose={onClose} title="Stamp a friend" subtitle="Send this question to the feed, friends or groups.">
      {question ? (
        <View style={styles.composer}>
          <View style={styles.preview}>
            <Text style={styles.prompt}>{question.prompt}</Text>
            {order.map((index, position) => (
              <Text key={index} style={styles.previewOption}>{LETTERS[position]}. {question.options[index]}</Text>
            ))}
            <Text style={styles.muted}>The answer stays hidden until someone answers.</Text>
            {onAnother && !sent ? <Button label="Another question" size="sm" variant="ghost" onPress={onAnother} style={styles.another} /> : null}
          </View>
          {sent ? (
            <>
              <Text style={styles.verdict}>Sent to {summary}.</Text>
              {sent.failed ? <Text style={styles.errorLine}>{sent.failed} could not be sent.</Text> : null}
              {sent.friends ? (
                <View style={styles.row}>
                  <BestieBadge level="bestie" size={28} />
                  <Text style={styles.muted}>+2 towards Bestie with each friend, on days you both join in (once a day).</Text>
                </View>
              ) : null}
              <View style={styles.row}>
                {sent.feed ? <Button label="See it on Home" size="sm" variant="secondary" onPress={() => { onClose(); router.push('/'); }} /> : null}
                <Button label="Done" size="sm" onPress={onClose} />
              </View>
            </>
          ) : (
            <>
              <Text style={styles.section}>Send to</Text>
              <PickRow label="Post to the feed" detail="Everyone you share the feed with can answer." on={toFeed} onPress={() => setToFeed((value) => !value)} leading={<View style={styles.feedIcon}><Icon name="social" size={18} color={colors.primaryText} /></View>} />
              {shortcuts.length ? <Text style={styles.subSection}>Shortcuts</Text> : null}
              {shortcuts.length ? (
                <View style={styles.shortcuts}>
                  {shortcuts.map((shortcut) => {
                    const ids = shortcut.friendIds.filter((id) => allFriends.some((person) => person.userId === id));
                    const on = ids.length > 0 && ids.every((id) => pickedFriends.includes(id));
                    return (
                      <View key={shortcut.id} style={[styles.shortcut, on && styles.shortcutOn]}>
                        <Interactive
                          onPress={() => setPickedFriends((list) => (on ? list.filter((id) => !ids.includes(id)) : [...new Set([...list, ...ids])]))}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: on }}
                          accessibilityLabel={`Shortcut ${shortcut.name}: ${ids.length} friend${ids.length === 1 ? '' : 's'}`}
                          style={styles.shortcutPick}
                        >
                          <Icon name="social" size={14} color={on ? colors.onPrimary : colors.primaryText} />
                          <Text style={[styles.shortcutText, on && styles.shortcutTextOn]} numberOfLines={1}>{shortcut.name} · {ids.length}</Text>
                        </Interactive>
                        <Interactive onPress={() => removeStampShortcut(shortcut.id)} accessibilityRole="button" accessibilityLabel={`Delete the shortcut ${shortcut.name}`} style={styles.shortcutRemove}>
                          <Icon name="close" size={12} color={on ? colors.onPrimary : colors.textSecondary} />
                        </Interactive>
                      </View>
                    );
                  })}
                </View>
              ) : null}
              {friends.length ? <Text style={styles.subSection}>Friends</Text> : null}
              {friends.map((person) => (
                <PickRow key={person.userId} label={personName(person)} trailing={<><BestieBadge level={streaks[person.userId]?.level} size={20} /><FriendStreakBadge badge={streaks[person.userId]} size="sm" /></>} on={pickedFriends.includes(person.userId)} onPress={() => setPickedFriends((list) => toggle(list, person.userId))} leading={<PersonAvatar uid={person.userId} uri={person.avatarUrl} name={personName(person)} size={32} />} />
              ))}
              {pickedFriends.length >= 2 && shortcuts.length < SHORTCUT_LIMIT ? (
                naming === null ? (
                  <Button label={`Save these ${pickedFriends.length} friends as a shortcut`} size="sm" variant="ghost" onPress={() => setNaming('')} style={styles.another} />
                ) : (
                  <View style={styles.row}>
                    <TextInput
                      value={naming}
                      onChangeText={setNaming}
                      maxLength={SHORTCUT_NAME_MAX}
                      autoFocus
                      placeholder="Shortcut name, e.g. Lab partners"
                      placeholderTextColor={colors.textTertiary}
                      accessibilityLabel="Shortcut name"
                      onSubmitEditing={() => { if (addStampShortcut(naming, pickedFriends)) setNaming(null); }}
                      style={[styles.input, styles.flexInput]}
                    />
                    <Button label="Save" size="sm" disabled={!naming.trim()} onPress={() => { if (addStampShortcut(naming, pickedFriends)) setNaming(null); }} />
                    <Button label="Cancel" size="sm" variant="ghost" onPress={() => setNaming(null)} />
                  </View>
                )
              ) : null}
              {groups?.length ? <Text style={styles.subSection}>Groups</Text> : null}
              {(groups ?? []).map((group) => (
                <PickRow key={group.id} label={group.name} detail={`${group.memberUids.length} members`} on={pickedGroups.includes(group.id)} onPress={() => setPickedGroups((list) => toggle(list, group.id))} leading={<Avatar name={group.name} size={32} />} />
              ))}
              {!friends.length ? <Text style={styles.muted}>Friends who follow you back appear here.</Text> : null}
              <TextInput
                value={note}
                onChangeText={setNote}
                maxLength={STUMP_NOTE_MAX}
                placeholder="Add a note (optional), e.g. “Bet you can’t get this one”"
                placeholderTextColor={colors.textTertiary}
                accessibilityLabel="Note to go with the question"
                style={styles.input}
              />
              {error ? <Text style={styles.errorLine}>{error}</Text> : null}
              <View style={styles.row}>
                <Button label={count ? `Send (${count})` : 'Send'} size="sm" onPress={() => void send()} loading={busy} disabled={busy || !count} />
                <Button label="Cancel" size="sm" variant="ghost" onPress={onClose} />
              </View>
            </>
          )}
        </View>
      ) : null}
    </Sheet>
  );
}

/** A friend or group to tick, here and when a video is sent (reel-share.tsx). */
export function PickRow({ label, detail, on, onPress, leading, trailing }: { label: string; detail?: string; on: boolean; onPress: () => void; leading: ReactNode; trailing?: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Interactive onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={label} style={styles.pickRow}>
      {leading}
      <View style={styles.pickText}>
        <View style={styles.pickNameRow}>
          <Text style={[styles.pickLabel, styles.pickName]} numberOfLines={1}>{label}</Text>
          {trailing}
        </View>
        {detail ? <Text style={styles.muted} numberOfLines={1}>{detail}</Text> : null}
      </View>
      <View style={[styles.check, on && styles.checkOn]} />
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 10, borderWidth: 1, borderColor: colors.primaryBorder, borderRadius: 14, padding: 14, backgroundColor: colors.primarySubtle },
    head: { flexDirection: 'row', alignItems: 'center', gap: 7 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText },
    concept: { marginLeft: 'auto', maxWidth: '55%' },
    note: { ...Type.callout, color: colors.text, fontStyle: 'italic' },
    prompt: { ...Type.headline, color: colors.text },
    options: { gap: 8 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, paddingVertical: 9, paddingHorizontal: 12, borderWidth: 1, borderRadius: Radius.md },
    idle: { borderColor: colors.border, backgroundColor: colors.surfaceSunken },
    hover: { borderColor: colors.borderStrong },
    picked: { borderColor: colors.primary, backgroundColor: colors.surfaceSunken },
    right: { borderColor: colors.successBorder, backgroundColor: colors.successSubtle },
    wrong: { borderColor: colors.errorBorder, backgroundColor: colors.errorSubtle },
    letter: { width: 18, fontWeight: '800', color: colors.textSecondary },
    optionBody: { flex: 1, minWidth: 0, gap: 6 },
    optionText: { ...Type.callout, color: colors.text },
    track: { height: 5, borderRadius: 3, overflow: 'hidden', backgroundColor: colors.border },
    fill: { height: 5, borderRadius: 3, backgroundColor: colors.textTertiary },
    fillRight: { backgroundColor: colors.successText },
    share: { ...Type.callout, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
    rightText: { color: colors.successText },
    wrongText: { color: colors.error },
    errorLine: { ...Type.caption, color: colors.error },
    row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
    reveal: { gap: 4 },
    verdict: { ...Type.headline, color: colors.text },
    explanation: { ...Type.callout, color: colors.textSecondary },
    results: { gap: 6, borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 10 },
    resultsTitle: { ...Type.callout, fontWeight: '700', color: colors.text },
    muted: { ...Type.caption, color: colors.textTertiary, flexShrink: 1 },
    composer: { gap: 12 },
    preview: { gap: 6, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12, backgroundColor: colors.surfaceMuted },
    previewOption: { ...Type.callout, color: colors.text },
    another: { alignSelf: 'flex-start' },
    section: { ...Type.callout, fontWeight: '700', color: colors.text, marginTop: 4 },
    subSection: { ...Type.caption, fontWeight: '700', color: colors.textSecondary, marginTop: 4 },
    pickRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
    pickText: { flex: 1, minWidth: 0 },
    pickLabel: { ...Type.callout, color: colors.text },
    pickNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    pickName: { flexShrink: 1 },
    shortcuts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    shortcut: { flexDirection: 'row', alignItems: 'center', borderRadius: 999, borderWidth: 1, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle, maxWidth: '100%' },
    shortcutOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    shortcutPick: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingLeft: 12, paddingRight: 4, flexShrink: 1 },
    shortcutText: { fontSize: 13, fontWeight: '700', color: colors.primaryText, flexShrink: 1 },
    shortcutTextOn: { color: colors.onPrimary },
    shortcutRemove: { paddingVertical: 6, paddingLeft: 4, paddingRight: 10 },
    flexInput: { flex: 1, minWidth: 160 },
    feedIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    check: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.borderStrong },
    checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    input: { minHeight: 42, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, paddingHorizontal: 12, color: colors.text, fontSize: 14 },
  });
}
