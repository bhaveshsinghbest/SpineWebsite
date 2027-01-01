import type { Practice } from './types';

// The five practices of Spine Advisory, in menu order. Item ids are the old WordPress URL
// slugs and drive redirects: do not rename them. Project management is one service (Engineering → PMC & PMUs);
// the former Information Technology practice was refocused on Digital Infrastructure (company profile). The old private-equity, venture-capital and
// angle-investment pages now redirect to the single 'investment' item.

export const practices: Practice[] = [
  {
    slug: 'consulting',
    title: 'Strategy and Management Consultant',
    icon: 'handshake',
    banner: 'highway-mountains',
    metaDescription:
      'Transaction advisory, project structuring, bid process management and financial modelling for infrastructure projects under HAM, BOT and EPC in India.',
    summary:
      'Structuring, procurement and financial advisory that takes infrastructure projects from concept to an awarded, bankable contract.',
    answer:
      'Consulting and Transaction Advisory at Spine Advisory covers the structuring, procurement and financial analysis of infrastructure projects for government authorities and private developers. The team prepares feasibility and financial models, selects the delivery model across HAM, BOT and EPC, drafts RFQ and RFP documents and concession agreements, and manages the bid process through to award and financial close.',
    tags: ['PPP Structuring', 'Bid Process Management', 'Financial Modelling'],
    items: [
      {
        id: 'transaction-advisory',
        title: 'Transaction Advisory',
        description:
          'End-to-end advice to authorities and developers on bringing an infrastructure project to market. The engagement spans project assessment, choice of delivery model, risk allocation, preparation of tender and contract documents, investor and lender engagement, and support through bid evaluation, negotiation and financial close. The aim is a transaction that is commercially viable for bidders, defensible for the authority and bankable for lenders.',
        deliverables: [
          'Transaction structure report',
          'Risk allocation matrix',
          'Tender and contract documents',
          'Bid evaluation report',
          'Financial close support',
        ],
      },
      {
        id: 'project-structuring',
        title: 'Project Structuring',
        description:
          'Structuring of infrastructure projects under Hybrid Annuity (HAM), Build-Operate-Transfer (BOT Toll and Annuity), EPC and other PPP formats. Spine evaluates revenue streams, payment mechanisms, concession period, viability gap funding requirements and the allocation of construction, traffic and financing risk, and drafts project-specific provisions aligned with the applicable Model Concession Agreement.',
        deliverables: [
          'Delivery model options analysis',
          'Value for money assessment',
          'Concession term sheet',
          'VGF requirement estimate',
        ],
      },
      {
        id: 'bid-process-management',
        title: 'Bid Process Management',
        description:
          'Management of the competitive procurement process on behalf of the authority. This includes drafting RFQ and RFP documents, setting qualification and evaluation criteria, conducting pre-bid meetings, responding to bidder queries, issuing addenda, and evaluating technical and financial bids. A transparent, well-documented process reduces the scope for disputes and supports approval by the competent authority.',
        deliverables: [
          'RFQ and RFP documents',
          'Pre-bid query responses and addenda',
          'Technical and financial evaluation reports',
          'Award recommendation note',
        ],
      },
      {
        id: 'strategy-planning',
        title: 'Strategy & Planning',
        description:
          'Strategic advice for public agencies and infrastructure companies on sector entry, portfolio prioritisation, organisational capability and long-range investment planning. Work typically combines market and policy assessment, competitor and pipeline analysis, and financial capacity review, and concludes in a phased plan with clear decision points, resource requirements and performance indicators that management can track.',
        deliverables: [
          'Market and policy assessment',
          'Project pipeline prioritisation',
          'Business plan',
          'Implementation roadmap',
        ],
      },
      {
        id: 'financial-modelling',
        title: 'Financial Modelling',
        description:
          'Construction of transparent, auditable project finance models for infrastructure assets. Models capture capital cost phasing, construction-period funding, revenue or annuity streams, operations and maintenance costs, debt sizing and repayment, taxation and returns to equity. Sensitivity and scenario analysis tests the project against traffic, cost, interest rate and schedule variations, supporting bid pricing, lender appraisal and authority decision-making.',
        deliverables: [
          'Project finance model',
          'Model assumptions book',
          'Sensitivity and scenario analysis',
          'Debt sizing and coverage ratios',
        ],
      },
      {
        id: 'economic-analysis',
        title: 'Economic Analysis',
        description:
          'Assessment of the economic case for public infrastructure, distinct from its financial return to an investor. Spine quantifies economic costs and benefits such as travel time savings, vehicle operating cost savings and accident reduction, applies appropriate shadow pricing, and computes economic internal rate of return and net present value to support appraisal and funding approvals.',
        deliverables: [
          'Economic cost-benefit analysis',
          'EIRR and ENPV computation',
          'Sensitivity analysis',
          'Appraisal note for approvals',
        ],
      },
      {
        id: 'concession-agreements',
        title: 'Contracts & Concession Agreements',
        description:
          'Drafting and review of model concession agreements, contracts and legal schedules for PPP and EPC projects. Spine customises concession terms to the needs of each sector — risk allocation, payment mechanisms, performance standards and termination provisions — and has drafted model concession agreements and bid documents adopted by central logistics programmes.',
        deliverables: [
          'Model concession agreement',
          'Contract and legal schedules',
          'Sector-specific concession terms',
          'Responses to bidder queries',
        ],
      },
      {
        id: 'techno-economic-valuation',
        title: 'Techno-Economic Valuation',
        description:
          'Integrated technical and financial assessment of a project or operating asset, typically required by lenders, investors or boards before committing capital. Spine reviews technical parameters, capital and operating cost estimates, implementation schedule, market demand and regulatory position, and combines these into a valuation and viability opinion that identifies key risks and the assumptions on which the conclusion depends.',
        deliverables: [
          'Techno-economic viability report',
          'Capital and operating cost review',
          'Demand and revenue assessment',
          'Key risk summary',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does a transaction advisor do on an infrastructure PPP project?',
        a: 'A transaction advisor structures the project and runs its procurement on behalf of the authority. This involves assessing viability, selecting the delivery model, allocating risk, drafting RFQ, RFP and concession documents, managing bidder interaction and evaluating bids. The advisor also supports negotiation and the conditions precedent to financial close, so that the awarded contract is both competitive and bankable.',
      },
      {
        q: 'How does Spine Advisory choose between HAM, BOT and EPC for a project?',
        a: 'The choice depends on the project\'s revenue certainty, the authority\'s budget capacity and the appetite of the private market for traffic and financing risk. Spine compares the options through financial modelling and a value for money assessment, examining fiscal outlay, risk transfer, bidder interest and lender acceptability, and recommends the model that best balances public cost against delivery certainty.',
      },
      {
        q: 'What is Viability Gap Funding and when does it apply?',
        a: 'Viability Gap Funding is a capital grant from the Government of India that supports PPP projects which are economically justified but fall short of financial viability. The scheme is administered by the Department of Economic Affairs, Ministry of Finance. Spine estimates the funding gap through the financial model, structures the bid parameter accordingly and prepares the documentation needed for the approval process.',
      },
      {
        q: 'What makes a financial model acceptable to lenders and authorities?',
        a: 'A model is acceptable when its logic is transparent, its assumptions are documented and sourced, and its outputs can be traced and tested. Spine separates inputs, calculations and outputs, avoids hard-coded values, includes integrity checks and provides an assumptions book. This allows lenders\' model auditors and authority reviewers to verify results and run their own sensitivities with confidence.',
      },
    ],
  },
  {
    slug: 'engineering',
    title: 'Engineering Services',
    icon: 'engineering',
    banner: 'railways',
    metaDescription:
      'Feasibility studies, traffic surveys, DPRs, detailed design, proof checking, safety audit and construction supervision for roads, railways and urban works.',
    summary:
      'Engineering studies, design review and supervision that carry infrastructure projects from feasibility through construction and operation.',
    answer:
      'Engineering Services at Spine Advisory span the technical lifecycle of infrastructure projects, from feasibility studies, traffic analysis and detailed project reports to design, proof checking and construction supervision. The team acts for authorities as Independent Engineer or Authority\'s Engineer and for developers as design and project management consultant, working to applicable IRC codes and MoRTH specifications.',
    tags: ['Detailed Project Reports', 'Independent Engineer', 'Road Safety Audit'],
    items: [
      {
        id: 'feasibility-report',
        title: 'Feasibility Report',
        description:
          'Pre-investment studies that establish whether a project is technically sound, economically justified and financially viable. Spine examines alignment options, site conditions, traffic or demand, preliminary cost estimates, environmental and social considerations and land requirements, and recommends whether and how the project should proceed. A rigorous feasibility study prevents costly changes of scope later in the project cycle.',
        deliverables: [
          'Feasibility study report',
          'Alignment options analysis',
          'Preliminary cost estimate',
          'Economic and financial viability assessment',
        ],
      },
      {
        id: 'traffic-analysis',
        title: 'Traffic Analysis',
        description:
          'Traffic surveys and forecasting for highway, urban and transport projects. Spine plans and conducts classified volume counts, origin-destination and axle load surveys, and turning movement counts, and analyses the data to estimate base-year traffic, growth rates, diverted and generated traffic, and capacity requirements. Forecasts inform lane configuration, pavement design, toll revenue estimates and the financial model.',
        deliverables: [
          'Traffic survey data and analysis',
          'Traffic forecast report',
          'Capacity and level of service analysis',
          'Toll revenue estimates',
        ],
      },
      {
        id: 'detailed-project-report',
        title: 'Detailed Project Report',
        description:
          'Preparation of detailed project reports (DPRs) that provide the technical basis for sanction, procurement and construction. A DPR covers topographic and geotechnical surveys, alignment design, pavement and structure design, drainage, quantities and cost estimates, land acquisition and utility shifting requirements, and environmental and social assessments, prepared in line with the applicable IRC codes, MoRTH specifications and client terms of reference.',
        deliverables: [
          'Detailed project report',
          'Engineering drawings',
          'Bill of quantities and cost estimate',
          'Land acquisition and utility shifting plans',
        ],
      },
      {
        id: 'detailed-design',
        title: 'Detailed Design',
        description:
          'Detailed engineering design of highways, bridges, structures and associated works for construction. Spine prepares geometric design, pavement design, structural design of bridges, culverts and retaining structures, and drainage and road furniture layouts, with supporting design calculations. Designs are developed to the applicable IRC codes and contract specifications and coordinated with the construction schedule.',
        deliverables: [
          'Design basis report',
          'Design calculations',
          'Good-for-construction drawings',
          'Quantity estimates',
        ],
      },
      {
        id: 'project-management-consulting',
        title: 'Project Management Consultancy & PMUs',
        description:
          'One project management service for authorities, owners and developers from pre-construction to completion: project planning and scheduling, cost management (budgets, estimates and monitoring), risk management, quality assurance, stakeholder coordination, and progress monitoring and reporting. Spine deploys technical and financial experts in on-site and remote Project Management and Monitoring Units (PMUs) that track KPIs, resolve bottlenecks and coordinate multi-agency tasks, and reviews contractor programmes, claims and payments so that delays and cost overruns are addressed early.',
        deliverables: [
          'Project master schedule and control framework',
          'Monthly progress and cost reports',
          'Risk and issue register',
          'Claims and payment review',
        ],
      },
      {
        id: 'project-implementation-operation',
        title: 'Project Implementation & Operation',
        description:
          'Support during commissioning and the operation and maintenance period of infrastructure assets. Spine monitors compliance with maintenance obligations and performance standards in the concession agreement, reviews maintenance programmes, and assesses asset condition through periodic inspections. In the Independent Engineer role, this includes certifying compliance and reporting on the concessionaire\'s performance during operations.',
        deliverables: [
          'Operation and maintenance compliance reports',
          'Asset condition inspection reports',
          'Maintenance programme review',
          'Performance standards monitoring',
        ],
      },
      {
        id: 'proof-checking',
        title: 'Proof Checking',
        description:
          'Independent verification of designs prepared by contractors or design consultants before construction. Spine checks design assumptions, loadings, calculations and drawings for structures, pavements and geometric elements against the applicable codes and contract requirements, and issues observations for resolution. Proof checking reduces the risk of structural deficiency, rework and disputes, and is frequently mandated by authorities for major structures.',
        deliverables: [
          'Proof checking observations',
          'Design compliance certificate',
          'Reviewed drawings record',
        ],
      },
      {
        id: 'safety-audit',
        title: 'Safety Audit',
        description:
          'Road safety audits at the feasibility, design, construction and pre-opening stages, and of existing roads in operation. Spine\'s auditors examine geometry, junctions, signage, markings, crash barriers, pedestrian facilities and work zone traffic management, and identify hazards with recommended corrective measures. Audits follow the approach set out in the IRC Manual on Road Safety Audit (IRC:SP:88).',
        deliverables: [
          'Road safety audit report',
          'Hazard identification register',
          'Recommended corrective measures',
          'Compliance verification report',
        ],
      },
      {
        id: 'construction-supervision',
        title: 'Construction Supervision',
        description:
          'Supervision of construction on behalf of the authority as Authority\'s Engineer for EPC contracts or Independent Engineer for PPP concessions. Spine reviews and approves contractor submissions, inspects works and materials testing, monitors progress against milestones, certifies payments and completion, and reports on quality and safety. The role requires impartial application of the contract between authority and contractor.',
        deliverables: [
          'Monthly progress reports',
          'Quality assurance and inspection records',
          'Payment and milestone certificates',
          'Completion certificates',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the role of an Independent Engineer on a PPP highway project?',
        a: 'An Independent Engineer is an impartial technical consultant appointed under the concession agreement to monitor the project on behalf of both the authority and the concessionaire. The Independent Engineer reviews designs, inspects construction, monitors progress, certifies milestones and completion, and during operations reports on compliance with maintenance obligations. Lenders also rely on these certifications.',
      },
      {
        q: 'How is an Authority\'s Engineer different from an Independent Engineer?',
        a: 'An Authority\'s Engineer supervises EPC contracts, while an Independent Engineer is appointed for PPP concessions such as BOT and HAM. Both review designs, inspect works and certify progress, but the Authority\'s Engineer administers an EPC contract on the authority\'s behalf, whereas the Independent Engineer acts impartially between authority and concessionaire under the concession agreement.',
      },
      {
        q: 'What does a detailed project report include?',
        a: 'A detailed project report includes the surveys, engineering design, cost estimates and implementation plan required to sanction and procure a project. Typical contents are topographic, geotechnical and traffic surveys, alignment and pavement design, structures, drainage, bill of quantities, land acquisition and utility shifting plans, environmental and social assessment, and an economic and financial analysis.',
      },
      {
        q: 'When should a road safety audit be carried out?',
        a: 'A road safety audit should be carried out at several stages: feasibility, preliminary and detailed design, during construction, before opening to traffic, and periodically on existing roads. Early audits are the most cost-effective because design changes are cheaper before construction. Pre-opening and operational audits identify hazards that emerge once the road carries real traffic.',
      },
    ],
  },
  {
    slug: 'operations-risk',
    title: 'Operation and Risk Advisory',
    icon: 'security',
    metaDescription:
      'Internal controls, contract management, operational risk, process re-engineering, SOPs and regulatory compliance for infrastructure and industrial firms.',
    summary:
      'Controls, process and compliance advisory that strengthens how infrastructure and industrial organisations run, report and manage risk.',
    answer:
      'Operation and Risk Advisory at Spine Advisory helps organisations design and test internal controls, manage contracts, reduce cost and meet regulatory obligations. The practice is led by Chartered Accountants and combines process review, risk assessment and documentation of standard operating procedures, with recommendations that management can implement and auditors can verify.',
    tags: ['Internal Controls', 'Risk Management', 'Regulatory Compliance'],
    items: [
      {
        id: 'internal-controls',
        title: 'Internal Controls',
        description:
          'Design, documentation and testing of internal financial controls. Under the Companies Act, 2013, boards of listed companies must confirm that internal financial controls are adequate and operating effectively, and statutory auditors report on them. Spine maps key processes, builds risk and control matrices, tests design and operating effectiveness, and reports gaps with practical remediation steps.',
        deliverables: [
          'Process narratives and flowcharts',
          'Risk and control matrix',
          'Control testing report',
          'Remediation plan',
        ],
      },
      {
        id: 'contract-management',
        title: 'Contract Management',
        description:
          'Support across the contract lifecycle for concession, EPC and service contracts. Spine builds obligation registers, tracks milestones and compliance with contractual conditions, reviews variations, change of scope and claims, and assists with documentation for dispute resolution. For authorities and concessionaires alike, disciplined contract administration preserves entitlements and reduces the risk of costly disputes.',
        deliverables: [
          'Contract obligation register',
          'Milestone and compliance tracker',
          'Change of scope and claims review',
          'Contract administration manual',
        ],
      },
      {
        id: 'operational-risk-management',
        title: 'Operational Risk Management',
        description:
          'Identification, assessment and mitigation of risks arising from people, processes, systems and external events. Spine facilitates risk workshops with management, develops a risk register with likelihood and impact ratings, defines risk appetite and key risk indicators, and sets out ownership and reporting arrangements so that the board receives a consistent, periodic view of the organisation\'s risk profile.',
        deliverables: [
          'Enterprise risk register',
          'Risk assessment methodology',
          'Key risk indicators',
          'Risk management policy',
        ],
      },
      {
        id: 'cost-minimization',
        title: 'Cost Minimization',
        description:
          'Structured review of operating and project costs to identify savings without compromising service levels or safety. Spine analyses spend by category, benchmarks unit costs, examines procurement practices, inventory and overheads, and assesses contract terms with major vendors. Recommendations are quantified, prioritised by ease of implementation and tracked against a baseline so that savings are realised rather than estimated.',
        deliverables: [
          'Spend analysis',
          'Cost benchmarking report',
          'Quantified savings plan',
          'Savings tracking framework',
        ],
      },
      {
        id: 'process-re-engineering',
        title: 'Process Re-engineering',
        description:
          'Redesign of business processes to remove redundancy, shorten cycle times and strengthen control. Spine documents current-state processes, identifies bottlenecks, duplicated approvals and manual workarounds, and designs future-state processes that align with the organisation\'s structure and systems. The work often precedes ERP implementation, so that technology is configured around an improved process rather than an inefficient one.',
        deliverables: [
          'Current-state process maps',
          'Gap and bottleneck analysis',
          'Future-state process design',
          'Implementation plan',
        ],
      },
      {
        id: 'accounting-financial-reporting',
        title: 'Accounting & Financial Reporting',
        description:
          'Support for accurate, timely and compliant financial reporting. Spine assists with Ind AS implementation and accounting policy papers, including complex areas such as service concession arrangements, revenue recognition and financial instruments. The team also streamlines month-end and year-end close, prepares management information packs and supports finance teams in responding to statutory audit requirements.',
        deliverables: [
          'Accounting policy papers',
          'Ind AS impact assessment',
          'Financial close calendar',
          'Management reporting pack',
        ],
      },
      {
        id: 'development-sop',
        title: 'Development of SOPs',
        description:
          'Preparation of standard operating procedures that set out how each activity is performed, by whom, with what approvals and within what timelines. Spine drafts SOPs for finance, procurement, project execution, stores and human resources, incorporating delegation of financial powers and embedded controls. Clear SOPs reduce dependence on individuals and give auditors and new staff a reliable reference.',
        deliverables: [
          'Standard operating procedure manuals',
          'Delegation of financial powers',
          'Process control checklists',
          'Staff orientation material',
        ],
      },
      {
        id: 'regulatory-compliance',
        title: 'Regulatory Compliance',
        description:
          'Review of an organisation\'s compliance with applicable corporate, tax, labour, environmental and sector-specific laws. Spine builds a compliance universe mapped to responsible owners and due dates, tests compliance status, and sets up a monitoring and certification process for management and the board. The objective is early identification of lapses and a documented compliance trail.',
        deliverables: [
          'Compliance universe and calendar',
          'Compliance status review',
          'Compliance certification framework',
          'Gap remediation plan',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do infrastructure companies need an internal controls review?',
        a: 'Infrastructure companies need an internal controls review because large, multi-site projects create significant exposure in procurement, contractor payments and asset accounting. A review confirms that controls are designed and operating as intended, supports the board\'s responsibility statements under the Companies Act, 2013, and gives lenders and auditors greater comfort over reported numbers and the use of project funds.',
      },
      {
        q: 'How is operational risk management different from internal audit?',
        a: 'Operational risk management is a continuous management process, whereas internal audit is an independent periodic assurance activity. Risk management identifies and rates risks, assigns owners and monitors mitigation. Internal audit then tests whether those controls and mitigations work. Spine helps establish the risk framework so that audit effort can be directed at the areas of greatest exposure.',
      },
      {
        q: 'What does a contract management engagement typically cover?',
        a: 'A contract management engagement typically covers obligation tracking, milestone monitoring, review of variations and claims, and documentation for dispute resolution. Spine reads the contract into a structured register, aligns it with the project schedule and payment records, and establishes reporting that shows management which obligations are due, which are at risk and where entitlements may be lost.',
      },
      {
        q: 'Should process re-engineering happen before an ERP implementation?',
        a: 'Yes, process re-engineering should ideally precede ERP implementation. Configuring software around existing inefficient processes tends to automate the inefficiency and increases customisation cost. Spine first documents and redesigns key processes, defines controls and approval hierarchies, and then translates the future-state design into business requirements that the ERP implementation partner can configure against.',
      },
    ],
  },
  {
    slug: 'investment-banking',
    title: 'Investment Banking',
    icon: 'account_balance',
    banner: 'urban',
    metaDescription:
      'Due diligence, valuation, private equity, venture and angel funding, debt syndication, project financing and deal structuring for Indian businesses.',
    summary:
      'Capital raising, valuation and transaction support that connects infrastructure and growth businesses with the right equity and debt.',
    answer:
      'Investment Banking and Capital Advisory at Spine Advisory helps companies and project developers raise equity and debt, value businesses and execute transactions. The practice undertakes due diligence and valuation, prepares information memoranda and financial models, approaches investors and lenders, and supports negotiation and documentation through to closing.',
    tags: ['Capital Raising', 'Valuation', 'Debt Syndication'],
    items: [
      {
        id: 'due-diligence',
        title: 'Due Diligence',
        description:
          'Financial, tax and commercial due diligence for acquisitions, investments and lending decisions. Spine examines quality of earnings, working capital, debt and contingent liabilities, related party transactions and tax exposures, and for infrastructure assets reviews concession terms, traffic or revenue history and maintenance obligations. Findings are presented with their effect on value and recommended protections in transaction documents.',
        deliverables: [
          'Financial due diligence report',
          'Quality of earnings analysis',
          'Key findings and red flags summary',
          'Transaction document recommendations',
        ],
      },
      {
        id: 'business-valuation',
        title: 'Business Valuation',
        description:
          'Independent valuation of businesses, shares and infrastructure assets for transactions, fund raising, restructuring, financial reporting and regulatory purposes. Spine applies income, market and asset approaches as appropriate, with discounted cash flow analysis typically central for concession assets with defined lives. Each report sets out methodology, key assumptions and sensitivities so that the conclusion can be understood and defended.',
        deliverables: [
          'Valuation report',
          'Discounted cash flow model',
          'Comparable company and transaction analysis',
          'Sensitivity analysis',
        ],
      },
      {
        id: 'investment',
        title: 'Investment',
        description:
          'Advisory to promoters and founders raising equity — private equity for growth, expansion or partial exit, venture capital for early-stage and growth companies, and first external capital from angel investors and networks. Spine assesses investment readiness, prepares the business plan, financial model, information memorandum and data room, identifies investors whose stage and sector focus fit, and manages the process through term sheet, due diligence and definitive agreements. Advice covers valuation, instrument choice (equity, CCPS, convertible notes), dilution, governance rights and exit terms.',
        deliverables: [
          'Investment readiness assessment',
          'Information memorandum and investor presentation',
          'Investor long list and outreach',
          'Valuation and instrument advice',
          'Term sheet and shareholder agreement negotiation support',
        ],
      },
      {
        id: 'debt-syndication',
        title: 'Debt Syndication',
        description:
          'Arrangement of term loans, working capital and refinancing facilities from banks and financial institutions. Spine prepares the credit proposal and financial projections, approaches lenders with an appetite for the sector and risk profile, compares sanctioned terms, and supports documentation and compliance with conditions precedent to disbursement. For operating infrastructure assets, refinancing can materially reduce interest cost and extend repayment.',
        deliverables: [
          'Credit information memorandum',
          'Lender identification and outreach',
          'Term sheet comparison',
          'Documentation and disbursement support',
        ],
      },
      {
        id: 'project-financing',
        title: 'Project Financing',
        description:
          'Limited-recourse financing of infrastructure projects, where debt is serviced from project cash flows. Spine sizes debt against cash flow coverage, structures the funding plan including equity, debt and any grant such as VGF, and coordinates with lenders, lenders\' engineers and legal counsel through appraisal, sanction and financial close. Careful structuring of the escrow and security package is central to lender comfort.',
        deliverables: [
          'Funding plan and debt sizing',
          'Bankable project information memorandum',
          'Lender appraisal support',
          'Financial close checklist',
        ],
      },
      {
        id: 'deal-structuring',
        title: 'Deal Structuring',
        description:
          'Design of transaction structures that balance the commercial, tax and regulatory objectives of the parties. Spine evaluates options such as share or asset acquisition, slump sale, joint ventures and staged investment, and advises on consideration mechanisms, earn-outs, and representations and warranties. The team works alongside legal and tax counsel to ensure the agreed structure can be implemented in practice.',
        deliverables: [
          'Structuring options paper',
          'Consideration and earn-out mechanics',
          'Transaction step plan',
          'Negotiation support',
        ],
      },
      {
        id: 'asset-management',
        title: 'Asset Management',
        description:
          'Advisory on the management of operating infrastructure and real estate portfolios to preserve and enhance value. Spine monitors asset performance against plan, reviews operating and maintenance costs, tracks lender covenants and concession obligations, and evaluates monetisation options. For portfolios being considered for an InvIT or REIT, the team assesses asset suitability and readiness under the applicable SEBI regulations.',
        deliverables: [
          'Asset performance dashboard',
          'Covenant and obligation monitoring',
          'Monetisation options assessment',
          'Periodic investor reporting',
        ],
      },
    ],
    faqs: [
      {
        q: 'How does Spine Advisory help an infrastructure developer raise project finance?',
        a: 'Spine helps an infrastructure developer raise project finance by preparing a bankable financial model and information memorandum, sizing debt against project cash flows and approaching suitable lenders. The team then supports lender appraisal, coordinates with lenders\' engineers and legal counsel, compares sanctioned terms and tracks conditions precedent through to financial close and first disbursement.',
      },
      {
        q: 'Which valuation methods does Spine use for infrastructure assets?',
        a: 'Spine primarily uses the discounted cash flow method for infrastructure assets because concession and annuity assets have defined lives and contracted or forecastable cash flows. Market approaches using comparable transactions or listed trusts are applied as cross-checks where reliable data exists. Each valuation documents the discount rate build-up, traffic or revenue assumptions and key sensitivities.',
      },
      {
        q: 'What is the difference between debt syndication and project financing?',
        a: 'Debt syndication is the process of arranging loans from one or more lenders, whereas project financing is a particular structure in which debt is repaid mainly from a project\'s own cash flows. Syndication may support corporate borrowing, working capital or refinancing. Project financing relies on ring-fenced cash flows, escrow arrangements and a security package over project assets.',
      },
      {
        q: 'Can Spine Advisory help evaluate an asset for an InvIT or REIT?',
        a: 'Yes, Spine can assess whether operating assets are suitable for transfer to an InvIT or REIT. The review covers cash flow stability, remaining concession life, debt and covenant position, and readiness under the SEBI (Infrastructure Investment Trusts) Regulations, 2014 or SEBI (Real Estate Investment Trusts) Regulations, 2014. Formal valuation and legal structuring are coordinated with the registered valuer and counsel.',
      },
    ],
  },
  {
    slug: 'digital-infrastructure',
    title: 'Digital Infrastructure',
    icon: 'lan',
    metaDescription:
      'Planning, costing and structuring of optical fibre (OFC) corridors, intelligent transport systems and digital command centres for India’s infrastructure.',
    summary:
      'Planning, costing and structuring of OFC corridors, intelligent transport systems and command centres, integrated with transport infrastructure.',
    answer:
      'Digital Infrastructure at Spine Advisory covers the planning, costing and structuring of optical fibre cable (OFC) corridors, intelligent transport systems (ITS) and digital command centres. The practice prepares DPRs and concession models and integrates digital assets with broader infrastructure projects, including HAM-based structuring of OFC projects aligned with highway development.',
    tags: ['OFC Corridors', 'Intelligent Transport Systems', 'Command Centres'],
    items: [
      {
        id: 'ofc-corridors',
        title: 'Optical Fibre Cable (OFC) Corridors',
        description:
          'Planning, costing and structuring of OFC corridors along highways, expressways and other transport corridors. Spine prepares DPRs and concession models for OFC projects, including Hybrid Annuity Model structuring aligned with highway development, so that the digital corridor is planned and procured together with the road it follows.',
        deliverables: ['OFC corridor DPR', 'Capital cost estimate', 'Concession and revenue model', 'Bid documents'],
      },
      {
        id: 'intelligent-transport-systems',
        title: 'Intelligent Transport Systems (ITS)',
        description:
          'Advisory on ITS for highways and urban transport: surveillance, signage, traffic and incident management and asset monitoring. Spine plans and costs the ICT components, defines how they integrate with the civil works and operations of the corridor, and structures their procurement within the wider project.',
        deliverables: ['ITS concept and component plan', 'Cost estimate', 'Integration requirements', 'Procurement structure'],
      },
      {
        id: 'command-centres',
        title: 'Command & Control Centres',
        description:
          'Planning, costing and structuring of digital command centres for smart city and highway digitisation programmes. The work covers the functions the centre must perform, the field systems that feed it, phasing and capital cost, and the delivery and operations model, so that real-time monitoring supports smart operations and connected mobility.',
        deliverables: ['Functional requirements', 'Capital and operating cost estimate', 'Delivery and operations model', 'DPR'],
      },
    ],
    faqs: [
      {
        q: 'What does Spine Advisory do in digital infrastructure?',
        a: 'Spine Advisory advises on the planning, costing and structuring of optical fibre cable corridors, intelligent transport systems and digital command centres. Its scope includes DPR preparation, concession modelling and integration with broader infrastructure projects. The firm has supported OFC rollout along national expressways with an investment scope of more than ₹1,000 crore.',
      },
      {
        q: 'How can an OFC project be structured under the Hybrid Annuity Model?',
        a: 'An OFC project can be structured under the Hybrid Annuity Model by pairing it with highway development: the authority funds part of the capital cost during construction and pays the balance as annuities over the operations period, while the corridor’s right of way is shared with the highway. This aligns the fibre rollout with the road programme and spreads the public outlay over time.',
      },
      {
        q: 'Why integrate digital infrastructure with transport projects?',
        a: 'Integrating digital infrastructure with transport projects lowers cost and disruption, because ducts, fibre, ITS equipment and power can be built with the civil works instead of being retrofitted. It also lets operators run the corridor with real-time monitoring, incident management and asset data from the first day of operations.',
      },
    ],
  },
];
