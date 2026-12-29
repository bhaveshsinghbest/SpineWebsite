// Main navigation, built from the site data so new services or sectors appear automatically.
import type { Site } from '../core/models';

export interface NavLink { label: string; href: string; icon?: string; hint?: string }
export interface NavItem extends NavLink { children?: NavLink[] }

export const aboutLinks: NavLink[] = [
  { label: 'Overview', href: '/about', icon: 'domain', hint: 'Who we are and what we do' },
  { label: 'Mission', href: '/about/mission', icon: 'flag', hint: 'Objectives and approach' },
  { label: 'Vision', href: '/about/vision', icon: 'visibility', hint: 'What drives the firm' },
  { label: 'Team', href: '/about/team', icon: 'groups', hint: 'Leadership of the firm' },
  { label: 'Government Empanelments', href: '/about/empanelments', icon: 'account_balance', hint: 'Authorities we are empanelled with' },
  { label: 'National Footprint', href: '/about/footprint', icon: 'map', hint: 'Where we work across India' },
];

export const serviceLinks = (site: Site): NavLink[] =>
  site.navigation.practices.map((p) => ({ label: p.title, href: `/services/${p.slug}`, icon: p.icon, hint: `${p.itemCount} services` }));

export const sectorLinks = (site: Site): NavLink[] =>
  site.navigation.sectors.map((x) => ({ label: x.shortTitle, href: `/sectors/${x.slug}`, icon: x.icon, hint: x.tag }));

/** Testimonials, News and Association are shown only when enabled in the Admin Panel (Website Settings → Page visibility). */
export const mainNav = (site: Site): NavItem[] => [
  { label: 'About Us', href: '/about', children: aboutLinks },
  { label: 'Services', href: '/services', children: serviceLinks(site) },
  { label: 'Sectors', href: '/sectors', children: sectorLinks(site) },
  { label: 'Projects', href: '/projects' },
  { label: 'Clientele', href: '/clientele' },
  { label: 'Career', href: '/careers' },
  ...(site.visibility?.association ? [{ label: 'Association', href: '/association' }] : []),
  ...(site.visibility?.testimonials ? [{ label: 'Testimonials', href: '/testimonials' }] : []),
  { label: 'Contact Us', href: '/contact' },
];
