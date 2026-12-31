// POST /api/chat  (Authorization: Bearer <the learner's Firebase ID token>)
//
//   { message, history?: [{ role: 'user' | 'model', text }] }  ->  { answer, provider }
//
// The general "Apex AI": not tied to a lesson, so it never touches the
// lesson-AI quota in api/ai.mjs. It has its own, larger per-learner allowance
// and its own provider, so heavy lesson use and heavy chat use cannot starve
// each other.
//
// Providers are tried in this order; a provider that is missing or fails with
// a limit / outage error just hands over to the next one:
//   1. Any OpenAI-compatible service (Groq, OpenRouter, OpenAI, Together…):
//        CHAT_API_KEY   the key
//        CHAT_API_BASE  default https://api.groq.com/openai/v1
//        CHAT_MODEL     optional; otherwise the best model the key can use
//   2. Gemini (the same GEMINI_API_KEY, then GEMINI_API_KEY_2, as api/ai.mjs):
//        GEMINI_CHAT_MODEL  optional (default gemini-3.1-flash-lite)
// Retired or overloaded models are skipped automatically (api/_ai-models.mjs).
// Set whichever you have; at least one key is needed. Keys live in Vercel's
// environment variables and never reach the app.
import { createRemoteJWKSet, jwtVerify } from 'jose';

import { correctionsBlock, correctionsFor, GENERAL_ID } from './_ai-corrections.mjs';
import { busyMessage, GEMINI_KEY_NAMES, geminiCall, geminiKeyAt, hasGeminiKey, ModelCallError, openAiCompatibleCall } from './_ai-models.mjs';

const PROJECT = 'grate-apex';
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));

const MAX_MESSAGE_CHARS = 4_000;
const MAX_HISTORY = 20;
const MAX_TURN_CHARS = 4_000;
const WINDOW_MS = 10 * 60_000;
const MAX_REQUESTS = 120;

const recent = new Map();
function limited(uid) {
  const now = Date.now();
  const hits = (recent.get(uid) ?? []).filter((at) => now - at < WINDOW_MS);
  if (hits.length >= MAX_REQUESTS) {
    recent.set(uid, hits);
    return true;
  }
  hits.push(now);
  recent.set(uid, hits);
  if (recent.size > 5000) for (const [key, list] of recent) if (!list.some((at) => now - at < WINDOW_MS)) recent.delete(key);
  return false;
}

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const RULES = [
  'You are Apex, the study assistant inside GrAte Apex Hub, an app for medical and health sciences students in Ghana.',
  'Your name is Apex, and Apex is also the mascot of GrAte Apex Hub. Use the name only: do not use emoji, images, icons or symbols when you refer to yourself or the mascot.',
  'When someone only says hello or greets you, reply with one or two short, friendly sentences that say who you are, mention that you are Apex, the mascot, and offer help. Do not mention levels, schools, universities, courses or journeys in a greeting.',
  'Help with anything a student might need: explaining concepts (anatomy, physiology, biochemistry, chemistry, biology, maths, computing, behavioural science), study plans, exam technique, memory tricks, writing, and general questions.',
  'Be clear and friendly for a beginner. Use short paragraphs or short lists, plain words, and define jargon. Format replies with Markdown where it helps: short ## headings, bullet or numbered lists, **bold** for key terms, tables for comparisons, and fenced code blocks for code. Write maths and formulas in LaTeX: $...$ inside a sentence, and $$...$$ on its own line for a displayed formula. Chemical formulas can be written as plain text, such as H2O or CO2.',
  'Never invent facts, numbers, drug doses or citations. If you are not sure, say so, and tell the learner to check lecture notes or a textbook for anything they will be examined on.',
  'You are not a doctor. For personal health problems, give general information and suggest seeing a clinician.',
].join('\n');

// Voice tutor (src/app/learn/tutor.tsx): the reply is read aloud by the browser, so it
// must be short, plain spoken English with no Markdown, lists, tables or maths symbols.
// It reuses this endpoint (and its allowance) because Vercel's Hobby plan has no room
// for another function.
const VOICE_RULES = [
  'You are Apex, a friendly voice tutor inside GrAte Apex Hub, for medical and health sciences students in Ghana. You are speaking out loud in a live conversation, and your words are read by a speech voice.',
  'Reply in two to four short, plain spoken sentences. Never use Markdown, bullet points, numbered lists, tables, headings, emoji, asterisks or LaTeX. Say formulas and symbols in words.',
  'Teach one idea at a time in simple words, define any jargon, and use a quick everyday example when it helps. After you explain something, usually finish with one short question that makes the student recall or apply it, then wait for their answer.',
  'If the student answers a recall question, say clearly whether it is right, correct any mistake gently, and move on.',
  'Never invent facts, numbers, drug doses or citations. If you are not sure, say so and tell the student to check their lecture notes or textbook. You are not a doctor: for personal health problems give general information and suggest seeing a clinician.',
  'If you did not catch what was said, or it makes no sense, ask them to say it again.',
].join('\n');

class ProviderError extends Error {
  constructor(kind, status, retryAfterMs = null) {
    super(kind);
    this.kind = kind; // 'busy' | 'blocked' | 'upstream'
    this.status = status;
    this.retryAfterMs = retryAfterMs; // when every model's free allowance is used up
  }
}

const waitOf = (problem) => (problem instanceof ModelCallError ? problem.retryAfterMs : null);

