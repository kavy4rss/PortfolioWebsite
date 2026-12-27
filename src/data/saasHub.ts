// Single source of truth for /saas-software-kanpur, SaasCostEstimator, SaaS/ERP service pages,
// buyer guide pricing references, prerendered HTML, and FAQPage JSON-LD.

export const KANPUR_INDUSTRIAL_ZONES = [
  'Panki Industrial Area Sites 1–5',
  'Jajmau Leather Cluster',
  'Dada Nagar Industrial Estate',
  'Fazalganj Industrial Area',
  'Rania Industrial Corridor',
  'Kalyanpur',
  'Azad Nagar',
  'Kakadeo',
  'Swaroop Nagar',
  'Civil Lines',
  'Govind Nagar',
  'Kidwai Nagar',
  'Shastri Nagar',
];

export const UP_SOFTWARE_CITIES = [
  'Kanpur',
  'Lucknow',
  'Noida',
  'Greater Noida',
  'Ghaziabad',
  'Agra',
  'Prayagraj',
  'Varanasi',
  'Meerut',
  'Jhansi',
  'Gorakhpur',
  'Unnao',
];

export type SoftwareTypeId = 'internal' | 'erp_module' | 'b2b_saas' | 'enterprise';
export type TeamScaleId = 'single' | 'multi' | 'tenant';

export interface SaasPricingTier {
  name: string;
  price: string;
  timeline: string;
  idealFor: string;
  features: string[];
  featured: boolean;
}

export interface SoftwareEstimatorType {
  id: SoftwareTypeId;
  label: string;
  basePrice: number;
  timeline: string;
  monthlyAMC: number;
}

export interface TeamScaleOption {
  id: TeamScaleId;
  label: string;
  multiplier: number;
  note: string;
}

export interface SaasAddonOption {
  id: string;
  label: string;
  price: number;
  includedIn?: SoftwareTypeId[];
}

export const SAAS_RUSH_RATE = 0.2;

export const SAAS_PRICING_TIERS: SaasPricingTier[] = [
  {
    name: 'Internal Tool / Automation MVP',
    price: '₹45,000 – ₹90,000',
    timeline: '3–5 weeks',
    idealFor: 'Small offices, traders, clinics replacing Excel/WhatsApp tracking',
    features: [
      'Single-role internal web tool with database + auth',
      'CRUD dashboards & CSV/Excel import-export',
      'Automated WhatsApp / email alerts',
      '100% source code ownership',
    ],
    featured: false,
  },
  {
    name: 'Custom Business Software / ERP Module',
    price: '₹1,00,000 – ₹2,20,000',
    timeline: '6–10 weeks',
    idealFor: 'Panki/Jajmau/Dada Nagar manufacturers, distributors, schools, institutes',
    features: [
      'Multi-role access (RBAC) with audit logs',
      'Inventory, billing, CRM or HRM workflows',
      'GST-ready invoice / PDF generation & REST APIs',
      'Cloud deployment + automated backups',
    ],
    featured: true,
  },
  {
    name: 'B2B SaaS MVP (Multi-Tenant)',
    price: '₹1,80,000 – ₹3,80,000',
    timeline: '8–14 weeks',
    idealFor: 'Early-stage SaaS founders across Kanpur, Lucknow, Noida & UP',
    features: [
      'Multi-tenant PostgreSQL schema (tenant isolation / RLS)',
      'Razorpay / Stripe recurring subscriptions & team seats',
      'Customer onboarding flow & admin console',
      'Usage analytics & full GitHub IP ownership',
    ],
    featured: false,
  },
];

export const SAAS_CUSTOM_CALLOUT = {
  name: 'Enterprise ERP / Full SaaS v1',
  price: '₹4,00,000+',
  priceNote: 'scoped quote',
  timeline: '14–24+ weeks',
  idealFor: 'Funded startups, statewide UP enterprises, industrial groups',
  features: [
    'Multi-plant / multi-branch systems & SSO',
    'Custom integrations (Tally / webhooks / barcode)',
    'High-availability scaling & DPDP Act 2023 readiness',
  ],
};

