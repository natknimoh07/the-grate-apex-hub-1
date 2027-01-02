// Which AI model to ask, shared by api/ai.mjs (lesson AI) and api/chat.mjs (Apex AI).
//
// Providers retire models: on 2026-10-19 Groq dropped llama-3.3-70b-versatile and
// every request failed with "model does not exist", while Gemini's model was
// overloaded ("high demand"), so learners got no answer at all. So:
//  - OpenAI-compatible (Groq by default): try CHAT_MODEL, then the model that last
//    worked; if a model is gone, ask the service which models this key can use
//    (GET /models) and pick the best chat model from that list.
//  - Gemini: try GEMINI_MODEL, then other Flash models in turn when one is
//    overloaded, rate-limited, failing or gone.
//
// Free-tier limits are per model (2026-12-12: Groq's openai/gpt-oss-120b used up its
// 200,000 tokens a day most evenings and the AI said "busy" although Groq's other free
// models were unused). A model that answers 429 is rested until the time the service
// gives ("try again in 20m33s", retry-after, retryDelay) and the next model is asked.
// When every model is resting, the error carries retryAfterMs, the soonest one is back,
// and busyMessage() tells the learner roughly when to come back.
// The model that worked is logged ("AI answered with …") so Vercel's logs show it.
//
// A request too big for one model (2026-12-30: qwen/qwen3.8-27b takes at most 7,000 input
// tokens a minute and 1,000 output tokens, so long lessons and 8,192-token flashcard
// requests answered 413 or 429 "Request too large") says nothing about that model's
// allowance: the model is not rested and the next model is asked. Before, a 413 stopped
// the Groq models (gpt-oss-20b was never asked) and such a 429 rested qwen for everyone.
// A limit that another model then covers is a warning in the logs, not an error, so
// Vercel's errors page counts only requests that got no answer (logged by the callers).

const DEFAULT_BASE = 'https://api.groq.com/openai/v1';

// Best first. Patterns, so new versions of the same family still match.
// Groq's free chat models on 2026-12-13: openai/gpt-oss-120b, qwen/qwen3.8-27b,
// openai/gpt-oss-20b, plus previews (minimaxai/minimax-m2.7, meta-models/muse-spark-open).
// Llama 3.x, Llama 4, Kimi K2 and Qwen3 32B were shut down in 2026.
const OPENAI_PREFERENCE = [/gpt-oss-120b/, /qwen3/, /gpt-oss-20b/, /minimax/, /muse-spark/, /llama/];
// Listed by the service but not chat models.
const NOT_CHAT = /whisper|tts|guard|embed|orpheus|playai|transcri|audio|vision-preview|compound|allam/i;
// Each has its own free daily allowance, so when one is used up the next still answers.
const OPENAI_FALLBACKS = ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b'];

// gemini-2.5-flash(-lite) answer 404 "no longer available to new users" for this key.
export const GEMINI_FALLBACKS = ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-flash-latest'];

const LIST_TTL_MS = 60 * 60_000;
const lists = new Map(); // base -> { at, ids }
const working = new Map(); // base or 'gemini' -> model id that last answered
const gone = new Set(); // `${base}|${model}` the service said does not exist
const resting = new Map(); // `${base}|${model}` -> time (ms) it may be asked again after a 429

const MINUTE_MS = 60_000;
// Rest when the service gives no time: an hour for a daily limit, a minute otherwise.
const DAILY_REST_MS = 60 * MINUTE_MS;
const SHORT_REST_MS = MINUTE_MS;
const MAX_REST_MS = 24 * 60 * MINUTE_MS;

export class ModelCallError extends Error {
  constructor(status, detail, retryAfterMs = null) {
    super(`status ${status}`);
    this.status = status;
    this.detail = detail;
    this.retryAfterMs = retryAfterMs; // set when every model is resting after a 429
  }
}

/**
 * How long a 429 asks us to wait, in ms, or null when it does not say (pure).
 * Reads Groq's "try again in 1h2m3.5s", Gemini's "retryDelay": "41s" and a
 * retry-after header in seconds.
 */
export function limitWaitMs(detail, retryAfter) {
  const text = String(detail ?? '');
  const groq = text.match(/try again in ((?:\d+(?:\.\d+)?[hms])+)/i);
  if (groq) {
    let ms = 0;
    for (const [, amount, unit] of groq[1].matchAll(/(\d+(?:\.\d+)?)([hms])/gi)) ms += Number(amount) * { h: 3_600_000, m: MINUTE_MS, s: 1000 }[unit.toLowerCase()];
    return Math.ceil(ms);
  }
  const google = text.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
  if (google) return Math.ceil(Number(google[1]) * 1000);
  const seconds = Number(retryAfter);
  return retryAfter != null && retryAfter !== '' && Number.isFinite(seconds) && seconds >= 0 ? Math.ceil(seconds * 1000) : null;
}

