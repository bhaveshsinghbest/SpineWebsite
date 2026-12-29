// Built-in website wording. The Admin Panel (Website Content Management) can override any of it; an empty
// field means "use the built-in wording". The admin forms show these texts as placeholders.
import type { Heading } from './models';

export const HOME_DEFAULTS = {
  heroEyebrow: 'Infrastructure & transaction advisory since {founded}',
  heroTitle: 'Shaping India’s infrastructure — from first feasibility to financial close',
  heroLead: 'Spine Advisory brings engineers, economists and finance professionals together to advise government authorities, developers and enterprises on project structuring, transaction advisory, engineering and project management — as one accountable team.',
  heroPrimaryLabel: 'Explore our services',
  heroSecondaryLabel: 'Schedule a Briefing',
};

export const HOME_SECTION_DEFAULTS: Record<string, Required<Heading> & { label: string }> = {
  about: { label: 'Who we are', eyebrow: 'Who we are', title: 'A synergistic bench of finance, engineering and strategy', lead: '' },
  services: { label: 'Services', eyebrow: 'Our services', title: 'Five practices, the full project lifecycle', lead: 'Bridging financial engineering, concession architecture, technical feasibility and statutory governance.' },
  sectors: { label: 'Sectors', eyebrow: 'Domain foundation since {founded}', title: 'Sectors we advise', lead: 'From highways, metro and railways to ropeways, logistics parks, ports and wayside amenities: integrated financial, commercial and engineering advisory across India’s infrastructure.' },
  why: { label: 'Why choose Spine', eyebrow: 'Why Spine Advisory', title: 'Why government organisations and enterprises choose us', lead: 'Since {founded}, clients have relied on one team that understands the business, the engineering and the money.' },
  approach: { label: 'Our approach', eyebrow: 'Our approach', title: 'From understanding to lasting results', lead: 'A seven-step method applied to every mandate — so recommendations are grounded in fact and carried through to delivery.' },
  clients: { label: 'Clients', eyebrow: 'Trusted institutional relationships', title: 'Government authorities, developers & enterprises', lead: '' },
  projects: { label: 'Featured projects', eyebrow: 'Our projects', title: 'Selected mandates', lead: 'Projects where Spine Advisory structured, financed or helped deliver infrastructure investments.' },
  news: { label: 'Announcements & news', eyebrow: 'Announcements & news', title: 'Latest from Spine Advisory', lead: '' },
  testimonials: { label: 'Testimonials', eyebrow: 'Testimonials', title: 'What our clients say', lead: '' },
  team: { label: 'Team', eyebrow: 'Our team', title: 'Partner-led on every mandate', lead: 'Clients work directly with the firm’s leadership from the first briefing to the final milestone.' },
  insights: { label: 'Insights', eyebrow: 'Insights & updates', title: 'Thought leadership & strategic briefs', lead: 'Practitioner perspectives on public policy, concession de-risking and capital-efficient delivery.' },
  careers: { label: 'Careers', eyebrow: 'Careers', title: 'Join a firm that gives shape to its clients’ dreams', lead: '' },
  consultation: { label: 'Briefing form', eyebrow: 'Confidentiality assured', title: 'Schedule a Partner-Level Strategic Briefing', lead: 'We consult directly with Principal Secretaries, board members, concessionaire managing directors and investment committees. Enquiries are handled under strict non-disclosure.' },
};

