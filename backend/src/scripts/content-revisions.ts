// One-time content revisions for databases seeded before a content change. `npm run db:seed` (run on every
// Render start) applies each pending revision once, in a transaction, and records it in site_content under
// `contentRevisions`; a freshly seeded database already has the current content and only records them.
// Revisions update the website content in place (by slug or name). They never touch enquiries,
// applications, the audit log, media or administrator accounts.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { and, eq, inArray, isNull, ne, sql } from 'drizzle-orm';
import { db } from '../config/db.ts';
import * as s from '../models/schema.ts';

const SEEDS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../database/seeds');
const load = async (file: string): Promise<any> => import(pathToFileURL(path.join(SEEDS, 'content', file)).href);
const REVISIONS_KEY = 'contentRevisions';

type Tx = Parameters<Parameters<ReturnType<typeof db>['transaction']>[0]>[0];
interface Revision { id: string; summary: string; run: (tx: Tx) => Promise<void> }

async function upsertBlock(tx: Tx, key: string, data: unknown) {
  await tx.insert(s.siteContent).values({ key, data }).onConflictDoUpdate({ target: s.siteContent.key, set: { data, updatedAt: new Date() } });
}

async function readBlock<T>(tx: Tx, key: string): Promise<T | undefined> {
  const [row] = await tx.select({ data: s.siteContent.data }).from(s.siteContent).where(eq(s.siteContent.key, key));
  return row?.data as T | undefined;
}

/** Strip the trailing slash and fragment so /a/b/, /a/b and /a/b/#x compare equal. */
const bare = (p: string) => p.split('#')[0].replace(/\/+$/, '') || '/';

/**
 * Company profile update (December 2026): contact details and offices, headline figures, Why Choose Us,
 * company overview, services (one Project Management service; IT refocused on Digital Infrastructure),
 * Sectors replacing Industries and Strategic Pillars, team, government clients first, empanelments,
 * National Footprint, key projects, hidden Testimonials / News / Association, and redirects for every moved page.
 */
