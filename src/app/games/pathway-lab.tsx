import { GamePlayer } from '@/components/explore/game-player';
import { OLD_PATHWAY_LAB } from '@/data/games';

// Plays the first Pathway Lab (public/game-builds/pathway-lab/); the page itself is GamePlayer.
export default function PathwayLabScreen() {
  return <GamePlayer game={OLD_PATHWAY_LAB} />;
}
