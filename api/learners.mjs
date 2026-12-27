// GET /api/learners   (Authorization: Bearer <the learner's sign-in token>)
//
// The list of learner accounts that people search uses to match part of a name
// (owner, 2026-10-26). Each learner's app used to read every account itself, one
// Firebase read per account per search session, on the free plan's daily read
// allowance. The server reads it once and keeps it for everyone for a few hours;
// brand-new accounts are still found by the app's own name-start lookups.
// Also the Android home-screen widget (api/_widget.mjs): GET ?widget=<secret>&day=..., and
// POST {action:'widget-token'} from a signed-in learner makes the secret.
// Only what search needs: names and picture, and only learners who let students find them.
import { createRemoteJWKSet, jwtVerify } from 'jose';

import { adminToken, serviceAccount } from './_admin.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { alertsHomeAccount } from './_alerts-home.mjs';
import { KEEP_MS, learnerDirectory } from './_learner-directory.mjs';
import { DB, idOf, plain } from './_league-store.mjs';
import { createWidgetToken, widgetData } from './_widget.mjs';

const PROJECT = 'grate-apex';
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
const FIELDS = ['username', 'displayName', 'avatar_url', 'photo', 'discoverable', 'preferences.privacy_preferences.discoverable'];
let cache = null; // { at, list: Promise }

async function readDirectory(token) {
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  const base = emulator ? `http://${emulator}/v1/${DB}` : `https://firestore.googleapis.com/v1/${DB}`;
  const mask = FIELDS.map((field) => `mask.fieldPaths=${encodeURIComponent(field)}`).join('&');
  const out = [];
  let pageToken = '';
  do {
    const response = await fetch(`${base}/users?pageSize=300&${mask}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`, {
      headers: { authorization: `Bearer ${emulator ? 'owner' : token}` },
    });
    if (!response.ok) throw new Error(`Could not read accounts (${response.status}).`);
    const page = await response.json();
    for (const item of page.documents ?? []) {
      const data = plain({ mapValue: { fields: item.fields ?? {} } }) ?? {};
      if (!data.username && !data.displayName) continue;
      // "Let students find me" turned off: not sent at all (2026-11-10 audit; the app used to
      // receive them and only hide them). Friends still find them through the app's own lookups.
      const discoverable = data.discoverable !== false && data.preferences?.privacy_preferences?.discoverable !== false;
      if (!discoverable) continue;
      out.push({ id: idOf(item), username: data.username ?? null, displayName: data.displayName ?? null, avatar_url: data.avatar_url ?? data.photo ?? null, discoverable });
    }
    pageToken = page.nextPageToken ?? '';
  } while (pageToken && out.length < 5000);
  return out;
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method === 'GET' && req.query?.widget) {
    const [status, body] = await widgetData(String(req.query.widget), String(req.query.day ?? ''));
    return res.status(status).json(body);
  }
  const widgetToken = req.method === 'POST';
  if (req.method !== 'GET' && !widgetToken) return res.status(405).json({ error: 'GET only.' });
  const account = serviceAccount();
  if (!account && !process.env.FIRESTORE_EMULATOR_HOST) return res.status(503).json({ error: 'Not set up.', code: 'not-configured' });
  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  let uid = '';
  try {
    uid = String((await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT })).payload.sub ?? '');
  } catch {
    return res.status(401).json({ error: 'Please sign in again.', code: 'auth' });
  }
  if (widgetToken) {
    if (req.body?.action !== 'widget-token' || !uid) return res.status(400).json({ error: 'Unknown action.' });
    try {
      return res.status(200).json({ token: await createWidgetToken(uid) });
    } catch (error) {
      console.error('Widget token failed:', error);
      return res.status(502).json({ error: 'Could not connect the widget.', code: 'upstream' });
    }
  }
  if (!cache || Date.now() - cache.at > KEEP_MS) {
    const entry = { at: Date.now() };
    const build = () => (account ? adminToken(account) : Promise.resolve('')).then(readDirectory);
    const home = alertsHomeAccount();
    entry.list = learnerDirectory({ db: home ? restAdmin(home).db : null, build }).then((found) => {
      entry.at = found.at;
      return found.list;
    });
    cache = entry;
    entry.list.catch(() => { if (cache === entry) cache = null; });
  }
  try {
    return res.status(200).json({ learners: await cache.list });
  } catch (error) {
    console.error('Learner directory failed:', error);
    return res.status(502).json({ error: 'Could not read accounts.', code: 'upstream' });
  }
}
