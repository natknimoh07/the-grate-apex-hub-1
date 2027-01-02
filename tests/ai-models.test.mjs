// The AI keeps answering when a provider retires or overloads a model (api/_ai-models.mjs).
// Replays 2026-10-19: Groq said llama-3.3-70b-versatile "does not exist" and Gemini's
// model answered 503 "high demand", so every AI request failed.
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import { busyMessage, geminiCall, geminiKeyAt, hasGeminiKey, isDailyLimit, isModelGone, isTooLarge, limitWaitMs, ModelCallError, openAiCompatibleCall, rankChatModels, resetModelMemory } from '../api/_ai-models.mjs';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const GONE = { error: { message: 'The model `llama-3.3-70b-versatile` does not exist or you do not have access to it.', type: 'invalid_request_error', code: 'model_not_found' } };
const BUSY = { error: { code: 503, message: 'This model is currently experiencing high demand.', status: 'UNAVAILABLE' } };
const reply = (text) => ({ choices: [{ message: { content: text } }] });

// A fake service: `models` answer, anything else is "gone"; records which models were asked.
function fakeOpenAi(models, listed = models) {
  const asked = [];
  const impl = async (url, init) => {
    if (url.endsWith('/models')) return json(200, { data: listed.map((id) => ({ id, active: true })) });
    const model = JSON.parse(init.body).model;
    asked.push(model);
    return models.includes(model) ? json(200, reply(`answer from ${model}`)) : json(404, GONE);
  };
  return { impl, asked };
}

beforeEach(() => resetModelMemory());

test('a retired Groq model is replaced by one the key can use', async () => {
  const { impl, asked } = fakeOpenAi(['qwen/qwen3-32b', 'whisper-large-v3'], ['whisper-large-v3', 'qwen/qwen3-32b', 'llama-guard-4-12b']);
  const data = await openAiCompatibleCall({ key: 'k', configured: 'llama-3.3-70b-versatile', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  assert.equal(data.choices[0].message.content, 'answer from qwen/qwen3-32b');
  assert.ok(!asked.includes('whisper-large-v3'), 'never asks a speech model to chat');
  // The working model is remembered: the next request goes straight to it.
  asked.length = 0;
  await openAiCompatibleCall({ key: 'k', configured: 'llama-3.3-70b-versatile', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  assert.deepEqual(asked, ['qwen/qwen3-32b']);
});

test('when every Groq model is limited it hands over (429 means busy, not a retired model)', async () => {
  const impl = async () => json(429, { error: { message: 'Rate limit reached' } });
  await assert.rejects(
    openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl }),
    (problem) => problem instanceof ModelCallError && problem.status === 429,
  );
});

test('an overloaded Gemini model is followed by another Flash model', async () => {
  const asked = [];
  const impl = async (url) => {
    const model = decodeURIComponent(url.split('/models/')[1].split(':')[0]);
    asked.push(model);
    return asked.length === 1 ? json(503, BUSY) : json(200, { candidates: [{ content: { parts: [{ text: `from ${model}` }] } }] });
  };
  const data = await geminiCall({ key: 'k', configured: 'gemini-3.1-flash-lite', body: {}, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  assert.equal(asked.length, 2);
  assert.notEqual(asked[0], asked[1]);
  assert.equal(data.candidates[0].content.parts[0].text, `from ${asked[1]}`);
});

test('a bad Gemini key is not retried on every model', async () => {
  let calls = 0;
  const impl = async () => {
    calls++;
    return json(400, { error: { message: 'API key not valid.' } });
  };
  await assert.rejects(geminiCall({ key: 'k', body: {}, timeoutMs: 5000, label: 'test', fetchImpl: impl }), ModelCallError);
  assert.equal(calls, 1);
});

test('model lists are ranked best chat model first', () => {
  assert.deepEqual(rankChatModels(['whisper-large-v3', 'llama-3.1-8b-instant', 'openai/gpt-oss-120b', 'playai-tts']), ['openai/gpt-oss-120b', 'llama-3.1-8b-instant']);
  assert.ok(isModelGone(404, ''));
  assert.ok(isModelGone(400, 'The model `x` has been decommissioned'));
  assert.ok(!isModelGone(400, 'messages: too long'));
  assert.ok(!isModelGone(429, 'model_not_found'));
});

// Replays 2026-12-12: openai/gpt-oss-120b used up its free 200,000 tokens a day and the
// AI said "busy", although Groq's other free models (own allowances) were unused.
const dailyLimit = (model, wait) => ({ error: { message: `Rate limit reached for model \`${model}\` in organization \`org_x\` service tier \`on_demand\` on tokens per day (TPD): Limit 200000, Used 199757, Requested 3099. Please try again in ${wait}. Need more tokens?`, type: 'tokens', code: 'rate_limit_exceeded' } });

function fakeGroq(limited) {
  const asked = [];
  const impl = async (url, init) => {
    if (url.endsWith('/models')) return json(200, { data: ['openai/gpt-oss-120b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-20b', 'whisper-large-v3'].map((id) => ({ id, active: true })) });
    const model = JSON.parse(init.body).model;
    asked.push(model);
    return limited[model] ? json(429, dailyLimit(model, limited[model])) : json(200, reply(`answer from ${model}`));
  };
  return { impl, asked };
}

test("a model's used-up daily allowance moves the AI on to the next model", async () => {
  const { impl, asked } = fakeGroq({ 'openai/gpt-oss-120b': '20m33.792s' });
  const call = () => openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  const data = await call();
  assert.equal(data.choices[0].message.content, 'answer from qwen/qwen3.8-27b');
  // The used-up model rests until Groq's time: the next request does not ask it again.
  asked.length = 0;
  await call();
  assert.deepEqual(asked, ['qwen/qwen3.8-27b']);
});

test('every free model used up: the error says when the first one is back', async () => {
  const { impl } = fakeGroq({ 'openai/gpt-oss-120b': '20m33s', 'qwen/qwen3.8-27b': '1h2m', 'openai/gpt-oss-20b': '45m' });
  await assert.rejects(
    openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl }),
    (problem) => problem instanceof ModelCallError && problem.status === 429 && problem.retryAfterMs > 20 * 60_000 && problem.retryAfterMs <= 21 * 60_000,
  );
  // While they all rest, nothing is asked at all.
  let calls = 0;
  await assert.rejects(
    openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: async (...args) => (calls++, impl(...args)) }),
    (problem) => problem.status === 429 && problem.retryAfterMs > 0,
  );
  assert.equal(calls, 0);
});

