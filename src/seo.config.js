/**
 * ─────────────────────────────────────────────────────────────────
 *  SEO CONFIG  —  src/seo.config.js
 *  Single source of truth for all SEO / GEO / Schema values.
 * ─────────────────────────────────────────────────────────────────
 */

import { portfolio } from './data/portfolio';

const { profile } = portfolio;

// ── Site Identity ─────────────────────────────────────────────────
export const SITE_URL = profile.portfolioUrl;
export const SITE_NAME = profile.siteName;
export const PERSON_NAME = profile.name;
export const ALTERNATE_NAME = profile.alternateName;
export const BUSINESS_NAME = profile.businessName;
export const JOB_TITLE = profile.jobTitle;

// ── Author Profiles (used in JSON-LD sameAs) ─────────────────────
export const SOCIAL_PROFILES = {
  github:    profile.links.github,
  linkedin:  profile.links.linkedin,
  twitter:   profile.links.twitter,
  instagram: profile.links.instagram,
};

// ── Contact & Location (NAP) ──────────────────────────────────────
export const EMAIL = profile.email;
export const PHONE = profile.phoneSchema;
export const PHONE_DISPLAY = profile.phone;
export const PHONE_HREF = profile.phoneHref;
export const LOCATION = {
  street:  profile.locality || 'Kalyanpur',
  city:    profile.city,
  region:  profile.region,
  postalCode: profile.postalCode,
  country: profile.country,
  latitude: profile.latitude,
  longitude: profile.longitude,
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
  'ecommerce-website-kanpur': {
    url: `${SITE_URL}/og/service-website-kanpur.jpg`,
    alt: 'E-Commerce Website Development in Kanpur by Kavya Agrawal',
  },
  'android-ios-app-kanpur': {
    url: `${SITE_URL}/og/service-app-kanpur.jpg`,
    alt: 'Android & iOS App Development in Kanpur by Kavya Agrawal',
  },
  'app-developer-uttar-pradesh': {
    url: `${SITE_URL}/og/service-app-kanpur.jpg`,
    alt: 'Mobile App Developer in Uttar Pradesh — Kavya Agrawal',
  },
  'school-coaching-app-kanpur': {
    url: `${SITE_URL}/og/service-app-kanpur.jpg`,
    alt: 'School & Coaching Institute App Development in Kanpur by Kavya Agrawal',
  },
  'custom-software-kanpur': {
    url: `${SITE_URL}/og/service-saas.jpg`,
    alt: 'Custom Business Software Development in Kanpur by Kavya Agrawal',
  },
  'b2b-saas-development-uttar-pradesh': {
    url: `${SITE_URL}/og/service-saas.jpg`,
    alt: 'B2B SaaS Development in Uttar Pradesh — Kavya Agrawal',
  },
  'crm-erp-development-kanpur': {
    url: `${SITE_URL}/og/service-saas.jpg`,
    alt: 'CRM & ERP Software Development in Kanpur by Kavya Agrawal',
  },
  'graphic-designer-kanpur': {
    url: `${SITE_URL}/og/service-design-kanpur.jpg`,
    alt: 'AI Graphic Designer & Visual Branding in Kanpur & UP — Kavya Agrawal',
  },
  blog: {
    url: `${SITE_URL}/og/blog.jpg`,
    alt: 'Web, App, SaaS & SEO Interactive Guides for Kanpur & UP — Kavya Agrawal',
  },
  aarogyacare: {
    url: `${SITE_URL}/og/project-aarogyacare.jpg`,
    alt: 'AarogyaCare Clinic & Diagnostics Healthcare SaaS Demo by Kavya Agrawal',
  },
  'aurelia-academy': {
    url: `${SITE_URL}/og/project-aurelia-academy.jpg`,
    alt: 'Aurelia Modern Academy (Scholaris OS) Education Website Showcase Demo by Kavya Agrawal',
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
export const PRIMARY_URL = SITE_URL;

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
