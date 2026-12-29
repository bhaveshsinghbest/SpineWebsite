# Deploying: Vercel (website) + Render (API) + Neon (database)

```
Browser ──https──▶ Vercel ─┬─ static files (JS, CSS, images, favicons) from Vercel's CDN
                           ├─ pages ─▶ Vercel Function api/website.mjs (Angular SSR, Singapore)
                           │              └─ data while rendering ─▶ Render API (API_INTERNAL_URL)
                           └─ /api, /uploads, /sitemap.xml, /robots.txt, /llms.txt ─▶ Render API (vercel.json rewrites)
Render API (Node/Express, Singapore) ─▶ Neon PostgreSQL (Singapore)
                                     └─▶ /var/data/uploads (Render persistent disk)
```

The browser only ever talks to the website's address. Vercel forwards the API paths to Render, so:
- the admin session cookie stays first-party (`SameSite=Strict`);
- no CORS is needed;
- uploaded images keep their `/uploads/...` URLs.

| Part | Where | Configured by |
|---|---|---|
| Website (Angular SSR) | Vercel project, Root Directory `frontend` | `frontend/vercel.json`, `frontend/api/website.mjs` |
| API | Render Web Service | Build `npm run render:build`, Start `node scripts/render-start.mjs` |
| Database | Neon | `DATABASE_URL` on Render only |
| Uploaded files | Render persistent disk at `/var/data` | `UPLOAD_DIR=/var/data/uploads` |

## Environment variables

**Render (API)**

| Name | Value |
|---|---|
| `NODE_VERSION` | `24` |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Neon connection string (connection pooling off) |
| `DATABASE_SSL` | `true` |
| `PUBLIC_SITE_URL` | The website address on Vercel, e.g. `https://spine-advisory.vercel.app`. It is used in the sitemap, canonical links and emails. |
| `INTERNAL_API_KEY` | Long random text, the same value as on Vercel |
| `UPLOAD_DIR` | `/var/data/uploads` (needs the disk) |
| `VISITOR_HASH_SECRET` | Long random text (keep the existing value) |
| `NOTIFY_ENQUIRIES_TO`, `NOTIFY_APPLICATIONS_TO`, `SMTP_*`, `MAIL_FROM` | As before |

Notes:
- Don't set `PORT`; Render sets it.
- `TRUST_PROXY` is set to `2` by `render-start.mjs`, covering Vercel's proxy and Render's. Override it with `API_TRUST_PROXY` only if the Audit Log shows a proxy address.
- `NG_ALLOWED_HOSTS` and `API_INTERNAL_URL` are no longer needed on Render.

**Vercel (website)**: Production and Preview

| Name | Value |
|---|---|
| `API_INTERNAL_URL` | The Render API address, e.g. `https://spine-advisory.onrender.com` |
| `INTERNAL_API_KEY` | The same value as on Render |
| `NG_ALLOWED_HOSTS` | Only for a custom domain: `spineadvisory.com,www.spineadvisory.com`. Vercel's own addresses are allowed automatically. |

Generate random values with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

The Render API address also appears in `frontend/vercel.json`, once in each forwarding rule. The build stops with a message if it is still the placeholder `RENDER-API-HOST`.

## Moving from the old single Render service

The old setup ran the website and the API in one Render service. The steps below keep that service and its disk, Neon database and settings: it becomes the API, and the website moves to Vercel. Nothing is deleted until the new website has been checked.

### 1. Back up the database

1. Run the backup on your computer. It needs PostgreSQL 17 or later client tools.

   ```powershell
   & "C:\Program Files\PostgreSQL\18\bin\pg_dump.exe" -Fc --no-owner -d "<Neon connection string>" -f spine-advisory-neon-YYYY-MM-DD.dump
   & "C:\Program Files\PostgreSQL\18\bin\pg_restore.exe" --list spine-advisory-neon-YYYY-MM-DD.dump | Select-Object -First 5   # check it reads
   ```

2. In Neon, also create a branch named `before-vercel-migration` (Branches → New branch). This is an instant copy you can restore from.
3. Optionally, download the uploaded files from the Admin Panel media library. Render also keeps daily disk snapshots.

### 2. Create the Vercel project from a branch (production is untouched)

