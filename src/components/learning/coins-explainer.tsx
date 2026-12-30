// "What are Apex Coins?" (owner, 2026-12-22: "the use of Apex Coins explained for those who do not
// understand"). A short sheet in plain words: how coins are earned, what they are for, and that
// they are not XP. Opened from Today's quest; the quest card also shows a small tip until the
// learner has opened it once (remembered on the device).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { SHOP_PRICE } from '@/data/coin-shop';
import { BAG_COINS, QUEST_COINS } from '@/data/learning/quest-rules';
import { useThemedStyles } from '@/hooks/use-theme';

const SEEN_KEY = 'grateapex_coins_explained';

/** True once the learner has opened the explanation (null while it is being read). */
export function useCoinsExplained(): { seen: boolean | null; markSeen: () => void } {
  const [seen, setSeen] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(SEEN_KEY)
      .then((value) => live && setSeen(value === '1'))
      .catch(() => live && setSeen(false));
    return () => {
      live = false;
    };
  }, []);
  const markSeen = useCallback(() => {
    setSeen(true);
    void AsyncStorage.setItem(SEEN_KEY, '1').catch(() => undefined);
  }, []);
  return { seen, markSeen };
}

export function CoinsExplainerSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="What are Apex Coins?"
      subtitle="A small reward for showing up. Coins are not XP and never lower your rank."
      footer={<Button label="Got it" onPress={onClose} />}
    >
      <View style={styles.block}>
        <Text style={styles.heading}>How you earn them</Text>
        <Text style={styles.line}>• {QUEST_COINS} coins for every quest you finish in Today&apos;s quest (up to five a day).</Text>
        <Text style={styles.line}>• Your doctor&apos;s bag: {BAG_COINS[3]} more at three quests, and {BAG_COINS[5]} more at all five.</Text>
        <Text style={styles.line}>• 20 coins each for a weekly quest you finish with a friend.</Text>
        <Text style={styles.line}>• 10 coins the first time you finish a lesson.</Text>
        <Text style={styles.line}>• 10 coins for an Apex Challenge, and 5 for finishing a whole topic.</Text>
        <Text style={styles.line}>• Friends can send you coins as a gift.</Text>
      </View>
      <View style={styles.block}>
        <Text style={styles.heading}>What they are for</Text>
        <Text style={styles.line}>• A streak freeze for {SHOP_PRICE.freeze} coins, and one XP boost a week for {SHOP_PRICE.boost}. Tap your coins on Home to buy.</Text>
        <Text style={styles.line}>• Saving a streak: if you miss a day and lose your streak, 100 coins bring it back within 3 days.</Text>
        <Text style={styles.line}>• Saving a friend streak the same way.</Text>
        <Text style={styles.line}>• Giving to a friend: open the coins on your profile and send some to someone who needs them.</Text>
        <Text style={styles.line}>• Playing for a stake in an XP battle: winner takes all, and only if everyone agrees first.</Text>
      </View>
      <View style={styles.block}>
        <Text style={styles.heading}>Coins and XP</Text>
        <Text style={styles.line}>XP is your score. Coins are savings: spending them never takes XP away.</Text>
      </View>
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    block: { gap: 6, marginBottom: 14 },
    heading: { fontSize: 14, fontWeight: '700', color: colors.text },
    line: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
  });
}
