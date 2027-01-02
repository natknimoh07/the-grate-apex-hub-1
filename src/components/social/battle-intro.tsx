import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Rule } from '@/components/learning/apex-arena';
import { CORNERS, Fighter, panel } from '@/components/social/battle-arena-parts';
import { ArenaText, BattlePicture, BattleStage } from '@/components/social/battle-stage';
import { Button } from '@/components/ui/button';

// The intro of an earlier battle (each played in your own time): two learners face each other,
// the rules, then "Start the battle" (3 · 2 · 1 follows on the battle screen).
export function BattleIntro({ course, topics, me, opponent, questions, seconds, winXp, onStart }: {
  course: string;
  topics?: readonly string[];
  me: { uid: string; name: string };
  opponent: { uid: string; name: string };
  questions: number;
  seconds: number;
  winXp: number;
  onStart: () => void;
}) {
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/social'));
  return (
    <BattleStage onBack={leave} footer={<Button label="Start the battle" variant="apex" size="lg" fullWidth trailing="⚔" onPress={onStart} />}>
      <ArenaText size={30}>{course.toUpperCase()}</ArenaText>
      <View style={styles.versus}>
        <Fighter uid={me.uid} name={me.name} label="You" corner={CORNERS[0]} enter="from-left" />
        <BattlePicture name="vs" width={116} height={130} style={styles.vs} />
        <Fighter uid={opponent.uid} name={opponent.name} label={`@${opponent.name}`} corner={CORNERS[1]} enter="from-right" />
      </View>
      <View style={styles.rules}>
        <Rule text={`${questions} questions, the same for both of you`} />
        {topics?.length ? <Rule text={`Topics: ${topics.join(', ')}`} /> : null}
        <Rule text={`${seconds} seconds per question. Time out and it counts as missed`} />
        <Rule text={`The winner earns ${winXp} XP; nothing is taken from the other player`} />
        <Rule text="A tie on score goes to the faster player" />
      </View>
    </BattleStage>
  );
}

const styles = StyleSheet.create({
  versus: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' },
  vs: { marginHorizontal: -14, marginTop: -8 },
  rules: { ...panel, gap: 10 },
});
