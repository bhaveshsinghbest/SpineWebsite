// Starts the API on Render (see docs/DEPLOY.md). The website runs on Vercel and forwards /api, /uploads and the
// SEO files (sitemap, robots, llms) here, so the browser only ever talks to the website's address.
// Before starting, it prepares the database: applies migrations, applies pending content revisions and, on a new
// empty database, loads the website content and creates the admin (npm run db:seed, safe on every start). This
// works on every Render plan, including Free, which has no Shell or Pre-Deploy Command.
import { spawn, spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const backend = join(dirname(fileURLToPath(import.meta.url)), '..', 'backend');

console.log('[render-start] Preparing the database (migrations, content revisions, first-time content)…');
const setupOpts = { cwd: backend, stdio: 'inherit' };
const setup = process.platform === 'win32'
  ? spawnSync('npm run db:seed', { ...setupOpts, shell: true }) // npm is a .cmd on Windows (local testing)
  : spawnSync('npm', ['run', 'db:seed'], setupOpts);
if (setup.status !== 0) {
  console.error(`[render-start] Database preparation failed (${setup.error?.message ?? `exit code ${setup.status}`}); not starting.`);
  process.exit(1);
}

const api = spawn(process.execPath, ['dist/server.js'], {
  cwd: backend,
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: process.env.PORT || '4000',
    // Requests arrive through Vercel's proxy (which sets X-Forwarded-For to the visitor's IP) and then Render's
    // proxy, so the visitor is two hops away. Override with API_TRUST_PROXY if the Audit Log shows a proxy address.
    TRUST_PROXY: process.env.API_TRUST_PROXY || '2',
  },
});
api.on('exit', (code, signal) => {
  console.error(`[render-start] API stopped (${signal ?? `exit code ${code}`}).`);
  process.exit(code ?? 1);
});
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => api.kill(sig));