/** True when a 429 is about a daily allowance rather than a per-minute one (pure). */
export function isDailyLimit(detail) {
  return /per day|\(TPD\)|\(RPD\)|PerDay|daily/i.test(String(detail ?? ''));
}

function rest(key, detail, retryAfter) {
  const wait = limitWaitMs(detail, retryAfter) ?? (isDailyLimit(detail) ? DAILY_REST_MS : SHORT_REST_MS);
  resting.set(key, Date.now() + Math.min(Math.max(wait, 1000), MAX_REST_MS));
}

function isResting(key) {
  const until = resting.get(key);
  if (until == null) return false;
  if (until > Date.now()) return true;
  resting.delete(key);
  return false;
}

/** Ms until the first of these models may be asked again (null if none is resting). */
function soonestBack(keys) {
  const waits = keys.map((key) => resting.get(key)).filter((until) => until != null).map((until) => Math.max(0, until - Date.now()));
  return waits.length ? Math.min(...waits) : null;
}

/**
 * What a learner sees when no model can answer (pure). With a known wait of two
 * minutes or more it says the free allowance is used up and roughly when it is back.
 */
export function busyMessage(retryAfterMs) {
  if (!(retryAfterMs >= 2 * MINUTE_MS)) return 'The AI is busy right now. Try again in a moment.';
  const minutes = Math.ceil(retryAfterMs / MINUTE_MS);
  let when;
  if (minutes < 60) when = `about ${Math.ceil(minutes / 5) * 5} minutes`;
  else {
    const hours = Math.round(minutes / 60);
    when = hours <= 1 ? 'about an hour' : `about ${hours} hours`;
  }
  return `The AI has used up its free allowance for now. Try again in ${when}.`;
}

const unique = (list) => [...new Set(list.filter((item) => typeof item === 'string' && item.trim()))];

/** Chat models from a /models list, best first (pure: tested in tests/ai-models.test.mjs). */
export function rankChatModels(ids) {
  const usable = unique(ids).filter((id) => !NOT_CHAT.test(id));
  const score = (id) => {
    const at = OPENAI_PREFERENCE.findIndex((pattern) => pattern.test(id));
    return at === -1 ? OPENAI_PREFERENCE.length : at;
  };
  return usable.sort((a, b) => score(a) - score(b) || a.localeCompare(b));
}

/**
 * True when this one request is too big for the model (pure): Groq's 413 and its 429
 * "Request too large … (ITPM/OTPM)". Another model may still take it, and the model's
 * allowance is not used up, so it must not rest.
 */
export function isTooLarge(status, detail) {
  return status === 413 || ((status === 429 || status === 400) && /request too large|reduce your message size|exceed the enforced/i.test(String(detail ?? '')));
}

/** A limit or overload that the next model or provider may cover: logged as a warning. */
const isPassing = (status, detail) => status === 429 || status === 503 || isTooLarge(status, detail);

const logFailure = (label, model, status, detail) => (isPassing(status, detail) ? console.warn : console.error)(`${label} error`, model, status, detail.slice(0, 300));

/** True when the service's answer means "this model does not exist / was retired". */
export function isModelGone(status, detail) {
  if (status === 404) return true;
  return status === 400 && /model_not_found|decommission|does not exist|not supported|no longer|unknown model|invalid model/i.test(String(detail ?? ''));
}

