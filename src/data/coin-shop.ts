// What Apex Coins buy (owner, 2026-12-30): a streak freeze for 50, and one XP boost a week so leagues
// stay fair. The coins live on the account in the main project, so the payment is the same step as
// reviving a streak (spendApexCoins: one balance change and one log entry, already allowed by the
// published rules). If the purchase can't be handed over, the coins are given back.
import { refundApexCoins, spendApexCoins } from '@/data/apex-coins';
import { grantPowerup } from '@/data/learning/powerups';
import { MAX_FREEZES, weekKeyOf } from '@/data/learning/streak-rules';
import { addFreeze, streakProtection } from '@/data/progress';

export type ShopItem = 'freeze' | 'boost';
export const SHOP_PRICE: Record<ShopItem, number> = { freeze: 50, boost: 75 };
/** The boost for sale: twice the XP for a quarter of an hour. It waits until the learner starts it. */
export const SHOP_BOOST = { multiplier: 2, seconds: 15 * 60 } as const;
/** This week's boost, named after its Monday: bought once, on whichever device. */
export const shopBoostId = (now: number) => weekKeyOf(now);
export const BOOST_BOUGHT = 'You already bought this week’s boost. The next one can be bought from Monday.';

export async function buyFreeze(): Promise<void> {
  if (streakProtection().freezes >= MAX_FREEZES) throw new Error(`You already have ${MAX_FREEZES} freezes, the most you can hold.`);
  const payment = await spendApexCoins(SHOP_PRICE.freeze);
  try {
    await addFreeze();
  } catch (error) {
    await refundApexCoins(payment, SHOP_PRICE.freeze);
    throw error;
  }
}

export async function buyBoost(now = Date.now()): Promise<void> {
  const week = shopBoostId(now);
  const payment = await spendApexCoins(SHOP_PRICE.boost, { ref: `boost-${week}`, already: BOOST_BOUGHT });
  if (await grantPowerup('shop', week, SHOP_BOOST.multiplier, SHOP_BOOST.seconds)) return;
  await refundApexCoins(payment, SHOP_PRICE.boost);
  throw new Error(BOOST_BOUGHT);
}
