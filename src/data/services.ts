import { KANPUR_PRICING_TIERS, KANPUR_CUSTOM_CALLOUT } from './kanpurHub';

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
      'Hire Kavya Agrawal, a website developer in Kanpur building fast React, Next.js & SEO-ready business websites. Call +91 84670 78545.',
    schemaName: 'Website Development in Kanpur — Kavya Agrawal',
    serviceType: 'Website Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Lucknow', 'Uttar Pradesh', 'India'],
    leadSummary:
      'Kavya Agrawal designs and develops fast, mobile-first business websites in Kanpur, Uttar Pradesh using React, Next.js, and modern technical SEO so local companies rank higher and convert visitors into phone calls and WhatsApp inquiries.',
    overviewParagraphs: [
      'Most business websites in Kanpur rely on heavy page builders that load slowly on mobile networks, bury contact numbers, and miss basic Google Search Console checks. I engineer every website from clean TypeScript, React, Next.js, or lightweight static HTML/Tailwind CSS so your pages stay responsive, align with Core Web Vitals best practices, and turn local searches into real inquiries.',
      'From educational institutions like Saraswati Gyan Mandir Inter College (SGMIC) in Azad Nagar to local food brands like ZaikeWala in Kalyanpur and The Milkshake Co. in Swaroop Nagar, every project is built around what Kanpur customers actually do on their phones: check hours, browse offerings, verify credibility, and tap to call or message on WhatsApp immediately.',
      'Whether you run a coaching institute, hospital, restaurant, retail showroom, real-estate firm, or B2B consultancy in Kanpur, you work directly with the engineer writing your code—no agency middlemen, no locked-in templates, and 100% ownership of your domain, hosting, and source repository.',
    ],
    deliverables: [
      {
        title: 'Mobile-First Speed & Core Web Vitals',
        detail:
          'Optimized WebP/AVIF imagery, non-blocking scripts, responsive typography, and clean semantic HTML tuned for mobile connections.',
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
          'Custom React/Next.js or static build tested across 320px–1440px screens, keyboard accessibility, and responsive image loading.',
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
      'Hire Kavya Agrawal, an application developer in Kanpur building Flutter Android/iOS apps, offline-first tools & AI mobile software.',
    schemaName: 'Mobile & Web Application Development in Kanpur — Kavya Agrawal',
    serviceType: 'Mobile Application Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Lucknow', 'Uttar Pradesh', 'India', 'Worldwide'],
    leadSummary:
      'Kavya Agrawal is an application developer in Kanpur building production cross-platform Android and iOS mobile apps with Flutter, Dart, Riverpod, offline-first local storage, and secure Razorpay or Stripe payments.',
    overviewParagraphs: [
      'Hiring separate native Android and iOS teams doubles engineering cost and slows every feature release. Using Flutter and Dart with clean layered architecture (Riverpod state management, go_router navigation, and local SQLite/Hive persistence), I deliver smooth cross-platform mobile applications for both Android and iOS from a single maintainable codebase.',
      'From the SafeGuard AI concept (local SMS keyword matching paired with Gemini AI) to the offline-first Craft Stock Manager demo and custom booking or student portals, each app is engineered for real-world network conditions—working gracefully offline and syncing cleanly when connectivity returns.',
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
          'Flutter compiles directly to native machine code for both Android and iOS from a single codebase. For startups and Kanpur businesses, that reduces duplicate effort across platforms while delivering smooth native-feeling animations and consistent features on every phone.',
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
          'Yes. I am based in Kanpur, Uttar Pradesh and available for in-person discovery meetings in Kanpur Nagar as well as Google Meet or phone consultations (+91 84670 78545) for clients anywhere in India or abroad.',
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
      'Partner with Kavya Agrawal for custom software and B2B SaaS development—multi-tenant React/Next.js, FastAPI, PostgreSQL & AI.',
    schemaName: 'Custom Software & B2B SaaS Development — Kavya Agrawal',
    serviceType: 'Software & SaaS Development',
    areaServed: ['Kanpur', 'India', 'North America', 'Europe', 'Worldwide'],
    leadSummary:
      'Kavya Agrawal architects and builds custom business software and multi-tenant B2B SaaS platforms using React 18, Next.js 14, TypeScript, Node.js, Python FastAPI, PostgreSQL, and AI vector search.',
    overviewParagraphs: [
      'Off-the-shelf tools break down the moment your business logic gets specific—teams end up stitching five spreadsheets together while paying per-seat fees that grow faster than revenue. I engineer custom web software, internal operations portals, and multi-tenant B2B SaaS products designed around your exact workflows and unit economics.',
      'My SaaS architecture covers the hard parts from day one: clean multi-tenant PostgreSQL data isolation, role-based access control (RBAC), Stripe and Razorpay subscription billing with verified webhooks, interactive dashboards with Recharts and drag-and-drop Kanban boards, and applied AI pipelines using Qdrant vector search or Google Gemini APIs.',
      'Shown across builds and prototypes like VectorCyb (vector anomaly-search concept), FreelanceCRM (auth-gated CRM showcase), Funnel Fix Pro (interactive lead-qualification demo), and Craft Stock Manager (offline-first LocalStorage demo), I work directly with founders, agencies, and Kanpur enterprises to ship clean software.',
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
        summary: 'Next.js 14, FastAPI, Qdrant & PostgreSQL cybersecurity vector-search prototype.',
      },
      {
        label: 'Freelancer CRM — SaaS Command Center',
        to: '/projects/freelancer-crm',
        summary: 'React 18 + TypeScript workspace with Kanban task boards, cash-flow analytics & automated reminders.',
      },
      {
        label: 'Signal Scout — On-Device AI Extension',
        to: '/projects/signal-scout',
        summary: 'Manifest V3 Chrome Extension prototype evaluating post credibility locally with Gemini Nano.',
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
          'Yes. While based in Kanpur, Uttar Pradesh, I collaborate across IST, UK/EU, and US time zones with clean GitHub workflows, regular staging previews, and transparent weekly milestones.',
      },
    ],
  },
  {
    slug: 'business-website-kanpur',
    shortTitle: 'Business Website Kanpur',
    title: 'Business Website Developer in Kanpur',
    heroEyebrow: 'Kanpur Business Websites',
    h1: 'Custom Business Website Design in Kanpur',
    metaTitle: 'Business Website Developer in Kanpur | Kavya Agrawal',
    metaDescription:
      'Custom, mobile-first websites for Kanpur shops, clinics, CAs, and local service businesses with WhatsApp leads and local SEO.',
    schemaName: 'Business Website Design in Kanpur — Kavya Agrawal',
    serviceType: 'Business Website Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Kalyanpur', 'Swaroop Nagar', 'Civil Lines', 'Govind Nagar', 'Uttar Pradesh'],
    leadSummary:
      'Clean, fast-loading websites tailored for Kanpur shops, clinics, chartered accountants, real-estate advisors, and local service businesses—built to convert phone and WhatsApp visitors without template bloat.',
    overviewParagraphs: [
      'Local buyers in Kanpur decide within seconds whether your business looks credible. A sluggish WordPress template with tiny text, broken forms, and buried phone numbers sends customers straight back to Google.',
      'I build purposeful business websites with clear service pages, prominent call and WhatsApp buttons, local schema markup, and full ownership of your domain, hosting, and source code.',
    ],
    deliverables: [
      {
        title: 'Mobile-First Responsive Design',
        detail: 'Layouts engineered for everyday Android and iPhone screens with legible typography and comfortable tap targets.',
      },
      {
        title: 'Direct Call & WhatsApp Lead Capture',
        detail: 'Sticky call/WhatsApp triggers and concise quote forms so inquiries arrive directly on your phone.',
      },
      {
        title: 'Local SEO & Schema Foundation',
        detail: 'Clean heading structure, Kanpur service-area context, XML sitemap, and LocalBusiness JSON-LD.',
      },
      {
        title: 'Ownership & Edge Hosting Setup',
        detail: 'Domain in your name, HTTPS enabled by default, and fast global edge deployment with zero plugin patching.',
      },
    ],
    processSteps: [
      { title: '01 · Discovery Call', detail: 'Brief call or Kanpur meeting to gather services, photos, and target customer areas.' },
      { title: '02 · Copy & Layout Draft', detail: 'Clear structure putting trust signals, services, and CTAs upfront.' },
      { title: '03 · Build & SEO Wiring', detail: 'Clean React/TypeScript build, compressed WebP images, and metadata/schema setup.' },
      { title: '04 · Review & Launch', detail: 'Live staging preview, final edits, domain connection, and Google Search Console submission.' },
    ],
    packages: [
      {
        tier: `${KANPUR_PRICING_TIERS[0].name} (${KANPUR_PRICING_TIERS[0].price})`,
        idealFor: KANPUR_PRICING_TIERS[0].idealFor,
        timeline: KANPUR_PRICING_TIERS[0].timeline,
        highlights: '1–3 pages, WhatsApp/Call CTAs, basic meta tags & SSL',
      },
      {
        tier: `${KANPUR_PRICING_TIERS[1].name} (${KANPUR_PRICING_TIERS[1].price})`,
        idealFor: KANPUR_PRICING_TIERS[1].idealFor,
        timeline: KANPUR_PRICING_TIERS[1].timeline,
        highlights: '5–10 pages, Local SEO, JSON-LD schema & Search Console setup',
      },
    ],
    proofLinks: [
      { label: 'SGMIC Kanpur Case Study', to: '/work/sgmic-kanpur', summary: 'Delivered bilingual institutional website for Azad Nagar, Kanpur.' },
      { label: 'ZaikeWala Concept Study', to: '/work/zaikewala', summary: 'Kalyanpur, Kanpur food brand concept with live hours and WhatsApp flow.' },
    ],
    techStack: ['React 18', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Local SEO', 'JSON-LD'],
    faqs: [
      {
        question: 'How much does a small business website cost in Kanpur?',
        answer: `${KANPUR_PRICING_TIERS[0].name} (1–3 pages) ranges from ${KANPUR_PRICING_TIERS[0].price}, while ${KANPUR_PRICING_TIERS[1].name} (5–10 pages with Local SEO and JSON-LD schema) ranges from ${KANPUR_PRICING_TIERS[1].price}.`,
      },
      {
        question: 'How long does delivery take?',
        answer: 'Most business websites launch within 7 to 14 days once your basic content, services list, and photos are shared.',
      },
      {
        question: 'Can we meet in person in Kanpur or coordinate on WhatsApp?',
        answer: 'Yes. I am based in Kalyanpur, Kanpur and available for both in-person consultations across Kanpur and fast WhatsApp coordination.',
      },
    ],
  },
  {
    slug: 'ecommerce-website-kanpur',
    shortTitle: 'E-Commerce Website Kanpur',
    title: 'E-Commerce Website Developer in Kanpur',
    heroEyebrow: 'Kanpur Retail & D2C Commerce',
    h1: 'Custom E-Commerce Websites in Kanpur with UPI & Razorpay',
    metaTitle: 'E-Commerce Website Developer in Kanpur | UPI & Razorpay',
    metaDescription:
      'Build fast online stores in Kanpur for leather, textile, retail, and food brands with Razorpay/UPI checkout and WhatsApp ordering.',
    schemaName: 'E-Commerce Website Development in Kanpur — Kavya Agrawal',
    serviceType: 'E-Commerce Development',
    areaServed: ['Kanpur', 'Jajmau', 'Panki Industrial Area', 'Kidwai Nagar', 'Govind Nagar', 'Uttar Pradesh', 'India'],
    leadSummary:
      'Commission-free online stores built for Kanpur leather exporters, textile sellers, retail stores, and food kitchens—featuring fast mobile product browsing, Razorpay/UPI checkout, and WhatsApp order confirmation.',
    overviewParagraphs: [
      'Selling only through marketplaces or chat messages squeezes margins and makes repeat ordering messy. A custom storefront puts your brand, catalog, and customer relationships directly under your control.',
      'Depending on your stage, we can build a lean WhatsApp-order storefront for fast local sales or a full Razorpay/UPI online store with category filters, cart management, and shipping details.',
    ],
    deliverables: [
      { title: 'Fast Mobile Catalog & Filters', detail: 'Quick category browsing, clean product cards, and compressed WebP product imagery.' },
      { title: 'UPI, Razorpay & WhatsApp Checkout', detail: 'Support direct Razorpay/UPI payments, COD confirmation, or instant WhatsApp cart handoffs.' },
      { title: 'Stock & Order Clarity', detail: 'Structured product variants, SKU tracking, and clean order summary notifications.' },
      { title: 'Product SEO Foundations', detail: 'Readable URLs, descriptive image alt text, Open Graph sharing cards, and clean category structure.' },
    ],
    processSteps: [
      { title: '01 · Catalog & Payment Planning', detail: 'Define categories, variants, shipping zones, and UPI/Razorpay or WhatsApp checkout flow.' },
      { title: '02 · Storefront UX & Cart', detail: 'Mobile-first shopping flow designed to cut drop-offs between product view and order.' },
      { title: '03 · Payment & Order Wiring', detail: 'Test Razorpay/UPI webhooks or WhatsApp order handoff end-to-end.' },
      { title: '04 · Launch & Handover', detail: 'Go live with SSL, analytics, and clear instructions for updating products.' },
    ],
    packages: [
      {
        tier: `${KANPUR_PRICING_TIERS[1].name} Catalog (${KANPUR_PRICING_TIERS[1].price})`,
        idealFor: 'Local retail, bakeries & cloud kitchens',
        timeline: KANPUR_PRICING_TIERS[1].timeline,
        highlights: 'Browse catalog, cart & one-tap WhatsApp order summary',
      },
      {
        tier: `${KANPUR_PRICING_TIERS[2].name} (${KANPUR_PRICING_TIERS[2].price})`,
        idealFor: KANPUR_PRICING_TIERS[2].idealFor,
        timeline: KANPUR_PRICING_TIERS[2].timeline,
        highlights: 'Up to 15 pages/templates, Razorpay/UPI checkout, basic admin & GST invoice flow',
      },
    ],
    proofLinks: [
      { label: 'ZaikeWala Concept Study', to: '/work/zaikewala', summary: 'Food brand web experience with swipeable menu and WhatsApp cart handoff.' },
      { label: 'Craft Stock Manager', to: '/projects/craftstockmanager', summary: 'Offline-first browser inventory & FIFO batch demo.' },
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Razorpay / UPI', 'WhatsApp Ordering'],
    faqs: [
      {
        question: 'Can customers pay via UPI, PhonePe, Google Pay, and cards?',
        answer: 'Yes. Custom e-commerce builds integrate Razorpay or Stripe to support UPI apps, debit/credit cards, and netbanking seamlessly.',
      },
      {
        question: 'Can small Kanpur stores start with WhatsApp ordering before full online checkout?',
        answer: 'Absolutely. Many local retailers and food kitchens start with a fast catalog + cart that sends structured order details straight to WhatsApp with zero payment-gateway fees.',
      },
      {
        question: 'Do you support pan-India shipping setups?',
        answer: 'Yes. Checkout forms can capture PIN codes, delivery addresses, and tiered shipping rates suitable for shipping across Uttar Pradesh and India.',
      },
    ],
  },
  {
    slug: 'school-coaching-website-kanpur',
    shortTitle: 'School & Coaching Sites',
    title: 'School & Coaching Institute Website Developer in Kanpur',
    heroEyebrow: 'Kanpur Education Portals',
    h1: 'School & Kakadeo Coaching Institute Websites in Kanpur',
    metaTitle: 'School & Coaching Website Developer Kanpur',
    metaDescription:
      'Bilingual websites and admission portals for Kanpur schools and Kakadeo coaching institutes. Backed by the live SGMIC Azad Nagar case study.',
    schemaName: 'School & Coaching Website Development in Kanpur — Kavya Agrawal',
    serviceType: 'Educational Website Development',
    areaServed: ['Kanpur', 'Azad Nagar', 'Kakadeo', 'Kalyanpur', 'Shastri Nagar', 'Swaroop Nagar', 'Uttar Pradesh'],
    leadSummary:
      'Trust-building websites and admission portals designed for Kanpur schools and Kakadeo coaching institutes—with English/Hindi bilingual support, batch/course clarity, and direct inquiry forms.',
    overviewParagraphs: [
      'Parents and students comparing schools in Azad Nagar or JEE/NEET/competitive exam coaching in Kakadeo check websites on their phones before visiting campus. Clear course structures, real campus photos, faculty info, and straightforward admission steps make a measurable difference.',
      'This service is backed by real local delivery: the official bilingual website for Saraswati Gyan Mandir Inter College (SGMIC) in Azad Nagar, Kanpur.',
    ],
    deliverables: [
      { title: 'English & Hindi Bilingual Support', detail: 'Smooth language switching so both parents and students navigate comfortably.' },
      { title: 'Admissions & Batch Inquiry Flow', detail: 'Clear step-by-step admission guides, document checklists, and mobile-friendly inquiry forms.' },
      { title: 'Facilities, Faculty & Notice Sections', detail: 'Structured showcases for labs, libraries, classrooms, results, and announcements.' },
      { title: 'Local Search Readiness', detail: 'Clean institutional metadata for locality-specific searches across Kanpur.' },
    ],
    processSteps: [
      { title: '01 · Content & Campus Gathering', detail: 'Collect courses/classes, admission rules, campus photos, and contact numbers.' },
      { title: '02 · Information Architecture', detail: 'Organize pages so parents find admissions, facilities, and directions in two taps.' },
      { title: '03 · Bilingual Build & Forms', detail: 'Build responsive frontend, language switcher, and validated admission inquiry forms.' },
      { title: '04 · Launch & Search Indexing', detail: 'Deploy securely and configure Google Search Console and sitemap.' },
    ],
    packages: [
      {
        tier: `Coaching / Academy (${KANPUR_PRICING_TIERS[1].price})`,
        idealFor: 'Kakadeo & local coaching centres',
        timeline: KANPUR_PRICING_TIERS[1].timeline,
        highlights: 'Courses, batch timings, inquiry form & local SEO',
      },
      {
        tier: `Full School / Portal (${KANPUR_PRICING_TIERS[2].price})`,
        idealFor: 'K–12 schools & colleges',
        timeline: KANPUR_PRICING_TIERS[2].timeline,
        highlights: 'Bilingual toggle, admissions hub, facility pages & admin options',
      },
    ],
    proofLinks: [
      { label: 'SGMIC Kanpur Case Study', to: '/work/sgmic-kanpur', summary: 'Live bilingual institutional portal for Azad Nagar, Kanpur (sgmic.in).' },
    ],
    techStack: ['HTML5', 'React', 'Next.js', 'Tailwind CSS', 'Web3Forms', 'Bilingual i18n', 'Local SEO'],
    faqs: [
      {
        question: 'Can our school website work in both English and Hindi?',
        answer: 'Yes. Just like the live SGMIC Azad Nagar Kanpur portal, we can build clean English and Hindi switching across your core informational and admission pages.',
      },
      {
        question: 'Can parents submit admission inquiries directly online?',
        answer: 'Yes. Every site includes a validated, spam-protected inquiry form plus direct phone and WhatsApp buttons.',
      },
      {
        question: 'Do you build websites for coaching institutes in Kakadeo and Kalyanpur?',
        answer: 'Yes. I work directly with coaching centres, tuition academies, and schools across Kakadeo, Kalyanpur, Azad Nagar, Shastri Nagar, and wider Kanpur.',
      },
    ],
  },
  {
    slug: 'nextjs-saas-developer-india',
    shortTitle: 'Next.js & SaaS India',
    title: 'Next.js & Full-Stack SaaS Developer in India',
    heroEyebrow: 'National & Remote Engineering',
    h1: 'Freelance Next.js & Full-Stack SaaS Developer in India',
    metaTitle: 'Next.js & SaaS Developer India | Kavya Agrawal',
    metaDescription:
      'Hire a remote freelance Next.js, React, TypeScript, and full-stack SaaS developer in India for MVPs, dashboards, and AI web apps.',
    schemaName: 'Next.js & Full-Stack SaaS Development India — Kavya Agrawal',
    serviceType: 'SaaS & Web Application Development',
    areaServed: ['India', 'Kanpur', 'Lucknow', 'Delhi NCR', 'Bengaluru', 'Mumbai', 'Worldwide'],
    leadSummary:
      'Remote product engineering for Indian startups and global founders needing clean Next.js App Router applications, TypeScript dashboards, REST/FastAPI backends, and maintainable SaaS MVPs.',
    overviewParagraphs: [
      'Early-stage teams need reliable engineering velocity without agency handoffs or messy prototypes that have to be rewritten three months later. I write strict TypeScript, modular UI systems, and clean database schemas built for real iteration.',
      'From multi-tenant SaaS layouts like VectorCyb to interactive browser tools like FreelanceCRM and Craft Stock Manager, every engagement delivers full Git ownership and clear technical documentation.',
    ],
    deliverables: [
      { title: 'React / Next.js App Router Frontends', detail: 'Type-safe UI systems, accessible components, SSR/SSG optimization, and clean Core Web Vitals.' },
      { title: 'Backend & Database Architecture', detail: 'Node.js, Python FastAPI, PostgreSQL, Supabase/Firebase auth, and clean validation boundaries.' },
      { title: 'Payments & AI Workflows', detail: 'Razorpay/Stripe integration patterns and Gemini/vector-search API endpoints.' },
      { title: 'Direct Remote Collaboration', detail: 'Transparent GitHub PRs, Vercel staging previews, and crisp weekly milestones across IST and global time zones.' },
    ],
    processSteps: [
      { title: '01 · Spec & Architecture Review', detail: 'Clarify MVP scope, user roles, data model, and third-party integrations.' },
      { title: '02 · Iterative Builds', detail: 'Ship working vertical slices early onto live Vercel preview URLs.' },
      { title: '03 · QA & Hardening', detail: 'Type checks, responsive testing, SEO/security headers, and error handling.' },
      { title: '04 · Deployment & Ownership', detail: 'Clean production release with full repository access and handover notes.' },
    ],
    packages: [
      {
        tier: `${KANPUR_PRICING_TIERS[2].name} / Store (${KANPUR_PRICING_TIERS[2].price})`,
        idealFor: 'Productized stores & marketing + catalog builds',
        timeline: KANPUR_PRICING_TIERS[2].timeline,
        highlights: 'Next.js/React, strict TypeScript, payments & admin workflows',
      },
      {
        tier: `${KANPUR_CUSTOM_CALLOUT.name} (${KANPUR_CUSTOM_CALLOUT.price})`,
        idealFor: KANPUR_CUSTOM_CALLOUT.idealFor,
        timeline: KANPUR_CUSTOM_CALLOUT.timeline,
        highlights: 'Auth, role-based dashboards, custom DB schema & API integrations',
      },
    ],
    proofLinks: [
      { label: 'VectorCyb Case Study', to: '/work/vectorcyb', summary: 'Next.js, FastAPI, PostgreSQL & Qdrant SaaS prototype.' },
      { label: 'FreelanceCRM Showcase', to: '/projects/freelancer-crm', summary: 'Auth-gated React/TypeScript CRM demo.' },
    ],
    techStack: ['Next.js', 'React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python / FastAPI', 'PostgreSQL', 'Qdrant'],
    faqs: [
      {
        question: 'Do you collaborate remotely with startups across India and abroad?',
        answer: 'Yes. Based in Kanpur (IST), I work smoothly with remote founders across Bengaluru, Delhi NCR, Mumbai, and international time zones via GitHub, Slack/WhatsApp, and regular video check-ins.',
      },
      {
        question: 'Do I get full ownership of the codebase and deployments?',
        answer: 'Always. All work is committed directly to your Git repository with clean README documentation and deployments connected to your own cloud accounts.',
      },
      {
        question: 'How do you scope and price SaaS projects?',
        answer: `${KANPUR_CUSTOM_CALLOUT.name} builds start at ${KANPUR_CUSTOM_CALLOUT.price} (${KANPUR_CUSTOM_CALLOUT.priceNote}) and are quoted transparently by milestone (50% advance, 50% on live staging approval) after reviewing your MVP scope and integrations.`,
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
