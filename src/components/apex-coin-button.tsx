import { type Href, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CoinShopRows } from '@/components/coin-shop-rows';
import { RewardArt, type RewardArtName } from '@/components/reward-art';
import { SendCoinsSheet } from '@/components/send-coins-sheet';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { coinsOf, LESSON_COINS } from '@/data/apex-coins';
import { BAG_COINS, QUEST_COINS } from '@/data/learning/quest-rules';
import { RESTORE_COST, RESTORE_DAYS } from '@/data/learning/streak-rules';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

const USES: { art: RewardArtName; title: string; text: string; href: string }[] = [
  { art: 'revive', title: 'Bring back a lost streak', text: `${RESTORE_COST} coins, within ${RESTORE_DAYS} days of losing it.`, href: '/progress' },
  { art: 'coins', title: 'Play for a stake in a battle', text: 'Winner takes all, only if everyone agrees.', href: '/social?battle=new' },
];
const EARN: [string, number][] = [
  ['A lesson, the first time you finish it', LESSON_COINS],
  ['An Apex Challenge', 10],
  ['Each of today’s quests', QUEST_COINS],
  ['Your doctor’s bag, at three quests', BAG_COINS[3]],
  ['Your doctor’s bag, at all five', BAG_COINS[5]],
  ['A weekly quest with a friend', 20],
  ['A finished topic', 5],
];

/** A compact GA coin in the Home toolbar, opening balance and earning details. */
export function ApexCoinButton() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { user } = useAuth();
  const [visible, setVisible] = useState(false);
  const [sending, setSending] = useState(false);
  // The account is watched live (hooks/use-auth), so the balance is always current and
  // costs no reads. Until the account has been read, the copy kept on this device is shown
  // (it used to show "—" until then).
  const known = user?.profileLoaded || user?.profile?.coins !== undefined || user?.profile?.apexCoins !== undefined;
  const balance = known && user ? coinsOf(user.profile) : null;

  const open = (href: string) => { setVisible(false); router.push(href as Href); };

  if (!user) return null;
  return (
    <>
      <Interactive onPress={() => setVisible(true)} accessibilityLabel={`Apex Coins${balance !== null ? `: ${balance.toLocaleString()}` : ''}`} accessibilityHint="Shows your coin balance and how to earn coins" style={styles.button}>
        <RewardArt name="coin" size={28} />
        {/* The balance beside the coin, so it is seen without opening anything. */}
        {balance !== null ? <Text style={styles.count} numberOfLines={1}>{balance.toLocaleString()}</Text> : null}
      </Interactive>
      <Sheet visible={visible} onClose={() => setVisible(false)} title="Apex Coins" subtitle="Earned by studying. They are not XP." footer={null}>
        <View style={styles.content}>
          <View style={styles.balancePanel}>
            <RewardArt name="coins" size={104} />
            <Text style={styles.balance}>{balance === null ? 'Loading…' : balance.toLocaleString()}</Text>
            <Text style={styles.balanceLabel}>{balance === 1 ? 'Apex Coin' : 'Apex Coins'}</Text>
            <Button label="Send coins to a friend" variant="gold" onPress={() => { setVisible(false); setSending(true); }} style={styles.send} />
          </View>
          <Text style={styles.heading}>Buy with coins</Text>
          <CoinShopRows />
          <Text style={styles.heading}>What else they do</Text>
          {USES.map((use) => (
            <Interactive key={use.title} onPress={() => open(use.href)} accessibilityLabel={`${use.title}. ${use.text}`} style={styles.use}>
              <RewardArt name={use.art} size={46} />
              <View style={styles.useWords}>
                <Text style={styles.useTitle}>{use.title}</Text>
                <Text style={styles.rewardText}>{use.text}</Text>
              </View>
              <Icon name="chevronRight" size={18} color={colors.textTertiary} />
            </Interactive>
          ))}
          <Text style={styles.heading}>How to earn them</Text>
          {/* The amounts paid in data/apex-coins.ts. */}
          {EARN.map(([label, amount]) => (
            <View key={label} style={styles.rewardRow}>
              <Text style={[styles.rewardText, styles.useWords]}>{label}</Text>
              <Text style={styles.rewardAmount}>+{amount}</Text>
            </View>
          ))}
        </View>
      </Sheet>
      <SendCoinsSheet visible={sending} onClose={() => setSending(false)} />
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // A small gold pill, so the balance reads as a button and not as part of the page.
    button: { height: 40, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingLeft: 5, paddingRight: 12, backgroundColor: colors.accentSubtle, borderWidth: 1, borderColor: colors.accent },
    count: { fontSize: 14.5, fontWeight: '800', color: colors.accentText, maxWidth: 80, fontVariant: ['tabular-nums'] },
    content: { gap: 10 },
    balancePanel: { alignItems: 'center', justifyContent: 'center', gap: 2, paddingVertical: 14, borderRadius: 16, backgroundColor: colors.accentSubtle },
    balanceLabel: { ...Type.callout, color: colors.accentText, fontWeight: '700' },
    balance: { ...Type.display, color: colors.text, fontSize: 32 },
    send: { marginTop: 10 },
    heading: { ...Type.callout, color: colors.text, fontWeight: '800', marginTop: 6 },
    rewardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.hairline },
    rewardText: { ...Type.callout, color: colors.textSecondary },
    rewardAmount: { ...Type.callout, color: colors.accentText, fontWeight: '900' },
    use: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
    useWords: { flex: 1, minWidth: 0 },
    useTitle: { ...Type.callout, color: colors.text, fontWeight: '700' },
  });
}
