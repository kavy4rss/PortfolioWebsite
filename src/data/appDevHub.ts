// Single source of truth for /app-developer-kanpur, AppCostEstimator, app service pages,
// blog pricing references, prerendered HTML, and FAQPage JSON-LD.

export const UP_SERVICE_AREAS = [
  'Kanpur',
  'Lucknow',
  'Unnao',
  'Prayagraj',
  'Varanasi',
  'Agra',
  'Noida',
  'Ghaziabad',
  'Jhansi',
  'Gorakhpur',
  'Meerut',
];

export const APP_KANPUR_LOCALITIES = [
  'Kalyanpur',
  'Azad Nagar',
  'Kakadeo',
  'Swaroop Nagar',
  'Civil Lines',
  'Govind Nagar',
  'Kidwai Nagar',
  'Panki Industrial Area',
  'Jajmau',
  'Mall Road',
  'Shastri Nagar',
];

export type AppTypeId = 'mvp' | 'business' | 'ecommerce' | 'ondemand';
export type AppPlatformId = 'android' | 'both';

export interface AppPricingTier {
  name: string;
  price: string;
  timeline: string;
  idealFor: string;
  features: string[];
  featured: boolean;
}

export interface AppEstimatorType {
  id: AppTypeId;
  label: string;
  basePrice: number;
  timeline: string;
  monthlyAMC: number;
}

export interface AppPlatformOption {
  id: AppPlatformId;
  label: string;
  multiplier: number;
  note: string;
}

export interface AppAddonOption {
  id: string;
  label: string;
  price: number;
  includedIn?: AppTypeId[];
}

export const APP_RUSH_RATE = 0.2;

export const APP_PRICING_TIERS: AppPricingTier[] = [
  {
    name: 'MVP / Utility App',
    price: '₹35,000 – ₹65,000',
    timeline: '3–5 weeks',
    idealFor: 'Local business utilities, event/catalog apps, idea validation MVPs',
    features: [
      'Single platform (Android or cross-platform starter)',
      '5–8 core screens with clean mobile UI',
      'Firebase / Supabase auth & basic push alerts',
      'Clean APK build + Play Store submission guide',
    ],
    featured: false,
  },
  {
    name: 'Business Growth App',
    price: '₹75,000 – ₹1,45,000',
    timeline: '6–10 weeks',
    idealFor: 'Clinics, coaching institutes, schools, delivery/booking brands, retail',
    features: [
      'Android + iOS (React Native / Expo), 10–18 screens',
      'OTP / email login, REST API & cloud database',
      'Razorpay / UPI checkout & basic admin web panel',
      'Play Store & App Store release support',
    ],
    featured: true,
  },
  {
    name: 'E-Commerce & On-Demand App',
    price: '₹1,50,000 – ₹2,80,000',
    timeline: '10–14 weeks',
    idealFor: 'D2C brands, multi-store retail, packers & movers, food/service ordering',
    features: [
      'Customer app + Web Admin Dashboard',
      'Product catalog, cart, live status updates & coupons',
      'Push notifications & GST-ready invoice flow',
      'Order tracking & business analytics views',
    ],
    featured: false,
  },
];

export const APP_CUSTOM_CALLOUT = {
  name: 'Custom Marketplace / SaaS App',
  price: '₹3,00,000+',
  priceNote: 'scoped quote',
  timeline: '14–20+ weeks',
  idealFor: 'Funded startups, statewide UP platforms, enterprise workflows',
  features: [
    'Multi-role apps (customer + partner/driver + admin)',
    'Live GPS tracking, in-app chat & offline sync',
    'Custom backend scaling & cloud infrastructure',
  ],
};

export const APP_TYPES: AppEstimatorType[] = [
  {
    id: 'mvp',
    label: 'MVP / Starter App (5–8 screens)',
    basePrice: 35000,
    timeline: '3–5 weeks',
    monthlyAMC: 3000,
  },
  {
    id: 'business',
    label: 'Business App (10–18 screens)',
    basePrice: 75000,
    timeline: '6–10 weeks',
    monthlyAMC: 5000,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce / Ordering App',
    basePrice: 150000,
    timeline: '10–14 weeks',
    monthlyAMC: 8000,
  },
  {
    id: 'ondemand',
    label: 'Marketplace / Multi-Role App',
    basePrice: 280000,
    timeline: '14–20 weeks',
    monthlyAMC: 12000,
  },
];

export const APP_PLATFORMS: AppPlatformOption[] = [
  {
    id: 'android',
    label: 'Android Only',
    multiplier: 1.0,
    note: '1.0x base · Google Play Store target',
  },
  {
    id: 'both',
    label: 'Android + iOS (React Native / Expo)',
    multiplier: 1.25,
    note: '1.25x base · Single shared codebase',
  },
];

