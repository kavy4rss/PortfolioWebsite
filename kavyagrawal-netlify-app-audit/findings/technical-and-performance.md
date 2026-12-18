# Technical SEO & Performance Findings — `kavyagrawal.netlify.app`

## Live Crawl Observations (18 Dec 2026)

- **Raw HTTP Check (`GET`)**:
  - `/`, `/about`, `/projects`, `/client-concepts`, `/clients`, `/contact` all return `200 OK` with identical `36,517`-byte `index.html`.
  - `/robots.txt` (`200`, `text/plain`), `/sitemap.xml` (`200`, `application/xml`), `/llms.txt` (`200`, `text/plain`), `/llms-full.txt` (`200`, `text/plain`) resolve directly.
  - `/.well-known/agent-card.json` currently returns `200 text/html` (`36,517` bytes) on live Netlify because the local `netlify.toml` `404` rule has not been deployed yet.
- **Security Headers**:
  - Live site returns `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

## Critical & High Issues

1. **[CRITICAL] Non-Resolving Canonical Domain (`https://kavyagrawal.dev/`)**
   - **Evidence**: `urllib` DNS lookup against `https://kavyagrawal.dev/` returns `ERR URLError [Errno 11001] getaddrinfo failed` (NXDOMAIN). Every route on `kavyagrawal.netlify.app` points `rel="canonical"`, `sitemap.xml`, `og:url`, and JSON-LD `@id` to `kavyagrawal.dev`.
   - **Impact**: Search engines cannot index the canonical target and Screaming Frog flags 16/16 internal pages as `Non-Indexable Canonical`.
   - **Fix**: Either connect `kavyagrawal.dev` in Netlify DNS and enable the 301 redirect in `netlify.toml`, or temporarily set `SITE_URL = 'https://kavyagrawal.netlify.app'` until the custom domain resolves.

2. **[HIGH] Pure CSR SPA Without Route Prerendering**
   - **Evidence**: Non-JS HTTP GET returns homepage fallback HTML for `/about`, `/projects`, `/client-concepts`, `/clients`, and `/contact`.
   - **Impact**: Crawlers that do not run JS (Bing's fast-crawl tier, GPTBot, PerplexityBot, OAI-SearchBot) only index the homepage shell and miss subpage service/project copy.
   - **Fix**: Add a lightweight post-build prerendering script (using Playwright/Chrome or `vite-react-ssg`) to emit real HTML files for every route in `sitemap.xml`.

3. **[HIGH] Live Performance Pending Deployment**
   - **Evidence**: Live PageSpeed Insights Mobile scored `89` Performance (`Speed Index: 6.1s`, `1,270ms` render-blocking requests, `149 KiB` unused JS) due to the blocking `<Loader />`, `PageTransition` firing on initial mount, `805 KB` `three-vendor` preload, and render-blocking font CSS.
   - **Status**: Fixed in local workspace (`main.jsx`, `PageTransition.jsx`, `Hero.jsx`, `vite.config.js`, `index.html`, `index.css`); ready to deploy.

4. **[MEDIUM] Broken External Project Link (`https://vectorcyb.dev`)**
   - **Evidence**: `https://vectorcyb.dev` fails DNS lookup (`getaddrinfo failed`), causing `External No Response` in Screaming Frog.
   - **Fix**: Update `liveUrl` in `src/data/projects.js` to an active URL or remove broken `liveUrl` until live.
