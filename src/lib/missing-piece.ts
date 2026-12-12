// Why a page piece (a chunk such as index-<hash>.js) still failed to load after the app had already
// fetched the newest version once (data/app-update.ts recoverFromMissingPiece). Crash reports from
// 2026-12-08 to 12-11 were mostly this, on phones with a weak or dropped connection: the piece was on the
// server, the phone could not download it. Those are not bugs, so they are not emailed; the learner is
// told to check the connection instead. Only a piece the server really no longer has is reported.
export type MissingPieceCause = 'connection' | 'loads-now' | 'missing';

type Fetcher = (url: string, init: RequestInit) => Promise<{ ok: boolean; status: number }>;

/** The script address named in "Loading module <url> failed." (or the like), if there is one. */
export function missingPieceAddress(error: unknown): string | null {
  const text = String((error as { message?: unknown } | null)?.message ?? error ?? '');
  return /((?:https?:\/\/[^\s'"()]+)?\/[^\s'"()]+\.js)\b/.exec(text)?.[1] ?? null;
}

export async function missingPieceCause(
  error: unknown,
  options: { fetcher?: Fetcher; online?: boolean; timeoutMs?: number } = {},
): Promise<MissingPieceCause> {
  const online = options.online ?? (typeof navigator === 'undefined' ? true : navigator.onLine !== false);
  if (!online) return 'connection';
  const fetcher = options.fetcher ?? ((url, init) => fetch(url, init));
  const address = missingPieceAddress(error) ?? '/';
  // A fresh address, so neither the browser nor the app's service worker answers with a saved copy.
  const probe = `${address}${address.includes('?') ? '&' : '?'}check=${Date.now()}`;
  try {
    const reply = await Promise.race([
      fetcher(probe, { cache: 'no-store', credentials: 'same-origin' }),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), options.timeoutMs ?? 10_000)),
    ]);
    if (!reply) return 'connection';
    if (reply.ok) return 'loads-now';
    return 'missing';
  } catch {
    // The download itself failed: no connection, or one too weak to finish.
    return 'connection';
  }
}
