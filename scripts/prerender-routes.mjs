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

const { SITE_URL, EMAIL, PHONE_DISPLAY } = await loadModule('src/seo.config.js');
const { projects } = await loadModule('src/data/projects.js');
const {
  breadcrumbSchema,
  faqSchema,
  personSchema,
  professionalServiceSchema,
  projectItemListSchema,
  softwareApplicationSchema,
  organizationSchema,
} = await loadModule('src/lib/schema.js');
const { services } = await loadModule('src/data/services.ts');
const { clientConcepts } = await loadModule('src/data/clientConcepts.ts');

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const navHtml = `
      <header>
        <nav aria-label="Main navigation">
          <a href="/" aria-label="Kavya Agrawal Home">Kavya Agrawal (Kavy Agrawal)</a>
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
        <p>&copy; 2026 Kavya Agrawal (Kavy Agrawal) — Civil Lines, Kanpur, Uttar Pradesh 208001, India. Phone: <a href="tel:+918467078545">${PHONE_DISPLAY}</a> | Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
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
  const { routePath, title, description, ogType = 'website', schemas = [], mainHtml } = routeConfig;
  const canonical = `${SITE_URL}${routePath}`;
  const jsonLdScripts = schemas
    .map((s) => `    <script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n');

  let html = baseHtml;

  // Replace head metadata
  html = html.replace(
    /<title[^>]*>[\s\S]*?<\/title>/,
    `<title data-rh="true">${escHtml(title)}</title>`
  );
  html = html.replace(
    /<meta data-rh="true" name="description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<link data-rh="true" rel="canonical" href="[^"]*"\s*\/?>/,
    `<link data-rh="true" rel="canonical" href="${escHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" property="og:type" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:type" content="${escHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" property="og:url" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:url" content="${escHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" property="og:title" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:title" content="${escHtml(title)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" property="og:description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:title" content="${escHtml(title)}" />`
  );
  html = html.replace(
    /<meta data-rh="true" name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:description" content="${escHtml(description)}" />`
  );

  // Replace static homepage JSON-LD block with route-specific JSON-LD
  html = html.replace(
    /<!-- ── JSON-LD: Unified Master Knowledge Graph[\s\S]*?<\/script>/,
    `<!-- ── JSON-LD: Route-Specific Structured Data ────────────── -->\n${jsonLdScripts}`
  );

  // Replace static crawler #root inner HTML with route-specific semantic HTML
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*\n\s*<script type="module"/,
    `<div id="root">${navHtml}\n      <main id="main-content">\n${mainHtml}\n      </main>${footerHtml}\n    </div>\n\n    <script type="module"`
  );

  return html;
}

const baseHtml = fs.readFileSync(DIST_INDEX, 'utf-8');

