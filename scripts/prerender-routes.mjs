import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');

function loadModule(relPath) {
  const absPath = path.join(ROOT_DIR, relPath);
  const res = buildSync({
    entryPoints: [absPath],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = res.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

// Explicit committed lastmod dates so sitemap.xml stays accurate on Netlify
// shallow git clones (git clone --depth=1) and fresh checkouts where git log / mtime
// would otherwise collapse every URL to the build date.
const ROUTE_LASTMOD = {
  '/': '2026-12-23',
  '/about': '2026-12-28',
  '/projects': '2027-01-02',
  '/client-concepts': '2026-12-23',
  '/clients': '2026-12-23',
  '/contact': '2026-12-28',
  '/privacy-policy': '2026-12-23',
  '/terms-of-service': '2026-12-23',
  '/services/website-development-kanpur': '2026-12-23',
  '/services/app-development-kanpur': '2026-12-23',
  '/services/saas-development': '2026-12-23',
  '/services/ecommerce-website-kanpur': '2026-12-27',
  '/services/android-ios-app-kanpur': '2026-12-27',
  '/services/app-developer-uttar-pradesh': '2026-12-27',
  '/services/school-coaching-app-kanpur': '2026-12-27',
  '/services/custom-software-kanpur': '2026-12-27',
  '/services/b2b-saas-development-uttar-pradesh': '2026-12-27',
  '/services/crm-erp-development-kanpur': '2026-12-27',
  '/web-developer-kanpur': '2026-12-28',
  '/app-developer-kanpur': '2026-12-28',
  '/saas-software-kanpur': '2026-12-28',
  '/graphic-designer-kanpur': '2026-12-28',
  '/work/sgmic-kanpur': '2026-12-27',
  '/work/rk-tourist-bus': '2026-12-27',
  '/work/vectorcyb': '2026-12-27',
  '/work/zaikewala': '2026-12-27',
  '/blog': '2026-12-28',
  '/blog/website-development-cost-kanpur': '2026-12-27',
  '/blog/nextjs-vs-wordpress-kanpur': '2026-12-27',
  '/blog/kanpur-google-maps-ranking-guide': '2026-12-27',
  '/blog/mobile-app-development-cost-kanpur-up': '2026-12-27',
  '/blog/react-native-vs-flutter-vs-native-kanpur': '2026-12-27',
  '/blog/custom-software-saas-cost-kanpur-up': '2026-12-27',
  '/blog/custom-software-vs-off-the-shelf-kanpur': '2026-12-27',
  '/blog/graphic-design-ai-design-cost-kanpur-up': '2026-12-27',
  '/projects/vectorcyb': '2026-12-23',
  '/projects/freelancer-crm': '2026-12-19',
  '/projects/signal-scout': '2026-12-23',
  '/projects/funnelfixpro': '2026-12-23',
  '/projects/craftstockmanager': '2026-12-19',
  '/projects/aarogyacare': '2026-12-30',
  '/projects/aurelia-academy': '2027-01-02',
  '/projects/vyoamax': '2026-12-23',
  '/projects/safeguard': '2026-12-23',
  '/projects/karma-navigator': '2026-12-23',
};

function getLastModDate(routePath) {
  return ROUTE_LASTMOD[routePath] || '2026-12-23';
}

const { SITE_URL, EMAIL, PHONE_DISPLAY, OG_IMAGES } = await loadModule('src/seo.config.js');
const { projects } = await loadModule('src/data/projects.js');
const {
  blogPostingSchema,
  breadcrumbSchema,
  clientConceptsCollectionSchema,
  faqSchema,
  hubServiceSchema,
  personSchema,
  professionalServiceSchema,
  projectItemListSchema,
  serviceSchema,
  softwareApplicationSchema,
  organizationSchema,
  workCaseStudySchema,
} = await loadModule('src/lib/schema.js');
const { services } = await loadModule('src/data/services.ts');
const { clientConcepts } = await loadModule('src/data/clientConcepts.ts');
const { workCaseStudies } = await loadModule('src/data/work.ts');
const { blogPosts } = await loadModule('src/data/blog.ts');
const { KANPUR_FAQS, KANPUR_LOCALITIES, KANPUR_PRICING_TIERS, KANPUR_CUSTOM_CALLOUT, MAINTENANCE_PLANS, PRICING_TRANSPARENCY } = await loadModule('src/data/kanpurHub.ts');
const {
  APP_PRICING_TIERS,
  APP_CUSTOM_CALLOUT,
  APP_COMPARISON_ROWS,
  APP_CATEGORIES,
  APP_BUILD_PROCESS,
  APP_RECURRING_COSTS,
  APP_TERMS,
  APP_KANPUR_LOCALITIES,
  UP_SERVICE_AREAS,
  APP_FAQS,
} = await loadModule('src/data/appDevHub.ts');
const {
  SAAS_PRICING_TIERS,
  SAAS_CUSTOM_CALLOUT,
  SAAS_COMPARISON_ROWS,
  SAAS_CATEGORIES,
  SAAS_SECURITY_POINTS,
  SAAS_BUILD_PROCESS,
  SAAS_RECURRING_COSTS,
  SAAS_TERMS,
  KANPUR_INDUSTRIAL_ZONES,
  UP_SOFTWARE_CITIES,
  SAAS_FAQS,
} = await loadModule('src/data/saasHub.ts');
const {
  DESIGN_PRICING_TIERS,
  DESIGN_CUSTOM_CALLOUT,
  DESIGN_COMPARISON_ROWS,
  DESIGN_CATEGORIES,
  DESIGN_PROCESS,
  DESIGN_TERMS,
  DESIGN_RECURRING_PLANS,
  DESIGN_KANPUR_LOCALITIES,
  UP_DESIGN_CITIES,
  DESIGN_FAQS,
} = await loadModule('src/data/designHub.ts');

const showcaseProjects = projects.filter((p) => p.kind === 'showcase');
const conceptProjects = projects.filter((p) => p.kind !== 'showcase');

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMeta(html, attrName, attrVal, content) {
  const re = new RegExp(
    `<meta[^>]*${attrName}="${attrVal}"[^>]*>`,
    'i'
  );
  const tag = `<meta data-rh="true" ${attrName}="${attrVal}" content="${escHtml(content)}" />`;
  if (re.test(html)) {
    return html.replace(re, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

const navHtml = `
      <header>
        <nav aria-label="Main navigation">
          <a href="/" aria-label="Kavya Agrawal Home">Kavya Agrawal</a>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/web-developer-kanpur">Website Developer in Kanpur</a></li>
            <li><a href="/app-developer-kanpur">Application Developer in Kanpur</a></li>
            <li><a href="/saas-software-kanpur">Custom Software &amp; B2B SaaS</a></li>
            <li><a href="/graphic-designer-kanpur">AI &amp; Graphic Design</a></li>
            <li><a href="/services/ecommerce-website-kanpur">E-Commerce Website Kanpur</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/client-concepts">Client Concepts</a></li>
            <li><a href="/blog">Buyer Guides</a></li>
            <li><a href="/clients">Clients</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>`;

const footerHtml = `
      <footer>
        <p>&copy; 2026 Kavya Agrawal — Kalyanpur, Kanpur, Uttar Pradesh 208026, India. Phone: <a href="tel:+918467078545">${PHONE_DISPLAY}</a> | <a href="/contact">Contact Form</a></p>
        <nav aria-label="Footer navigation">
          <a href="/web-developer-kanpur">Website Developer in Kanpur</a> |
          <a href="/app-developer-kanpur">Application Developer in Kanpur</a> |
          <a href="/saas-software-kanpur">Custom Software &amp; B2B SaaS</a> |
          <a href="/graphic-designer-kanpur">AI &amp; Graphic Design (Kanpur &amp; UP)</a> |
          <a href="/services/ecommerce-website-kanpur">E-Commerce Website Kanpur</a> |
          <a href="/blog">Buyer Guides</a> |
          <a href="/projects">Projects</a> |
          <a href="/client-concepts">Client Concepts</a> |
          <a href="/clients">Clients</a> |
          <a href="/about">About</a> |
          <a href="/contact">Contact</a> |
          <a href="/privacy-policy">Privacy Policy</a> |
          <a href="/terms-of-service">Terms of Service</a> |
          <a href="/sitemap.xml">XML Sitemap</a> |
          <a href="/llms.txt">llms.txt</a>
        </nav>
      </footer>`;

function buildRouteDocument(baseHtml, routeConfig) {
  const {
    routePath,
    title,
    description,
    ogType = 'website',
    ogImage = OG_IMAGES.home.url,
    ogImageAlt = OG_IMAGES.home.alt,
    schemas = [],
    mainHtml,
  } = routeConfig;

  const canonical = `${SITE_URL}${routePath}`;
  const jsonLdScripts = schemas
    .map((s) => `    <script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n');

  let html = baseHtml;

  // Head title & canonical
  html = html.replace(
    /<title[^>]*>[\s\S]*?<\/title>/,
    `<title data-rh="true">${escHtml(title)}</title>`
  );
  html = html.replace(
    /<link[^>]*rel="canonical"[^>]*>/i,
    `<link data-rh="true" rel="canonical" href="${escHtml(canonical)}" />`
  );

  // Meta tags
  html = replaceMeta(html, 'name', 'description', description);
  html = replaceMeta(html, 'property', 'og:type', ogType);
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'property', 'og:title', title);
  html = replaceMeta(html, 'property', 'og:description', description);
  html = replaceMeta(html, 'property', 'og:image', ogImage);
  html = replaceMeta(html, 'property', 'og:image:alt', ogImageAlt);
  html = replaceMeta(html, 'name', 'twitter:title', title);
  html = replaceMeta(html, 'name', 'twitter:description', description);
  html = replaceMeta(html, 'name', 'twitter:image', ogImage);
  html = replaceMeta(html, 'name', 'twitter:image:alt', ogImageAlt);

  // Replace static homepage JSON-LD block with route-specific JSON-LD
  const jsonLdRe = /<!-- ── JSON-LD: Unified Master Knowledge Graph[\s\S]*?<\/script>/;
  if (!jsonLdRe.test(html)) {
    throw new Error(`Failed to locate homepage JSON-LD block when building ${routePath}`);
  }
  html = html.replace(
    jsonLdRe,
    `<!-- ── JSON-LD: Route-Specific Structured Data ────────────── -->\n${jsonLdScripts}`
  );

  // Replace <div id="root">...</div> cleanly up to </body>
  const rootStart = html.indexOf('<div id="root">');
  const bodyEnd = html.lastIndexOf('</body>');
  if (rootStart === -1 || bodyEnd === -1 || bodyEnd <= rootStart) {
    throw new Error(`Failed to locate #root container when building ${routePath}`);
  }

  const newRoot = `<div id="root">${navHtml}\n      <main id="main-content">\n${mainHtml}\n      </main>${footerHtml}\n    </div>\n  `;
  html = html.slice(0, rootStart) + newRoot + html.slice(bodyEnd);

  return html;
}

let baseHtml = fs.readFileSync(DIST_INDEX, 'utf-8');

// Allow one-env-var domain migration via VITE_SITE_URL (defaults to https://kavyagrawal.vercel.app)
const DEFAULT_SITE_URL = 'https://kavyagrawal.vercel.app';
if (SITE_URL !== DEFAULT_SITE_URL) {
  baseHtml = baseHtml.split(DEFAULT_SITE_URL).join(SITE_URL);
}

// Inline main stylesheet (~8.8 kB gzip) to eliminate render-blocking CSS request with zero FOUC/CLS
const cssLinkMatch = baseHtml.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/i);
if (cssLinkMatch) {
  const cssFilePath = path.join(DIST_DIR, cssLinkMatch[1].replace(/^\/+/, ''));
  if (fs.existsSync(cssFilePath)) {
    const cssContent = fs.readFileSync(cssFilePath, 'utf-8');
    baseHtml = baseHtml.replace(cssLinkMatch[0], `<style data-inlined="true">${cssContent}</style>`);
  }
}

// Inject responsive LCP hero portrait preload into dist/index.html only (so sub-routes don't waste bandwidth)
const assetsDir = path.join(DIST_DIR, 'assets');
let homeHtml = baseHtml;
if (fs.existsSync(assetsDir)) {
  const assetFiles = fs.readdirSync(assetsDir);
  const p256 = assetFiles.find((f) => /^IMG_9062-256-.*\.webp$/.test(f));
  const p320 = assetFiles.find((f) => /^IMG_9062-320-.*\.webp$/.test(f));
  const p512 = assetFiles.find((f) => /^IMG_9062-512-.*\.webp$/.test(f));
  if (p256 && p320 && p512) {
    const preloadTag = `    <link rel="preload" as="image" type="image/webp" imagesrcset="/assets/${p256} 256w, /assets/${p320} 320w, /assets/${p512} 512w" imagesizes="(max-width: 639px) 256px, 320px" fetchpriority="high" />`;
    homeHtml = homeHtml.replace('</head>', `${preloadTag}\n  </head>`);
  }
}
fs.writeFileSync(DIST_INDEX, homeHtml, 'utf-8');

const homeH1Match = baseHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
const homeH1Text = homeH1Match ? homeH1Match[1].replace(/<[^>]+>/g, '').trim() : '';

const routeConfigs = [
  {
    routePath: '/about',
    title: 'About Kavya Agrawal | Website & Software Developer Kanpur',
    description:
      'Meet Kavya Agrawal, a website, software, and Flutter app developer in Kanpur building React, Next.js, and B2B SaaS products for local and global teams.',
    ogType: 'profile',
    ogImage: OG_IMAGES.about.url,
    ogImageAlt: OG_IMAGES.about.alt,
    priority: '0.8',
    changefreq: 'monthly',
    sources: ['src/pages/About.jsx', 'src/data/education.js'],
    schemas: [
      personSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'About', url: `${SITE_URL}/about` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Hey, I&apos;m Kavya Agrawal</h1>
          <p>I am Kavya Agrawal, a website, software, and B2B SaaS developer based in Kanpur, Uttar Pradesh, India. I turn complex business ideas into fast, maintainable digital products—ranging from local school and hospitality portals in Kanpur to SaaS prototypes and Flutter mobile applications.</p>
          <ul>
            <li><strong>Performance:</strong> Lean bundles, responsive images, and clean Core Web Vitals practices.</li>
            <li><strong>Clean maintainability:</strong> Typed TypeScript and modular architecture.</li>
            <li><strong>Practical usability:</strong> Clear lead capture, accessible interfaces, and reliable workflows.</li>
          </ul>
          <h2>Selected Experience &amp; Creative Work</h2>
          <p>Across client engagements and personal work, I have delivered the official dual-language portal for Saraswati Gyan Mandir Inter College (SGMIC) in Kanpur, designed live client concept sites for local food, consulting, and event brands, built showcase demos such as FreelanceCRM and Craft Stock Manager, and developed Flutter and AI concepts using Google Gemini and FastAPI.</p>
          <p>Whether you are a Kanpur business owner seeking a reliable website or mobile app developer nearby, or a startup founder looking for a remote technical partner, you receive full source-code ownership, transparent milestones, and direct collaboration. Outside software engineering, I enjoy street photography, video editing, gaming, and graphic design.</p>
          <h2>Education</h2>
          <ul>
            <li><strong>SGM International School</strong> (2020 – Present): Class 5th to Present — Commerce stream with Computer Science (India).</li>
            <li><strong>Woodbine Gardenia School</strong> (2013 – 2020): PG to Class 4th (India).</li>
          </ul>
          <p><a href="/web-developer-kanpur">Website Developer in Kanpur</a> | <a href="/app-developer-kanpur">Application Developer in Kanpur &amp; UP</a> | <a href="/saas-software-kanpur">Custom Software &amp; B2B SaaS</a> | <a href="/graphic-designer-kanpur">AI &amp; Graphic Design</a> | <a href="/contact">Contact Kavya Agrawal</a> | <a href="/resume.pdf">Resume (PDF)</a></p>
        </section>`,
  },
  {
    routePath: '/projects',
    title: 'Projects | SaaS & Web App Showcases — Kavya Agrawal',
    description:
      'Explore live showcase web apps built by Kavya Agrawal in Kanpur—FreelanceCRM, Craft Stock Manager, AarogyaCare, and Aurelia Modern Academy.',
    ogImage: OG_IMAGES.projects.url,
    ogImageAlt: OG_IMAGES.projects.alt,
    priority: '0.9',
    changefreq: 'weekly',
    sources: ['src/pages/Projects.jsx', 'src/data/projects.js'],
    schemas: [
      projectItemListSchema(showcaseProjects, `${SITE_URL}/projects#project-list`),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Projects', url: `${SITE_URL}/projects` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>My Projects</h1>
          <p>Live showcase web apps engineered with React, TypeScript, and modern browser workflows by Kavya Agrawal in Kanpur.</p>
          ${showcaseProjects
            .map(
              (p) => `
          <article>
            <h2><a href="/projects/${escHtml(p.slug)}">${escHtml(p.title)}</a></h2>
            <p><strong>Status:</strong> ${escHtml(p.demoLabel || p.status || 'Showcase')} | <strong>Category:</strong> ${escHtml(p.category)}</p>
            ${
              p.thumbnail
                ? `<img src="${escHtml(p.thumbnail)}" alt="${escHtml(p.thumbnailAlt || p.title)}" width="1200" height="750" loading="lazy" decoding="async" />`
                : ''
            }
            <p>${escHtml(p.description || p.tagline)}</p>
            <p>Tech: ${escHtml(p.tech.join(', '))}</p>
            <p><a href="${escHtml(p.liveUrl)}" rel="noopener noreferrer">Live Preview</a> | <a href="/projects/${escHtml(p.slug)}">Project Details</a></p>
          </article>`
            )
            .join('\n')}
          <p>Looking for work built for real businesses? <a href="/client-concepts">See Client Concepts</a>.</p>
        </section>
        <section>
          <h2>Concepts &amp; prototypes</h2>
          <p>Additional architecture explorations, interactive demos, unlaunched client concepts, and upcoming builds documented as project notes.</p>
          ${conceptProjects
            .map(
              (p) => `
          <article>
            <h3><a href="/projects/${escHtml(p.slug)}">${escHtml(p.title)}</a></h3>
            <p><strong>Status:</strong> ${escHtml(p.demoLabel || (p.comingSoon ? 'Coming Soon' : 'Concept'))} | <strong>Category:</strong> ${escHtml(p.category)}</p>
            <p>${escHtml(p.tagline)}</p>
            <p><a href="/projects/${escHtml(p.slug)}">Read project notes</a></p>
          </article>`
            )
            .join('\n')}
        </section>`,
  },
  {
    routePath: '/client-concepts',
    title: 'Client Concepts | Live Business Sites — Kavya Agrawal',
    description:
      'Browse 6 live business websites and web app concepts designed and built by Kavya Agrawal across food, consulting, events, SaaS, and 3D portfolios.',
    ogImage: OG_IMAGES.clientConcepts.url,
    ogImageAlt: OG_IMAGES.clientConcepts.alt,
    priority: '0.85',
    changefreq: 'monthly',
    sources: ['src/pages/ClientConcepts.tsx', 'src/data/clientConcepts.ts'],
    schemas: [
      clientConceptsCollectionSchema(clientConcepts),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Projects', url: `${SITE_URL}/projects` },
        { name: 'Client Concepts', url: `${SITE_URL}/client-concepts` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Client Concepts</h1>
          <p>Websites and apps designed and built for real businesses. The projects did not move forward with the client, so they are shared here as live portfolio work.</p>
          ${clientConcepts
            .map(
              (c) => `
          <article>
            <h2>${escHtml(c.title)}</h2>
            <p><strong>Category:</strong> ${escHtml(c.category)} | <strong>Status:</strong> ${escHtml(c.status)}</p>
            <img src="${escHtml(c.thumbnail)}" alt="${escHtml(c.thumbnailAlt)}" width="1200" height="750" loading="lazy" decoding="async" />
            <p>${escHtml(c.description)}</p>
            <p>Tags: ${escHtml(c.tags.join(', '))}</p>
            <p><a href="${escHtml(c.liveUrl)}" rel="noopener noreferrer">Live Preview</a>${
                c.featuredProjectSlug
                  ? ` | <a href="/projects/${escHtml(c.featuredProjectSlug)}">Project Overview</a>`
                  : ''
              }</p>
          </article>`
            )
            .join('\n')}
          <p>Want a site like one of these for your business? <a href="/contact">Start a Project</a>.</p>
        </section>`,
  },
  {
    routePath: '/clients',
    title: 'Clients & Case Studies | Kanpur — Kavya Agrawal',
    description:
      'Explore client websites and school portals delivered by Kavya Agrawal in Kanpur, including Saraswati Gyan Mandir Inter College (SGMIC) and local brands.',
    ogImage: OG_IMAGES.clients.url,
    ogImageAlt: OG_IMAGES.clients.alt,
    priority: '0.8',
    changefreq: 'monthly',
    sources: ['src/pages/Clients.jsx'],
    schemas: [
      professionalServiceSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Clients', url: `${SITE_URL}/clients` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Empowering Visionary Organizations</h1>
          <p>Partnering with schools, businesses, and organizations to build fast, accessible web portals, modern digital experiences, and practical user workflows.</p>
          <article>
            <h2>Saraswati Gyan Mandir Inter College (SGMIC), Kanpur</h2>
            <p>SGMIC is an educational institution in Azad Nagar, Kanpur dedicated to Bharatiya values, moral excellence, and academic distinction since 1968 (Classes PG to 12th). I designed and developed their modern bilingual website (<a href="https://sgmic.in/" rel="noopener noreferrer">sgmic.in</a>) and educational portal (<a href="https://sgmic.edu.in/" rel="noopener noreferrer">sgmic.edu.in</a>).</p>
            <ul>
              <li><strong>Dual-Language Architecture:</strong> Seamless English and Hindi language switcher for accessible communication across students and parents.</li>
              <li><strong>Academic &amp; Admission Portal:</strong> Structured 3-step admission guide (Application, Assessment, Confirmation) for Classes PG to 12th with document checklists.</li>
              <li><strong>Digital Facilities Showcase:</strong> Virtual overview of Computer Labs, Science Labs (Physics, Chemistry, Biology), Library, and AV Learning Rooms.</li>
              <li><strong>Leadership &amp; Faculty Hub:</strong> Dedicated pages presenting school leadership, values, and contact details.</li>
            </ul>
            <p><strong>Deliverables:</strong> School Website and Admissions Portal · <strong>Tech Stack:</strong> HTML, CSS, JavaScript, Web3Forms.</p>
          </article>
          <h2>The Client Partnership Process</h2>
          <ol>
            <li><strong>01 Discovery &amp; Vision Alignment:</strong> In-depth review of organization goals, target audience, and core brand values.</li>
            <li><strong>02 UI/UX Architecture:</strong> Crafting responsive layouts, accessible typography, and intuitive navigation flows.</li>
            <li><strong>03 Performance Build:</strong> Developing modular, lightweight web portals optimized for mobile devices and search visibility.</li>
            <li><strong>04 Launch &amp; Evolution:</strong> Domain setup, SSL security, search engine indexing, and ongoing technical support.</li>
          </ol>
          <p>Ready to discuss your organization&apos;s website or app? Call <a href="tel:+918467078545">${PHONE_DISPLAY}</a> or visit <a href="/contact">Contact Kavya Agrawal</a>.</p>
        </section>`,
  },
  {
    routePath: '/contact',
    title: 'Contact Kavya Agrawal | Hire Developer in Kanpur',
    description:
      'Hire Kavya Agrawal in Kanpur for website development, Flutter mobile apps, or B2B SaaS engineering. Call +91 84670 78545 or send a project brief.',
    ogImage: OG_IMAGES.contact.url,
    ogImageAlt: OG_IMAGES.contact.alt,
    priority: '0.85',
    changefreq: 'monthly',
    sources: ['src/pages/Contact.jsx', 'src/data/social.js'],
    schemas: [
      personSchema(),
      professionalServiceSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Contact', url: `${SITE_URL}/contact` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Let&apos;s Talk</h1>
          <p>Have a website, mobile app, or custom software project in mind? Reach out to Kavya Agrawal directly by phone, email, or the project inquiry form. I respond promptly and provide a clear project scope, timeline, and milestone plan.</p>
          <h2>Direct Contact Details</h2>
          <ul>
            <li><strong>Name:</strong> Kavya Agrawal</li>
            <li><strong>Phone:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a></li>
            <li><strong>Email:</strong> Available via the <a href="/contact">contact form</a> (protected from scrapers)</li>
            <li><strong>Location:</strong> Kalyanpur, Kanpur, Uttar Pradesh 208026, India</li>
            <li><strong>Hours:</strong> Mon–Sat · 9:00 AM – 8:00 PM IST</li>
            <li><strong>Availability:</strong> Open to Kanpur local projects, freelance contracts, and full-time roles.</li>
          </ul>
          <h2>Kanpur &amp; Global Development Services</h2>
          <p>Based in Kanpur, Uttar Pradesh, I meet local business owners in person across Kanpur Nagar and collaborate remotely with startup teams worldwide. Every engagement includes transparent milestones, clean source-code ownership, and post-launch technical support.</p>
          <ul>
            <li><a href="/web-developer-kanpur">Website Developer in Kanpur</a> — Custom React, Next.js, and SEO-first business websites for local companies, schools, and restaurants.</li>
            <li><a href="/app-developer-kanpur">Application Developer in Kanpur &amp; UP</a> — Cross-platform React Native / Expo and Flutter Android &amp; iOS apps with Razorpay/UPI checkout.</li>
            <li><a href="/saas-software-kanpur">Custom Software &amp; B2B SaaS Development</a> — Multi-tenant web applications, ERPs, CRMs, FastAPI or Node.js backends, and PostgreSQL architecture.</li>
            <li><a href="/graphic-designer-kanpur">AI &amp; Graphic Design (Kanpur &amp; UP)</a> — Logos, brand kits, 300 DPI print posters, social packs, and bilingual creatives.</li>
            <li><a href="/services/ecommerce-website-kanpur">E-Commerce Website Kanpur</a> — Commission-free online stores with Razorpay/UPI &amp; WhatsApp ordering.</li>
          </ul>
          <h2>Project Inquiry Types</h2>
          <p>Common requests include full-stack web apps, SaaS platforms, Flutter mobile apps, payment gateway integrations, AI integrations, and technical consultations. Your submitted details are kept private and never shared.</p>
        </section>`,
  },
  {
    routePath: '/privacy-policy',
    title: 'Privacy Policy — Kavya Agrawal | Kanpur Web Developer',
    description:
      'Read how Kavya Agrawal handles contact form inquiries, technical data, and privacy protections on the portfolio website kavyagrawal.vercel.app.',
    ogImage: OG_IMAGES.privacy.url,
    ogImageAlt: OG_IMAGES.privacy.alt,
    priority: '0.3',
    changefreq: 'yearly',
    sources: ['src/pages/PrivacyPolicy.jsx'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Privacy Policy', url: `${SITE_URL}/privacy-policy` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 2026. Welcome to ${escHtml(SITE_URL)}, operated by Kavya Agrawal in Kanpur, Uttar Pradesh, India. This Privacy Policy explains how personal information is collected, used, and protected when you visit this portfolio website or submit an inquiry.</p>
          <h2>Information Collected</h2>
          <p>When you use the contact form, I collect only the details you choose to provide: your name (so I can address you personally), your email address (to reply to your inquiry), your selected project type, and your message content.</p>
          <h2>How Information Is Used</h2>
          <ul>
            <li>To respond to your project inquiries and consultation requests.</li>
            <li>I do not use your data for advertising, tracking, or lead resale.</li>
            <li>I never sell or rent your personal information to third parties.</li>
          </ul>
          <h2>Third-Party Services</h2>
          <p>Contact form submissions are processed via Web3Forms solely to deliver your message to my inbox. Font assets are loaded from Google Fonts and Fontshare CDNs, which may log standard request metadata such as your IP address.</p>
          <h2>Data Retention, Security &amp; Your Rights</h2>
          <p>All site traffic is served over HTTPS. Contact submissions are retained only as long as needed to respond to your inquiry. You may request access to or deletion of your submitted details at any time via the <a href="/contact">Contact page</a>.</p>
        </section>`,
  },
  {
    routePath: '/terms-of-service',
    title: 'Terms of Service — Kavya Agrawal | Kanpur Web Developer',
    description:
      'Terms of Service governing use of kavyagrawal.vercel.app, project demos, and software engineering consulting inquiries with Kavya Agrawal in Kanpur.',
    ogImage: OG_IMAGES.terms.url,
    ogImageAlt: OG_IMAGES.terms.alt,
    priority: '0.3',
    changefreq: 'yearly',
    sources: ['src/pages/TermsOfService.jsx'],
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Terms of Service', url: `${SITE_URL}/terms-of-service` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Terms of Service</h1>
          <p>Last updated: December 2026. By accessing ${escHtml(SITE_URL)}, operated by Kavya Agrawal in Kanpur, Uttar Pradesh, India, you agree to these Terms of Service covering site usage, portfolio demonstrations, and consulting inquiries.</p>
          <h2>Intellectual Property</h2>
          <p>All text, code snippets, designs, graphics, and portfolio presentations on this site belong to Kavya Agrawal unless stated otherwise. Personal, non-commercial sharing of links is welcome; commercial reproduction requires prior written permission.</p>
          <h2>Acceptable Use</h2>
          <ul>
            <li>Do not attempt unauthorized access to the site or its infrastructure.</li>
            <li>Do not submit false, misleading, or spam messages through the contact form.</li>
            <li>Do not disrupt or impair site availability beyond normal browsing and search indexing.</li>
          </ul>
          <h2>External Links &amp; Disclaimers</h2>
          <p>This site links to external services and live project demos. I am not responsible for the availability, content, or privacy practices of external sites. This website is provided as-is without express or implied warranties.</p>
          <h2>Governing Law &amp; Contact</h2>
          <p>These Terms are governed by the laws of India. Questions regarding these Terms can be sent via the <a href="/contact">Contact page</a>.</p>
        </section>`,
  },
];

// Dedicated Service pages (each with own intro, deliverables, process, relevant work, FAQ, contact CTA & NAP)
for (const svc of services) {
  const og = OG_IMAGES[svc.slug] || OG_IMAGES.home;
  routeConfigs.push({
    routePath: `/services/${svc.slug}`,
    title: svc.metaTitle,
    description: svc.metaDescription,
    ogImage: og.url,
    ogImageAlt: og.alt,
    priority: '0.95',
    changefreq: 'monthly',
    sources: ['src/pages/ServiceDetail.tsx', 'src/data/services.ts'],
    schemas: [
      serviceSchema(svc),
      professionalServiceSchema(/(app-|saas|software|crm-erp)/.test(svc.slug) ? '₹₹–₹₹₹' : '₹₹'),
      faqSchema(svc.faqs, `${SITE_URL}/services/${svc.slug}#faq`),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: svc.shortTitle, url: `${SITE_URL}/services/${svc.slug}` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>${escHtml(svc.h1)}</h1>
          <p>${escHtml(svc.leadSummary)}</p>
          <p><strong>Provider:</strong> Kavya Agrawal · <strong>Location:</strong> Kanpur, Uttar Pradesh, India · <strong>Phone:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a></p>
          <p><a href="/contact">Request Free Project Quote</a> | <a href="tel:+918467078545">Call ${PHONE_DISPLAY}</a></p>
        </section>
        <section>
          <h2>Why Engineering Quality Matters</h2>
          ${svc.overviewParagraphs.map((p) => `<p>${escHtml(p)}</p>`).join('\n          ')}
        </section>
        <section>
          <h2>What Is Included</h2>
          <ul>
            ${svc.deliverables.map((d) => `<li><strong>${escHtml(d.title)}:</strong> ${escHtml(d.detail)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Project Scopes &amp; Typical Timelines</h2>
          <table>
            <thead><tr><th>Scope Tier</th><th>Ideal For</th><th>Timeline</th><th>Core Deliverables</th></tr></thead>
            <tbody>
              ${svc.packages
                .map(
                  (pkg) =>
                    `<tr><td>${escHtml(pkg.tier)}</td><td>${escHtml(pkg.idealFor)}</td><td>${escHtml(pkg.timeline)}</td><td>${escHtml(pkg.highlights)}</td></tr>`
                )
                .join('\n              ')}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Development Process</h2>
          <ol>
            ${svc.processSteps.map((s) => `<li><strong>${escHtml(s.title)}:</strong> ${escHtml(s.detail)}</li>`).join('\n            ')}
          </ol>
        </section>
        <section>
          <h2>Relevant Work</h2>
          <ul>
            ${svc.proofLinks.map((pl) => `<li><a href="${escHtml(pl.to)}"><strong>${escHtml(pl.label)}</strong></a> — ${escHtml(pl.summary)}</li>`).join('\n            ')}
          </ul>
          <p><strong>Core Tech Stack:</strong> ${escHtml(svc.techStack.join(', '))}</p>
        </section>
        <section>
          <h2>${escHtml(svc.shortTitle)} — Frequently Asked Questions</h2>
          ${svc.faqs
            .map((f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`)
            .join('\n          ')}
        </section>
        <section>
          <h2>Related Services</h2>
          <ul>
            ${services
              .filter((other) => other.slug !== svc.slug)
              .map(
                (other) =>
                  `<li><a href="/services/${escHtml(other.slug)}"><strong>${escHtml(other.shortTitle)}</strong></a> — ${escHtml(other.leadSummary)}</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Start Your Project</h2>
          <p>Kavya Agrawal · Kalyanpur, Kanpur, Uttar Pradesh 208026 — Call <a href="tel:+918467078545">${PHONE_DISPLAY}</a> or <a href="/contact">send your project brief</a>.</p>
        </section>`,
  });
}

// Primary Local Money Page: /web-developer-kanpur
routeConfigs.push({
  routePath: '/web-developer-kanpur',
  title: 'Website Developer in Kanpur | Freelance Web Designer',
  description:
    'Hire Kavya Agrawal, a freelance website developer in Kalyanpur, Kanpur. Fast React/Next.js business sites, e-commerce, school portals & local SEO.',
  ogImage: OG_IMAGES['website-development-kanpur'].url,
  ogImageAlt: OG_IMAGES['website-development-kanpur'].alt,
  priority: '0.98',
  changefreq: 'weekly',
  sources: ['src/pages/WebDeveloperKanpur.tsx', 'src/data/kanpurHub.ts'],
  schemas: [
    professionalServiceSchema(),
    hubServiceSchema({
      path: '/web-developer-kanpur',
      name: 'Website Development in Kanpur',
      serviceType: 'Website Development & Local SEO',
      description:
        'Hire Kavya Agrawal, a freelance website developer in Kalyanpur, Kanpur. Fast React/Next.js business sites, e-commerce, school portals & local SEO.',
      areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
    }),
    faqSchema(KANPUR_FAQS, `${SITE_URL}/web-developer-kanpur#faq`),
    breadcrumbSchema([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Website Developer in Kanpur', url: `${SITE_URL}/web-developer-kanpur` },
    ]),
  ],
  mainHtml: `
        <section>
          <h1>Website Developer in Kanpur Built for Real Business Inquiries</h1>
          <p>Kavya Agrawal is a freelance web developer and full-stack engineer based in Kalyanpur, Kanpur (208026). Fast React and Next.js business websites, e-commerce stores with UPI/Razorpay, school and coaching portals, and local SEO built for real WhatsApp and phone leads.</p>
          <p><strong>Phone / WhatsApp:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a> · <strong>Location:</strong> Kalyanpur, Kanpur, Uttar Pradesh 208026, India</p>
        </section>
        <section>
          <h2>Website Development in Kanpur — At a Glance</h2>
          <dl>
            <dt>Typical INR Range</dt><dd>₹8,000 – ₹85,000 (Web Apps ₹75,000+)</dd>
            <dt>Delivery Timeline</dt><dd>3–7 days (Starter) · 10–15 days (Growth)</dd>
            <dt>Core Tech Stack</dt><dd>React, Next.js, TypeScript, Tailwind CSS</dd>
            <dt>Location &amp; Terms</dt><dd>Kalyanpur, Kanpur 208026 · 50/50 split</dd>
          </dl>
        </section>
        <section>
          <h2>Web Development Services in Kanpur</h2>
          <ul>
            <li><strong>Local Business Websites:</strong> Shops, clinics, CAs, real-estate advisors &amp; template-free WhatsApp lead flows.</li>
            <li><a href="/services/ecommerce-website-kanpur">E-Commerce (UPI / Razorpay)</a> — Leather, textile, retail stores &amp; WhatsApp ordering.</li>
            <li><a href="/work/sgmic-kanpur">Schools &amp; Kakadeo Coaching Portals</a> — English/Hindi bilingual portals &amp; admissions, backed by sgmic.in.</li>
            <li><a href="/saas-software-kanpur">Custom Software &amp; B2B SaaS</a> — Remote React/Next.js startup MVPs, ERPs &amp; dashboards.</li>
          </ul>
        </section>
        <section>
          <h2>Transparent Website Development Pricing (INR)</h2>
          <table>
            <thead><tr><th>Tier</th><th>Price</th><th>Delivery</th><th>Best For</th></tr></thead>
            <tbody>
              ${KANPUR_PRICING_TIERS.map(
                (t) =>
                  `<tr><td>${escHtml(t.name)}</td><td>${escHtml(t.price)}</td><td>${escHtml(t.timeline)}</td><td>${escHtml(t.idealFor)}</td></tr>`
              ).join('\n              ')}
              <tr><td>${escHtml(KANPUR_CUSTOM_CALLOUT.name)}</td><td>${escHtml(KANPUR_CUSTOM_CALLOUT.price)} (${escHtml(KANPUR_CUSTOM_CALLOUT.priceNote)})</td><td>${escHtml(KANPUR_CUSTOM_CALLOUT.timeline)}</td><td>${escHtml(KANPUR_CUSTOM_CALLOUT.idealFor)}</td></tr>
            </tbody>
          </table>
          <p><strong>Recurring Costs (Separate):</strong> Domain &amp; Hosting ${escHtml(PRICING_TRANSPARENCY.domainHosting)} (client-owned) · Optional Maintenance: ${escHtml(MAINTENANCE_PLANS.map((m) => `${m.label} ${m.price}`).join(', '))}.</p>
          <p>${escHtml(PRICING_TRANSPARENCY.revisions)} ${escHtml(PRICING_TRANSPARENCY.milestones)}</p>
        </section>
        <section>
          <h2>Case Studies &amp; Concept Work</h2>
          <ul>
            ${workCaseStudies
              .map(
                (w) =>
                  `<li><a href="/work/${escHtml(w.slug)}"><strong>${escHtml(w.title)}</strong></a> (${escHtml(w.status)}) — ${escHtml(w.headline)}</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Areas Served Across Kanpur Nagar &amp; Remote India</h2>
          <p>${escHtml(KANPUR_LOCALITIES.join(', '))}</p>
        </section>
        <section>
          <h2>Kanpur Website Buyer Guides</h2>
          <ul>
            ${blogPosts
              .filter((b) =>
                [
                  'website-development-cost-kanpur',
                  'nextjs-vs-wordpress-kanpur',
                  'kanpur-google-maps-ranking-guide',
                  'website-cost-calculator-guide-india',
                  'whatsapp-ordering-website-vs-zomato',
                  'local-seo-google-business-profile-checklist',
                ].includes(b.slug)
              )
              .map(
                (b) =>
                  `<li><a href="/blog/${escHtml(b.slug)}">${escHtml(b.title)}</a> — ${escHtml(b.excerpt)}</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${KANPUR_FAQS.map(
            (f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`
          ).join('\n          ')}
        </section>`,
});

// Primary Local & Statewide App Hub: /app-developer-kanpur
routeConfigs.push({
  routePath: '/app-developer-kanpur',
  title: 'Application Developer in Kanpur & UP | Android & iOS',
  description:
    'Hire Kavya Agrawal, a freelance mobile app developer in Kalyanpur, Kanpur & UP. Android & iOS apps (React Native/Expo), APIs, admin panels & store launch.',
  ogImage: OG_IMAGES['app-development-kanpur'].url,
  ogImageAlt: OG_IMAGES['app-development-kanpur'].alt,
  priority: '0.98',
  changefreq: 'weekly',
  sources: ['src/pages/AppDeveloperKanpur.tsx', 'src/data/appDevHub.ts'],
  schemas: [
    professionalServiceSchema('₹₹–₹₹₹'),
    hubServiceSchema({
      path: '/app-developer-kanpur',
      name: 'Mobile Application Development in Kanpur & Uttar Pradesh',
      serviceType: 'Android & iOS Mobile App Development',
      description:
        'Hire Kavya Agrawal, a freelance mobile app developer in Kalyanpur, Kanpur & UP. Android & iOS apps (React Native/Expo), APIs, admin panels & store launch.',
      areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
    }),
    faqSchema(APP_FAQS, `${SITE_URL}/app-developer-kanpur#faq`),
    breadcrumbSchema([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Application Developer in Kanpur & UP', url: `${SITE_URL}/app-developer-kanpur` },
    ]),
  ],
  mainHtml: `
        <section>
          <h1>Application Developer in Kanpur &amp; Uttar Pradesh</h1>
          <p>Kavya Agrawal is a freelance mobile app developer in Kalyanpur, Kanpur (208026) building Android and iOS apps (React Native / Expo &amp; Flutter), backend APIs, Razorpay/UPI checkout, and web admin panels for businesses across Kanpur and Uttar Pradesh.</p>
          <p><strong>Phone / WhatsApp:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a> · <strong>Location:</strong> Kalyanpur, Kanpur, Uttar Pradesh 208026, India</p>
        </section>
        <section>
          <h2>Mobile App Development in Kanpur &amp; UP — At a Glance</h2>
          <dl>
            <dt>Typical INR Range</dt><dd>₹35,000 – ₹2,80,000+ (MVP to Store)</dd>
            <dt>Delivery Timeline</dt><dd>3–5 wks (MVP) · 6–10 wks (Growth)</dd>
            <dt>Core Tech Stack</dt><dd>React Native / Expo, Flutter, Firebase</dd>
            <dt>Service Area</dt><dd>Kanpur 208026 &amp; 11+ UP cities</dd>
          </dl>
        </section>
        <section>
          <h2>Why Modern Cross-Platform Apps Beat Agency Retainers</h2>
          <table>
            <thead><tr><th>Factor</th><th>Kavya Agrawal (Direct)</th><th>Legacy Local Shop</th><th>Noida / NCR Agency</th></tr></thead>
            <tbody>
              ${APP_COMPARISON_ROWS.map(
                (r) =>
                  `<tr><td>${escHtml(r.factor)}</td><td>${escHtml(r.freelance)}</td><td>${escHtml(r.localShop)}</td><td>${escHtml(r.ncrAgency)}</td></tr>`
              ).join('\n              ')}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Types of Mobile Applications Built</h2>
          <ul>
            ${APP_CATEGORIES.map((c) => `<li><strong>${escHtml(c.title)}:</strong> ${escHtml(c.desc)}</li>`).join('\n            ')}
          </ul>
          <p><a href="/services/android-ios-app-kanpur">Android &amp; iOS Apps Kanpur</a> | <a href="/services/app-developer-uttar-pradesh">UP Statewide App Development</a> | <a href="/services/school-coaching-app-kanpur">School &amp; Coaching Apps</a></p>
        </section>
        <section>
          <h2>4-Milestone App Build Process</h2>
          <ol>
            ${APP_BUILD_PROCESS.map((b) => `<li><strong>${escHtml(b.step)} ${escHtml(b.title)}:</strong> ${escHtml(b.detail)}</li>`).join('\n            ')}
          </ol>
        </section>
        <section>
          <h2>Mobile App Development Pricing (INR)</h2>
          <table>
            <thead><tr><th>Tier</th><th>Price</th><th>Delivery</th><th>Ideal For</th></tr></thead>
            <tbody>
              ${APP_PRICING_TIERS.map(
                (t) =>
                  `<tr><td>${escHtml(t.name)}</td><td>${escHtml(t.price)}</td><td>${escHtml(t.timeline)}</td><td>${escHtml(t.idealFor)}</td></tr>`
              ).join('\n              ')}
              <tr><td>${escHtml(APP_CUSTOM_CALLOUT.name)}</td><td>${escHtml(APP_CUSTOM_CALLOUT.price)} (${escHtml(APP_CUSTOM_CALLOUT.priceNote)})</td><td>${escHtml(APP_CUSTOM_CALLOUT.timeline)}</td><td>${escHtml(APP_CUSTOM_CALLOUT.idealFor)}</td></tr>
            </tbody>
          </table>
          <p><strong>Separate Store &amp; Cloud Costs:</strong> ${escHtml(APP_RECURRING_COSTS.map((r) => `${r.label}: ${r.cost}`).join(' · '))}.</p>
          <p>${escHtml(APP_TERMS.revisions)} ${escHtml(APP_TERMS.milestones)}</p>
        </section>
        <section>
          <h2>Serving Kanpur &amp; Major Cities Across Uttar Pradesh</h2>
          <p><strong>Kanpur Localities:</strong> ${escHtml(APP_KANPUR_LOCALITIES.join(', '))}</p>
          <p><strong>Uttar Pradesh Cities:</strong> ${escHtml(UP_SERVICE_AREAS.join(', '))}</p>
        </section>
        <section>
          <h2>Mobile App Buyer Guides &amp; Web Hub</h2>
          <p><a href="/blog/mobile-app-development-cost-kanpur-up">Mobile App Development Cost in Kanpur &amp; UP</a> | <a href="/blog/react-native-vs-flutter-vs-native-kanpur">React Native vs Flutter vs Native</a> | <a href="/web-developer-kanpur">Website Developer in Kanpur</a></p>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${APP_FAQS.map(
            (f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`
          ).join('\n          ')}
        </section>`,
});

// Primary Local & Statewide Custom Software / B2B SaaS Hub: /saas-software-kanpur
routeConfigs.push({
  routePath: '/saas-software-kanpur',
  title: 'Custom Software & B2B SaaS Development Kanpur & UP',
  description:
    'Custom business software, ERP, CRM & multi-tenant B2B SaaS development in Kalyanpur, Kanpur & Uttar Pradesh. React, Node/Python & PostgreSQL—100% IP owned.',
  ogImage: OG_IMAGES['saas-development'].url,
  ogImageAlt: OG_IMAGES['saas-development'].alt,
  priority: '0.98',
  changefreq: 'weekly',
  sources: ['src/pages/SaasSoftwareKanpur.tsx', 'src/data/saasHub.ts'],
  schemas: [
    professionalServiceSchema('₹₹–₹₹₹'),
    hubServiceSchema({
      path: '/saas-software-kanpur',
      name: 'Custom Software & B2B SaaS Development in Kanpur & Uttar Pradesh',
      serviceType: 'Custom Software, ERP, CRM & B2B SaaS Engineering',
      description:
        'Custom business software, ERP, CRM & multi-tenant B2B SaaS development in Kalyanpur, Kanpur & Uttar Pradesh. React, Node/Python & PostgreSQL—100% IP owned.',
      areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
    }),
    faqSchema(SAAS_FAQS, `${SITE_URL}/saas-software-kanpur#faq`),
    breadcrumbSchema([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Custom Software & B2B SaaS (Kanpur & UP)', url: `${SITE_URL}/saas-software-kanpur` },
    ]),
  ],
  mainHtml: `
        <section>
          <h1>Custom Software &amp; B2B SaaS Development in Kanpur &amp; Uttar Pradesh</h1>
          <p>Kavya Agrawal builds custom internal tools, manufacturing ERPs, CRMs, and multi-tenant B2B SaaS platforms in Kalyanpur, Kanpur (208026) using React, Node.js/Python, and PostgreSQL—with 100% private GitHub IP ownership and zero per-user licensing fees.</p>
          <p><strong>Phone / WhatsApp:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a> · <strong>Location:</strong> Kalyanpur, Kanpur, Uttar Pradesh 208026, India</p>
        </section>
        <section>
          <h2>Custom Software &amp; B2B SaaS in Kanpur &amp; UP — At a Glance</h2>
          <dl>
            <dt>Typical INR Range</dt><dd>₹45,000 – ₹3,80,000+ (Enterprise ₹4L+)</dd>
            <dt>Delivery Timeline</dt><dd>3–5 wks (Tool) · 8–14 wks (SaaS MVP)</dd>
            <dt>Core Tech Stack</dt><dd>React, Next.js, Node/Python, PostgreSQL</dd>
            <dt>Ownership &amp; Security</dt><dd>100% GitHub IP · RBAC &amp; RLS ready</dd>
          </dl>
        </section>
        <section>
          <h2>Why Direct Engineering Beats Legacy Shops &amp; Heavy Agency Retainers</h2>
          <table>
            <thead><tr><th>Factor</th><th>Kavya Agrawal (Direct)</th><th>Legacy Local Shop</th><th>Large NCR Agency</th></tr></thead>
            <tbody>
              ${SAAS_COMPARISON_ROWS.map(
                (r) =>
                  `<tr><td>${escHtml(r.factor)}</td><td>${escHtml(r.freelance)}</td><td>${escHtml(r.localShop)}</td><td>${escHtml(r.ncrAgency)}</td></tr>`
              ).join('\n              ')}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Custom Software &amp; SaaS Systems I Build</h2>
          <ul>
            ${SAAS_CATEGORIES.map((c) => `<li><strong>${escHtml(c.title)}:</strong> ${escHtml(c.desc)}</li>`).join('\n            ')}
          </ul>
          <p><a href="/services/custom-software-kanpur">Custom Business Software (Kanpur)</a> | <a href="/services/b2b-saas-development-uttar-pradesh">B2B SaaS MVPs (Uttar Pradesh)</a> | <a href="/services/crm-erp-development-kanpur">CRM &amp; ERP Development (Kanpur)</a></p>
        </section>
        <section>
          <h2>Architecture Proof &amp; Case Studies</h2>
          <p><a href="/work/vectorcyb">VectorCyb B2B SaaS Case Study</a> (Prototype) | <a href="/work/sgmic-kanpur">SGMIC Azad Nagar Kanpur</a> (Delivered Client Build)</p>
        </section>
        <section>
          <h2>Security, IP Ownership &amp; DPDP Act 2023 Readiness</h2>
          <ul>
            ${SAAS_SECURITY_POINTS.map((s) => `<li><strong>${escHtml(s.title)}:</strong> ${escHtml(s.desc)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>4-Milestone Delivery Process</h2>
          <ol>
            ${SAAS_BUILD_PROCESS.map((b) => `<li><strong>${escHtml(b.step)} ${escHtml(b.title)}:</strong> ${escHtml(b.detail)}</li>`).join('\n            ')}
          </ol>
        </section>
        <section>
          <h2>Custom Software &amp; B2B SaaS Pricing (INR)</h2>
          <table>
            <thead><tr><th>Tier</th><th>Price</th><th>Delivery</th><th>Ideal For</th></tr></thead>
            <tbody>
              ${SAAS_PRICING_TIERS.map(
                (t) =>
                  `<tr><td>${escHtml(t.name)}</td><td>${escHtml(t.price)}</td><td>${escHtml(t.timeline)}</td><td>${escHtml(t.idealFor)}</td></tr>`
              ).join('\n              ')}
              <tr><td>${escHtml(SAAS_CUSTOM_CALLOUT.name)}</td><td>${escHtml(SAAS_CUSTOM_CALLOUT.price)} (${escHtml(SAAS_CUSTOM_CALLOUT.priceNote)})</td><td>${escHtml(SAAS_CUSTOM_CALLOUT.timeline)}</td><td>${escHtml(SAAS_CUSTOM_CALLOUT.idealFor)}</td></tr>
            </tbody>
          </table>
          <p><strong>Separate Cloud &amp; AMC Costs:</strong> ${escHtml(SAAS_RECURRING_COSTS.map((r) => `${r.label}: ${r.cost}`).join(' · '))}.</p>
          <p>${escHtml(SAAS_TERMS.ownership)} ${escHtml(SAAS_TERMS.milestones)}</p>
        </section>
        <section>
          <h2>Kanpur Industrial Zones &amp; Uttar Pradesh Cities Served</h2>
          <p><strong>Kanpur Industrial Estates &amp; Hubs:</strong> ${escHtml(KANPUR_INDUSTRIAL_ZONES.join(', '))}</p>
          <p><strong>Uttar Pradesh Cities:</strong> ${escHtml(UP_SOFTWARE_CITIES.join(', '))}</p>
        </section>
        <section>
          <h2>Software &amp; SaaS Buyer Guides &amp; Sister Hubs</h2>
          <p><a href="/blog/custom-software-saas-cost-kanpur-up">Custom Software &amp; B2B SaaS Cost Guide</a> | <a href="/blog/custom-software-vs-off-the-shelf-kanpur">Build vs Buy Guide</a> | <a href="/web-developer-kanpur">Web Development Hub</a> | <a href="/app-developer-kanpur">App Development Hub</a></p>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${SAAS_FAQS.map(
            (f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`
          ).join('\n          ')}
        </section>`,
});

// Primary Local & Statewide AI Graphic Design Hub: /graphic-designer-kanpur
routeConfigs.push({
  routePath: '/graphic-designer-kanpur',
  title: 'AI Graphic Designer in Kanpur & UP | Logos, Print & Social',
  description:
    'Hire Kavya Agrawal, an AI graphic designer in Kalyanpur, Kanpur & UP. Brand kits, logos, 300 DPI print posters, social media packs & Hindi/English designs.',
  ogImage: OG_IMAGES['graphic-designer-kanpur'].url,
  ogImageAlt: OG_IMAGES['graphic-designer-kanpur'].alt,
  priority: '0.96',
  changefreq: 'weekly',
  sources: ['src/pages/GraphicDesignerKanpur.tsx', 'src/data/designHub.ts'],
  schemas: [
    professionalServiceSchema('₹–₹₹'),
    hubServiceSchema({
      path: '/graphic-designer-kanpur',
      name: 'AI Graphic Design & Visual Branding in Kanpur & Uttar Pradesh',
      serviceType: 'Logo Design, Print Collateral, AI Visuals & Social Media Creatives',
      description:
        'Hire Kavya Agrawal, an AI graphic designer in Kalyanpur, Kanpur & UP. Brand kits, logos, 300 DPI print posters, social media packs & Hindi/English designs.',
      areaServed: ['Kanpur Nagar', 'Kanpur', 'Uttar Pradesh', 'India'],
    }),
    faqSchema(DESIGN_FAQS, `${SITE_URL}/graphic-designer-kanpur#faq`),
    breadcrumbSchema([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'AI & Graphic Design (Kanpur & UP)', url: `${SITE_URL}/graphic-designer-kanpur` },
    ]),
  ],
  mainHtml: `
        <section>
          <h1>AI Graphic Designer &amp; Visual Branding in Kanpur &amp; Uttar Pradesh</h1>
          <p>Kavya Agrawal delivers AI-accelerated visual branding, logos, 300 DPI CMYK print posters, social media packs, product mockups, and bilingual Hindi/English commercial designs from Kalyanpur, Kanpur (208026) across Uttar Pradesh.</p>
          <p><strong>Phone / WhatsApp:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a> · <strong>Location:</strong> Kalyanpur, Kanpur, Uttar Pradesh 208026, India</p>
        </section>
        <section>
          <h2>AI &amp; Graphic Design in Kanpur &amp; UP — At a Glance</h2>
          <dl>
            <dt>Typical INR Range</dt><dd>₹1,500 – ₹28,000 (Retainer ₹5k–₹15k/mo)</dd>
            <dt>Turnaround Time</dt><dd>24–72 hrs (Quick) · 5–8 days (Brand Kit)</dd>
            <dt>Print &amp; File Specs</dt><dd>300 DPI CMYK + editable source files</dd>
            <dt>Commercial Rights</dt><dd>2 revisions · full rights on payment</dd>
          </dl>
        </section>
        <section>
          <h2>AI-Accelerated Design vs Template Shops &amp; Agencies</h2>
          <table>
            <thead><tr><th>Factor</th><th>AI-Accelerated Designer (Direct)</th><th>Cheap Template Shop</th><th>Traditional Agency</th></tr></thead>
            <tbody>
              ${DESIGN_COMPARISON_ROWS.map(
                (r) =>
                  `<tr><td>${escHtml(r.factor)}</td><td>${escHtml(r.aiDesigner)}</td><td>${escHtml(r.templateShop)}</td><td>${escHtml(r.agency)}</td></tr>`
              ).join('\n              ')}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Graphic &amp; AI Design Services</h2>
          <ul>
            ${DESIGN_CATEGORIES.map((c) => `<li><strong>${escHtml(c.title)}:</strong> ${escHtml(c.desc)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>4-Step Creative Workflow</h2>
          <ol>
            ${DESIGN_PROCESS.map((b) => `<li><strong>${escHtml(b.step)} ${escHtml(b.title)}:</strong> ${escHtml(b.detail)}</li>`).join('\n            ')}
          </ol>
        </section>
        <section>
          <h2>Graphic Design &amp; AI Design Pricing (INR)</h2>
          <table>
            <thead><tr><th>Tier</th><th>Price</th><th>Delivery</th><th>Ideal For</th></tr></thead>
            <tbody>
              ${DESIGN_PRICING_TIERS.map(
                (t) =>
                  `<tr><td>${escHtml(t.name)}</td><td>${escHtml(t.price)}</td><td>${escHtml(t.timeline)}</td><td>${escHtml(t.idealFor)}</td></tr>`
              ).join('\n              ')}
              <tr><td>${escHtml(DESIGN_CUSTOM_CALLOUT.name)}</td><td>${escHtml(DESIGN_CUSTOM_CALLOUT.price)} (${escHtml(DESIGN_CUSTOM_CALLOUT.priceNote)})</td><td>${escHtml(DESIGN_CUSTOM_CALLOUT.timeline)}</td><td>${escHtml(DESIGN_CUSTOM_CALLOUT.idealFor)}</td></tr>
            </tbody>
          </table>
          <p><strong>Optional Monthly Retainers:</strong> ${escHtml(DESIGN_RECURRING_PLANS.map((r) => `${r.label}: ${r.price}`).join(' · '))}.</p>
          <ul>${DESIGN_TERMS.map((t) => `<li>${escHtml(t)}</li>`).join('')}</ul>
        </section>
        <section>
          <h2>Serving Kanpur Localities &amp; Uttar Pradesh Cities</h2>
          <p><strong>Kanpur Areas:</strong> ${escHtml(DESIGN_KANPUR_LOCALITIES.join(', '))}</p>
          <p><strong>Uttar Pradesh Cities:</strong> ${escHtml(UP_DESIGN_CITIES.join(', '))}</p>
        </section>
        <section>
          <h2>Design Buyer Guide &amp; Sister Hubs</h2>
          <p><a href="/blog/graphic-design-ai-design-cost-kanpur-up">Graphic Design &amp; AI Design Charges in Kanpur &amp; UP</a> | <a href="/web-developer-kanpur">Web Development Hub</a> | <a href="/app-developer-kanpur">App Development Hub</a> | <a href="/saas-software-kanpur">Software &amp; SaaS Hub</a></p>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${DESIGN_FAQS.map(
            (f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`
          ).join('\n          ')}
        </section>`,
});

// Deep Case Study pages: /work/[slug]
for (const item of workCaseStudies) {
  const ogImg = item.thumbnail ? `${SITE_URL}${item.thumbnail}` : OG_IMAGES.projects.url;
  routeConfigs.push({
    routePath: `/work/${item.slug}`,
    title: item.metaTitle,
    description: item.metaDescription,
    ogType: 'article',
    ogImage: ogImg,
    ogImageAlt: item.thumbnailAlt || item.title,
    priority: '0.85',
    changefreq: 'monthly',
    sources: ['src/pages/WorkDetail.tsx', 'src/data/work.ts'],
    schemas: [
      workCaseStudySchema(item),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Kanpur Web Developer', url: `${SITE_URL}/web-developer-kanpur` },
        { name: item.title, url: `${SITE_URL}/work/${item.slug}` },
      ]),
    ],
    mainHtml: `
        <article>
          <h1>${escHtml(item.slug === 'vectorcyb' ? `${item.title} Case Study` : item.title)}</h1>
          <p><strong>Status:</strong> ${escHtml(item.status)} · <strong>Location:</strong> ${escHtml(item.location)}</p>
          <p>${escHtml(item.headline)}</p>
          ${item.thumbnail ? `<img src="${escHtml(item.thumbnail)}" alt="${escHtml(item.thumbnailAlt || item.title)}" width="1200" height="750" decoding="async" />` : ''}
          <section><h2>The Problem</h2><p>${escHtml(item.problem)}</p></section>
          <section><h2>Architecture &amp; Implementation</h2><ul>${item.architecture.map((p) => `<li>${escHtml(p)}</li>`).join('')}</ul></section>
          <section><h2>Speed, UX &amp; Local SEO Focus</h2><ul>${item.seoAndPerformance.map((p) => `<li>${escHtml(p)}</li>`).join('')}</ul></section>
          <section><h2>Status &amp; Practical Takeaways</h2><ul>${item.outcomes.map((p) => `<li>${escHtml(p)}</li>`).join('')}</ul></section>
          <p><strong>Tech Stack:</strong> ${escHtml(item.techStack.join(', '))}</p>
          <p>${item.liveUrl && item.liveUrlVerified ? `<a href="${escHtml(item.liveUrl)}" rel="noopener noreferrer">Live Website</a> | ` : ''}<a href="${escHtml(item.relatedServiceSlug.startsWith('/') ? item.relatedServiceSlug : `/services/${item.relatedServiceSlug}`)}">Related Service</a> | <a href="/web-developer-kanpur">Website Developer in Kanpur</a></p>
        </article>`,
  });
}

// Blog Index: /blog
routeConfigs.push({
  routePath: '/blog',
  title: 'Web, App, SaaS & SEO Guides | Kanpur & UP — Kavya Agrawal',
  description:
    'Practical INR pricing guides, interactive checklists, tech comparisons, AI workflows, and local SEO playbooks for Kanpur, UP, and Indian founders.',
  ogImage: OG_IMAGES.blog.url,
  ogImageAlt: OG_IMAGES.blog.alt,
  priority: '0.85',
  changefreq: 'weekly',
  sources: ['src/pages/BlogIndex.tsx', 'src/data/blog.ts'],
  schemas: [
    breadcrumbSchema([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Blog', url: `${SITE_URL}/blog` },
    ]),
  ],
  mainHtml: `
        <section>
          <h1>Web, App, SaaS &amp; SEO Guides for Kanpur &amp; UP</h1>
          <p>Honest INR pricing breakdowns, tech comparisons, and local SEO checklists for businesses and founders across Kanpur and Uttar Pradesh.</p>
          ${blogPosts
            .map(
              (post) => `
          <article>
            <h2><a href="/blog/${escHtml(post.slug)}">${escHtml(post.title)}</a></h2>
            <p>${escHtml(post.excerpt)}</p>
            <p><a href="/blog/${escHtml(post.slug)}">Read full guide</a></p>
          </article>`
            )
            .join('\n')}
        </section>`,
});

// Blog Posts: /blog/[slug]
for (let postIdx = 0; postIdx < blogPosts.length; postIdx++) {
  const post = blogPosts[postIdx];
  if (!ROUTE_LASTMOD[`/blog/${post.slug}`]) {
    ROUTE_LASTMOD[`/blog/${post.slug}`] = post.updatedAt || post.publishedAt || '2026-12-28';
  }
  const canonical = `${SITE_URL}/blog/${post.slug}`;

  // Ring-connected related guides (guarantees every blog post gets 2+ dofollow incoming links)
  const pickedRelated = (post.relatedSlugs || [])
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p) => p && p.slug !== post.slug);
  const ringRelated = [];
  for (let offset = 1; offset <= 3; offset++) {
    const candidate = blogPosts[(postIdx + offset) % blogPosts.length];
    if (
      candidate &&
      candidate.slug !== post.slug &&
      !pickedRelated.some((x) => x.slug === candidate.slug) &&
      !ringRelated.some((x) => x.slug === candidate.slug)
    ) {
      ringRelated.push(candidate);
    }
  }
  const relatedList = [...pickedRelated, ...ringRelated].slice(0, 4);

  routeConfigs.push({
    routePath: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    ogType: 'article',
    ogImage: post.ogImage ? `${SITE_URL}${post.ogImage}` : OG_IMAGES.home.url,
    ogImageAlt: post.title,
    priority: '0.8',
    changefreq: 'monthly',
    sources: ['src/pages/BlogPost.tsx', 'src/data/blog.ts'],
    schemas: [
      blogPostingSchema(post),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Blog', url: `${SITE_URL}/blog` },
        { name: post.shortTitle, url: canonical },
      ]),
      ...(post.faqs && post.faqs.length > 0 ? [faqSchema(post.faqs, `${canonical}#faq`)] : []),
    ],
    mainHtml: `
        <article>
          <h1>${escHtml(post.title)}</h1>
          <p>${escHtml(post.excerpt)}</p>
          <p><time datetime="${escHtml(post.publishedAt)}">${escHtml(post.publishedAt)}</time> · ${escHtml(post.readTime)}</p>
          ${
            post.directAnswer
              ? `<section>
            <h2>Direct Answer (TL;DR)</h2>
            <p>${escHtml(post.directAnswer.summary)}</p>
            <dl>
              ${post.directAnswer.facts.map((f) => `<dt>${escHtml(f.label)}</dt><dd>${escHtml(f.value)}</dd>`).join('\n              ')}
            </dl>
          </section>`
              : ''
          }
          ${post.sections
            .map(
              (s) => `
          <section>
            <h2>${escHtml(s.heading)}</h2>
            ${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join('\n            ')}
            ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>` : ''}
          </section>`
            )
            .join('\n')}
          ${
            post.faqs && post.faqs.length > 0
              ? `<section>
            <h2>Frequently Asked Questions</h2>
            ${post.faqs.map((f) => `<details><summary>${escHtml(f.question)}</summary><p>${escHtml(f.answer)}</p></details>`).join('\n            ')}
          </section>`
              : ''
          }
          ${
            post.proofLinks && post.proofLinks.length > 0
              ? `<section>
            <h2>Related Proof &amp; Service Pages</h2>
            <ul>
              ${post.proofLinks.map((pl) => `<li><a href="${escHtml(pl.href)}">${escHtml(pl.label)}</a></li>`).join('\n              ')}
            </ul>
          </section>`
              : ''
          }
          <section>
            <h2>Related Guides</h2>
            <ul>
              ${relatedList.map((r) => `<li><a href="/blog/${escHtml(r.slug)}">${escHtml(r.title)}</a></li>`).join('\n              ')}
            </ul>
          </section>
          <p><a href="${escHtml(post.ctaHref)}">${escHtml(post.ctaLabel)}</a> | <a href="/blog">All Buyer Guides</a></p>
        </article>`,
  });
}

// Individual Project Detail pages (problem, solution, features, tech stack, screenshots, links)
for (let projIdx = 0; projIdx < projects.length; projIdx++) {
  const project = projects[projIdx];
  const ogImg = project.ogImage ? `${SITE_URL}${project.ogImage}` : OG_IMAGES.projects.url;
  const ogImgAlt = project.ogAlt || `${project.title} built by Kavya Agrawal`;
  const metaDesc = project.metaDescription || project.tagline;
  const metaTitle = project.metaTitle || `${project.title} — Kavya Agrawal Portfolio`;

  routeConfigs.push({
    routePath: `/projects/${project.slug}`,
    title: metaTitle,
    description: metaDesc,
    ogType: 'article',
    ogImage: ogImg,
    ogImageAlt: ogImgAlt,
    priority: project.kind === 'showcase' ? '0.85' : '0.75',
    changefreq: 'monthly',
    sources: ['src/pages/ProjectDetail.jsx', 'src/data/projects.js'],
    schemas: [
      softwareApplicationSchema(project),
      organizationSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Projects', url: `${SITE_URL}/projects` },
        { name: project.title, url: `${SITE_URL}/projects/${project.slug}` },
      ]),
    ],
    mainHtml: `
        <article>
          <h1>${escHtml(project.title)}</h1>
          <p>${escHtml(project.tagline)}</p>
          <p><strong>Status:</strong> ${escHtml(project.demoLabel || project.status || 'Portfolio Project')} | <strong>Category:</strong> ${escHtml(project.category)} | <strong>Role:</strong> ${escHtml(project.role)}</p>
          ${
            project.thumbnail
              ? `<img src="${escHtml(project.thumbnail)}" alt="${escHtml(project.thumbnailAlt || project.title)}" width="1200" height="750" decoding="async" />`
              : ''
          }
          <section>
            <h2>Overview</h2>
            <p>${escHtml(project.description || project.whatItIs)}</p>
            <p><strong>Who it is for:</strong> ${escHtml(project.whoItsFor)}</p>
          </section>
          <section>
            <h2>The Problem</h2>
            <p>${escHtml(project.problem)}</p>
          </section>
          <section>
            <h2>The Solution</h2>
            <p>${escHtml(project.solution)}</p>
          </section>
          <section>
            <h2>Key Features</h2>
            <ul>
              ${(project.features || []).map((f) => `<li>${escHtml(f)}</li>`).join('\n              ')}
            </ul>
          </section>
          <section>
            <h2>Tech Stack &amp; Links</h2>
            <p>${escHtml((project.tech || []).join(', '))}</p>
            <p>${
              project.liveUrl && project.liveUrl !== '#'
                ? `<a href="${escHtml(project.liveUrl)}" rel="noopener noreferrer">Live Preview</a> | `
                : ''
            }${
              project.githubUrl && project.githubUrl !== '#'
                ? `<a href="${escHtml(project.githubUrl)}" rel="noopener noreferrer">GitHub Repository</a> | `
                : ''
            }<a href="/projects">Back to Projects</a> | <a href="/contact">Discuss a Similar Build</a></p>
          </section>
          <section>
            <h2>Related Projects</h2>
            <ul>
              ${[1, 2, 3]
                .map((offset) => projects[(projIdx + offset) % projects.length])
                .filter((p) => p && p.id !== project.id)
                .map((p) => `<li><a href="/projects/${escHtml(p.slug)}"><strong>${escHtml(p.title)}</strong></a> — ${escHtml(p.tagline)}</li>`)
                .join('\n              ')}
            </ul>
          </section>
        </article>`,
  });
}

// Write flat HTML files (/about -> dist/about.html) so Netlify serves HTTP 200 with NO trailing-slash 301 redirect
const seenTitles = new Map();
const seenH1s = new Map();
seenTitles.set(
  (baseHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]?.trim() || '',
  '/'
);
seenH1s.set(homeH1Text, '/');

let written = 0;
for (const cfg of routeConfigs) {
  const outHtml = buildRouteDocument(baseHtml, cfg);

  // Build-time quality guards
  const h1Match = outHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/g) || [];
  if (h1Match.length !== 1) {
    throw new Error(`Expected exactly 1 H1 on ${cfg.routePath}, found ${h1Match.length}`);
  }
  const h1Text = h1Match[0].replace(/<[^>]+>/g, '').trim();
  if (seenH1s.has(h1Text)) {
    throw new Error(`Duplicate H1 "${h1Text}" on ${cfg.routePath} (matches ${seenH1s.get(h1Text)})`);
  }
  seenH1s.set(h1Text, cfg.routePath);

  const titleText = (outHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]?.trim() || '';
  if (seenTitles.has(titleText)) {
    throw new Error(`Duplicate title "${titleText}" on ${cfg.routePath} (matches ${seenTitles.get(titleText)})`);
  }
  seenTitles.set(titleText, cfg.routePath);

  if (/kavyagrawal\.dev|kavyagrawal\.netlify\.app/i.test(outHtml)) {
    throw new Error(`Forbidden legacy domain reference found on ${cfg.routePath}`);
  }
  if (/\.\.\./.test(cfg.description)) {
    throw new Error(`Truncated meta description ("...") found on ${cfg.routePath}`);
  }

  const relFile = `${cfg.routePath.replace(/^\/+/, '')}.html`;
  const outPath = path.join(DIST_DIR, relFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outHtml, 'utf-8');
  written++;
}

// Generate sitemap.xml at build time with deterministic committed lastmod dates
const sitemapEntries = [
  {
    loc: `${SITE_URL}/`,
    lastmod: getLastModDate('/'),
    changefreq: 'weekly',
    priority: '1.0',
  },
  ...routeConfigs.map((cfg) => ({
    loc: `${SITE_URL}${cfg.routePath}`,
    lastmod: getLastModDate(cfg.routePath),
    changefreq: cfg.changefreq || 'monthly',
    priority: cfg.priority || '0.8',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');

// Generate styled standalone dist/404.html so Vercel returns HTTP 404 with a branded recovery page
const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <meta name="theme-color" content="#0B0C10" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>404 — Page Not Found | Kavya Agrawal</title>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100svh;
        background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(245, 197, 24, 0.14), transparent 70%), #0B0C10;
        color: #F5F5F7;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .card {
        width: 100%;
        max-width: 540px;
        background: rgba(20, 22, 31, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 24px;
        padding: 36px 28px;
        text-align: center;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      .code {
        display: inline-block;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #F5C518;
        background: rgba(245, 197, 24, 0.12);
        border: 1px solid rgba(245, 197, 24, 0.3);
        padding: 6px 14px;
        border-radius: 999px;
        margin-bottom: 18px;
      }
      h1 {
        margin: 0 0 12px;
        font-size: clamp(1.8rem, 5vw, 2.5rem);
        line-height: 1.15;
        letter-spacing: -0.02em;
      }
      p {
        margin: 0 0 28px;
        font-size: 15px;
        line-height: 1.6;
        color: #B4B4C0;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        justify-content: center;
      }
      a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 12px 20px;
        border-radius: 12px;
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;
        transition: opacity 0.2s ease, background 0.2s ease;
      }
      .primary {
        background: #F5C518;
        color: #0B0C10;
      }
      .primary:hover { opacity: 0.92; }
      .secondary {
        color: #FFFFFF;
        border: 1px solid rgba(255, 255, 255, 0.28);
        background: transparent;
      }
      .secondary:hover { background: rgba(255, 255, 255, 0.06); }
      .sublinks {
        margin-top: 22px;
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 13px;
        color: #8D8D9A;
      }
      .sublinks a {
        min-height: auto;
        padding: 2px 6px;
        font-size: 13px;
        font-weight: 500;
        color: #D4D4DC;
      }
      .sublinks a:hover { color: #F5C518; }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="code">Error 404</span>
      <h1>Page Not Found</h1>
      <p>The page you requested could not be found or may have moved. Head back to the portfolio or explore web development services in Kanpur.</p>
      <div class="actions">
        <a class="primary" href="/">Back to Home</a>
        <a class="secondary" href="/web-developer-kanpur">Kanpur Web Services</a>
      </div>
      <div class="sublinks">
        <a href="/projects">Projects</a> ·
        <a href="/blog">Buyer Guides</a> ·
        <a href="/contact">Contact</a>
      </div>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');
fs.writeFileSync(path.join(ROOT_DIR, 'public', '404.html'), notFoundHtml, 'utf-8');

// Final build guard: ensure legacy domains never slip into any dist/ text file
const legacyDomainRe = /kavyagrawal\.dev|kavyagrawal\.netlify\.app/i;
for (const file of ['index.html', '404.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt']) {
  const full = path.join(DIST_DIR, file);
  if (fs.existsSync(full) && legacyDomainRe.test(fs.readFileSync(full, 'utf-8'))) {
    throw new Error(`Forbidden legacy domain found in dist/${file}`);
  }
}

console.log(`Prerendered ${written} unique route HTML files (flat .html) and generated sitemap.xml (${sitemapEntries.length} URLs) in dist/`);
