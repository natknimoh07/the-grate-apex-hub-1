// What Apex Coins buy, wherever coins are explained (rules and prices: data/coin-shop.ts). Buying takes
// two taps, the second one naming the price, so no coins go by accident.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { boostArt, RewardArt } from '@/components/reward-art';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { type ThemeColors, Type } from '@/constants/theme';
import { coinsOf } from '@/data/apex-coins';
import { buyBoost, buyFreeze, SHOP_BOOST, SHOP_PRICE, type ShopItem, shopBoostId } from '@/data/coin-shop';
import { hadPowerup, usePowerups } from '@/data/learning/powerups';
import { MAX_FREEZES } from '@/data/learning/streak-rules';
import { useProgress } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

const MINUTES = SHOP_BOOST.seconds / 60;

export function CoinShopRows({ items = ['freeze', 'boost'] }: { items?: readonly ShopItem[] }) {
  const freezes = useProgress().streakFreezes;
  usePowerups(); // this week's boost shows as bought at once
  const [now] = useState(() => Date.now());
  const boughtBoost = hadPowerup('shop', shopBoostId(now));
  return (
    <>
      {items.includes('freeze') ? (
        <ShopRow
          item="freeze"
          title="Streak freeze"
          text={freezes >= MAX_FREEZES ? `You hold ${MAX_FREEZES}, the most you can.` : 'Saves your streak if you miss a day.'}
          sold={freezes >= MAX_FREEZES ? 'Full' : null}
          done="Added. It works by itself if you miss a day."
        />
      ) : null}
      {items.includes('boost') ? (
        <ShopRow
          item="boost"
          title={`×${SHOP_BOOST.multiplier} XP for ${MINUTES} minutes`}
          text={boughtBoost ? 'Bought. The next one is on sale from Monday.' : 'One a week, so leagues stay fair.'}
          sold={boughtBoost ? 'Bought' : null}
          done="It waits until you use it, in any lesson or quiz."
        />
      ) : null}
    </>
  );
}

function ShopRow({ item, title, text, sold, done }: { item: ShopItem; title: string; text: string; sold: string | null; done: string }) {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const [step, setStep] = useState<'idle' | 'sure' | 'busy'>('idle');
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const price = SHOP_PRICE[item];
  const short = user ? price - coinsOf(user.profile) : price;

  async function press() {
    if (step === 'busy') return;
    if (step === 'idle') { setNote(null); setStep('sure'); return; }
    setStep('busy');
    try {
      await (item === 'freeze' ? buyFreeze() : buyBoost());
      setNote({ ok: true, text: done });
    } catch (error) {
      setNote({ ok: false, text: friendlyError(error, 'Could not buy this. No coins were taken.') });
    } finally {
      setStep('idle');
    }
  }

  return (
    <View style={styles.row}>
      <RewardArt name={item === 'freeze' ? 'freeze' : boostArt(SHOP_BOOST.multiplier)} size={46} />
      <View style={styles.words}>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.text, note && !note.ok && styles.error]} accessibilityLiveRegion="polite">
          {note?.text ?? (!sold && short > 0 ? `${text} You need ${short} more ${short === 1 ? 'coin' : 'coins'}.` : text)}
        </Text>
      </View>
      {sold ? <Text style={styles.sold}>{sold}</Text> : (
        <Button
          size="sm"
          variant={step === 'idle' ? 'secondary' : 'gold'}
          label={step === 'idle' ? `${price} coins` : `Pay ${price}?`}
          onPress={() => void press()}
          loading={step === 'busy'}
          disabled={short > 0}
          accessibilityLabel={step === 'idle' ? `Buy ${title} for ${price} Apex Coins` : `Pay ${price} Apex Coins for ${title}`}
        />
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
    words: { flex: 1, minWidth: 0 },
    title: { ...Type.callout, color: colors.text, fontWeight: '700' },
    text: { ...Type.callout, color: colors.textSecondary },
    error: { color: colors.error },
    sold: { ...Type.callout, color: colors.textSecondary, fontWeight: '700' },
  });
}