const routeConfigs = [
  {
    routePath: '/about',
    title: 'About Kavya Agrawal | Full-Stack Developer in Kanpur',
    description:
      'Meet Kavya Agrawal (Kavy Agrawal), full-stack software, website, and Flutter app developer in Kanpur building React, Next.js & SaaS products.',
    ogType: 'profile',
    schemas: [
      personSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'About', url: `${SITE_URL}/about` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>About Kavya Agrawal (Kavy Agrawal)</h1>
          <p>I am Kavya Agrawal (also known professionally as Kavy Agrawal), a full-stack software, website, and B2B SaaS developer based in Civil Lines, Kanpur, Uttar Pradesh, India.</p>
          <p>I build fast React and Next.js business websites, cross-platform Flutter mobile apps, and multi-tenant SaaS platforms with Node.js, Python FastAPI, PostgreSQL, Stripe, and Razorpay.</p>
          <p>Local Kanpur deliveries include the dual-language portal for Saraswati Gyan Mandir Inter College (SGMIC) and live business concepts for Kanpur brands.</p>
          <p><a href="/services/website-development-kanpur">Website Development in Kanpur</a> | <a href="/services/app-development-kanpur">App Development in Kanpur</a> | <a href="/services/saas-development">SaaS Development</a></p>
        </section>`,
  },
  {
    routePath: '/projects',
    title: 'Projects | Software, SaaS & Web Apps — Kavya Agrawal',
    description:
      'Explore production SaaS, AI, web, and Flutter apps engineered by Kavya Agrawal—including VectorCyb, Freelancer CRM, Signal Scout & SafeGuard AI.',
    schemas: [
      projectItemListSchema(projects),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Projects', url: `${SITE_URL}/projects` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>My Projects — Software, SaaS &amp; App Portfolio</h1>
          <p>Production SaaS platforms, web applications, Chrome extensions, and Flutter mobile apps engineered by Kavya Agrawal (Kavy Agrawal) in Kanpur, India.</p>
          ${projects
            .map(
              (p) => `
          <article>
            <h2><a href="/projects/${escHtml(p.slug)}">${escHtml(p.title)}</a></h2>
            <p>${escHtml(p.tagline)}</p>
            <p>${escHtml(p.whatItIs)}</p>
            <p>Tech: ${escHtml(p.tech.join(', '))}</p>
          </article>`
            )
            .join('\n')}
        </section>`,
  },
  {
    routePath: '/client-concepts',
    title: 'Client Concepts | Business Websites — Kavya Agrawal',
    description:
      'Explore 6 live business websites and web apps built by Kavya Agrawal across food, consulting, events, SaaS, and 3D portfolios.',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${SITE_URL}/client-concepts`,
        name: 'Client Concepts — Kavya Agrawal',
        description:
          'Websites and apps designed and built for real businesses as live portfolio concepts.',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: clientConcepts.length,
          itemListElement: clientConcepts.map((c, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: c.title,
            url: c.liveUrl,
          })),
        },
      },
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
            <p>${escHtml(c.description)}</p>
            <p><a href="${escHtml(c.liveUrl)}" rel="noopener noreferrer">Live Preview</a></p>
          </article>`
            )
            .join('\n')}
        </section>`,
  },
  {
    routePath: '/clients',
    title: 'Clients & Case Studies | Kavya Agrawal Kanpur',
    description:
      'Client websites and school portals engineered by Kavya Agrawal in Kanpur, including Saraswati Gyan Mandir Inter College (SGMIC).',
    schemas: [
      professionalServiceSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Clients', url: `${SITE_URL}/clients` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Clients &amp; Case Studies — Kanpur &amp; Global</h1>
          <p>Partnering with schools, local businesses, and startups in Kanpur and worldwide.</p>
          <article>
            <h2>Saraswati Gyan Mandir Inter College (SGMIC), Kanpur</h2>
            <p>Designed and developed the official bilingual English &amp; Hindi website (<a href="https://sgmic.in/" rel="noopener noreferrer">sgmic.in</a>) and educational portal (<a href="https://sgmic.edu.in/" rel="noopener noreferrer">sgmic.edu.in</a>) for SGMIC in Azad Nagar, Kanpur.</p>
          </article>
        </section>`,
  },
  {
    routePath: '/contact',
    title: 'Contact Kavya Agrawal | Hire Developer in Kanpur',
    description:
      'Hire Kavya Agrawal in Kanpur for website development, Flutter mobile apps, or B2B SaaS engineering. Call +91 84670 78545 or send a project brief.',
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
          <h1>Contact Kavya Agrawal (Kavy Agrawal) — Kanpur</h1>
          <p>Need a fast business website, Flutter mobile app, or custom B2B SaaS software? Call directly or send your project brief.</p>
          <ul>
            <li><strong>Phone:</strong> <a href="tel:+918467078545">${PHONE_DISPLAY}</a></li>
            <li><strong>Email:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a></li>
            <li><strong>Location:</strong> Civil Lines, Kanpur, Uttar Pradesh 208001, India</li>
            <li><strong>Hours:</strong> Mon–Sat · 9:00 AM – 8:00 PM IST</li>
          </ul>
          <h2>Kanpur &amp; Global Development Services</h2>
          <p>Available for in-person meetings in Kanpur Nagar and remote collaboration worldwide with full source-code ownership.</p>
        </section>`,
  },
  {
    routePath: '/privacy-policy',
    title: 'Privacy Policy — Kavya Agrawal',
    description:
      "Privacy Policy for Kavya Agrawal's portfolio website. Learn how contact inquiries and technical data are handled and protected.",
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Privacy Policy', url: `${SITE_URL}/privacy-policy` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Privacy Policy</h1>
          <p>Privacy practices for ${escHtml(SITE_URL)}, operated by Kavya Agrawal (Kavy Agrawal) in Kanpur, India.</p>
        </section>`,
  },
  {
    routePath: '/terms-of-service',
    title: 'Terms of Service — Kavya Agrawal',
    description:
      "Terms of Service for Kavya Agrawal's portfolio website, software engineering, and web consulting services.",
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Terms of Service', url: `${SITE_URL}/terms-of-service` },
      ]),
    ],
    mainHtml: `
        <section>
          <h1>Terms of Service</h1>
          <p>Terms governing use of ${escHtml(SITE_URL)} and consulting inquiries with Kavya Agrawal (Kavy Agrawal).</p>
        </section>`,
  },
];

