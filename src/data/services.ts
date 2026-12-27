import { KANPUR_PRICING_TIERS, KANPUR_CUSTOM_CALLOUT } from './kanpurHub';
import { APP_PRICING_TIERS, APP_CUSTOM_CALLOUT, UP_SERVICE_AREAS } from './appDevHub';
import {
  SAAS_PRICING_TIERS,
  SAAS_CUSTOM_CALLOUT,
  KANPUR_INDUSTRIAL_ZONES,
  UP_SOFTWARE_CITIES,
} from './saasHub';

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
      'Local buyers in Kanpur—whether searching for a clinic, CA, real-estate advisor, shop, school, or Kakadeo coaching institute—decide within seconds if your business looks credible. Most local sites rely on heavy WordPress templates that load slowly on mobile networks, bury phone numbers, and miss basic Google Search Console checks. I engineer every website from clean TypeScript, React, Next.js, or lightweight static HTML/Tailwind CSS for responsive mobile speed and clear inquiries.',
      'From educational institutions like Saraswati Gyan Mandir Inter College (SGMIC, sgmic.in) in Azad Nagar to local food brands like ZaikeWala in Kalyanpur and The Milkshake Co. in Swaroop Nagar, every project supports what Kanpur families and buyers do on their phones: check hours, compare courses/batches or services, read English/Hindi details, and tap to call or message on WhatsApp immediately.',
      'Whether you run a local shop, clinic, coaching institute, school, restaurant, retail showroom, or B2B consultancy in Kanpur, you work directly with the engineer writing your code—no agency middlemen, no locked-in templates, and 100% ownership of your domain, hosting, and source repository.',
    ],
    deliverables: [
      {
        title: 'Template-Free Mobile-First Speed',
        detail:
          'Optimized WebP imagery, non-blocking scripts, responsive typography, and clean semantic HTML tuned for everyday Indian mobile connections.',
      },
      {
        title: 'Local SEO & Structured Schema Built In',
        detail:
          'Unique titles/meta tags, XML sitemaps, Kanpur LocalBusiness / FAQPage JSON-LD, Google Analytics, and Search Console verification.',
      },
      {
        title: 'WhatsApp, Call & Admission Inquiry Flows',
        detail:
          'Frictionless click-to-call buttons, WhatsApp order or quote handoffs, and validated inquiry forms for clinics, CAs, shops, and schools.',
      },
      {
        title: 'Schools, Coaching & Bilingual Portals',
        detail:
          'English/Hindi dual-language switching (proven on SGMIC Azad Nagar Kanpur), batch/course clarity, facility pages, and step-by-step admission guides.',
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
        label: 'SGMIC Kanpur Case Study (sgmic.in)',
        to: '/work/sgmic-kanpur',
        summary: 'Dual-language English/Hindi school website and admissions guide for Azad Nagar, Kanpur.',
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
          'Yes. I am based in Kalyanpur, Kanpur (208026) and available for in-person discovery meetings in Kanpur Nagar as well as Google Meet or phone consultations (+91 84670 78545) for clients anywhere in Uttar Pradesh, India, or abroad.',
      },
      {
        question: 'Do you build mobile apps for schools and Kakadeo coaching institutes?',
        answer:
          'Yes. School and coaching apps cover attendance updates, fee reminders, notices, study PDFs, and parent/student portals paired with an easy web admin panel for teachers and staff.',
      },
    ],
  },
  {
    slug: 'saas-development',
    shortTitle: 'Software & SaaS Development',
    title: 'Custom Software & B2B SaaS Development',
    heroEyebrow: 'Software, Next.js & SaaS Engineering',
    h1: 'Custom Software & B2B SaaS Development',
    metaTitle: 'Custom Software & B2B SaaS Developer | Kanpur & India',
    metaDescription:
      'Partner with Kavya Agrawal for custom software, remote Next.js App Router, and multi-tenant B2B SaaS development—TypeScript, FastAPI, PostgreSQL & AI.',
    schemaName: 'Custom Software & B2B SaaS Development — Kavya Agrawal',
    serviceType: 'Software & SaaS Development',
    areaServed: ['Kanpur', 'Uttar Pradesh', 'India', 'North America', 'Europe', 'Worldwide'],
    leadSummary:
      'Remote and Kanpur-based product engineering for Indian startups, global founders, and growing businesses—building custom internal tools, ERPs, TypeScript dashboards, Next.js App Router frontends, and multi-tenant B2B SaaS MVPs.',
    overviewParagraphs: [
      'Early-stage teams and growing enterprises need reliable engineering velocity without agency handoffs or fragile prototypes that require a rewrite three months later. I write strict TypeScript, modular React and Next.js App Router UI systems, Node.js or Python FastAPI backends, and clean PostgreSQL schemas built for long-term iteration.',
      'My SaaS architecture covers the hard parts from day one: multi-tenant PostgreSQL data isolation (RLS), role-based access control (RBAC), Stripe and Razorpay subscription billing with verified webhooks, interactive Recharts dashboards, Kanban boards, and applied AI pipelines using Qdrant vector search or Google Gemini APIs.',
      'Shown across builds and prototypes like VectorCyb (multi-tenant cybersecurity SaaS prototype), FreelanceCRM (auth-gated CRM showcase), Funnel Fix Pro (interactive lead-qualification demo), and Craft Stock Manager (offline-first LocalStorage demo), every engagement delivers full private GitHub repository and IP ownership.',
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
        label: 'VectorCyb — B2B SaaS Case Study',
        to: '/work/vectorcyb',
        summary: 'Next.js, FastAPI, Qdrant & PostgreSQL cybersecurity vector-search prototype.',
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
          'Yes. Based in Kalyanpur, Kanpur (IST), I collaborate remotely across Bengaluru, Delhi NCR, Mumbai, UK/EU, and US time zones with clean GitHub PRs, Vercel staging previews, and full repository ownership.',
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
    slug: 'android-ios-app-kanpur',
    shortTitle: 'Android & iOS Apps Kanpur',
    title: 'Android & iOS App Developer in Kanpur',
    heroEyebrow: 'Kanpur Mobile Engineering',
    h1: 'Cross-Platform Android & iOS App Development in Kanpur',
    metaTitle: 'Android & iOS App Developer in Kanpur | React Native & Expo',
    metaDescription:
      'Build Android & iOS business apps in Kanpur with React Native / Expo, OTP login, Razorpay/UPI payments, admin panels, and Play/App Store release support.',
    schemaName: 'Android & iOS App Development in Kanpur — Kavya Agrawal',
    serviceType: 'Mobile Application Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Kalyanpur', 'Swaroop Nagar', 'Azad Nagar', 'Civil Lines', 'Uttar Pradesh'],
    leadSummary:
      'Cross-platform React Native and Expo customer and business apps built in Kanpur for Android and iOS from one clean codebase—reducing build cost while keeping full Play Store, App Store, and source-code ownership.',
    overviewParagraphs: [
      'Hiring two separate native Android and iOS developers doubles both initial cost and ongoing maintenance. With React Native and Expo (plus Flutter when ideal), Kanpur businesses launch fast on both Google Play and the Apple App Store from a single maintainable repository.',
      'Every app covers practical mobile fundamentals: OTP/email login, reliable API connectivity on everyday Indian networks, push notifications, Razorpay/UPI checkout, and store publishing under your own developer accounts.',
    ],
    deliverables: [
      { title: 'Android + iOS Shared Codebase', detail: 'Consistent mobile UX across both platforms at ~1.25x single-platform base cost.' },
      { title: 'Auth, APIs & Cloud Database', detail: 'Secure login (OTP, email, Google), structured REST APIs, and Firebase/Supabase storage.' },
      { title: 'Payments & Push Notifications', detail: 'Razorpay/UPI checkout flows and Firebase/Expo order, reminder, or alert notifications.' },
      { title: 'Play Store & App Store Publishing', detail: 'Clean release builds uploaded directly under your own Google Play and Apple developer accounts.' },
    ],
    processSteps: [
      { title: '01 · Scope & Wireframes', detail: 'Map screens, user roles, payments, and backend endpoints before writing code.' },
      { title: '02 · Core App & Backend Build', detail: 'Iterative React Native / Expo screens connected to live staging APIs.' },
      { title: '03 · Real-Device QA in Kanpur', detail: 'Test APK / TestFlight builds on actual Android and iOS phones.' },
      { title: '04 · Store Release & Handover', detail: 'Guided publishing, Git repository handover, and optional monthly AMC.' },
    ],
    packages: [
      {
        tier: `${APP_PRICING_TIERS[0].name} (${APP_PRICING_TIERS[0].price})`,
        idealFor: APP_PRICING_TIERS[0].idealFor,
        timeline: APP_PRICING_TIERS[0].timeline,
        highlights: '5–8 core screens, Firebase/Supabase auth, basic push alerts',
      },
      {
        tier: `${APP_PRICING_TIERS[1].name} (${APP_PRICING_TIERS[1].price})`,
        idealFor: APP_PRICING_TIERS[1].idealFor,
        timeline: APP_PRICING_TIERS[1].timeline,
        highlights: 'Android + iOS, 10–18 screens, OTP, Razorpay/UPI & basic admin panel',
      },
    ],
    proofLinks: [
      { label: 'App Development Hub (Kanpur & UP)', to: '/app-developer-kanpur', summary: 'Full pricing table, 60-second INR app cost estimator, and 7-question FAQ.' },
      { label: 'SafeGuard AI (Flutter Concept)', to: '/projects/safeguard', summary: 'Cross-platform mobile security concept exploring scam detection.' },
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Flutter', 'Firebase', 'Supabase', 'Razorpay / UPI'],
    faqs: [
      {
        question: 'How much does an Android and iOS business app cost in Kanpur?',
        answer: `${APP_PRICING_TIERS[0].name} starts at ${APP_PRICING_TIERS[0].price}, while a dual-platform ${APP_PRICING_TIERS[1].name} (Android + iOS with login, API, and admin panel) ranges from ${APP_PRICING_TIERS[1].price}.`,
      },
      {
        question: 'Do I get full Play Store and App Store account ownership?',
        answer: 'Yes. Both developer accounts stay in your name (~₹2,100 one-time for Google Play; ~₹8,300/yr for Apple Developer), with zero vendor lock-in.',
      },
      {
        question: 'Can we meet in person in Kanpur to test the beta build?',
        answer: 'Yes. I am based in Kalyanpur, Kanpur (208026) and available for in-person beta walkthroughs across Kanpur.',
      },
    ],
  },
  {
    slug: 'app-developer-uttar-pradesh',
    shortTitle: 'App Developer Uttar Pradesh',
    title: 'Mobile Application Developer in Uttar Pradesh',
    heroEyebrow: 'Statewide UP App Delivery',
    h1: 'Application Developer Serving Businesses Across Uttar Pradesh',
    metaTitle: 'App Developer in Uttar Pradesh | Android & iOS Apps',
    metaDescription:
      'Freelance mobile app developer serving startups & SMBs across Uttar Pradesh—Lucknow, Kanpur, Noida, Agra, Varanasi, Prayagraj, Jhansi & Meerut.',
    schemaName: 'Mobile Application Development in Uttar Pradesh — Kavya Agrawal',
    serviceType: 'Mobile Application Development',
    areaServed: UP_SERVICE_AREAS,
    leadSummary:
      'Direct, milestone-driven Android and iOS app engineering for startups and growing businesses across Uttar Pradesh—combining transparent freelancer rates with reliable remote sprint delivery.',
    overviewParagraphs: [
      'Businesses in Lucknow, Agra, Prayagraj, Varanasi, Jhansi, Gorakhpur, Meerut, and Noida often face a frustrating choice: gamble on low-trust template shops or pay ₹3L–₹10L+ retainers to large NCR agencies.',
      'Working directly from Kalyanpur, Kanpur (208026) lets me serve UP founders with transparent INR pricing, direct engineer-to-founder WhatsApp/video communication, weekly test builds, and complete ownership of your code and store listings.',
    ],
    deliverables: [
      { title: 'MVP to Multi-Role Mobile Apps', detail: 'Customer apps, delivery/field-staff tools, D2C storefronts, and SaaS companions.' },
      { title: 'Hindi + English Bilingual UX', detail: 'Accessible bilingual navigation suited for tier-2 and tier-3 UP audiences.' },
      { title: 'Scalable Backend & Admin Panel', detail: 'Role-based web dashboards for managing orders, users, inquiries, and payouts.' },
      { title: 'Remote Demo & QA Cadence', detail: 'Regular APK / TestFlight preview builds and transparent 40/30/30 milestone billing.' },
    ],
    processSteps: [
      { title: '01 · Remote Discovery Call', detail: 'Video or WhatsApp scoping call covering target users, UP market needs, and budget.' },
      { title: '02 · Sprint Builds & Previews', detail: 'Ship working modules every sprint onto installable test builds.' },
      { title: '03 · Feedback & Hardening', detail: '2 structured revision rounds covering edge cases, speed, and payment QA.' },
      { title: '04 · Store Launch & AMC', detail: 'Publish to your Google Play / App Store accounts with optional monthly AMC.' },
    ],
    packages: [
      {
        tier: `${APP_PRICING_TIERS[2].name} (${APP_PRICING_TIERS[2].price})`,
        idealFor: APP_PRICING_TIERS[2].idealFor,
        timeline: APP_PRICING_TIERS[2].timeline,
        highlights: 'Customer app + Admin dashboard, catalog, coupons & GST invoices',
      },
      {
        tier: `${APP_CUSTOM_CALLOUT.name} (${APP_CUSTOM_CALLOUT.price})`,
        idealFor: APP_CUSTOM_CALLOUT.idealFor,
        timeline: APP_CUSTOM_CALLOUT.timeline,
        highlights: 'Multi-role apps, GPS tracking, chat, offline sync & custom scaling',
      },
    ],
    proofLinks: [
      { label: 'App Development Hub (Kanpur & UP)', to: '/app-developer-kanpur', summary: 'Compare freelancer vs agency costs and estimate your app in INR.' },
      { label: 'Web Development Hub (Kanpur)', to: '/web-developer-kanpur', summary: 'Need a fast website or admin dashboard alongside your app?' },
    ],
    techStack: ['React Native', 'Expo', 'Flutter', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase'],
    faqs: [
      {
        question: 'Which cities in Uttar Pradesh do you serve?',
        answer: `I serve businesses across ${UP_SERVICE_AREAS.join(', ')}—with in-person meetings in Kanpur and smooth remote sprint delivery across UP.`,
      },
      {
        question: 'How do payments and milestones work for remote UP projects?',
        answer: 'Projects follow low-risk milestones: 40% advance to start, 30% on beta build approval, and 30% before store submission, with 2 structured revision rounds.',
      },
      {
        question: 'Do you also support Hindi language inside mobile apps?',
        answer: 'Yes. Hindi + English bilingual support is available as an add-on (+₹10,000) so regional UP users navigate comfortably.',
      },
    ],
  },
  {
    slug: 'school-coaching-app-kanpur',
    shortTitle: 'School & Coaching Apps',
    title: 'School & Coaching Institute App Developer in Kanpur',
    heroEyebrow: 'Kanpur EdTech Apps',
    h1: 'School & Kakadeo Coaching Institute Mobile Apps in Kanpur',
    metaTitle: 'School & Coaching App Developer in Kanpur | Parent Portals',
    metaDescription:
      'Custom Android & iOS apps for Kanpur schools and Kakadeo coaching institutes: attendance, fee notices, study materials, and student/parent portals.',
    schemaName: 'School & Coaching App Development in Kanpur — Kavya Agrawal',
    serviceType: 'Educational Mobile Application Development',
    areaServed: ['Kanpur', 'Azad Nagar', 'Kakadeo', 'Kalyanpur', 'Shastri Nagar', 'Swaroop Nagar', 'Uttar Pradesh'],
    leadSummary:
      'Purpose-built mobile apps and web admin panels for Kanpur schools and Kakadeo coaching institutes—bringing attendance alerts, fee reminders, notices, and study PDFs into one clean parent/student experience.',
    overviewParagraphs: [
      'WhatsApp groups quickly turn chaotic for attendance updates, fee due dates, exam schedules, and PDF notes. A dedicated school or coaching app gives parents clarity, strengthens institutional trust, and keeps your records organized.',
      'Backed by local education delivery (including the live SGMIC Azad Nagar Kanpur bilingual portal), these apps focus on simple Hindi/English navigation that works reliably on budget Android phones.',
    ],
    deliverables: [
      { title: 'Attendance & Push Alerts', detail: 'Instant parent notifications for absences, schedule changes, and important circulars.' },
      { title: 'Fee Status & Reminders', detail: 'Clear fee due summaries, payment tracking, and optional Razorpay/UPI online payment.' },
      { title: 'Notices, Batches & Study Material', detail: 'Organized homework PDFs, test timetables, and batch announcements.' },
      { title: 'Web Admin Panel for Staff', detail: 'Simple browser dashboard for teachers and office staff to post updates quickly.' },
    ],
    processSteps: [
      { title: '01 · Workflow Mapping', detail: 'Review classes/batches, parent communication habits, and staff permissions.' },
      { title: '02 · App & Staff Panel Build', detail: 'Build clean mobile screens alongside an easy-to-use admin panel.' },
      { title: '03 · Pilot Testing', detail: 'Test with select teachers/parents in Kanpur before full campus rollout.' },
      { title: '04 · Store Launch & Support', detail: 'Publish under the school’s own Play Store / App Store accounts with optional AMC.' },
    ],
    packages: [
      {
        tier: `Coaching Utility App (${APP_PRICING_TIERS[0].price})`,
        idealFor: 'Independent Kakadeo coaching centres & tuition academies',
        timeline: APP_PRICING_TIERS[0].timeline,
        highlights: 'Batch notices, study PDFs, student login & push alerts',
      },
      {
        tier: `School & Parent Portal (${APP_PRICING_TIERS[1].price})`,
        idealFor: 'K–12 schools & multi-batch coaching institutes',
        timeline: APP_PRICING_TIERS[1].timeline,
        highlights: 'Attendance, fee notices, admin web panel & Android + iOS options',
      },
    ],
    proofLinks: [
      { label: 'SGMIC Kanpur Case Study', to: '/work/sgmic-kanpur', summary: 'Live bilingual school web portal delivered in Azad Nagar, Kanpur.' },
      { label: 'App Development Hub (Kanpur & UP)', to: '/app-developer-kanpur', summary: 'Estimate your school or coaching app cost with add-ons in INR.' },
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Supabase', 'Push Notifications', 'Bilingual i18n'],
    faqs: [
      {
        question: 'Can parents receive notices and fee reminders in both Hindi and English?',
        answer: 'Yes. Bilingual Hindi + English UI support (+₹10,000) keeps announcements easy to read for all families.',
      },
      {
        question: 'Will teachers and office staff be able to post updates without a developer?',
        answer: 'Yes. Pairing the app with a simple Web Admin Dashboard lets authorized staff publish notices, upload PDFs, and update schedules from any laptop.',
      },
      {
        question: 'Can we start with just a bilingual school website before building an app?',
        answer: 'Absolutely—explore our School & Coaching Website service backed by SGMIC Kanpur, then add a companion mobile app whenever you are ready.',
      },
    ],
  },
  {
    slug: 'custom-software-kanpur',
    shortTitle: 'Custom Software Kanpur',
    title: 'Custom Business Software Developer in Kanpur',
    heroEyebrow: 'Kanpur Industrial & Business Software',
    h1: 'Custom Software Development in Kanpur for Local Businesses',
    metaTitle: 'Custom Software Development in Kanpur | ERP & Automation',
    metaDescription:
      'Custom internal tools, billing, inventory, and Tally/Excel replacement software for Kanpur businesses and Panki, Jajmau & Dada Nagar industrial units.',
    schemaName: 'Custom Software Development in Kanpur — Kavya Agrawal',
    serviceType: 'Custom Software Development',
    areaServed: KANPUR_INDUSTRIAL_ZONES,
    leadSummary:
      'Replace fragile Excel sheets and scattered WhatsApp updates with tailored web-based internal tools, GST-ready billing/inventory software, and automated workflows owned 100% by your Kanpur business.',
    overviewParagraphs: [
      'Growing manufacturers, traders, clinics, and distributors in Panki Industrial Area, Jajmau, Dada Nagar, Fazalganj, and Rania outgrow spreadsheets quickly. Manual registers create billing mistakes, stock mismatches, and zero audit trail.',
      'I build lightweight, browser-based custom software with React, Node.js/Python, and PostgreSQL—accessible from any laptop or phone, backed up automatically, and free from annual per-PC licensing fees.',
    ],
    deliverables: [
      { title: 'Excel / Legacy Process Replacement', detail: 'Structured databases, validated forms, and automated Excel/CSV import-export.' },
      { title: 'GST-Ready Billing & Inventory Modules', detail: 'Purchase/sales entries, batch stock tracking, and downloadable PDF invoices.' },
      { title: 'Role Permissions & Audit Trails', detail: 'Control what Admin, Manager, and Operator accounts can view, edit, or approve.' },
      { title: '100% Source-Code Ownership', detail: 'Private GitHub repository, client-owned cloud hosting, and zero per-seat charges.' },
    ],
    processSteps: [
      { title: '01 · Workflow Audit', detail: 'In-person meeting in Kanpur to document your spreadsheets, roles, and bottlenecks.' },
      { title: '02 · Database & Core Screens', detail: 'Model PostgreSQL tables and ship working CRUD dashboards to staging.' },
      { title: '03 · Migration & QA', detail: 'Import legacy CSV/Excel data and test permissions, GST math, and exports.' },
      { title: '04 · Launch & Handover', detail: 'Deploy cleanly on your cloud account with staff guidance and optional AMC.' },
    ],
    packages: [
      {
        tier: `${SAAS_PRICING_TIERS[0].name} (${SAAS_PRICING_TIERS[0].price})`,
        idealFor: SAAS_PRICING_TIERS[0].idealFor,
        timeline: SAAS_PRICING_TIERS[0].timeline,
        highlights: 'Single-role tool, DB + auth, CRUD dashboards & CSV/Excel import-export',
      },
      {
        tier: `${SAAS_PRICING_TIERS[1].name} (${SAAS_PRICING_TIERS[1].price})`,
        idealFor: SAAS_PRICING_TIERS[1].idealFor,
        timeline: SAAS_PRICING_TIERS[1].timeline,
        highlights: 'Multi-role RBAC, inventory/billing, GST PDFs, audit logs & backups',
      },
    ],
    proofLinks: [
      { label: 'Custom Software & SaaS Hub', to: '/saas-software-kanpur', summary: 'Full pricing table, security standards, and 60-second INR software estimator.' },
      { label: 'Craft Stock Manager Demo', to: '/projects/craftstockmanager', summary: 'Offline-first browser inventory & FIFO batch tracker showcase.' },
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Python / FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    faqs: [
      {
        question: 'Can you replace our Excel sheets and migrate existing data?',
        answer: 'Yes. Legacy Excel/CSV data cleanup, migration scripts, and sync export templates are available (+₹15,000) so your team switches cleanly.',
      },
      {
        question: 'Do we pay per user when our Kanpur staff grows?',
        answer: 'No. Custom software includes zero per-user licensing fees—add 10, 50, or 500 users freely and only pay direct cloud hosting.',
      },
      {
        question: 'Can we meet in person at our office or factory in Kanpur?',
        answer: 'Yes. I am based in Kalyanpur, Kanpur (208026) and available for in-person discovery meetings across Panki, Jajmau, Dada Nagar, Fazalganj, Swaroop Nagar, and nearby hubs.',
      },
    ],
  },
  {
    slug: 'b2b-saas-development-uttar-pradesh',
    shortTitle: 'B2B SaaS Development UP',
    title: 'B2B SaaS Development in Uttar Pradesh',
    heroEyebrow: 'UP SaaS Product Engineering',
    h1: 'Multi-Tenant B2B SaaS Development in Uttar Pradesh',
    metaTitle: 'B2B SaaS Development in Uttar Pradesh | MVPs & Multi-Tenant',
    metaDescription:
      'Build multi-tenant B2B SaaS MVPs across Uttar Pradesh—Kanpur, Lucknow, Noida, Agra, Varanasi & Prayagraj. PostgreSQL RLS, Razorpay/Stripe billing & RBAC.',
    schemaName: 'B2B SaaS Development in Uttar Pradesh — Kavya Agrawal',
    serviceType: 'B2B SaaS Development',
    areaServed: UP_SOFTWARE_CITIES,
    leadSummary:
      'Launch a production-minded multi-tenant B2B SaaS MVP with PostgreSQL Row-Level Security (RLS), recurring Razorpay/Stripe subscriptions, team seats, and full private GitHub IP ownership—without ₹8L–₹25L+ agency retainers.',
    overviewParagraphs: [
      'SaaS founders in Kanpur, Lucknow, Noida, Greater Noida, Ghaziabad, Agra, Prayagraj, and Varanasi need clean multi-tenant architecture from day one—so early customers stay isolated and billing scales without an expensive rewrite.',
      'I partner directly with founders to ship authenticated SaaS dashboards, subscription webhooks, onboarding flows, and admin consoles on milestone billing (40/30/30) with complete source-code ownership.',
    ],
    deliverables: [
      { title: 'Multi-Tenant PostgreSQL + RLS', detail: 'Org-level tenant isolation enforced at the database layer.' },
      { title: 'Subscriptions & Team Seats', detail: 'Razorpay / Stripe recurring plans, invoices, webhook handling, and role invites.' },
      { title: 'Admin Console & Analytics', detail: 'Internal founder dashboard for tenant status, usage views, and support.' },
      { title: 'Security & DPDP Readiness', detail: 'Encrypted secrets, validation boundaries, audit logs, and export/delete flows.' },
    ],
    processSteps: [
      { title: '01 · Schema & MVP Scoping', detail: 'Lock down multi-tenant schema, pricing tiers, and v1 workflows.' },
      { title: '02 · Auth, Billing & Core UI', detail: 'Ship vertical slices weekly onto live staging previews.' },
      { title: '03 · Tenant & Security QA', detail: 'Test cross-tenant boundaries, webhook retries, and role permissions.' },
      { title: '04 · Cloud Deploy & Repo Transfer', detail: 'Production rollout with full private GitHub IP ownership.' },
    ],
    packages: [
      {
        tier: `${SAAS_PRICING_TIERS[2].name} (${SAAS_PRICING_TIERS[2].price})`,
        idealFor: SAAS_PRICING_TIERS[2].idealFor,
        timeline: SAAS_PRICING_TIERS[2].timeline,
        highlights: 'Multi-tenant RLS, Razorpay/Stripe billing, team seats & onboarding',
      },
      {
        tier: `${SAAS_CUSTOM_CALLOUT.name} (${SAAS_CUSTOM_CALLOUT.price})`,
        idealFor: SAAS_CUSTOM_CALLOUT.idealFor,
        timeline: SAAS_CUSTOM_CALLOUT.timeline,
        highlights: 'Multi-branch scale, SSO, custom integrations & DPDP readiness',
      },
    ],
    proofLinks: [
      { label: 'VectorCyb SaaS Case Study', to: '/work/vectorcyb', summary: 'B2B SaaS prototype showcasing multi-tenant UI & architecture.' },
      { label: 'Custom Software & SaaS Hub', to: '/saas-software-kanpur', summary: 'Estimate your B2B SaaS MVP cost in INR with add-ons.' },
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python / FastAPI', 'PostgreSQL RLS', 'Razorpay / Stripe'],
    faqs: [
      {
        question: 'How much does a multi-tenant B2B SaaS MVP cost in UP?',
        answer: `${SAAS_PRICING_TIERS[2].name} builds range from ${SAAS_PRICING_TIERS[2].price}, with enterprise full v1 builds starting at ${SAAS_CUSTOM_CALLOUT.price}.`,
      },
      {
        question: 'How do you keep customer organizations securely separated?',
        answer: 'Every tenant-owned table enforces organization scoping using PostgreSQL Row-Level Security (RLS) paired with server-side RBAC checks.',
      },
      {
        question: 'Do founders own 100% of the code and IP?',
        answer: 'Yes. On final milestone payment you receive full ownership of the private GitHub repo, cloud accounts, and architecture docs.',
      },
    ],
  },
  {
    slug: 'crm-erp-development-kanpur',
    shortTitle: 'CRM & ERP Development Kanpur',
    title: 'Custom CRM & ERP Developer in Kanpur',
    heroEyebrow: 'Kanpur CRM & ERP Solutions',
    h1: 'Custom CRM & ERP Development in Kanpur — Zero Seat Fees',
    metaTitle: 'CRM & ERP Development in Kanpur | Custom Dealer & School ERP',
    metaDescription:
      'Custom CRM, school & coaching ERP, and dealer/distributor portals in Kanpur built around your workflow with zero monthly per-user licensing fees.',
    schemaName: 'CRM & ERP Development in Kanpur — Kavya Agrawal',
    serviceType: 'CRM and ERP Software Development',
    areaServed: ['Kanpur', 'Kanpur Nagar', 'Panki Industrial Area', 'Jajmau', 'Dada Nagar', 'Kakadeo', 'Azad Nagar', 'Uttar Pradesh'],
    leadSummary:
      'Stop paying rising per-user SaaS bills for software your team barely uses. Get a focused CRM, school/coaching ERP, or dealer/distributor portal tailored strictly to your Kanpur workflow—with zero seat fees.',
    overviewParagraphs: [
      'Off-the-shelf CRMs and ERPs pack dozens of unused menus while charging per employee every month. A focused custom system matches how your sales reps, accountants, teachers, or dealers actually work.',
      'Whether tracking manufacturing orders in Panki/Jajmau, admissions and fee registers in Kakadeo/Azad Nagar, or distributor orders across Uttar Pradesh, you own the software outright.',
    ],
    deliverables: [
      { title: 'Sales CRM & Lead Pipelines', detail: 'Kanban stages, follow-up reminders, source tagging, and WhatsApp click-to-chat.' },
      { title: 'ERP, Billing & Stock Control', detail: 'Orders, vendor ledgers, GST-ready PDF invoices, and batch inventory logs.' },
      { title: 'School & Coaching ERP Modules', detail: 'Admissions, student profiles, fee registers, attendance & staff roles.' },
      { title: 'Dealer & Distributor Portals', detail: 'B2B catalog logins, repeat order history, and credit/dispatch tracking.' },
    ],
    processSteps: [
      { title: '01 · Process Mapping', detail: 'Capture exact stages, roles, approvals, and PDF/report formats.' },
      { title: '02 · Module Development', detail: 'Build CRM/ERP workflows with strict RBAC and audit logging.' },
      { title: '03 · Staff Trial & Data Import', detail: 'Test with real records and refine usability over 2 revision rounds.' },
      { title: '04 · Deployment & AMC', detail: 'Launch cleanly with automated backups and optional ongoing maintenance.' },
    ],
    packages: [
      {
        tier: `${SAAS_PRICING_TIERS[1].name} (${SAAS_PRICING_TIERS[1].price})`,
        idealFor: SAAS_PRICING_TIERS[1].idealFor,
        timeline: SAAS_PRICING_TIERS[1].timeline,
        highlights: 'Multi-role RBAC, CRM/ERP workflows, GST PDFs & audit logs',
      },
      {
        tier: `${SAAS_CUSTOM_CALLOUT.name} (${SAAS_CUSTOM_CALLOUT.price})`,
        idealFor: SAAS_CUSTOM_CALLOUT.idealFor,
        timeline: SAAS_CUSTOM_CALLOUT.timeline,
        highlights: 'Multi-branch ERP, dealer portals, Tally/barcode sync & scaling',
      },
    ],
    proofLinks: [
      { label: 'FreelanceCRM Showcase', to: '/projects/freelancer-crm', summary: 'Auth-gated CRM showcase built with React & TypeScript.' },
      { label: 'Custom Software & SaaS Hub', to: '/saas-software-kanpur', summary: 'Compare ownership costs and calculate your ERP/CRM estimate.' },
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs'],
    faqs: [
      {
        question: 'How is a custom CRM/ERP different from buying monthly SaaS licenses?',
        answer: 'You pay once to build exactly what your staff needs, own 100% of the code, and add unlimited team members without escalating per-user monthly renewals.',
      },
      {
        question: 'Can you integrate WhatsApp alerts or export GST-ready Excel/PDF reports?',
        answer: 'Yes. Exportable PDF/Excel reports (+₹18,000) and third-party API/WhatsApp Business integrations (+₹16,000) can be added cleanly.',
      },
      {
        question: 'Can we start with one ERP module and expand later?',
        answer: 'Definitely. Many Kanpur businesses start with inventory/billing or lead CRM first, then add HR, dealer portals, or analytics once the team adopts phase one.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
