// Old URLs → current pages, so existing search rankings and backlinks carry over.
// Covers the legacy WordPress site, the earlier structure of this site (/about/leadership/, /clients/,
// /sectors/<industry>/) and the company-profile restructure: Industries and Strategic Pillars merged into
// Sectors, Information Technology refocused as Digital Infrastructure, and the PMC service merged into
// Engineering. Service pages on the old site map to an anchor on the new practice page.
// A redirect must never start at a live page (for example /sectors/real-estate/), or that page becomes unreachable.

const practiceItems: Record<string, string[]> = {
  consulting: ['transaction-advisory', 'project-structuring', 'bid-process-management', 'strategy-planning', 'financial-modelling', 'economic-analysis', 'techno-economic-valuation'],
  'operations-risk': ['internal-controls', 'contract-management', 'operational-risk-management', 'cost-minimization', 'process-re-engineering', 'accounting-financial-reporting', 'development-sop', 'regulatory-compliance'],
  'investment-banking': ['due-diligence', 'business-valuation', 'investment', 'debt-syndication', 'project-financing', 'deal-structuring', 'asset-management'],
  engineering: ['feasibility-report', 'traffic-analysis', 'detailed-project-report', 'detailed-design', 'project-management-consulting', 'project-implementation-operation', 'proof-checking', 'safety-audit', 'construction-supervision'],
};

/** Investment-banking services that were merged into the single "Investment" service. */
const mergedIntoInvestment = ['private-equity', 'venture-capital', 'angle-investment'];

/** Former Information Technology services (legacy WordPress slugs): the practice is now Digital Infrastructure. */
const formerTechnologyItems = ['enterprise-application-development', 'industrial-automation', 'mobility', 'analytics-mis'];

const legacySectorMap: Record<string, string> = {
  'road-highways': '/sectors/roads-highways/',
  railways: '/sectors/railways/',
  metro: '/sectors/metro-transit/',
  port: '/sectors/ports-airports/',
  'urban-infrastructure': '/sectors/metro-transit/',
  manufacturing: '/sectors/real-estate/',
  'real-estate': '/sectors/real-estate/',
  'logistic-transportation': '/sectors/logistics-transportation/',
};

const leaderSlugs = ['sanjeet-kumar', 'sujeet-kumar', 'sumit-chaturvedi', 'lovely-singh'];

/** Pages removed or merged in the company-profile restructure (December 2026). */
export const restructureRedirects: Record<string, string> = {
  '/industries': '/sectors/',
  '/industries/manufacturing': '/sectors/real-estate/',
  '/industries/real-estate': '/sectors/real-estate/',
  '/industries/logistics-transportation': '/sectors/logistics-transportation/',
  '/strategic-pillars': '/sectors/',
  '/strategic-pillars/semiconductors': '/sectors/',
  '/strategic-pillars/ai-adoption': '/sectors/',
  '/strategic-pillars/export-trade-corridors': '/sectors/',
  '/strategic-pillars/green-energy': '/sectors/energy-utilities/',
  '/sectors/manufacturing': '/sectors/real-estate/',
  '/sectors/logistics-warehousing': '/sectors/logistics-transportation/',
  '/sectors/ports-waterways': '/sectors/ports-airports/',
  '/sectors/urban-infrastructure': '/sectors/metro-transit/',
  '/services/technology': '/services/digital-infrastructure/',
  '/pmc': '/services/engineering/#project-management-consulting',
};

export const legacyRedirects: Record<string, string> = {
  // Legacy WordPress pages
  '/overview': '/about/',
  '/mission': '/about/mission/',
  '/vision': '/about/vision/',
  '/team': '/about/team/',
  '/career': '/careers/',
  '/contact-us': '/contact/',
  '/blog': '/insights/',
  // Earlier structure of this site
  '/about/leadership': '/about/team/',
  '/clients': '/clientele/',
};

for (const slug of leaderSlugs) legacyRedirects[`/about/leadership/${slug}`] = `/about/team/${slug}/`;
for (const [practice, ids] of Object.entries(practiceItems)) {
  for (const id of ids) legacyRedirects[`/${id}`] = `/services/${practice}/#${id}`;
}
for (const id of mergedIntoInvestment) legacyRedirects[`/${id}`] = '/services/investment-banking/#investment';
for (const id of formerTechnologyItems) legacyRedirects[`/${id}`] = '/services/digital-infrastructure/';
for (const [oldSlug, target] of Object.entries(legacySectorMap)) legacyRedirects[`/${oldSlug}`] = target;
Object.assign(legacyRedirects, restructureRedirects);
