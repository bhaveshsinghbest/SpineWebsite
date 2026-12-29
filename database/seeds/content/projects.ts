// Key projects from the company profile ("Key Projects" and the sector pages). Only facts the profile
// states are filled in: a client, size or role it does not give is left empty for the firm to complete
// in the Admin Panel (Project Management). VERIFY: the profile gives no project status, so every project
// starts as "ongoing" until the firm confirms it.

export interface SeedProject {
  slug: string;
  title: string;
  /** Slug of the sector (database/seeds/content/sectors.ts). */
  sector: string;
  client?: string;
  location?: string;
  /** Project size or value. */
  size?: string;
  /** Role of Spine Advisory. */
  role: string;
  summary: string;
  highlights?: string[];
  featured?: boolean;
}

const ROPEWAY_ROLE = 'Ropeway advisory: route alignment, pre-feasibility, DPR and bid process structuring under HAM / PPP';
const MMLP_ROLE = 'Planning, structuring and transaction support for the multi-modal logistics park';
const IMS_ROLE = 'Transaction advisor for the intermodal station';

export const projects: SeedProject[] = [
  // Roadways and highways
  {
    slug: 'nhai-morth-highway-projects',
    title: 'Highway projects under NHAI and MoRTH',
    sector: 'roads-highways',
    client: 'NHAI and MoRTH',
    location: 'National and state highways across India',
    size: '150+ projects · ₹20,000+ crore project value',
    role: 'Consultants for HAM, EPC, BOT and other projects under NHAI and MoRTH',
    summary: 'Consultancy for over 150 projects across national and state highways and expressways, supporting more than ₹20,000 crore of project value through technical and financial advisory.',
    highlights: ['150+ highway and expressway projects', '₹20,000+ crore of project value supported', 'HAM, EPC and BOT projects'],
    featured: true,
  },
  // Ropeways
  {
    slug: 'sonprayag-kedarnath-ropeway',
    title: 'Sonprayag – Kedarnath Ropeway',
    sector: 'ropeways-tourism',
    location: 'Sonprayag – Kedarnath, Uttarakhand',
    size: '9.7 km',
    role: ROPEWAY_ROLE,
    summary: 'A 9.7 km passenger ropeway between Sonprayag and Kedarnath, one of the ropeway projects for which Spine Advisory has provided advisory support.',
    highlights: ['9.7 km passenger ropeway'],
    featured: true,
  },
  {
    slug: 'hemkund-sahib-ropeway',
    title: 'Hemkund Sahib Ropeway',
    sector: 'ropeways-tourism',
    location: 'Hemkund Sahib, Uttarakhand',
    size: '12.4 km',
    role: ROPEWAY_ROLE,
    summary: 'A 12.4 km passenger ropeway to Hemkund Sahib, one of the ropeway projects for which Spine Advisory has provided advisory support.',
    highlights: ['12.4 km passenger ropeway'],
  },
  {
    slug: 'varanasi-cantt-ropeway',
    title: 'Varanasi Cantt. Ropeway',
    sector: 'ropeways-tourism',
    location: 'Varanasi, Uttar Pradesh',
    size: '3.75 km',
    role: ROPEWAY_ROLE,
    summary: 'A 3.75 km urban ropeway from Varanasi Cantt., one of the ropeway projects for which Spine Advisory has provided advisory support.',
    highlights: ['3.75 km urban ropeway'],
  },
  {
    slug: 'brahmagiri-anjneri-ropeway',
    title: 'Brahmagiri – Anjneri Ropeway, Nashik',
    sector: 'ropeways-tourism',
    location: 'Nashik, Maharashtra',
    size: '5.76 km',
    role: ROPEWAY_ROLE,
    summary: 'A 5.76 km passenger ropeway between Brahmagiri and Anjneri near Nashik, one of the ropeway projects for which Spine Advisory has provided advisory support.',
    highlights: ['5.76 km passenger ropeway'],
  },
  {
    slug: 'bijli-mahadev-ropeway',
    title: 'Bijli Mahadev Ropeway',
    sector: 'ropeways-tourism',
    location: 'Kullu, Himachal Pradesh',
    size: '2.4 km',
    role: ROPEWAY_ROLE,
    summary: 'A 2.4 km passenger ropeway to Bijli Mahadev, one of the ropeway projects for which Spine Advisory has provided advisory support.',
    highlights: ['2.4 km passenger ropeway'],
  },
  // Multi-modal logistics parks
  {
    slug: 'mmlp-chennai',
    title: 'Multi-Modal Logistics Park, Chennai',
    sector: 'logistics-transportation',
    location: 'Chennai, Tamil Nadu',
    role: MMLP_ROLE,
    summary: 'A multi-modal logistics park at Chennai, one of the MMLPs structured by Spine Advisory across India with a combined investment of more than ₹3,500 crore.',
  },
  {
    slug: 'mmlp-bengaluru',
    title: 'Multi-Modal Logistics Park, Bengaluru',
    sector: 'logistics-transportation',
    location: 'Bengaluru, Karnataka',
    role: MMLP_ROLE,
    summary: 'A multi-modal logistics park at Bengaluru, one of the MMLPs structured by Spine Advisory across India with a combined investment of more than ₹3,500 crore.',
  },
  {
    slug: 'mmlp-indore',
    title: 'Multi-Modal Logistics Park, Indore',
    sector: 'logistics-transportation',
    location: 'Indore, Madhya Pradesh',
    role: MMLP_ROLE,
    summary: 'A multi-modal logistics park at Indore, one of the MMLPs structured by Spine Advisory across India with a combined investment of more than ₹3,500 crore.',
  },
  {
    slug: 'mmlp-nashik',
    title: 'Multi-Modal Logistics Park, Nashik',
    sector: 'logistics-transportation',
    location: 'Nashik, Maharashtra',
    role: MMLP_ROLE,
    summary: 'A multi-modal logistics park at Nashik, one of the MMLPs structured by Spine Advisory across India with a combined investment of more than ₹3,500 crore.',
  },
  {
    slug: 'mmlp-patna',
    title: 'Multi-Modal Logistics Park, Patna',
    sector: 'logistics-transportation',
    location: 'Patna, Bihar',
    role: MMLP_ROLE,
    summary: 'A multi-modal logistics park at Patna, one of the MMLPs structured by Spine Advisory across India with a combined investment of more than ₹3,500 crore.',
  },
  // Intermodal stations
  {
    slug: 'intermodal-station-ajni-nagpur',
    title: 'Intermodal Station, Ajni (Nagpur)',
    sector: 'railways',
    location: 'Ajni, Nagpur, Maharashtra',
    role: IMS_ROLE,
    summary: 'An intermodal station at Ajni, Nagpur, bringing rail, road and city transport together at one hub; Spine Advisory is an exclusive transaction advisor for intermodal stations.',
  },
  {
    slug: 'intermodal-station-katra',
    title: 'Intermodal Station, Katra',
    sector: 'railways',
    location: 'Katra, Jammu & Kashmir',
    role: IMS_ROLE,
    summary: 'An intermodal station at Katra, bringing rail, road and city transport together at one hub; Spine Advisory is an exclusive transaction advisor for intermodal stations.',
  },
  // Ports
  {
    slug: 'vadhvan-port',
    title: 'Vadhvan Port',
    sector: 'ports-airports',
    location: 'Vadhvan, Palghar, Maharashtra',
    size: 'Project cost ₹20,000+ crore',
    role: 'Consultants for Vadhvan Port and its integrated connectivity projects',
    summary: 'A major greenfield port at Vadhvan in Maharashtra with a project cost of more than ₹20,000 crore; Spine Advisory is a consultant for the port and its integrated connectivity projects.',
    highlights: ['Project cost of more than ₹20,000 crore', 'Integrated connectivity projects'],
    featured: true,
  },
  {
    slug: 'bhavnapadu-greenfield-port',
    title: 'Greenfield Port at Bhavnapadu',
    sector: 'ports-airports',
    location: 'Bhavnapadu, Andhra Pradesh',
    role: 'Port and connectivity advisory',
    summary: 'A greenfield port at Bhavnapadu in Andhra Pradesh, one of the port projects in Spine Advisory’s portfolio.',
  },
  {
    slug: 'kakinada-anchorage-port',
    title: 'Kakinada Anchorage Port',
    sector: 'ports-airports',
    location: 'Kakinada, Andhra Pradesh',
    role: 'Port and connectivity advisory',
    summary: 'Kakinada Anchorage Port in Andhra Pradesh, one of the port projects in Spine Advisory’s portfolio.',
  },
  // Metro
  {
    slug: 'pune-metro-lines-4-5',
    title: 'Pune Metro Lines 4 and 5',
    sector: 'metro-transit',
    location: 'Pune, Maharashtra',
    role: 'Metro advisory: corridor planning, DPRs, financial models and concession structuring',
    summary: 'Metro Lines 4 and 5 in Pune, among the metro and urban mobility projects on which Spine Advisory has advised.',
  },
  {
    slug: 'mumbai-navi-mumbai-airport-metro-line-8',
    title: 'Mumbai – Navi Mumbai Airport Metro (Line 8)',
    sector: 'metro-transit',
    location: 'Mumbai – Navi Mumbai, Maharashtra',
    role: 'Metro advisory: corridor planning, DPRs, financial models and concession structuring',
    summary: 'Metro Line 8 connecting Chhatrapati Shivaji Maharaj International Airport, Mumbai with Navi Mumbai International Airport, among the metro projects on which Spine Advisory has advised.',
  },
  // Real estate, land monetisation and wayside amenities
  {
    slug: 'navi-mumbai-aerocity',
    title: 'Navi Mumbai Aerocity',
    sector: 'real-estate',
    location: 'Navi Mumbai, Maharashtra',
    size: '667 acres',
    role: 'Real estate and land monetisation advisory',
    summary: 'A 667-acre aerocity development at Navi Mumbai, one of the land-based projects in Spine Advisory’s real estate and land monetisation portfolio.',
    highlights: ['667 acres'],
  },
  {
    slug: 'wayside-amenities-across-india',
    title: 'Wayside Amenities across India',
    sector: 'wayside-amenities',
    location: 'Across India',
    size: '300+ sites · 2,000+ acres',
    role: 'Exclusive transaction advisor for wayside amenities',
    summary: 'Transaction advisory for more than 300 wayside amenity sites along India’s highways, covering over 2,000 acres.',
    highlights: ['300+ sites', '2,000+ acres'],
  },
  {
    slug: 'nit-agartala',
    title: 'NIT Agartala',
    sector: 'real-estate',
    client: 'WAPCOS',
    location: 'Agartala, Tripura',
    role: 'Advisory under WAPCOS',
    summary: 'A project at the National Institute of Technology, Agartala, undertaken by Spine Advisory under WAPCOS.',
  },
];
