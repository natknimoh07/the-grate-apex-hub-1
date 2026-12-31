// Sending Apex Coins to a friend without leaving the page (owner, 2026-12-30: the Home coin button used
// to send learners to You first). Find the friend, choose how many, send. Opened from the Home coin
// button and from the coin card on You.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { GiftBoostSheet } from '@/components/gift-boost-sheet';
import { RewardArt } from '@/components/reward-art';
import { FriendPicker, useFriends } from '@/components/social/friend-picker';
import { PersonAvatar } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { coinsOf, LESSON_COINS, sendApexCoins } from '@/data/apex-coins';
import { personName, type SocialPerson } from '@/data/social';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

const AMOUNTS = [5, 10, 25, 50];
const coins = (amount: number) => `${amount.toLocaleString()} coin${amount === 1 ? '' : 's'}`;

export function SendCoinsSheet({ visible, onClose, notice }: { visible: boolean; onClose: () => void; notice?: string | null }) {
  const [boost, setBoost] = useState(false);
  // A fresh form each time it opens.
  const [opened, setOpened] = useState({ visible: false, times: 0 });
  if (opened.visible !== visible) setOpened({ visible, times: opened.times + (visible ? 1 : 0) });
  if (!opened.times) return null; // friends are only read once it is wanted
  return (
    <>
      <Form key={opened.times} visible={visible} onClose={onClose} notice={notice} onBoost={() => { onClose(); setBoost(true); }} />
      <GiftBoostSheet visible={boost} onClose={() => setBoost(false)} />
    </>
  );
}

function Form({ visible, onClose, notice, onBoost }: { visible: boolean; onClose: () => void; notice?: string | null; onBoost: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { user } = useAuth();
  const { friends, loading, error: friendsError } = useFriends();
  const balance = user?.profileLoaded ? coinsOf(user.profile) : null;
  const [to, setTo] = useState<SocialPerson | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ name: string; amount: number } | null>(null);
  const amount = Number(text);
  const tooMany = balance !== null && amount > balance;

  async function send() {
    if (!to || busy || amount < 1) return;
    setBusy(true);
    setError(null);
    try {
      await sendApexCoins(to.userId, amount);
      setSent({ name: personName(to), amount });
      setTo(null);
      setText('');
    } catch (caught) {
      setError(friendlyError(caught, 'Coins could not be sent. Please try again.'));
    } finally {
      setBusy(false);
    }
  }

  const footer = sent ? (
    <View style={styles.actions}>
      <Button label="Send to someone else" variant="ghost" onPress={() => setSent(null)} />
      <Button label="Done" onPress={onClose} />
    </View>
  ) : (
    <View style={styles.actions}>
      <Button label="Gift a boost instead" variant="ghost" onPress={onBoost} disabled={busy} style={styles.left} />
      <Button label={to && amount > 0 ? `Send ${coins(amount)}` : 'Send'} onPress={() => void send()} loading={busy} disabled={busy || !to || amount < 1 || tooMany} />
    </View>
  );

  return (
    <Sheet visible={visible} onClose={() => { if (!busy) onClose(); }} title="Send coins" subtitle={balance === null ? 'To a friend, straight from here.' : `You have ${coins(balance)}.`} footer={footer}>
      {sent ? (
        <Enter kind="pop" style={styles.done}>
          <RewardArt name="coins" size={104} />
          <Text style={styles.doneTitle} accessibilityLiveRegion="polite">{coins(sent.amount)} sent to {sent.name}</Text>
          <Text style={styles.muted}>They are told, and the coins are added when they open the app.</Text>
        </Enter>
      ) : (
        <>
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          {to ? (
            <View style={styles.chosen}>
              <PersonAvatar uid={to.userId} uri={to.avatarUrl} name={personName(to)} size={38} />
              <Text style={styles.chosenName} numberOfLines={1}>{personName(to)}</Text>
              <Button label="Change" size="sm" variant="ghost" onPress={() => { setTo(null); setError(null); }} disabled={busy} />
            </View>
          ) : <FriendPicker single friends={friends} loading={loading} error={friendsError} picked={[]} onPick={(person) => { setTo(person); setError(null); }} />}
          {balance === 0 ? <Text style={styles.muted}>You have no coins yet. Your next new lesson gives you {LESSON_COINS}.</Text> : to ? (
            <Enter style={styles.amount}>
              <Text style={styles.label}>How many?</Text>
              <View style={styles.amounts}>
                {AMOUNTS.map((value) => {
                  const on = amount === value;
                  const off = balance !== null && value > balance;
                  return (
                    <Interactive key={value} onPress={() => { setText(String(value)); setError(null); }} disabled={off} accessibilityRole="radio" accessibilityState={{ checked: on, disabled: off }} accessibilityLabel={coins(value)} style={[styles.quick, on && styles.quickOn, off && styles.quickOff]}>
                      <RewardArt name="coin" size={20} />
                      <Text style={[styles.quickText, on && styles.quickTextOn]}>{value}</Text>
                    </Interactive>
                  );
                })}
                <TextInput value={text} onChangeText={(value) => { setText(value.replace(/[^0-9]/g, '').slice(0, 7)); setError(null); }} onSubmitEditing={() => void send()} placeholder="Other" placeholderTextColor={colors.textTertiary} keyboardType="number-pad" accessibilityLabel="Another amount" style={styles.input} />
              </View>
              {tooMany ? <Text style={styles.error}>You have {coins(balance ?? 0)}.</Text> : null}
            </Enter>
          ) : null}
          {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
        </>
      )}
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 10 },
    left: { marginRight: 'auto' },
    done: { alignItems: 'center', gap: 6, paddingVertical: 10 },
    doneTitle: { ...Type.headline, color: colors.text, textAlign: 'center' },
    notice: { ...Type.caption, color: colors.successText },
    muted: { ...Type.caption, color: colors.textSecondary, textAlign: 'center' },
    chosen: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: Radius.md, borderWidth: 1, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle },
    chosenName: { ...Type.callout, flex: 1, minWidth: 0, color: colors.text, fontWeight: '700' },
    amount: { gap: 8 },
    label: { ...Type.callout, color: colors.text, fontWeight: '700' },
    amounts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    quick: { flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 44, paddingLeft: 9, paddingRight: 14, borderRadius: 22, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface },
    quickOn: { borderColor: colors.accent, backgroundColor: colors.accentSubtle },
    quickOff: { opacity: 0.4 },
    quickText: { ...Type.callout, color: colors.text, fontWeight: '700' },
    quickTextOn: { color: colors.accentText },
    input: { flexGrow: 1, flexBasis: 84, minHeight: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surfaceSunken, color: colors.text, fontSize: 16 },
    error: { ...Type.caption, color: colors.error },
  });
}
