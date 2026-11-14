/**
 * ─────────────────────────────────────────────────────────────────
 *  SEO CONFIG  —  src/seo.config.js
 *  Single source of truth for all SEO / GEO / Schema values.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Site Identity ─────────────────────────────────────────────────
export const SITE_URL = 'https://kavyagrawal.dev';
export const SITE_NAME = 'Kavya Agrawal Portfolio & SaaS Architecture';
export const PERSON_NAME = 'Kavya Agrawal';
export const ALTERNATE_NAME = 'Kavy Agrawal';
export const JOB_TITLE = 'Principal Full-Stack Software Engineer & B2B SaaS Architect';

// ── Author Profiles (used in JSON-LD sameAs) ─────────────────────
export const SOCIAL_PROFILES = {
  github:    'https://github.com/kavy4rss',
  linkedin:  'https://www.linkedin.com/in/kavy-agrawal-471739367/',
  twitter:   'https://x.com/kavyagrawal',
  instagram: 'https://www.instagram.com/theycallmeaskavya',
};

// ── Contact & Location ───────────────────────────────────────────
export const EMAIL = 'kavyagrawalrss@gmail.com';
export const PHONE = '+91-9000000000';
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
export const OG_IMAGE_ALT = `${PERSON_NAME} — ${JOB_TITLE} based in Kanpur, India`;

// ── Default Meta ──────────────────────────────────────────────────
export const DEFAULT_TITLE = `${PERSON_NAME} | Principal Full Stack & B2B SaaS Architect India`;
export const DEFAULT_DESCRIPTION =
  'Kavya Agrawal is a principal full-stack developer and B2B SaaS architect based in Kanpur, Uttar Pradesh, India. ' +
  'He builds production-grade React/Next.js web applications, Flutter mobile apps, and distributed SaaS systems ' +
  'with Node.js, Python, PostgreSQL, and custom payment gateway integrations.';

// ── Staging URL ───────────────────────────────────────────────────
export const NETLIFY_URL = 'https://kavyagrawal.netlify.app';

// ── knowsAbout (Person & Organization JSON-LD) ───────────────────
export const KNOWS_ABOUT = [
  'React 18',
  'Next.js 14 App Router',
  'TypeScript',
  'Node.js',
  'Python',
  'FastAPI',
  'Flutter & Dart',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Qdrant Vector Database',
  'Firebase & Supabase',
  'B2B SaaS Architecture',
  'Multi-Tenant Database Design',
  'Payment Gateway Integration (Stripe, Razorpay, PayU)',
  'Chrome Extension Manifest V3',
  'Generative AI Engineering (Gemini API, Gemini Nano, OpenAI)',
  'Generative Engine Optimization (GEO)',
  'REST & GraphQL API Architecture',
  'Tailwind CSS & Framer Motion',
  'Three.js & WebGL',
  'Docker & Cloud Infrastructure (AWS, Netlify, Vercel)',
];
