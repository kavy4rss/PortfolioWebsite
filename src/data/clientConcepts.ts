export type ClientConceptCategory =
  | 'Business'
  | 'Food & Beverage'
  | 'Consulting'
  | 'Events'
  | 'Portfolio / Agency';

export type ClientConceptStatus = 'Concept - not launched';
export type ProjectKind = 'showcase' | 'client-concept';

export interface ClientConcept {
  slug: string;
  title: string;
  kind?: ProjectKind;
  category: ClientConceptCategory;
  summary: string;
  description: string;
  liveUrl: string;
  thumbnail: string;
  thumbnailSrcSet: string;
  thumbnailAlt: string;
  tags: string[];
  highlights: string[];
  status: ClientConceptStatus;
  featuredProjectSlug?: string;
}

export const clientConceptCategories: Array<'All' | ClientConceptCategory> = [
  'All',
  'Business',
  'Food & Beverage',
  'Consulting',
  'Events',
  'Portfolio / Agency',
];

export const clientConcepts: ClientConcept[] = [
  {
    slug: 'the-milkshake-co',
    title: 'The Milkshake Co. - Digital Flagship',
    category: 'Food & Beverage',
    summary:
      'Next.js digital flagship for a Kanpur milkshake store featuring a 3D cup centerpiece, drag-to-explore Crave Gallery, and direct-order promo flow.',
    description:
      'Designed and engineered as a bold digital flagship for a specialty milkshake store in Kanpur. Pairs high-contrast display typography and a 3D cup showcase with a drag-to-explore Crave Gallery, a Google Reviews marquee (4.6 rating), an "Order direct & save 15%" campaign strip, and quick menu, locate, and call actions.',
    liveUrl: 'https://milk-shake-lake.vercel.app/',
    thumbnail: '/concepts/the-milkshake-co.webp',
    thumbnailSrcSet:
      '/concepts/the-milkshake-co-640.webp 640w, /concepts/the-milkshake-co.webp 1200w',
    thumbnailAlt:
      'The Milkshake Co. Digital Flagship homepage featuring bold display typography and a 3D milkshake cup centerpiece',
    tags: ['Next.js', 'Framer Motion', 'Image optimisation', 'Interactive UI'],
    highlights: [
      'Drag-to-explore Crave Gallery showcasing signature blends',
      'Animated social proof marquee highlighting a 4.6 Google rating',
      'Order direct & save 15% promotional ribbon and quick action dock',
      'Optimised Next.js imagery paired with fluid Framer Motion transitions',
    ],
    status: 'Concept - not launched',
  },
  {
    slug: 'zaikewala',
    title: 'ZaikeWala - Taste That Speaks',
    category: 'Food & Beverage',
    summary:
      'Restaurant web app for a Kalyanpur, Kanpur kitchen with an animated charcoal-tandoor intro, live open/closed status, swipeable dishes, and WhatsApp cart handoff.',
    description:
      'Built for a Kalyanpur, Kanpur restaurant specializing in clay-pot handi and charcoal-tandoor dishes. Opens with an animated charcoal-tandoor intro loader with skip control, computes live open/closed status from operating hours, and offers swipeable signature dishes plus an interactive order tray with WhatsApp handoff, optional GPS address fill, and local search SEO.',
    liveUrl: 'https://zaikewala-one.vercel.app/',
    thumbnail: '/concepts/zaikewala.webp',
    thumbnailSrcSet:
      '/concepts/zaikewala-640.webp 640w, /concepts/zaikewala.webp 1200w',
    thumbnailAlt:
      'ZaikeWala restaurant web application showing live open status badge, hero messaging, and order actions',
    tags: ['Vite', 'React', 'WhatsApp ordering', 'Local SEO'],
    highlights: [
      'Animated charcoal-tandoor intro loader with instant skip control',
      'Live open/closed status badge derived from daily business hours',
      'Swipeable signature dishes and half/full portion menu tray',
      'Pre-filled WhatsApp order handoff with GPS address fill and local SEO',
    ],
    status: 'Concept - not launched',
  },
  {
    slug: 'success-corridor',
    title: 'Success Corridor - Empowering the Soul',
    category: 'Consulting',
    summary:
      'Multi-page corporate and personality consulting site with dedicated routes for Sustainable Education, Social Surveys, Business Consulting, and Contact.',
    description:
      'An editorial corporate and personality consulting platform built with Next.js. Combines full-bleed advisory imagery, frosted glass hero cards, and crisp typographic hierarchy across dedicated pages for Sustainable Education, Social Surveys, Business Consulting, About Us, and Contact.',
    liveUrl: 'https://successcorridor.vercel.app/',
    thumbnail: '/concepts/success-corridor.webp',
    thumbnailSrcSet:
      '/concepts/success-corridor-640.webp 640w, /concepts/success-corridor.webp 1200w',
    thumbnailAlt:
      'Success Corridor corporate and personality consulting site showing a glassmorphic Business Consulting hero card',
    tags: ['Next.js', 'Editorial UI', 'Typography', 'Multi-page'],
    highlights: [
      'Dedicated routes for Sustainable Education, Social Surveys, and Consulting',
      'Editorial hero carousel with glassmorphic overlay cards and gold accents',
      'Structured navigation with dropdown submenus and clear typography',
      'Complete Contact, Privacy Policy, and Terms of Service architecture',
    ],
    status: 'Concept - not launched',
  },
  {
    slug: 'funnelfixpro',
    title: 'Funnel Fix Pro - Revenue Infrastructure',
    category: 'Business',
    summary:
      'AI lead-to-cash automation showcase for B2B service businesses promising sub-60s lead response, automated qualification, and 48-hour deployment.',
    description:
      'B2B revenue infrastructure showcase illustrating automated lead capture, qualification, and follow-up for service businesses—combining a 5-phase implementation breakdown with interactive conversion-leak diagnostics.',
    liveUrl: 'https://funnelfixpro.vercel.app/',
    thumbnail: '/concepts/funnelfixpro.webp',
    thumbnailSrcSet:
      '/concepts/funnelfixpro-640.webp 640w, /concepts/funnelfixpro.webp 1200w',
    thumbnailAlt:
      'Funnel Fix Pro revenue infrastructure landing page showcasing AI lead-to-cash automation hero and audit CTA',
    tags: ['React 18', 'TypeScript', 'Framer Motion', 'Lead Automation'],
    highlights: [
      'Sub-60s instant AI lead response and 24/7 follow-up positioning',
      'Revenue-leak breakdown covering slow response, unqualified calls, and CRM gaps',
      '4-pillar solution grid: Instant Response, Smart Filter, Recovery, and Control',
      '5-phase deployment roadmap built around a 48-hour installation timeline',
    ],
    status: 'Concept - not launched',
    featuredProjectSlug: 'funnelfixpro',
  },
  {
    slug: 'vyoamax',
    title: 'Vyoamax',
    category: 'Events',
    summary:
      'Experiential event and influencer marketing portal featuring a 12-service catalog, Trending Reels gallery, and instant artist/partner certificate verification.',
    description:
      'High-impact portal for an event management and influencer marketing brand—pairing a cinematic showreel hero, 12-service event catalog, and Trending Reels showcase with a self-serve Certificate Verification portal.',
    liveUrl: 'https://vyoamax.vercel.app/',
    thumbnail: '/concepts/vyoamax.webp',
    thumbnailSrcSet:
      '/concepts/vyoamax-640.webp 640w, /concepts/vyoamax.webp 1200w',
    thumbnailAlt:
      'Vyoamax experiential event and marketing agency portal featuring purple-and-gold chandelier event stage hero',
    tags: ['Vite', 'React 18', 'Framer Motion', 'Certificate Portal'],
    highlights: [
      'Cinematic event agency hero with showreel and inquiry CTAs',
      '12-card service grid spanning influencer campaigns to corporate events',
      'Partner/event marquee and Trending Reels viral content showcase',
      'Interactive Certificate Portal for validating partner and artist serials',
    ],
    status: 'Concept - not launched',
    featuredProjectSlug: 'vyoamax',
  },
  {
    slug: 'kworkz-3d-portfolio',
    title: 'Kworkz 3D Portfolio',
    category: 'Portfolio / Agency',
    summary:
      'Immersive 3D developer portfolio powered by Three.js and React Three Fiber with interactive wireframe geometry, skills telemetry, and a code-editor bio.',
    description:
      'An interactive 3D developer and agency portfolio built with React and Three.js / React Three Fiber. Features real-time wireframe spheres and floating particle fields in the hero, section-snap scroll indicators, project demos, animated proficiency bars across frontend/backend/DevOps, and a TypeScript class-style About section.',
    liveUrl: 'https://portfoliowebsite3d.vercel.app/',
    thumbnail: '/concepts/kworkz-3d-portfolio.webp',
    thumbnailSrcSet:
      '/concepts/kworkz-3d-portfolio-640.webp 640w, /concepts/kworkz-3d-portfolio.webp 1200w',
    thumbnailAlt:
      'Kworkz 3D Portfolio hero showing interactive Three.js wireframe spheres and green-blue gradient headline',
    tags: ['React', 'Three.js / R3F', 'GSAP', 'Interactive 3D'],
    highlights: [
      'Real-time Three.js / React Three Fiber wireframe spheres and particles',
      'Vertical section progress indicator with smooth scroll navigation',
      'Interactive DEVELOPER.TS code-editor bio and skill proficiency bars',
      'Featured work showcase paired with direct contact workflow',
    ],
    status: 'Concept - not launched',
  },
];
