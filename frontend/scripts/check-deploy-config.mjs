// Runs before the Vercel build (vercel.json buildCommand). Stops the deployment with a clear message when the
// server-rendering settings are missing, or when vercel.json forwards /api to a different Render address than
// API_INTERNAL_URL (e.g. after the Render service was recreated under a new name and only one was updated).
import { readFileSync } from 'node:fs';

const problems = [];
const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const apiHosts = new Set(
  (config.rewrites ?? []).map((r) => r.destination).filter((d) => /^https?:\/\//.test(d)).map((d) => new URL(d).host),
);
if (apiHosts.size !== 1) {
  problems.push(`vercel.json must forward /api, /uploads and the SEO files to one Render address; found: ${[...apiHosts].join(', ') || 'none'}.`);
}
if (process.env.VERCEL) {
  const internal = process.env.API_INTERNAL_URL;
  if (!internal) {
    problems.push('API_INTERNAL_URL is not set in Vercel → Settings → Environment Variables (the Render API address, https://…onrender.com).');
  } else if (apiHosts.size === 1 && !apiHosts.has(new URL(internal).host)) {
    problems.push(`API_INTERNAL_URL (${new URL(internal).host}) and the forwarding rules in vercel.json (${[...apiHosts][0]}) point at different Render services. Make them the same.`);
  }
}
if (problems.length) {
  console.error(`Deployment configuration is incomplete:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Deployment configuration OK.');
