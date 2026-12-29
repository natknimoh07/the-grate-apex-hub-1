// "Explain with AI" on a question with options answers in lines (EXPLAIN_RULES in api/ai.mjs):
//   ✓ <right option>: why it is right
//   ✕ <wrong option>: why it is wrong      (one for every other option)
//   Memory tip: …
// This turns them into blocks to draw. Pure; anything else gives null and is shown as plain text.

export type ExplainBlock = { kind: 'right' | 'wrong' | 'tip' | 'note'; option?: string; text: string };

const bare = (value: string) => value.replace(/\*\*|__/g, '').trim();
const same = (value: string) => bare(value).toLowerCase().replace(/[.“”"']/g, '').trim();

/** Splits "option: reason". The options are known, so a colon inside one does not cut it short. */
function splitOption(line: string, options: readonly string[]): { option: string; text: string } | null {
  const known = [...options].sort((a, b) => b.length - a.length).find((option) => line.toLowerCase().startsWith(option.trim().toLowerCase()));
  if (known) {
    const rest = line.slice(known.trim().length).replace(/^[\s.]*[:–—-]\s*/, '').trim();
    if (rest) return { option: known.trim(), text: rest };
  }
  const colon = line.indexOf(': ');
  return colon > 0 ? { option: line.slice(0, colon).trim(), text: line.slice(colon + 2).trim() } : null;
}

export function explainBlocks(answer: string, options: readonly string[] = []): ExplainBlock[] | null {
  const blocks: ExplainBlock[] = [];
  for (const raw of answer.split('\n')) {
    const line = bare(raw.replace(/^\s*[-*•]\s+/, ''));
    if (!line) continue;
    const mark = /^(✓|✔|✅|✕|✗|✖|❌|×)\uFE0F?\s*(.+)$/u.exec(line);
    if (mark) {
      const parts = splitOption(mark[2], options);
      if (!parts) return null;
      blocks.push({ kind: '✓✔✅'.includes(mark[1]) ? 'right' : 'wrong', ...parts });
      continue;
    }
    const tip = /^memory tip:?\s*(.+)$/i.exec(line);
    if (tip) blocks.push({ kind: 'tip', text: tip[1] });
    else if (blocks.length && blocks[blocks.length - 1].kind !== 'tip') blocks[blocks.length - 1].text += ` ${line}`;
    else blocks.push({ kind: 'note', text: line });
  }
  return blocks.some((block) => block.kind === 'right') && blocks.some((block) => block.kind === 'wrong') ? blocks : null;
}

export const isPicked = (option: string | undefined, picked: string | null | undefined) => Boolean(option && picked && same(option) === same(picked));
