/**
 * ─────────────────────────────────────────────────────────────────
 *  SEO CONFIG  —  src/seo.config.js
 *  Single source of truth for all SEO / GEO / Schema values.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Site Identity ─────────────────────────────────────────────────
export const SITE_URL = 'https://kavyagrawal.netlify.app';
export const SITE_NAME = 'Kavya Agrawal Portfolio & SaaS Architecture';
export const PERSON_NAME = 'Kavya Agrawal';
export const ALTERNATE_NAME = 'Kavya Agrawal';
export const BUSINESS_NAME = 'Kavya Agrawal - Website & App Development';
export const JOB_TITLE = 'Full-Stack Software, Website & B2B SaaS Developer';

// ── Author Profiles (used in JSON-LD sameAs) ─────────────────────
export const SOCIAL_PROFILES = {
  github:    'https://github.com/kavy4rss',
  linkedin:  'https://www.linkedin.com/in/kavy-agrawal-471739367/',
  twitter:   'https://x.com/kavyagrawal',
  instagram: 'https://www.instagram.com/theycallmeaskavya',
};

// ── Contact & Location (NAP) ──────────────────────────────────────
export const EMAIL = 'kavyagrawalrss@gmail.com';
export const PHONE = '+91-8467078545';
export const PHONE_DISPLAY = '+91 84670 78545';
export const PHONE_HREF = 'tel:+918467078545';
export const LOCATION = {
  street:  '',
  city:    'Kanpur',
  region:  'Uttar Pradesh',
  postalCode: '208001',
  country: 'IN',
  latitude: 26.4499,
  longitude: 80.3319,
};

// ── Open Graph & Assets ──────────────────────────────────────────
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_ALT = `${PERSON_NAME} — Website and Software Developer in Kanpur, India`;

export const OG_IMAGES = {
  home: {
    url: `${SITE_URL}/og/home.jpg`,
    alt: 'Kavya Agrawal — Website and Software Developer in Kanpur, Uttar Pradesh',
  },
  about: {
    url: `${SITE_URL}/og/about.jpg`,
    alt: 'About Kavya Agrawal — Full-Stack Website, App & SaaS Developer in Kanpur',
  },
  projects: {
    url: `${SITE_URL}/og/projects.jpg`,
    alt: 'Showcase Software Projects by Kavya Agrawal — FreelanceCRM & Craft Stock Manager',
  },
  clientConcepts: {
    url: `${SITE_URL}/og/client-concepts.jpg`,
    alt: 'Client Concept Websites & Web Apps Built by Kavya Agrawal',
  },
  clients: {
    url: `${SITE_URL}/og/clients.jpg`,
    alt: 'Client Websites & Case Studies in Kanpur — Including SGMIC',
  },
  contact: {
    url: `${SITE_URL}/og/contact.jpg`,
    alt: 'Contact Kavya Agrawal — Hire Website & Software Developer in Kanpur (+91 84670 78545)',
  },
  'website-development-kanpur': {
    url: `${SITE_URL}/og/service-website-kanpur.jpg`,
    alt: 'Custom Website Development in Kanpur by Kavya Agrawal',
  },
  'app-development-kanpur': {
    url: `${SITE_URL}/og/service-app-kanpur.jpg`,
    alt: 'Flutter Mobile & Web Application Development in Kanpur by Kavya Agrawal',
  },
  'saas-development': {
    url: `${SITE_URL}/og/service-saas.jpg`,
    alt: 'Custom Software & B2B SaaS Development by Kavya Agrawal',
  },
  privacy: {
    url: `${SITE_URL}/og/home.jpg`,
    alt: 'Privacy Policy — Kavya Agrawal Portfolio',
  },
  terms: {
    url: `${SITE_URL}/og/home.jpg`,
    alt: 'Terms of Service — Kavya Agrawal Portfolio',
  },
};

// ── Default Meta (Home) ───────────────────────────────────────────
export const DEFAULT_TITLE = `${PERSON_NAME} | Website & Software Developer in Kanpur`;
export const DEFAULT_DESCRIPTION =
  'Kavya Agrawal is a website and software developer in Kanpur building fast React, Next.js, Flutter & B2B SaaS apps. Call +91 84670 78545 for a quote.';

// ── Primary Host ──────────────────────────────────────────────────
export const NETLIFY_URL = 'https://kavyagrawal.netlify.app';

// ── knowsAbout (Person & Organization JSON-LD) ───────────────────
export const KNOWS_ABOUT = [
  'Website Development in Kanpur',
  'Mobile App Development (Flutter & Dart)',
  'Custom Software Development',
  'B2B SaaS Architecture',
  'React 18',
  'Next.js 14 App Router',
  'TypeScript',
  'Node.js',
  'Python & FastAPI',
  'PostgreSQL & MongoDB',
  'Redis & Qdrant Vector Database',
  'Firebase & Supabase',
  'Multi-Tenant Database Design',
  'Payment Gateway Integration (Stripe, Razorpay, PayU)',
  'Chrome Extension Manifest V3',
  'Generative AI Engineering (Gemini API, Gemini Nano, OpenAI)',
  'Technical SEO & Generative Engine Optimization (GEO)',
  'REST & GraphQL API Architecture',
  'Tailwind CSS & Framer Motion',
  'Three.js & WebGL',
  'Docker & Cloud Infrastructure (AWS, Netlify, Vercel)',
];
