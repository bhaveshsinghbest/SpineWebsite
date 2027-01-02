import type { Leader } from './types';

// Company facts follow the official company profile (Spine Company Profile, December 2026), which is
// the source of truth for company information. Do not add project, client or empanelment claims that
// the profile does not support.

export const company = {
  name: 'Spine Advisory',
  legalName: 'Spine Advisory Private Limited',
  tagline: 'The Spine of Modern Infrastructure',
  description:
    'Spine Advisory is a multi-disciplinary consulting firm delivering strategic, financial and technical advisory across India’s infrastructure spectrum. Its engineers, economists and finance professionals have advised on high-impact projects in transport, logistics, real estate, digital infrastructure and urban development since 2010.',
  founded: 2010,
  url: 'https://spineadvisory.com',
  email: 'info@spineadvisory.com',
  /** Optional second number; empty hides it on the website. */
  phoneMobile: '',
  phoneMobileHref: '',
  phoneLandline: '+91 11 4057 0777',
  phoneLandlineHref: '+911140570777',
  // VERIFY and fill in before launch; empty entries are not rendered.
  social: {
    linkedin: '',
    x: '',
  },
  /** POST endpoint for the briefing form (Formspree, Web3Forms, a serverless function…).
   *  Leave empty to fall back to opening the visitor's mail client. */
  formEndpoint: '',
  /** Address that receives job applications. VERIFY: set a dedicated careers mailbox if one exists. */
  careersEmail: 'info@spineadvisory.com',
  /** POST endpoint that accepts multipart/form-data with a `cv` file (Formspree, Web3Forms paid plan,
   *  or a serverless function). It must re-validate every field and the file server-side.
   *  Leave empty to fall back to an email application with the CV attached manually. */
  careersEndpoint: '',
};

export interface Office {
  city: string;
  region: string;
  /** Street-level lines. */
  lines?: string[];
  postalCode?: string;
  headOffice?: boolean;
}

/** The three official offices (January 2027), in the firm's order. New Delhi remains the corporate office. */
export const offices: Office[] = [
  { city: 'Patna', region: 'Bihar', lines: ['407, GV Mall', 'Ram Charitra Singh Path Crossing', 'Sri Krishna Puri, Boring Chauraha'], postalCode: '800001' },
  { city: 'Mumbai', region: 'Maharashtra', lines: ['506, 5th Floor, B-Wing, 3903', 'Kohinoor Square', 'Dadar West'], postalCode: '400028' },
  { city: 'New Delhi', region: 'Delhi', lines: ['401, D21 Corporate Park', 'Sector 21', 'Dwarka'], postalCode: '110077', headOffice: true },
];

export const headOffice = offices.find((o) => o.headOffice)!;

/** Headline figures (homepage hero and About Us), from the company profile. */
export const stats = [
  { label: 'Highway Projects', value: '150', unit: '+', note: 'National and state highways and expressways under NHAI and MoRTH' },
  { label: 'Ropeways', value: '10', unit: '+', note: 'Ropeway projects across India, including Sonprayag–Kedarnath and Varanasi' },
  { label: 'KM of Metro', value: '50', unit: '+', note: 'Design and planning support for metro advisory projects' },
  { label: 'Wayside Amenity Sites', value: '300', unit: '+', note: 'Wayside amenity sites across India, covering more than 2,000 acres' },
];

