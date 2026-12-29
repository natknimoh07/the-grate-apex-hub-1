// Puts back together past questions that were imported as one True/False question per option
// (owner, 2026-12-29: "the same question multiple times but with one option each time").
// A run of True/False questions with the same stem becomes one question:
//   an "EXCEPT" stem with one exception  → one multiple-choice question;
//   anything else                        → one "select all that are true" question (`as` = the right options).
// Then it points the lesson indexes and past facts at the new ids. Safe to run again, and run it
// after any importer that adds True/False statements. Afterwards rerun past-questions-by-lesson.mjs,
// learning-index.mjs and build-battle-bank.mjs.
//
// Usage: node scripts/merge-split-statements.mjs
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const qid = (text) => createHash('sha256').update(text).digest('hex').slice(0, 6);
const isTF = (q) => q.o?.length === 2 && q.o[0] === 'True' && q.o[1] === 'False';

/** The stem and the one statement of a split question, or null. */
function split(q) {
  if (!isTF(q)) return null;
  const para = q.q.match(/^([\s\S]*)\n\s*\n\s*(?:\(([A-J])\)\s*|Statement:\s*)([\s\S]*)$/);
  if (para) return { stem: para[1].trim(), statement: para[3].trim(), letter: para[2] };
  const at = q.q.indexOf(': ');
  if (at < 0) return null;
  const stem = q.q.slice(0, at).trim();
  // "True or False: …" lines are separate questions, not one stem.
  if (/^true or false$/i.test(stem)) return null;
  return { stem, statement: q.q.slice(at + 2).trim() };
}

/** Original questions have five options: a longer run under one stem is two or more questions. */
function chunks(parts) {
  const out = [[]];
  for (const part of parts) {
    if (part.letter === 'A' && out.at(-1).length) out.push([]);
    out.at(-1).push(part);
  }
  return out.flatMap((group) => (group.length <= 6 ? [group] : Array.from({ length: Math.ceil(group.length / 5) }, (_, i) => group.slice(i * 5, i * 5 + 5))));
}

function explanation(group) {
  const given = group.filter((part) => part.q.e?.trim());
  if (!given.length) return '';
  const unique = [...new Set(given.map((part) => part.q.e.trim()))];
  // One note said for every option stands as it is; otherwise each note names its option.
  if (unique.length === 1 && given.length === group.length) return unique[0];
  return given.map((part) => `• ${part.statement}: ${part.q.e.trim()}`).join('\n');
}

function merge(group) {
  const except = /\(Stem was an EXCEPT/i.test(group[0].stem);
  const stem = group[0].stem.replace(/^\(Stem was [^)]*\)\s*/i, '').trim();
  const options = group.map((part) => part.statement);
  const right = group.flatMap((part, i) => (part.q.a === 0 ? [i] : []));
  const wrong = group.flatMap((part, i) => (part.q.a === 1 ? [i] : []));
  const topics = group.map((part) => part.q.tp);
  const tp = [...topics].sort((a, b) => topics.filter((t) => t === b).length - topics.filter((t) => t === a).length)[0];
  const base = { ...group[0].q };
  delete base.as;
  let prompt;
  let answer;
  let all;
  if (except && wrong.length === 1) {
    prompt = /\bexcept\b/i.test(stem) ? stem : `${stem.replace(/[\s,:;.]+$/, '')} EXCEPT:`;
    answer = wrong[0];
  } else {
    prompt = `${stem}\n\n${except ? 'Select all that fit.' : 'Select all that are true.'}`;
    if (!right.length) options.push('None of these');
    all = right.length ? right : [options.length - 1];
    answer = all[0];
  }
  return { ...base, id: qid(`${prompt}|${options.join('|')}`), q: prompt, o: options, a: answer, ...(all ? { as: all } : {}), e: explanation(group), ...(tp ? { tp } : {}) };
}

const renamed = new Map();
let before = 0;
let after = 0;
for (const file of readdirSync('public/curriculum').filter((name) => name.endsWith('.json'))) {
  const path = join('public/curriculum', file);
  const source = readFileSync(path, 'utf8');
  const bank = JSON.parse(source);
  let changed = false;
  for (const set of bank.sets) {
    const out = [];
    const qs = set.questions;
    for (let i = 0; i < qs.length; ) {
      const first = split(qs[i]);
      let j = i + 1;
      const run = first ? [{ q: qs[i], ...first }] : [];
      while (first && j < qs.length) {
        const next = split(qs[j]);
        if (!next || next.stem !== first.stem || qs[j].img !== qs[i].img) break;
        run.push({ q: qs[j], ...next });
        j++;
      }
      // A statement typed twice is one option.
      const seen = new Set();
      const once = run.filter((part) => !seen.has(part.statement) && seen.add(part.statement));
      if (run.length < 2) {
        out.push(qs[i]);
        i++;
        continue;
      }
      for (const group of chunks(once)) {
        if (group.length < 2) {
          out.push(group[0].q);
          continue;
        }
        const merged = merge(group);
        for (const part of run) if (group.some((kept) => kept.statement === part.statement)) renamed.set(part.q.id, merged.id);
        before += group.length;
        after++;
        out.push(merged);
        changed = true;
      }
      i = j;
    }
    // The same question twice in one paper is asked once.
    set.questions = out.filter((q, i) => out.findIndex((other) => other.id === q.id) === i);
  }
  // Written the way the file was (some banks are indented).
  const indent = source.match(/^\{\r?\n( +)/)?.[1].length;
  if (changed) writeFileSync(path, `${JSON.stringify(bank, null, indent)}${source.endsWith('\n') ? '\n' : ''}`);
}

// Lists of question ids kept in the source ('id id id') follow the new ids.
const lists = ['src/data/past-question-lessons.ts', ...readdirSync('src/data/past-facts').filter((name) => !name.startsWith('hb1')).map((name) => join('src/data/past-facts', name))];
for (const path of lists) {
  const text = readFileSync(path, 'utf8');
  const next = text.replace(/'([0-9a-z]{4,10}(?: [0-9a-z]{4,10})*)'/g, (whole, ids) => {
    const parts = ids.split(' ');
    return parts.some((id) => renamed.has(id)) ? `'${[...new Set(parts.map((id) => renamed.get(id) ?? id))].join(' ')}'` : whole;
  });
  if (next !== text) writeFileSync(path, next);
}
console.log(`${before} True/False pieces became ${after} questions.`);