// Dedicated Service pages
for (const svc of services) {
  routeConfigs.push({
    routePath: `/services/${svc.slug}`,
    title: svc.metaTitle,
    description: svc.metaDescription,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/services/${svc.slug}#service`,
        name: svc.schemaName,
        serviceType: svc.serviceType,
        description: svc.metaDescription,
        url: `${SITE_URL}/services/${svc.slug}`,
        provider: { '@id': `${SITE_URL}/#localbusiness` },
        areaServed: svc.areaServed,
      },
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
          <p><a href="tel:+918467078545">Call ${PHONE_DISPLAY}</a> | <a href="/contact">Request Free Project Quote</a></p>
        </section>
        <section>
          <h2>Why Engineering Quality Matters</h2>
          ${svc.overviewParagraphs.map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
        </section>
        <section>
          <h2>What Is Included</h2>
          <ul>
            ${svc.deliverables.map((d) => `<li><strong>${escHtml(d.title)}:</strong> ${escHtml(d.detail)}</li>`).join('\n')}
          </ul>
        </section>
        <section>
          <h2>Project Scopes &amp; Timelines</h2>
          <table>
            <thead><tr><th>Tier</th><th>Ideal For</th><th>Timeline</th><th>Deliverables</th></tr></thead>
            <tbody>
              ${svc.packages
                .map(
                  (pkg) =>
                    `<tr><td>${escHtml(pkg.tier)}</td><td>${escHtml(pkg.idealFor)}</td><td>${escHtml(pkg.timeline)}</td><td>${escHtml(pkg.highlights)}</td></tr>`
                )
                .join('\n')}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${svc.faqs
            .map(
              (f) => `<article><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></article>`
            )
            .join('\n')}
        </section>`,
  });
}

// Project detail pages
for (const project of projects) {
  const rawDesc = project.whatItIs || project.tagline;
  const metaDesc =
    rawDesc.length > 155 ? `${rawDesc.slice(0, 152).replace(/\s+\S*$/, '')}...` : rawDesc;
  const fullTitle = `${project.title} — Kavya Agrawal | ${project.category}`;
  const title = fullTitle.length > 60 ? `${project.title} — Kavya Agrawal` : fullTitle;

  routeConfigs.push({
    routePath: `/projects/${project.slug}`,
    title,
    description: metaDesc,
    ogType: 'article',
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
          <p><strong>What it is:</strong> ${escHtml(project.whatItIs)}</p>
          <p><strong>Who it is for:</strong> ${escHtml(project.whoItsFor)}</p>
          <p><strong>Measurable capability:</strong> ${escHtml(project.measurableCapability)}</p>
          <h2>Key Features</h2>
          <ul>
            ${(project.features || []).map((f) => `<li>${escHtml(f)}</li>`).join('\n')}
          </ul>
          <p><strong>Tech Stack:</strong> ${escHtml((project.tech || []).join(', '))}</p>
        </article>`,
  });
}

let written = 0;
for (const cfg of routeConfigs) {
  const outHtml = buildRouteDocument(baseHtml, cfg);
  const relDir = cfg.routePath.replace(/^\/+/, '');
  const outDir = path.join(DIST_DIR, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), outHtml, 'utf-8');
  written++;
}

console.log(`Prerendered ${written} route HTML files in dist/`);
