import { BackLink } from '@/components/learning/nav-bits';

import { VoiceTutorPanel } from '@/components/learning/voice-tutor';
import { PageHeader, Screen } from '@/components/ui/screen';

// /learn/tutor: general voice help. For a lesson, open the lesson and choose "AI tutor".
export default function TutorScreen() {
  return (
    <Screen width="content">
      <BackLink fallback={'/learn' as never} />
      <PageHeader eyebrow="Learn together" title="AI voice tutor" subtitle="Talk through a topic, practise recall and ask follow-up questions out loud." />
      <VoiceTutorPanel />
    </Screen>
  );
}