const companyProfile2026: Revision = {
  id: '2026-12-company-profile',
  summary: 'Website content updated to the official company profile',
  async run(tx) {
    const site = await load('site.ts');
    const { practices } = await load('practices.ts');
    const { sectors } = await load('sectors.ts');
    const { legacyRedirects, restructureRedirects } = await load('redirects.ts');
    const { projects } = await load('projects.ts');

    // ---- Company details and content blocks ----
    const company = (await readBlock<Record<string, unknown>>(tx, 'company')) ?? {};
    const { formEndpoint: _f, careersEndpoint: _c, ...seedCompany } = site.company;
    await upsertBlock(tx, 'company', {
      ...seedCompany, ...company,
      tagline: seedCompany.tagline, description: seedCompany.description,
      phoneLandline: seedCompany.phoneLandline, phoneLandlineHref: seedCompany.phoneLandlineHref,
      phoneMobile: '', phoneMobileHref: '',
    });
    for (const key of ['overview', 'whyChoose', 'stats', 'empanelments', 'footprint', 'visibility'] as const) await upsertBlock(tx, key, site[key]);

    const careers = await readBlock<{ departments?: string[] }>(tx, 'careerOptions');
    if (careers?.departments?.includes('Information Technology')) {
      await upsertBlock(tx, 'careerOptions', { ...careers, departments: careers.departments.map((d) => (d === 'Information Technology' ? 'Digital Infrastructure' : d)) });
    }

    // ---- Offices: corporate office (New Delhi) and Mumbai branch office ----
    await tx.delete(s.offices);
    await tx.insert(s.offices).values(site.offices.map((o: any, i: number) => ({
      city: o.city, region: o.region, lines: o.lines ?? [], postalCode: o.postalCode ?? null, headOffice: Boolean(o.headOffice), sortOrder: i,
    })));

    // ---- Services ----
    const [tech] = await tx.select({ id: s.practices.id }).from(s.practices).where(eq(s.practices.slug, 'technology'));
    const [digital] = await tx.select({ id: s.practices.id }).from(s.practices).where(eq(s.practices.slug, 'digital-infrastructure'));
    if (tech && !digital) await tx.update(s.practices).set({ slug: 'digital-infrastructure' }).where(eq(s.practices.id, tech.id));
    const practiceIds = new Map<string, number>();
    for (const [i, p] of practices.entries()) {
      const fields = { title: p.title, icon: p.icon, banner: p.banner ?? null, metaDescription: p.metaDescription, summary: p.summary, answer: p.answer, tags: p.tags };
      const [row] = await tx.select({ id: s.practices.id }).from(s.practices).where(eq(s.practices.slug, p.slug));
      let id = row?.id;
      if (!id) {
        [{ id }] = await tx.insert(s.practices).values({ slug: p.slug, ...fields, sortOrder: i, status: 'published' }).returning({ id: s.practices.id });
      } else if (['consulting', 'engineering', 'digital-infrastructure'].includes(p.slug)) {
        // Only the restructured practices are rewritten; the others keep any edits made in the Admin Panel.
        await tx.update(s.practices).set(fields).where(eq(s.practices.id, id));
      } else {
        practiceIds.set(p.slug, id);
        continue;
      }
      await tx.delete(s.practiceItems).where(eq(s.practiceItems.practiceId, id));
      await tx.delete(s.faqs).where(eq(s.faqs.practiceId, id));
      await tx.insert(s.practiceItems).values(p.items.map((it: any, j: number) => ({
        practiceId: id, anchorId: it.id, title: it.title, description: it.description, deliverables: it.deliverables, sortOrder: j,
      })));
      if (p.faqs.length) await tx.insert(s.faqs).values(p.faqs.map((f: any, j: number) => ({ practiceId: id, question: f.q, answer: f.a, sortOrder: j })));
      practiceIds.set(p.slug, id);
    }

    // ---- Sectors: Industries and Strategic Pillars merge into one Sectors list ----
    const find = async (kind: 'sector' | 'industry' | 'pillar', slug: string) =>
      (await tx.select({ id: s.sectors.id }).from(s.sectors).where(and(eq(s.sectors.kind, kind), eq(s.sectors.slug, slug))))[0]?.id;
    const move = async (from: ['sector' | 'industry' | 'pillar', string], to: string) => {
      const id = await find(...from);
      if (id && !(await find('sector', to))) await tx.update(s.sectors).set({ kind: 'sector', slug: to }).where(eq(s.sectors.id, id));
    };
    await move(['sector', 'ports-waterways'], 'ports-airports');
    await move(['pillar', 'green-energy'], 'energy-utilities');
    await move(['industry', 'logistics-transportation'], 'logistics-transportation');
    await move(['industry', 'real-estate'], 'real-estate');
    // Merged pages: keep their projects on the page they merged into, then remove them.
    const merged: [['sector' | 'industry' | 'pillar', string], string | null][] = [
      [['industry', 'manufacturing'], 'real-estate'], [['sector', 'urban-infrastructure'], 'metro-transit'],
      [['pillar', 'semiconductors'], null], [['pillar', 'ai-adoption'], null], [['pillar', 'export-trade-corridors'], null],
    ];
    for (const [from, into] of merged) {
      const id = await find(...from);
      if (!id) continue;
      const target = into ? await find('sector', into) : undefined;
      await tx.update(s.projects).set({ sectorId: target ?? null }).where(eq(s.projects.sectorId, id));
      await tx.delete(s.sectors).where(eq(s.sectors.id, id));
    }
    // Any other industry or pillar page added in the Admin Panel becomes a sector (hidden if its address is taken).
    const others = await tx.select({ id: s.sectors.id, slug: s.sectors.slug }).from(s.sectors).where(ne(s.sectors.kind, 'sector'));
    for (const o of others) {
      if (await find('sector', o.slug)) await tx.update(s.sectors).set({ status: 'draft' }).where(eq(s.sectors.id, o.id));
      else await tx.update(s.sectors).set({ kind: 'sector' }).where(eq(s.sectors.id, o.id));
    }
    const sectorIds = new Map<string, number>();
    for (const [i, x] of sectors.entries()) {
      const fields = {
        title: x.title, shortTitle: x.shortTitle, icon: x.icon, tag: x.tag, banner: x.banner ?? null, metaDescription: x.metaDescription,
        summary: x.summary, answer: x.answer, highlights: x.highlights, sortOrder: i, status: 'published' as const,
      };
      let id = await find('sector', x.slug);
      if (id) await tx.update(s.sectors).set(fields).where(eq(s.sectors.id, id));
      else [{ id }] = await tx.insert(s.sectors).values({ kind: 'sector', slug: x.slug, ...fields }).returning({ id: s.sectors.id });
      await tx.delete(s.sectorSections).where(eq(s.sectorSections.sectorId, id!));
      await tx.delete(s.faqs).where(eq(s.faqs.sectorId, id!));
      await tx.delete(s.sectorPractices).where(eq(s.sectorPractices.sectorId, id!));
      if (x.sections.length) {
        await tx.insert(s.sectorSections).values(x.sections.map((sec: any, j: number) => ({ sectorId: id!, heading: sec.heading, body: sec.body, bullets: sec.bullets ?? [], sortOrder: j })));
      }
      if (x.faqs.length) await tx.insert(s.faqs).values(x.faqs.map((f: any, j: number) => ({ sectorId: id!, question: f.q, answer: f.a, sortOrder: j })));
      const related = (x.relatedPractices as string[]).filter((slug) => practiceIds.has(slug));
      if (related.length) await tx.insert(s.sectorPractices).values(related.map((slug, j) => ({ sectorId: id!, practiceId: practiceIds.get(slug)!, sortOrder: j })));
      sectorIds.set(x.slug, id!);
    }
    // Sector pages added in the Admin Panel follow the company-profile sectors.
    await tx.update(s.sectors).set({ sortOrder: sql`${s.sectors.sortOrder} + 100` })
      .where(and(eq(s.sectors.kind, 'sector'), sql`${s.sectors.id} NOT IN (${sql.join([...sectorIds.values()].map((v) => sql`${v}`), sql`, `)})`));

    // ---- Redirects ----
    const live = new Set([...sectors.map((x: any) => `/sectors/${x.slug}`), ...practices.map((p: any) => `/services/${p.slug}`)]);
    const existing = await tx.select().from(s.redirects);
    for (const r of existing) {
      if (live.has(bare(r.fromPath))) {
        await tx.delete(s.redirects).where(eq(s.redirects.id, r.id));
        continue;
      }
      // Redirects created in the Admin Panel that pointed at a moved page now point at its new address.
      const to = (restructureRedirects as Record<string, string>)[bare(r.toPath)];
      if (to && to !== r.toPath) await tx.update(s.redirects).set({ toPath: to }).where(eq(s.redirects.id, r.id));
    }
    const all = { ...legacyRedirects, '/sitemap-0.xml': '/sitemap.xml' } as Record<string, string>;
    for (const [fromPath, toPath] of Object.entries(all)) {
      await tx.insert(s.redirects).values({ fromPath, toPath, statusCode: 301 })
        .onConflictDoUpdate({ target: s.redirects.fromPath, set: { toPath, statusCode: 301, updatedAt: new Date() } });
    }

    // ---- Team (photos of new members are static assets, so they survive restarts without an upload disk) ----
    for (const [i, l] of site.leaders.entries()) {
      const [row] = await tx.select({ id: s.teamMembers.id, photoUrl: s.teamMembers.photoUrl }).from(s.teamMembers).where(eq(s.teamMembers.slug, l.slug));
      if (row) {
        // Existing profiles keep their Admin Panel edits; only the order and the profile's credentials change.
        await tx.update(s.teamMembers).set({
          sortOrder: i,
          ...(l.credentials ? { credentials: l.credentials } : {}),
          ...(!row.photoUrl && l.photoUrl ? { photoUrl: l.photoUrl } : {}),
        }).where(eq(s.teamMembers.id, row.id));
      } else {
        await tx.insert(s.teamMembers).values({
          slug: l.slug, name: l.name, role: l.role, credentials: l.credentials ?? null, focus: l.focus, bio: l.bio, sortOrder: i,
          photoUrl: l.photoUrl ?? null, status: l.draft ? 'draft' : 'published',
        });
      }
    }

    // ---- Clients: government clients (with logos) before private sector clients ----
    for (const [i, c] of site.clients.entries()) {
      const [row] = await tx.select({ id: s.clients.id }).from(s.clients).where(eq(s.clients.name, c.name));
      const fields = { shortName: c.short, segment: c.segment, sortOrder: i, ...(c.logo ? { logoUrl: c.logo } : {}) };
      if (row) await tx.update(s.clients).set(fields).where(eq(s.clients.id, row.id));
      else await tx.insert(s.clients).values({ name: c.name, ...fields, status: 'published' });
    }

    // ---- Insights: the semiconductor brief is hidden (semiconductors are no longer a practice area) ----
    for (const a of (await load('articles.ts')).articles) {
      if (a.draft) await tx.update(s.articles).set({ status: 'draft' }).where(eq(s.articles.slug, a.slug));
    }

    // ---- Associate firms: hidden until verified against official documentation ----
    if (!site.associatesVerified) await tx.update(s.associates).set({ status: 'draft' }).where(inArray(s.associates.name, site.associates));

    // ---- Key projects ----
    for (const [i, p] of projects.entries()) {
      const [row] = await tx.select({ id: s.projects.id }).from(s.projects).where(eq(s.projects.slug, p.slug));
      if (row) continue;
      await tx.insert(s.projects).values({
        slug: p.slug, title: p.title, sectorId: sectorIds.get(p.sector) ?? null, client: p.client ?? null, location: p.location ?? null,
        projectValue: p.size ?? null, advisoryRole: p.role, summary: p.summary, description: [], highlights: p.highlights ?? [],
        status: 'ongoing', publishStatus: 'published', featured: Boolean(p.featured), sortOrder: i,
      });
    }
    const [it] = await tx.select({ id: s.projectCategories.id }).from(s.projectCategories).where(eq(s.projectCategories.slug, 'information-technology'));
    const [di] = await tx.select({ id: s.projectCategories.id }).from(s.projectCategories).where(eq(s.projectCategories.slug, 'digital-infrastructure'));
    if (it && !di) await tx.update(s.projectCategories).set({ name: 'Digital Infrastructure', slug: 'digital-infrastructure' }).where(eq(s.projectCategories.id, it.id));
  },
};

