import type { BlogPost } from '../blogTypes';

const DATE = '2026-12-28';
const OG = '/og/service-website-kanpur.jpg';

export const seoBlogPosts: BlogPost[] = [
  {
    slug: 'seo-vs-aeo-vs-geo-explained',
    title: 'SEO vs AEO vs GEO: Ranking in Google & AI Search',
    shortTitle: 'SEO vs AEO vs GEO 2026',
    metaTitle: 'SEO vs AEO vs GEO: Ranking in Google & AI Search',
    metaDescription:
      'Compare traditional SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) using our interactive switcher to win clicks & citations.',
    excerpt:
      'In 2026, buyers search on Google, ChatGPT, Perplexity, and Gemini together. Compare all three disciplines without buzzword fluff.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['seo vs aeo vs geo 2026', 'SEO', 'AEO', 'GEO'],
    directAnswer: {
      summary:
        'SEO earns clicks from ranked Google/Bing links via crawlability, intent-matched pages, and authority. AEO wins direct answers/featured snippets via concise Q&A and FAQ schema. GEO earns brand citations inside ChatGPT, Perplexity, Gemini, and AI Overviews via structured entities, `llms.txt`, and trustworthy first-party facts.',
      facts: [
        { label: 'SEO Goal', value: 'Blue-link clicks & Map Pack' },
        { label: 'AEO Goal', value: 'Direct answer / snippet' },
        { label: 'GEO Goal', value: 'AI Overview / LLM citation' },
        { label: 'Shared Base', value: 'Fast HTML + clear facts' },
      ],
    },
    widget: {
      type: 'comparison',
      title: 'Compare SEO vs AEO vs GEO',
      subtitle: 'Pick your target discovery channel to prioritize the highest-leverage work.',
      priorities: [
        {
          id: 'leads',
          label: 'Local Calls & Website Clicks',
          winnerId: 'seo',
          reason:
            'Traditional SEO + Google Business Profile still drive the highest immediate commercial lead volume for local services.',
        },
        {
          id: 'snippets',
          label: 'Voice & Quick Question Boxes',
          winnerId: 'aeo',
          reason:
            'Direct 40–60 word answers directly under H2 questions paired with visible `FAQPage` markup win quick-answer placements.',
        },
        {
          id: 'ai',
          label: 'ChatGPT / Perplexity Citations',
          winnerId: 'geo',
          reason:
            'AI engines cite sources with crisp facts, connected JSON-LD entity graphs, transparent pricing ranges, and clean `llms.txt` summaries.',
        },
      ],
      options: [
        {
          id: 'seo',
          label: 'SEO (Search)',
          tagline: 'Rankings & organic traffic',
          bestFor: 'Service hubs, local map pack, e-commerce',
          costRange: 'Core foundation',
          speed: '2 – 6 months compounding',
          pros: ['Direct high-intent clicks', 'Measurable in Search Console', 'Works across Google & Bing'],
          cons: ['Competitive head terms take backlinks', 'Needs steady local reviews'],
        },
        {
          id: 'aeo',
          label: 'AEO (Answers)',
          tagline: 'Snippets & People Also Ask',
          bestFor: 'Cost queries, checklists, how-tos',
          costRange: 'Low extra effort on SEO',
          speed: 'Weeks on clean long-tail',
          pros: ['Captures top-of-page visibility', 'Matches voice/mobile questions'],
          cons: ['Some queries resolve with zero clicks'],
        },
        {
          id: 'geo',
          label: 'GEO (AI Engines)',
          tagline: 'LLM grounding & brand citations',
          bestFor: 'SaaS, consultants, trusted local brands',
          costRange: 'Schema + llms.txt + proof',
          speed: 'Follows Bing/Google indexing',
          pros: ['Pre-qualified high-trust mentions', 'Rewards honest structured data'],
          cons: ['Harder to attribute exact clicks', 'Requires third-party mentions too'],
        },
      ],
    },
    sections: [
      {
        heading: 'You Do Not Need Three Separate Websites',
        paragraphs: [
          'Prerendered HTML, fast Core Web Vitals, clean internal linking, unique intent pages, and real verified claims lift SEO, AEO, and GEO simultaneously.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does adding llms.txt guarantee ChatGPT will cite my site?',
        answer:
          'No single file guarantees citations. `llms.txt` helps crawlers summarize your site cleanly, while Bing/Google indexing, clear direct-answer prose, and real off-site mentions drive actual citations.',
      },
      {
        question: 'Is SEO dead because of AI Overviews?',
        answer:
          'No—AI answers rely heavily on ranked, indexable web pages. High-intent commercial and local queries still send strong calls and inquiries to well-positioned websites.',
      },
    ],
    relatedSlugs: ['how-to-rank-in-google-ai-overviews', 'json-ld-schema-generator-templates'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Upgrade Your SEO + AEO + GEO',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'how-to-rank-in-google-ai-overviews',
    title: 'How to Get Cited in Google AI Overviews & ChatGPT',
    shortTitle: 'Rank in AI Overviews',
    metaTitle: 'How to Get Cited in Google AI Overviews & ChatGPT',
    metaDescription:
      'Score your website’s AI citability across raw HTML readability, direct-answer blocks, entity schema, Bing/Google indexing, and first-party facts.',
    excerpt:
      'AI search engines skip empty JavaScript shells and vague marketing fluff. Check how easily LLMs can extract and cite your key pages.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['how to rank in google ai overviews', 'GEO', 'ChatGPT Search', 'Perplexity'],
    directAnswer: {
      summary:
        'To earn citations in Google AI Overviews, ChatGPT Search, and Perplexity, serve full semantic HTML without requiring JS execution, open key pages with concise quotable answers, connect `Person` / `Organization` / `Service` JSON-LD entities, allow AI bots in `robots.txt`, publish honest first-party facts, and index on both Google and Bing.',
      facts: [
        { label: 'Crawler Access', value: 'OAI-SearchBot, PerplexityBot' },
        { label: 'HTML Requirement', value: 'Prerendered / SSR HTML' },
        { label: 'Best Block Format', value: 'TL;DR + <dl> + short lists' },
        { label: 'Index Both', value: 'Google + Bing Webmaster' },
      ],
    },
    widget: {
      type: 'scorecard',
      title: 'AI Overview & LLM Citability Scorecard',
      subtitle: 'Tick every signal already live on your key service pages.',
      criteria: [
        { id: 'ai1', label: 'Core pages deliver full text in raw HTML (not empty `<div id="root">`)', fixHint: 'Enable SSR or static build-time HTML prerendering on every route.', weight: 2 },
        { id: 'ai2', label: 'Each key page opens with a concise 2–3 sentence direct answer', fixHint: 'Add an "At a Glance" summary naming who, what, location, and typical range.' },
        { id: 'ai3', label: '`robots.txt` explicitly permits `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`', fixHint: 'Audit robots.txt so WAF/rules do not accidentally block search AI agents.' },
        { id: 'ai4', label: 'Connected JSON-LD graph links `Person`, `Organization`, `Service`, and `FAQPage`', fixHint: 'Use consistent `@id` URIs and ensure FAQ schema matches visible page text.' },
        { id: 'ai5', label: 'Site is verified and sitemap-submitted in both GSC & Bing Webmaster Tools', fixHint: 'Import your verified GSC property straight into Bing Webmaster Tools.' },
        { id: 'ai6', label: 'Real off-site entity consistency (GitHub, LinkedIn, GBP, client credits)', fixHint: 'Align brand name, city, phone, and URL identically across verified profiles.' },
      ],
      ctaLabel: 'Get an AI-Ready Website Setup',
      ctaHref: '/web-developer-kanpur',
    },
    sections: [
      {
        heading: 'Write Quotable, Fact-Dense Passages',
        paragraphs: [
          'Replace empty claims like "best world-class agency" with verifiable, structured passages—exact service areas, transparent INR ranges, delivery timelines, real tech stacks, and clearly labeled case studies.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Bing indexing matter for ChatGPT visibility?',
        answer:
          'OpenAI’s live search and Microsoft Copilot rely heavily on Bing-indexed pages alongside their own crawl signals, so skipping Bing Webmaster Tools leaves easy visibility on the table.',
      },
      {
        question: 'Should I put raw email addresses inside llms.txt?',
        answer:
          'No—keep raw emails out of plain-text discovery files to prevent scraper spam. Point to your contact form or phone/WhatsApp link instead.',
      },
    ],
    relatedSlugs: ['seo-vs-aeo-vs-geo-explained', 'json-ld-schema-generator-templates'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Build an AEO & GEO Ready Site',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'core-web-vitals-inp-lcp-cls-guide',
    title: 'Core Web Vitals Guide: Fix LCP, INP & CLS Fast',
    shortTitle: 'Core Web Vitals Fix Guide',
    metaTitle: 'Core Web Vitals Guide: Fix LCP, INP & CLS Fast',
    metaDescription:
      'Fix real mobile PageSpeed warnings with this practical checklist targeting LCP (<2.5s), INP (<200ms), and CLS (<0.1) in React, Vite, and Next.js.',
    excerpt:
      'Stop chasing vanity Lighthouse hacks. Fix the actual layout shifts, oversized hero images, and main-thread tasks that slow real users.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '6 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['core web vitals optimization guide inp lcp cls', 'Performance', 'CWV'],
    directAnswer: {
      summary:
        'Hit "Good" Core Web Vitals by keeping LCP under 2.5s (eager, preloaded hero image sized cleanly in WebP), INP under 200ms (split heavy JS like 3D/charts and avoid blocking click handlers), and CLS under 0.1 (explicit image width/height, `font-display: swap` with metric-adjusted fallbacks, and reserved slots).',
      facts: [
        { label: 'Good LCP', value: '≤ 2.5 seconds' },
        { label: 'Good INP', value: '≤ 200 milliseconds' },
        { label: 'Good CLS', value: '≤ 0.1' },
        { label: 'Test Target', value: 'Mobile 4G throttling' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'Core Web Vitals (LCP, INP, CLS) Fix Checklist',
      subtitle: 'Tick each optimization verified on your production mobile build.',
      items: [
        { id: 'cw1', label: 'Hero LCP image uses `loading="eager"`, `fetchpriority="high"`, and proper `srcset`' },
        { id: 'cw2', label: 'Zero hidden opacity-0 JS entrance delay on above-the-fold H1 or hero image' },
        { id: 'cw3', label: 'Every `<img>` and embed declares explicit `width`, `height`, or `aspect-ratio`' },
        { id: 'cw4', label: 'Custom fonts use `preconnect`, `font-display: swap`, and metric-adjusted fallback' },
        { id: 'cw5', label: 'Heavy libs (Three.js, maps, chart bundles) lazy-loaded past initial paint' },
        { id: 'cw6', label: 'Accordions & hovers animate `transform`/`opacity`/`grid-rows` (no `height: auto` thrash)' },
        { id: 'cw7', label: 'Below-the-fold images compressed WebP with `loading="lazy"`' },
        { id: 'cw8', label: 'Field data checked in Search Console / CrUX alongside lab Lighthouse tests' },
      ],
    },
    sections: [
      {
        heading: 'Lab Score vs Real Field Data',
        paragraphs: [
          'A 100 lab Lighthouse score feels great, yet Google evaluates real users over 28 days (CrUX). Always test on mobile throttling and avoid heavy JS animation loops running during scroll or tap interactions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why did INP replace FID in Core Web Vitals?',
        answer:
          'First Input Delay only measured the very first tap. Interaction to Next Paint (INP) measures responsiveness across every click, menu open, filter toggle, and form interaction throughout a session.',
      },
      {
        question: 'What usually causes CLS spikes on developer portfolios?',
        answer:
          'Webfont swaps without metric-adjusted fallbacks, images missing explicit width/height attributes, and dynamically injected banners pushing hero text downward.',
      },
    ],
    relatedSlugs: ['technical-seo-audit-checklist-40-points', 'website-redesign-checklist-no-seo-loss'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Optimize Your Site Speed',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'seo-cost-kanpur-uttar-pradesh',
    title: 'SEO Cost in Kanpur & UP: Realistic 2026 Pricing',
    shortTitle: 'SEO Cost in Kanpur & UP',
    metaTitle: 'SEO Cost in Kanpur & UP: Realistic 2026 Pricing',
    metaDescription:
      'Estimate realistic monthly or one-time SEO pricing in Kanpur & Uttar Pradesh (INR)—separating technical setup from ongoing content and local SEO work.',
    excerpt:
      'Avoid ₹2,000 spam backlink packages that hurt your domain. See what genuine technical & local SEO setup costs in Kanpur in 2026.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['seo cost in kanpur 2026', 'Kanpur', 'Local SEO', 'Pricing'],
    directAnswer: {
      summary:
        'In Kanpur and Uttar Pradesh, a solid one-time Technical & Local SEO foundation (schema, Search Console, GBP setup, speed & on-page optimization) typically costs ₹5,000–₹15,000. Honest ongoing monthly SEO (content, local pages, citation cleanup, reporting) runs roughly ₹8,000–₹30,000+/month depending on competition.',
      facts: [
        { label: 'One-Time Setup', value: '₹5,000 – ₹15,000' },
        { label: 'Ongoing Local SEO', value: '₹8,000 – ₹20,000 / mo' },
        { label: 'Competitive State/SaaS', value: '₹20,000 – ₹40,000+ / mo' },
        { label: 'Red Flag', value: '"#1 guaranteed in 7 days"' },
      ],
    },
    widget: {
      type: 'estimator',
      title: 'Illustrative Monthly SEO Budget (Kanpur / UP)',
      subtitle: 'Adjust target pages/guides published per month to preview realistic effort.',
      mode: 'cost',
      sliderLabel: 'Focused SEO Pages / Guides per Month',
      min: 1,
      max: 8,
      step: 1,
      defaultValue: 3,
      unitSuffix: ' pages',
      baseLow: 6000,
      baseHigh: 10000,
      perUnitLow: 2000,
      perUnitHigh: 3500,
      resultLabel: 'Illustrative Monthly SEO Range',
      note: 'Covers real human drafting, schema, internal linking & GSC tracking—zero automated spam backlinks.',
      addons: [
        { id: 'gbp', label: 'Google Business Profile Updates', priceDelta: 3000 },
        { id: 'audit', label: 'Technical Fix Sprint (One-Time)', priceDelta: 5000 },
      ],
      ctaLabel: 'Discuss Local SEO Setup',
      ctaHref: '/web-developer-kanpur#estimator',
    },
    sections: [
      {
        heading: 'What Cheap ₹1,500–₹3,000 SEO Packages Actually Buy',
        paragraphs: [
          'Rock-bottom retainers rely on automated directory spam, copy-pasted AI blog dumps, or fake link schemes that either do nothing or trigger ranking drops. Sustainable local rankings come from clean technical HTML, focused service pages, steady Google reviews, and real citations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does local SEO take to show real calls in Kanpur?',
        answer:
          'Fixing technical crawl errors and GBP profile accuracy can show early map impressions within 2–6 weeks; competitive search terms usually compound meaningfully over 3–6 months.',
      },
      {
        question: 'Can anyone honestly guarantee #1 on Google?',
        answer:
          'No. Google controls ranking algorithms, competitor behavior, and location personalization. Reputable professionals guarantee clean execution, real reporting, and honest milestones.',
      },
    ],
    relatedSlugs: ['kanpur-google-maps-ranking-guide', 'local-seo-google-business-profile-checklist'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Add Local SEO to Your Website',
    ctaHref: '/web-developer-kanpur#estimator',
  },
  {
    slug: 'local-seo-google-business-profile-checklist',
    title: 'Local SEO & Google Business Profile Checklist',
    shortTitle: 'Local SEO & GBP Checklist',
    metaTitle: 'Local SEO & Google Business Profile Checklist (2026)',
    metaDescription:
      'Step-by-step interactive Google Business Profile & local SEO checklist for Kanpur and UP businesses covering NAP consistency, categories, photos, and reviews.',
    excerpt:
      'Win more local map calls without spammy tricks. Verify every detail on your Google Business Profile and website NAP.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['local seo google business profile checklist', 'GBP', 'Kanpur'],
    directAnswer: {
      summary:
        'Effective Local SEO aligns exact NAP (Name, Address + PIN, Phone) across your website, `ProfessionalService` schema, and Google Business Profile, sets the most accurate primary category, uploads authentic business photos, adds detailed services, and earns steady genuine client reviews with owner replies.',
      facts: [
        { label: 'Top Signal', value: 'Exact primary category' },
        { label: 'NAP Rule', value: 'Identical PIN & phone' },
        { label: 'Reviews', value: 'Honest, steady + replies' },
        { label: 'Website Link', value: 'Matching service hub' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'Google Business Profile & Local SEO Checklist',
      subtitle: 'Tick every box to strengthen local Map Pack visibility.',
      items: [
        { id: 'l1', label: 'Exact real-world business name (no stuffed keywords violating GBP policy)' },
        { id: 'l2', label: 'Most accurate primary category + relevant secondary categories chosen' },
        { id: 'l3', label: 'Address, PIN code, phone, and hours match website footer & JSON-LD 1:1' },
        { id: 'l4', label: 'Service areas list real neighborhoods/cities you actually serve' },
        { id: 'l5', label: 'Real photos of workspace, team, storefront, or delivered projects uploaded' },
        { id: 'l6', label: 'Every core service added with clear description & starting context' },
        { id: 'l7', label: 'Direct WhatsApp/website link added & verified working on mobile' },
        { id: 'l8', label: 'Habit set to request honest reviews & reply politely to every review' },
      ],
    },
    sections: [
      {
        heading: 'Consistency Builds Local Trust',
        paragraphs: [
          'Never display one phone number or old PIN code in your website footer and a different one on Google Maps or Justdial. Keeping one canonical NAP helps Google confidently connect every mention back to your business.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I put "Best Developer Kanpur" inside my GBP business name?',
        answer:
          'No. Stuffing keywords into your official GBP name violates Google’s guidelines and risks account suspension. Put service terms inside descriptions, services, and website pages instead.',
      },
      {
        question: 'How important are owner replies to Google reviews?',
        answer:
          'Thoughtful replies show active customer care to real buyers browsing your listing and reinforce relevant context naturally.',
      },
    ],
    relatedSlugs: ['kanpur-google-maps-ranking-guide', 'seo-cost-kanpur-uttar-pradesh'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Set Up Local SEO Properly',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'json-ld-schema-generator-templates',
    title: 'Essential JSON-LD Schema Templates for Rankings',
    shortTitle: 'JSON-LD Schema Templates',
    metaTitle: 'Essential JSON-LD Schema Templates (Local, FAQ, Service)',
    metaDescription:
      'Copy clean, Rich-Results-valid JSON-LD templates for Person, ProfessionalService, Service, and FAQPage using connected @id entity links and ISO dates.',
    excerpt:
      'Skip bloated SEO plugins and copy clean, validated JSON-LD blocks directly—avoiding common Rich Results errors like bad country objects or bare dates.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['json ld schema markup templates seo', 'JSON-LD', 'Schema.org'],
    directAnswer: {
      summary:
        'Connect your site’s knowledge graph cleanly with `Person`, `ProfessionalService`, `Service`, and visible-matched `FAQPage` JSON-LD using stable `@id` references, plain 2-letter `addressCountry` strings (e.g., `"IN"`), full ISO 8601 datetimes (`+05:30`), and strictly unique `ListItem` URLs.',
      facts: [
        { label: 'Country Format', value: 'String "IN" (not object)' },
        { label: 'Date Format', value: 'ISO 8601 with timezone' },
        { label: 'FAQ Rule', value: 'Must match visible text 1:1' },
        { label: 'Validator', value: 'Google Rich Results Test' },
      ],
    },
    widget: {
      type: 'template',
      title: 'Copyable JSON-LD Schema Templates',
      subtitle: 'Replace placeholder values with your real verified business details.',
      tabs: [
        {
          id: 'local',
          label: 'ProfessionalService',
          language: 'json',
          content: `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://example.com/#localbusiness",
  "name": "Your Business Name",
  "url": "https://example.com/",
  "telephone": "+91-9000000000",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Kalyanpur",
    "addressLocality": "Kanpur",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "208026",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://github.com/yourhandle",
    "https://www.linkedin.com/in/yourhandle/"
  ]
}`,
        },
        {
          id: 'service',
          label: 'Service (Hub)',
          language: 'json',
          content: `{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://example.com/web-developer-kanpur#service",
  "name": "Website Development in Kanpur",
  "serviceType": "Website Development & Local SEO",
  "url": "https://example.com/web-developer-kanpur",
  "provider": { "@id": "https://example.com/#localbusiness" },
  "areaServed": [
    { "@type": "City", "name": "Kanpur" },
    { "@type": "State", "name": "Uttar Pradesh" }
  ]
}`,
        },
        {
          id: 'faq',
          label: 'FAQPage',
          language: 'json',
          content: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://example.com/page#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does a business website cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Replace this with the exact visible answer rendered on your page."
      }
    }
  ]
}`,
        },
      ],
    },
    sections: [
      {
        heading: 'Three Validation Mistakes We See Constantly',
        paragraphs: [
          'Wrapping `addressCountry` in an object instead of `"IN"`, shipping bare `YYYY-MM-DD` strings in `dateModified`, and emitting duplicate `ItemList` URLs are the three fastest ways to trigger Search Console schema warnings.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I add FAQPage schema if the FAQs are hidden inside tabs?',
        answer:
          'They must be visibly rendered and accessible on the page (accordion elements are fine). Never emit hidden JSON-LD answers that users cannot read on the page.',
      },
      {
        question: 'Should I duplicate homepage JSON-LD when React hydrates?',
        answer:
          'No—guard client Helmet schema injectors when static prerendered JSON-LD is already mounted in `<head>` so you never emit duplicate `@id` nodes.',
      },
    ],
    relatedSlugs: ['how-to-rank-in-google-ai-overviews', 'technical-seo-audit-checklist-40-points'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Fix Your Site’s Schema Graph',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'technical-seo-audit-checklist-40-points',
    title: 'Technical SEO Audit Checklist Before Launching',
    shortTitle: 'Technical SEO Audit',
    metaTitle: 'Technical SEO Audit Checklist Before Launch (2026)',
    metaDescription:
      'Score your site’s technical SEO across crawlability, canonicals, 404 HTTP status, sitemap parity, schema, speed, and security before launching.',
    excerpt:
      'Catch silent indexing blockers—soft 404s, redirect chains, missing canonicals, and empty SPA HTML—before submitting to Google Search Console.',
    category: 'SEO & Ranking',
    pillar: 'SEO & Ranking',
    readTime: '6 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['technical seo audit checklist', 'Crawlability', 'Sitemap'],
    directAnswer: {
      summary:
        'A reliable pre-launch technical SEO audit confirms 1 unique H1 and title per route, self-referencing canonicals, true HTTP 404 status on invalid URLs, 1:1 `sitemap.xml` parity with 200 OK HTML files, zero internal redirect hops, valid JSON-LD, fast mobile CWV, HTTPS security headers, and clean `robots.txt`.',
      facts: [
        { label: 'HTTP 404 Rule', value: 'True 404 (no soft-404)' },
        { label: 'Sitemap Parity', value: '1:1 with 200 OK HTML' },
        { label: 'Canonical Check', value: 'Self-referencing HTTPS' },
        { label: 'CI Automation', value: 'Run QA on every build' },
      ],
    },
    widget: {
      type: 'scorecard',
      title: 'Pre-Launch Technical SEO Scorecard',
      subtitle: 'Check every technical gate verified on your built `dist/` or staging URL.',
      criteria: [
        { id: 't1', label: 'Every indexable route serves prerendered HTML with 1 unique H1 & title', fixHint: 'Add SSR/prerendering and build-time uniqueness checks for titles and H1s.', weight: 2 },
        { id: 't2', label: 'Every sitemap URL maps 1:1 to a live HTTP 200 canonical HTML page', fixHint: 'Remove redirecting, non-HTML, or noindex URLs from `sitemap.xml`.' },
        { id: 't3', label: 'Broken paths return a real HTTP 404 status (no catch-all SPA rewrite)', fixHint: 'Ship a styled `404.html` with `noindex, follow` and remove `/* -> /index.html`.' },
        { id: 't4', label: 'Zero internal links point to 301-redirected legacy slugs', fixHint: 'Update nav, footer, schema, and in-content links straight to canonical URLs.' },
        { id: 't5', label: 'JSON-LD passes Rich Results Test with ISO 8601 dates & valid `@id` links', fixHint: 'Automate a JSON-LD parser in CI to block regressions on every commit.' },
        { id: 't6', label: 'HTTPS, CSP, `X-Content-Type-Options`, and `rel="noopener noreferrer"` verified', fixHint: 'Add clean security headers inside `vercel.json` or server config.' },
      ],
      ctaLabel: 'Book a Technical SEO Fix Sprint',
      ctaHref: '/web-developer-kanpur',
    },
    sections: [
      {
        heading: 'Automate Checks So Fixes Never Regress',
        paragraphs: [
          'Running a lightweight Node verification script right after `npm run build` guarantees no future copy edit accidentally drops a canonical tag, reintroduces an old PIN code, or leaves a broken internal link.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should `/404.html` or `/privacy-policy` be inside `sitemap.xml`?',
        answer:
          'Never include `404.html` or `noindex` pages in `sitemap.xml`. Standard legal pages (`200 OK`, indexed) can be included at lower priority.',
      },
      {
        question: 'Why do catch-all SPA rewrites hurt technical SEO?',
        answer:
          'Serving HTTP 200 with the homepage HTML for mistyped URLs triggers Google "Soft 404" warnings and wastes crawl budget.',
      },
    ],
    relatedSlugs: ['website-redesign-checklist-no-seo-loss', 'core-web-vitals-inp-lcp-cls-guide'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Ship Clean, Crawl-Ready Code',
    ctaHref: '/web-developer-kanpur',
  },
];
