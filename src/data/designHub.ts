// Single source of truth for /graphic-designer-kanpur, DesignCostEstimator,
// buyer guide pricing references, prerendered HTML, and FAQPage JSON-LD.

export const DESIGN_KANPUR_LOCALITIES = [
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
  'Bithoor Road',
];

export const UP_DESIGN_CITIES = [
  'Kanpur',
  'Lucknow',
  'Noida',
  'Ghaziabad',
  'Agra',
  'Prayagraj',
  'Varanasi',
  'Meerut',
  'Jhansi',
  'Gorakhpur',
  'Unnao',
];

export type DesignPackageId =
  | 'poster_card'
  | 'social_pack'
  | 'logo_brand'
  | 'ai_campaign'
  | 'brochure_catalog';

export interface DesignPricingTier {
  name: string;
  price: string;
  timeline: string;
  idealFor: string;
  features: string[];
  featured: boolean;
}

export interface DesignEstimatorPackage {
  id: DesignPackageId;
  label: string;
  basePrice: number;
  includedItems: number;
  itemUnit: string;
  timeline: string;
  monthlyOption: number;
}

export interface DesignAddonOption {
  id: string;
  label: string;
  price: number;
}

export const EXTRA_ITEM_PRICE = 500;
export const DESIGN_RUSH_RATE = 0.25;

export const DESIGN_PRICING_TIERS: DesignPricingTier[] = [
  {
    name: 'Quick Creative Pack',
    price: '₹1,500 – ₹4,500',
    timeline: '24–72 hrs',
    idealFor: 'Local shops, tour operators, clinics, events, social promotions',
    features: [
      'Single poster/flyer, visiting card (300 DPI print-ready), or festival banner',
      'OR starter pack of 3 social media creatives / AI product mockups',
      'High-resolution PNG/JPG/PDF exports',
      '2 structured revision rounds included',
    ],
    featured: false,
  },
  {
    name: 'Logo & Brand Identity Kit',
    price: '₹5,000 – ₹12,000',
    timeline: '5–8 days',
    idealFor: 'New businesses, startups, schools, retail stores, exporters',
    features: [
      '3 distinct logo concepts with refined primary & secondary marks',
      'Brand color palette & typography pairing',
      'Simple brand usage sheet',
      'Print + web vector & transparent PNG files',
    ],
    featured: true,
  },
  {
    name: 'AI Campaign & Launch Kit',
    price: '₹12,000 – ₹28,000',
    timeline: '7–14 days',
    idealFor: 'E-commerce brands, coaching institutes, leather/textile exporters, D2C launches',
    features: [
      'AI-assisted product & lifestyle visuals with custom layout polish',
      '10–15 multi-size ad/social creatives (Feed, Story, Reel cover)',
      'Brochure or mini catalog layout',
      'Editable source files included',
    ],
    featured: false,
  },
];

export const DESIGN_CUSTOM_CALLOUT = {
  name: 'Monthly Design Retainer',
  price: '₹5,000 – ₹15,000',
  priceNote: '/ month · cancel anytime',
  timeline: 'Ongoing',
  idealFor: 'Active Kanpur & UP brands posting consistently across Instagram, Facebook & print',
  features: [
    '8–20 social posts & posters per month',
    'Festival creatives & ad campaign variants',
    'Priority WhatsApp edits & quick turnarounds',
  ],
};

export const DESIGN_PACKAGES: DesignEstimatorPackage[] = [
  {
    id: 'poster_card',
    label: 'Posters / Visiting Card / Single Print Creative',
    basePrice: 1500,
    includedItems: 2,
    itemUnit: 'creative',
    timeline: '24–48 hrs',
    monthlyOption: 5000,
  },
  {
    id: 'social_pack',
    label: 'Social Media Pack (5 Posts / Reel Covers)',
    basePrice: 3500,
    includedItems: 5,
    itemUnit: 'post',
    timeline: '3–5 days',
    monthlyOption: 5000,
  },
  {
    id: 'logo_brand',
    label: 'Logo & Brand Identity Kit',
    basePrice: 6500,
    includedItems: 1,
    itemUnit: 'kit',
    timeline: '5–8 days',
    monthlyOption: 7500,
  },
  {
    id: 'ai_campaign',
    label: 'AI Product Visuals & Launch Campaign',
    basePrice: 14000,
    includedItems: 10,
    itemUnit: 'asset',
    timeline: '7–14 days',
    monthlyOption: 10000,
  },
  {
    id: 'brochure_catalog',
    label: 'Multi-Page Brochure / Menu / Export Catalog',
    basePrice: 8000,
    includedItems: 8,
    itemUnit: 'page',
    timeline: '5–10 days',
    monthlyOption: 7500,
  },
];