/** Page banners. Placeholders in the admin; the pages themselves hold the same wording. */
export const PAGE_DEFAULTS: Record<string, Required<Heading> & { label: string; path: string }> = {
  about: { label: 'About Us — Overview', path: '/about', eyebrow: 'Est. {founded} · {offices} offices across India', title: 'Company Overview', lead: 'A multi-disciplinary team of engineers, economists and finance professionals advising government authorities and enterprises across the full project lifecycle.' },
  mission: { label: 'About Us — Mission', path: '/about/mission', eyebrow: 'About Us · Mission', title: 'Our Mission', lead: '(the mission statement)' },
  vision: { label: 'About Us — Vision', path: '/about/vision', eyebrow: 'About Us · Vision', title: 'Our Vision', lead: '(the vision statement)' },
  team: { label: 'About Us — Team', path: '/about/team', eyebrow: 'About Us · Team', title: 'Our Team', lead: 'Every Spine Advisory mandate is led personally by a member of the leadership team, with direct access for clients throughout the engagement.' },
  services: { label: 'Services', path: '/services', eyebrow: 'Institutional scope', title: 'Our Services', lead: 'Bridging financial engineering, concession architecture, technical feasibility and statutory governance — under one accountable team.' },
  empanelments: { label: 'About Us — Government Empanelments', path: '/about/empanelments', eyebrow: 'About Us · Empanelments', title: 'Government Empanelments', lead: 'Spine Advisory is empanelled with central and state agencies as consultants and transaction advisors for highways, logistics, ropeways, railways, PPP projects and land monetisation.' },
  footprint: { label: 'About Us — National Footprint', path: '/about/footprint', eyebrow: 'About Us · National Footprint', title: 'Our National Footprint', lead: 'From Jammu & Kashmir to Kerala, Spine Advisory advises central and state agencies on infrastructure projects across India.' },
  sectors: { label: 'Sectors', path: '/sectors', eyebrow: 'Domain foundation since 2010', title: 'Sectors We Advise', lead: 'From project conceptualisation to commercial operation, Spine Advisory delivers integrated financial, commercial and engineering advisory across highways, metro, railways, ports, logistics, ropeways, real estate, digital infrastructure and energy.' },
  projects: { label: 'Projects', path: '/projects', eyebrow: 'Our work', title: 'Projects', lead: 'Key mandates across highways, ropeways, logistics parks, intermodal stations, ports, metro and real estate — structured, financed and delivered with Spine Advisory.' },
  news: { label: 'Announcements & News', path: '/news', eyebrow: 'Newsroom', title: 'Announcements & News', lead: 'Company announcements, appointments and news from Spine Advisory.' },
  insights: { label: 'Insights', path: '/insights', eyebrow: 'Spine policy research', title: 'Thought Leadership & Strategic Briefs', lead: 'Practitioner perspectives on public policy, concession de-risking and capital-efficient infrastructure delivery.' },
  clientele: { label: 'Clientele', path: '/clientele', eyebrow: 'Trusted institutional relationships', title: 'Clientele', lead: 'Government authorities, public sector undertakings, infrastructure developers and contractors who rely on Spine Advisory for transaction, financial and engineering advice.' },
  association: { label: 'Association', path: '/association', eyebrow: 'Partner with us', title: 'Association', lead: 'Great things in business are never done by one person. Spine Advisory works with a network of associate firms to bring specialist depth to every mandate.' },
  testimonials: { label: 'Testimonials', path: '/testimonials', eyebrow: 'In our clients’ words', title: 'Testimonials', lead: 'Feedback from the authorities, developers and enterprises we advise. Every testimonial is published with the client’s written approval.' },
  careers: { label: 'Career', path: '/careers', eyebrow: 'Careers at Spine Advisory', title: 'Build a career shaping India’s infrastructure', lead: 'We strive to attract the best talent and to create an exciting and caring environment full of growth opportunities.' },
  contact: { label: 'Contact Us', path: '/contact', eyebrow: 'Confidentiality assured', title: 'Schedule a Partner-Level Briefing', lead: 'We consult directly with Principal Secretaries, board members, concessionaire managing directors and investment committees. Enquiries are handled under strict non-disclosure.' },
  faq: { label: 'FAQs', path: '/faq', eyebrow: 'Knowledge base', title: 'Frequently Asked Questions', lead: 'Direct answers on infrastructure advisory, PPP structuring, project finance and engineering — and on how Spine Advisory works.' },
};

/** Replaces {founded} and {offices} tokens in editable text. */
export const fillTokens = (text: string, vars: { founded?: number | string; offices?: number }) =>
  text.replace(/\{founded\}/g, String(vars.founded ?? '')).replace(/\{offices\}/g, String(vars.offices ?? ''));

/** The non-empty override value, or the default. */
export const pick = (override: string | undefined | null, fallback: string) => (override && override.trim() ? override : fallback);
