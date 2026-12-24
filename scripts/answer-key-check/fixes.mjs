// The answer-key check (owner, 2026-12-23): every past question was answered
// again without seeing its key, and every difference was looked at. Clear
// errors are corrected here, by question id, each with a "Note on this
// question:" so learners see what the paper marked and why it was changed.
// Questions where two answers can be defended are NOT changed: they are
// listed in docs/answer-key-check.md for the owner and the lecturers.
//
//   a     the right option          add    a missing right option (added last, and keyed)
//   q,o,e new wording               note   added to the explanation
//   tp    past-question topic       remove the question cannot be answered
//
// Run: node scripts/answer-key-check/fixes.mjs   (idempotent)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const NOTE = 'Note on this question: ';
const dir = new URL('./', import.meta.url);

export async function allFixes() {
  const out = {};
  for (const name of readdirSync(dir).filter((n) => /^fixes-.+\.mjs$/.test(n)).sort()) {
    const { FIXES } = await import(new URL(name, dir));
    for (const [bank, list] of Object.entries(FIXES)) (out[bank] ??= []).push(...list);
  }
  return out;
}

if (process.argv[1]?.endsWith('answer-key-check/fixes.mjs')) {
  let changed = 0;
  for (const [bank, list] of Object.entries(await allFixes())) {
    const path = new URL(`../../public/curriculum/${bank}.json`, import.meta.url);
    const text = readFileSync(path, 'utf8');
    const data = JSON.parse(text);
    for (const fix of list) {
      const copies = data.sets.flatMap((s) => s.questions.filter((q) => q.id === fix.id));
      if (!copies.length && !fix.remove) throw new Error(`${bank}: no question ${fix.id}`);
      if (fix.remove) {
        for (const set of data.sets) set.questions = set.questions.filter((q) => q.id !== fix.id);
        changed += copies.length;
        continue;
      }
      for (const q of copies) {
        const before = JSON.stringify(q);
        if (fix.q !== undefined) q.q = fix.q;
        for (const [i, text] of Object.entries(fix.o ?? {})) q.o[Number(i)] = text;
        if (fix.add && !q.o.includes(fix.add)) q.o.push(fix.add);
        if (fix.add) q.a = q.o.indexOf(fix.add);
        if (fix.a !== undefined) q.a = fix.a;
        if (fix.e !== undefined) q.e = fix.e;
        if (fix.note && !(q.e ?? '').includes(fix.note)) q.e = `${q.e ? `${q.e.trim()} ` : ''}${NOTE}${fix.note}`;
        if (fix.tp) q.tp = fix.tp;
        if (JSON.stringify(q) !== before) changed++;
      }
    }
    // Keep the bank's own layout (one is spread over lines), so changes stay readable.
    const spread = bank === 'hb2-biochemistry';
    writeFileSync(path, JSON.stringify(data, null, spread ? 2 : undefined) + (text.endsWith('\n') ? '\n' : ''));
  }
  console.log(`Answer-key fixes applied (${changed} questions changed).`);
}