/** Clients. Government clients (Clientele page of the company profile, with their logos) are listed before private sector clients. */
export const clients = [
  { short: 'MSRDC', name: 'Maharashtra State Road Development Corporation', segment: 'government', logo: '/assets/clients/msrdc.webp' },
  { short: 'NHAI', name: 'National Highways Authority of India', segment: 'government', logo: '/assets/clients/nhai.webp' },
  { short: 'NHLML', name: 'National Highways Logistics Management Limited', segment: 'government', logo: '/assets/clients/nhlml.webp' },
  { short: 'PWD', name: 'Public Works Department, Government of Maharashtra', segment: 'government', logo: '/assets/clients/pwd-maharashtra.webp' },
  { short: 'WAPCOS', name: 'WAPCOS Limited', segment: 'government', logo: '/assets/clients/wapcos.webp' },
  { short: 'RLDA', name: 'Rail Land Development Authority', segment: 'government', logo: '/assets/clients/rlda.webp' },
  { short: 'MoRTH', name: 'Ministry of Road Transport and Highways', segment: 'government', logo: '/assets/clients/morth.webp' },
  { short: 'JNPA', name: 'Jawaharlal Nehru Port Authority', segment: 'government', logo: '/assets/clients/jnpa.webp' },
  { short: 'SIPCOT', name: 'State Industries Promotion Corporation of Tamil Nadu', segment: 'government', logo: '/assets/clients/sipcot.webp' },
  { short: 'MTNL', name: 'Mahanagar Telephone Nigam Limited', segment: 'government', logo: '/assets/clients/mtnl.webp' },
  // VERIFY: the profile shows only the MAHAPREIT logo; add the full name once confirmed.
  { short: 'MAHAPREIT', name: 'MAHAPREIT', segment: 'government', logo: '/assets/clients/mahapreit.webp' },
  { short: 'BSNL', name: 'Bharat Sanchar Nigam Limited', segment: 'government', logo: '/assets/clients/bsnl.webp' },
  { short: 'PMRDA', name: 'Pune Metropolitan Region Development Authority', segment: 'government', logo: '/assets/clients/pmrda.webp' },
  { short: 'APRDC', name: 'Andhra Pradesh Road Development Corporation', segment: 'government', logo: '/assets/clients/aprdc.webp' },
  { short: 'DSIIDC', name: 'Delhi State Industrial and Infrastructure Development Corporation', segment: 'government', logo: '/assets/clients/dsiidc.webp' },
  { short: 'CIDCO', name: 'City and Industrial Development Corporation of Maharashtra', segment: 'government', logo: '/assets/clients/cidco.webp' },
  { short: 'TEXTILES', name: 'Ministry of Textiles, Government of India', segment: 'government', logo: '/assets/clients/ministry-of-textiles.webp' },
  { short: 'AKASVA', name: 'Akasva Infrastructure (P) Ltd.', segment: 'private' },
  { short: 'COASTAL', name: 'Coastal Projects Ltd.', segment: 'private' },
  { short: 'GALFAR', name: 'Galfar Engineering & Contracting (India) Pvt. Ltd.', segment: 'private' },
  { short: 'GRIL', name: 'G R Infraprojects Ltd.', segment: 'private' },
  { short: 'RDS', name: 'RDS Project Ltd.', segment: 'private' },
  { short: 'TRANSYS', name: 'Transys Consulting Pvt. Ltd.', segment: 'private' },
  { short: 'UB INFRA', name: 'UB Infrastructure Ltd.', segment: 'private' },
  { short: 'WELSPUN', name: 'Welspun Projects Ltd.', segment: 'private' },
] as const;

/** Associate firms from the legacy website. VERIFY: none of them appears in the company profile, so they
 *  are loaded as drafts (hidden) until the firm confirms each one in the Admin Panel. */
export const associates = [
  'M/s Arun Singh & Co.',
  'M/s Explico Consulting Pvt. Ltd.',
  'M/s S M Jain & Associates',
  'M/s Transys Consulting Pvt. Ltd.',
  'M/s Arora Jain & Associates',
  'M/s Meticulous Advisory Solutions Pvt. Ltd.',
];
export const associatesVerified = false;

/** Company Overview (About Us → Overview), from the company profile. */
export const overview = [
  'Spine Advisory is a multi-disciplinary consulting firm delivering strategic, financial and technical advisory solutions across India’s infrastructure spectrum.',
  'Our team brings together engineers, economists and finance professionals. Since 2010 the firm has advised on high-impact projects in transport, logistics, real estate, digital infrastructure and urban development.',
  'We offer comprehensive consulting across the infrastructure lifecycle — project identification, feasibility studies, detailed project reports, transaction design and implementation oversight — and structure projects under HAM, BOT, EPC and DBFOT models, with deep experience in financial modelling, risk analysis and investor positioning.',
  'Empanelled with leading agencies such as NHAI, NHLML, MSRDC and SIPCOT, we are entrusted with drafting policy documents and model contracts and with managing strategic infrastructure initiatives. Spine Advisory is the Programme Management Consultant for NHLML across its nationwide logistics and ropeway programmes.',
  'Our leadership includes professionals who have worked with Deloitte and Feedback Infra, and our domain experts in transport, logistics, real estate, ropeways and digital infrastructure ground every recommendation in sector realities and stakeholder needs. Each engagement is tailored to its local, technical and regulatory context, so that projects move seamlessly from concept to execution.',
];

