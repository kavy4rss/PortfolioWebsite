import type { BlogPost } from '../blogTypes';

const DATE = '2026-12-28';
const OG = '/og/service-website-kanpur.jpg';

export const webBlogPosts: BlogPost[] = [
  {
    slug: 'website-cost-calculator-guide-india',
    title: 'Website Development Cost in India (2026 Breakdown)',
    shortTitle: 'Website Cost in India 2026',
    metaTitle: 'Website Development Cost in India (2026 Breakdown)',
    metaDescription:
      'Estimate realistic 2026 website development costs in India (INR) across business sites, e-commerce stores, and custom web apps with interactive calc.',
    excerpt:
      'Use an interactive INR range slider to compare starter business sites, growth websites, e-commerce stores, and custom web builds across India in 2026.',
    category: 'Website',
    pillar: 'Website',
    readTime: '6 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['website development cost in india 2026', 'INR Pricing', 'Web Development'],
    directAnswer: {
      summary:
        'In 2026, a clean responsive business website in India typically costs ₹8,000–₹35,000 one-time depending on page count and SEO setup, e-commerce stores run ₹45,000–₹85,000, and custom web applications start at ₹75,000+. Domain and hosting stay separate at roughly ₹3,000–₹8,000 per year.',
      facts: [
        { label: 'Business Site', value: '₹8,000 – ₹35,000' },
        { label: 'E-Commerce Store', value: '₹45,000 – ₹85,000' },
        { label: 'Custom Web App', value: '₹75,000+ (scoped)' },
        { label: 'Hosting & Domain', value: '₹3,000 – ₹8,000 / yr' },
      ],
    },
    widget: {
      type: 'estimator',
      title: 'Estimate Your Website Budget (Illustrative INR)',
      subtitle: 'Adjust total pages and optional features to preview a realistic freelance build range.',
      mode: 'cost',
      sliderLabel: 'Total Pages / Templates',
      min: 1,
      max: 25,
      step: 1,
      defaultValue: 6,
      unitSuffix: ' pages',
      baseLow: 7000,
      baseHigh: 12000,
      perUnitLow: 1500,
      perUnitHigh: 2500,
      resultLabel: 'Illustrative One-Time Build Range',
      note: 'Estimates exclude domain/hosting (₹3k–₹8k/yr client-owned). Final quote depends on custom integrations.',
      addons: [
        { id: 'seo', label: 'Local SEO + Schema Setup', priceDelta: 5000 },
        { id: 'pay', label: 'Razorpay / UPI Checkout', priceDelta: 6000 },
        { id: 'cms', label: 'Admin Panel / CMS', priceDelta: 8000 },
        { id: 'bi', label: 'Bilingual (Hindi + English)', priceDelta: 6000 },
      ],
      ctaLabel: 'Open Full Estimator',
      ctaHref: '/web-developer-kanpur#estimator',
    },
    sections: [
      {
        heading: 'What Actually Drives Website Pricing in India',
        paragraphs: [
          'Two quotes for a "5-page website" can differ by 5x because the deliverable is completely different. Template installs reuse bloated themes with minimal speed optimization, while custom React or Next.js builds ship lean HTML, structured schema markup, and full source-code ownership.',
        ],
        bullets: [
          'Design & frontend scope: reusable template vs custom mobile-first layout.',
          'Functional depth: contact/WhatsApp forms vs cart, Razorpay/UPI, auth, or dashboards.',
          'SEO foundation: proper canonical URLs, prerendered HTML, XML sitemap, and JSON-LD.',
          'Ongoing ownership: client-owned domain, registrar, and GitHub repository.',
        ],
      },
      {
        heading: 'Freelancer vs Agency Pricing Trade-Offs',
        paragraphs: [
          'Independent full-stack developers typically price 30–50% below mid-tier NCR or metro agencies because there is zero account-manager overhead. Agencies make sense when you need simultaneous branding, paid ads, and dedicated QA teams across large enterprise budgets.',
        ],
      },
      {
        heading: 'Separate Recurring Expenses to Budget Yearly',
        paragraphs: [
          'Always keep recurring costs out of the one-time build fee so you never pay inflated renewal markups. Register the domain and cloud hosting directly in your business name.',
        ],
        bullets: [
          'Domain renewal (.in / .com): ~₹600–₹1,400/year.',
          'Static/edge hosting or small VPS: ~₹0–₹6,500/year depending on traffic.',
          'Optional maintenance (backups, text edits, SSL monitoring): ₹1,000–₹3,000/month.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a ₹4,000 website worth it for an Indian small business?',
        answer:
          'Only if you need a temporary placeholder. Ultra-cheap quotes rarely include mobile performance optimization, clean SEO structure, or direct domain/source-code ownership, which often forces a paid rebuild within a year.',
      },
      {
        question: 'How are payment milestones usually structured?',
        answer:
          'Most transparent freelance builds split payments 50% upfront to begin design/engineering and 50% after you approve the live staging site before final domain launch.',
      },
      {
        question: 'Do I have to pay monthly maintenance after launch?',
        answer:
          'No. Maintenance is optional. Static React/Vite builds have low upkeep compared to plugin-heavy sites, so you only pay monthly if you want scheduled content edits and monitoring.',
      },
    ],
    relatedSlugs: ['website-development-cost-kanpur', 'custom-website-vs-wordpress-wix'],
    proofLinks: [
      { label: 'SGMIC Azad Nagar Portal', href: '/work/sgmic-kanpur' },
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Get a Kanpur / India Website Quote',
    ctaHref: '/web-developer-kanpur#estimator',
  },
  {
    slug: 'custom-website-vs-wordpress-wix',
    title: 'Custom Website vs WordPress vs Wix: Which Wins?',
    shortTitle: 'Custom vs WordPress vs Wix',
    metaTitle: 'Custom Website vs WordPress vs Wix: Which Wins?',
    metaDescription:
      'Compare custom React/Next.js websites against WordPress and Wix on speed, maintenance, security, ownership, and SEO using our interactive switcher.',
    excerpt:
      'Switch between budget, speed, and long-term scale priorities to see whether custom code, WordPress, or Wix fits your business best.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['custom website vs wordpress vs wix', 'React', 'WordPress', 'Wix'],
    directAnswer: {
      summary:
        'Wix wins for quick zero-code DIY launches, WordPress fits content-heavy teams publishing daily with plugins, and custom React/Next.js websites win on mobile speed, security, zero plugin breakage, and long-term SEO control.',
      facts: [
        { label: 'Fastest DIY', value: 'Wix (drag-and-drop)' },
        { label: 'Heavy Blogging', value: 'WordPress + editor' },
        { label: 'Best Speed & SEO', value: 'Custom React / Next.js' },
        { label: 'Full Code Ownership', value: 'Custom (GitHub repo)' },
      ],
    },
    widget: {
      type: 'comparison',
      title: 'Compare Custom Code vs WordPress vs Wix',
      subtitle: 'Pick your top priority to see the most practical platform choice.',
      priorities: [
        {
          id: 'speed',
          label: 'Speed & SEO Control',
          winnerId: 'custom',
          reason:
            'Lean prerendered HTML, zero bloated page-builder scripts, and exact JSON-LD/canonical control keep Core Web Vitals consistently strong.',
        },
        {
          id: 'diy',
          label: 'Zero-Code DIY Launch',
          winnerId: 'wix',
          reason:
            'Drag-and-drop hosting removes developer dependency if you need a simple brochure online this weekend and can accept monthly platform fees.',
        },
        {
          id: 'blog',
          label: 'Daily Multi-Author Blog',
          winnerId: 'wordpress',
          reason:
            'The classic wp-admin editor and user roles remain familiar for non-technical editorial teams publishing several posts every day.',
        },
      ],
      options: [
        {
          id: 'custom',
          label: 'Custom React / Next.js',
          tagline: 'Engineered, fast, owned code',
          bestFor: 'Service brands, SaaS, portals, serious local SEO',
          costRange: '₹8k – ₹75k+ one-time',
          speed: 'Lean & fast on 4G/5G',
          pros: ['No vulnerable plugin chains', 'Full GitHub & IP ownership', 'Exact schema & metadata'],
          cons: ['Requires dev for major layout changes', 'Higher initial craft effort'],
        },
        {
          id: 'wordpress',
          label: 'WordPress',
          tagline: 'Flexible CMS & plugin ecosystem',
          bestFor: 'Editorial blogs & frequent non-dev updates',
          costRange: '₹12k – ₹45k + hosting',
          speed: 'Depends heavily on plugins',
          pros: ['Familiar admin dashboard', 'Huge plugin catalog', 'Easy multi-author roles'],
          cons: ['Frequent plugin/security patching', 'Slow if overloaded with builders'],
        },
        {
          id: 'wix',
          label: 'Wix',
          tagline: 'All-in-one hosted builder',
          bestFor: 'Solo DIY testing & simple portfolios',
          costRange: '₹2k – ₹12k / yr recurring',
          speed: 'Moderate, heavier runtime',
          pros: ['No server setup needed', 'Fast visual editing', 'Built-in SSL & templates'],
          cons: ['Platform lock-in (cannot export code)', 'Recurring cost rises with add-ons'],
        },
      ],
    },
    sections: [
      {
        heading: 'Total Cost Over Three Years',
        paragraphs: [
          'Hosted builders look cheapest in month one, but paid app add-ons, e-commerce tiers, and bandwidth upgrades compound annually. Custom static builds often cost less over 36 months when hosted on modern edge tiers.',
        ],
      },
      {
        heading: 'Security and Maintenance Burden',
        paragraphs: [
          'Most hacked small-business websites in India run outdated WordPress plugins. Custom static frontends expose no admin login or PHP database surface to the public web.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I move off Wix later if my business grows?',
        answer:
          'Wix does not let you export clean production source code, so moving off means rebuilding pages on WordPress or custom React/Next.js while carefully mapping 301 redirects.',
      },
      {
        question: 'Does Google favor custom code over WordPress?',
        answer:
          'Google does not reward a framework directly—it rewards fast Core Web Vitals, clean crawlable HTML, helpful content, and solid structured data, which are easier to guarantee in lean custom code.',
      },
    ],
    relatedSlugs: ['nextjs-vs-wordpress-kanpur', 'react-vite-vs-nextjs-seo'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
      { label: 'ZaikeWala Restaurant Concept', href: '/work/zaikewala' },
    ],
    ctaLabel: 'Compare Your Website Options',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'react-vite-vs-nextjs-seo',
    title: 'React + Vite vs Next.js for SEO & Speed',
    shortTitle: 'React + Vite vs Next.js SEO',
    metaTitle: 'React + Vite vs Next.js for SEO & Speed (2026)',
    metaDescription:
      'Decide between React + Vite with static prerendering and Next.js App Router for SEO, SSR/ISR, bundle size, and hosting costs with our 4-question quiz.',
    excerpt:
      'Not every website needs a Node.js server. Answer four quick questions to pick between prerendered React + Vite and Next.js App Router.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['react vite vs nextjs for seo', 'Vite', 'Next.js', 'Prerendering'],
    directAnswer: {
      summary:
        'React + Vite with build-time HTML prerendering excels for portfolios, marketing sites, and service hubs (up to ~100 pages) with ultra-fast CDN delivery and zero server cost. Next.js App Router wins for dynamic databases, auth-gated dashboards, ISR/SSR, and thousands of programmatic SEO routes.',
      facts: [
        { label: 'Marketing / Hubs', value: 'React + Vite (prerender)' },
        { label: 'Large Dynamic SEO', value: 'Next.js App Router (ISR)' },
        { label: 'Hosting Overhead', value: 'Static CDN vs Node/Edge' },
        { label: 'SEO Parity', value: 'Equal when prerendered' },
      ],
    },
    widget: {
      type: 'quiz',
      title: 'Which Stack Fits Your Website?',
      subtitle: 'Answer 4 quick questions for a practical architecture recommendation.',
      questions: [
        {
          id: 'pages',
          question: 'How many indexable pages will your site have?',
          choices: [
            { label: 'Under 100 marketing/service/blog pages', scores: { vite: 2, next: 0 } },
            { label: 'Hundreds or thousands of database-driven pages', scores: { vite: 0, next: 2 } },
          ],
        },
        {
          id: 'updates',
          question: 'How frequently does content change?',
          choices: [
            { label: 'Weekly edits via Git or JSON/CMS rebuilds', scores: { vite: 2, next: 0 } },
            { label: 'Real-time / hourly user or inventory updates', scores: { vite: 0, next: 2 } },
          ],
        },
        {
          id: 'auth',
          question: 'Do you need user logins, private APIs, or server actions?',
          choices: [
            { label: 'No—public site with forms/WhatsApp CTA', scores: { vite: 2, next: 0 } },
            { label: 'Yes—dashboards, payments, or multi-tenant data', scores: { vite: 0, next: 2 } },
          ],
        },
        {
          id: 'team',
          question: 'What matters most right now?',
          choices: [
            { label: 'Simplest build, fast CDN, lowest hosting bill', scores: { vite: 2, next: 0 } },
            { label: 'Built-in SSR/ISR, API routes & room to scale SaaS', scores: { vite: 0, next: 2 } },
          ],
        },
      ],
      outcomes: [
        {
          id: 'vite',
          title: 'React + Vite + Static Prerendering',
          summary:
            'Keep the stack razor-lean: fast HMR, tiny static HTML/CSS/JS output, full JSON-LD control, and zero cold starts—the exact setup running this portfolio.',
          ctaLabel: 'Explore Web Development',
          ctaHref: '/web-developer-kanpur',
        },
        {
          id: 'next',
          title: 'Next.js App Router (SSR / ISR)',
          summary:
            'Best when live database queries, authenticated dashboards, dynamic OG images, and incremental revalidation justify server/edge infrastructure.',
          ctaLabel: 'Explore SaaS & Next.js Builds',
          ctaHref: '/saas-software-kanpur',
        },
      ],
    },
    sections: [
      {
        heading: 'Why Raw SPA Fails Crawlers (and How Prerendering Fixes It)',
        paragraphs: [
          'A bare client-side React SPA ships an empty `<div id="root"></div>`, which hurts non-JS bots and AI crawlers. Adding a build-time prerender step outputs full semantic HTML, H1s, meta tags, and JSON-LD for every URL while keeping instant client navigation.',
        ],
      },
      {
        heading: 'When You Truly Outgrow Static Prerendering',
        paragraphs: [
          'Once builds exceed several hundred routes or data changes per user session (prices, stock, booking slots), Next.js ISR/SSR removes full-site rebuild delays cleanly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can Google rank a Vite + React site as well as Next.js?',
        answer:
          'Yes—provided every indexable route ships prerendered HTML, unique title/meta tags, canonical links, and valid JSON-LD at build time rather than an empty root shell.',
      },
      {
        question: 'Is migrating from Vite to Next.js hard later?',
        answer:
          'Moderately straightforward if components, types, and data modules are decoupled from routing—you mostly move page shells into `app/` and replace React Router links with `next/link`.',
      },
    ],
    relatedSlugs: ['nextjs-vs-wordpress-kanpur', 'technical-seo-audit-checklist-40-points'],
    proofLinks: [
      { label: 'VectorCyb Next.js Prototype', href: '/work/vectorcyb' },
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Discuss Your Web Architecture',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'whatsapp-ordering-website-vs-zomato',
    title: 'WhatsApp Ordering Website vs Delivery Apps',
    shortTitle: 'WhatsApp Ordering vs Apps',
    metaTitle: 'WhatsApp Ordering Website vs Delivery Apps (India)',
    metaDescription:
      'Calculate illustrative monthly savings when restaurants shift repeat orders from 20–30% aggregator commissions to a direct WhatsApp ordering website.',
    excerpt:
      'Keep marketplaces for new customer discovery—and move repeat loyal diners to a commission-free direct WhatsApp ordering site.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['whatsapp ordering website for restaurant india', 'Restaurants', 'Kanpur'],
    directAnswer: {
      summary:
        'Delivery aggregators typically charge 20–30% commission per order plus ad spend, while a direct WhatsApp ordering website has 0% per-order commission after a one-time ₹15,000–₹35,000 build. Most smart Indian kitchens run both: marketplaces for discovery, direct links for repeat orders.',
      facts: [
        { label: 'Aggregator Fee', value: '~20% – 30% / order' },
        { label: 'Direct Site Fee', value: '0% commission' },
        { label: 'Build Range', value: '₹15,000 – ₹35,000' },
        { label: 'Best Strategy', value: 'Hybrid repeat funnel' },
      ],
    },
    widget: {
      type: 'estimator',
      title: 'Illustrative Monthly Commission Savings',
      subtitle: 'Slide your repeat direct monthly order volume (assumes avg ₹350 order value at 22–28% saved commission).',
      mode: 'savings',
      sliderLabel: 'Repeat Orders Moved Direct / Month',
      min: 50,
      max: 1000,
      step: 50,
      defaultValue: 200,
      unitSuffix: ' orders',
      baseLow: 0,
      baseHigh: 0,
      perUnitLow: 77,
      perUnitHigh: 98,
      resultLabel: 'Illustrative Commission Saved / Month',
      note: 'Assumes illustrative ₹350 average order value and 22%–28% marketplace commission. Delivery rider costs are separate.',
      ctaLabel: 'Build Direct Ordering Site',
      ctaHref: '/services/ecommerce-website-kanpur',
    },
    sections: [
      {
        heading: 'How a Direct WhatsApp Cart Flow Works',
        paragraphs: [
          'Diners browse a fast mobile menu with real dish photos and live open/closed hours, tap to build a cart, auto-fill their delivery address, and send one clean itemized WhatsApp message directly to the kitchen phone—no app install required.',
        ],
      },
      {
        heading: 'When You Should Still Keep Delivery Apps',
        paragraphs: [
          'Aggregators remain unbeatable for reaching brand-new diners searching nearby. Use packaging flyers, QR stickers, and small direct-order discounts to convert repeat customers into owned WhatsApp orders where you keep margins and phone numbers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can customers pay online before sending a WhatsApp order?',
        answer:
          'Yes. You can either offer Cash on Delivery / UPI on delivery for simplicity or add a Razorpay/UPI payment step before generating the order confirmation message.',
      },
      {
        question: 'Who handles delivery when orders come via WhatsApp?',
        answer:
          'Either your own kitchen rider for a 3–5 km radius or on-demand hyperlocal partners (like Porter/Shadowfax/Dunzo-style couriers depending on city availability).',
      },
    ],
    relatedSlugs: ['ecommerce-website-requirements-india', 'website-cost-calculator-guide-india'],
    proofLinks: [
      { label: 'ZaikeWala Restaurant Concept', href: '/work/zaikewala' },
      { label: 'E-Commerce Website Kanpur', href: '/services/ecommerce-website-kanpur' },
    ],
    ctaLabel: 'Build a Direct Ordering Site',
    ctaHref: '/services/ecommerce-website-kanpur',
  },
  {
    slug: 'website-redesign-checklist-no-seo-loss',
    title: 'Website Redesign Checklist Without Losing Rankings',
    shortTitle: 'SEO-Safe Redesign Checklist',
    metaTitle: 'Website Redesign Checklist Without Losing Rankings',
    metaDescription:
      'Protect existing Google rankings and traffic during a website redesign using this interactive 10-point 301 redirect, canonical, and launch checklist.',
    excerpt:
      'Redesigns often tank organic traffic because old URLs return 404 or meta tags disappear overnight. Use this interactive launch checklist to preserve equity.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['website redesign checklist seo', '301 Redirects', 'Technical SEO'],
    directAnswer: {
      summary:
        'To redesign a website without losing SEO rankings, export every current ranking URL first, map permanent 301 redirects for every changed slug, preserve H1/meta intent on high-traffic pages, verify canonicals and sitemap parity on staging, and monitor Search Console 404s closely after launch.',
      facts: [
        { label: 'Top Risk', value: 'Unmapped 404 URLs' },
        { label: 'Redirect Rule', value: '1-hop 301 permanent' },
        { label: 'Watch Window', value: 'First 14–30 days' },
        { label: 'Must Keep', value: 'Top titles & H1 intent' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'SEO-Safe Website Redesign Launch Checklist',
      subtitle: 'Tick each task before pointing your live domain to the new build.',
      items: [
        { id: 'r1', label: 'Export all current indexed URLs from Search Console & sitemap' },
        { id: 'r2', label: 'Map 1-to-1 permanent 301 redirects for every renamed or merged URL' },
        { id: 'r3', label: 'Preserve core title tags, H1s, and high-ranking copy intent' },
        { id: 'r4', label: 'Remove any staging `noindex` tags or robots.txt blocks on production' },
        { id: 'r5', label: 'Verify self-referencing canonical URLs on every live route' },
        { id: 'r6', label: 'Update internal navigation links to final URLs (avoid redirect hops)' },
        { id: 'r7', label: 'Validate JSON-LD schema & custom 404 HTTP status code' },
        { id: 'r8', label: 'Resubmit XML sitemap and inspect top 5 URLs in Search Console' },
      ],
    },
    sections: [
      {
        heading: 'Before Launch: Benchmark Your Winners',
        paragraphs: [
          'Always screenshot and export the last 90 days of Google Search Console clicks and queries before touching templates. Never casually rewrite a page that already drives inquiries just to make it "sound fresher."',
        ],
      },
      {
        heading: 'Post-Launch Monitoring (Days 1–30)',
        paragraphs: [
          'Check server logs and Search Console coverage daily during week one. Fix any sudden 404 spikes with direct 301 redirects immediately so link equity stays intact.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a temporary traffic dip normal after a redesign?',
        answer:
          'A slight 1–3 week fluctuation is normal while Google recrawls templates and updates signals. Severe drops usually point to missing 301 redirects, accidental noindex tags, or stripped copy.',
      },
      {
        question: 'Should I keep old URLs identical if possible?',
        answer:
          'Yes. Keeping winning URL slugs unchanged is always safer than relying on redirects, even permanent 301s.',
      },
    ],
    relatedSlugs: ['technical-seo-audit-checklist-40-points', 'core-web-vitals-inp-lcp-cls-guide'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
    ],
    ctaLabel: 'Plan a Safe Redesign',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'high-converting-landing-page-anatomy',
    title: 'High-Converting Landing Page Anatomy & Blueprint',
    shortTitle: 'Landing Page Blueprint',
    metaTitle: 'High-Converting Landing Page Anatomy & Checklist',
    metaDescription:
      'Score your landing page across 7 conversion criteria—above-the-fold clarity, single CTA focus, real proof, mobile UX, and speed—with fixes.',
    excerpt:
      'Most landing pages fail in the first 3 seconds by hiding what they sell and burying the call to action. Audit yours interactively below.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['high converting landing page checklist', 'CRO', 'Landing Page'],
    directAnswer: {
      summary:
        'A high-converting landing page explains who you help and what outcome you deliver inside 3 seconds above the fold, backs claims with verifiable proof, removes distracting navigation exits, repeats one primary CTA, and loads effortlessly on mid-range mobile phones.',
      facts: [
        { label: 'Hero Clarity', value: 'Under 3 seconds' },
        { label: 'Primary CTA', value: '1 focused action' },
        { label: 'Proof Type', value: 'Real work, zero fake badges' },
        { label: 'Form Length', value: '3–4 friction-free fields' },
      ],
    },
    widget: {
      type: 'scorecard',
      title: 'Score Your Landing Page Conversion Readiness',
      subtitle: 'Check every element currently live on your page.',
      criteria: [
        { id: 'c1', label: 'Headline states exact offer + audience in plain words', fixHint: 'Rewrite the H1 to name what you build and who it serves—drop vague slogans.', weight: 2 },
        { id: 'c2', label: 'Primary CTA button stands out above the fold on mobile', fixHint: 'Ensure one high-contrast button (WhatsApp / Quote / Trial) is visible without scrolling.' },
        { id: 'c3', label: 'Real proof appears early (screenshots, live links, or genuine case study)', fixHint: 'Replace generic icons with real product visuals or a concise client outcome.' },
        { id: 'c4', label: 'Pricing range or clear expectation reduces buyer hesitation', fixHint: 'Add realistic starting ranges or "what happens next" steps near the form.' },
        { id: 'c5', label: 'Lead form asks only essential fields (3–4 max)', fixHint: 'Cut optional fields; capture name, contact, and brief goal only.' },
        { id: 'c6', label: 'Objections answered in a concise FAQ block', fixHint: 'Add 4–6 real buyer FAQs covering timeline, revisions, ownership, and cost.' },
      ],
      ctaLabel: 'Build a High-Converting Page',
      ctaHref: '/web-developer-kanpur#pricing',
    },
    sections: [
      {
        heading: 'Above-the-Fold Hierarchy That Actually Converts',
        paragraphs: [
          'Pair one clear H1, a concise supporting sentence addressing the main buyer pain point, a single high-contrast CTA button, and real visual proof—without carousel sliders or cluttered stock collages.',
        ],
      },
      {
        heading: 'Trust Over Hype',
        paragraphs: [
          'Modern buyers immediately spot fake countdown timers and invented review stars. Transparent scopes, realistic INR pricing ranges, honest project labels, and fast WhatsApp/phone access convert far more serious leads.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long should a service landing page be?',
        answer:
          'Long enough to resolve every major buyer question (usually 5–7 focused sections: Hero, Pain/Value, Proof, Pricing/Scope, Process, FAQ, Final CTA) with crisp scannable copy.',
      },
      {
        question: 'Should a landing page keep the full website navbar?',
        answer:
          'For paid ad campaigns, trimming navigation exits improves conversion. For organic SEO hub pages, keep clean navigation so users and crawlers discover related services easily.',
      },
    ],
    relatedSlugs: ['website-cost-calculator-guide-india', 'core-web-vitals-inp-lcp-cls-guide'],
    proofLinks: [
      { label: 'Website Developer in Kanpur', href: '/web-developer-kanpur' },
      { label: 'SGMIC Institutional Portal', href: '/work/sgmic-kanpur' },
    ],
    ctaLabel: 'See Kanpur Landing Page Pricing',
    ctaHref: '/web-developer-kanpur#pricing',
  },
  {
    slug: 'school-college-website-features-india',
    title: 'Essential School & College Website Features in India',
    shortTitle: 'School Website Features',
    metaTitle: 'School & College Website Features Checklist (India)',
    metaDescription:
      'Checklist of essential features for Indian schools and coaching institutes: bilingual English/Hindi UX, notices, fee/admission flow, and mobile speed.',
    excerpt:
      'Parents judge institutions on mobile in seconds. Use this practical checklist before building or upgrading a school or coaching website.',
    category: 'Website',
    pillar: 'Website',
    readTime: '5 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['school website development features india', 'Education', 'Kanpur'],
    directAnswer: {
      summary:
        'A reliable Indian school or coaching website needs clear mobile-first navigation, English/Hindi accessibility, live notice/circular boards, transparent admissions & fee inquiry flows, faculty/facility pages, mandatory board disclosures (CBSE/UP Board/ICSE), and fast WhatsApp/call access for parents.',
      facts: [
        { label: 'Primary Users', value: 'Parents on 4G Android' },
        { label: 'Must-Have', value: 'Notices + Admission flow' },
        { label: 'Compliance', value: 'Public disclosure PDFs' },
        { label: 'Typical Range', value: '₹22,000 – ₹35,000+' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'Indian School & Coaching Website Checklist',
      subtitle: 'Tick the features your institution already has covered cleanly on mobile.',
      items: [
        { id: 's1', label: 'Mobile-first navigation with clear Admission Inquiry CTA' },
        { id: 's2', label: 'English / Hindi bilingual support for wider parent clarity' },
        { id: 's3', label: 'Notice board / circulars & academic calendar section' },
        { id: 's4', label: 'Dedicated CBSE / ICSE / UP Board Mandatory Public Disclosure page' },
        { id: 's5', label: 'Campus facilities, labs, library, transport & safety gallery' },
        { id: 's6', label: 'Downloadable prospectus, syllabus & fee structure PDFs' },
        { id: 's7', label: 'Click-to-call, Google Map pin & WhatsApp office desk contact' },
        { id: 's8', label: 'SSL certificate, fast WebP photos & clean Local SEO schema' },
      ],
    },
    sections: [
      {
        heading: 'Built for Parents Checking From Their Phones',
        paragraphs: [
          'Avoid autoplay background videos, flashing marquee tickers, and heavy PDFs embedded directly on the homepage. Put admissions dates, phone numbers, and school timings right where parents tap first.',
        ],
      },
      {
        heading: 'When to Add a Dedicated App or Portal',
        paragraphs: [
          'Start with a rock-solid public website for trust and admissions. Once you need daily attendance, homework uploads, fee receipts, and parent notifications, layer on a focused school/coaching app.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a school or coaching website cost in Kanpur?',
        answer:
          'A clean custom institutional website (5–10 pages with Local SEO, notices layout, and admission forms) typically ranges from ₹22,000–₹35,000 one-time. Custom parent/student portals are scoped separately.',
      },
      {
        question: 'Can staff update notices without calling a developer?',
        answer:
          'Yes. Adding a lightweight CMS or structured admin panel (typically +₹8,000) lets staff post circulars, exam schedules, and event photos safely.',
      },
    ],
    relatedSlugs: ['website-development-cost-kanpur', 'kanpur-google-maps-ranking-guide'],
    proofLinks: [
      { label: 'SGMIC Azad Nagar Case Study', href: '/work/sgmic-kanpur' },
      { label: 'School & Coaching Apps', href: '/services/school-coaching-app-kanpur' },
    ],
    ctaLabel: 'Build a School or Coaching Portal',
    ctaHref: '/web-developer-kanpur',
  },
  {
    slug: 'ecommerce-website-requirements-india',
    title: 'E-Commerce Website Setup Guide for Indian Brands',
    shortTitle: 'India E-Commerce Checklist',
    metaTitle: 'E-Commerce Website Setup Checklist for India (2026)',
    metaDescription:
      'Launch-ready e-commerce checklist for Indian D2C, retail, and export brands covering Razorpay/UPI, GST invoices, shipping APIs, policies, and SEO.',
    excerpt:
      'Don’t miss a legal page, tax field, or payment edge case before taking live UPI and card orders on your custom online store.',
    category: 'Website',
    pillar: 'Website',
    readTime: '6 min read',
    publishedAt: DATE,
    updatedAt: DATE,
    ogImage: OG,
    tags: ['ecommerce website development checklist india', 'UPI', 'Razorpay', 'GST'],
    directAnswer: {
      summary:
        'An Indian e-commerce website requires Razorpay/UPI checkout (with COD rules if offered), GST-ready invoices, shipping integration (e.g., Shiprocket), clear return/refund/privacy policies, product schema, fast mobile category pages, and basic order/inventory admin tooling.',
      facts: [
        { label: 'Payments', value: 'Razorpay / UPI + COD' },
        { label: 'Tax Docs', value: 'GST-ready invoice flow' },
        { label: 'Typical Build', value: '₹45,000 – ₹85,000' },
        { label: 'Launch Time', value: '3 – 5 weeks' },
      ],
    },
    widget: {
      type: 'checklist',
      title: 'Indian E-Commerce Launch Readiness Checklist',
      subtitle: 'Verify every technical, payment, and compliance item before running ads.',
      items: [
        { id: 'e1', label: 'Razorpay / Cashfree / UPI live keys tested with a ₹1 real order' },
        { id: 'e2', label: 'Order confirmation via email / WhatsApp with unique order ID' },
        { id: 'e3', label: 'GSTIN, HSN code & GST-compliant PDF invoice generation verified' },
        { id: 'e4', label: 'Shipping rate zones, pincode serviceability & tracking links set' },
        { id: 'e5', label: 'Mandatory policy pages: Privacy, Terms, Shipping, Return & Refund' },
        { id: 'e6', label: 'Mobile cart drawer, variant selector & sticky Buy button tested' },
        { id: 'e7', label: 'Compressed WebP product photography with descriptive alt text' },
        { id: 'e8', label: 'Clean admin dashboard for stock, pricing & order status updates' },
      ],
    },
    sections: [
      {
        heading: 'Preventing Checkout Drop-Off on Mobile',
        paragraphs: [
          'Over three-quarters of Indian D2C browsing happens on phones. Avoid forcing mandatory account creation before checkout—guest checkout with phone/OTP verification and instant UPI intent cuts abandonment noticeably.',
        ],
      },
      {
        heading: 'Custom Storefront vs Shopify',
        paragraphs: [
          'Shopify shines for instant plugin-driven retail if you are happy with monthly platform fees + app costs. Custom React/Next.js storefronts shine for Kanpur exporters, B2B wholesale catalogs, or brands needing zero recurring transaction markups.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I start with WhatsApp checkout before full payment gateway KYC?',
        answer:
          'Yes. Many emerging local brands launch with a catalog + WhatsApp order confirmation while completing GST/Razorpay onboarding, then turn on online checkout seamlessly.',
      },
      {
        question: 'Are payment gateway transaction fees separate from build cost?',
        answer:
          'Yes. Razorpay and similar gateways charge standard per-transaction MDR (typically ~2% on cards/netbanking; UPI varies by provider policy), billed directly inside your merchant account.',
      },
    ],
    relatedSlugs: ['whatsapp-ordering-website-vs-zomato', 'website-cost-calculator-guide-india'],
    proofLinks: [
      { label: 'E-Commerce Website Kanpur', href: '/services/ecommerce-website-kanpur' },
      { label: 'Craft Stock Manager Demo', href: '/projects/craftstockmanager' },
    ],
    ctaLabel: 'Explore E-Commerce Store Builds',
    ctaHref: '/services/ecommerce-website-kanpur',
  },
];
