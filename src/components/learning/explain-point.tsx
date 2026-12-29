import { createContext, useContext } from 'react';
import { StyleSheet, View } from 'react-native';

import { type AiLesson, AiQuestionButton } from '@/components/learning/ai-study';
import { explainPointQuestion, plainPoint } from '@/data/explain-point';

/** The lesson Ask AI answers from. Without one (nothing provided), no button shows. */
export const PointAiContext = createContext<AiLesson | null>(null);

/** "Explain it simply" under one "Asked in past papers" statement. */
export function ExplainPoint({ point }: { point: string }) {
  const lesson = useContext(PointAiContext);
  if (!lesson) return null;
  const words = plainPoint(point);
  return (
    <View style={styles.row}>
      <AiQuestionButton
        lesson={lesson}
        focus={words.length > 70 ? `${words.slice(0, 67)}…` : words}
        question={explainPointQuestion(point)}
        label="Explain it simply"
        title="Explain it simply"
        hint="Ask AI explains this past-paper point from the basics, using this lesson"
      />
    </View>
  );
}

const styles = StyleSheet.create({ row: { alignItems: 'flex-start', marginBottom: 4 } });
