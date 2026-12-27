/**
 * `fetch` avec délai maximum, réponse JSON comprise.
 * Échoue si le réseau est absent, trop lent, ou si le serveur renvoie une erreur HTTP.
 */
export async function fetchJson<T>(
  url: string,
  timeoutMs: number,
  options?: RequestInit,
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
