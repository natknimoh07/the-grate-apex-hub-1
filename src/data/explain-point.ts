// "Explain it simply" under each "Asked in past papers" statement (owner, 2026-12-29). Pure, for tests.

/** A statement as plain words: it may carry reading markup or escaped characters. */
export const plainPoint = (point: string) =>
  point
    .replace(/<\/?[a-z]+>/gi, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .trim();

/** What Ask AI is asked. The server keeps 1,000 characters, so the point goes last. */
export const explainPointQuestion = (point: string) =>
  `Explain this past exam point simply and fully, from the basics: what each hard word means, then why it is true. “${plainPoint(point)}”`;
