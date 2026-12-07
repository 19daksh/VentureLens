/**
 * Centralized API & WebSocket URL builder.
 *
 * - In unified deployments (AI Studio / Express serving dist), VITE_API_URL is unset
 *   so requests stay same-origin (`/api/...` and `ws(s)://window.location.host/api/...`).
 * - In split deployments (Netlify static frontend + dedicated Express/WS backend),
 *   set VITE_API_URL="https://api.yourdomain.com" in Netlify environment variables.
 */

const rawBase = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export function getApiBaseUrl(): string {
  return rawBase;
}

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return rawBase ? `${rawBase}${normalizedPath}` : normalizedPath;
}

export function getVoiceWsUrl(params: URLSearchParams): string {
  if (rawBase && /^https?:\/\//i.test(rawBase)) {
    const wsBase = rawBase.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
    return `${wsBase}/api/advisor/voice-ws?${params.toString()}`;
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const host = window.location.host;
  return `${protocol}//${host}/api/advisor/voice-ws?${params.toString()}`;
}