/** In order. Add new revisions at the end; never change one that has been released. */
/**
 * Sector photographs (December 2026): every sector card has a photo. Sets the banner only where it is still the
 * earlier default (none, or the mountain-highway photo on Ropeways), so a banner chosen in the Admin Panel stays.
 */
const sectorPhotos2026: Revision = {
  id: '2026-12-sector-photos',
  summary: 'Photos added to the sectors that had none',
  async run(tx) {
    const updates: { slug: string; banner: string; replaces: (string | null)[] }[] = [
      { slug: 'ropeways-tourism', banner: 'ropeway', replaces: [null, 'highway-mountains'] },
      { slug: 'wayside-amenities', banner: 'highway-mountains', replaces: [null] },
      { slug: 'digital-infrastructure', banner: 'digital', replaces: [null] },
      { slug: 'energy-utilities', banner: 'energy', replaces: [null] },
    ];
    for (const u of updates) {
      const [row] = await tx.select({ id: s.sectors.id, banner: s.sectors.banner }).from(s.sectors).where(eq(s.sectors.slug, u.slug));
      if (row && u.replaces.includes(row.banner ?? null)) await tx.update(s.sectors).set({ banner: u.banner, updatedAt: new Date() }).where(eq(s.sectors.id, row.id));
    }
  },
};