async function listModels(base, key, fetchImpl) {
  const cached = lists.get(base);
  if (cached && Date.now() - cached.at < LIST_TTL_MS) return cached.ids;
  try {
    const response = await fetchImpl(`${base}/models`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return cached?.ids ?? [];
    const data = await response.json();
    const ids = (Array.isArray(data?.data) ? data.data : []).filter((model) => model?.active !== false).map((model) => model?.id);
    const ranked = rankChatModels(ids);
    lists.set(base, { at: Date.now(), ids: ranked });
    return ranked;
  } catch {
    return cached?.ids ?? [];
  }
}

/**
 * POST {base}/chat/completions with the first model that exists.
 * `payload` is everything except `model`. Returns the parsed JSON reply.
 * Throws ModelCallError (status 429 = busy) when no model answers.
 */
export async function openAiCompatibleCall({ key, base = DEFAULT_BASE, configured, payload, timeoutMs, label, fetchImpl = fetch, maxAttempts = 5 }) {
  base = base.replace(/\/+$/, '');
  const id = (model) => `${base}|${model}`;
  const queue = unique([working.get(base), configured, ...OPENAI_FALLBACKS]).filter((model) => !gone.has(id(model)));
  const tried = new Set();
  const usable = (model) => !tried.has(model) && !gone.has(id(model)) && !isResting(id(model));
  let listed = false;
  let last = null;
  const addListed = async () => {
    listed = true;
    for (const model of await listModels(base, key, fetchImpl)) if (!queue.includes(model)) queue.push(model);
  };
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let model = queue.find(usable);
    if (!model && !listed) {
      await addListed();
      model = queue.find(usable);
    }
    if (!model) break;
    tried.add(model);
    const response = await fetchImpl(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ ...payload, model }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) {
      if (working.get(base) !== model) console.log(`${label}: AI answered with ${model}`);
      working.set(base, model);
      return response.json();
    }
    const detail = await response.text().catch(() => '');
    logFailure(label, model, response.status, detail);
    last = new ModelCallError(response.status, detail);
    // Too big for this model only: ask the next one, and leave this one free for smaller requests.
    if (isTooLarge(response.status, detail)) continue;
    if (isModelGone(response.status, detail)) {
      gone.add(id(model));
      if (working.get(base) === model) working.delete(base);
      if (!listed) await addListed();
      continue;
    }
    // This model's allowance (per minute or per day) is used up: rest it, ask the next.
    if (response.status === 429) {
      rest(id(model), detail, response.headers?.get?.('retry-after'));
      if (working.get(base) === model) working.delete(base);
      continue;
    }
    // JSON mode not supported by this model: the next model may support it.
    if (response.status === 400 && payload.response_format && /response_format|json/i.test(detail)) continue;
    throw last; // bad key, outage: let the next provider try
  }
  const back = soonestBack(queue.map(id));
  if (back != null && (!last || last.status === 429 || isTooLarge(last.status, last.detail))) throw new ModelCallError(429, last?.detail ?? 'every model is resting', back);
  throw last ?? new ModelCallError(404, 'no usable model');
}

/**
 * The Gemini keys, in the order they are tried (setting names only: values stay in Vercel).
 * A second key has its own free allowance, so when the first is used up the next answers.
 */
export const GEMINI_KEY_NAMES = ['GEMINI_API_KEY', 'GEMINI_API_KEY_2', 'GEMINI_API_KEY_3', 'GEMINI_API_KEY_4'];

/** The key at this place in the list, or '' when that setting is empty. */
export function geminiKeyAt(index, env = process.env) {
  const name = GEMINI_KEY_NAMES[index];
  return name ? String(env[name] ?? '').trim() : '';
}

/** True when at least one Gemini key is set. */
export function hasGeminiKey(env = process.env) {
  return GEMINI_KEY_NAMES.some((_, index) => geminiKeyAt(index, env));
}

/** Gemini's statuses worth trying another model for: gone, rate-limited, overloaded, failing. */
const GEMINI_RETRY = new Set([404, 429, 500, 503, 504]);

/**
 * POST …/models/{model}:generateContent, moving to another Flash model when one is
 * overloaded or gone. Returns the parsed JSON reply; throws ModelCallError otherwise.
 */
export async function geminiCall({ key, keyTag = '', configured, body, timeoutMs, label, fetchImpl = fetch, maxModels = 4 }) {
  // Free allowances belong to each key, so what is learned about a model (resting, gone, working) is kept per key.
  const workingId = keyTag ? `gemini#${keyTag}` : 'gemini';
  const id = (model) => `${workingId}|${model}`;
  const all = unique([working.get(workingId), configured, ...GEMINI_FALLBACKS]).filter((model) => !gone.has(id(model)));
  const models = all.filter((model) => !isResting(id(model))).slice(0, maxModels);
  let last = null;
  for (const model of models) {
    const response = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) {
      if (working.get(workingId) !== model) console.log(`${label}: AI answered with ${model}`);
      working.set(workingId, model);
      return response.json();
    }
    const detail = await response.text().catch(() => '');
    logFailure(label, model, response.status, detail);
    last = new ModelCallError(response.status, detail);
    if (response.status === 404) gone.add(id(model));
    if (response.status === 429) rest(id(model), detail, response.headers?.get?.('retry-after'));
    if (!GEMINI_RETRY.has(response.status)) throw last;
    if (working.get(workingId) === model) working.delete(workingId);
  }
  const back = soonestBack(all.map(id));
  if (back != null && (!last || last.status === 429)) throw new ModelCallError(429, last?.detail ?? 'every model is resting', back);
  throw last ?? new ModelCallError(404, 'no usable model');
}

/** For tests: forget what was learned about models. */
export function resetModelMemory() {
  lists.clear();
  working.clear();
  gone.clear();
  resting.clear();
}
