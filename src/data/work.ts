export interface WorkCaseStudy {
  slug: string;
  title: string;
  headline: string;
  category: string;
  location: string;
  status:
    | 'Delivered Client Website'
    | 'Delivered Brand & Web Architecture Case Study'
    | 'Client Concept'
    | 'Prototype';
  statusNote: string;
  metaTitle: string;
  metaDescription: string;
  liveUrl?: string;
  liveUrlVerified: boolean;
  thumbnail?: string;
  thumbnailAlt?: string;
  problem: string;
  architecture: string[];
  seoAndPerformance: string[];
  outcomes: string[];
  techStack: string[];
  relatedServiceSlug: string;
}

export const workCaseStudies: WorkCaseStudy[] = [
  {
    slug: 'sgmic-kanpur',
    title: 'Saraswati Gyan Mandir Inter College (SGMIC)',
    headline: 'Bilingual Institutional Web Portal & Local SEO for an Azad Nagar, Kanpur School',
    category: 'Education & Institutional Web',
    location: 'Azad Nagar, Kanpur, Uttar Pradesh',
    status: 'Delivered Client Website',
    statusNote: 'Live Production Website',
    metaTitle: 'SGMIC Kanpur Case Study | Institutional Website',
    metaDescription:
      'How Kavya Agrawal built the bilingual English/Hindi web portal for Saraswati Gyan Mandir Inter College in Azad Nagar, Kanpur with admissions guidance.',
    liveUrl: 'https://sgmic.in/',
    liveUrlVerified: true,
    thumbnail: '/og/clients.jpg',
    thumbnailAlt: 'Saraswati Gyan Mandir Inter College Kanpur website case study preview',
    problem:
      'Parents and students in Azad Nagar, Kanpur needed a mobile-friendly way to check admissions requirements (Classes PG to 12th), lab facilities, school leadership, and contact details in both English and Hindi without digging through outdated notices or broken mobile layouts.',
    architecture: [
      'Lightweight HTML, CSS, and JavaScript frontend built for fast loading on standard mobile data connections.',
      'Dual-language English and Hindi switcher across core informational and admission pages.',
      'Structured 3-step admission guide (Application, Assessment, Confirmation) with document checklists.',
      'Inquiry handling wired via Web3Forms so admission queries arrive reliably without maintaining a custom mail server.',
    ],
    seoAndPerformance: [
      'Clean semantic heading hierarchy and Kanpur-specific institutional metadata covering Azad Nagar and classes offered.',
      'Responsive facility pages showcasing Computer Labs, Science Labs (Physics, Chemistry, Biology), Library, and AV Learning Rooms.',
      'Accessible typography, clear mobile tap targets, and direct phone/location visibility for local parent searches.',
    ],
    outcomes: [
      'Established a central digital portal (sgmic.in) representing the school since 1968.',
      'Made admission procedures, faculty info, and facility details accessible to both Hindi- and English-reading families.',
      'Delivered as a zero-bloat static build without heavy CMS plugin maintenance overhead.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Web3Forms', 'Local SEO'],
    relatedServiceSlug: 'school-coaching-website-kanpur',
  },
  {
    slug: 'rk-tourist-bus',
    title: 'RK Tourist Bus Service',
    headline: 'Travel & Group Bus Booking Web Architecture for Kanpur Operators',
    category: 'Travel & Local Transport',
    location: 'Kanpur, Uttar Pradesh',
    status: 'Delivered Brand & Web Architecture Case Study',
    statusNote: 'Brand & Web Architecture Case Study',
    metaTitle: 'RK Tourist Bus Service — Travel Web Case Study',
    metaDescription:
      'Brand and web architecture case study for RK Tourist Bus Service in Kanpur covering fleet discovery, route pages, and WhatsApp booking inquiries.',
    liveUrlVerified: false,
    thumbnail: '/og/service-website-kanpur.jpg',
    thumbnailAlt: 'Travel and tourist bus booking website architecture preview for Kanpur',
    problem:
      'Local tourist bus and group-travel operators in Kanpur often rely exclusively on directory listings and phone calls. Prospective wedding, school-trip, and outstation customers want to see bus seating options, AC/non-AC categories, and request a fare quote quickly on mobile.',
    architecture: [
      'Mobile-first fleet catalog layout grouping bus options by seating capacity and comfort tier.',
      'Direct call and pre-filled WhatsApp booking inquiry flow capturing pickup date, route, and passenger count.',
      'Clear route and service-area sections highlighting Kanpur outstation, pilgrimage, wedding, and corporate charter requests.',
    ],
    seoAndPerformance: [
      'Structured local transport service pages designed around Kanpur charter and outstation travel queries.',
      'Lightweight responsive assets and streamlined navigation tailored for urgent mobile inquiries.',
      'Clean heading hierarchy and local contact prominence built to convert browsing visitors into direct charter calls.',
    ],
    outcomes: [
      'Replaces slow multi-step booking forms with a clear fleet showcase and instant WhatsApp coordination.',
      'Provides a maintainable local-SEO foundation ready to scale across seasonal wedding, pilgrimage, and school-trip charter routes.',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Booking Flow', 'Local SEO'],
    relatedServiceSlug: 'business-website-kanpur',
  },
  {
    slug: 'vectorcyb',
    title: 'VectorCyb',
    headline: 'B2B SaaS Product Strategy & Attack Surface Management Case Study',
    category: 'Cybersecurity & B2B SaaS',
    location: 'Remote / India',
    status: 'Prototype',
    statusNote: 'Concept / Prototype SaaS Application',
    metaTitle: 'VectorCyb B2B SaaS Case Study | Product Architecture',
    metaDescription:
      'Business problem, multi-tenant UX architecture, and product positioning case study for VectorCyb, a Next.js cybersecurity SaaS prototype.',
    liveUrl: 'https://vectorcyb.vercel.app/',
    liveUrlVerified: true,
    thumbnail: '/og/projects.jpg',
    thumbnailAlt: 'VectorCyb SaaS platform architecture preview',
    problem:
      'Modern SaaS engineering teams need a unified way to surface exposed endpoints, anomalous telemetry, and security posture findings without juggling disconnected dashboards or brittle regex rules.',
    architecture: [
      'Next.js App Router frontend with modular dashboard views, clean typography, and strict TypeScript contracts.',
      'Backend design centered on Python FastAPI, PostgreSQL for structured asset/tenant state, and Qdrant vector storage for semantic similarity lookups.',
      'Multi-tenant architecture pattern separating workspace data boundaries cleanly.',
    ],
    seoAndPerformance: [
      'Server-friendly route structure and crisp visual hierarchy communicating technical value clearly.',
      'Modular UI components built to avoid layout shifts and keep dashboard interactions responsive.',
    ],
    outcomes: [
      'Live deployed prototype showcasing end-to-end B2B SaaS UI architecture and positioning.',
      'Honestly labeled as a Concept / Prototype — no fabricated enterprise customer numbers or SLA claims.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Qdrant'],
    relatedServiceSlug: 'nextjs-saas-developer-india',
  },
  {
    slug: 'zaikewala',
    title: 'ZaikeWala — Taste That Speaks',
    headline: 'Local Food Brand & WhatsApp Ordering Web Experience for Kalyanpur, Kanpur',
    category: 'Food & Local Brand',
    location: 'Kalyanpur, Kanpur, Uttar Pradesh',
    status: 'Client Concept',
    statusNote: 'Live Client Concept (unlaunched with business)',
    metaTitle: 'ZaikeWala Case Study | Kanpur Food Brand Website',
    metaDescription:
      'How Kavya Agrawal built ZaikeWala, a Kalyanpur, Kanpur restaurant concept website with swipeable dishes, live open/closed hours, and WhatsApp cart handoff.',
    liveUrl: 'https://zaikewala-one.vercel.app/',
    liveUrlVerified: true,
    thumbnail: '/concepts/zaikewala.webp',
    thumbnailAlt: 'ZaikeWala Kalyanpur Kanpur restaurant concept website screenshot',
    problem:
      'Independent kitchens in Kalyanpur, Kanpur lose high margins to third-party aggregator commissions and struggle to stand out on mobile search. Customers want to see signature dishes, check whether the kitchen is open right now, and place a direct order without creating another app account.',
    architecture: [
      'React and Vite frontend tuned for smooth mobile browsing and swipeable signature dish cards.',
      'Business-hours utility displaying live Open / Closed status based on local IST schedule.',
      'Cart state with one-tap WhatsApp order handoff and optional GPS address fill for faster checkout.',
      'Animated charcoal-tandoor intro loader kept lightweight and respectful of reduced-motion preferences.',
    ],
    seoAndPerformance: [
      'Structured local metadata targeting Kalyanpur, Kanpur handi chicken, biryani, and charcoal dish searches.',
      'Optimized image assets and zero third-party ordering widget bloat.',
      'Note: Phone numbers, WhatsApp numbers, and private customer reviews from the live demo are intentionally excluded from this portfolio.',
    ],
    outcomes: [
      'Demonstrates a practical commission-free ordering flow tailored for Kanpur restaurants and cloud kitchens.',
      'Shared publicly as a live Client Concept since the project did not proceed to commercial launch.',
    ],
    techStack: ['Vite', 'React', 'Tailwind CSS', 'WhatsApp Ordering Flow', 'Local SEO'],
    relatedServiceSlug: 'ecommerce-website-kanpur',
  },
];

export function getWorkBySlug(slug: string): WorkCaseStudy | undefined {
  return workCaseStudies.find((item) => item.slug === slug);
}
