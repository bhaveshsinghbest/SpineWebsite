import type { Sector } from './types';

// Sectors (main menu → Sectors). One consolidated list: the former Industries and the Green Energy pillar
// are now sectors, Manufacturing is part of Real Estate & Industrial Townships and Urban Infrastructure is
// part of Urban Transport & Metro. Figures and project claims come from the company profile only; the
// descriptive sections explain the sector and the advisory offered and make no further claims.

export const sectors: Sector[] = [
  {
    slug: 'roads-highways',
    title: 'Roads & Highways',
    shortTitle: 'Roads & Highways',
    icon: 'add_road',
    tag: 'NHAI & MoRTH',
    banner: 'roads',
    metaDescription:
      'Consultants for 150+ highway projects under NHAI and MoRTH: HAM, EPC and BOT structuring, feasibility studies, DPRs and bid process management.',
    summary:
      'Project structuring, feasibility studies, DPRs and bid process management for national and state highways and expressways under HAM, EPC and BOT.',
    answer:
      'Spine Advisory is a consultant for over 150 projects across national and state highways and expressways, and has supported more than ₹20,000 crore of project value through technical and financial advisory. The firm supports project structuring, feasibility studies, DPR preparation and bid process management, with advisory that spans pre-construction planning to post-award contract oversight and implementation.',
    highlights: [
      'Consultants for 150+ projects across national and state highways and expressways',
      '₹20,000+ crore of project value supported through technical and financial advisory',
      'Empanelled consultants for HAM, EPC, BOT and other projects under NHAI and MoRTH',
      'Traffic analysis, risk allocation and commercial structuring',
      'Pre-construction planning through post-award contract oversight',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'India’s highway network is expanding rapidly under Bharatmala and PM Gati Shakti to boost connectivity and logistics efficiency. EPC, Hybrid Annuity (HAM) and BOT projects form the backbone of national and state-level highway development.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We support project structuring, feasibility studies, DPR preparation and bid process management. Our advisory spans pre-construction planning to post-award contract oversight and implementation, and we are empanelled as consultants for HAM, EPC, BOT and other projects under NHAI and the Ministry of Road Transport and Highways.',
        ],
        bullets: [
          'Deep familiarity with HAM, EPC, DBFOT and hybrid PPP frameworks',
          'Traffic analysis, risk allocation and commercial structuring',
          'Feasibility studies and detailed project reports',
          'Bid process management and post-award contract management',
        ],
      },
      {
        heading: 'Choosing and structuring the procurement model',
        body: [
          'The choice between EPC, Hybrid Annuity and BOT determines who carries construction, traffic and financing risk, and therefore what a bidder must price. Under HAM, the authority pays 40 per cent of the bid project cost during construction and the balance is recovered through semi-annual annuities with interest, which shifts traffic risk away from the concessionaire but makes cost of debt and construction efficiency decisive.',
          'For authorities, Spine assesses which model suits a given corridor, prepares bid documents and supports evaluation, so that the procurement route reflects traffic certainty, fiscal capacity and market appetite. For developers, bid-stage financial models test equity returns, debt sizing and annuity cash flows against realistic construction schedules.',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory is a consultant for over 150 projects across national and state highways and expressways, and has supported more than ₹20,000 crore of project value through technical and financial advisory.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'engineering', 'investment-banking', 'operations-risk'],
    faqs: [
      {
        q: 'What highway work does Spine Advisory do?',
        a: 'Spine Advisory is a consultant for over 150 projects across national and state highways and expressways, including HAM, EPC and BOT projects under NHAI and MoRTH. It supports project structuring, feasibility studies, DPRs and bid process management, and has supported more than ₹20,000 crore of project value through technical and financial advisory.',
      },
      {
        q: 'What is the Hybrid Annuity Model in Indian highway projects?',
        a: 'The Hybrid Annuity Model is a PPP structure in which the authority funds 40 per cent of the bid project cost during construction and the concessionaire funds the remaining 60 per cent. The concessionaire recovers its share through semi-annual annuities with interest, plus O&M payments, over the operations period. Toll collection remains with the authority, so the concessionaire does not carry traffic risk.',
      },
      {
        q: 'How is HAM different from BOT-Toll?',
        a: 'The main difference is who bears traffic risk. Under BOT-Toll, the concessionaire finances the project and recovers its investment from toll collections, so revenue depends on actual traffic. Under HAM, the authority collects tolls and pays the concessionaire fixed annuities, which reduces revenue uncertainty but makes construction cost, schedule and financing terms the main drivers of returns.',
      },
    ],
  },
  {
    slug: 'metro-transit',
    title: 'Urban Transport & Metro',
    shortTitle: 'Urban Transport & Metro',
    icon: 'subway',
    tag: 'Urban Mobility',
    banner: 'metro',
    metaDescription:
      'Metro corridor planning, station area development, DPRs, financial models and concession structuring: 50+ km of metro advisory and ₹5,000+ crore of projects.',
    summary:
      'Metro corridor planning, station area development, cost estimation, DPRs, financial models and concession structuring for urban transport.',
    answer:
      'Spine Advisory advises on metro corridor planning, station area development and cost estimation, with support that includes DPRs, financial models, concession structuring and bid design. The firm has supported the design and planning of over 50 km of metro advisory projects and advised on more than ₹5,000 crore of metro and urban mobility projects, including Pune Metro Lines 4 and 5 and the Mumbai–Navi Mumbai airport metro (Line 8).',
    highlights: [
      'Design and planning support for over 50 km of metro advisory projects',
      '₹5,000+ crore of metro and urban mobility projects advised',
      'Elevated and underground metro systems, including interchange stations',
      'Station area development and transit-oriented development',
      'Smart City mobility planning and transit infrastructure packaging',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'Metro systems, urban transit hubs and station redevelopment are reshaping urban mobility. Transit-oriented development, multi-modal integration and metro rail expansion are central to Smart City initiatives.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We advise on metro corridor planning, station area development and cost estimation. Support includes DPRs, financial models, concession structuring and bid design.',
        ],
        bullets: [
          'Experience in elevated and underground metro systems, including interchange stations',
          'Exposure to Smart City mobility planning and transit infrastructure packaging',
          'Cost estimation and financial modelling',
          'Concession structuring and bid design',
        ],
      },
      {
        heading: 'Transit-oriented development and station areas',
        body: [
          'The National Transit Oriented Development Policy, 2017 and the Value Capture Finance Policy Framework encourage cities to concentrate development around transit corridors and to capture part of the resulting increase in land value, through higher floor area ratios, betterment levies and land monetisation. Spine assesses development potential around stations and urban transit hubs and structures station area development alongside the transit project.',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory has supported the design and planning of over 50 km of metro advisory projects and advised on more than ₹5,000 crore of metro and urban mobility projects.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'engineering', 'investment-banking'],
    faqs: [
      {
        q: 'What metro work does Spine Advisory do?',
        a: 'Spine Advisory advises on metro corridor planning, station area development, cost estimation, DPRs, financial models, concession structuring and bid design. It has supported the design and planning of over 50 km of metro advisory projects and advised on more than ₹5,000 crore of metro and urban mobility projects, including Pune Metro Lines 4 and 5 and the Mumbai–Navi Mumbai airport metro (Line 8).',
      },
      {
        q: 'What does the Metro Rail Policy, 2017 require for new projects?',
        a: 'The Metro Rail Policy, 2017 requires new metro proposals seeking central assistance to include an alternatives analysis, a comprehensive mobility plan, and an assessment of economic returns. It makes a PPP component mandatory for central assistance, encourages transit-oriented development and value capture, and emphasises last-mile connectivity and multimodal integration with other public transport.',
      },
      {
        q: 'How can transit-oriented development help fund a metro?',
        a: 'Transit-oriented development helps fund a metro by capturing part of the land value increase that the line creates. Agencies can sell additional floor area, levy betterment charges, or develop and lease station and depot land. These receipts can support capital costs or operating deficits, provided the policy and planning framework is in place before construction.',
      },
    ],
  },
  {
    slug: 'railways',
    title: 'Railways & Intermodal Stations',
    shortTitle: 'Railways',
    icon: 'train',
    tag: 'RLDA & Intermodal Stations',
    banner: 'railways',
    metaDescription:
      'Railway land and intermodal station advisory: RLDA financial and marketing consultants and transaction advisor for intermodal stations at Ajni (Nagpur) and Katra.',
    summary:
      'Transaction, financial and marketing advisory for railway land, station sites and intermodal stations.',
    answer:
      'Spine Advisory is empanelled with the Rail Land Development Authority (RLDA) as financial and marketing consultants for various sites of Indian Railways, and is an exclusive transaction advisor for intermodal stations, including the Ajni (Nagpur) and Katra intermodal stations. The firm combines planning, financial structuring and bid process management for rail-linked and station-area developments.',
    highlights: [
      'Financial and marketing consultants for various Indian Railways sites (RLDA)',
      'Transaction advisor for intermodal stations at Ajni (Nagpur) and Katra',
      'Feasibility, financial modelling and bid process management',
      'Commercial development of railway land and station areas',
    ],
    sections: [
      {
        heading: 'Spine Advisory’s role',
        body: [
          'Spine Advisory is empanelled with the Rail Land Development Authority as financial and marketing consultants for various sites of Indian Railways, and acts as an exclusive transaction advisor for intermodal stations — hubs that bring rail, road and city transport together at one location.',
        ],
        bullets: [
          'Intermodal Station, Ajni (Nagpur)',
          'Intermodal Station, Katra',
          'Financial and marketing advisory for railway sites',
        ],
      },
      {
        heading: 'Railway land and station redevelopment',
        body: [
          'Station redevelopment programmes aim to upgrade passenger facilities and, in many cases, use surplus railway land for commercial development. The commercial case depends on the local real estate market, phasing of construction around live operations, and the structure under which development rights are granted. Spine provides market assessment, development-mix analysis, financial modelling and bid process management for such sites.',
        ],
      },
      {
        heading: 'Rail-linked logistics',
        body: [
          'Indian Railways’ Gati Shakti Multi-Modal Cargo Terminal policy simplified the process for building cargo terminals on railway or private land. Investors must still evaluate land, connectivity charges, traffic and operating costs carefully. The firm prepares techno-economic feasibility reports and financial models for rail-linked terminals as part of its logistics and multi-modal advisory.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'investment-banking', 'engineering'],
    faqs: [
      {
        q: 'What is an intermodal station?',
        a: 'An intermodal station is a transport hub where several modes — typically rail, bus, metro, taxis and private vehicles — meet at one location with integrated circulation, parking and passenger facilities. It shortens transfers between modes and often includes commercial development that helps fund the facility.',
      },
      {
        q: 'What does Spine Advisory do for the Rail Land Development Authority?',
        a: 'Spine Advisory is empanelled with the Rail Land Development Authority (RLDA) as financial and marketing consultants for various sites of Indian Railways. The work covers market assessment, financial analysis and the marketing of railway land and station sites for commercial development.',
      },
      {
        q: 'What is a Gati Shakti Cargo Terminal?',
        a: 'A Gati Shakti Cargo Terminal is a rail-linked freight terminal developed under Indian Railways’ Gati Shakti Multi-Modal Cargo Terminal policy. The policy allows terminals to be built on railway or non-railway land by private or public parties, with a simplified approval process, to encourage investment in rail-linked logistics.',
      },
    ],
  },
  {
    slug: 'ports-airports',
    title: 'Ports, Airports & Connectivity',
    shortTitle: 'Ports & Airports',
    icon: 'directions_boat',
    tag: 'Port & Airport Connectivity',
    banner: 'ports',
    metaDescription:
      'Planning and structuring of port access roads, airport link corridors and coastal infrastructure: consultants for Vadhvan Port and ₹4,000+ crore of port access.',
    summary:
      'Planning and structuring of port access roads, airport link corridors and coastal infrastructure under PPP and EPC.',
    answer:
      'Spine Advisory supports the planning and structuring of port access roads, airport link corridors and coastal infrastructure under PPP and EPC modes, with services that include pre-feasibility studies, model concession agreement drafting, financial modelling and stakeholder coordination. The firm is a consultant for more than ₹4,000 crore of port access and coastal corridor infrastructure, and for Vadhvan Port and its integrated connectivity projects.',
    highlights: [
      'Consultants for Vadhvan Port and integrated connectivity projects',
      '₹4,000+ crore of port access and coastal corridor infrastructure',
      'Pre-feasibility studies, MCA drafting and financial modelling',
      'Access infrastructure planning, concession design and risk assessment',
      'Alignment of port and airport projects with MMLP, highway and rail networks',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'Efficient port and airport access is vital for seamless cargo movement, export growth and multimodal integration. India is focusing on last-mile linkages and intermodal facilities to strengthen logistics efficiency.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We support the planning and structuring of port access roads, airport link corridors and coastal infrastructure under PPP and EPC modes. Our services include pre-feasibility studies, model concession agreement (MCA) drafting, financial modelling and stakeholder coordination.',
        ],
        bullets: [
          'In-house expertise in access infrastructure planning, concession design and risk assessment',
          'Capability to align port and airport projects with MMLP, highway and rail networks',
        ],
      },
      {
        heading: 'Key projects',
        body: [
          'Projects in the company profile include Vadhvan Port (project cost of more than ₹20,000 crore), the greenfield port at Bhavnapadu and Kakinada Anchorage Port.',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory is a consultant for more than ₹4,000 crore of port access and coastal corridor infrastructure, and for Vadhvan Port and its integrated connectivity projects.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'engineering', 'investment-banking'],
    faqs: [
      {
        q: 'What port and airport work does Spine Advisory do?',
        a: 'Spine Advisory plans and structures port access roads, airport link corridors and coastal infrastructure under PPP and EPC, through pre-feasibility studies, model concession agreement drafting, financial modelling and stakeholder coordination. It is a consultant for Vadhvan Port and its integrated connectivity projects and for more than ₹4,000 crore of port access and coastal corridor infrastructure.',
      },
      {
        q: 'What is the Sagarmala programme?',
        a: 'Sagarmala is the Government of India’s flagship programme for port-led development, administered by the Ministry of Ports, Shipping and Waterways. It covers port modernisation and new port development, port connectivity by road, rail and waterways, port-linked industrialisation and coastal community development.',
      },
      {
        q: 'Why does last-mile connectivity matter for ports and airports?',
        a: 'Last-mile connectivity matters because a port or airport is only as efficient as the roads, rail links and logistics facilities that serve it. Congested or missing access links add time and cost to every shipment; planning them with the terminal, and integrating them with highways, rail and logistics parks, protects the value of the main investment.',
      },
    ],
  },
  {
    slug: 'logistics-transportation',
    title: 'Logistics & Multi-Modal Infrastructure',
    shortTitle: 'Logistics',
    icon: 'warehouse',
    tag: 'MMLPs & PM Gati Shakti',
    banner: 'logistics',
    metaDescription:
      'Multi-modal logistics parks, dry ports, truck terminals and warehousing: MMLPs structured across India with ₹3,500+ crore of combined investment.',
    summary:
      'Planning, structuring and transaction support for multi-modal logistics parks, dry ports, truck terminals and warehousing zones.',
    answer:
      'Spine Advisory provides planning, structuring and transaction support for logistics parks, dry ports, truck terminals and warehousing zones, covering site assessment, DPRs, financial modelling and bid process management. The firm has structured multi-modal logistics parks (MMLPs) across India — including Chennai, Bengaluru, Indore, Nashik and Patna — with a combined investment of more than ₹3,500 crore, and drafted model concession agreements and bid documents adopted by central logistics programmes.',
    highlights: [
      'MMLPs structured across India with ₹3,500+ crore of combined investment',
      'Logistics parks at Chennai, Bengaluru, Indore, Nashik and Patna',
      'Model concession agreements and bid documents adopted by central logistics programmes',
      'HAM and lease model structuring for logistics and terminal assets',
      'Connectivity planning with expressways and industrial corridors',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'India’s logistics transformation is driven by multi-modal logistics parks, freight corridors and PM Gati Shakti. Integrating road, rail, port and air networks is crucial for reducing logistics cost and improving efficiency. The National Logistics Policy, 2022 works alongside the PM Gati Shakti National Master Plan to bring infrastructure planning across ministries onto a common platform.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We provide planning, structuring and transaction support for logistics parks, dry ports, truck terminals and warehousing zones. Our scope includes site assessment, DPRs, financial modelling and bid process management. As Programme Management Consultant for NHLML across its nationwide logistics programme, Spine also supports programme-level delivery.',
        ],
        bullets: [
          'Proficiency in HAM and lease model structuring for logistics and terminal assets',
          'Expertise in connectivity planning and integration with expressways and industrial corridors',
        ],
      },
      {
        heading: 'Multi-modal logistics parks',
        body: [
          'Multi-modal logistics parks combine rail, road and warehousing at a single location so that cargo can be consolidated, stored and transferred between modes efficiently. Spine has structured MMLPs at Chennai, Bengaluru, Indore, Nashik and Patna.',
        ],
        bullets: [
          'Cargo catchment and demand analysis',
          'Rail siding and road access assessment',
          'Phasing, capital cost and tariff modelling',
          'Bid process support for PPP logistics parks',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine has structured MMLPs across India, including in Tamil Nadu, Maharashtra and Andhra Pradesh, with a combined investment of more than ₹3,500 crore, and drafted model concession agreements and bid documents adopted by central logistics programmes.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'investment-banking', 'engineering'],
    faqs: [
      {
        q: 'Which logistics parks has Spine Advisory worked on?',
        a: 'Spine Advisory has structured multi-modal logistics parks across India, including at Chennai, Bengaluru, Indore, Nashik and Patna, with a combined investment of more than ₹3,500 crore. It has also drafted model concession agreements and bid documents adopted by central logistics programmes.',
      },
      {
        q: 'What is a multimodal logistics park?',
        a: 'A multimodal logistics park is a freight facility that combines rail and road connectivity with warehousing, container handling and value-added services at one location. It allows cargo to be consolidated and moved by the most efficient mode, reducing transport cost and time. Many MMLPs in India are being developed on PPP terms.',
      },
      {
        q: 'What is the National Logistics Policy, 2022?',
        a: 'The National Logistics Policy, 2022 is the Government of India’s framework to reduce logistics costs, improve logistics performance and build a data-driven decision support system. It works alongside the PM Gati Shakti National Master Plan, which brings infrastructure planning by multiple ministries onto a common digital platform.',
      },
    ],
  },
  {
    slug: 'ropeways-tourism',
    title: 'Ropeways & Tourism Infrastructure',
    shortTitle: 'Ropeways & Tourism',
    icon: 'landscape',
    tag: 'Parvatmala',
    banner: 'ropeway',
    metaDescription:
      'Ropeway advisory under HAM and PPP: route alignment, pre-feasibility, DPRs and bid structuring for 10+ ropeways, including Sonprayag–Kedarnath and Varanasi.',
    summary:
      'Route alignment, pre-feasibility, DPRs and bid process structuring for passenger ropeways and tourism infrastructure.',
    answer:
      'Spine Advisory offers advisory on route alignment, pre-feasibility, DPRs and bid process structuring for ropeways under HAM and PPP formats, from alignment planning to commercial structuring and project packaging. The firm has provided advisory support for over 10 ropeway projects across India, such as Sonprayag–Kedarnath and Varanasi, and is Programme Management Consultant for NHLML across its nationwide ropeway programme.',
    highlights: [
      'Advisory support for 10+ ropeway projects across India',
      'Programme Management Consultant for NHLML’s nationwide ropeway programme',
      'HAM-based concession models for passenger ropeways',
      'Route alignment, pre-feasibility studies and DPRs',
      'Financial modelling, environmental considerations and alignment optimisation',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'Ropeways are emerging as eco-friendly transport and tourism infrastructure in hilly, remote and heritage areas. The Parvatmala initiative and state tourism policies are accelerating cable car development.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We offer advisory on route alignment, pre-feasibility, DPRs and bid process structuring under HAM and PPP formats. Our role spans from alignment planning to commercial structuring and project packaging.',
        ],
        bullets: [
          'Proven capability in drafting HAM-based concession models for passenger ropeways',
          'Expertise in financial modelling, environmental considerations and alignment optimisation',
        ],
      },
      {
        heading: 'Key ropeway projects',
        body: ['Ropeway projects listed in the company profile:'],
        bullets: [
          'Sonprayag – Kedarnath (9.7 km)',
          'Hemkund Sahib (12.4 km)',
          'Varanasi Cantt. (3.75 km)',
          'Brahmagiri – Anjneri, Nashik (5.76 km)',
          'Bijli Mahadev (2.4 km)',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory has provided advisory support for over 10 ropeway projects across India, such as the Varanasi and Sonprayag–Kedarnath ropeways, and has helped unlock investment opportunities under the Parvatmala framework.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'engineering', 'investment-banking'],
    faqs: [
      {
        q: 'What ropeway projects has Spine Advisory advised on?',
        a: 'Spine Advisory has provided advisory support for over 10 ropeway projects across India. They include Sonprayag–Kedarnath (9.7 km), Hemkund Sahib (12.4 km), Varanasi Cantt. (3.75 km), Brahmagiri–Anjneri in Nashik (5.76 km) and Bijli Mahadev (2.4 km). The firm is also Programme Management Consultant for NHLML across its nationwide ropeway programme.',
      },
      {
        q: 'What is the Parvatmala programme?',
        a: 'Parvatmala, the National Ropeways Development Programme, is the Government of India’s initiative to develop ropeways as a safe, economical and eco-friendly alternative to roads in hilly, congested and heritage areas. It is implemented through National Highways Logistics Management Limited (NHLML) under the Ministry of Road Transport and Highways.',
      },
      {
        q: 'How is a passenger ropeway structured under HAM?',
        a: 'Under the Hybrid Annuity Model, the authority funds part of the ropeway’s capital cost during construction and pays the balance to the concessionaire as annuities over the operations period, along with operation and maintenance payments. The structure suits ropeways where fare revenue alone may not support full private financing, while keeping the operator responsible for performance.',
      },
    ],
  },
  {
    slug: 'wayside-amenities',
    title: 'Wayside Amenities',
    shortTitle: 'Wayside Amenities',
    icon: 'storefront',
    tag: 'Highway Facilities',
    banner: 'highway-mountains',
    metaDescription:
      'Transaction advisory for wayside amenities along India’s highways: 300+ sites covering more than 2,000 acres, with lease and development rights structuring.',
    summary:
      'Transaction advisory, lease structuring and bid process management for wayside amenity sites along highways and expressways.',
    answer:
      'Spine Advisory is an exclusive transaction advisor for wayside amenities, together with public facilities, intermodal stations and warehouse assets. Its wayside amenity mandates cover more than 300 sites and over 2,000 acres across India, for which the firm structures revenue models and lease and development rights and manages the bid process.',
    highlights: [
      'Exclusive transaction advisor for wayside amenities',
      '300+ wayside amenity sites across India',
      'More than 2,000 acres of highway land',
      'Revenue models, lease terms and development rights structuring',
      'Bid process management',
    ],
    sections: [
      {
        heading: 'What wayside amenities are',
        body: [
          'Wayside amenities are facilities located along highways and expressways for the convenience and safety of travellers and commercial drivers — typically fuel stations, food courts and restaurants, rest areas, toilets, parking and truck lay-bys. Developing them on highway land through private partners improves road safety and creates a source of non-toll revenue.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'Spine Advisory is an exclusive transaction advisor for wayside amenities, public facilities, intermodal stations and warehouse assets. For wayside amenity sites the firm structures revenue models, designs lease terms and development rights, and manages bid processes.',
        ],
        bullets: [
          'Site and market assessment',
          'Revenue model and lease structuring',
          'Bid documents and bid process management',
        ],
      },
      {
        heading: 'Scale',
        body: [
          'Spine’s wayside amenity mandates cover more than 300 sites across India, with a combined area of over 2,000 acres.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'investment-banking'],
    faqs: [
      {
        q: 'What is a wayside amenity?',
        a: 'A wayside amenity is a facility on a highway or expressway that serves travellers and commercial drivers, such as a fuel station, food court, rest area, toilets, parking or truck lay-by. Well-planned wayside amenities improve road safety by giving drivers places to rest, and generate revenue from highway land.',
      },
      {
        q: 'What does Spine Advisory do for wayside amenities?',
        a: 'Spine Advisory is an exclusive transaction advisor for wayside amenities, with mandates covering more than 300 sites and over 2,000 acres across India. It structures revenue models, lease terms and development rights for each site and manages the bid process through to award.',
      },
    ],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Industrial Townships',
    shortTitle: 'Real Estate & Townships',
    icon: 'apartment',
    tag: 'Land Monetisation',
    banner: 'urban',
    metaDescription:
      'Land monetisation, industrial townships and real estate advisory: ₹2,000+ crore of land-based projects structured, including Navi Mumbai Aerocity (667 acres).',
    summary:
      'Master planning support, feasibility analysis and transaction advisory for land-based developments, townships and land monetisation.',
    answer:
      'Spine Advisory provides master planning support, feasibility analysis and transaction advisory for land-based developments, including structuring revenue models, designing lease terms and managing bid processes. The firm has structured more than ₹2,000 crore of land-based projects, including industrial townships and product display centres, and its projects include Navi Mumbai Aerocity (667 acres).',
    highlights: [
      '₹2,000+ crore of land-based projects structured',
      'Navi Mumbai Aerocity (667 acres)',
      'Industrial townships and product display centres',
      'Lease and development rights structuring across real estate formats',
      'Market-facing financial models and investor positioning',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'Industrial townships, commercial hubs and real estate clusters are central to regional economic development. Government agencies are increasingly leveraging land monetisation and PPPs to unlock value.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We provide master planning support, feasibility analysis and transaction advisory for land-based developments. Our scope includes structuring revenue models, designing lease terms and managing bid processes.',
        ],
        bullets: [
          'Strong understanding of land-use planning, zoning and phased development strategies',
          'Experience in creating market-facing financial models and investor positioning frameworks',
        ],
      },
      {
        heading: 'Industrial townships',
        body: [
          'An industrial township succeeds when location, land cost, utilities, logistics links and incentives work together for the industries it is meant to attract. Spine supports the planning, phasing and financial structuring of industrial townships and related facilities such as product display centres, so that public land is developed in a way that investors can commit to.',
        ],
      },
      {
        heading: 'Key projects',
        body: ['Land-based projects in the company profile include:'],
        bullets: [
          'Navi Mumbai Aerocity (667 acres)',
          'Wayside amenity sites across India (300+ sites, 2,000+ acres)',
          'NIT Agartala, under WAPCOS',
          'Monetisation of surplus land parcels for BSNL',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory has structured more than ₹2,000 crore of land-based projects, including industrial townships and product display centres, and advised on lease and development rights structuring across multiple real estate formats.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'investment-banking', 'engineering'],
    faqs: [
      {
        q: 'Which land-based projects has Spine Advisory structured?',
        a: 'Spine Advisory has structured more than ₹2,000 crore of land-based projects, including industrial townships and product display centres. Its projects include Navi Mumbai Aerocity (667 acres), wayside amenity sites across India covering more than 2,000 acres, and NIT Agartala under WAPCOS.',
      },
      {
        q: 'What is public land monetisation?',
        a: 'Public land monetisation is the process by which government agencies unlock value from land they own, through long-term leases, joint development or PPP arrangements rather than outright sale. Proceeds can fund infrastructure, while transparent valuation and competitive bidding protect public interest.',
      },
      {
        q: 'What is a highest-and-best-use study?',
        a: 'A highest-and-best-use study identifies the legally permissible, physically possible and financially feasible use of a site that produces the greatest value. It compares development options against zoning rules, market demand and costs, and gives landowners and developers a defensible basis for planning, valuation and bidding decisions.',
      },
    ],
  },
  {
    slug: 'digital-infrastructure',
    title: 'Digital & Smart Infrastructure',
    shortTitle: 'Digital Infrastructure',
    icon: 'lan',
    tag: 'OFC, ITS & Command Centres',
    banner: 'digital',
    metaDescription:
      'OFC corridors, intelligent transport systems and digital command centres: OFC rollout along national expressways and digital integration in 200+ km of corridors.',
    summary:
      'Planning, costing and structuring of OFC networks, intelligent transport systems and command centres for transport corridors and smart cities.',
    answer:
      'Spine Advisory advises on the planning, costing and structuring of optical fibre cable (OFC) corridors, intelligent transport systems (ITS) and digital command centres, with a scope that includes DPR preparation, concession modelling and integration with broader infrastructure projects. The firm has supported OFC rollout along national expressways with an investment scope of more than ₹1,000 crore and advised on digital infrastructure integration in over 200 km of transport corridors.',
    highlights: [
      'OFC rollout along national expressways with ₹1,000+ crore investment scope',
      'Digital infrastructure integration in 200+ km of transport corridors',
      'HAM-based structuring of OFC projects aligned with highway development',
      'ICT components in Smart Cities: surveillance, signage and asset monitoring',
    ],
    sections: [
      {
        heading: 'Sector context',
        body: [
          'Digital infrastructure is foundational to modern transport systems, enabling smart operations, real-time monitoring and connected mobility. India is rapidly deploying OFC networks, ITS systems and command centres under Smart City and highway digitisation programmes.',
        ],
      },
      {
        heading: 'Spine Advisory’s role',
        body: [
          'We advise on the planning, costing and structuring of optical fibre cable (OFC) corridors, ITS and digital command centres. Our scope includes DPR preparation, concession modelling and integration with broader infrastructure projects.',
        ],
        bullets: [
          'Expertise in HAM-based structuring of OFC projects aligned with highway development',
          'Familiarity with ICT components in Smart Cities, including surveillance, signage and asset monitoring',
        ],
      },
      {
        heading: 'Impact',
        body: [
          'Spine Advisory has supported OFC rollout along national expressways with an investment scope of more than ₹1,000 crore, and advised on digital infrastructure integration in over 200 km of transport corridors.',
        ],
      },
    ],
    relatedPractices: ['digital-infrastructure', 'consulting', 'engineering'],
    faqs: [
      {
        q: 'What digital infrastructure does Spine Advisory advise on?',
        a: 'Spine Advisory advises on optical fibre cable corridors, intelligent transport systems and digital command centres, from planning and costing to DPRs and concession modelling. It has supported OFC rollout along national expressways with an investment scope of more than ₹1,000 crore and advised on digital infrastructure integration in over 200 km of transport corridors.',
      },
      {
        q: 'What are intelligent transport systems?',
        a: 'Intelligent transport systems use sensors, cameras, communication networks and software to monitor and manage traffic and assets. On highways and city roads they support incident detection, variable message signs, enforcement, tolling and asset monitoring, and they feed command centres that coordinate operations in real time.',
      },
    ],
  },
  {
    slug: 'energy-utilities',
    title: 'Energy & Utilities',
    shortTitle: 'Energy & Utilities',
    icon: 'bolt',
    tag: 'Renewables, Grid & Storage',
    banner: 'energy',
    metaDescription:
      'Advisory for renewable energy in solar, wind and hydropower, grid modernisation and energy storage: feasibility, structuring, financial modelling and ESG transition.',
    summary:
      'Feasibility, structuring and financial advisory for solar, wind and hydropower, grid modernisation and energy storage systems.',
    answer:
      'Spine Advisory applies the project structuring, financial modelling and bid process skills it uses across infrastructure to energy and utilities: renewable energy projects in solar, wind and hydropower, grid modernisation and energy storage systems. The firm is also empanelled with MAHAPREIT as consultants for environmental, social and governance (ESG) transition.',
    highlights: [
      'Renewable energy projects in solar, wind and hydropower',
      'Grid modernisation and energy storage systems',
      'Feasibility studies, financial modelling and project structuring',
      'Environmental, social and governance (ESG) transition advisory',
    ],
    sections: [
      {
        heading: 'Renewable energy',
        body: [
          'Solar, wind and hydropower projects depend on resource quality, land and transmission access, offtake terms and the cost of finance. Spine prepares feasibility studies and financial models that test these variables, and supports the structuring and procurement of projects for public agencies, developers and investors.',
        ],
        bullets: ['Solar', 'Wind', 'Hydropower'],
      },
      {
        heading: 'Grid modernisation and energy storage',
        body: [
          'As the share of variable renewable power grows, grids need modernised transmission and distribution, better monitoring and control, and energy storage that can shift supply to match demand. Storage projects in particular require careful structuring of capacity, duration, revenue streams and payment security. Spine helps agencies and developers assess the economics and procurement models for grid and storage investments.',
        ],
      },
      {
        heading: 'ESG transition',
        body: [
          'Infrastructure owners are increasingly expected to plan and report on environmental, social and governance outcomes. Spine Advisory is empanelled with MAHAPREIT as consultants for ESG transition, helping organisations set out practical, costed transition measures.',
        ],
      },
    ],
    relatedPractices: ['consulting', 'investment-banking', 'engineering'],
    faqs: [
      {
        q: 'What energy and utilities work does Spine Advisory do?',
        a: 'Spine Advisory provides feasibility studies, financial modelling and project structuring for renewable energy in solar, wind and hydropower, for grid modernisation and for energy storage systems. It is also empanelled with MAHAPREIT as consultants for environmental, social and governance (ESG) transition.',
      },
      {
        q: 'Why does energy storage matter for renewable power?',
        a: 'Energy storage matters because solar and wind generation varies through the day and across seasons. Batteries and other storage systems absorb surplus power and release it when demand is high, which helps keep the grid stable, reduces curtailment of renewable generation and allows a larger share of clean power to be used reliably.',
      },
    ],
  },
];