/**
 * Services menu (December 2026): Consulting is renamed Strategy and Management Consultant (only where the title is
 * still the earlier default, so a name chosen in the Admin Panel stays), and the five services follow the order of
 * the seed file: Strategy and Management Consultant, Engineering Services, Operation and Risk Advisory, Investment
 * Banking, Digital Infrastructure. Services added in the Admin Panel keep their own sort order. URLs do not change.
 */
const servicesOrder2026: Revision = {
  id: '2026-12-services-order',
  summary: 'Services renamed and reordered in the menu',
  async run(tx) {
    const { practices } = await load('practices.ts');
    await tx.update(s.practices).set({ title: 'Strategy and Management Consultant', updatedAt: new Date() })
      .where(and(eq(s.practices.slug, 'consulting'), eq(s.practices.title, 'Consulting')));
    for (const [i, p] of (practices as { slug: string }[]).entries()) {
      await tx.update(s.practices).set({ sortOrder: i }).where(eq(s.practices.slug, p.slug));
    }
  },
};

/**
 * Office addresses (January 2027): every earlier address is removed and replaced by the firm's three official
 * offices — Patna, Mumbai and New Delhi (corporate office), in that order — from the seed file.
 */
const offices2027: Revision = {
  id: '2027-01-offices',
  summary: 'Office addresses replaced by the Patna, Mumbai and New Delhi offices',
  async run(tx) {
    const site = await load('site.ts');
    await tx.delete(s.offices);
    await tx.insert(s.offices).values(site.offices.map((o: any, i: number) => ({
      city: o.city, region: o.region, lines: o.lines ?? [], postalCode: o.postalCode ?? null, headOffice: Boolean(o.headOffice), sortOrder: i,
    })));
  },
};

