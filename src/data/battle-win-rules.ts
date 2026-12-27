// What a won battle's picture and message say. Pure: tests/battle-prominent.test.mjs.
import type { ShareCard } from '@/data/share-card-rules';
import { BATTLE_RULES } from '@/data/battle-race-rules';

type Side = { mine: boolean; score: number; people: { uid: string; name: string | null }[] };
export type WinCard = { headline: string; sides: { names: string[]; score: string }[]; uids: string[]; course: string; brag: string | null; dare: string };
export const WIN_DARE = 'Think you can beat me?';
const at = (name: string | null) => (name ? `@${name}` : 'a rival');

/** Winners first. `ended`: the longest run of wins this battle ended (0: none). */
export function winCard(battle: { sides: readonly Side[]; course: string; count: number; ended: number }): WinCard {
  const sides = [...battle.sides].sort((a, b) => Number(b.mine) - Number(a.mine));
  return {
    headline: sides[0].people.length > 1 ? 'WE WON' : 'I WON',
    sides: sides.map((side) => ({ names: side.people.map((person) => at(person.name)), score: String(side.score) })),
    uids: sides.flatMap((side) => side.people.map((person) => person.uid)),
    course: `${battle.course} · ${battle.count} questions`,
    brag: battle.ended >= BATTLE_RULES.flameFrom ? `Ended a run of ${battle.ended} wins 🔥` : null,
    dare: WIN_DARE,
  };
}

/** The words that go with the picture. */
export function winMessage(card: WinCard) {
  const [mine, ...others] = card.sides;
  const who = others.map((side) => side.names.join(' and ')).join(' and ');
  const score = others.length === 1 ? `${mine.score} to ${others[0].score}` : `with ${mine.score} XP`;
  return `${mine.names.length > 1 ? 'We' : 'I'} beat ${who} ${score} in an XP battle on ${card.course.split(' · ')[0]}! ⚔️${card.brag ? ` ${card.brag}` : ''} ${card.dare}`;
}

export function winShare(card: WinCard, url: string): ShareCard {
  const text = winMessage(card);
  return { kicker: 'XP BATTLE', title: text, lines: [], cta: card.dare, url, message: `${text}\n${url}` };
}
