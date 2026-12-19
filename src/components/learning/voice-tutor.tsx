import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { SectionHeader } from '@/components/ui/screen';
import { Type, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { newAiChatId } from '@/data/ai-chat-history';
import { saveTutorChat } from '@/data/tutor-chats';
import type { AiLesson } from '@/components/learning/ai-study';
import { askStudyChat } from '@/lib/ai-chat-api';
import { askLessonTutor, type ChatTurn } from '@/lib/ai-study-api';
import { friendlyError } from '@/lib/errors';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { heardSomething, rankVoices, speechChunks } from '@/lib/voice-speech';

// The voice tutor (owner, 2026-12-19: "add an ai voice tutor"; "click a lesson and … there
// should also be ai tutor"). It costs nothing to run: the browser listens (SpeechRecognition),
// Apex answers through the same free AI chain as Apex AI, and the browser reads the answer
// aloud (speechSynthesis). Web only; Chrome, Edge and Safari.
//  - On a lesson (`lesson` given): `/api/ai` mode `tutor` teaches that lesson's own text in
//    order, one idea then one question, and a call is saved with the lesson.
//  - On its own page (no `lesson`): general help through `/api/chat` with `voice: true`.

type TranscriptLine = { id: string; speaker: 'You' | 'GrAte Apex Hub'; text: string };
type Phase = 'idle' | 'listening' | 'thinking' | 'speaking';

// The browser's speech recognition is not in TypeScript's DOM types.
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
};

const GREETING = 'Hi, I am Apex, your voice tutor. What would you like to study today?';
const lessonGreeting = (title: string) => `Let's go through ${title}. I will explain one idea at a time, then ask you a question. Say next to move on, or ask me anything.`;
const BEGIN = 'Please begin the lesson with the first idea.';
const PHASE_TEXT: Record<Phase, string> = {
  idle: 'Ready when you are',
  listening: 'Listening… speak naturally',
  thinking: 'Thinking…',
  speaking: 'Speaking…',
};

