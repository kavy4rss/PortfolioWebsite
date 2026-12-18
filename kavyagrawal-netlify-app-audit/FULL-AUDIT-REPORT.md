# Full SEO, Local & SXO Audit Report — `https://kavyagrawal.netlify.app/`

**Audit Date:** 18 December 2026  
**Target Goals:** Rank #1 for brand terms (`Kavya Agrawal`, `Kavy Agrawal`), software/website/SaaS development, and Kanpur local queries (`best developer in Kanpur`, `website developer in Kanpur`, `application developer in Kanpur`).  
**Business Type:** Hybrid Personal Engineering Brand & Local Software/Web/App Agency (Kanpur, India + Remote Worldwide).

---

## Executive Summary

| Metric | Score | Notes |
|---|---:|---|
| **Overall SEO Health Score** | **68 / 100** | Strong foundation on `/` after recent fixes; held back by dead canonical domain (`kavyagrawal.dev`), CSR-only subpages, and title/meta overflows |
| **Local SEO Score (Kanpur)** | **38 / 100** | Missing service pages, `ProfessionalService` schema, real `tel:` NAP, GBP & Indian/agency directories |
| **SXO Score (Commercial Intent)** | **42 / 100** | Personal portfolio framing mismatches commercial SERPs expecting dedicated service pages, testimonials & local proof |

### Category Breakdown

| Category | Weight | Score | Key Evidence |
|---|---:|---:|---|
| Technical SEO | 22% | 58 | `kavyagrawal.dev` NXDOMAIN canonicals; CSR subpages serve identical raw HTML; `vectorcyb.dev` NXDOMAIN |
| Content Quality | 23% | 68 | `/` has 785 words, but `/about` (188w) & `/contact` (83w) are thin; zero dedicated service pages |
| On-Page SEO | 20% | 66 | 6/7 live routes have titles >60 chars or descriptions >160 chars; `/` title omits Kanpur & Website/App Developer |
| Schema / Structured Data | 10% | 78 | Strong `Person`/`Organization`/`ItemList`, but missing `ProfessionalService` and uses dummy `+91-9000000000` |
| Performance (CWV) | 10% | 84 | Live mobile 89/100; local workspace fixes (`three-vendor` off mobile, no blocking loader, WebP hero) ready to deploy |
| AI Search Readiness (GEO + Agentic) | 10% | 76 | AI crawlers allowed; local `llms.txt` & `.well-known` 404 pending deploy; off-site citations missing |
| Images | 5% | 90 | All images have `alt` + `width`/`height`; Hero & Client Concepts in WebP; About/Clients still have JPGs |

---

## Top 5 Highest-Leverage Constraints (Unblock Everything Else)

1. **Canonical Domain (`kavyagrawal.dev`) Returns NXDOMAIN**: Every page on `kavyagrawal.netlify.app` tells Google to index `kavyagrawal.dev`, which does not resolve in DNS yet. **Nothing ranks #1 while Google thinks your canonical domain is dead.**
2. **No Dedicated Service / Kanpur Intent Pages**: Google's top results for `website developer in Kanpur` and `application developer in Kanpur` are agencies with dedicated service pages (`Webixy`, `Systoo`, `Webcity`, `Techies Gateway`, `Web Eras`). You currently have no `/services/*` pages.
3. **Placeholder Phone (`+91-9000000000`) & Missing `ProfessionalService` NAP**: Blocks local pack trust, click-to-call conversions, and GBP NAP alignment.
4. **CSR-Only Subpages**: Without prerendering, non-JS crawlers (Bing/ChatGPT Search, PerplexityBot, OAI-SearchBot) only read homepage fallback HTML on `/about`, `/projects`, `/client-concepts`, `/clients`, and `/contact`.
5. **Zero Off-Site Directory & Review Signals**: No Google Business Profile reviews, Bing Places, Clutch, GoodFirms, Justdial, or Sulekha listings—where Kanpur commercial competitors and AI engines source rankings.

## Top 5 Quick Wins (This Week)

1. **Resolve canonical domain** (point `kavyagrawal.dev` DNS to Netlify + enable 301 redirect, or temporarily switch `SITE_URL` to `https://kavyagrawal.netlify.app`).
2. **Deploy local workspace build** (already contains Speed Index / `three-vendor` deferral, font optimization, `llms.txt`, `.well-known` 404, and CSP header).
3. **Replace `+91-9000000000`** with your real phone number, add `tel:` links, visible Civil Lines Kanpur address, and `ProfessionalService` schema.
4. **Tighten all route `<title>` (`<=60` chars) and `<meta name="description">` (`120–158` chars)** and add `Kanpur` + `Website, App & SaaS Developer` to `/`.
5. **Claim & verify Google Business Profile + Bing Places** using exact NAP and link to your live portfolio.

---

## Detailed Findings
- [Technical & Performance Findings](findings/technical-and-performance.md)
- [Local SEO (Kanpur) Findings](findings/local-seo-kanpur.md)
- [Content, On-Page, SXO, Schema & GEO Findings](findings/content-onpage-sxo.md)
- [Prioritized 4-Phase Action Plan](ACTION-PLAN.md)