export const DESIGN_ADDONS: DesignAddonOption[] = [
  {
    id: 'ai_product_shoot',
    label: 'AI Product Staging & Photorealistic Backgrounds',
    price: 2500,
  },
  {
    id: 'bilingual',
    label: 'Bilingual Layout (Hindi + English)',
    price: 1500,
  },
  {
    id: 'print_cmyk',
    label: '300 DPI Print-Ready Setup & Printer Bleed Check',
    price: 1000,
  },
  {
    id: 'ad_resizes',
    label: 'Multi-Size Ad Resizes (Feed + Story + Banner)',
    price: 1500,
  },
  {
    id: 'carousel',
    label: 'Custom Educational / Promo Carousel (5–8 slides)',
    price: 2000,
  },
  {
    id: 'source_files',
    label: 'Editable Source Files (PSD / AI / Figma / Canva)',
    price: 1500,
  },
];

export const DESIGN_TERMS = [
  '2 structured revision rounds included on the chosen concept; extra rounds quoted transparently.',
  'Commercial usage rights & final exports transferred on full payment (PNG, JPG, PDF, and editable source files if selected).',
  'Physical printing cost is separate — you receive 300 DPI CMYK print-ready files (or I coordinate with your local Kanpur printer).',
  'Payment milestones: 50% advance to start / 50% before final unwatermarked export (or 100% upfront for single urgent creatives under ₹2,000).',
];

export const DESIGN_RECURRING_PLANS = [
  { label: 'Starter Social Retainer (8 creatives/mo)', price: '₹5,000 / month' },
  { label: 'Growth Brand Retainer (12–15 creatives/mo)', price: '₹10,000 / month' },
  { label: 'Full Campaign Retainer (20 creatives/mo)', price: '₹15,000 / month' },
];

