export interface StorySection {
  id: string;
  label: string;
  heading: string;
  body: string[];
  highlight?: boolean;
}

export interface ChapterItem {
  number: string;
  slug: string;
  kicker: string;
  title: string;
  org: string;
  period: string;
  secondaryTag: string;
  externalUrl?: string;
  externalLabel?: string;
  image: string;
  summary: string;
  metrics: { label: string; value: string }[];
  sections: StorySection[];
}

export interface HighlightDrop {
  chapterSlug: string;
  kicker: string;
  title: string;
  image: string;
  objectPosition?: string;
}

export const BRIAN_PROFILE = {
  fullName: 'Trương Thế Bách',
  englishName: 'Brian',
  displayName: 'Trương Thế Bách',
  dob: '29/06/2005',
  hometown: 'Quảng Ninh · THPT Lê Chân',
  location: 'Hanoi, Vietnam',
  email: 'bachtruong29062005@gmail.com',
  ftuEmail: '2421110006@ftu.edu.vn',
  davEmail: 'TruongTheBach-QHQT50C11259@dav.edu.vn',
  phone: '+84 37 236 2558',
  facebookUrl: 'https://www.facebook.com/brian.thebach/',
  facebookLabel: 'facebook.com/brian.thebach',
  linkedinUrl: 'https://www.linkedin.com/in/bachtruong123/',
  linkedinLabel: 'linkedin.com/in/bachtruong123',
  githubUrl: 'https://github.com/Bachhhhhhhhhhhhhh',
  githubHandle: '@Bachhhhhhhhhhhhhh',
  eyebrow: 'LIVE SIGNAL · DUAL-DEGREE & DATA ERA',
  heroLine1: 'Trương Thế Bách',
  heroLine2: "opens Brian's Universe.",
  heroLead:
    'Brian / Digital Success Specialist at FCI (FPT Smart Cloud) · Dual-degree candidate in International Economics (FTU) × International Relations (DAV) — bridging AI cloud adoption, supply chain analytics, and 14+ published works.',
  heroCardBadge: 'Profile · 2005',
  heroCardTitle: "Brian's Universe",
  heroCardSummary:
    'A 13-chapter universe built from FCI Digital Success, logistics control towers, core banking systems, Scopus & Elsevier research, circular startups, and quiet conviction.',
  heroMetrics: [
    { value: '14+', label: 'publications' },
    { value: '02', label: 'dual degrees' },
    { value: '∞', label: 'systems built' },
  ],
  aboutKicker: 'MISSION LOG',
  aboutHeading: 'Quantitative rigor, diplomatic clarity, and built for real-world impact.',
  aboutBio:
    'Born in Quảng Ninh and based in Hanoi, Trương Thế Bách (Brian) is currently a Digital Success Specialist at FCI (FPT Smart Cloud) and a final-year dual-degree candidate in International Economics at Foreign Trade University and International Relations at the Diplomatic Academy of Vietnam (Class of 2027). Across FCI, Honda Vietnam, ECOP JSC, VietinBank, and the Ministry of Planning & Investment, he drives AI/cloud adoption and data-driven operations while publishing peer-reviewed research on AI, ESG, and circular value chains.',
  features: [
    {
      icon: 'sparkles' as const,
      title: 'Dual-lens thinking',
      description:
        'Economics without diplomacy is orphan numbers. Markets are shaped by geopolitics, and negotiations belong to those who master both.',
    },
    {
      icon: 'orbit' as const,
      title: 'Builder & operator',
      description:
        'From Digital Success at FCI (FPT Smart Cloud) and 3-tier warehouse models at Honda Vietnam to core banking BRDs at VietinBank and LightGBM pipelines at ECOP JSC.',
    },
    {
      icon: 'rocket' as const,
      title: 'Research with spine',
      description:
        '14+ publications across Elsevier, Scopus, Applied AI & ML, SR-ICYREB, and VEAM — testing every model against real policy friction.',
    },
  ],
  quote:
    '“Thị trường được định hình bởi địa chính trị. Đàm phán được quyết định bởi người hiểu cả luật chơi lẫn con số — và tôi chọn học cách nói cả hai thứ ngôn ngữ đó cùng một lúc.”',
  quoteAttribution: 'Trương Thế Bách (Brian) · Nguyễn Cơ Thạch Essay, Hanoi 2026',
  certifications: [
    'AWS Certified Data Analytics – Specialty (2026)',
    'IIBA Entry Certificate in Business Analysis – ECBA (2025)',
    'Google Data Analytics & IBM Data Analyst Professional (2025)',
    'HackerRank SQL Advanced (2026) · Cornell FinTech · NYU SPS Financial Planning',
    'IELTS Academic 7.5 · SAT 1540 · Vietnamese (Native) · Chinese (Intermediate)',
  ],
  skills: {
    operations: [
      'Logistics Cost Control',
      'Warehouse Capacity Modeling',
      'BPMN Process Mapping',
      'BRD / SRS & UAT',
      'Agile Product Roadmap',
      'Excel VBA & Financial Modeling',
      'Power BI (DAX)',
      'Tableau & Looker Studio',
    ],
    data: [
      'Python (Pandas, NumPy, Scikit-learn, LightGBM)',
      'SQL (MySQL, BigQuery)',
      'R & Stata',
      'Econometrics & Forecasting',
      'TypeScript / React / Vite',
      'Supabase & Vercel',
    ],
  },
};

