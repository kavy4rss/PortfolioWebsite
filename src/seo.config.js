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
export const ALTERNATE_NAME = 'Kavy Agrawal';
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
  street:  'Civil Lines',
  city:    'Kanpur',
  region:  'Uttar Pradesh',
  postalCode: '208001',
  country: 'IN',
  latitude: 26.4499,
  longitude: 80.3319,
};

// ── Open Graph & Assets ──────────────────────────────────────────
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_ALT = `${PERSON_NAME} (${ALTERNATE_NAME}) — Website, App & B2B SaaS Developer in Kanpur, India`;

// ── Default Meta (Home) ───────────────────────────────────────────
export const DEFAULT_TITLE = `${PERSON_NAME} | Software, Website & SaaS Developer Kanpur`;
export const DEFAULT_DESCRIPTION =
  'Kavya Agrawal (Kavy Agrawal) — website, mobile app & B2B SaaS developer in Kanpur building fast React, Next.js, Flutter & AI software.';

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
