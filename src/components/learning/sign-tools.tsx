import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SignPractice } from '@/components/learning/sign-practice';
import { SignGallery, SignQuiz } from '@/components/learning/sign-quiz';
import { Button } from '@/components/ui/button';
import type { SignLesson } from '@/data/sign-language';
import { lessonSheet, spellingSheet } from '@/data/sign-practice';
import { exerciseQuestions, factCount, factQuestions, pictureQuestions, sentenceCount, sentenceQuestions, signRows } from '@/data/sign-questions';

export type Tool = { id: string; label: string; open: (close: () => void) => ReactNode };

/** The ways to practise, as buttons; the one that is open takes their place. */
export function Tools({ tools }: { tools: readonly Tool[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = tools.find((tool) => tool.id === openId);
  if (open) return <>{open.open(() => setOpenId(null))}</>;
  return (
    <View style={styles.actions}>
      {tools.map((tool, index) => <Button key={tool.id} label={tool.label} size="sm" variant={index ? 'secondary' : 'primary'} onPress={() => setOpenId(tool.id)} />)}
    </View>
  );
}

/** What a lesson can be practised with: only what the course book and the video give for it. */
export function lessonTools(lesson: SignLesson): Tool[] {
  const { id } = lesson;
  const pictures = signRows(id).length;
  const exercise = exerciseQuestions(id).length;
  const sheet = lessonSheet(lesson);
  const spelling = spellingSheet(lesson);
  const tools: (Tool | false | null)[] = [
    exercise > 0 && { id: 'exercise', label: `Answer the ${exercise} questions`, open: (close) => <SignQuiz make={() => exerciseQuestions(id)} onClose={close} /> },
    pictures > 0 && { id: 'pictures', label: `What is being signed? · ${pictures} pictures`, open: (close) => <SignQuiz make={() => pictureQuestions(id)} onClose={close} /> },
    pictures > 0 && { id: 'look', label: 'Look at the signs', open: (close) => <SignGallery lessonId={id} onClose={close} /> },
    sentenceCount(id) > 0 && { id: 'sentences', label: `Read ${sentenceCount(id)} signed sentences`, open: (close) => <SignQuiz make={() => sentenceQuestions(id)} onClose={close} /> },
    factCount(id) > 0 && { id: 'facts', label: factCount(id) === 1 ? 'One quick question' : `${factCount(id)} quick questions`, open: (close) => <SignQuiz make={() => factQuestions(id)} onClose={close} /> },
    sheet && { id: 'sheet', label: `Practice sheet · ${sheet.items.length} signs`, open: (close) => <SignPractice sheet={sheet} onClose={close} /> },
    spelling && { id: 'spelling', label: `Finger-spell ${spelling.items.length} words`, open: (close) => <SignPractice sheet={spelling} onClose={close} /> },
  ];
  return tools.filter((tool): tool is Tool => Boolean(tool));
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
});
