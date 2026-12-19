import { stripMarkdown } from '@/lib/markdown';

// Pure helpers for the voice tutor (src/app/learn/tutor.tsx): turning an AI reply into
// pieces the browser's speech voice can read aloud. Browsers cut off long utterances
// (Chrome stops after roughly 15 seconds), so a reply is read a sentence or two at a time.

const MAX_CHUNK = 180;

/** Plain text for speaking: no Markdown, links, emoji or stray symbols. */
export function speakableText(reply: string): string {
  return stripMarkdown(reply)
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu, '')
    .replace(/[*_#`>|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Splits a reply into pieces of at most ~180 characters, at sentence ends where possible. */
export function speechChunks(reply: string): string[] {
  const text = speakableText(reply);
  if (!text) return [];
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [text];
  const chunks: string[] = [];
  let current = '';
  const push = () => {
    if (current.trim()) chunks.push(current.trim());
    current = '';
  };
  for (const raw of sentences) {
    const sentence = raw.trim();
    if (!sentence) continue;
    if (sentence.length > MAX_CHUNK) {
      push();
      // A very long sentence is cut at commas, then at spaces.
      let rest = sentence;
      while (rest.length > MAX_CHUNK) {
        const cut = Math.max(rest.lastIndexOf(',', MAX_CHUNK), rest.lastIndexOf(' ', MAX_CHUNK));
        const at = cut > 40 ? cut + 1 : MAX_CHUNK;
        chunks.push(rest.slice(0, at).trim());
        rest = rest.slice(at).trim();
      }
      current = rest;
      continue;
    }
    if (current && current.length + sentence.length + 1 > MAX_CHUNK) push();
    current = current ? `${current} ${sentence}` : sentence;
  }
  push();
  return chunks;
}

/** What the microphone heard is worth sending when it holds at least one real word. */
export function heardSomething(transcript: string): boolean {
  return /[\p{L}\p{N}]{2,}/u.test(transcript.trim());
}
