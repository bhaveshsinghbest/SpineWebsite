// Runs before the Vercel build (vercel.json buildCommand). Stops the deployment with a clear message when the
// Render API address in vercel.json is still the placeholder or the server-rendering settings are missing.
import { readFileSync } from 'node:fs';

const problems = [];
const config = readFileSync(new URL('../vercel.json', import.meta.url), 'utf8');
if (config.includes('RENDER-API-HOST')) {
  problems.push('vercel.json still contains RENDER-API-HOST: replace it with the Render API host name (e.g. spine-advisory-api.onrender.com).');
}
if (process.env.VERCEL && !process.env.API_INTERNAL_URL) {
  problems.push('API_INTERNAL_URL is not set in Vercel → Settings → Environment Variables (the Render API address, https://…onrender.com).');
}
if (problems.length) {
  console.error(`Deployment configuration is incomplete:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Deployment configuration OK.');