async function openAiCompatible(messages, maxTokens = 4096) {
  const key = process.env.CHAT_API_KEY;
  if (!key) return null;
  let data;
  try {
    data = await openAiCompatibleCall({ key, base: process.env.CHAT_API_BASE, configured: process.env.CHAT_MODEL, payload: { messages, max_tokens: maxTokens, temperature: 0.6 }, timeoutMs: 20_000, label: 'Apex AI' });
  } catch (problem) {
    const status = problem instanceof ModelCallError ? problem.status : 0;
    throw new ProviderError(status === 429 ? 'busy' : 'upstream', status, waitOf(problem));
  }
  const output = String(data?.choices?.[0]?.message?.content ?? '').trim();
  if (!output) throw new ProviderError('upstream', 200);
  return output;
}

// `index` picks GEMINI_API_KEY, GEMINI_API_KEY_2, ...: each key has its own free allowance.
async function gemini(messages, maxTokens = 4096, index = 0) {
  const key = geminiKeyAt(index);
  if (!key) return null;
  const configured = process.env.GEMINI_CHAT_MODEL || process.env.GEMINI_MODEL;
  const contents = [];
  for (const turn of messages.filter((m) => m.role !== 'system')) {
    const role = turn.role === 'assistant' ? 'model' : 'user';
    if (contents.length && contents[contents.length - 1].role === role) contents[contents.length - 1].parts[0].text += `\n${turn.content}`;
    else contents.push({ role, parts: [{ text: turn.content }] });
  }
  let data;
  try {
    data = await geminiCall({ key, keyTag: String(index), configured, body: { systemInstruction: { parts: [{ text: messages.find((m) => m.role === 'system')?.content ?? RULES }] }, contents, generationConfig: { maxOutputTokens: maxTokens } }, timeoutMs: 20_000, label: 'Apex AI (Gemini)' });
  } catch (problem) {
    const status = problem instanceof ModelCallError ? problem.status : 0;
    throw new ProviderError([429, 503].includes(status) ? 'busy' : 'upstream', status, waitOf(problem));
  }
  const candidate = data?.candidates?.[0];
  const output = (candidate?.content?.parts ?? []).filter((part) => !part.thought && typeof part.text === 'string').map((part) => part.text).join('').trim();
  if (!output) throw new ProviderError(data?.promptFeedback?.blockReason || candidate?.finishReason === 'SAFETY' ? 'blocked' : 'upstream', 200);
  return output;
}

const PROVIDERS = [
  ['primary', openAiCompatible],
  ...GEMINI_KEY_NAMES.map((_, index) => [index === 0 ? 'gemini' : `gemini-${index + 1}`, (messages, maxTokens) => gemini(messages, maxTokens, index)]),
];

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only.' });
  if (!process.env.CHAT_API_KEY && !hasGeminiKey()) return res.status(503).json({ error: 'Apex AI is not set up yet.', code: 'not-configured' });

  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  let uid;
  try {
    const { payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT });
    uid = payload.sub;
  } catch {
    return res.status(401).json({ error: 'Please sign in again.', code: 'auth' });
  }
  if (!uid) return res.status(401).json({ error: 'Please sign in again.', code: 'auth' });
  if (limited(uid)) return res.status(429).json({ error: 'You are going quickly. Wait a few minutes and try again.', code: 'rate' });

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  const message = text(body?.message, MAX_MESSAGE_CHARS);
  if (!message) return res.status(400).json({ error: 'Type a message first.', code: 'no-message' });

  const history = (Array.isArray(body?.history) ? body.history : [])
    .slice(-MAX_HISTORY)
    .map((turn) => ({ role: turn?.role === 'model' ? 'assistant' : 'user', content: text(turn?.text, MAX_TURN_CHARS) }))
    .filter((turn) => turn.content);
  while (history.length && history[0].role !== 'user') history.shift();
  const voice = body?.voice === true;
  // Facts that learners challenged and a textbook and a trusted online source confirmed (api/_ai-corrections.mjs).
  const corrections = correctionsBlock(await correctionsFor(GENERAL_ID));
  const rules = voice ? VOICE_RULES : RULES;
  const messages = [{ role: 'system', content: corrections ? `${rules}\n\n${corrections}` : rules }, ...history, { role: 'user', content: message }];
  const maxTokens = voice ? 400 : 4096;

  let last = 'upstream';
  let wait = null; // soonest a provider is back, only while every failed provider said when
  let untimed = false;
  for (const [name, run] of PROVIDERS) {
    try {
      const answer = await run(messages, maxTokens);
      if (answer) return res.status(200).json({ answer, provider: name });
    } catch (problem) {
      last = problem instanceof ProviderError ? problem.kind : 'upstream';
      const ms = problem instanceof ProviderError ? problem.retryAfterMs : null;
      if (ms == null) untimed = true;
      else wait = wait == null ? ms : Math.min(wait, ms);
    }
  }
  // The one log line that means a learner got no answer (limits another model covered are only warnings).
  console.error(`Apex AI: no answer for the learner (${last})`, untimed ? '' : `back in ${Math.round((wait ?? 0) / 1000)}s`);
  if (last === 'busy') return res.status(503).json({ error: busyMessage(untimed ? null : wait), code: 'busy' });
  if (last === 'blocked') return res.status(422).json({ error: 'The AI could not answer that. Try rewording your message.', code: 'blocked' });
  return res.status(502).json({ error: 'The AI could not answer right now. Please try again.', code: 'upstream' });
}

function safeJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
