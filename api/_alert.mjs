// Emails to the team when something needs attention (owner, 2026-12-23), through Resend like the
// crash reports. Each kind is sent at most once a day (Resend's idempotency key covers all server
// copies; the map covers this one). Never throws: an alert must not break the request it came from.
const DESTINATION = 'theapexhub921@gmail.com';
const sent = new Map(); // kind -> day

export async function sendAlert(kind, subject, text, { fetchImpl = fetch, env = process.env, now = Date.now() } = {}) {
  const key = env.RESEND_API_KEY || env.RESEND_KEY;
  // Firebase's free allowance restarts at 08:00 GMT, so a "day" starts then.
  const day = new Date(now - 8 * 3_600_000).toISOString().slice(0, 10);
  if (!key || sent.get(kind) === day) return false;
  sent.set(kind, day);
  try {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json', 'idempotency-key': `alert-${kind}-${day}` },
      body: JSON.stringify({ from: env.QUESTION_REPORT_FROM || 'GRATEAPEX Reports <onboarding@resend.dev>', to: [DESTINATION], subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch (error) {
    console.warn('Alert email could not be sent:', error);
    return false;
  }
}

/** Called when learners are told the AI's free allowance is used up (a wait of 2 minutes or more). */
export async function alertAiLimit(retryAfterMs, where) {
  if (!(retryAfterMs >= 120_000)) return false;
  return sendAlert('ai-limit', 'GrAte Apex: the AI has hit its free limit', `Learners using ${where} are being told the AI is used up. It should answer again in about ${Math.ceil(retryAfterMs / 60_000)} minutes.`);
}
