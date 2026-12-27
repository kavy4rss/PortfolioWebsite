export const KANPUR_LOCALITIES = [
  'Swaroop Nagar',
  'Kakadeo',
  'Kalyanpur',
  'Azad Nagar',
  'Civil Lines',
  'Govind Nagar',
  'Kidwai Nagar',
  'Panki Industrial Area',
  'Jajmau',
  'Mall Road',
  'Shastri Nagar',
];

export type ProjectTypeId = 'landing' | 'business' | 'growth' | 'ecommerce' | 'webapp';

export interface PricingTier {
  name: string;
  price: string;
  timeline: string;
  idealFor: string;
  features: string[];
  featured: boolean;
}

export interface EstimatorProjectType {
  id: ProjectTypeId;
  label: string;
  basePrice: number;
  includedPages: number;
  timeline: string;
  monthlyMaintenance: number;
}

export interface EstimatorAddon {
  id: string;
  label: string;
  price: number;
  includedIn?: ProjectTypeId[];
}

export const EXTRA_PAGE_PRICE = 1500;
export const RUSH_FEE_RATE = 0.2;
export const DOMAIN_HOSTING_RANGE = '₹3,000 – ₹8,000 / year';

export const KANPUR_PRICING_TIERS: PricingTier[] = [
  {
    name: 'Starter Presence',
    price: '₹8,000 – ₹15,000',
    timeline: '3–7 days',
    idealFor: 'Landing pages, local shops, individual professionals',
    features: [
      '1–3 responsive pages, mobile-first layout',
      'WhatsApp & call buttons with contact form',
      'Basic on-page meta tags',
      'SSL setup on edge hosting',
    ],
    featured: false,
  },
  {
    name: 'Business Growth',
    price: '₹22,000 – ₹35,000',
    timeline: '10–15 days',
    idealFor: 'Clinics, CAs, schools, coaching institutes, service businesses',
    features: [
      '5–10 pages with custom modern UI',
      'Local SEO + JSON-LD schema (LocalBusiness / FAQPage)',
      'Google Search Console & sitemap setup',
      'Speed optimization & lead capture form',
    ],
    featured: true,
  },
  {
    name: 'E-Commerce & Stores',
    price: '₹45,000 – ₹85,000',
    timeline: '3–5 weeks',
    idealFor: 'Leather, footwear & textile brands, D2C retail, local stores',
    features: [
      'Up to 15 pages/templates with product catalog & cart',
      'Razorpay / UPI checkout & order notifications',
      'Basic admin dashboard for orders & stock',
      'GST-ready invoice flow',
    ],
    featured: false,
  },
];

export const KANPUR_CUSTOM_CALLOUT = {
  name: 'Custom Web App / SaaS',
  price: '₹75,000+',
  priceNote: 'scoped quote',
  timeline: '4–8+ weeks',
  idealFor: 'Startups, B2B portals, school & coaching management apps',
  features: [
    'Auth / logins & role-based dashboards',
    'Custom database schema & API integrations',
    'Booking, admission & portal workflows',
  ],
};

export const PROJECT_TYPES: EstimatorProjectType[] = [
  {
    id: 'landing',
    label: 'Landing Page (1 Page)',
    basePrice: 8000,
    includedPages: 1,
    timeline: '3–5 days',
    monthlyMaintenance: 1000,
  },
  {
    id: 'business',
    label: 'Business Website (5 Pages)',
    basePrice: 15000,
    includedPages: 5,
    timeline: '7–10 days',
    monthlyMaintenance: 1500,
  },
  {
    id: 'growth',
    label: 'Growth / Company Site (10 Pages)',
    basePrice: 24000,
    includedPages: 10,
    timeline: '12–18 days',
    monthlyMaintenance: 1500,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Store (15 Pages)',
    basePrice: 45000,
    includedPages: 15,
    timeline: '3–5 weeks',
    monthlyMaintenance: 3000,
  },
  {
    id: 'webapp',
    label: 'Custom Web App / Portal',
    basePrice: 75000,
    includedPages: 10,
    timeline: '4–8 weeks',
    monthlyMaintenance: 3000,
  },
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  { id: 'local_seo', label: 'Local SEO + Schema + Google Business Setup', price: 5000 },
  {
    id: 'payments',
    label: 'Razorpay / UPI Payment Gateway',
    price: 6000,
    includedIn: ['ecommerce'],
  },
  { id: 'cms', label: 'Admin Panel / CMS (Edit Text, Prices & Photos)', price: 8000 },
  { id: 'booking', label: 'Booking / Admission / Quote Form Flow', price: 7000 },
  { id: 'auth', label: 'User Login / Client or Student Portal', price: 12000 },
  { id: 'copywriting', label: 'Copywriting & Stock Image Sourcing', price: 4000 },
  { id: 'bilingual', label: 'Bilingual Setup (Hindi + English)', price: 6000 },
];