export const mission = {
  statement: 'To give a Shape to our clients’ Dream',
  description:
    'We will serve leading-edge companies delivering superior value with the highest quality and confidentiality standards. We will strive to attract the best talent and to create an exciting and caring environment full of growth opportunities. We will govern ourselves through a set of strong values emphasizing integrity and teamwork. We will contribute actively to the local communities in which we operate.',
  objectives: [
    'Consistently Delivering Superior Value while Maintaining the Highest Quality and Confidentiality Standards.',
    'Be fully committed to our Clients and build enduring, trust-based relationships.',
    'Guarantee the highest standards of confidentiality to our Clients.',
    'Provide the highest quality in services and people all the time to all Clients.',
    'Help our Clients achieve significant value impact in terms of cost, time and quality.',
    'Attract, Develop and Retain Great Talent by Creating an Exciting Work culture.',
    'Demonstrate care and concern for every individual.',
    'Have all employees participate in the success of the company.',
    'Adhere to the highest ethical and professional standards.',
    'Contribute to the social development of the local communities.',
  ],
};

export const vision = {
  statement: 'We will be successful if our clients will be successful',
  points: [
    'We build our firm around that conviction.',
    'We believe you can’t do one without the other.',
    'We believe these two parts support each other and make our firm best service provider in industry.',
    'We maintain consistently high standards for service.',
    'We aspire to become the most trusted solutions provider to our customers by delivering consistently high quality, secure, and reliable services.',
    'We first focus on exploring and understanding our customers’ business objectives before proposing a solution.',
  ],
};

export const values = [
  { icon: 'verified_user', title: 'Integrity', text: 'Independent, conflict-free advice and strict confidentiality on every mandate, public or private.' },
  { icon: 'groups', title: 'Teamwork', text: 'Finance, engineering and legal-commercial specialists working as one bench on each engagement.' },
  { icon: 'insights', title: 'Rigour', text: 'Every recommendation is grounded in verified facts, transparent models and documented assumptions.' },
  { icon: 'handshake', title: 'Partnership', text: 'We stay through implementation, not just the report — until the outcome is delivered.' },
];

/** "Our Approaches" (About Us → Mission). `title` is the approved wording; `text` expands on it. */
export const approach = [
  { title: 'Obtaining in-depth understanding of the business', text: 'Study the client’s business, mandate and constraints in depth.' },
  { title: 'Collating all facts and getting them right', text: 'Establish the facts — data, contracts, site conditions and stakeholder positions.' },
  { title: 'Planning and partnering', text: 'Agree scope, governance and milestones with the client team.' },
  { title: 'Analyzing and diagnosing the problem', text: 'Identify the root causes behind cost, time, risk or revenue gaps.' },
  { title: 'Identifying practical solutions', text: 'Develop practical, bankable and compliant solutions.' },
  { title: 'Supporting and Leading', text: 'Support and, where needed, lead implementation on the ground.' },
  { title: 'Establishing a self-sustaining organization', text: 'Leave behind systems and capability so results endure.' },
];