export const SOFTWARE_TYPES: SoftwareEstimatorType[] = [
  {
    id: 'internal',
    label: 'Internal Tool / Automation MVP',
    basePrice: 45000,
    timeline: '3–5 weeks',
    monthlyAMC: 3500,
  },
  {
    id: 'erp_module',
    label: 'Custom Business Software / ERP Module',
    basePrice: 100000,
    timeline: '6–10 weeks',
    monthlyAMC: 6500,
  },
  {
    id: 'b2b_saas',
    label: 'B2B SaaS MVP (Multi-Tenant)',
    basePrice: 180000,
    timeline: '8–14 weeks',
    monthlyAMC: 10000,
  },
  {
    id: 'enterprise',
    label: 'Enterprise ERP / Multi-Branch Platform',
    basePrice: 400000,
    timeline: '14–24+ weeks',
    monthlyAMC: 18000,
  },
];

export const SAAS_TEAM_SCALES: TeamScaleOption[] = [
  {
    id: 'single',
    label: 'Single Branch / Small Team (up to 15 users)',
    multiplier: 1.0,
    note: '1.0x base · Ideal for one office or facility',
  },
  {
    id: 'multi',
    label: 'Multi-Branch / Growth Team (15–100 users)',
    multiplier: 1.2,
    note: '1.2x base · Branch views & role permissions',
  },
  {
    id: 'tenant',
    label: 'Multi-Tenant SaaS (Unlimited Orgs)',
    multiplier: 1.35,
    note: '1.35x base · Org-level data isolation',
  },
];

export const SAAS_ADDONS: SaasAddonOption[] = [
  {
    id: 'billing_gst',
    label: 'Subscription Billing (Razorpay/Stripe) or GST Invoicing',
    price: 20000,
    includedIn: ['b2b_saas'],
  },
  {
    id: 'rbac_audit',
    label: 'Advanced RBAC + Audit Logs & Approval Flows',
    price: 18000,
    includedIn: ['erp_module', 'enterprise'],
  },
  { id: 'tally_migration', label: 'Excel / Legacy Data Migration & Sync Export', price: 15000 },
  {
    id: 'ai_automation',
    label: 'AI Workflow / Document Parsing / Chatbot Integration',
    price: 28000,
  },
  {
    id: 'api_webhooks',
    label: 'Third-Party API, WhatsApp Business & Webhook Integrations',
    price: 16000,
  },
  {
    id: 'analytics_bi',
    label: 'Executive Analytics & Exportable PDF/Excel Reports',
    price: 18000,
  },
  {
    id: 'dpdp_security',
    label: 'Security Hardening & DPDP Act 2023 Readiness Checklist',
    price: 14000,
  },
  { id: 'companion_app', label: 'Mobile PWA / Companion Admin View', price: 22000 },
];

export const SAAS_RECURRING_COSTS = [
  {
    label: 'Cloud Hosting & Managed Database',
    cost: '₹1,500 – ₹15,000+ / month',
    note: 'Vercel, Railway, Render, Supabase, or AWS — billed directly in your name based on usage.',
  },
  {
    label: 'Domain, SSL & Transactional Email',
    cost: '₹3,000 – ₹10,000 / year',
    note: 'Registered directly in the client’s account with full DNS control.',
  },
  {
    label: 'AI / WhatsApp / SMS API Usage',
    cost: 'Pay-as-you-go',
    note: 'Direct provider billing only if AI parsing, WhatsApp Business, or SMS OTP is enabled.',
  },
  {
    label: 'Optional Maintenance / Retainer AMC',
    cost: '₹3,500 – ₹18,000 / month',
    note: 'Bug fixes, security patches, backups, uptime monitoring, and small feature tweaks.',
  },
];

export const SAAS_TERMS = {
  ownership: '100% private GitHub repo & IP ownership on final payment; zero per-user licensing fees.',
  revisions: 'Includes 2 structured revision rounds per milestone.',
  milestones: '40% advance / 30% core staging demo / 30% production handover.',
};

