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
  '/about': '2026-12-23',
  '/projects': '2026-12-23',
  '/client-concepts': '2026-12-23',
  '/clients': '2026-12-23',
  '/contact': '2026-12-18',
  '/privacy-policy': '2026-12-23',
  '/terms-of-service': '2026-12-23',
  '/services/website-development-kanpur': '2026-12-23',
  '/services/app-development-kanpur': '2026-12-23',
  '/services/saas-development': '2026-12-23',
  '/projects/vectorcyb': '2026-12-23',
  '/projects/freelancer-crm': '2026-12-19',
  '/projects/signal-scout': '2026-12-23',
  '/projects/funnelfixpro': '2026-12-23',
  '/projects/craftstockmanager': '2026-12-19',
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
  breadcrumbSchema,
  clientConceptsCollectionSchema,
  faqSchema,
  personSchema,
  professionalServiceSchema,
  projectItemListSchema,
  serviceSchema,
  softwareApplicationSchema,
  organizationSchema,
} = await loadModule('src/lib/schema.js');
const { services } = await loadModule('src/data/services.ts');
const { clientConcepts } = await loadModule('src/data/clientConcepts.ts');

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
            <li><a href="/projects">Projects</a></li>
            <li><a href="/client-concepts">Client Concepts</a></li>
            <li><a href="/services/website-development-kanpur">Website Development Kanpur</a></li>
            <li><a href="/services/app-development-kanpur">App Development Kanpur</a></li>
            <li><a href="/services/saas-development">SaaS Development</a></li>
            <li><a href="/clients">Clients</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>`;

const footerHtml = `
      <footer>
        <p>&copy; 2026 Kavya Agrawal — Kanpur, Uttar Pradesh 208001, India. Phone: <a href="tel:+918467078545">${PHONE_DISPLAY}</a> | Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <nav aria-label="Footer navigation">
          <a href="/services/website-development-kanpur">Website Development Kanpur</a> |
          <a href="/services/app-development-kanpur">App Development Kanpur</a> |
          <a href="/services/saas-development">SaaS Development</a> |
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