/** Why clients and government organisations engage the firm (homepage): the distinct value proposition in the company profile. */
export const whyChoose = [
  { icon: 'insights', title: 'Sector-specific expertise', text: 'Tailored solutions built on deep domain knowledge in transport, logistics, real estate, ropeways and digital infrastructure.' },
  { icon: 'account_tree', title: 'End-to-end advisory support', text: 'We support the full project lifecycle — from conceptualisation and structuring to execution, compliance and post-award support.' },
  { icon: 'account_balance', title: 'Government empanelments', text: 'Empanelled with NHAI and MoRTH, NHLML, DEA, MSIDC, MAHAPREIT, RLDA and BSNL — trusted access and execution credibility on every mandate.' },
  { icon: 'groups', title: 'People-driven excellence', text: 'Led by experienced engineers, economists and finance professionals with sectoral and policy expertise for high-quality outcomes.' },
  { icon: 'monitoring', title: 'Results you can measure', text: 'Consultants for 150+ highway projects and more than ₹20,000 crore of project value supported through technical and financial advisory.' },
  { icon: 'task_alt', title: 'Customised, execution-ready support', text: 'Every engagement is tailored to its local, technical and regulatory context, so projects move seamlessly from concept to execution.' },
];

// Team (About Us → Team). Designations and credentials of the leadership come from the "Our Leadership"
// page of the company profile; photos are served from public/assets/team (`photoUrl`) or copied into
// managed uploads (`photo`). `draft: true` keeps a profile hidden until its details are confirmed.
export const leaders: (Leader & { photoUrl?: string; draft?: boolean })[] = [
  {
    slug: 'op-mishra',
    name: 'O.P. Mishra',
    role: 'IAS (Retd.)',
    photoUrl: '/assets/team/op-mishra.webp',
    credentials: '30+ years in government infrastructure advisory',
    experience: '30+ years',
    qualifications: ['Indian Administrative Service (Retd.)'],
    focus: ['Government infrastructure advisory'],
    bio: ['O.P. Mishra is a retired officer of the Indian Administrative Service with more than 30 years of experience in government infrastructure advisory.'],
  },
  {
    slug: 'sanjeet-kumar',
    name: 'Sanjeet Kumar',
    role: 'Co-founder & Managing Director',
    photo: '/images/team/sanjeet-kumar.jpg',
    credentials: 'Finance expert · MBA · 16+ years in finance structuring and project finance',
    experience: '16+ years',
    qualifications: ['MBA'],
    focus: ['Firm strategy & governance', 'Finance structuring', 'Project finance'],
    bio: [
      'Sanjeet Kumar co-founded Spine Advisory and, as Managing Director, leads the firm’s strategy, governance and senior client relationships.',
      'A finance expert with an MBA and more than 16 years of experience in finance structuring and project finance, he brings together the firm’s finance, engineering and risk practices so that clients — from public authorities to infrastructure developers — receive one integrated team from feasibility through financial close and implementation.',
    ],
  },
  {
    slug: 'sujeet-kumar',
    name: 'Sujeet Kumar',
    role: 'Co-founder & Chief Executive Officer',
    photo: '/images/team/sujeet-kumar.jpg',
    credentials: 'PPP policy & finance · IIM Lucknow · 16+ years with Deloitte and Feedback Infra',
    experience: '16+ years',
    qualifications: ['Alumnus, IIM Lucknow'],
    focus: ['PPP policy & finance', 'Transaction advisory & PPP structuring', 'Delivery excellence'],
    bio: [
      'Sujeet Kumar is a co-founder of Spine Advisory and its Chief Executive Officer. An alumnus of IIM Lucknow, he has more than 16 years of experience in PPP policy and finance, including with Deloitte and with Feedback Infra.',
      'As CEO he is responsible for the firm’s advisory practices and engagement delivery, with a particular focus on infrastructure transaction advisory, project structuring and bid process management for public and private sector clients.',
    ],
  },
  {
    slug: 'dinesh-singh',
    name: 'Dinesh Singh',
    role: 'Finance & Transport Expert',
    photoUrl: '/assets/team/dinesh-singh.webp',
    credentials: 'CA (ICAI) and MBA · 20+ years in project finance',
    experience: '20+ years',
    qualifications: ['Chartered Accountant (ICAI)', 'MBA'],
    focus: ['Project finance', 'Transport'],
    bio: ['Dinesh Singh is a Chartered Accountant (ICAI) and MBA with more than 20 years of experience in project finance.'],
  },
  {
    slug: 'surendra-chopra',
    name: 'Surendra Chopra',
    role: 'Infrastructure Finance',
    photoUrl: '/assets/team/surendra-chopra.webp',
    credentials: 'ICAI · 20+ years in PPP advisory, financial modelling and project structuring',
    experience: '20+ years',
    qualifications: ['Chartered Accountant (ICAI)'],
    focus: ['PPP advisory', 'Financial modelling', 'Project structuring'],
    bio: ['Surendra Chopra is a Chartered Accountant (ICAI) with more than 20 years of experience in PPP advisory, financial modelling and project structuring.'],
  },
  {
    slug: 'vimlesh-kumar',
    name: 'Vimlesh Kumar',
    role: 'Transport Planning',
    photoUrl: '/assets/team/vimlesh-kumar.webp',
    credentials: 'M.Tech · 22+ years in quantity surveying, DPRs and multi-modal integration',
    experience: '22+ years',
    qualifications: ['M.Tech'],
    focus: ['Quantity surveying', 'Detailed project reports', 'Multi-modal integration'],
    bio: ['Vimlesh Kumar holds an M.Tech and has more than 22 years of experience in quantity surveying, detailed project reports (DPRs) and multi-modal integration.'],
  },
  {
    slug: 'prakash-gowda',
    name: 'Prakash Gowda',
    role: 'Business Development',
    photoUrl: '/assets/team/prakash-gowda.webp',
    credentials: '10+ years in strategy and transactions',
    experience: '10+ years',
    focus: ['Business development', 'Strategy', 'Transactions'],
    bio: ['Prakash Gowda works in business development and has more than 10 years of experience in strategy and transactions.'],
  },
  {
    slug: 'mohit-sinha',
    name: 'Mohit Sinha',
    role: 'Roadways and Transport',
    photoUrl: '/assets/team/mohit-sinha.webp',
    credentials: 'DU · 15+ years in procurement and business development',
    experience: '15+ years',
    qualifications: ['Delhi University'],
    focus: ['Roadways and transport', 'Procurement', 'Business development'],
    bio: ['Mohit Sinha (Delhi University) has more than 15 years of experience in procurement and business development in roadways and transport.'],
  },
  {
    slug: 'sumit-chaturvedi',
    name: 'Sumit Chaturvedi',
    role: 'Chief Financial Officer',
    photo: '/images/team/sumit-chaturvedi.jpg',
    credentials: 'Real estate & finance · MBA · 15+ years in planning and structuring',
    experience: '15+ years',
    qualifications: ['MBA'],
    focus: ['Financial strategy & control', 'Real estate & finance', 'Planning and structuring'],
    bio: [
      'Sumit Chaturvedi is Chief Financial Officer of Spine Advisory, responsible for the firm’s finance function, financial controls and statutory compliance.',
      'An MBA with more than 15 years of experience in planning and structuring, he also supports the firm’s real estate and finance mandates.',
    ],
  },
  {
    slug: 'ghulam-mohammad',
    name: 'Ghulam Mohammad',
    role: 'Infrastructure Finance',
    photoUrl: '/assets/team/ghulam-mohammad.webp',
    credentials: 'ICAI · 20+ years in PPP advisory, financial modelling and project structuring',
    experience: '20+ years',
    qualifications: ['Chartered Accountant (ICAI)'],
    focus: ['PPP advisory', 'Financial modelling', 'Project structuring'],
    bio: ['Ghulam Mohammad is a Chartered Accountant (ICAI) with more than 20 years of experience in PPP advisory, financial modelling and project structuring.'],
  },
  {
    slug: 'lovely-singh',
    name: 'Lovely Singh',
    role: 'Director – Operations',
    photo: '/images/team/lovely-singh.jpg',
    focus: ['Engagement operations', 'Quality & process management', 'Client service'],
    bio: [
      'Lovely Singh is Director – Operations at Spine Advisory, leading the firm’s operational backbone across engagements.',
      'The role covers engagement planning, resourcing, quality and process management, ensuring the firm’s multidisciplinary teams deliver on time and to standard for every client.',
    ],
  },
  {
    // VERIFY: Satyam Singh is not in the company profile. The profile stays hidden (draft) until the
    // designation, description and photograph are added in the Admin Panel.
    slug: 'satyam-singh',
    name: 'Satyam Singh',
    role: 'Designation to be confirmed',
    draft: true,
    focus: [],
    bio: [],
  },
];

