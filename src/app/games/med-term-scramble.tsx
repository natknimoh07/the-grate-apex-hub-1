import { GamePlayer } from '@/components/explore/game-player';
import { OLD_MED_TERM_SCRAMBLE } from '@/data/games';

// Plays the first Med Term Scramble (public/game-builds/med-term-scramble/); the page itself is GamePlayer.
export default function MedTermScrambleScreen() {
  return <GamePlayer game={OLD_MED_TERM_SCRAMBLE} />;
}