export function formatSaasINR(value: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(value)}`;
}

export interface SaasEstimateBreakdown {
  pkg: SoftwareEstimatorType;
  scale: TeamScaleOption;
  effectiveScaleMultiplier: number;
  isMultiTenantIncluded: boolean;
  scaledBase: number;
  activeAddons: SaasAddonOption[];
  addonsCost: number;
  subtotal: number;
  rushFee: number;
  total: number;
  low: number;
  high: number;
}

export function calculateSaasEstimate(
  softwareTypeId: SoftwareTypeId,
  scaleId: TeamScaleId,
  selectedAddonIds: string[],
  rush: boolean
): SaasEstimateBreakdown {
  const pkg = SOFTWARE_TYPES.find((t) => t.id === softwareTypeId) || SOFTWARE_TYPES[1];
  const scale = SAAS_TEAM_SCALES.find((s) => s.id === scaleId) || SAAS_TEAM_SCALES[0];

  const isMultiTenantIncluded = pkg.id === 'b2b_saas';
  const effectiveScaleMultiplier = isMultiTenantIncluded ? 1.0 : scale.multiplier;
  const scaledBase = Math.round((pkg.basePrice * effectiveScaleMultiplier) / 1000) * 1000;

  const activeAddons = SAAS_ADDONS.filter(
    (addon) =>
      selectedAddonIds.includes(addon.id) &&
      !(addon.includedIn && addon.includedIn.includes(pkg.id))
  );
  const addonsCost = activeAddons.reduce((sum, addon) => sum + addon.price, 0);

  const subtotal = scaledBase + addonsCost;
  const rushFee = rush ? Math.round((subtotal * SAAS_RUSH_RATE) / 1000) * 1000 : 0;
  const total = subtotal + rushFee;
  const low = Math.round((total * 0.9) / 1000) * 1000;
  const high = Math.round((total * 1.12) / 1000) * 1000;

  return {
    pkg,
    scale,
    effectiveScaleMultiplier,
    isMultiTenantIncluded,
    scaledBase,
    activeAddons,
    addonsCost,
    subtotal,
    rushFee,
    total,
    low,
    high,
  };
}

export const SAAS_COMPARISON_ROWS = [
  {
    factor: 'Typical Budget (MVP → SaaS)',
    freelance: '₹45,000 – ₹3,80,000 (milestone-based)',
    localShop: 'Low upfront quote, fragile desktop/PHP clones',
    ncrAgency: 'Often ₹8L – ₹25L+ with long retainers',
  },
  {
    factor: 'Source-Code & IP Ownership',
    freelance: '100% private GitHub repo owned by you',
    localShop: 'Often compiled or vendor-locked binaries',
    ncrAgency: 'Usually transferred only on large exit fees',
  },
  {
    factor: 'Per-User Licensing Fees',
    freelance: 'Zero — add 10 or 500 staff freely',
    localShop: 'Often charges yearly per-PC or per-seat keys',
    ncrAgency: 'High recurring maintenance contracts',
  },
  {
    factor: 'Direct Builder Communication',
    freelance: 'Direct with the architect writing the code',
    localShop: 'Limited post-delivery technical depth',
    ncrAgency: 'Filtered through sales & project managers',
  },
  {
    factor: 'Modern Security & Stack',
    freelance: 'React, TypeScript, Node/Python, PostgreSQL RLS',
    localShop: 'Outdated stacks with weak audit/backup hygiene',
    ncrAgency: 'Solid stacks, priced for enterprise budgets',
  },
];

export const SAAS_CATEGORIES = [
  {
    title: 'B2B SaaS Platforms',
    desc: 'Multi-tenant web apps with org-scoped PostgreSQL schemas, team invitations, Razorpay/Stripe subscriptions, and super-admin controls.',
  },
  {
    title: 'Custom ERPs & Inventory / Billing',
    desc: 'Batch tracking, purchase/sales orders, GST-ready invoicing, and factory workflows built for Panki, Jajmau, and Dada Nagar units.',
  },
  {
    title: 'CRMs & Lead Pipelines',
    desc: 'Kanban follow-ups, call/WhatsApp reminders, sales assignment rules, and exportable reports without monthly per-seat SaaS creep.',
  },
  {
    title: 'School, Coaching & Clinic Portals',
    desc: 'Admissions, fee registers, attendance logs, staff roles, and parent/patient dashboards tailored for local Kanpur operations.',
  },
  {
    title: 'AI Automation & Internal Dashboards',
    desc: 'Document parsing, semantic search, automated summaries, and operational dashboards wired safely to modern APIs.',
  },
  {
    title: 'Excel & Manual Process Replacements',
    desc: 'Turn fragile multi-sheet spreadsheets and scattered WhatsApp threads into one structured, backed-up web application.',
  },
];

export const SAAS_BUILD_PROCESS = [
  {
    step: '01',
    title: 'Architecture & Data Model',
    detail:
      'In-person workshop in Kanpur or remote call across UP to map roles, PostgreSQL tables, integrations, and milestone scope.',
  },
  {
    step: '02',
    title: 'Core Backend & UI Sprints',
    detail:
      'Build authenticated APIs, RBAC, core business workflows, and clean React/TypeScript interfaces onto live staging URLs.',
  },
  {
    step: '03',
    title: 'Staging QA & Data Migration',
    detail:
      'Import legacy Excel/CSV records, test role boundaries, invoices, and edge cases, and complete 2 structured revision rounds.',
  },
  {
    step: '04',
    title: 'Production Deploy & Handover',
    detail:
      'Deploy to client-owned cloud infrastructure with automated backups, private GitHub repo transfer, docs, and optional AMC.',
  },
];

export const SAAS_SECURITY_POINTS = [
  {
    title: 'PostgreSQL Row-Level Security (RLS)',
    desc: 'Tenant and branch isolation enforced directly at the database layer so organizations never see cross-account data.',
  },
  {
    title: 'Role-Based Access & Audit Logs',
    desc: 'Granular staff permissions (Admin, Manager, Operator, Viewer) with timestamped tracking of critical edits and approvals.',
  },
  {
    title: 'Encrypted Secrets & Automated Backups',
    desc: 'Environment-isolated credentials, HTTPS everywhere, parameterized queries, and scheduled database backups.',
  },
  {
    title: 'DPDP Act 2023 Readiness Considerations',
    desc: 'Consent capture, minimal data collection, export/deletion workflows, and clear retention policies built around Indian regulations.',
  },
];

export const SAAS_FAQS = [
  {
    question: 'How much does custom software or B2B SaaS development cost in Kanpur and UP?',
    answer:
      'An Internal Tool / Automation MVP costs ₹45,000–₹90,000. Custom Business Software / ERP Modules range from ₹1,00,000 to ₹2,20,000. Multi-tenant B2B SaaS MVPs cost ₹1,80,000–₹3,80,000, and Enterprise multi-branch platforms start at ₹4,00,000+ (large NCR agencies typically quote ₹8L–₹25L+ for comparable scope).',
  },
  {
    question: 'Do I own 100% of the source code and intellectual property?',
    answer:
      'Yes. Upon final milestone payment, you receive full ownership of the private GitHub repository, database schema, deployment accounts, and documentation—with zero vendor lock-in.',
  },
  {
    question: 'Are there any per-user or per-branch licensing fees?',
    answer:
      'No. Unlike off-the-shelf CRMs or ERPs that charge per seat every month, custom software belongs to you. You can add 15, 50, or 500 staff accounts and only pay your direct cloud hosting usage.',
  },
  {
    question: 'How long does it take to build custom software or a SaaS MVP?',
    answer:
      'Internal automation tools typically ship in 3–5 weeks. Custom ERP/CRM modules take 6–10 weeks, multi-tenant B2B SaaS MVPs take 8–14 weeks, and multi-branch enterprise systems take 14–24+ weeks. Priority Fast-Track scheduling is available at +20%.',
  },
  {
    question: 'What are the ongoing cloud hosting and database costs?',
    answer:
      'Hosting and managed databases (such as Vercel, Railway, Render, Supabase, or AWS) are billed directly in your name and typically run ₹1,500–₹15,000+/month depending on traffic and storage. Optional maintenance/AMC plans range from ₹3,500 to ₹18,000/month.',
  },
  {
    question: 'Can you migrate our existing Excel spreadsheets or legacy records?',
    answer:
      'Yes. Structured Excel/CSV cleanup, import scripts, and sync export templates are available as an add-on (+₹15,000) so your team moves off spreadsheets without losing historical data.',
  },
  {
    question: 'How do you handle security and India’s DPDP Act 2023 compliance?',
    answer:
      'Builds use strict input validation, encrypted secrets, role-based access control, PostgreSQL Row-Level Security (RLS) for multi-tenant isolation, and automated backups. A dedicated Security Hardening & DPDP Act 2023 readiness checklist (consent flows, minimal collection, export/delete handling) can also be added (+₹14,000).',
  },
];