1. In `frontend/vercel.json`, replace `RENDER-API-HOST` with the Render service's host name. Commit to a branch, not `main`, and push it. Render deploys only `main`, so the live site does not change.
2. On vercel.com, click **Add New → Project** and import the GitHub repository.
   - Set **Root Directory** to `frontend`.
   - Leave **Framework Preset** as *Other*. `vercel.json` sets the build.
3. Add the Vercel variables above for Production and Preview. Deploy.
4. Open the branch's preview address. Vercel forwards `/api` to the old service, which still serves the API, so the preview works fully. Run the checks in **Verify** below.

### 3. Switch over

1. On Render, open the service → **Environment**. Set `PUBLIC_SITE_URL` to the Vercel production address, add `INTERNAL_API_KEY`, and remove `NG_ALLOWED_HOSTS`. Save.
2. Merge the branch into `main` and push.
   - Render rebuilds the service as API-only.
   - Vercel deploys the production website.
3. Run **Verify** again on the Vercel production address.

### 4. Clean up (only after Verify passes)

- The Render service's address now answers API requests only. Its home page returns *Not found*, because the website lives on Vercel.
- Keep the Render service, its disk and the Neon project. They are the API, the uploads and the data.
- Delete the Neon branch `before-vercel-migration` after a week or two, once nothing needs restoring.
- Update bookmarks and any links that pointed at the old `onrender.com` website address.

## Verify

1. **Pages**: Home, About → Team, Services, Sectors, Projects, Careers and Contact all load. A missing page shows the 404 page. An old URL such as `/industries/manufacturing/` redirects.
2. **SEO files**: `/sitemap.xml` and `/robots.txt` load and list the Vercel address.
3. **Admin**:
   1. Sign in at `/admin/login`. Open Dashboard, Projects, Website Content and Enquiries.
   2. Change a text and check it appears on the website.
4. **Uploads**:
   1. Upload an image of about 6–8 MB in Website Content → Media library.
   2. Send a test job application with a 4–5 MB PDF.
   3. Open the image's `/uploads/...` link. Delete both afterwards.
5. **Forms**: send a test enquiry from Contact. It must appear under Enquiry Management. Delete it afterwards.
6. **Visitor IP**: sign out and try one wrong password. Then sign in and open the Audit Log. The *Failed sign-in* entry must show your public IP. If it shows a `10.x`, `172.x` or `100.x` address, set `API_TRUST_PROXY=3` on Render and repeat.
7. **Logout** returns you to the sign-in page.

## Rollback

- **Website problem:** on Render, deploy the last commit before the switch (Manual Deploy → *Deploy a specific commit*). Its `package.json` and `render-start.mjs` bring back the old single service with the website, and the build and start commands stay the same. Then set `PUBLIC_SITE_URL` and `NG_ALLOWED_HOSTS` back to the old `onrender.com` address.
- **Database problem:** restore Neon from the `before-vercel-migration` branch, or run `pg_restore --clean --no-owner -d "<connection string>" <dump file>`.

## Updating the site later

Push to `main`. Vercel rebuilds the website and Render rebuilds the API. On start, Render applies migrations and any pending content revisions (`npm run db:seed`), then switches over when `/api/health` responds.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Vercel build: `vercel.json still contains RENDER-API-HOST` | Put the Render host name into `frontend/vercel.json`. |
| Vercel build: `API_INTERNAL_URL is not set` | Add it under Vercel → Settings → Environment Variables (Production and Preview), then redeploy. |
| Page shows *"URL with hostname … is not allowed"* | A custom domain is not in `NG_ALLOWED_HOSTS` on Vercel. |
| Pages show *"The service is temporarily unavailable"* or `ROUTER_EXTERNAL_TARGET_ERROR` | The Render API is down or waking up (Free plan sleeps; the first request can take about a minute). Check Render → Logs and `/api/health`. |
| Signing in does nothing | Open the site on its Vercel address, not the `onrender.com` one. The session belongs to the website's address. |
| Sitemap or emails show the old address | `PUBLIC_SITE_URL` on Render is still the old value. |
| `[render-start] Database preparation failed` | Read the lines above it; usually `DATABASE_URL`. |
| Lost admin password and no email set up | Render Shell: `npm --prefix backend run admin:create -- --username admin` prints a new password. |