export const APP_ADDONS: AppAddonOption[] = [
  { id: 'otp_auth', label: 'OTP / Google / Social Login', price: 10000 },
  {
    id: 'payments',
    label: 'Razorpay / UPI Payment Gateway',
    price: 12000,
    includedIn: ['ecommerce', 'ondemand'],
  },
  { id: 'admin_panel', label: 'Web Admin Dashboard (Manage Users/Orders)', price: 22000 },
  { id: 'push', label: 'Push Notifications (Firebase / Expo)', price: 8000 },
  { id: 'maps_gps', label: 'Google Maps / Live Location Tracking', price: 18000 },
  { id: 'chat', label: 'In-App Chat / Support Messaging', price: 18000 },
  { id: 'bilingual', label: 'Hindi + English Bilingual Support', price: 10000 },
  { id: 'store_publish', label: 'End-to-End Play Store & App Store Publishing', price: 10000 },
];

export const APP_RECURRING_COSTS = [
  {
    label: 'Google Play Developer Account',
    cost: '~₹2,100 ($25 one-time)',
    note: 'Client-owned account for full publishing control.',
  },
  {
    label: 'Apple Developer Program (if iOS)',
    cost: '~₹8,300/yr ($99/year)',
    note: 'Billed directly by Apple in your organization or personal name.',
  },
  {
    label: 'Backend Hosting / Database',
    cost: '₹0 – ₹8,000+/month',
    note: 'Firebase, Supabase, or cloud hosting billed usage-based in your name.',
  },
  {
    label: 'SMS / OTP Gateway (MSG91 etc.)',
    cost: '~₹0.15 – ₹0.50 per SMS',
    note: 'Direct usage-based charges only if phone OTP login is enabled.',
  },
  {
    label: 'Optional Maintenance / AMC',
    cost: '₹3,000 – ₹12,000/month',
    note: 'OS updates, Play/App Store policy compliance, bug fixes, and minor updates.',
  },
];

export const APP_TERMS = {
  revisions: 'Includes 2 structured revision rounds per milestone.',
  milestones: '40% advance / 30% beta build approval / 30% before store submission.',
  ownership: '100% ownership of source repository, cloud accounts, and store listings.',
};