export function formatDesignINR(value: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(value)}`;
}

export interface DesignEstimateBreakdown {
  pkg: DesignEstimatorPackage;
  extraItems: number;
  extraItemsCost: number;
  activeAddons: DesignAddonOption[];
  addonsCost: number;
  subtotal: number;
  rushFee: number;
  total: number;
  low: number;
  high: number;
}

export function calculateDesignEstimate(
  packageId: DesignPackageId,
  items: number,
  selectedAddonIds: string[],
  rush: boolean
): DesignEstimateBreakdown {
  const pkg = DESIGN_PACKAGES.find((p) => p.id === packageId) || DESIGN_PACKAGES[1];
  const extraItems = Math.max(0, items - pkg.includedItems);
  const extraItemsCost = extraItems * EXTRA_ITEM_PRICE;

  const activeAddons = DESIGN_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));
  const addonsCost = activeAddons.reduce((sum, addon) => sum + addon.price, 0);

  const subtotal = pkg.basePrice + extraItemsCost + addonsCost;
  const rushFee = rush ? Math.round((subtotal * DESIGN_RUSH_RATE) / 250) * 250 : 0;
  const total = subtotal + rushFee;
  const low = Math.round((total * 0.9) / 250) * 250;
  const high = Math.round((total * 1.12) / 250) * 250;

  return {
    pkg,
    extraItems,
    extraItemsCost,
    activeAddons,
    addonsCost,
    subtotal,
    rushFee,
    total,
    low,
    high,
  };
}

export const DESIGN_COMPARISON_ROWS = [
  {
    factor: 'Visual Quality & Originality',
    aiDesigner: 'Custom art direction + AI-accelerated concepts tailored to your brand',
    templateShop: 'Recycled stock templates used by dozens of local competitors',
    agency: 'High polish, often slower turnaround across approvals',
  },
  {
    factor: 'Typical Pricing',
    aiDesigner: '₹1,500 – ₹12,000 one-time · ₹5,000–₹15,000/mo retainers',
    templateShop: '₹300 – ₹800 flat files with zero brand consistency',
    agency: '₹25,000 – ₹45,000+ monthly retainers',
  },
  {
    factor: 'Turnaround Time',
    aiDesigner: '24–72 hrs for creatives · 5–8 days for brand kits',
    templateShop: 'Same-day edits, limited polish or print bleed errors',
    agency: '1–2+ weeks routed through account managers',
  },
  {
    factor: 'Print & Hindi/English Accuracy',
    aiDesigner: '300 DPI CMYK, proper bleed checks & clean Devanagari typography',
    templateShop: 'Low-res WhatsApp exports & broken Hindi fonts',
    agency: 'Good print output, extra charges for bilingual versions',
  },
];

export const DESIGN_CATEGORIES = [
  {
    title: 'AI Brand Visuals & Product Mockups',
    desc: 'Photorealistic product staging, studio lighting backgrounds, and lifestyle scenes for D2C, leather, textile, and food brands without expensive photo shoots.',
  },
  {
    title: 'Logo Design & Complete Brand Kits',
    desc: 'Distinct primary/secondary marks, curated color systems, typography pairings, and clean usage sheets ready for print, signage, and websites.',
  },
  {
    title: 'Festival, Promotional & Print Posters',
    desc: '300 DPI CMYK posters, visiting cards, flyers, hoardings, and standees with proper printer bleed checks for crisp local printing in Kanpur.',
  },
  {
    title: 'Social Media, Ads & YouTube Thumbnails',
    desc: 'Scroll-stopping Instagram posts, educational carousels, Reel covers, Meta/Google ad creatives, and high-clarity YouTube thumbnails.',
  },
  {
    title: 'Brochures, Menus & Export Catalogs',
    desc: 'Clean multi-page product catalogs, restaurant menus, coaching prospectuses, and trade-show decks built for readability on print and WhatsApp PDF.',
  },
  {
    title: 'Bilingual Hindi + English Commercial Designs',
    desc: 'Properly typeset Devanagari Hindi and English layouts—zero broken matras, balanced visual hierarchy, and clear local calls to action.',
  },
];

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Creative Brief & Style Direction',
    detail:
      'Quick WhatsApp brief or Kanpur call covering brand colors, target audience, dimensions (print or social), and exact copy.',
  },
  {
    step: '02',
    title: 'AI Concepts + Custom Layout',
    detail:
      'Generate tailored visual concepts with AI speed, then manually craft crisp typography, product placement, branding, and Hindi/English layout.',
  },
  {
    step: '03',
    title: 'Refinement & Print/Screen QA',
    detail:
      'Apply up to 2 structured revision rounds and verify legibility on mobile screens, color contrast, and 300 DPI CMYK bleed specs.',
  },
  {
    step: '04',
    title: 'Editable Source + Final Exports',
    detail:
      'Deliver unwatermarked PNG/JPG/PDF files (plus editable PSD/AI/Figma/Canva source files if added) with full commercial usage rights.',
  },
];

export const DESIGN_FAQS = [
  {
    question: 'How much does graphic design and AI design cost in Kanpur and UP?',
    answer:
      'Quick Creative Packs (single poster, visiting card, festival banner, or 3 social creatives) cost ₹1,500–₹4,500. Logo & Brand Identity Kits cost ₹5,000–₹12,000. AI Campaign & Launch Kits (10–15 multi-size creatives + AI visuals) cost ₹12,000–₹28,000, and optional Monthly Design Retainers run ₹5,000–₹15,000/month.',
  },
  {
    question: 'What makes AI graphic design different from cheap raw AI images?',
    answer:
      'Raw AI generators frequently produce garbled text, distorted hands, off-brand colors, and unusable print resolution. AI graphic design pairs AI-accelerated visual staging and concept generation with human art direction, clean brand typography, accurate Hindi/English copy, and proper screen/print finishing.',
  },
  {
    question: 'Do I get commercial usage rights and editable source files?',
    answer:
      'Yes. Full commercial usage rights and final high-resolution exports (PNG, JPG, PDF) transfer on full payment. Editable source files (PSD / AI / Figma / Canva) are included in the AI Campaign & Launch Kit or can be added to any package (+₹1,500).',
  },
  {
    question: 'Can you design posters, menus, and social posts in Hindi and English?',
    answer:
      'Yes. Bilingual Hindi + English commercial layouts (+₹1,500 add-on) are properly typeset with clean Devanagari fonts—no broken characters—so local Kanpur and UP customers read every offer clearly.',
  },
  {
    question: 'Are files ready for local Kanpur offset or digital printing?',
    answer:
      'Yes. Print creatives are prepared at 300 DPI CMYK with proper bleed and safe margins (+₹1,000 bleed check add-on where needed). Physical printing cost is separate, and you can hand the PDF directly to any printer in Kanpur.',
  },
  {
    question: 'How fast is the turnaround time?',
    answer:
      'Posters, visiting cards, and single creatives usually finish in 24–72 hours. Social media packs take 3–5 days, Logo & Brand Kits take 5–8 days, and full AI Launch Campaigns take 7–14 days. Express 24–48h priority delivery is available at +25%.',
  },
  {
    question: 'How do monthly design retainers work?',
    answer:
      'Monthly retainers (₹5,000–₹15,000/month) cover 8–20 social posts, posters, festival creatives, and ad variants each month with priority WhatsApp edits. Billing is month-to-month and you can pause or cancel anytime.',
  },
];
