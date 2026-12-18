# Prioritized Action Plan to Rank #1 — Kavya Agrawal (Kavy Agrawal)

## Dependency Sequence (Do in Order)

```text
[1. Fix Canonical DNS / SITE_URL] ──▶ [2. Deploy Performance + Agentic Fixes]
         │
         ▼
[3. Real NAP + ProfessionalService Schema + Title/Meta Cleanup]
         │
         ├──▶ [4. Build 3 Dedicated Service Pages + Prerender Routes]
         │
         └──▶ [5. Claim GBP, Bing Places & Kanpur/Agency Directories + Collect 10+ Reviews]
```

---

## Phase 1: Critical Unblockers (Week 1)

1. **Fix Canonical Target (`CRITICAL`)**
   - *First principle*: A page canonicalized to an NXDOMAIN host (`kavyagrawal.dev`) cannot consolidate PageRank.
   - *Action*: Either point `kavyagrawal.dev` DNS to Netlify and uncomment the 301 redirect in `netlify.toml`, **or** update `SITE_URL` in `src/seo.config.js` (and `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt`) to `https://kavyagrawal.netlify.app` until `kavyagrawal.dev` is purchased/active.
   - *Verify*: `curl -I https://kavyagrawal.dev/` returns `200`, or `rel="canonical"` self-references `https://kavyagrawal.netlify.app/...`.

2. **Deploy Pending Local Performance & Agentic Fixes (`HIGH`)**
   - Push current workspace build (`main.jsx`, `PageTransition.jsx`, `Hero.jsx`, `vite.config.js`, `index.html`, `llms.txt`, `netlify.toml`) to Netlify.
   - *Verify*: Re-run PageSpeed Insights Mobile (target `95+`) and confirm `/.well-known/agent-card.json` returns `404`.

3. **Replace Placeholder Phone & Publish Consistent NAP (`HIGH`)**
   - Replace `+91-9000000000` in `src/seo.config.js` and `index.html` with your real business phone.
   - Add clickable `tel:` link, WhatsApp/inquiry CTA, business hours (`Mon–Sat, 09:00–20:00 IST`), and `Civil Lines, Kanpur, Uttar Pradesh 208001, India` visibly in `Footer.jsx` and `Contact.jsx`.

4. **Fix Dead External Link `vectorcyb.dev` (`MEDIUM`)**
   - Update `liveUrl` for `VectorCyb` in `src/data/projects.js` to a live URL or `#` (falling back to `/projects/vectorcyb` + GitHub link) so Screaming Frog reports `0` dead external links.

---

## Phase 2: On-Page, Local Schema & Service Landing Pages (Weeks 2–3)

5. **Align Homepage & Brand Spelling (`HIGH`)**
   - Update homepage `<title>` (57 chars):
     `Kavya Agrawal | Software, Website & SaaS Developer Kanpur`
   - Keep `<h1>` as `Kavya Agrawal` (with subtitle/role line explicitly stating `Website, Mobile App & B2B SaaS Developer in Kanpur — also known as Kavy Agrawal`) so both `Kavya Agrawal` and `Kavy Agrawal` rank #1 without losing commercial relevance.

6. **Fix Truncated Titles (`<=60` chars) & Meta Descriptions (`120–158` chars) Across All Routes (`MEDIUM`)**
   - `/about`: Title `About Kavya Agrawal | Full-Stack Developer Kanpur` (49 chars); Desc ~148 chars.
   - `/projects`: Title `Projects | SaaS, AI & Web Apps by Kavya Agrawal` (47 chars); Desc ~148 chars.
   - `/client-concepts`: Title `Client Concepts | Live Business Sites — Kavya Agrawal` (53 chars); Desc ~152 chars.
   - `/clients`: Title `Clients & Case Studies | Kavya Agrawal Kanpur` (45 chars); Desc ~148 chars.
   - `/contact`: Title `Contact Kavya Agrawal | Hire Developer in Kanpur` (48 chars); Desc ~145 chars.
   - `/projects/:slug`: Ensure `ProjectDetail.jsx` truncates/uses `project.tagline` + concise summary (`<=155` chars) instead of concatenating long paragraphs (currently `376` chars on `vectorcyb`).

