export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServicePackage {
  tier: string;
  idealFor: string;
  timeline: string;
  highlights: string;
}

export interface ServiceProofLink {
  label: string;
  to: string;
  summary: string;
}

export interface ServiceItem {
  slug: string;
  shortTitle: string;
  title: string;
  heroEyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  schemaName: string;
  serviceType: string;
  areaServed: string[];
  leadSummary: string;
  overviewParagraphs: string[];
  deliverables: ServiceDeliverable[];
  processSteps: ServiceDeliverable[];
  packages: ServicePackage[];
  proofLinks: ServiceProofLink[];
  techStack: string[];
  faqs: ServiceFAQ[];
}

export const services: ServiceItem[] = [
  {
    slug: 'website-development-kanpur',
    shortTitle: 'Website Development Kanpur',
    title: 'Website Developer in Kanpur',
    heroEyebrow: 'Kanpur Web Engineering',
    h1: 'Custom Website Development in Kanpur',
    metaTitle: 'Website Developer in Kanpur | Kavya Agrawal',
    metaDescription:
      'Hire Kavya Agrawal (Kavy Agrawal), a website developer in Kanpur building fast React, Next.js & SEO-ready business websites. Call +91 84670 78545.',
    schemaName: 'Website Development in Kanpur — Kavya Agrawal',
    serviceType: 'Website Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Lucknow', 'Uttar Pradesh', 'India'],
    leadSummary:
      'Kavya Agrawal (Kavy Agrawal) designs and develops fast, mobile-first business websites in Civil Lines, Kanpur using React, Next.js, and modern technical SEO so local companies rank higher and convert visitors into phone calls and WhatsApp inquiries.',
    overviewParagraphs: [
      'Most business websites in Kanpur rely on bloated page builders that take five seconds to open on 4G mobile networks, bury contact numbers, and fail basic Google Search Console checks. I engineer every website from clean TypeScript, React, Next.js, or lightweight static HTML/Tailwind CSS so your pages load in under 1.5 seconds, pass Core Web Vitals on mobile, and turn local searches into real inquiries.',
      'From educational institutions like Saraswati Gyan Mandir Inter College (SGMIC) in Azad Nagar to local food brands like ZaikeWala in Kalyanpur and The Milkshake Co. in Swaroop Nagar, every project is built around what Kanpur customers actually do on their phones: check hours, browse offerings, verify credibility, and tap to call or message on WhatsApp immediately.',
      'Whether you run a coaching institute, hospital, restaurant, retail showroom, real-estate firm, or B2B consultancy in Kanpur, you work directly with the engineer writing your code—no agency middlemen, no locked-in templates, and 100% ownership of your domain, hosting, and source repository.',
    ],
    deliverables: [
      {
        title: '95+ Mobile Lighthouse & Core Web Vitals',
        detail:
          'Optimized WebP/AVIF imagery, zero render-blocking scripts, responsive typography, and clean semantic HTML tuned for Indian mobile connections.',
      },
      {
        title: 'Local SEO & Structured Schema Built In',
        detail:
          'Proper title/meta tags, XML sitemaps, Kanpur LocalBusiness / ProfessionalService JSON-LD, Google Analytics, and Search Console verification.',
      },
      {
        title: 'WhatsApp, Call & Lead Capture Flows',
        detail:
          'Frictionless click-to-call buttons, WhatsApp order or quote handoffs, validated inquiry forms, and instant email notifications.',
      },
      {
        title: 'Bilingual & Multi-Page Architecture',
        detail:
          'Clean navigation, English/Hindi dual-language support when needed (proven on SGMIC Kanpur), and dedicated service or menu pages.',
      },
    ],
    processSteps: [
      {
        title: '01 · Discovery & Local Keyword Mapping',
        detail:
          'In-person meeting in Kanpur or quick call to clarify your target customers, core services, and exact search queries you want to win.',
      },
      {
        title: '02 · UI Architecture & Copy Structuring',
        detail:
          'Mobile-first wireframe and clear conversion hierarchy placing trust signals, services, and contact CTAs above the fold.',
      },
      {
        title: '03 · Clean Code Build & Speed Tuning',
        detail:
          'Custom React/Next.js or static build tested across 320px–1440px screens, keyboard accessibility, and strict Lighthouse performance gates.',
      },
      {
        title: '04 · Domain, SSL & Search Console Launch',
        detail:
          'Production deployment with HTTPS, security headers, XML sitemap submission, and Google Business Profile link alignment.',
      },
    ],
    packages: [
      {
        tier: 'Business Launch Site',
        idealFor: 'Kanpur clinics, restaurants, consultants & local shops',
        timeline: '1–2 weeks',
        highlights: 'Custom responsive UI, WhatsApp/call CTAs, local SEO metadata & fast hosting',
      },
      {
        tier: 'Multi-Page Growth Portal',
        idealFor: 'Schools, coaching centers, real estate & B2B firms',
        timeline: '2–4 weeks',
        highlights: 'Dedicated service/department pages, bilingual options, CMS/forms & schema',
      },
      {
        tier: 'Custom E-Commerce / Web App',
        idealFor: 'Retail brands & startups needing carts, payments & dashboards',
        timeline: '4–6 weeks',
        highlights: 'Razorpay/Stripe checkout, inventory/order workflows & admin dashboard',
      },
    ],
    proofLinks: [
      {
        label: 'SGMIC Kanpur — Live Client Portal',
        to: '/clients',
        summary: 'Dual-language English/Hindi school website and admissions guide for SGMIC Kanpur.',
      },
      {
        label: 'Client Concepts Showcase',
        to: '/client-concepts',
        summary: 'Explore live web builds including ZaikeWala, The Milkshake Co., and Success Corridor.',
      },
      {
        label: 'Production Projects Catalog',
        to: '/projects',
        summary: 'Full-stack web applications and SaaS tools built with React, Next.js, and TypeScript.',
      },
    ],
    techStack: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Technical SEO', 'Schema.org', 'Netlify / Vercel'],
    faqs: [
      {
        question: 'How much does website development cost in Kanpur?',
        answer:
          'Website pricing depends on page count, custom interactivity, and integrations such as online payments or admin dashboards. A fast single-page or starter business site is far more affordable than agency retainers, while custom multi-page portals are scoped with fixed milestone pricing after a short discovery call.',
      },
      {
        question: 'How long does it take to design and launch a business website?',
        answer:
          'Most local business websites in Kanpur go from kickoff to live launch in 1 to 2 weeks once copy and photos are finalized. Larger multi-page portals for schools, healthcare clinics, or custom booking workflows typically take 2 to 4 weeks including testing and Search Console setup.',
      },
      {
        question: 'Will my website rank on Google for Kanpur searches?',
        answer:
          'Every website ships with clean URLs, fast mobile Core Web Vitals, Kanpur-focused headings and metadata, XML sitemaps, and LocalBusiness schema. Combining a fast website with a verified Google Business Profile and genuine client reviews gives your business the strongest foundation to rank locally.',
      },
      {
        question: 'Do I get full ownership of my domain and source code?',
        answer:
          'Yes. You retain 100% ownership of your domain registrar account, hosting account, database, and full source code repository upon completion. Nothing is locked behind proprietary agency subscriptions.',
      },
    ],
  },
  {
    slug: 'app-development-kanpur',
    shortTitle: 'App Development Kanpur',
    title: 'Application Developer in Kanpur',
    heroEyebrow: 'Kanpur Mobile Engineering',
    h1: 'Mobile & Web Application Development in Kanpur',
    metaTitle: 'Application Developer in Kanpur | Kavya Agrawal',
    metaDescription:
      'Hire Kavya Agrawal (Kavy Agrawal), an application developer in Kanpur building Flutter Android/iOS apps, offline-first tools & AI mobile software.',
    schemaName: 'Mobile & Web Application Development in Kanpur — Kavya Agrawal',
    serviceType: 'Mobile Application Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Lucknow', 'Uttar Pradesh', 'India', 'Worldwide'],
    leadSummary:
      'Kavya Agrawal (Kavy Agrawal) is an application developer in Kanpur building production cross-platform Android and iOS mobile apps with Flutter, Dart, Riverpod, offline-first local storage, and secure Razorpay or Stripe payments.',
    overviewParagraphs: [
      'Hiring separate native Android and iOS teams doubles engineering cost and slows every feature release. Using Flutter and Dart with clean layered architecture (Riverpod state management, go_router navigation, and local SQLite/Hive persistence), I deliver smooth 60 FPS mobile applications for both Android and iOS from a single maintainable codebase.',
      'From on-device threat detection in SafeGuard AI (triaging SMS messages in under 10 milliseconds with local pattern matching and Gemini AI) to offline-first inventory workflows in Craft Stock Manager and custom booking or student portals, each app is engineered for real-world Indian network conditions—working gracefully offline and syncing cleanly when connectivity returns.',
      'If you are a Kanpur business, startup founder, or institution looking for an application developer who can handle UI/UX, mobile app engineering, REST/FastAPI backend APIs, push notifications, and Google Play Store publishing end to end, we can meet locally in Kanpur or collaborate remotely.',
    ],
    deliverables: [
      {
        title: 'Cross-Platform Flutter (Android + iOS)',
        detail:
          'Single clean Dart codebase compiled to native ARM code for smooth scrolling, custom animations, and consistent branding across Android and iOS.',
      },
      {
        title: 'Offline-First Sync & Local Persistence',
        detail:
          'Reliable SQLite, Hive, or LocalStorage caching so field staff, students, and customers can keep working even on patchy mobile connections.',
      },
      {
        title: 'Payments, Auth & Push Notifications',
        detail:
          'Production Razorpay, UPI, and Stripe integrations, OTP/JWT authentication, role-based access, and Firebase Cloud Messaging alerts.',
      },
      {
        title: 'Play Store Readiness & Backend APIs',
        detail:
          'Complete backend API design (Node.js, Python FastAPI, PostgreSQL/Supabase) paired with signed release builds and Play Console setup.',
      },
    ],
    processSteps: [
      {
        title: '01 · Product Scope & User Flows',
        detail:
          'Map user roles, core screens, offline requirements, and third-party APIs (payments, maps, WhatsApp, or AI) before writing code.',
      },
      {
        title: '02 · Interactive UI & State Architecture',
        detail:
          'Design mobile-ergonomic screens with clear touch targets, dark/light consistency, and predictable Riverpod state management.',
      },
      {
        title: '03 · App + Backend Engineering',
        detail:
          'Build the Flutter client alongside secure backend endpoints, automated validation, and real-device testing on Android hardware.',
      },
      {
        title: '04 · Store Submission & Handover',
        detail:
          'Assist with Play Store assets, privacy disclosures, crash monitoring, and full source-code repository transfer.',
      },
    ],
    packages: [
      {
        tier: 'MVP Mobile App',
        idealFor: 'Startups & local services validating a core app workflow',
        timeline: '3–5 weeks',
        highlights: 'Flutter Android/iOS build, auth, core screens & REST/Firebase backend',
      },
      {
        tier: 'Commerce & Operations App',
        idealFor: 'Retailers, coaching institutes & service fleets in Kanpur',
        timeline: '5–8 weeks',
        highlights: 'Razorpay/UPI payments, order/attendance tracking, push alerts & admin panel',
      },
      {
        tier: 'AI & Offline-First Suite',
        idealFor: 'Security, analytics & field-ops software',
        timeline: '6–10 weeks',
        highlights: 'Local SQLite/Hive sync, FastAPI/AI pipelines & multi-role dashboards',
      },
    ],
    proofLinks: [
      {
        label: 'SafeGuard AI — Flutter Security App',
        to: '/projects/safeguard',
        summary: 'On-device SMS phishing interceptor built with Flutter, Riverpod, and Gemini 1.5 Flash.',
      },
      {
        label: 'Craft Stock Manager — Inventory App',
        to: '/projects/craftstockmanager',
        summary: 'Offline-first FIFO batch & inventory tracker engineered with strict Zod validation.',
      },
      {
        label: 'Freelancer CRM — Operations Hub',
        to: '/projects/freelancer-crm',
        summary: 'Kanban workflows, financial tracking, and automated invoicing dashboard.',
      },
    ],
    techStack: ['Flutter', 'Dart 3.2+', 'Riverpod', 'go_router', 'Node.js', 'FastAPI', 'PostgreSQL', 'Razorpay / Stripe'],
    faqs: [
      {
        question: 'Why build mobile apps with Flutter instead of separate Android and iOS apps?',
        answer:
          'Flutter compiles directly to native machine code for both Android and iOS from a single codebase. For startups and Kanpur businesses, that cuts development cost and launch time nearly in half while delivering smooth 60 FPS animations and identical features on every phone.',
      },
      {
        question: 'Can you build both the mobile app and its backend server?',
        answer:
          'Yes. I architect and build the complete stack—from the Flutter mobile client and web admin dashboard to Node.js or Python FastAPI servers, PostgreSQL/Supabase databases, authentication, and payment webhooks—so everything works seamlessly together.',
      },
      {
        question: 'Do your mobile apps support UPI and Razorpay payments in India?',
        answer:
          'Yes. I integrate Razorpay, PayU, and Stripe with server-side signature verification and idempotent webhook handling so UPI, card, and subscription payments remain reliable and secure.',
      },
      {
        question: 'Can we meet in Kanpur to discuss a mobile app idea?',
        answer:
          'Yes. I am based in Civil Lines, Kanpur and available for in-person discovery meetings in Kanpur Nagar as well as Google Meet or phone consultations (+91 84670 78545) for clients anywhere in India or abroad.',
      },
    ],
  },
  {
    slug: 'saas-development',
    shortTitle: 'Software & SaaS Development',
    title: 'Custom Software & B2B SaaS Development',
    heroEyebrow: 'Software & SaaS Engineering',
    h1: 'Custom Software & B2B SaaS Development',
    metaTitle: 'Software & SaaS Developer | Kavya Agrawal India',
    metaDescription:
      'Partner with Kavya Agrawal (Kavy Agrawal) for custom software and B2B SaaS development—multi-tenant React/Next.js, FastAPI, PostgreSQL & AI.',
    schemaName: 'Custom Software & B2B SaaS Development — Kavya Agrawal',
    serviceType: 'Software & SaaS Development',
    areaServed: ['Kanpur', 'India', 'North America', 'Europe', 'Worldwide'],
    leadSummary:
      'Kavya Agrawal (Kavy Agrawal) architects and builds custom business software and multi-tenant B2B SaaS platforms using React 18, Next.js 14, TypeScript, Node.js, Python FastAPI, PostgreSQL, and AI vector search.',
    overviewParagraphs: [
      'Off-the-shelf tools break down the moment your business logic gets specific—teams end up stitching five spreadsheets together while paying per-seat fees that grow faster than revenue. I engineer custom web software, internal operations portals, and multi-tenant B2B SaaS products designed around your exact workflows and unit economics.',
      'My SaaS architecture covers the hard parts from day one: clean multi-tenant PostgreSQL data isolation, role-based access control (RBAC), Stripe and Razorpay subscription billing with verified webhooks, interactive dashboards with Recharts and drag-and-drop Kanban boards, and applied AI pipelines using Qdrant vector search or Google Gemini APIs.',
      'Proven across production builds like VectorCyb (sub-15ms cybersecurity vector queries across millions of embeddings), Freelancer CRM, Funnel Fix Pro, and Craft Stock Manager, I work directly with founders, agencies, and Kanpur enterprises to ship reliable software fast.',
    ],
    deliverables: [
      {
        title: 'Multi-Tenant SaaS & RBAC Architecture',
        detail:
          'Clean PostgreSQL schemas, workspace isolation, encrypted audit trails, and role-based team permissions built to scale without a rewrite.',
      },
      {
        title: 'Subscription Billing & Webhooks',
        detail:
          'Stripe Billing and Razorpay Route integrations with trial states, invoice PDFs, idempotency keys, and cryptographic webhook verification.',
      },
      {
        title: 'Applied AI, Vector Search & Chrome Extensions',
        detail:
          'Production Gemini / OpenAI workflows, Qdrant & pgvector semantic search, and Manifest V3 Chrome extensions with on-device Gemini Nano.',
      },
      {
        title: 'Internal ERP, CRM & Inventory Software',
        detail:
          'Bespoke CRMs, FIFO stock managers, lead qualification funnels, and reporting dashboards tailored to replace messy spreadsheets.',
      },
    ],
    processSteps: [
      {
        title: '01 · Systems & Data Modeling',
        detail:
          'Define tenant boundaries, user roles, core entity schemas, and API contracts before writing UI or backend logic.',
      },
      {
        title: '02 · Core MVP Sprint',
        detail:
          'Ship the end-to-end vertical slice (auth, primary workflow, database, and deployed preview) quickly so real users can test early.',
      },
      {
        title: '03 · Billing, AI & Hardening',
        detail:
          'Wire Stripe/Razorpay billing, Zod input validation, rate limiting, error telemetry, and automated regression checks.',
      },
      {
        title: '04 · Cloud Deployment & Scale Handover',
        detail:
          'Deploy to Docker/AWS/Vercel/Netlify with clean documentation, CI/CD pipelines, and full IP/code ownership.',
      },
    ],
    packages: [
      {
        tier: 'SaaS MVP Build',
        idealFor: 'Founders launching a v1 B2B product to first paying users',
        timeline: '4–6 weeks',
        highlights: 'Auth, multi-tenant DB, core SaaS dashboard, Stripe/Razorpay & cloud deploy',
      },
      {
        tier: 'Custom CRM / ERP / Internal Tool',
        idealFor: 'Agencies, manufacturers & Kanpur businesses replacing spreadsheets',
        timeline: '3–6 weeks',
        highlights: 'Role permissions, inventory/billing automation, charts & CSV/PDF exports',
      },
      {
        tier: 'AI Feature & Extension Engineering',
        idealFor: 'Teams adding vector search, LLM triage, or Chrome extensions',
        timeline: '2–4 weeks',
        highlights: 'FastAPI + Qdrant/pgvector, Gemini API / Gemini Nano & Manifest V3',
      },
    ],
    proofLinks: [
      {
        label: 'VectorCyb — Cybersecurity AI SaaS',
        to: '/projects/vectorcyb',
        summary: 'Next.js 14, FastAPI, Qdrant & PostgreSQL platform delivering sub-15ms vector anomaly queries.',
      },
      {
        label: 'Freelancer CRM — SaaS Command Center',
        to: '/projects/freelancer-crm',
        summary: 'React 18 + TypeScript workspace with Kanban task boards, cash-flow analytics & automated reminders.',
      },
      {
        label: 'Signal Scout — On-Device AI Extension',
        to: '/projects/signal-scout',
        summary: 'Manifest V3 Chrome Extension evaluating post credibility in <80ms using Gemini Nano.',
      },
    ],
    techStack: ['React 18', 'Next.js 14', 'TypeScript', 'Node.js', 'Python / FastAPI', 'PostgreSQL', 'Qdrant', 'Docker'],
    faqs: [
      {
        question: 'What makes custom SaaS or internal software better than spreadsheets or no-code tools?',
        answer:
          'Custom software eliminates per-user SaaS bloat, enforces strict business rules and data validation, integrates directly with your payment gateway or WhatsApp workflows, and gives you full intellectual property control instead of fragile no-code limits.',
      },
      {
        question: 'How do you handle multi-tenant security and subscription payments?',
        answer:
          'I design tenant-scoped PostgreSQL schemas with strict role-based access control, Zod validation on every API boundary, and idempotent Stripe or Razorpay webhook handlers so customer data stays isolated and billing stays accurate.',
      },
      {
        question: 'Can you integrate AI search or LLM features into an existing web application?',
        answer:
          'Yes. I build production Python FastAPI or Node.js AI endpoints using pgvector, Qdrant, Gemini API, or on-device Gemini Nano, complete with structured JSON outputs, latency optimization, and fallback handling.',
      },
      {
        question: 'Do you work with international startups as well as businesses in Kanpur?',
        answer:
          'Yes. While based in Civil Lines, Kanpur, I collaborate across IST, UK/EU, and US time zones with clean GitHub workflows, regular staging previews, and transparent weekly milestones.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
