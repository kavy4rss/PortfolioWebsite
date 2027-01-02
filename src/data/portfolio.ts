// ─── Single Source of Truth for Website, Metadata & Auto-Generated Resume ───
// Edit this file to update both the live website and /resume.pdf together.
// Do NOT put BIRTH_DATE here — supply BIRTH_DATE as a build-time env var only.

export type ResumeProjectStatus =
  | 'Live Demo'
  | 'Prototype'
  | 'Client Concept'
  | 'In Progress';

export interface PortfolioSkillGroups {
  Frontend: string[];
  Mobile: string[];
  Backend: string[];
  Database: string[];
  Tools: string[];
}

export interface PortfolioProjectEntry {
  slug: string;
  title: string;
  category: string;
  status: ResumeProjectStatus;
  statusNote?: string;
  summary: string;
  resumeLines: string[];
  tech: string[];
  url: string;
  githubUrl?: string;
  showOnResume: boolean;
}

export interface PortfolioEducationEntry {
  id: number;
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
  color: string;
}

// Single canonical origin constant (set VITE_SITE_URL env var when migrating domains)
const rawSiteUrl =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  'https://kavyagrawal.vercel.app';
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const portfolio = {
  showAge: true,
  profile: {
    name: 'Kavya Agrawal',
    alternateName: 'Kavya Agrawal',
    businessName: 'Kavya Agrawal - Website & App Development',
    siteName: 'Kavya Agrawal Portfolio & SaaS Architecture',
    headline: 'Website and Software Developer',
    jobTitle: 'Full-Stack Software, Website & B2B SaaS Developer',
    city: 'Kanpur',
    locality: 'Kalyanpur',
    region: 'Uttar Pradesh',
    postalCode: '208026',
    country: 'IN',
    countryName: 'India',
    shortLocation: 'Kalyanpur, Kanpur, Uttar Pradesh, India',
    location: 'Kalyanpur, Kanpur, Uttar Pradesh 208026, India',
    latitude: 26.4499,
    longitude: 80.3319,
    email: 'kavyagrawalrss@gmail.com',
    phone: '+91 84670 78545',
    phoneSchema: '+91-8467078545',
    phoneHref: 'tel:+918467078545',
    hours: 'Mon–Sat · 9:00 AM – 8:00 PM IST',
    availability: 'Open to Kanpur local projects, freelance contracts & full-time roles',
    portfolioUrl: SITE_URL,
    links: {
      github: 'https://github.com/kavy4rss',
      linkedin: 'https://www.linkedin.com/in/kavy-agrawal-471739367/',
      twitter: 'https://x.com/kavyagrawal',
      instagram: 'https://www.instagram.com/theycallmeaskavya',
    },
  },

  // 3 factual lines for Resume section 2 (no slogans or unverified metrics)
  summary: [
    'Website, mobile app, and software developer based in Kanpur, Uttar Pradesh, India.',
    'Works with React, Next.js, TypeScript, Tailwind CSS, Flutter, Node.js, Python, and PostgreSQL.',
    'Builds web applications, offline-first browser tools, Flutter concepts, and custom client websites.',
  ],

  // Resume section 3 — strictly grouped: Frontend, Mobile, Backend, Database, Tools
  skills: {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'React Router', 'Tailwind CSS', 'Three.js'],
    Mobile: ['Dart', 'Flutter', 'Kotlin', 'React Native', 'Android Studio'],
    Backend: ['Node.js', 'Express.js', 'Python', 'PHP', 'Java'],
    Database: ['SQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'],
    Tools: ['Git', 'Gradle', 'Netlify', 'Vercel', 'Antigravity Google'],
  } satisfies PortfolioSkillGroups,

  // Full list of every unique project (no duplicates).
  // Live Demos first (2 short lines on resume), then prototypes, in-progress, and concepts (1 line each).
  projects: [
    {
      slug: 'freelancer-crm',
      title: 'FreelanceCRM',
      category: 'SaaS / Productivity',
      status: 'Live Demo',
      statusNote: 'Auth Required',
      summary: 'CRM web app for freelancers to manage clients, projects, tasks, and invoices.',
      resumeLines: [
        'Web app designed for freelancers to organize clients, projects, tasks, and invoices in one workspace.',
        'Live deployment opens to Google Sign-In and email/password authentication with password recovery.',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Kanban', 'Dashboard'],
      url: 'https://freelancercrm-ten.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'craftstockmanager',
      title: 'Craft Stock Manager',
      category: 'Inventory / Micro-SaaS',
      status: 'Live Demo',
      statusNote: 'Local Storage',
      summary: 'Offline-first inventory and stock tracker browser demo for small craft businesses.',
      resumeLines: [
        'Browser-only inventory demo persisted in LocalStorage with sample materials and no login required.',
        'Includes dashboard alerts, stock-level bars, searchable inventory catalog, and a Scan In quick-add workflow.',
      ],
      tech: ['React', 'TypeScript', 'Offline-first', 'LocalStorage', 'FIFO'],
      url: 'https://craftstockmanager.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'aarogyacare',
      title: 'AarogyaCare Clinic & Diagnostics',
      category: 'Web Application / Healthcare SaaS',
      status: 'Live Demo',
      statusNote: 'Local Storage Demo',
      summary: 'Multi-vertical healthcare demo for clinics, hospitals, dentists, and diagnostic labs.',
      resumeLines: [
        'Client-side healthcare showcase with appointment booking, lab test discovery, and PDF report views via localStorage.',
        'Includes simulated OTP login, patient/staff role-based access, and privacy-aware notifications and consent logs.',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'RBAC'],
      url: 'https://healthcare-website-project.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'aurelia-academy',
      title: 'Aurelia Modern Academy (Scholaris OS)',
      category: 'Web Application / Education Showcase',
      status: 'Live Demo',
      statusNote: 'School Showcase Demo',
      summary: 'Fictional K-12 school website demo built with Next.js App Router for Kanpur.',
      resumeLines: [
        'Next.js App Router school showcase with EN/HI bilingual toggle, fee calculator, circulars feed, and quick admission inquiry.',
        'Includes Scholaris Hybrid LMS preview, Demo Visitor role switcher, DPDP child-safe notice, and structured parent resources.',
      ],
      tech: ['Next.js App Router', 'React', 'Bilingual UI (EN/HI)', 'Fee Calculator', 'Hybrid LMS Preview'],
      url: 'https://schoolwebsiteproject-eight.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'vectorcyb',
      title: 'VectorCyb',
      category: 'SaaS / AI',
      status: 'Prototype',
      summary: 'AI vector search and cybersecurity intelligence SaaS prototype using Qdrant and FastAPI.',
      resumeLines: [
        'Concept SaaS prototype designed around Qdrant/pgvector similarity search, RBAC, and prompt-injection filtering.',
      ],
      tech: ['Next.js 14', 'TypeScript', 'FastAPI', 'Python', 'Qdrant', 'PostgreSQL', 'Docker'],
      url: 'https://kavyagrawal.vercel.app/projects/vectorcyb',
      showOnResume: true,
    },
    {
      slug: 'signal-scout',
      title: 'Signal Scout',
      category: 'AI / Browser Extension',
      status: 'Prototype',
      summary: 'Manifest V3 Chrome extension prototype using Gemini Nano for local post credibility checks.',
      resumeLines: [
        'Manifest V3 Chrome extension prototype exploring on-device Gemini Nano scoring with Gemini Flash fallback.',
      ],
      tech: ['Manifest V3', 'Gemini Nano', 'Gemini 1.5 Flash', 'Chrome Extension API', 'Webpack'],
      url: 'https://kavyagrawal.vercel.app/projects/signal-scout',
      showOnResume: true,
    },
    {
      slug: 'funnelfixpro',
      title: 'Funnel Fix Pro',
      category: 'Business / SaaS',
      status: 'Prototype',
      statusNote: 'Interactive Mock Audit',
      summary: 'Interactive B2B lead qualification and revenue operations showcase web app.',
      resumeLines: [
        'Interactive agency showcase featuring Zod-validated mock lead audits and Recharts visualizations.',
      ],
      tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'Zod', 'Recharts'],
      url: 'https://funnelfixpro.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'safeguard',
      title: 'SafeGuard AI',
      category: 'Mobile App / AI',
      status: 'In Progress',
      summary: 'Upcoming Flutter mobile security app concept for flagging SMS phishing and scam messages.',
      resumeLines: [
        'Upcoming Flutter app concept combining local keyword matching with Gemini AI SMS risk analysis.',
      ],
      tech: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Gemini 1.5 Flash'],
      url: 'https://kavyagrawal.vercel.app/projects/safeguard',
      showOnResume: true,
    },
    {
      slug: 'karma-navigator',
      title: 'Vedic AI Chatbot (Karma Navigator)',
      category: 'AI / Web',
      status: 'In Progress',
      summary: 'Upcoming conversational AI web app concept pairing birth-chart onboarding with Gemini chat.',
      resumeLines: [
        'Upcoming React and FastAPI conversational AI concept with a 5-step onboarding wizard and Gemini chat.',
      ],
      tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'FastAPI', 'Gemini API'],
      url: 'https://kavyagrawal.vercel.app/projects/karma-navigator',
      showOnResume: true,
    },
    {
      slug: 'the-milkshake-co',
      title: 'The Milkshake Co. - Digital Flagship',
      category: 'Food & Beverage',
      status: 'Client Concept',
      summary: 'Next.js brand site concept for a Kanpur milkshake store with gallery and direct-order layout.',
      resumeLines: [
        'Unlaunched Next.js brand site featuring a Crave Gallery, reviews marquee layout, and quick action links.',
      ],
      tech: ['Next.js', 'Framer Motion', 'Image optimisation'],
      url: 'https://milk-shake-lake.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'zaikewala',
      title: 'ZaikeWala - Taste That Speaks',
      category: 'Food & Beverage',
      status: 'Client Concept',
      summary: 'Restaurant web app concept with intro loader, hours badge, swipeable dishes, and WhatsApp cart.',
      resumeLines: [
        'Unlaunched restaurant web app with live open/closed hours status and WhatsApp order handoff.',
      ],
      tech: ['Vite', 'React', 'WhatsApp ordering', 'Local SEO'],
      url: 'https://zaikewala-one.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'success-corridor',
      title: 'Success Corridor - Empowering the Soul',
      category: 'Consulting',
      status: 'Client Concept',
      summary: 'Multi-page corporate and personality consulting site built with Next.js.',
      resumeLines: [
        'Unlaunched Next.js consulting site covering Sustainable Education, Social Surveys, and Business Consulting.',
      ],
      tech: ['Next.js', 'Editorial UI', 'Typography', 'Multi-page'],
      url: 'https://successcorridor.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'vyoamax',
      title: 'Vyoamax',
      category: 'Events',
      status: 'Client Concept',
      summary: 'Experiential event portal with service catalog, reels gallery, and certificate lookup.',
      resumeLines: [
        'Unlaunched event agency portal with a 12-service grid and certificate serial lookup tool.',
      ],
      tech: ['Vite', 'React 18', 'Framer Motion', 'Certificate Portal'],
      url: 'https://vyoamax.vercel.app/',
      showOnResume: true,
    },
    {
      slug: 'kworkz-3d-portfolio',
      title: 'Kworkz 3D Portfolio',
      category: 'Portfolio / Agency',
      status: 'Client Concept',
      summary: 'Interactive 3D developer portfolio powered by Three.js and React Three Fiber.',
      resumeLines: [
        'Unlaunched 3D portfolio featuring Three.js wireframe geometry, section navigation, and skills bars.',
      ],
      tech: ['React', 'Three.js / R3F', 'GSAP', 'Interactive 3D'],
      url: 'https://portfoliowebsite3d.vercel.app/',
      showOnResume: true,
    },
  ] satisfies PortfolioProjectEntry[],

  // Resume section 5 — single line
  servicesLine:
    'Custom website development, cross-platform Flutter mobile apps, and web software / B2B SaaS engineering.',

  // Resume section 6 — real education entries only
  education: [
    {
      id: 1,
      institution: 'SGM International School',
      degree: 'Class 5th to Present',
      period: '2020 – Present',
      location: 'India',
      highlights: ['Commerce stream with Computer Science'],
      color: '#F5C518',
    },
    {
      id: 2,
      institution: 'Woodbine Gardenia School',
      degree: 'PG to Class 4th',
      period: '2013 – 2020',
      location: 'India',
      highlights: [],
      color: '#FFFFFF',
    },
  ] satisfies PortfolioEducationEntry[],

  // Real client delivery documented on /clients (not invented experience/dates)
  deliveredClientSite: {
    name: 'Saraswati Gyan Mandir Inter College (SGMIC)',
    location: 'Azad Nagar, Kanpur, Uttar Pradesh',
    urls: ['https://sgmic.in/', 'https://sgmic.edu.in/'],
  },
} as const;
