// The owner's private "export this quiz as a PDF" (see components/learning/owner-pdf-export).
// This file only decides who the owner is and writes the printable page.

import { correctAnswerText, type Question, stableShuffle } from '@/data/questions';

// SHA-256 of the owner's sign-in email (trimmed, lower case), so the address itself is not
// in the code. An empty list means nobody can export. Make one with:
//   node -e "console.log(require('crypto').createHash('sha256').update('you@example.com').digest('hex'))"
export const OWNER_EMAIL_HASHES: readonly string[] = ['1ff7ef11f1e6f84540e631c7496c25f7a626f07c977008c511b053746ecd0646'];

export async function isExportOwner(email: string | null | undefined, hashes: readonly string[] = OWNER_EMAIL_HASHES) {
  if (!email || hashes.length === 0 || !globalThis.crypto?.subtle) return false;
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(email.trim().toLowerCase()));
  const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  return hashes.includes(hex);
}

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const letter = (index: number) => String.fromCharCode(65 + index);

type Printed = { body: string; answer: string };

// Options are shuffled (the same way every time), so the key is not "always A".
function printQuestion(question: Question): Printed {
  const list = (items: string[], type: 'A' | '1') => `<ol type="${type}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`;
  const seed = `${question.id}:pdf`;
  switch (question.type) {
    case 'choice':
    case 'multi': {
      const fixed = question.type === 'choice' && question.fixedOrder;
      const order = fixed ? question.options.map((_, i) => i) : stableShuffle(question.options.length, seed);
      const right = question.type === 'choice' ? [question.answer] : question.answers;
      const answer = order.flatMap((original, shown) => (right.includes(original) ? [`${letter(shown)}. ${question.options[original]}`] : [])).join('; ');
      return { body: (question.type === 'multi' ? '<p class="hint">Select all that apply.</p>' : '') + list(order.map((i) => question.options[i]), 'A'), answer };
    }
    case 'order':
      return { body: '<p class="hint">Put in order.</p>' + list(stableShuffle(question.items.length, seed).map((i) => question.items[i]), 'A'), answer: question.items.join(' → ') };
    case 'match': {
      const rights = stableShuffle(question.pairs.length, seed).map((i) => question.pairs[i].right);
      return {
        body: '<p class="hint">Match each number to a letter.</p>' + list(question.pairs.map((pair) => pair.left), '1') + list(rights, 'A'),
        answer: question.pairs.map((pair) => `${pair.left} — ${pair.right}`).join('; '),
      };
    }
    case 'type':
      return { body: '<p class="blank">Answer: ______________________</p>', answer: correctAnswerText(question) };
  }
}

/** The whole quiz as a page ready to print: the questions first, then the answers. */
export function quizExportHtml(questions: readonly Question[], title: string, pictureUri: (question: Question) => string | null = () => null) {
  const printed = questions.map(printQuestion);
  const body = questions
    .map((question, i) => {
      const uri = question.image ? pictureUri(question) : null;
      const picture = uri
        ? `<img src="${escapeHtml(uri)}" alt="">` + (question.imageCredit ? `<p class="hint">${escapeHtml(`${question.imageCredit.author}, ${question.imageCredit.license}, ${question.imageCredit.sourceUrl}`)}</p>` : '')
        : question.figure
          ? '<p class="hint">(This question uses a labelled diagram, shown only in the app.)</p>'
          : '';
      return `<section><p class="prompt">${i + 1}. ${escapeHtml(question.prompt)}</p>${picture}${printed[i].body}</section>`;
    })
    .join('');
  const key = questions
    .map((question, i) => `<section><p><b>${i + 1}.</b> ${escapeHtml(printed[i].answer)}</p>${question.explanation ? `<p class="why">${escapeHtml(question.explanation)}</p>` : ''}</section>`)
    .join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>
@page { margin: 16mm; }
body { font: 11pt/1.45 system-ui, sans-serif; color: #000; background: #fff; margin: 0; }
h1 { font-size: 16pt; margin: 0 0 2mm; } h2 { font-size: 13pt; break-before: page; }
section { break-inside: avoid; margin: 0 0 4mm; } p { margin: 0 0 1mm; } ol { margin: 0 0 1mm; }
.prompt { font-weight: 600; white-space: pre-wrap; } .hint, .why { color: #444; font-size: 9.5pt; }
img { max-width: 100%; max-height: 80mm; display: block; margin: 2mm 0; }
</style></head><body><h1>${escapeHtml(title)}</h1><p class="hint">${questions.length} question${questions.length === 1 ? '' : 's'}</p>${body}<h2>Answers</h2>${key}</body></html>`;
}
