/** "7 November 2026" from an ISO date (YYYY-MM-DD). */
export function formatDate(iso: string): string {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function initials(name: string): string {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const sectionId = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

type OfficeLike = { lines: string[]; postalCode: string | null; city: string; region?: string };

/** "Patna, Bihar": the state follows the city unless the city already names it ("New Delhi", not "New Delhi, Delhi"). */
const officePlace = (o: OfficeLike) => (o.region && !o.city.toLowerCase().includes(o.region.toLowerCase()) ? `${o.city}, ${o.region}` : o.city);

/** "407, GV Mall, …, Patna, Bihar – 800001, India" */
export function officeAddress(o: OfficeLike, sep = ', '): string {
  const place = officePlace(o);
  return [...o.lines, o.postalCode ? `${place} – ${o.postalCode}` : place, 'India'].join(sep);
}

/** "Our corporate office in New Delhi and branch offices in Patna and Mumbai serve central and state agencies across India." */
export function officesSentence(offices: { city: string; headOffice: boolean }[]): string {
  const head = offices.find((o) => o.headOffice);
  const branches = offices.filter((o) => o !== head).map((o) => o.city);
  const parts = [
    ...(head ? [`Our corporate office in ${head.city}`] : []),
    ...(branches.length ? [`${head ? '' : 'Our '}branch office${branches.length > 1 ? 's' : ''} in ${joinAnd(branches)}`] : []),
  ];
  if (!parts.length) return 'We serve central and state agencies across India.';
  return `${parts.join(' and ')} ${offices.length > 1 ? 'serve' : 'serves'} central and state agencies across India.`;
}

const mapsQuery = (o: OfficeLike) =>
  encodeURIComponent([...o.lines, o.city, o.region, o.postalCode, 'India'].filter(Boolean).join(', '));

/** The office on Google Maps. */
export function officeMapsUrl(o: OfficeLike): string {
  return `https://www.google.com/maps/search/?api=1&query=${mapsQuery(o)}`;
}

/** Google Maps directions to the office, from the visitor's location. */
export function officeDirectionsUrl(o: OfficeLike): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery(o)}`;
}

/** "a, b and c" */
export const joinAnd = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