export const MAINTENANCE_PLANS = [
  { label: 'Landing Page', price: '₹1,000 / month' },
  { label: 'Business / Growth Site', price: '₹1,500 / month' },
  { label: 'E-Commerce / Custom Web App', price: '₹3,000 / month' },
];

export const PRICING_TRANSPARENCY = {
  domainHosting: DOMAIN_HOSTING_RANGE,
  domainHostingNote:
    'Registered directly in your name — zero lock-in; you keep 100% ownership of domain, cloud accounts, and source code.',
  maintenanceNote:
    'Includes uptime monitoring, SSL & security checks, backups, and minor text/image updates.',
  revisions: 'Includes 2 structured revision rounds (extra scope billed transparently).',
  milestones: '50% advance to start, 50% on live staging approval before final launch.',
};

export function formatINR(value: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(value)}`;
}

export interface EstimateBreakdown {
  pkg: EstimatorProjectType;
  extraPages: number;
  extraPagesCost: number;
  activeAddons: EstimatorAddon[];
  addonsCost: number;
  subtotal: number;
  rushFee: number;
  baseTotal: number;
  estimateLow: number;
  estimateHigh: number;
}

export function calculateEstimate(
  projectTypeId: ProjectTypeId,
  pages: number,
  selectedAddonIds: string[],
  rush: boolean
): EstimateBreakdown {
  const pkg = PROJECT_TYPES.find((t) => t.id === projectTypeId) || PROJECT_TYPES[1];
  const extraPages = Math.max(0, pages - pkg.includedPages);
  const extraPagesCost = extraPages * EXTRA_PAGE_PRICE;

  const activeAddons = ESTIMATOR_ADDONS.filter(
    (addon) =>
      selectedAddonIds.includes(addon.id) &&
      !(addon.includedIn && addon.includedIn.includes(pkg.id))
  );
  const addonsCost = activeAddons.reduce((sum, addon) => sum + addon.price, 0);

  const subtotal = pkg.basePrice + extraPagesCost + addonsCost;
  const rushFee = rush ? Math.round((subtotal * RUSH_FEE_RATE) / 500) * 500 : 0;
  const baseTotal = subtotal + rushFee;
  const estimateLow = Math.round((baseTotal * 0.9) / 500) * 500;
  const estimateHigh = Math.round((baseTotal * 1.12) / 500) * 500;

  return {
    pkg,
    extraPages,
    extraPagesCost,
    activeAddons,
    addonsCost,
    subtotal,
    rushFee,
    baseTotal,
    estimateLow,
    estimateHigh,
  };
}

export const KANPUR_FAQS = [
  {
    question: 'How much does a website cost in Kanpur?',
    answer:
      'Starter Presence (1–3 pages) costs ₹8,000–₹15,000. Business Growth (5–10 pages with Local SEO and JSON-LD schema) costs ₹22,000–₹35,000. E-Commerce & Stores (up to 15 pages/templates with Razorpay/UPI checkout) cost ₹45,000–₹85,000. Custom Web Apps and SaaS portals start at ₹75,000+ based on scope.',
  },
  {
    question: 'Are domain, hosting, and maintenance included in the one-time price?',
    answer:
      'No—recurring costs are kept strictly separate so there is zero lock-in. Domain & hosting typically run ₹3,000–₹8,000/year paid directly to your own accounts. Optional monthly maintenance (uptime monitoring, SSL/security checks, backups, and minor updates) is ₹1,000/month for landing pages, ₹1,500/month for business/growth sites, and ₹3,000/month for e-commerce or web apps.',
  },
  {
    question: 'How long does it take to launch a business website?',
    answer:
      'Starter Presence sites launch in 3–7 days, Business Growth sites in 10–15 days, E-Commerce stores in 3–5 weeks, and custom web apps in 4–8+ weeks. Fast-Track priority delivery is available at +20% on the project subtotal.',
  },
  {
    question: 'Do you offer in-person meetings in Kanpur or WhatsApp consultation?',
    answer:
      'Yes. I am based in Kalyanpur, Kanpur (208026) and available for both in-person consultations across Kanpur (Swaroop Nagar, Kakadeo, Azad Nagar, Civil Lines, Govind Nagar, and nearby areas) as well as quick WhatsApp or phone discussions.',
  },
  {
    question: 'How do payment milestones and revisions work?',
    answer:
      'Every project uses simple, low-risk milestones: 50% advance to start and 50% on live staging approval before final launch. Each build includes 2 structured revision rounds, and any additional scope beyond the agreed brief is quoted transparently upfront.',
  },
  {
    question: 'Is Local SEO included in the website build?',
    answer:
      'Starter Presence includes clean basic meta tags. Business Growth includes full on-page Local SEO, LocalBusiness/FAQPage JSON-LD schema, XML sitemap, and Google Search Console setup. Dedicated multi-area pages and Google Business Profile setup can also be added via the estimator.',
  },
];