export function formatAppINR(value: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(value)}`;
}

export interface AppEstimateBreakdown {
  pkg: AppEstimatorType;
  platform: AppPlatformOption;
  platformBase: number;
  activeAddons: AppAddonOption[];
  addonsCost: number;
  subtotal: number;
  rushFee: number;
  total: number;
  low: number;
  high: number;
}

export function calculateAppEstimate(
  appTypeId: AppTypeId,
  platformId: AppPlatformId,
  selectedAddonIds: string[],
  rush: boolean
): AppEstimateBreakdown {
  const pkg = APP_TYPES.find((t) => t.id === appTypeId) || APP_TYPES[1];
  const platform = APP_PLATFORMS.find((p) => p.id === platformId) || APP_PLATFORMS[1];

  const platformBase = Math.round((pkg.basePrice * platform.multiplier) / 1000) * 1000;
  const activeAddons = APP_ADDONS.filter(
    (addon) =>
      selectedAddonIds.includes(addon.id) &&
      !(addon.includedIn && addon.includedIn.includes(pkg.id))
  );
  const addonsCost = activeAddons.reduce((sum, addon) => sum + addon.price, 0);

  const subtotal = platformBase + addonsCost;
  const rushFee = rush ? Math.round((subtotal * APP_RUSH_RATE) / 1000) * 1000 : 0;
  const total = subtotal + rushFee;
  const low = Math.round((total * 0.9) / 1000) * 1000;
  const high = Math.round((total * 1.12) / 1000) * 1000;

  return {
    pkg,
    platform,
    platformBase,
    activeAddons,
    addonsCost,
    subtotal,
    rushFee,
    total,
    low,
    high,
  };
}

export const APP_COMPARISON_ROWS = [
  {
    factor: 'Code Ownership & Stack',
    freelance: 'Modern React Native / Expo & Flutter, 100% client Git ownership',
    localShop: 'Reskinned templates or outdated codebases; limited flexibility',
    ncrAgency: 'Good engineering, but high overhead & long lock-in contracts',
  },
  {
    factor: 'Typical Budget (MVP → Growth)',
    freelance: '₹35,000 – ₹1,45,000 (transparent milestone quote)',
    localShop: 'Low upfront quote, frequent hidden charges for store/API fixes',
    ncrAgency: 'Often ₹3L – ₹10L+ with account-manager retainers',
  },
  {
    factor: 'Communication',
    freelance: 'Direct with the engineer writing your code (Kanpur & UP)',
    localShop: 'Limited post-launch technical support',
    ncrAgency: 'Filtered through sales/PM layers across sprints',
  },
  {
    factor: 'Play Store & App Store Control',
    freelance: 'Published under client-owned developer accounts',
    localShop: 'Often uploaded under developer’s own account (lock-in risk)',
    ncrAgency: 'Usually client-owned, billed as a separate phase',
  },
];

export const APP_CATEGORIES = [
  {
    title: 'Business & Service Apps',
    desc: 'Appointment booking, catalogs, loyalty flows, and direct WhatsApp/call handoffs for clinics, CAs, salons, and local service brands.',
  },
  {
    title: 'School & Kakadeo Coaching Apps',
    desc: 'Attendance updates, fee reminders, notices, study materials, and parent-student portals tailored for Kanpur institutions.',
  },
  {
    title: 'E-Commerce & Ordering Apps',
    desc: 'Mobile storefronts with cart, Razorpay/UPI checkout, order notifications, coupons, and GST-ready invoice flows.',
  },
  {
    title: 'Booking & Field-Staff Apps',
    desc: 'Task assignment, route check-ins, photo proof uploads, and real-time status tracking for delivery, logistics, and service teams.',
  },
  {
    title: 'SaaS Companion Mobile Apps',
    desc: 'Fast Android & iOS companion apps extending existing web SaaS dashboards with auth, alerts, and offline-friendly views.',
  },
];

export const APP_BUILD_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Wireframes',
    detail:
      'In-person meeting in Kanpur or remote call across UP to map user roles, core screens, payment flows, and milestone scope before code begins.',
  },
  {
    step: '02',
    title: 'Core App & Backend Build',
    detail:
      'Clean React Native / Expo (or Flutter) frontend paired with structured APIs, database schema, authentication, and admin dashboard controls.',
  },
  {
    step: '03',
    title: 'Real-Device QA & Beta Demo',
    detail:
      'Test APK / TestFlight builds tested directly on everyday Android and iOS phones so navigation, OTP flows, and payments work reliably.',
  },
  {
    step: '04',
    title: 'Store Launch & Post-Launch Support',
    detail:
      'Release submission under your own Google Play and Apple developer accounts, handover documentation, and optional monthly AMC coverage.',
  },
];

export const APP_FAQS = [
  {
    question: 'How much does mobile app development cost in Kanpur and Uttar Pradesh?',
    answer:
      'An MVP / Utility App (5–8 core screens) ranges from ₹35,000 to ₹65,000. A Business Growth App (Android + iOS with React Native/Expo, 10–18 screens, login, API, and basic admin panel) costs ₹75,000 to ₹1,45,000. E-Commerce & On-Demand Apps range from ₹1,50,000 to ₹2,80,000, while Custom Multi-Role Marketplace/SaaS Apps start at ₹3,00,000+ (agencies in NCR typically charge ₹3L–₹10L+ for comparable scope).',
  },
  {
    question: 'Should I build Android only first, or both Android and iOS?',
    answer:
      'For many local Kanpur businesses where most customers use Android, launching Android first keeps initial budget lean. When serving higher-value consumers, schools, startups, or statewide UP audiences, React Native / Expo delivers both Android and iOS from one shared codebase at roughly 1.25x base cost instead of paying for two separate native teams.',
  },
  {
    question: 'Who owns the Google Play Store and Apple App Store accounts?',
    answer:
      'You do—100%. Every app is published under your own Google Play Developer (~₹2,100 / $25 one-time) and Apple Developer Program (~₹8,300 / $99 per year) accounts, with full Git repository and cloud backend ownership.',
  },
  {
    question: 'How long does it take to build and launch a mobile app?',
    answer:
      'MVP utility apps typically take 3–5 weeks. Business Growth apps (Android + iOS) take 6–10 weeks, E-Commerce/Ordering apps take 10–14 weeks, and multi-role marketplaces take 14–20+ weeks. Fast-Track priority scheduling is available at +20% on the subtotal.',
  },
  {
    question: 'Are the backend API, database, and web admin panel included?',
    answer:
      'Business Growth and E-Commerce tiers include REST API/database setup and a basic admin panel. You can also toggle a full Web Admin Dashboard (+₹22,000), OTP login (+₹10,000), and push notifications (+₹8,000) directly inside the cost estimator.',
  },
  {
    question: 'What happens after launch—do you provide OS updates and maintenance?',
    answer:
      'Yes. Optional monthly maintenance/AMC plans range from ₹3,000 to ₹12,000/month depending on app complexity, covering Android/iOS OS updates, Google Play and App Store policy compliance, bug fixes, and minor text or feature updates.',
  },
  {
    question: 'Do you work with clients outside Kanpur across Uttar Pradesh?',
    answer:
      'Yes. I am based in Kalyanpur, Kanpur (208026) and meet local clients in person across Kanpur Nagar. For clients in Lucknow, Unnao, Prayagraj, Varanasi, Agra, Noida, Ghaziabad, Jhansi, Gorakhpur, and Meerut, projects run smoothly via WhatsApp, video sprint demos, and live test builds.',
  },
];
