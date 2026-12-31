import { useEffect, useState } from 'react';
import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { Text } from '@/components/ui/text';

import { RewardArt } from '@/components/reward-art';
import { SendCoinsSheet } from '@/components/send-coins-sheet';
import { Interactive } from '@/components/ui/interactive';
import { Type, type ThemeColors } from '@/constants/theme';
import { claimIncomingCoins, coinsOf } from '@/data/apex-coins';
import { useAuth } from '@/hooks/use-auth';
import { useThemedStyles } from '@/hooks/use-theme';

export function ApexCoinWalletCard({
  style,
  valueStyle,
  labelStyle,
}: {
  style?: StyleProp<ViewStyle>;
  valueStyle?: StyleProp<TextStyle>;
  labelStyle?: StyleProp<TextStyle>;
}) {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  // Live from the account (hooks/use-auth): no reads, and a gift or reward shows at once.
  const balance = user?.profileLoaded ? coinsOf(user.profile) : null;
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Gifts waiting for this learner are collected when the card opens (and app-wide
  // by CoinGiftSync); the balance then updates by itself.
  const uid = user?.uid ?? null;
  useEffect(() => {
    if (!uid) return;
    let live = true;
    void claimIncomingCoins().then((received) => {
      if (live && received > 0) setMessage(`You received ${received.toLocaleString()} Apex Coins from friends.`);
    });
    return () => { live = false; };
  }, [uid]);

  if (!user) return null;
  return (
    <>
      <Interactive
        onPress={() => setOpen(true)}
        accessibilityLabel={`Apex Coins: ${balance === null ? 'balance loading' : balance.toLocaleString()}`}
        accessibilityHint="Send coins to a friend"
        style={style}
      >
        <RewardArt name="coin" size={26} />
        <Text style={[styles.balance, valueStyle]}>{balance === null ? '—' : balance.toLocaleString()}</Text>
        <Text style={[styles.label, labelStyle]}>Apex Coins</Text>
      </Interactive>
      <SendCoinsSheet visible={open} onClose={() => setOpen(false)} notice={message} />
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    label: { color: colors.textSecondary },
    balance: { ...Type.numeral, fontSize: 22, color: colors.text, marginTop: 4 },
  });
}