const baseHtml = fs.readFileSync(DIST_INDEX, 'utf-8');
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
          <h1>About Kavya Agrawal</h1>
          <p>I am Kavya Agrawal, a website, software, and B2B SaaS developer based in Kanpur, Uttar Pradesh, India. I turn complex business ideas into fast, maintainable digital products—ranging from local school and hospitality portals in Kanpur to SaaS prototypes and Flutter mobile applications.</p>
          <h2>Engineering Philosophy</h2>
          <p>My work focuses on three core pillars: fast page loads and clean Core Web Vitals, maintainable typed TypeScript codebases, and practical business outcomes such as clearer lead capture and reliable software workflows.</p>
          <h2>Selected Experience &amp; Creative Work</h2>
          <p>I delivered the official dual-language portal for Saraswati Gyan Mandir Inter College (SGMIC) in Kanpur, designed live client concept sites for local food, consulting, and event brands, and built demo SaaS and Flutter applications. Outside software engineering, I pursue photography, video editing, and graphic design.</p>
          <p><a href="/services/website-development-kanpur">Website Development in Kanpur</a> | <a href="/services/app-development-kanpur">App Development in Kanpur</a> | <a href="/services/saas-development">SaaS Development</a> | <a href="/contact">Contact Kavya Agrawal</a></p>
        </section>`,
  },
  {
    routePath: '/projects',
    title: 'Projects | SaaS & Web App Showcases — Kavya Agrawal',
    description:
      'Explore live showcase web apps built by Kavya Agrawal in Kanpur—FreelanceCRM (auth-gated demo) and Craft Stock Manager (offline-first LocalStorage demo).',
    ogImage: OG_IMAGES.projects.url,
    ogImageAlt: OG_IMAGES.projects.alt,
    priority: '0.9',
    changefreq: 'weekly',
    sources: ['src/pages/Projects.jsx', 'src/data/projects.js'],
    schemas: [
      projectItemListSchema(showcaseProjects),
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
          <p>Partnering with schools, businesses, and organizations to build fast, accessible web portals and user experiences.</p>
          <article>
            <h2>Saraswati Gyan Mandir Inter College (SGMIC), Kanpur</h2>
            <p>Designed and developed the official bilingual English &amp; Hindi website (<a href="https://sgmic.in/" rel="noopener noreferrer">sgmic.in</a>) and educational portal (<a href="https://sgmic.edu.in/" rel="noopener noreferrer">sgmic.edu.in</a>) for SGMIC in Azad Nagar, Kanpur (Classes PG to 12th).</p>
            <ul>
              <li>Dual-language English &amp; Hindi switcher for students and parents</li>
              <li>Structured 3-step admissions guide and document checklist</li>
              <li>Digital showcase of Computer Labs, Science Labs, Library, and AV rooms</li>
              <li>Leadership &amp; faculty information hub</li>
            </ul>
          </article>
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
          <p>Need a fast business website, Flutter mobile app, or custom software built? Reach out directly by phone, email, or project brief.</p>
          <ul>
            <li><strong>Name:</strong> Kavya Agrawal</li>
            <li><strong>Phone:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a></li>
            <li><strong>Email:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a></li>
            <li><strong>Location:</strong> Kanpur, Uttar Pradesh 208001, India</li>
            <li><strong>Hours:</strong> Mon–Sat · 9:00 AM – 8:00 PM IST</li>
          </ul>
          <h2>Kanpur &amp; Global Development Services</h2>
          <p>Available for in-person meetings in Kanpur Nagar and remote collaboration worldwide with full source-code ownership.</p>
          <ul>
            <li><a href="/services/website-development-kanpur">Website Development in Kanpur</a></li>
            <li><a href="/services/app-development-kanpur">Mobile App Development in Kanpur</a></li>
            <li><a href="/services/saas-development">Custom Software &amp; B2B SaaS Development</a></li>
          </ul>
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
          <p>Last updated: December 2026. This Privacy Policy describes how contact form inquiries (name, email, project type, message) submitted on ${escHtml(SITE_URL)} are processed via Web3Forms solely to reply to your request. Operated by Kavya Agrawal in Kanpur, Uttar Pradesh, India.</p>
          <p>For privacy requests, visit <a href="/contact">Contact Kavya Agrawal</a>.</p>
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
          <p>Last updated: December 2026. Terms governing use of ${escHtml(SITE_URL)}, portfolio demos, external links, and software consulting inquiries with Kavya Agrawal in Kanpur, India.</p>
          <p>Questions about these terms? Visit <a href="/contact">Contact Kavya Agrawal</a>.</p>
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
      professionalServiceSchema(),
      faqSchema(svc.faqs),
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
          <h2>Start Your Project</h2>
          <p>Kavya Agrawal · Kanpur, Uttar Pradesh — Call <a href="tel:+918467078545">${PHONE_DISPLAY}</a> or <a href="/contact">send your project brief</a>.</p>
        </section>`,
  });
}

// Individual Project Detail pages (problem, solution, features, tech stack, screenshots, links)
for (const project of projects) {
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
            }<a href="/projects">Back to Projects</a></p>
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

// Final build guard: ensure legacy domains never slip into any dist/ text file
const legacyDomainRe = /kavyagrawal\.dev|kavyagrawal\.netlify\.app/i;
for (const file of ['index.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt']) {
  const full = path.join(DIST_DIR, file);
  if (fs.existsSync(full) && legacyDomainRe.test(fs.readFileSync(full, 'utf-8'))) {
    throw new Error(`Forbidden legacy domain found in dist/${file}`);
  }
}

console.log(`Prerendered ${written} unique route HTML files (flat .html) and generated sitemap.xml (${sitemapEntries.length} URLs) in dist/`);