function recognitionClass(): (new () => Recognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const VOICE_KEY = 'grateapex_tutor_voice';
const RATE_KEY = 'grateapex_tutor_rate';
type Speed = 'slow' | 'normal' | 'fast';
const SPEED_RATE: Record<Speed, number> = { slow: 0.9, normal: 1, fast: 1.15 };

function saved(key: string): string {
  try { return window.localStorage.getItem(key) ?? ''; } catch { return ''; }
}
function save(key: string, value: string) {
  try { window.localStorage.setItem(key, value); } catch { /* storage refused: the choice lasts for this visit */ }
}

/** The learner's chosen voice, else the best sounding English one the browser has. */
function pickVoice(): SpeechSynthesisVoice | null {
  const ranked = rankVoices(window.speechSynthesis.getVoices());
  const chosen = saved(VOICE_KEY);
  return ranked.find((v) => v.name === chosen) ?? ranked[0] ?? null;
}

function niceName(name: string): string {
  return name.replace(/^Microsoft\s+/i, '').replace(/\s+Online\s*\(Natural\)/i, '').replace(/\s*-\s*English.*$/i, '').replace(/^Google\s+/i, 'Google ');
}

export function VoiceTutorPanel({ lesson }: { lesson?: AiLesson }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [phase, setPhase] = useState<Phase>('idle');
  const [heard, setHeard] = useState('');
  const [lines, setLines] = useState<TranscriptLine[]>([]);
  const [error, setError] = useState('');
  const [speed, setSpeed] = useState<Speed>(() => ((saved(RATE_KEY) as Speed) in SPEED_RATE ? (saved(RATE_KEY) as Speed) : 'normal'));
  const [voiceNames, setVoiceNames] = useState<string[]>([]);
  const [voiceName, setVoiceName] = useState(() => saved(VOICE_KEY));
  const activeRef = useRef(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const historyRef = useRef<ChatTurn[]>([]);
  // `listen` and `answer` call each other, so `listen` reaches the latest `answer` through this.
  const answerRef = useRef<(said: string) => void>(() => {});
  const listenRef = useRef<() => void>(() => {});
  const lineCounter = useRef(0);
  // The whole call's transcript (the screen shows the last 20 lines), saved to the
  // learner's AI chats when the call ends (Apex AI → Recent AI chats).
  const callLines = useRef<TranscriptLine[]>([]);
  const callStarted = useRef<string | null>(null);
  const [savedNote, setSavedNote] = useState('');
  const busy = phase !== 'idle';

  const addTranscript = useCallback((speaker: TranscriptLine['speaker'], text: string) => {
    if (!text.trim()) return;
    lineCounter.current += 1;
    const id = `${Date.now()}-${lineCounter.current}`;
    callLines.current.push({ id, speaker, text: text.trim() });
    setLines((current) => [...current.slice(-19), { id, speaker, text: text.trim() }]);
  }, []);

  /** Saves the finished call's transcript once (nothing is saved for a call with no words). */
  const saveCall = useCallback(() => {
    const spoken = callLines.current;
    const started = callStarted.current;
    callLines.current = [];
    callStarted.current = null;
    if (!spoken.length || !started) return Promise.resolve(false);
    const turns: ChatTurn[] = spoken.map((line) => ({ role: line.speaker === 'You' ? 'user' : 'model', text: line.text }));
    return saveTutorChat({ id: newAiChatId('voice'), createdAt: started, turns, context: lesson ? { kind: 'voice', lessonId: lesson.id, lessonTitle: lesson.title } : { kind: 'voice' } }).then(() => true, () => false);
  }, [lesson]);

  const stopAudio = useCallback(() => {
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition) {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try { recognition.abort(); } catch { /* already stopped */ }
    }
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
  }, []);

  const endSession = useCallback(() => {
    activeRef.current = false;
    stopAudio();
    setHeard('');
    setPhase('idle');
    void saveCall().then((ok) => setSavedNote(ok ? 'This call’s notes were saved to your AI chats (Learn → Apex AI → Recent AI chats).' : ''));
  }, [saveCall, stopAudio]);

  useEffect(() => () => {
    activeRef.current = false;
    stopAudio();
    void saveCall(); // leaving the page mid-call still keeps its notes
  }, [saveCall, stopAudio]);

  /** Reads a reply aloud, a piece at a time, then listens again. */
  const speak = useCallback((reply: string, then: () => void) => {
    const chunks = speechChunks(reply);
    if (!chunks.length) { then(); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    setPhase('speaking');
    const voice = pickVoice();
    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = 'en-GB';
      utterance.rate = SPEED_RATE[(saved(RATE_KEY) as Speed) in SPEED_RATE ? (saved(RATE_KEY) as Speed) : 'normal'];
      if (index === chunks.length - 1) {
        utterance.onend = () => { if (activeRef.current) then(); };
        utterance.onerror = () => { if (activeRef.current) then(); };
      }
      synth.speak(utterance);
    });
  }, []);

  const listen = useCallback(() => {
    const Recognizer = recognitionClass();
    if (!Recognizer || !activeRef.current) return;
    const recognition = new Recognizer();
    recognitionRef.current = recognition;
    recognition.lang = 'en-GB';
    recognition.continuous = false;
    recognition.interimResults = true;
    let finalText = '';
    let gotFinal = false;
    setHeard('');
    setPhase('listening');
    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const piece = result[0]?.transcript ?? '';
        if (result.isFinal) { finalText += piece; gotFinal = true; } else interim += piece;
      }
      setHeard((finalText + interim).trim());
    };
    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('Microphone access is blocked. Allow the microphone for this site in your browser settings, then start again.');
        endSession();
      } else if (event.error === 'audio-capture') {
        setError('No microphone was found. Plug one in or check your device settings, then start again.');
        endSession();
      } else if (event.error === 'network') {
        setError('Your browser could not reach its speech service. Check your connection and try again.');
        endSession();
      }
      // 'no-speech' and 'aborted' are normal: onend listens again.
    };
    recognition.onend = () => {
      if (recognitionRef.current !== recognition || !activeRef.current) return;
      recognitionRef.current = null;
      const said = finalText.trim();
      if (gotFinal && heardSomething(said)) answerRef.current(said);
      else window.setTimeout(() => { if (activeRef.current) listenRef.current(); }, 250);
    };
    try { recognition.start(); } catch { window.setTimeout(() => { if (activeRef.current) listenRef.current(); }, 400); }
  }, [endSession]);

  async function answer(said: string, hidden = false) {
    if (!hidden) addTranscript('You', said);
    setHeard('');
    setPhase('thinking');
    setError('');
    let reply = '';
    try {
      reply = lesson ? await askLessonTutor(lesson, said, historyRef.current) : await askStudyChat(said, historyRef.current, { voice: true });
    } catch (caught) {
      if (!activeRef.current) return;
      setError(friendlyError(caught, 'The tutor could not answer. Please try again.'));
      listen();
      return;
    }
    if (!activeRef.current) return;
    historyRef.current = [...historyRef.current, { role: 'user' as const, text: said }, { role: 'model' as const, text: reply }].slice(-20);
    addTranscript('GrAte Apex Hub', reply);
    speak(reply, listen);
  }

  useEffect(() => {
    answerRef.current = (said: string) => { void answer(said); };
    listenRef.current = listen;
  });

  function startSession() {
    if (Platform.OS !== 'web' || typeof window === 'undefined') {
      setError('Voice tutor works in the web app for now. Open the app in your phone or computer browser.');
      return;
    }
    if (!recognitionClass() || !window.speechSynthesis) {
      setError('This browser cannot listen or speak. Try the current version of Chrome, Edge or Safari.');
      return;
    }
    setError('');
    setSavedNote('');
    setLines([]);
    callLines.current = [];
    historyRef.current = [];
    callStarted.current = new Date().toISOString();
    activeRef.current = true;
    const greeting = lesson ? lessonGreeting(lesson.title) : GREETING;
    addTranscript('GrAte Apex Hub', greeting);
    // Spoken straight from the tap so phones allow the sound. On a lesson the tutor then
    // starts teaching by itself; otherwise it waits for the learner to speak.
    speak(greeting, lesson ? () => { void answer(BEGIN, true); } : listen);
  }

  /** Cuts the tutor off mid-sentence and listens. */
  function interrupt() {
    window.speechSynthesis.cancel();
    if (activeRef.current) listen();
  }

  // Browsers load their voice list a moment after the page opens.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.speechSynthesis) return;
    const load = () => setVoiceNames(rankVoices(window.speechSynthesis.getVoices()).slice(0, 4).map((v) => v.name));
    load();
    window.speechSynthesis.addEventListener?.('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', load);
  }, []);

  const chooseVoice = (name: string) => {
    save(VOICE_KEY, name);
    setVoiceName(name);
    const synth = window.speechSynthesis;
    synth.cancel();
    const hello = new SpeechSynthesisUtterance('Hi, I am Apex. This is how I sound.');
    const voice = rankVoices(synth.getVoices()).find((v) => v.name === name);
    if (voice) { hello.voice = voice; hello.lang = voice.lang; }
    hello.rate = SPEED_RATE[speed];
    synth.speak(hello);
  };

  return (
    <View>
      <Card style={styles.hero} tone="primary">
        <View style={styles.heroIcon}><Icon name="sparkle" size={27} color={colors.primaryText} /></View>
        <View style={styles.heroCopy}>
          <Text style={styles.heroTitle}>A calm voice for your next study session</Text>
          <Text style={styles.body}>{lesson ? `Apex teaches “${lesson.title}” out loud from this lesson’s own text, one idea at a time, and asks you a question after each. Say “next” to move on, or ask anything.` : 'Apex explains general biomedical topics in plain words and quizzes you out loud. Open a lesson and choose AI tutor to be taught from your own lecture notes.'}</Text>
        </View>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, busy && styles.statusDotLive]} />
          <Text style={styles.statusText}>{PHASE_TEXT[phase]}</Text>
        </View>
        {heard && phase === 'listening' ? <Text style={styles.body}>“{heard}”</Text> : null}
        <View style={styles.controls}>
          {!busy ? (
            <Button
              label="Start voice session"
              icon={<Icon name="sparkle" size={17} color={colors.onPrimary} />}
              onPress={startSession}
              accessibilityHint="Asks for microphone access and starts a spoken study session with the AI tutor."
            />
          ) : (
            <>
              {phase === 'speaking' ? <Button label="Skip and answer" onPress={interrupt} /> : null}
              <Button label="End session" variant="secondary" onPress={endSession} />
            </>
          )}
        </View>
        {Platform.OS === 'web' && voiceNames.length > 1 ? (
          <View style={styles.voiceBox}>
            <Text style={styles.statusText}>Voice (tap to hear it)</Text>
            <View style={styles.controls}>
              {voiceNames.map((name) => (
                <Button key={name} label={niceName(name)} variant={(voiceName || voiceNames[0]) === name ? 'primary' : 'secondary'} onPress={() => chooseVoice(name)} />
              ))}
            </View>
          </View>
        ) : null}
        {Platform.OS === 'web' ? (
          <SegmentedControl
            label="Speaking speed"
            value={speed}
            onChange={(next: Speed) => { setSpeed(next); save(RATE_KEY, next); }}
            options={[{ value: 'slow', label: 'Slower' }, { value: 'normal', label: 'Normal' }, { value: 'fast', label: 'Faster' }]}
          />
        ) : null}
        {error ? <Text style={styles.errorText} accessibilityRole="alert">{error}</Text> : null}
        {Platform.OS !== 'web' ? <Text style={styles.note}>The voice tutor runs in the web app. Open it in your phone’s browser to talk to Apex.</Text> : null}
      </Card>

      <SectionHeader title="Conversation notes" subtitle="What you and Apex say appears here. When the call ends it is saved to your AI chats, where only you can see it." style={styles.section} />
      {savedNote ? <Text style={styles.note}>{savedNote}</Text> : null}
      {lines.length ? (
        <View style={styles.transcriptList}>
          {lines.map((line) => (
            <Card key={line.id} style={styles.transcriptLine} tone={line.speaker === 'You' ? 'surface' : 'insight'}>
              <Text style={styles.speaker}>{line.speaker}</Text>
              <Text style={styles.body}>{line.text}</Text>
            </Card>
          ))}
        </View>
      ) : (
        <Card style={styles.emptyTranscript} tone="muted">
          <Text style={styles.body}>Start a session and your words and the tutor’s replies will appear here.</Text>
        </Card>
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    hero: { gap: 14, padding: 22 },
    heroIcon: { width: 52, height: 52, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
    heroCopy: { gap: 6, maxWidth: 720 },
    heroTitle: { ...Type.title2, color: colors.text },
    body: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 3 },
    statusDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.textTertiary },
    statusDotLive: { backgroundColor: colors.success },
    statusText: { fontSize: 13, fontWeight: '700', color: colors.text },
    voiceBox: { gap: 8, marginTop: 4 },
    controls: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 2 },
    errorText: { fontSize: 13, lineHeight: 19, color: colors.error },
    note: { fontSize: 12, lineHeight: 18, color: colors.textTertiary },
    section: { marginTop: 30 },
    transcriptList: { gap: 9 },
    transcriptLine: { gap: 5, padding: 15 },
    speaker: { fontSize: 12, fontWeight: '800', color: colors.primaryText },
    emptyTranscript: { padding: 18 },
  });
}