test('a Gemini model out of its quota rests and the next Flash model answers', async () => {
  const asked = [];
  const impl = async (url) => {
    const model = decodeURIComponent(url.split('/models/')[1].split(':')[0]);
    asked.push(model);
    return model === 'gemini-3.1-flash-lite'
      ? json(429, { error: { code: 429, message: 'You exceeded your current quota (GenerateRequestsPerDayPerProjectPerModel-FreeTier).', status: 'RESOURCE_EXHAUSTED', details: [{ retryDelay: '41s' }] } })
      : json(200, { candidates: [{ content: { parts: [{ text: `from ${model}` }] } }] });
  };
  const call = () => geminiCall({ key: 'k', configured: 'gemini-3.1-flash-lite', body: {}, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  assert.equal((await call()).candidates[0].content.parts[0].text, 'from gemini-3.5-flash-lite');
  asked.length = 0;
  await call();
  assert.deepEqual(asked, ['gemini-3.5-flash-lite']);
});

test('no shut-down model is on the fallback lists', async () => {
  const { impl, asked } = fakeOpenAi([]);
  await assert.rejects(openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl }));
  assert.ok(!asked.some((model) => /llama-3\.3|llama-4|kimi|qwen3-32b/.test(model)), asked.join(', '));
  const gemini = [];
  await assert.rejects(geminiCall({ key: 'k', body: {}, timeoutMs: 5000, label: 'test', fetchImpl: async (url) => (gemini.push(url), json(503, BUSY)) }));
  assert.ok(!gemini.some((url) => /gemini-2\.5/.test(url)), gemini.join(', '));
});

test('limit waits are read from Groq, Gemini and retry-after; the learner is told when to return', () => {
  assert.equal(limitWaitMs('Please try again in 20m33.792s. Need more'), 1_233_792);
  assert.equal(limitWaitMs('Please try again in 1h2m3s.'), 3_723_000);
  assert.equal(limitWaitMs('try again in 9.072s'), 9072);
  assert.equal(limitWaitMs('"retryDelay": "41s"'), 41_000);
  assert.equal(limitWaitMs('', '30'), 30_000);
  assert.equal(limitWaitMs('Rate limit reached'), null);
  assert.ok(isDailyLimit('on tokens per day (TPD): Limit 200000'));
  assert.ok(!isDailyLimit('on tokens per minute (TPM): Limit 8000'));
  assert.equal(busyMessage(null), 'The AI is busy right now. Try again in a moment.');
  assert.equal(busyMessage(60_000), 'The AI is busy right now. Try again in a moment.');
  assert.equal(busyMessage(17 * 60_000), 'The AI has used up its free allowance for now. Try again in about 20 minutes.');
  assert.equal(busyMessage(70 * 60_000), 'The AI has used up its free allowance for now. Try again in about an hour.');
  assert.equal(busyMessage(3 * 3_600_000), 'The AI has used up its free allowance for now. Try again in about 3 hours.');
});