/**
 * Team profiles (January 2027): the new experience and qualifications fields are filled from the seed file for
 * existing profiles (matched by slug), only where they are still empty, so nothing entered in the Admin Panel changes.
 */
const teamProfiles2027: Revision = {
  id: '2027-01-team-profiles',
  summary: 'Experience and qualifications added to the team profiles',
  async run(tx) {
    const site = await load('site.ts');
    for (const l of site.leaders as { slug: string; experience?: string; qualifications?: string[] }[]) {
      if (l.experience) {
        await tx.update(s.teamMembers).set({ experience: l.experience })
          .where(and(eq(s.teamMembers.slug, l.slug), isNull(s.teamMembers.experience)));
      }
      if (l.qualifications?.length) {
        await tx.update(s.teamMembers).set({ qualifications: l.qualifications })
          .where(and(eq(s.teamMembers.slug, l.slug), sql`cardinality(${s.teamMembers.qualifications}) = 0`));
      }
    }
  },
};

export const REVISIONS: Revision[] = [companyProfile2026, sectorPhotos2026, servicesOrder2026, offices2027, teamProfiles2027];

async function appliedRevisions(): Promise<string[]> {
  const [row] = await db().select({ data: s.siteContent.data }).from(s.siteContent).where(eq(s.siteContent.key, REVISIONS_KEY));
  return Array.isArray(row?.data) ? (row.data as string[]) : [];
}

/** Applies every pending revision; returns the ids applied. */
export async function applyContentRevisions(): Promise<string[]> {
  const applied = await appliedRevisions();
  const done: string[] = [];
  for (const r of REVISIONS) {
    if (applied.includes(r.id)) continue;
    await db().transaction(async (tx) => {
      await r.run(tx);
      applied.push(r.id);
      await upsertBlock(tx, REVISIONS_KEY, applied);
      await tx.insert(s.activityLog).values({ action: 'update', entity: 'content', entityId: r.id, summary: r.summary });
    });
    done.push(r.id);
  }
  return done;
}

/** Records every revision as applied (a database seeded with the current content). */
export async function markContentRevisionsApplied() {
  await db().transaction(async (tx) => upsertBlock(tx, REVISIONS_KEY, REVISIONS.map((r) => r.id)));
}