/** Government empanelments (Empanelments and Government Associations page of the company profile). */
export const empanelments = [
  { short: 'NHAI & MoRTH', name: 'National Highways Authority of India and Ministry of Road Transport and Highways', role: 'Consultants for HAM, EPC, BOT and other projects under NHAI and MoRTH.', logoUrl: '/assets/clients/nhai.webp' },
  { short: 'NHLML', name: 'National Highways Logistics Management Limited', role: 'Consultants for HAM, EPC, BOT and other projects under NHLML, and Programme Management Consultant across its nationwide logistics and ropeway programmes.', logoUrl: '/assets/clients/nhlml.webp' },
  { short: 'DEA', name: 'Department of Economic Affairs, Ministry of Finance', role: 'Transaction advisors for PPP projects.', logoUrl: '' },
  // VERIFY: full names of MSIDC and MAHAPREIT are not given in the profile.
  { short: 'MSIDC', name: '', role: 'Consultants for the preparation of DPRs for road projects in Maharashtra, and DPR, design and proof consultants.', logoUrl: '' },
  { short: 'MAHAPREIT', name: '', role: 'Consultants for environmental, social and governance (ESG) transition.', logoUrl: '/assets/clients/mahapreit.webp' },
  { short: 'RLDA', name: 'Rail Land Development Authority', role: 'Financial and marketing consultants for various sites of Indian Railways.', logoUrl: '/assets/clients/rlda.webp' },
  { short: 'BSNL', name: 'Bharat Sanchar Nigam Limited', role: 'Transaction advisors for the monetisation of surplus land parcels.', logoUrl: '/assets/clients/bsnl.webp' },
];

