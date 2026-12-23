import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { SimulationStepView } from '@/components/learning/simulations/simulation-step';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Screen } from '@/components/ui/screen';
import { ErrorScreen } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { recordAnswer } from '@/data/learning/actions';
import { useProgress } from '@/data/progress';
import { lessonSimulation } from '@/data/simulation-library';
import { useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/simulation?lesson=<lesson id> — one lesson's simulation on its own
// page, opened from Physiology → Simulations. Progress is kept. Once the lesson is
// completed, first answers to the predictions also count for Review, as they do inside
// the lesson; before that they are practice (an answer would mark the lesson as studied).
export default function SimulationScreen() {
  const styles = useThemedStyles(createStyles);
  const params = useLocalSearchParams<{ lesson?: string | string[] }>();
  const lessonId = param(params.lesson);
  const found = lessonSimulation(lessonId);
  const progress = useProgress();
  const [sessionId] = useState(() => `simulation:${lessonId}:${Date.now()}`);

  if (!found) {
    return <ErrorScreen title="Simulation not found" message="Open a simulation from Physiology → Simulations." primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  }
  const { topic, lesson, step } = found;
  const lessonDone = progress.completedLessons.includes(lesson.id);

  return (
    <Screen width="content">
      <BackLink fallback={routes.subject(topic.subject)} />
      <Card style={styles.header}>
        <View style={styles.pills}>
          <Pill label={topic.title} tone="primary" />
        </View>
        <Text style={styles.title} accessibilityRole="header">
          {step.title}
        </Text>
        <Text style={styles.body}>
          {lessonDone
            ? `From the lesson “${lesson.title}”, which you have completed. What you miss here comes back in Review.`
            : `Read the lesson “${lesson.title}” first: the simulation makes sense once you know the words, and your predictions then count for Review. You can still try it here as practice.`}
        </Text>
        <View style={styles.actions}>
          <Button label={lessonDone ? 'Open the lesson' : 'Read the lesson first'} size="sm" variant={lessonDone ? 'secondary' : 'primary'} onPress={() => router.push(routes.lesson(lesson.id))} />
        </View>
      </Card>
      <SimulationStepView
        key={lesson.id}
        step={step}
        lessonId={lesson.id}
        shuffleSeed={`library:${lesson.id}`}
        onPredict={async (question, answer) => {
          if (lessonDone) await recordAnswer(question, answer, 'interactive', sessionId);
        }}
        onPredictionsDone={() => undefined}
      />
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    header: { gap: 8, marginBottom: 12 },
    pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    title: { ...Type.title2, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    actions: { flexDirection: 'row', gap: 8, marginTop: 4 },
  });
}
