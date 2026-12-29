// Vercel Function that serves the website: the Angular SSR Express server (src/server.ts, built by `ng build`).
// vercel.json sends every request that is not a static file and not forwarded to the Render API here, so the
// server's own behaviour is kept unchanged: security headers, legacy-URL and trailing-slash redirects, SSR.
import { reqHandler } from '../dist/frontend/server/server.mjs';

const SELF = '/api/website';

export default function handler(req, res) {
  // The rewrite also passes the original path as ?__path=…, in case the platform hands the function its own
  // path instead of the visitor's. Restore the visitor's URL and never let __path reach the Express server.
  const url = new URL(req.url, 'http://localhost');
  if (url.searchParams.has('__path')) {
    const path = url.pathname === SELF || url.pathname.startsWith(`${SELF}/`)
      ? `/${(url.searchParams.get('__path') ?? '').replace(/^\/+/, '')}`
      : url.pathname;
    url.searchParams.delete('__path');
    const query = url.searchParams.toString();
    req.url = `${path}${query ? `?${query}` : ''}`;
  }
  return reqHandler(req, res);
}