7. **Add `ProfessionalService` Schema (`HIGH`)**
   - Add a `ProfessionalService` JSON-LD builder in `src/lib/schema.js` with `name: "Kavya Agrawal - Website & App Development"`, `address` (Kanpur 208001), `geo` (`26.4499, 80.3319`), `areaServed` (`Kanpur`, `Uttar Pradesh`, `India`, `Worldwide`), `priceRange: "$$"`, `openingHoursSpecification`, and `hasOfferCatalog` covering Website Development, Mobile App Development (Flutter), and B2B SaaS Development.

8. **Create 3 Dedicated Service Pages (`CRITICAL` for Kanpur #1)**
   - `/services/website-development-kanpur` — Custom React/Next.js business websites, e-commerce, SEO, speed (95+ Lighthouse), Kanpur case studies (`SGMIC`, `ZaikeWala`, `The Milkshake Co.`), pricing tiers, FAQ, and `Service` schema (800+ words).
   - `/services/app-development-kanpur` — Flutter iOS & Android apps, offline-first sync, payment gateways (Razorpay/Stripe), push notifications, case studies (`SafeGuard AI`), FAQ (800+ words).
   - `/services/saas-development` — Multi-tenant B2B SaaS architecture, auth/RBAC, Stripe/Razorpay billing, FastAPI/PostgreSQL/AI integration, case studies (`VectorCyb`, `Freelancer CRM`), FAQ (800+ words).
   - Link these 3 pages from Navbar/Footer/Home `"What I Build"` cards so every page is within 1–2 clicks of `/`.

9. **Prerender Routes at Build Time (`HIGH`)**
   - Add a post-build prerendering step (`scripts/prerender.mjs` via Playwright/Chrome during `npm run build` or `vite-react-ssg`) so every route in `sitemap.xml` ships route-specific HTML, `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, body copy, and route-specific JSON-LD (without duplicating the homepage `@graph`).

---

## Phase 3: Off-Page Authority, Local Pack & AI Citations (Month 2)

10. **Google Business Profile & Bing Places (`CRITICAL` for Local Pack & ChatGPT)**
    - Claim **Google Business Profile** (`Kavya Agrawal - Website & App Development`, Primary category: *Software company*, Secondary: *Website designer*, *Mobile phone app developer* / *Computer consultant*) following `SEO-INFRA-CHECKLIST.md` — **after** setting your real phone on the site.
    - Claim **Bing Places** and **Apple Business Connect** (Bing Places directly feeds ChatGPT Search & Copilot local answers).
    - Note: Link GBP website to `/` or a clean service hub with UTM tracking only if helpful, keeping NAP 100% identical across site, GBP, and directories.

11. **Review Velocity & Local Citations (`HIGH`)**
    - Ask real clients (e.g., SGMIC administration, freelance/agency clients) for genuine Google reviews that naturally mention *"website development in Kanpur"* or *"app development"*. Aim for 10+ reviews steadily (no bursts or gating).
    - List consistent NAP profiles on **Clutch**, **GoodFirms**, **Justdial**, **Sulekha**, **IndiaMART**, **Crunchbase**, and **LinkedIn Services**.

12. **Authority & Content Depth (`MEDIUM`)**
    - Expand `/about` (to 450+ words) and `/contact` (to 350+ words, adding lazy-loaded Civil Lines, Kanpur map embed or directions link).
    - Publish 3–4 original engineering case studies / technical guides (e.g. on `/blog` or Dev.to/Hashnode + YouTube demos) linking back to your service pages to earn editorial backlinks and AI Search mentions.

---

## Leading Indicators to Track Weekly
- Google Search Console: Domain verified, 100% sitemap URLs `Indexed` (not `Alternate page with proper canonical tag` or `Duplicate without user-selected canonical`), impressions rising for `Kanpur` + `developer` queries.
- Google Business Profile: Review count (`0 → 10+`), calls, website clicks, direction requests.
- PageSpeed Insights Mobile: Performance `95+`, Agentic Browsing `3/3` or `4/4` (with `llms.txt` valid and no HTML `.well-known` false positives).