export const CHAPTERS: ChapterItem[] = [
  {
    number: '01',
    slug: 'fci-digital-success-specialist',
    kicker: 'CURRENT ROLE · AI & CLOUD',
    title: 'FCI (FPT Smart Cloud) — Digital Success Specialist',
    org: 'FCI · FPT Smart Cloud · Hanoi',
    period: 'Current',
    secondaryTag: 'FCI · FPT',
    image: '/images/fyt-stage.jpg',
    summary:
      'Driving digital adoption, developer & enterprise enablement, and AI/cloud platform success across FPT Smart Cloud (FCI) products including FPT Token Factory.',
    metrics: [
      { label: 'Role', value: 'Digital Success Specialist' },
      { label: 'Organization', value: 'FCI (FPT Smart Cloud)' },
      { label: 'Focus', value: 'AI Cloud & Enablement' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Bridging AI Infrastructure & Real-World Adoption',
        body: [
          'As a Digital Success Specialist at FCI (FPT Smart Cloud), I sit at the intersection of product, developers, and enterprise users—turning powerful AI and cloud capabilities into intuitive, high-impact workflows.',
          'Building on my background in data engineering, business analysis, and technical documentation (including FPT Token Factory developer guides), I focus on helping users onboard smoothly, realize measurable value faster, and scale digital transformation.',
        ],
        highlight: true,
      },
      {
        id: 'execution',
        label: 'Execution',
        heading: 'Customer Journey, Technical Content & Ecosystem Growth',
        body: [
          'Combine analytical rigor with clear communication—translating complex cloud and AI platform capabilities into actionable onboarding paths, technical enablement assets, and data-backed adoption metrics.',
          'Partner cross-functionally with engineering, product, and growth teams to close user feedback loops and continuously elevate digital experience.',
        ],
      },
    ],
  },
  {
    number: '02',
    slug: 'honda-vietnam-bmlg',
    kicker: 'LOGISTICS & OPS',
    title: 'Honda Vietnam — BMLG Future Associate',
    org: 'Honda Vietnam Co., Ltd.',
    period: 'Jul 2026 – Sep 2026',
    secondaryTag: 'Honda VN',
    image: '/images/brian-hero.jpg',
    summary:
      'Logistics capacity planning, 3-tier stacked-package warehouse modeling, and North–South container optimization in Phuc Yen, Phu Tho.',
    metrics: [
      { label: 'Capacity Relief', value: '43,815 units/yr' },
      { label: 'Effective Expansion', value: '+70% warehouse' },
      { label: 'Container Load', value: '42 → 46.6 units' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Inside Logistics Business Management (BMLG)',
        body: [
          'Selected for the Honda Vietnam Future Associate 2026 (Season 2) program inside the Logistics Business Management (BMLG) department in Phuc Yen, Phu Tho.',
          'Rather than observing from the sidelines, I stepped directly into Northern Vietnam warehouse peak-season pressure—where physical inventory surged up to 67,641 units against a 17,680-unit base warehouse capacity.',
        ],
      },
      {
        id: 'execution',
        label: 'Execution',
        heading: '3-Tier Stacked-Package Modeling & Cost Control',
        body: [
          'Modeled 3-tier stacked-package storage architectures that compressed unit footprint from 1.7m down to 1.0m per unit, unlocking up to 70% effective capacity expansion and 43,815 unit-capacity relief annually.',
          'Built quantitative cost-benefit and break-even models comparing North–South container transfers (optimizing utilization from 42 to 46.6 units per container across 7-day lead times) against external warehouse outsourcing.',
        ],
        highlight: true,
      },
      {
        id: 'impact',
        label: 'Impact',
        heading: 'Variance Discipline & Digital Twins',
        body: [
          'Collected operational and investment data to analyze actual-versus-plan cost variances, tightening logistics cost control and standardizing work instructions for stacked-package storage.',
          'Also built interactive Power BI control towers and digital-twin Excel/web simulation models so operational leaders could stress-test peak-season trade-offs in real time.',
        ],
      },
    ],
  },
  {
    number: '03',
    slug: 'ecop-head-of-tech',
    kicker: 'TECH & DATA LEAD',
    title: 'ECOP Commerce & Services JSC',
    org: 'ECOP JSC · Hanoi',
    period: 'Nov 2025 – Present',
    secondaryTag: 'Leadership',
    image: '/images/brian-editorial.jpg',
    summary:
      'Head of Technology, Data & Business Analysis — directing Agile product roadmaps, data architecture, and LightGBM forecasting pipelines.',
    metrics: [
      { label: 'Role', value: 'Head of Tech & Data' },
      { label: 'Stack', value: 'Python · SQL · LightGBM' },
      { label: 'Scope', value: 'End-to-End E-commerce' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Owning Outcomes Without a Safety Net',
        body: [
          'As Head of Technology, Data, and Business Analysis at ECOP Commerce & Services JSC, I stepped into a role demanding both technical depth and strategic accountability.',
          'Here, there is no supervisor grading an exam—every product roadmap decision, data pipeline, and operational KPI directly impacts live e-commerce fulfillment.',
        ],
      },
      {
        id: 'execution',
        label: 'Execution',
        heading: 'Automated Pipelines & Predictive Intelligence',
        body: [
          'Directed technology strategy, managed the Agile product roadmap, and designed the end-to-end data architecture supporting e-commerce operations and order fulfillment.',
          'Built and operated automated data pipelines using Python, SQL, and LightGBM alongside BI dashboards to track operational KPIs, demand trends, and conversion rates.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '04',
    slug: 'vietinbank-ba-da',
    kicker: 'DIGITAL BANKING',
    title: 'VietinBank — Business & Data Analyst',
    org: 'VietinBank · Hanoi',
    period: 'Nov 2025 – Mar 2026',
    secondaryTag: 'FinTech',
    image: '/images/brian-hero.jpg',
    summary:
      'Core digital banking modules: as-is/to-be BPMN workflows, BRD & SRS authoring, cross-functional UAT, and SQL KPI monitoring.',
    metrics: [
      { label: 'Deliverables', value: 'BRD · SRS · BPMN' },
      { label: 'Verification', value: 'UAT & SQL KPIs' },
      { label: 'Domain', value: 'Core Digital Banking' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Precision Where Every Edge Case Matters',
        body: [
          'At Vietnam Joint Stock Commercial Bank for Industry and Trade (VietinBank), a single ambiguity in business analysis is never just a lost point—it can cascade into a live operational failure.',
          'Banking taught me patience with precision and the craft of translating technical specifications into clear business decisions everyone can align on.',
        ],
      },
      {
        id: 'execution',
        label: 'Execution',
        heading: 'Workflows, Specifications & UAT',
        body: [
          'Mapped as-is and to-be operational workflows, authored formal Business Requirements Documents (BRD) and Software Requirements Specifications (SRS), and designed BPMN process diagrams for digital banking modules.',
          'Coordinated User Acceptance Testing (UAT) across cross-functional engineering and business teams, monitoring live process performance KPIs through SQL queries.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '05',
    slug: 'mpi-sustainable-dev',
    kicker: 'PUBLIC POLICY',
    title: 'Ministry of Planning & Investment',
    org: 'Office of Sustainable Development',
    period: 'May 2024 – Jun 2025',
    secondaryTag: 'Policy & ESG',
    image: '/images/brian-editorial.jpg',
    summary:
      'Policy Research Intern researching national circular economy models, green growth frameworks, and ESG integration for supply chains.',
    metrics: [
      { label: 'Office', value: 'Sustainable Dev (MPI)' },
      { label: 'Focus', value: 'Circular Economy & ESG' },
      { label: 'Output', value: 'Policy Briefs & Forums' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Learning to Think for Real Decisions',
        body: [
          'I arrived at the Office of Sustainable Development (Ministry of Planning and Investment) full of classroom theory and quickly realized I had to relearn how rigor works in the real world.',
          'Every internal brief I drafted carried senior leadership names at the top—leaving zero room for vague exam-style prose. Rigor stopped being a way to impress; it became a responsibility.',
        ],
        highlight: true,
      },
      {
        id: 'execution',
        label: 'Execution',
        heading: 'National Frameworks & Multi-Stakeholder Workshops',
        body: [
          'Researched national sustainable development frameworks, green growth pathways, circular economy models, and ESG integration across manufacturing and supply chain enterprises.',
          'Drafted policy briefs and supported coordination of multi-stakeholder international workshops connecting public policy with enterprise execution.',
        ],
      },
    ],
  },
  {
    number: '06',
    slug: 'ftu-international-economics',
    kicker: 'DUAL DEGREE · FTU',
    title: 'Foreign Trade University — International Economics',
    org: 'FTU · International Economics',
    period: '2024 – May 2027',
    secondaryTag: 'FTU',
    image: '/images/uflp-ceyc.jpg',
    summary:
      'B.A. in International Economics (Minor: Business English) and Vice Head of Academic Affairs (R&D) at Circular Economy Youth Club (CEYC).',
    metrics: [
      { label: 'Program', value: 'International Economics' },
      { label: 'Minor', value: 'Business English' },
      { label: 'CEYC R&D', value: '100+ members' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Academics',
        heading: 'Quantitative & Economic Foundation at FTU',
        body: [
          'Pursuing a Bachelor of Economics in International Economics (Minor: Business English) at Foreign Trade University, Hanoi, graduating May 2027.',
          'Focused on quantitative and analytical foundations spanning Programming for Data Analysis, Econometrics, Probability & Mathematical Statistics, Financial Theory, E-commerce, and Research Methods.',
        ],
      },
      {
        id: 'leadership',
        label: 'Community',
        heading: 'Circular Economy Youth Club (CEYC)',
        body: [
          'As Vice Head of Academic Affairs (R&D) at CEYC FTU (Dec 2023 – May 2025), I designed and delivered a circular economy and sustainable operations curriculum for 100+ student members.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '07',
    slug: 'dav-international-relations',
    kicker: 'DUAL DEGREE · DAV',
    title: 'Diplomatic Academy of Vietnam',
    org: 'DAV · Class QHQT50C1',
    period: '2023 – May 2027',
    secondaryTag: 'Diplomacy',
    image: '/images/brian-dav-forum.jpg',
    summary:
      'B.A. in International Relations, Outstanding Research Award, Sinh Viên 5 Tốt, and External Relations for the DAV Student Union.',
    metrics: [
      { label: 'Class & ID', value: 'QHQT50C1 · K50' },
      { label: 'Honors', value: 'Outstanding Research' },
      { label: 'Standard', value: 'Sinh Viên 5 Tốt' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Why Both?',
        heading: 'Speaking Both Languages at Once',
        body: [
          'I chose to pursue International Economics at FTU and International Relations at DAV simultaneously—not to prove endurance, but because the real world does not operate in isolated silos.',
          'Markets are shaped by geopolitics. Trade agreements carry consequences measured in millions of livelihoods. Core focus areas include International Economic Relations, Global Governance, Digital Competence, and International Negotiation.',
        ],
        highlight: true,
      },
      {
        id: 'impact',
        label: 'Honors',
        heading: 'Research & Student Leadership at DAV',
        body: [
          'Recipient of the Outstanding Research Prize (Faculty of International Economics, DAV 2026), 3rd Prize in the Institutional Research Competition (DAV 2026), and active leader in External Relations for the DAV Student Union and SV5T DAV.',
        ],
      },
    ],
  },
  {
    number: '08',
    slug: 'ai-circular-economy-journal',
    kicker: 'JOURNAL PUBLICATION',
    title: 'AI as a Catalyst for Circular Economy',
    org: 'Applied AI & ML Journal · Vol. 2',
    period: 'Dec 2026',
    secondaryTag: 'DOI Published',
    externalUrl: 'https://doi.org/10.35912/aiml.v2.n1.p35-58.2026',
    externalLabel: 'Read DOI',
    image: '/images/journal-aiml.jpg',
    summary:
      'First & Corresponding Author: Dynamic Capabilities Framework & PRISMA 2020 bibliometric review of 1,423 records and 487 Scopus/WoS studies.',
    metrics: [
      { label: 'Role', value: 'First & Corr. Author' },
      { label: 'Dataset', value: '1,423 Scopus/WoS' },
      { label: 'Venue', value: 'Applied AI & ML (2026)' },
    ],
    sections: [
      {
        id: 'abstract',
        label: 'Study',
        heading: 'Sensing, Seizing & Reconfiguring Circularity with AI',
        body: [
          'Published in Applied AI and Machine Learning Journal (Goodwood Publishing, Vol. 2, No. 1, December 2026, pp. 35–58, E-ISSN: 3124-9167, DOI: 10.35912/aiml.v2.n1.p35-58.2026) and presented at GIGS 2026.',
          'Integrates Dynamic Capabilities Theory (DCT) with a PRISMA 2020 systematic literature review and VOSviewer bibliometric synthesis of 1,423 records (487 peer-reviewed Scopus/WoS studies from 2010–2024).',
        ],
        highlight: true,
      },
      {
        id: 'findings',
        label: 'Findings',
        heading: 'From Computer Vision to Autonomous ESG',
        body: [
          'Demonstrates how sensing capabilities rely on computer vision, NLP, and deep learning; seizing capabilities leverage genetic algorithms and fuzzy decision support; and reconfiguring capabilities transform linear supply chains into resilient circular ecosystems.',
        ],
      },
    ],
  },
  {
    number: '09',
    slug: 'elsevier-scopus-research-portfolio',
    kicker: '14+ PUBLICATIONS',
    title: 'Elsevier, Scopus Q1/Q2 & VEAM Awards',
    org: 'ECRA · Wiley · SR-ICYREB · VEAM',
    period: '2025 – 2026',
    secondaryTag: 'Best Paper',
    image: '/images/brian-vox-award.jpg',
    summary:
      '14+ peer-reviewed works spanning social commerce (Elsevier ECRA), Wiley Q1/Q2 manuscripts, semiconductor diplomacy, AI governance, and Best Paper at VEAM 2025.',
    metrics: [
      { label: 'Total Works', value: '14+ Publications' },
      { label: 'Top Awards', value: 'VEAM & ISSF Best Paper' },
      { label: 'Wiley Pipeline', value: 'Scopus Q1 & Q2' },
    ],
    sections: [
      {
        id: 'journals',
        label: 'Journals',
        heading: 'Elsevier, Scopus & International Proceedings',
        body: [
          'First author on extended S–O–R social commerce research accepted without revision in Electronic Commerce Research and Applications (Elsevier) and IJBMS (Scopus).',
          'First & Corresponding Author on two John Wiley & Sons manuscripts at Major Revision stage: Thunderbird International Business Review (Scopus Q1 / WoS ESCI) and Applied and Environmental Soil Science (Scopus Q2 / WoS ESCI).',
        ],
        highlight: true,
      },
      {
        id: 'conferences',
        label: 'Conferences',
        heading: 'SR-ICYREB 2026, VEAM 2025–2026 & Euréka',
        body: [
          'Best Paper Award at VEAM 2025, Best Research Award at 9th ISSF 2025, Semi-finalist at Euréka 2025 (Vietnamese Automotive ESG & Green FDI), Sole Author at VEAM 2026, and 3 published ISBN papers in Proceedings of SR-ICYREB 2026 (Semiconductor Technology Diplomacy, Digital Nudging & Cart Abandonment, and Circular Economy Gamification).',
        ],
      },
    ],
  },
  {
    number: '10',
    slug: 'fpt-young-talents-k26',
    kicker: 'FELLOWSHIP & HONORS',
    title: 'FPT Young Talents (FYT) K26 Fellow',
    org: 'FPT Corporation · National',
    period: 'Nov 2025 – Present',
    secondaryTag: 'FYT K26',
    image: '/images/fyt-stage.jpg',
    summary:
      'Selected nationally for FPT Corporation’s flagship young leader scholarship, executive mentorship, and K27 first-round candidate evaluator.',
    metrics: [
      { label: 'Cohort', value: 'FYT K26 Fellow' },
      { label: 'Service', value: '20 K27 Evaluations' },
      { label: 'Sponsor', value: 'FPT Corporation' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Fellowship',
        heading: 'Recognizing Real Standards',
        body: [
          'Being selected nationally into FPT Young Talents (FYT) K26 is a reminder that potential is never something we declare for ourselves—it is earned in front of leaders who know the difference between good and truly great.',
          'The fellowship combines full tuition support with direct mentorship from FPT executive leaders and a tight-knit community of builders across Vietnam.',
        ],
        highlight: true,
      },
      {
        id: 'giving-back',
        label: 'Impact',
        heading: 'Evaluating the Next Generation (K27)',
        body: [
          'Served as an official first-round evaluator for the FYT K27 cohort, reviewing and scoring 20 high-potential candidate applications and supporting community workshops.',
        ],
      },
    ],
  },
  {
    number: '11',
    slug: 'green-sort-circular-ai',
    kicker: 'CIRCULAR STARTUP',
    title: 'Green Sort — AI & Gamification',
    org: 'Web3 Ideathon Top 5 · Best MVP',
    period: '2025',
    secondaryTag: 'Best MVP',
    image: '/images/brian-stage-mic.jpg',
    summary:
      'Financial & Data Analyst for an AI-assisted circular supply chain & waste-sorting gamification platform piloted across 5,200 households.',
    metrics: [
      { label: 'Accuracy', value: '87% waste sorting' },
      { label: 'Pilot Reach', value: '5,200 households' },
      { label: 'Retention', value: '68% at 6 months' },
    ],
    sections: [
      {
        id: 'context',
        label: 'Mission',
        heading: 'Turning Waste Separation into Habit',
        body: [
          'Green Sort blends AI recognition, gamified behavioral incentives, and source-separation reverse logistics to make urban recycling intuitive and measurable.',
          'Won Top 5 at Web3 Ideathon, taking home both Best MVP and Most Popular Project awards.',
        ],
        highlight: true,
      },
      {
        id: 'impact',
        label: 'Metrics',
        heading: 'Real Household Validation',
        body: [
          'Achieved 87% waste-sorting accuracy across 350+ active test participants and piloted source-separation logistics with 5,200 households, sustaining a 68% 6-month retention rate.',
        ],
      },
    ],
  },
  {
    number: '12',
    slug: 'hanoidate-o2o-venture',
    kicker: 'O2O VENTURE',
    title: 'HanoiDate — Co-Founder (Finance & Data)',
    org: 'HanoiDate · O2O Platform',
    period: '2025',
    secondaryTag: 'Co-Founder',
    image: '/images/brian-vtv3-team.jpg',
    summary:
      'Co-founded a profitable O2O experience platform in Hanoi generating VND 150M revenue and VND 48M net profit in its first month post-MVP.',
    metrics: [
      { label: 'Month 1 Revenue', value: 'VND 150M' },
      { label: 'Net Profit', value: 'VND 48M (32%)' },
      { label: 'Early Users', value: '~2,000 (90% CSAT)' },
    ],
    sections: [
      {
        id: 'execution',
        label: 'Execution',
        heading: 'Unit Economics from Day One',
        body: [
          'As Co-Founder overseeing Finance and Data, I built pricing models, unit-economics tracking, and cohort analytics from the ground up so the venture was profitable immediately after MVP launch.',
          'Generated VND 150 million in revenue and VND 48 million in net profit during the very first month post-MVP across ~2,000 users—with 90% user satisfaction and 82% willingness to pay.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '13',
    slug: 'folio-mt-and-builder-lab',
    kicker: 'FULL-STACK BUILDER',
    title: 'Folio MT, Control Towers & 30+ Apps',
    org: 'Independent Engineering Lab',
    period: '2025 – 2026',
    secondaryTag: 'GitHub',
    externalUrl: 'https://github.com/Bachhhhhhhhhhhhhh',
    externalLabel: 'GitHub',
    image: '/images/grad-invite.png',
    summary:
      'Builder of Folio MT (Management Trainee & Business Case platform), Honda Logistics Digital Twin, IncotermIQ, ExcelForge Analytics, and 30+ interactive tools.',
    metrics: [
      { label: 'Flagship App', value: 'Folio MT (Web/PWA)' },
      { label: 'Ops Tools', value: 'Digital Twin & BAF' },
      { label: 'Craft', value: 'React · Python · SQL' },
    ],
    sections: [
      {
        id: 'builder',
        label: 'Builder Ethos',
        heading: 'If a Tool Should Exist, Build It',
        body: [
          'Beyond spreadsheets and papers, I build full-stack web applications and analytics tools to solve real problems for myself and my peers.',
          'Flagship builds include Folio MT (a full Management Trainee & Business Case learning workspace with Supabase, Google OAuth, and Drive reconciliation), Honda Logistics Digital Twin, IncotermIQ 2020, ExcelForge Analytics, Scholarly Review Studio, VLSFO BAF Dashboard, and a pixel-art DAV Graduation Invitation.',
        ],
        highlight: true,
      },
    ],
  },
];

export const HIGHLIGHT_DROPS: HighlightDrop[] = [
  {
    chapterSlug: 'fci-digital-success-specialist',
    kicker: 'CHAPTER 01 · ON STAGE',
    title: 'Speaking & Leading from the Front',
    image: '/images/brian-stage-mic.jpg',
    objectPosition: '50% 24%',
  },
  {
    chapterSlug: 'dav-international-relations',
    kicker: 'CHAPTER 07 · DIPLOMACY',
    title: 'Diplomatic Academy of Vietnam Forum',
    image: '/images/brian-dav-forum.jpg',
    objectPosition: '50% 22%',
  },
  {
    chapterSlug: 'elsevier-scopus-research-portfolio',
    kicker: 'CHAPTER 09 · HONORS',
    title: 'VOX Bilingual Stage & Awards',
    image: '/images/brian-vox-award.jpg',
    objectPosition: '50% 22%',
  },
];

export const HUMAN_PROFILE = {
  eyebrow: 'THE HUMAN SIDE · BEYOND THE CV',
  heroLine1: 'Trương Thế',
  heroLine2: 'Bách.',
  heroLead:
    'Không chỉ là những con số, dự án hay bài nghiên cứu. Đây là con người đứng sau tất cả — một chàng trai Quảng Ninh sinh năm 2005, hay đặt câu hỏi ngược dòng, thích làm những sản phẩm nhỏ dễ thương và tin vào sự tử tế của tri thức.',
  heroCardBadge: 'Con người · 29.06.2005',
  heroCardTitle: 'The Human Side',
  heroCardSummary:
    '6 lát cắt rất thật về cách Bách lớn lên, suy nghĩ, tự học lại từ đầu, đồng cảm với thế hệ mình và giữ trọn một nguyên tắc sống giản dị.',
  heroMetrics: [
    { value: '29.06', label: 'Quảng Ninh · 2005' },
    { value: '02', label: 'lăng kính nhìn đời' },
    { value: '01', label: 'nguyên tắc sống' },
  ],
  aboutKicker: 'THE STORY',
  aboutHeading: 'Tôi không bắt đầu từ một khoảnh khắc khai sáng.',
  aboutBio:
    'Không có buổi sáng nào tôi thức dậy và biết mình sinh ra để làm gì. Thay vào đó, tôi lớn lên cùng với một câu hỏi dai dẳng mà tôi chưa bao giờ thực sự thoát ra được: tại sao những quyết định tốt trên giấy tờ lại có thể tạo ra những hậu quả tệ trong đời thực? Câu hỏi đó giữ tôi luôn tỉnh táo trước mọi thứ chỉ đẹp trên bề mặt — và dẫn tôi đi tìm ý nghĩa thật sự sau từng con người, từng câu chuyện.',
  features: [
    {
      icon: 'sparkles' as const,
      title: 'Đứa trẻ của những câu hỏi',
      description:
        'Không có tham vọng trở thành người biết tất cả — chỉ giữ một thói quen bền bỉ là luôn hỏi sâu thêm một lớp trước khi gật đầu tin vào điều gì.',
    },
    {
      icon: 'orbit' as const,
      title: 'Kẻ mộng mơ thích mày mò',
      description:
        'Ngoài công việc và nghiên cứu, Bách thích tự code game arcade 1982, làm thiệp tốt nghiệp pixel-art ("Bạn là ai za? Mở thiệp nheee.") và đọc về văn hóa Việt, Đạo Mẫu.',
    },
    {
      icon: 'rocket' as const,
      title: 'Sự đồng cảm thầm lặng',
      description:
        'Ngay cả khi làm nghiên cứu độc lập, đề tài Bách chọn lại là nỗi cô đơn và trầm cảm ở sinh viên Việt Nam — vì sau mọi hệ thống luôn là cảm xúc của con người.',
    },
  ],
  quote:
    '“Tôi không có tham vọng trở thành người biết tất cả. Tôi chỉ có một cam kết đơn giản mà tôi giữ như một nguyên tắc sống: dù ở vị trí nào, tôi sẽ luôn đặt câu hỏi đúng hơn, hiểu sâu hơn những gì được nói trên bề mặt và đủ can đảm để nói ra điều mình tin là đúng, dù điều đó không bao giờ tiện để nghe.”',
  quoteAttribution: 'Trương Thế Bách (Brian) · Hà Nội, 2026',
  curiosities: [
    'Đặt câu hỏi ngược dòng',
    'Thiết kế web & Pixel Art',
    'Game Arcade cổ điển (Snake, Jumpman)',
    'Văn hóa Việt Nam & Đạo Mẫu',
    'Tâm lý học hành vi',
    'Viết luận & kể chuyện',
    'Địa chính trị & Lịch sử',
    'Tự tạo công cụ nhỏ giúp bạn bè',
  ],
  everydayPieces: [
    'Sinh ngày 29/06/2005 (Cự Giải)',
    'Lớn lên tại Quảng Ninh · THPT Lê Chân',
    'Sống và học tập tại phố Chùa Láng, Hà Nội',
    'Học để đối mặt, không phải để thi',
    'Tin vào sự tử tế và tiêu chuẩn cá nhân',
    'Thích biến ý tưởng đêm khuya thành sản phẩm thật',
  ],
};

export const HUMAN_CHAPTERS: ChapterItem[] = [
  {
    number: '01',
    slug: 'human-origin-quang-ninh',
    kicker: 'ORIGIN · 2005',
    title: 'Từ Quảng Ninh đến phố Chùa Láng',
    org: 'Quảng Ninh → Hà Nội',
    period: '2005 – Hiện tại',
    secondaryTag: 'Cội nguồn',
    image: '/images/brian-human-hero.jpg',
    summary:
      'Hành trình trưởng thành của một cậu học sinh sinh năm 2005 từ Trường Tiểu học Tràng An, THPT Lê Chân (Quảng Ninh) tới những năm tháng đại học sôi nổi tại Hà Nội.',
    metrics: [
      { label: 'Ngày sinh', value: '29 / 06 / 2005' },
      { label: 'Quê hương', value: 'Quảng Ninh' },
      { label: 'Hiện tại', value: 'Hà Nội, Việt Nam' },
    ],
    sections: [
      {
        id: 'roots',
        label: 'Cội nguồn',
        heading: 'Lớn lên cùng sự tò mò không yên',
        body: [
          'Sinh ra ngày 29/06/2005, lớn lên tại Quảng Ninh và trưởng thành qua những năm tháng ở THPT Lê Chân, tôi mang theo lên Hà Nội không phải một bản kế hoạch hoàn hảo, mà là sự tò mò bền bỉ về cách thế giới thực sự vận hành.',
          'Phố Chùa Láng trở thành nơi giao nhau của hai thế giới song song trong tôi — nơi tôi học cách lắng nghe nhiều góc nhìn trái ngược mà không đánh mất chính kiến của mình.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '02',
    slug: 'human-the-persistent-question',
    kicker: 'THE QUESTION',
    title: 'Câu hỏi dai dẳng chưa bao giờ cũ',
    org: 'Triết lý sống',
    period: 'Tự sự cá nhân',
    secondaryTag: 'Tư duy',
    image: '/images/brian-stage-mic.jpg',
    summary:
      'Tại sao những quyết định trông rất đẹp trên giấy tờ lại có thể tạo ra những hậu quả tệ trong đời thực? Câu hỏi khởi đầu mọi lựa chọn của Bách.',
    metrics: [
      { label: 'Khởi điểm', value: 'Một câu hỏi dai dẳng' },
      { label: 'Góc nhìn', value: 'Luật chơi × Con số' },
      { label: 'Tinh thần', value: 'Không sống trong 1 chiếc hộp' },
    ],
    sections: [
      {
        id: 'question',
        label: 'Khởi điểm',
        heading: 'Không có khoảnh khắc khai sáng nào cả',
        body: [
          'Tôi không bắt đầu hành trình này từ một khoảnh khắc khai sáng. Không có buổi sáng nào tôi thức dậy và biết mình sinh ra để làm gì. Thay vào đó, tôi lớn lên cùng với một câu hỏi dai dẳng mà tôi chưa bao giờ thực sự thoát ra được: tại sao những quyết định tốt trên giấy tờ lại có thể tạo ra những hậu quả tệ trong đời thực?',
          'Câu hỏi đó dẫn tôi đến kinh tế học. Và khi tôi nhận ra rằng kinh tế học mà không có ngoại giao thì chỉ là những con số mồ côi, nó lại dẫn tôi đến quan hệ quốc tế. Vì thế giới chưa bao giờ vận hành theo từng ngăn kiến thức tách rời.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '03',
    slug: 'human-learn-to-face-reality',
    kicker: 'UNLEARNING',
    title: 'Học để đối mặt, không phải để thi',
    org: 'Trưởng thành từ thực tế',
    period: '2024 – 2026',
    secondaryTag: 'Bản lĩnh',
    image: '/images/fyt-stage.jpg',
    summary:
      'Khoảnh khắc nhận ra sự chặt chẽ trong tư duy không phải để gây ấn tượng hay lấy điểm, mà là trách nhiệm với những người chịu ảnh hưởng từ quyết định của mình.',
    metrics: [
      { label: 'Bài học lớn', value: 'Sự chặt chẽ là trách nhiệm' },
      { label: 'Thái độ', value: 'Dám học lại từ đầu' },
      { label: 'Trưởng thành', value: 'Chịu trách nhiệm không lưới đỡ' },
    ],
    sections: [
      {
        id: 'unlearn',
        label: 'Học lại',
        heading: 'Khi không còn chỗ cho sự mơ hồ dễ thương',
        body: [
          'Có những giai đoạn tôi bước vào môi trường mới với đầu óc đầy lý thuyết và nhanh chóng nhận ra mình phải học lại từ đầu. Khi từng câu chữ mình viết có thể ảnh hưởng đến một quyết định thực sự, không còn chỗ cho sự mơ hồ dễ thương như trong bài thi nữa.',
          'Từ đó tôi hiểu ra một điều rất giản dị: tiềm năng không phải là thứ ta tự tuyên bố, mà là thứ được chứng minh qua những lần dám nhận trách nhiệm ngay cả khi không có ai sửa bài giúp mình.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '04',
    slug: 'human-quiet-empathy',
    kicker: 'EMPATHY',
    title: 'Viết về nỗi cô đơn của thế hệ mình',
    org: 'Góc nhìn nhân văn',
    period: '2026',
    secondaryTag: 'Đồng cảm',
    image: '/images/brian-vanmieu-friends.jpg',
    summary:
      'Giữa những chủ đề vĩ mô về AI, kinh tế tuần hoàn và địa chính trị, Bách dành một nghiên cứu độc lập để lắng nghe con đường tâm lý từ cô đơn đến trầm cảm ở sinh viên Việt Nam.',
    metrics: [
      { label: 'Chủ đề', value: 'Sức khỏe tinh thần sinh viên' },
      { label: 'Góc tiếp cận', value: 'Khoa học × Thấu cảm' },
      { label: 'Giá trị', value: 'Con người là trung tâm' },
    ],
    sections: [
      {
        id: 'empathy',
        label: 'Lắng nghe',
        heading: 'Sau mọi biểu đồ luôn là con người thật',
        body: [
          'Người ta hay nghĩ một người làm dữ liệu và phân tích sẽ khô khan. Nhưng với tôi, dữ liệu chỉ có ý nghĩa khi nó giúp ta nhìn thấy rõ hơn những điều con người đang âm thầm trải qua.',
          'Đó là lý do tôi viết công trình độc giả duy nhất về con đường tâm lý từ cảm giác cô đơn đến trầm cảm ở sinh viên đại học Việt Nam — như một cách để gọi tên đúng những áp lực vô hình mà chính thế hệ mình đang gánh trên vai.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '05',
    slug: 'human-playful-builder',
    kicker: 'PLAYFUL SOUL',
    title: 'Sau giờ làm: Pixel Art, Arcade & Văn hóa Việt',
    org: 'Thế giới riêng của Brian',
    period: 'Đời thường',
    secondaryTag: 'Sáng tạo',
    image: '/images/grad-invite.png',
    summary:
      'Một phiên bản rất đời thường và vui tính của Bách: tự vẽ thiệp tốt nghiệp pixel-art "Bạn là ai za? Mở thiệp nheee.", code game Snake 1982, Jumpman và tìm hiểu Đạo Mẫu Việt Nam.',
    metrics: [
      { label: 'Sở thích', value: 'Pixel Art & Web Apps' },
      { label: 'Giải trí', value: 'Retro Arcade 1982' },
      { label: 'Bản sắc', value: 'Yêu văn hóa Việt Nam' },
    ],
    sections: [
      {
        id: 'playful',
        label: 'Đời thường',
        heading: 'Nghiêm túc với công việc, nhưng không đánh mất sự hóm hỉnh',
        body: [
          'Nếu mở laptop của tôi vào một buổi tối muộn, bên cạnh các mô hình dữ liệu và bản thảo khoa học, bạn sẽ thấy một tấm thiệp mời tốt nghiệp phong cách pixel-art ghi dòng chữ: "Bạn là ai za? Mở thiệp nheee.", vài tựa game arcade tự làm như Snake 1982 hay Jumpman, và cả những cuốn sách về Đạo Mẫu Việt Nam.',
          'Tôi thích cảm giác tự tay làm ra một thứ nhỏ xinh khiến bạn bè mỉm cười — vì sự sáng tạo thực sự luôn bắt đầu từ niềm vui hồn nhiên như thế.',
        ],
        highlight: true,
      },
    ],
  },
  {
    number: '06',
    slug: 'human-simple-pledge',
    kicker: 'THE PLEDGE',
    title: 'Một lời cam kết giản dị với bản thân',
    org: 'Nguyên tắc sống',
    period: 'Suốt hành trình',
    secondaryTag: 'Cam kết',
    image: '/images/brian-vtv3-team.jpg',
    summary:
      'Không tham vọng biết tất cả — chỉ giữ vững sự trung thực trí tuệ, đặt câu hỏi đúng hơn và đủ can đảm nói ra điều mình tin là đúng.',
    metrics: [
      { label: 'Nguyên tắc 01', value: 'Đặt câu hỏi đúng hơn' },
      { label: 'Nguyên tắc 02', value: 'Hiểu sâu hơn bề mặt' },
      { label: 'Nguyên tắc 03', value: 'Can đảm nói điều đúng' },
    ],
    sections: [
      {
        id: 'pledge',
        label: 'Cam kết',
        heading: 'Giữ chuẩn mực ngay cả khi không ai nhìn thấy',
        body: [
          'Tôi không có tham vọng trở thành người biết tất cả. Tôi chỉ có một cam kết đơn giản mà tôi giữ như một nguyên tắc sống: dù ở vị trí nào, tôi sẽ luôn đặt câu hỏi đúng hơn, hiểu sâu hơn những gì được nói trên bề mặt và đủ can đảm để nói ra điều mình tin là đúng, dù điều đó không bao giờ tiện để nghe.',
          'Những cá nhân trưởng thành không được tạo nên chỉ bởi tài năng, mà bởi cơ hội — và sự dũng cảm dùng cơ hội đó cho điều gì lớn hơn chính bản thân mình.',
        ],
        highlight: true,
      },
    ],
  },
];

export const HUMAN_DROPS: HighlightDrop[] = [
  {
    chapterSlug: 'human-origin-quang-ninh',
    kicker: 'LÁT CẮT 01 · VĂN MIẾU HÀ NỘI',
    title: 'Nắng chiều bên những người bạn',
    image: '/images/brian-vanmieu-friends.jpg',
    objectPosition: '50% 30%',
  },
  {
    chapterSlug: 'human-simple-pledge',
    kicker: 'LÁT CẮT 06 · TUỔI TRẺ',
    title: 'Sinh Viên Thế Hệ Mới cùng đồng đội',
    image: '/images/brian-vtv3-team.jpg',
    objectPosition: '50% 35%',
  },
  {
    chapterSlug: 'human-playful-builder',
    kicker: 'LÁT CẮT 05 · PIXEL ART',
    title: 'Thiệp tốt nghiệp "Bạn là ai za?"',
    image: '/images/grad-invite.png',
    objectPosition: '50% 50%',
  },
];
