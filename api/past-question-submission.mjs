// POST /api/past-question-submission — email a learner's past-question contribution.
import { createRemoteJWKSet, jwtVerify } from 'jose';

const PROJECT = 'grate-apex';
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
const DESTINATION = 'theapexhub921@gmail.com';
const recent = new Map();
const clean = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only.' });
  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  let uid;
  try {
    const { payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT });
    if (!payload.sub) throw new Error('Missing learner id');
    uid = payload.sub;
  } catch { return res.status(401).json({ error: 'Please sign in again.' }); }
  if (req.headers['content-length'] && Number(req.headers['content-length']) > 8_192) return res.status(413).json({ error: 'Submission is too large.' });
  if (!process.env.RESEND_API_KEY && !process.env.RESEND_KEY && !process.env.FORMSPREE_FORM_ID) return res.status(503).json({ error: 'Email notifications are not configured.' });
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return res.status(400).json({ error: 'Invalid submission.' });
  const prompt = clean(body.prompt, 1200);
  const options = Array.isArray(body.options) ? body.options.slice(0, 4).map((option) => clean(option, 500)) : [];
  if (!prompt || options.length !== 4 || options.some((option) => !option)) return res.status(400).json({ error: 'Enter a question and four options.' });
  const now = Date.now();
  if (recent.size > 500) for (const [key, at] of recent) if (now - at > 60_000) recent.delete(key);
  if (now - (recent.get(uid) ?? 0) < 60_000) return res.status(429).json({ error: 'Please wait a minute before sending another contribution.' });
  recent.set(uid, now);
  const details = [`Question:\n${prompt}`, ...options.map((option, index) => `Option ${String.fromCharCode(65 + index)}: ${option}`), `Learner account: ${uid}`].join('\n\n');
  const subject = 'Past question contribution — GRATEAPEX';
  if (await sendWithResend(subject, details)) return res.status(200).json({ sent: true, via: 'resend' });
  if (await sendWithFormspree(subject, details)) return res.status(200).json({ sent: true, via: 'formspree' });
  return res.status(502).json({ error: 'The contribution email could not be sent.' });
}

async function sendWithResend(subject, details) {
  const key = process.env.RESEND_API_KEY || process.env.RESEND_KEY;
  if (!key) return false;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: process.env.QUESTION_REPORT_FROM || 'GRATEAPEX Reports <onboarding@resend.dev>', to: [DESTINATION], subject, text: details }),
    });
    if (!response.ok) console.warn('Resend refused the past question:', response.status);
    return response.ok;
  } catch (error) { console.warn('Resend could not be reached:', error); return false; }
}

async function sendWithFormspree(subject, details) {
  const id = clean(process.env.FORMSPREE_FORM_ID, 40);
  if (!id || !/^[a-zA-Z0-9]+$/.test(id)) return false;
  try {
    const response = await fetch(`https://formspree.io/f/${id}`, {
      method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, message: details }),
    });
    if (!response.ok) console.warn('Formspree refused the past question:', response.status);
    return response.ok;
  } catch (error) { console.warn('Formspree could not be reached:', error); return false; }
}

function safeJson(raw) { try { return JSON.parse(raw); } catch { return null; } }