// A second Gemini key has its own free allowance (GEMINI_API_KEY_2).
test('the second Gemini key is read, and each key rests on its own', async () => {
  assert.equal(hasGeminiKey({}), false);
  assert.equal(hasGeminiKey({ GEMINI_API_KEY_2: 'b' }), true);
  assert.equal(geminiKeyAt(0, { GEMINI_API_KEY: ' a ', GEMINI_API_KEY_2: 'b' }), 'a');
  assert.equal(geminiKeyAt(1, { GEMINI_API_KEY: 'a', GEMINI_API_KEY_2: 'b' }), 'b');
  assert.equal(geminiKeyAt(1, { GEMINI_API_KEY: 'a' }), '');

  const USED_UP = { error: { code: 429, message: 'Quota exceeded for metric ... per day', status: 'RESOURCE_EXHAUSTED' } };
  const asked = [];
  const impl = async (url, init) => {
    const key = init.headers['x-goog-api-key'];
    asked.push(key);
    return key === 'one' ? json(429, USED_UP) : json(200, { candidates: [{ content: { parts: [{ text: 'ok' }] } }] });
  };
  const call = (key, keyTag) => geminiCall({ key, keyTag, configured: 'gemini-3.1-flash-lite', body: {}, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  await assert.rejects(call('one', '0'), ModelCallError);
  // key one's models are resting, but key two is still asked (resting is not shared between keys)
  assert.ok((await call('two', '1')).candidates);
  assert.ok(asked.includes('two'));
});

// Replays 2026-12-27/30: qwen/qwen3.8-27b takes at most 7,000 input tokens a minute and
// 1,000 output tokens, so long lessons answered 413 "Request too large" (and the Groq
// models stopped there, gpt-oss-20b never asked) and 8,192-token flashcard requests answered
// 429 "Request too large", which rested qwen for every learner.
const tooLarge = (model, kind) => ({ error: { message: `Request too large for model \`${model}\` in organization \`org_x\` service tier \`on_demand\` on ${kind}: Limit 7000, Requested 7743, please reduce your message size and try again.`, type: 'tokens', code: 'rate_limit_exceeded' } });

test('a request too big for one model goes to the next model, which is not rested', async () => {
  assert.ok(isTooLarge(413, ''));
  assert.ok(isTooLarge(429, 'Request too large for model `qwen/qwen3.8-27b` ... (OTPM): Limit 1000, Requested 1914. The request\'s expected output tokens exceed the enforced limit'));
  assert.ok(!isTooLarge(429, dailyLimit('openai/gpt-oss-120b', '20m').error.message));

  const asked = [];
  let twentyUsedUp = false;
  const impl = async (url, init) => {
    if (url.endsWith('/models')) return json(200, { data: [] });
    const { model, max_tokens: maxTokens } = JSON.parse(init.body);
    asked.push(model);
    if (model === 'openai/gpt-oss-120b' || (twentyUsedUp && model === 'openai/gpt-oss-20b')) return json(429, dailyLimit(model, '20m'));
    if (model === 'qwen/qwen3.8-27b' && maxTokens > 1000) return json(413, tooLarge(model, 'input tokens per minute (ITPM)'));
    return json(200, reply(`answer from ${model}`));
  };
  const call = (maxTokens) => openAiCompatibleCall({ key: 'k', payload: { messages: [], max_tokens: maxTokens }, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  const warn = console.warn;
  console.warn = () => {};
  try {
    assert.equal((await call(8192)).choices[0].message.content, 'answer from openai/gpt-oss-20b');
    // qwen was only too small for that request, not rested: when gpt-oss-20b is used up
    // too, a smaller request still goes to qwen.
    twentyUsedUp = true;
    asked.length = 0;
    assert.equal((await call(400)).choices[0].message.content, 'answer from qwen/qwen3.8-27b');
    assert.deepEqual(asked, ['openai/gpt-oss-20b', 'qwen/qwen3.8-27b']);
  } finally {
    console.warn = warn;
  }
});

test('too big for the free models while the best one rests: the learner is told it is busy and when to return', async () => {
  const impl = async (url, init) => {
    if (url.endsWith('/models')) return json(200, { data: [] });
    const model = JSON.parse(init.body).model;
    return model === 'openai/gpt-oss-120b' ? json(429, dailyLimit(model, '20m')) : json(413, tooLarge(model, 'input tokens per minute (ITPM)'));
  };
  const warn = console.warn;
  console.warn = () => {};
  try {
    await assert.rejects(
      openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl }),
      (problem) => problem instanceof ModelCallError && problem.status === 429 && problem.retryAfterMs > 19 * 60_000,
    );
  } finally {
    console.warn = warn;
  }
});

test('limits that the next model covers are warnings, not errors, in the logs', async () => {
  const { impl } = fakeGroq({ 'openai/gpt-oss-120b': '20m' });
  const errors = [];
  const warnings = [];
  const [error, warn] = [console.error, console.warn];
  console.error = (...args) => errors.push(args);
  console.warn = (...args) => warnings.push(args);
  try {
    await openAiCompatibleCall({ key: 'k', payload: { messages: [] }, timeoutMs: 5000, label: 'test', fetchImpl: impl });
  } finally {
    [console.error, console.warn] = [error, warn];
  }
  assert.equal(errors.length, 0);
  assert.equal(warnings.length, 1);
});
