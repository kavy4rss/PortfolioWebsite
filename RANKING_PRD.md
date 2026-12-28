# Search Ranking (Google/Bing), Local SEO (Kanpur & UP) & AI Search (AEO/GEO) PRD

- **Branch:** `feat/reel-vault-ranking-push` (branched cleanly with existing `feat/reel-vault-upgrade` edits preserved as requested)
- **Site:** `https://kavyagrawal.vercel.app` (React 18 + Vite 5 + Tailwind CSS, 43 prerendered HTML routes)
- **Date:** 2026-12-28
- **Status:** Temporary PRD / Sprint Audit (remove before final commit)

---

## 1. Reel Dev Vault Skills Loaded (`vault/web.json`)

| Skill ID / Repo | Exact Ranking Rule Contributed |
| :--- | :--- |
| `web-repo-seo-4525d6` (`claude-seo`) & `web-repo-seo-audit-7d30a0` | Full-site technical SEO (crawlability, indexability, CWV/INP), connected schema markup, E-E-A-T quality, sitemap accuracy, and GEO for AI Overviews/ChatGPT/Perplexity. |
| `web-comprehensive-ai-seo-and-g-7023d5` | Direct-answer passage formatting, clean semantic triples (`<dl>` / structured facts), exact keyword intent, entity stacking, and strong E-E-A-T signals for AI search. |
| `web-website-seo-aeo-and-geo-pe-9f6e5d` | Align `sitemap.xml`, `robots.txt`, canonical tags, unique meta titles/descriptions, and internal links across traditional SEO, AEO, and GEO. |
| `web-essential-15-point-website-1dd653` | Pre-launch technical QA: metadata, `robots.txt`, descriptive `alt` text, legal pages, clean responsive breakpoints, and zero dead links. |
| `web-five-step-seo-and-website-7d1ee0` | Strict 1:1 mapping between search intent and target pages (zero cannibalization), Search Console sitemap alignment, and lean LCP performance. |
| `web-avoid-ai-slop-penalties-wi-224dcb` | Honest first-party facts & realistic INR pricing ranges only (zero invented metrics, fake reviews, or raw AI filler). |
| `web-repo-modern-web-guidance-d26af4` & `web-repo-chrome-devtools-7a55b8` | Compositor-only transitions, explicit media dimensions, zero layout thrash, clean HTML semantics, and DevTools-verifiable hygiene. |

---

## 2. Five-Pillar Audit & Opportunity Map

### Pillar 1 — Keyword & Intent Architecture (Zero Cannibalization)
| Canonical Route | Distinct Primary Intent | Meta Title / Desc Status |
| :--- | :--- | :--- |
| `/` | Brand entity (`Kavya Agrawal`) + full-stack/AI developer authority | OK (51 / 146 chars) |
| `/web-developer-kanpur` | Website development, landing pages, redesigns (Kanpur / UP) | OK (52 / 145 chars) |
| `/app-developer-kanpur` | Android/iOS/Flutter mobile app development (Kanpur / UP) | **Tighten** (63 → 50 chars: `Application Developer in Kanpur & UP \| Android & iOS`) |
| `/saas-software-kanpur` | Custom software, ERP, CRM, B2B SaaS (Kanpur / UP) | OK (51 / 150 chars) |
| `/graphic-designer-kanpur` | AI graphic design, branding, print & social creatives (Kanpur / UP) | OK (57 / 149 chars; **add missing `twitter:image:alt`**) |
| `/services/ecommerce-website-kanpur` | E-commerce, Razorpay/UPI & WhatsApp ordering websites | OK (55 / 130 chars) |
| `/blog/*` & `/work/*` | Informational INR cost guides & proof funneling equity to the 4 hubs | All 8 blog titles 48–52 chars, descs 138–157 chars; **fix hardcoded `"Kanpur website?"` CTA copy in `BlogPost.tsx`** |

### Pillar 2 — AI Search / AEO / GEO Citability
- **Gap:** The 4 hub pages lacked a standardized, extractable **"At a Glance"** direct-answer block (`<dl>`) listing scope, typical INR range, timeline, tech stack, and Kanpur/UP coverage near the top of the page.
- **Gap:** `public/llms.txt` still listed RK Tourist Bus Service as `"(domain verification pending)"`.
- **Gap:** `public/llms-full.txt` listed stale **`32 canonical HTML routes`** instead of **`43 canonical HTML routes (index.html + 42 flat .html files)`** and outdated blog summary.
- **Gap:** `public/robots.txt` omitted explicit `Allow: /` blocks for `Bingbot` and `DuckAssistBot` and carried a leftover Next.js `/_next/` disallow rule.

### Pillar 3 — Structured Data & Entity Graph (JSON-LD)
- **CRITICAL BUG FOUND:** `professionalServiceSchema()` in `src/lib/schema.js` had `hasOfferCatalog` pointing to **3 legacy `/services/*` URLs** (`/services/website-development-kanpur`, `/services/app-development-kanpur`, `/services/saas-development`) and omitted `/graphic-designer-kanpur` and `/services/ecommerce-website-kanpur`!
- **Gap:** The 4 pillar hubs emitted `ProfessionalService` + `FAQPage` + `BreadcrumbList`, but lacked an explicit hub-scoped **`Service`** entity linked back to `#localbusiness` via `provider: { '@id': '#localbusiness' }`.
- **Verified Clean:** Zero invalid Carousel items, ISO 8601 `+05:30` datetimes, `addressCountry: "IN"`, `postalCode: "208026"`, complete `Organization` logo (`logo.png`), and `sameAs` across 4 verified profiles.

### Pillar 4 — Internal Linking & Crawl Architecture
- **CRITICAL BUG FOUND:** `navHtml` inside `scripts/prerender-routes.mjs` (injected into **all 42 prerendered route HTML files!**) still linked to old `/services/website-development-kanpur`, `/services/app-development-kanpur`, and `/services/saas-development`!
- **CRITICAL BUG FOUND:** `src/pages/Contact.jsx` lines 184–190 still linked to those same 3 legacy `/services/*` URLs!
- **Gap:** `BlogPost.tsx` linked to sibling blog posts, but didn't include a compact **"Explore Core Service Hubs"** cross-link grid back to all 4 canonical pillars.

### Pillar 5 — Core Web Vitals & Technical Signals
- **Gap:** `ROUTE_LASTMOD` in `scripts/prerender-routes.mjs` trailed `2026-12-28` for updated hubs, `/contact`, and `/blog/*`.
- **Contrast Fix:** `#8D8D9A` location label in `WebDeveloperKanpur.tsx` → `#A0A0AA`.
- **Verified Clean:** LCP hero image uses `fetchPriority="high"`, `loading="eager"`, explicit `width="320" height="320"`, `srcSet` (`256w`, `320w`, `512w`), metric-adjusted font fallbacks with `font-display: swap`, Three.js lazy-loaded after idle paint, and `sitemap.xml` 1:1 with `dist/*.html`.
