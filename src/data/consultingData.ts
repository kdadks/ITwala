export interface MegaMenuLink {
  label: string;
  href: string;
  description: string;
}

export interface ManagedServiceItem {
  id: string;
  title: string;
  category: 'consulting' | 'development';
  href: string;
  description: string;
  highlights: string[];
  pricingHint?: string;
  isActive: boolean;
  displayOrder: number;
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  recommendedServices: { label: string; href: string }[];
  relatedCaseStudySlugs: string[];
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  logo: string;
  href: string;
  challenge: string;
  solution: string;
  approach: string;
  technologies: string[];
  outcomes: { label: string; value: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ServicePackage {
  name: string;
  priceRange: string;
  cadence: string;
  idealFor: string;
  highlighted?: boolean;
  scope: string[];
  ctaText: string;
  serviceValue: string;
}

export const CONSULTING_MENU_ITEMS: MegaMenuLink[] = [
  {
    label: 'Fractional CTO & Technology Leadership',
    href: '/services/fractional-cto',
    description: 'Senior executive technology leadership without a full-time CTO hire.',
  },
  {
    label: 'Digital Transformation Consulting',
    href: '/services/digital-transformation',
    description: 'Modernise legacy systems, integrate apps, and transform operations.',
  },
  {
    label: 'Programme Recovery & Delivery Assurance',
    href: '/services/programme-recovery',
    description: 'Stabilise at-risk technology programmes with strong governance.',
  },
  {
    label: 'Technology Strategy & Architecture Assessment',
    href: '/services/technology-strategy',
    description: 'Target-state architecture, roadmaps, and investment business cases.',
  },
  {
    label: 'Technology Health Check',
    href: '/services/technology-health-check',
    description: 'Rapid 1–2 week diagnostic review of systems, vendors, and risks.',
  },
];

export const DEVELOPMENT_MENU_ITEMS: MegaMenuLink[] = [
  {
    label: 'Custom Software Development',
    href: '/services/custom-software-development',
    description: 'Tailored enterprise software, APIs, and scalable cloud platforms.',
  },
  {
    label: 'Web & Mobile Application Development',
    href: '/services/web-mobile-development',
    description: 'Modern React, Next.js, and React Native apps built for performance.',
  },
  {
    label: 'Product & MVP Development',
    href: '/services/product-development',
    description: 'From product discovery and UX to launched, investor-ready MVPs.',
  },
  {
    label: 'AI Integration & Business Automation',
    href: '/services/ai-automation',
    description: 'Practical AI workflows, intelligent agents, and process automation.',
  },
  {
    label: 'Managed Application Support',
    href: '/services/managed-application-support',
    description: 'Proactive maintenance, monitoring, enhancements, and reliability.',
  },
];

export const ACADEMY_MENU_ITEMS: MegaMenuLink[] = [
  {
    label: 'ITWala Academy Home',
    href: '/academy',
    description: 'Overview of programmes, tracks, and career outcomes.',
  },
  {
    label: 'All Courses & Programmes',
    href: '/courses',
    description: 'AI, ML, Agentic AI, Prompt Engineering, Product & Software courses.',
  },
  {
    label: 'AI Education Guide',
    href: '/ai-education-guide',
    description: 'Structured guide for beginners, professionals, and young learners.',
  },
  {
    label: 'Workshops & Free Resources',
    href: '/resources',
    description: 'Free guides, tutorials, roadmaps, and learning articles.',
  },
];

export const FRACTIONAL_CTO_PACKAGES: ServicePackage[] = [
  {
    name: 'CTO Advisory',
    priceRange: '€1,500–€2,000',
    cadence: 'per month',
    idealFor: 'Growing SMEs and founders needing monthly senior guidance.',
    scope: [
      'Monthly strategic technology meeting',
      'Architecture and technology reviews',
      'Vendor and supplier advisory',
      'Technology investment guidance',
      'Monthly written recommendation report',
    ],
    ctaText: 'Enquire About Advisory',
    serviceValue: 'Fractional CTO',
  },
  {
    name: 'Fractional CTO Core',
    priceRange: '€2,500–€3,500',
    cadence: 'per month',
    idealFor: 'Businesses actively scaling products, teams, or transformation.',
    highlighted: true,
    scope: [
      'Regular executive technology meetings',
      'Monthly technology roadmap management',
      'Vendor and engineering oversight',
      'Technology risk register',
      'Project and product governance',
      'Monthly executive reporting',
    ],
    ctaText: 'Book Core Discovery Call',
    serviceValue: 'Fractional CTO',
  },
  {
    name: 'Fractional CTO Embedded',
    priceRange: '€4,500–€6,000',
    cadence: 'per month',
    idealFor: 'Organisations needing hands-on leadership across engineering & board.',
    scope: [
      'Higher-involvement technology leadership',
      'Regular engineering team leadership',
      'Architecture governance and reviews',
      'Programme oversight and assurance',
      'Product roadmap management',
      'Executive and board reporting',
    ],
    ctaText: 'Discuss Embedded Leadership',
    serviceValue: 'Fractional CTO',
  },
];

export const TRANSFORMATION_PACKAGES: ServicePackage[] = [
  {
    name: 'Technology Health Check',
    priceRange: '€2,000–€4,000',
    cadence: '1–2 weeks',
    idealFor: 'Fast, independent clarity on risks, vendors, and priorities.',
    scope: [
      'Stakeholder interviews',
      'Existing technology assessment',
      'Application and vendor review',
      'Business process analysis',
      'Risk assessment & opportunity register',
      'Prioritised recommendations report',
    ],
    ctaText: 'Request Health Check',
    serviceValue: 'Technology Health Check',
  },
  {
    name: 'Strategy & Transformation Roadmap',
    priceRange: '€4,500–€8,000',
    cadence: '3–5 weeks',
    idealFor: 'Executive-ready blueprint before committing major investment.',
    highlighted: true,
    scope: [
      'Current-state assessment',
      'Target architecture design',
      'Technology strategy & build-vs-buy analysis',
      'AI and automation opportunities',
      'Investment business case',
      'Phased implementation roadmap & risk plan',
    ],
    ctaText: 'Discuss Strategy Roadmap',
    serviceValue: 'Technology Strategy',
  },
  {
    name: 'Programme Recovery & Leadership',
    priceRange: '€4,000–€8,000',
    cadence: 'per month',
    idealFor: 'Complex or delayed initiatives needing decisive turnaround.',
    scope: [
      'Programme health assessment',
      'Recovery roadmap & milestone re-baselining',
      'Governance structure & RAID controls',
      'Vendor and stakeholder management',
      'Executive reporting & delivery assurance',
    ],
    ctaText: 'Discuss Programme Recovery',
    serviceValue: 'Programme Recovery',
  },
  {
    name: 'End-to-End Digital Transformation',
    priceRange: '€15,000–€40,000+',
    cadence: 'programme scope',
    idealFor: 'Full transformation from strategy through launch and adoption.',
    scope: [
      'Business analysis & solution architecture',
      'Software implementation & integrations',
      'Workflow automation & AI capabilities',
      'Testing, deployment & change management',
      'Benefits realisation tracking',
    ],
    ctaText: 'Scope Transformation',
    serviceValue: 'Technology Transformation',
  },
];

export const TRANSFORM360_PHASES = [
  {
    number: '01',
    key: 'ASSESS',
    title: 'Assess',
    summary: 'Understand the organisation, current technology landscape, risks, and operational bottlenecks.',
    activities: [
      'Business stakeholder interviews',
      'Application inventory & process analysis',
      'Technology health & risk review',
      'Vendor and cost assessment',
    ],
    deliverable: 'Technology Assessment Report',
  },
  {
    number: '02',
    key: 'ARCHITECT',
    title: 'Architect',
    summary: 'Develop the target-state technology strategy, architecture, and investment business case.',
    activities: [
      'Target architecture definition',
      'Initiative prioritisation & dependencies',
      'Transformation roadmap design',
      'Investment business case & build-vs-buy',
    ],
    deliverable: 'Technology Strategy & Transformation Roadmap',
  },
  {
    number: '03',
    key: 'ACTIVATE',
    title: 'Activate',
    summary: 'Execute approved initiatives with disciplined delivery governance and engineering coordination.',
    activities: [
      'Programme mobilisation & governance',
      'Project management & vendor coordination',
      'Engineering & solution implementation',
      'Testing, integration & rollout',
    ],
    deliverable: 'Implemented Capabilities & Delivery Reports',
  },
  {
    number: '04',
    key: 'ASSURE',
    title: 'Assure',
    summary: 'Measure business benefits, manage ongoing risk, and drive continuous improvement.',
    activities: [
      'KPI & benefits realisation reviews',
      'Risk & security posture reviews',
      'Operational & performance optimisation',
      'Executive reporting & roadmap refresh',
    ],
    deliverable: 'Benefits Realisation & Continuous Improvement Report',
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    slug: 'healthcare',
    name: 'Healthcare & Wellness',
    shortName: 'Healthcare',
    tagline: 'Patient-first digital platforms, bookings, and operational efficiency.',
    description:
      'We help clinics, physiotherapy practices, healthcare providers, and wellness organisations streamline bookings, patient management, invoicing, and organic patient acquisition.',
    challenges: [
      'Manual appointment scheduling and follow-up administration',
      'Disconnected booking, payment, and invoicing systems',
      'Low online visibility for local and specialist clinics',
      'Need for reliable, privacy-aware patient platforms',
    ],
    solutions: [
      'Automated booking, payment, and invoicing portals',
      'Patient-friendly web platforms and mobile experiences',
      'Technical SEO and local organic growth programmes',
      'Technology health checks and vendor governance',
    ],
    recommendedServices: [
      { label: 'Digital Transformation Consulting', href: '/services/digital-transformation' },
      { label: 'Web & Mobile Development', href: '/services/web-mobile-development' },
      { label: 'AI Integration & Automation', href: '/services/ai-automation' },
    ],
    relatedCaseStudySlugs: ['kh-therapy', 'ayuh-clinic', 'uk-knee-clinic'],
  },
  {
    slug: 'manufacturing-distribution',
    name: 'Manufacturing & Distribution',
    shortName: 'Manufacturing',
    tagline: 'Digital ordering, B2B supply chain visibility, and workflow automation.',
    description:
      'We support manufacturers, raw material suppliers, and distributors moving from manual spreadsheets and phone orders to scalable B2B digital platforms.',
    challenges: [
      'Reliance on spreadsheets, emails, and manual order entry',
      'Limited visibility across catalogue, inventory, and B2B accounts',
      'Legacy software hindering operational scaling',
      'Need for pragmatic technology investment decisions',
    ],
    solutions: [
      'B2B e-commerce and bulk-order portals',
      'Application integration and process automation',
      'Technology strategy and ERP/vendor advisory',
      'Fractional CTO leadership during digital growth',
    ],
    recommendedServices: [
      { label: 'Fractional CTO & Leadership', href: '/services/fractional-cto' },
      { label: 'Custom Software Development', href: '/services/custom-software-development' },
      { label: 'Technology Health Check', href: '/services/technology-health-check' },
    ],
    relatedCaseStudySlugs: ['vishal-creations', 'nirchal'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    shortName: 'Professional Services',
    tagline: 'Streamlined client delivery, automated workflows, and modern digital presence.',
    description:
      'We partner with advisory firms, educators, clinics, and service organisations to automate repetitive administration, improve client experience, and build scalable digital platforms.',
    challenges: [
      'Time lost to manual scheduling, onboarding, and reporting',
      'Fragmented tools across CRM, billing, and communications',
      'Lack of internal senior technology leadership',
      'Staff needing practical AI productivity skills',
    ],
    solutions: [
      'AI workflow automation and system integrations',
      'Fractional CTO advisory and vendor oversight',
      'Custom client portals and learning platforms',
      'Practical AI training through ITWala Academy',
    ],
    recommendedServices: [
      { label: 'Fractional CTO & Leadership', href: '/services/fractional-cto' },
      { label: 'AI Integration & Automation', href: '/services/ai-automation' },
      { label: 'ITWala Academy', href: '/academy' },
    ],
    relatedCaseStudySlugs: ['eyogi-gurukul', 'pandit-rajesh-joshi'],
  },
  {
    slug: 'construction',
    name: 'Construction & Field Services',
    shortName: 'Construction & Field',
    tagline: 'Mobile-first coordination, dispatch visibility, and programme assurance.',
    description:
      'We help field-based and operations-heavy businesses replace paper processes with reliable web and mobile coordination, GPS tracking, and clear project governance.',
    challenges: [
      'Poor real-time visibility across field teams and jobs',
      'Manual reporting causing delays and billing leakage',
      'Complex software rollouts running over time or budget',
      'Disconnected mobile apps and back-office systems',
    ],
    solutions: [
      'Mobile apps with real-time tracking and verification',
      'Programme recovery and delivery assurance',
      'Cloud integration and operational dashboards',
      'Managed application support for mission-critical tools',
    ],
    recommendedServices: [
      { label: 'Programme Recovery & Assurance', href: '/services/programme-recovery' },
      { label: 'Web & Mobile Development', href: '/services/web-mobile-development' },
      { label: 'Managed Application Support', href: '/services/managed-application-support' },
    ],
    relatedCaseStudySlugs: ['seamus-foy-construction'],
  },
  {
    slug: 'startups',
    name: 'Startups & Technology Businesses',
    shortName: 'Startups & Tech',
    tagline: 'Product strategy, MVP delivery, and Fractional CTO guidance to scale.',
    description:
      'We help founders turn ambitious concepts into scalable products, combining senior architecture guidance, MVP engineering, AI integration, and cost-conscious technical leadership.',
    challenges: [
      'Building an MVP quickly without accruing crippling tech debt',
      'No full-time CTO to guide architecture and hiring',
      'Cloud and vendor costs growing faster than revenue',
      'Balancing product roadmap with customer delivery',
    ],
    solutions: [
      'Fractional CTO Embedded or Core leadership',
      'Product strategy and rapid MVP engineering',
      'AI-powered product features and automation',
      'Architecture reviews and scaling roadmaps',
    ],
    recommendedServices: [
      { label: 'Fractional CTO & Leadership', href: '/services/fractional-cto' },
      { label: 'Product & MVP Development', href: '/services/product-development' },
      { label: 'Technology Strategy', href: '/services/technology-strategy' },
    ],
    relatedCaseStudySlugs: ['how2doai', 'adamstown-info'],
  },
  {
    slug: 'charity',
    name: 'Charity & Non-Profit',
    shortName: 'Charity',
    tagline: 'Digital platforms, member engagement, and automated administration for registered charities.',
    description:
      'We support registered charities and community organisations in Ireland, including eYogi Gurukul and Hindu Association of Ireland, with accessible websites, online booking, payment workflows, and low-maintenance platforms tailored for volunteer-led teams.',
    challenges: [
      'Limited internal technical capacity and volunteer-run operations',
      'Manual registrations, event bookings, and fee collection',
      'Need for transparent, trustworthy, and accessible public platforms',
      'Keeping technology running costs predictable and sustainable',
    ],
    solutions: [
      'End-to-end digital platforms with automated registrations and payments',
      'Community portals, event calendars, and communications workflows',
      'Accessible, mobile-friendly web experiences for all age groups',
      'Reliable cloud hosting, maintenance, and practical handover support',
    ],
    recommendedServices: [
      { label: 'Digital Transformation Consulting', href: '/services/digital-transformation' },
      { label: 'Web & Mobile Development', href: '/services/web-mobile-development' },
      { label: 'Managed Application Support', href: '/services/managed-application-support' },
    ],
    relatedCaseStudySlugs: ['eyogi-gurukul', 'hindu-association-ireland'],
  },
  {
    slug: 'education',
    name: 'Education & EdTech',
    shortName: 'Education',
    tagline: 'Full-featured LMS platforms, live virtual classrooms, and scalable learning portals.',
    description:
      'We design and build complete digital learning ecosystems, including a full-blown Learning Management System (LMS) similar to Moodle for eYogi Gurukul, combining course management, live sessions, assessments, payments, and student progress tracking.',
    challenges: [
      'Delivering structured courses, assessments, and live classes from one platform',
      'Managing enrolments, attendance, progress, and certificates without spreadsheets',
      'Supporting global learners with reliable video and mobile-first access',
      'Reducing administrative overhead for educators and programme coordinators',
    ],
    solutions: [
      'Full-blown custom LMS platforms similar to Moodle',
      'Course authoring, modules, assignments, quizzes, and certificate generation',
      'Live WebRTC classroom integration and automated enrolment workflows',
      'Multi-currency payment integration and student analytics dashboards',
    ],
    recommendedServices: [
      { label: 'Custom Software Development', href: '/services/custom-software-development' },
      { label: 'Product & MVP Development', href: '/services/product-development' },
      { label: 'ITWala Academy', href: '/academy' },
    ],
    relatedCaseStudySlugs: ['eyogi-gurukul'],
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    slug: 'seamus-foy-construction',
    title: 'Seamus Foy & Sons Construction Digital Presence',
    client: 'Seamus Foy & Sons',
    industry: 'Construction & Field Services',
    category: 'Web Platform',
    logo: '',
    href: 'https://seamusfoyconstruction.com',
    challenge:
      'A 4th generation family-run building contractor in Co. Offaly, Ireland needed a modern digital presence to showcase bespoke residential builds, architectural extensions, renovations, heritage restorations, and commercial projects across Ireland and Leinster.',
    solution:
      'Delivered a clean, responsive construction website structured around core building services, project discovery, and direct client enquiry pathways.',
    approach: 'Information architecture, mobile-first responsive web build, local SEO foundations, and streamlined enquiry flow.',
    technologies: ['Responsive Web', 'Local SEO', 'Performance Optimisation', 'Analytics'],
    outcomes: [
      { value: '4th Gen', label: 'Family Heritage' },
      { value: 'Ireland', label: 'Regional Focus' },
      { value: 'Full Suite', label: 'Service Showcase' },
    ],
  },
  {
    slug: 'kh-therapy',
    title: 'KH Therapy, Automated Clinic Operations',
    client: 'KH Therapy',
    industry: 'Healthcare & Wellness',
    category: 'Healthcare',
    logo: '/images/KH.png',
    href: 'https://khtherapy.ie/',
    challenge:
      'Managing physiotherapy bookings, payments, and invoicing manually consumed valuable clinical time and created friction for patients.',
    solution:
      'Built a professional healthcare web platform in Ireland with fully automated booking, online payments, and invoicing workflows tailored to clinic operations.',
    approach: 'Process mapping, UX redesign, payment gateway integration, and ongoing technical support.',
    technologies: ['Node.js', 'Supabase', 'SumUp Payments'],
    outcomes: [
      { value: '1,500+', label: 'Treatments Managed' },
      { value: '98%', label: 'Recovery Rate' },
      { value: '12', label: 'Clinical Services' },
    ],
    testimonial: {
      quote:
        "ITWala built us a professional site with fully automated Booking, Payment & Invoicing. We've successfully managed 1,500+ treatments with a 98% recovery rate. Excellent technical support!",
      author: 'KH Therapy',
      role: 'Physiotherapy Clinic, Ireland',
    },
  },
  {
    slug: 'vishal-creations',
    title: 'Vishal Creations, B2B Digital Ordering Platform',
    client: 'Vishal Creations',
    industry: 'Manufacturing & Distribution',
    category: 'E-commerce',
    logo: '/images/VC Logo.png',
    href: 'https://www.vishalcreations.com',
    challenge:
      'A growing plastic and chemical raw materials supplier relied heavily on manual B2B enquiries and offline ordering, slowing response times.',
    solution:
      'Engineered a modern B2B web platform showcasing product specifications, bulk supply options, and streamlined online order requests.',
    approach: 'Catalogue architecture, responsive frontend build, payment readiness, and Vercel deployment.',
    technologies: ['Next.js', 'Tailwind CSS', 'Stripe', 'Vercel'],
    outcomes: [
      { value: '500+', label: 'B2B Clients' },
      { value: '+40%', label: 'Online Order Growth' },
      { value: '20+', label: 'Product Lines' },
    ],
    testimonial: {
      quote:
        'Their product development expertise helped us achieve a 40% increase in online orders and successfully serve 500+ B2B clients. A true game-changer for our business.',
      author: 'Vishal Creations',
      role: 'Manufacturing & B2B Supply',
    },
  },
  {
    slug: 'how2doai',
    title: 'How2doAI, AI Tools Discovery Platform',
    client: 'How2doAI',
    industry: 'Startups & Technology',
    category: 'Web Platform',
    logo: '/images/logo.png',
    href: 'https://www.how2doai.com',
    challenge:
      'Businesses struggled to evaluate and compare hundreds of emerging AI tools for end-to-end workflow automation.',
    solution:
      'Built a fast, searchable AI tool comparison platform with structured evaluations, integration guides, and automation pathways.',
    approach: 'Data modelling, scalable React/TypeScript frontend, OpenAI-assisted workflows, and SEO architecture.',
    technologies: ['React', 'TypeScript', 'OpenAI API', 'PostgreSQL'],
    outcomes: [
      { value: '1,000+', label: 'AI Tools Catalogued' },
      { value: '5,000+', label: 'Monthly Visitors' },
      { value: '5K+/mo', label: 'Comparisons' },
    ],
    testimonial: {
      quote:
        'ITWala built an incredible AI app finder and comparison platform. From cataloguing 1,000+ tools to workflow automation guides, the quality and speed of delivery was outstanding.',
      author: 'How2doAI',
      role: 'AI Tools Discovery Platform',
    },
  },
  {
    slug: 'uk-knee-clinic',
    title: 'UK Knee & Sports Clinic, Digital Growth Programme',
    client: 'UK Knee & Sports Injury Clinic',
    industry: 'Healthcare & Wellness',
    category: 'Healthcare',
    logo: '/images/UK.jpg',
    href: 'https://www.ukkneeandsportsinjuryclinic.co.uk/',
    challenge:
      'A specialist UK clinic needed stronger organic search visibility and a more reliable pipeline of local patient enquiries.',
    solution:
      'Executed a structured technical SEO programme covering site audits, on-page optimisation, schema markup, local SEO, and content strategy.',
    approach: 'Baseline audit, prioritised technical fixes, structured data rollout, and continuous analytics tracking.',
    technologies: ['Google Search Console', 'Schema Markup', 'Analytics', 'Technical SEO'],
    outcomes: [
      { value: '+60%', label: 'Organic Traffic' },
      { value: 'Top 5', label: 'Search Rankings' },
      { value: '+40%', label: 'Patient Enquiries' },
    ],
    testimonial: {
      quote:
        'ITWala delivered a comprehensive SEO program, technical audits, on-page optimisation, local SEO, and content strategy. Organic traffic jumped 60% and patient enquiries increased by 40%.',
      author: 'UK Knee & Sports Clinic',
      role: 'Healthcare SEO, United Kingdom',
    },
  },
  {
    slug: 'eyogi-gurukul',
    title: 'eYogi Gurukul, Full-Blown LMS & Charity Learning Platform',
    client: 'eYogi Gurukul',
    industry: 'Education & Registered Charity (Ireland)',
    category: 'Web Platform',
    logo: '/images/eyogiLogo.png',
    href: 'https://eyogigurukul.com/ssh-app',
    challenge:
      'As a registered charity in Ireland delivering Indian cultural, yoga, and wellness education, eYogi needed a complete Learning Management System (LMS) similar to Moodle to run structured courses, live classes, and student tracking at scale.',
    solution:
      'Built a full-blown custom LMS platform similar to Moodle combining course and module management, student enrolments, live WebRTC classrooms, progress tracking, Stripe payments, and personalised learner plans.',
    approach: 'Full-stack LMS engineering, payment automation, and cloud performance optimisation.',
    technologies: ['Next.js', 'Tailwind CSS', 'Supabase', 'Stripe', 'WebRTC'],
    outcomes: [
      { value: 'Full LMS', label: 'Moodle-Class Platform' },
      { value: '1,000+', label: 'Students Enrolled' },
      { value: '85%', label: 'Completion Rate' },
    ],
    testimonial: {
      quote:
        "ITWala's Next.js solution has been phenomenal. With live video classes, course management, and payment integration, we've grown to 1,000+ students across 13+ courses with 85% completion.",
      author: 'eYogi Gurukul',
      role: 'Registered Charity & Education Platform, Ireland',
    },
  },
  {
    slug: 'hindu-association-ireland',
    title: 'Hindu Association of Ireland, Registered Charity Digital Platform',
    client: 'Hindu Association of Ireland',
    industry: 'Charity & Non-Profit (Ireland)',
    category: 'Web Platform',
    logo: '/images/HAI (Green)  Hindu Association Ireland logo-01.jpg',
    href: 'https://it-wala.com/industries/charity',
    challenge:
      'As a registered charity in Ireland serving a growing community, the organisation needed an accessible, dependable digital presence to coordinate community engagement, events, and information sharing.',
    solution:
      'Supported digital platform design and reliable online presence tailored to a registered Irish charity with volunteer-friendly workflows.',
    approach: 'Accessible web architecture, community-first UX, and low-maintenance hosting.',
    technologies: ['Web Platform', 'Responsive UI', 'Community Workflows'],
    outcomes: [
      { value: 'Ireland', label: 'Registered Charity' },
      { value: 'Community', label: 'Member Reach' },
    ],
  },
  {
    slug: 'ayuh-clinic',
    title: 'Ayuh Clinic, Integrated Healthcare Presence',
    client: 'Ayuh Clinic',
    industry: 'Healthcare & Wellness',
    category: 'Healthcare',
    logo: '/images/AYUH_Logo_2.png',
    href: 'https://ayuhclinic.netlify.app/',
    challenge: 'Bringing home-care and homeopathic consultations into one accessible digital patient experience.',
    solution: 'Built a compassionate healthcare portal with consultation scheduling, service discovery, and payment integration.',
    approach: 'User journey design, React build, Firebase integration, and fast static deployment.',
    technologies: ['React', 'Firebase', 'Netlify', 'Stripe'],
    outcomes: [
      { value: '2,000+', label: 'Patients Served' },
      { value: '4.9/5', label: 'Patient Rating' },
      { value: '500+/mo', label: 'Consultations' },
    ],
  },
  {
    slug: 'nirchal',
    title: 'Nirchal, Retail E-Commerce Platform',
    client: 'Nirchal',
    industry: 'Manufacturing & Distribution',
    category: 'E-commerce',
    logo: '/images/Nirchal_Logo.png',
    href: 'https://nirchal.com/',
    challenge: 'Transitioning a growing garments retailer to a fast, scalable online storefront with smooth checkout.',
    solution: 'Delivered an e-commerce store with structured catalogue browsing, inventory tracking, and secure checkout.',
    approach: 'Headless commerce implementation, mobile checkout optimisation, and hosting setup.',
    technologies: ['React', 'Commerce.js', 'Stripe', 'Netlify'],
    outcomes: [
      { value: '5,000+', label: 'Products Sold' },
      { value: '20+', label: 'Daily Orders' },
      { value: '100+', label: 'Catalogue Items' },
    ],
  },
  {
    slug: 'pandit-rajesh-joshi',
    title: 'Pandit Rajesh Joshi, Digital Booking Platform',
    client: 'Pandit Rajesh Joshi',
    industry: 'Professional Services',
    category: 'Web Platform',
    logo: '/images/Raj ji.svg',
    href: 'https://www.panditrajeshjoshi.com/',
    challenge: 'Enabling international clients to discover and book spiritual services seamlessly online.',
    solution: 'Created a dignified online platform with personalised booking, payments, and live session support.',
    approach: 'Next.js architecture, payment integration, and accessible responsive UI.',
    technologies: ['Next.js', 'Tailwind CSS', 'Supabase', 'Stripe', 'WebRTC'],
    outcomes: [
      { value: '250+', label: 'Sessions Conducted' },
      { value: '100+', label: 'Clients Served' },
      { value: '5.0/5', label: 'Rating' },
    ],
  },
  {
    slug: 'adamstown-info',
    title: 'Adamstown.info, Owned Digital Media Property',
    client: 'ITWala Digital Ventures',
    industry: 'Startups & Technology',
    category: 'Web Platform',
    logo: '/images/adam.jpeg',
    href: 'https://www.adamstown.info',
    challenge: 'Demonstrating end-to-end product ownership from concept, build, and hosting to SEO and content operations.',
    solution: 'Built, hosted, and operated a fast local information platform in Ireland with strong organic search foundations.',
    approach: 'In-house product leadership, Next.js performance tuning, and ongoing SEO/content strategy.',
    technologies: ['Next.js', 'Tailwind CSS', 'Vercel', 'Google Analytics'],
    outcomes: [
      { value: '1,000+', label: 'Monthly Visitors' },
      { value: 'Top 3', label: 'Search Rankings' },
      { value: '100+', label: 'Daily Visitors' },
    ],
  },
];

export const BUSINESS_CHALLENGES = [
  {
    title: 'We need technology leadership',
    description: 'Get senior CTO-level strategy, vendor oversight, and board-ready guidance without a full-time hire.',
    cta: 'Explore Fractional CTO',
    href: '/services/fractional-cto',
    arm: 'Consulting',
  },
  {
    title: 'Our business operations are too manual',
    description: 'Replace spreadsheets and disconnected tools with automated workflows, integrations, and practical AI.',
    cta: 'Explore Transformation',
    href: '/services/digital-transformation',
    arm: 'Consulting',
  },
  {
    title: 'We need to build a digital product',
    description: 'Design, engineer, and launch reliable custom software, MVPs, web platforms, and mobile apps.',
    cta: 'Explore Development',
    href: '/services/product-development',
    arm: 'Development',
  },
  {
    title: 'Our technology programme is struggling',
    description: 'Rapidly diagnose delivery risks, re-baseline milestones, and restore governance and momentum.',
    cta: 'Explore Programme Recovery',
    href: '/services/programme-recovery',
    arm: 'Consulting',
  },
  {
    title: 'We need practical AI skills and training',
    description: 'Upskill students, young learners, and working professionals through hands-on AI education.',
    cta: 'Explore ITWala Academy',
    href: '/academy',
    arm: 'Academy',
  },
  {
    title: 'We need clarity on systems, risk & IT spend',
    description: 'Get an independent 1 to 2 week assessment of applications, vendors, security posture, and quick wins.',
    cta: 'Request a Health Check',
    href: '/services/technology-health-check',
    arm: 'Consulting',
  },
];

export const DEFAULT_MANAGED_SERVICES: ManagedServiceItem[] = [
  {
    id: 'fractional-cto',
    title: 'Fractional CTO & Technology Leadership',
    category: 'consulting',
    href: '/services/fractional-cto',
    description: 'Senior executive technology leadership, governance, vendor oversight, and board reporting without a full-time CTO hire.',
    highlights: ['Technology strategy & roadmap', 'Vendor & engineering oversight', 'Risk & budget governance'],
    pricingHint: '€1,500 to €6,000 / mo',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation Consulting',
    category: 'consulting',
    href: '/services/digital-transformation',
    description: 'Modernise legacy systems, integrate business applications, and transform operations with ITWala Transform360™.',
    highlights: ['Process & operating model change', 'Legacy modernisation', 'AI & workflow automation'],
    pricingHint: '€15,000 to €40,000+',
    isActive: true,
    displayOrder: 2,
  },
  {
    id: 'programme-recovery',
    title: 'Programme Recovery & Delivery Assurance',
    category: 'consulting',
    href: '/services/programme-recovery',
    description: 'Stabilise delayed or at-risk technology programmes with re-baselined milestones, RAID controls, and decisive governance.',
    highlights: ['Rapid root-cause assessment', 'Milestone re-baselining', 'Executive delivery reporting'],
    pricingHint: '€4,000 to €8,000 / mo',
    isActive: true,
    displayOrder: 3,
  },
  {
    id: 'technology-strategy',
    title: 'Technology Strategy & Architecture Assessment',
    category: 'consulting',
    href: '/services/technology-strategy',
    description: 'Define target-state architecture, build-versus-buy choices, investment business cases, and phased implementation roadmaps.',
    highlights: ['Target-state architecture', 'Build-vs-buy analysis', 'Investment business case'],
    pricingHint: '€4,500 to €8,000',
    isActive: true,
    displayOrder: 4,
  },
  {
    id: 'technology-health-check',
    title: 'Technology Health Check',
    category: 'consulting',
    href: '/services/technology-health-check',
    description: 'Focused 1 to 2 week independent diagnostic review of systems, vendors, processes, risks, and quick-win opportunities.',
    highlights: ['Stakeholder & vendor reviews', 'Risk & opportunity register', 'Prioritised 90-day actions'],
    pricingHint: '€2,000 to €4,000',
    isActive: true,
    displayOrder: 5,
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    category: 'development',
    href: '/services/custom-software-development',
    description: 'Tailored enterprise software, APIs, B2B portals, and scalable cloud platforms built around your operations.',
    highlights: ['Full-stack TypeScript & Node.js', 'Secure API integrations', 'Cloud architecture & handover'],
    isActive: true,
    displayOrder: 6,
  },
  {
    id: 'web-mobile-development',
    title: 'Web & Mobile Application Development',
    category: 'development',
    href: '/services/web-mobile-development',
    description: 'High-performance React, Next.js web applications and cross-platform React Native iOS and Android apps.',
    highlights: ['SEO-ready Next.js apps', 'iOS & Android React Native', 'Booking & payment flows'],
    isActive: true,
    displayOrder: 7,
  },
  {
    id: 'product-development',
    title: 'Product & MVP Development',
    category: 'development',
    href: '/services/product-development',
    description: 'From product discovery and interactive UX prototypes to launched, scalable, investor-ready MVPs.',
    highlights: ['Product discovery & UX', 'Rapid MVP engineering', 'Go-to-market readiness'],
    isActive: true,
    displayOrder: 8,
  },
  {
    id: 'ai-automation',
    title: 'AI Integration & Business Automation',
    category: 'development',
    href: '/services/ai-automation',
    description: 'Practical AI copilots, RAG knowledge assistants, document processing, and automated cross-app workflows.',
    highlights: ['Workflow automation', 'Human-in-the-loop AI', 'GDPR-aware guardrails'],
    isActive: true,
    displayOrder: 9,
  },
  {
    id: 'managed-application-support',
    title: 'Managed Application Support',
    category: 'development',
    href: '/services/managed-application-support',
    description: 'Proactive maintenance, monitoring, security updates, bug fixes, and incremental enhancements for critical software.',
    highlights: ['Monitoring & bug resolution', 'Scheduled security updates', 'Monthly enhancements'],
    isActive: true,
    displayOrder: 10,
  },
];