/** National Footprint: the 12 locations on the map in the company profile. x and y place each marker on
 *  /assets/footprint/india-map.webp, in per cent of the image width and height. */
export const footprint = [
  { name: 'New Delhi', clients: 'NHAI, DSIIDC, MoRTH, NHLML', headquarters: true, x: 31.61, y: 27.61 },
  { name: 'UT of Jammu & Kashmir', clients: 'NHAI, NHLML', headquarters: false, x: 30.51, y: 7.37 },
  { name: 'Uttar Pradesh', clients: 'NHAI, MoRTH, NHLML, UPEIDA', headquarters: false, x: 49.51, y: 33.93 },
  { name: 'Patna & Gaya, Bihar', clients: 'NHAI, NHLML, BSRDC, BUIDCO', headquarters: false, x: 54.63, y: 40.49 },
  { name: 'Agartala, Tripura', clients: 'WAPCOS', headquarters: false, x: 80.38, y: 44.29 },
  { name: 'Indore, Madhya Pradesh', clients: 'MPRDC, NHAI, NHLML', headquarters: false, x: 35.76, y: 46.64 },
  { name: 'Nashik, Maharashtra', clients: 'NHAI, NHLML', headquarters: false, x: 19.8, y: 57.17 },
  { name: 'Mumbai, Maharashtra', clients: 'JNPA, MSRDC, MoRTH, NHAI, NHLML, CIDCO', headquarters: false, x: 17.77, y: 61.21 },
  { name: 'Pune, Maharashtra', clients: 'PMRDA, MSRDC, NHLML', headquarters: false, x: 23.94, y: 62.43 },
  { name: 'Andhra Pradesh', clients: 'NHAI, APRDC', headquarters: false, x: 48.28, y: 65.02 },
  { name: 'Chennai, Tamil Nadu', clients: 'NHLML, SIPCOT, TNRDC', headquarters: false, x: 39.9, y: 86.56 },
  { name: 'Calicut, Kerala', clients: 'NHAI, RBDCK, Viswa Samudra', headquarters: false, x: 28.7, y: 88.02 },
];

/** Pages hidden from the public navigation until verified or updated content is available. */
export const visibility = { testimonials: false, news: false, association: false };
