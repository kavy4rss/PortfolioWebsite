# Content, On-Page, SXO, Schema & GEO Findings — `kavyagrawal.netlify.app`

## Route-by-Route Rendered Audit (Live Site)

| Route | Title Len | Desc Len | Words (`<main>`) | Kanpur Mentioned? | Issues |
|---|---:|---:|---:|---|---|
| `/` | 63 | 140 | 785 | Yes | Title omits `Kanpur` & `Website/Software/App Developer`; brand split `Kavy` vs `Kavya` |
| `/about` | **68** | **233** | **188** | **No** | Title >60, Desc >160, thin content (<400 words) |
| `/projects` | **67** | **176** | 364 | **No** | Title >60, Desc >160, omits software/SaaS buyer intent copy |
| `/client-concepts` | **70** | **171** | 321 | Yes | Title >60, Desc >160 |
| `/clients` | **76** | **178** | 306 | Yes | Title >60, Desc >160; strong SGMIC Kanpur proof |
| `/contact` | **66** | **186** | **83** | Yes | Title >60, Desc >160, thin copy (<400 words), no `tel:` or visible address/hours |
| `/projects/vectorcyb` | 45 | **376** | 318 | No | Desc >160 (376 chars), `vectorcyb.dev` external URL fails DNS |

## SXO Score (Commercial & Local Kanpur Intent): 42/100

- **Page-Type Alignment**:
  - **Brand queries (`Kavya Agrawal`, `Kavy Agrawal`)**: **ALIGNED** — homepage `ProfilePage` + `Person` + portfolio matches user intent cleanly.
  - **Commercial/Local queries (`best website developer in Kanpur`, `application developer in Kanpur`, `software & SaaS development`)**: **MISMATCH (High)** — Google SERPs reward dedicated agency/service landing pages showing services, pricing/engagement scope, local Kanpur credibility, client reviews, and direct call/quote CTAs, whereas `/` is framed purely as a personal resume/portfolio.
- **Persona Gaps**:
  1. *Kanpur SMB / School / Local Founder* (looking for a trustworthy website/app builder nearby): Cannot find a phone number (`tel:`), pricing/timeline expectations, or a local Kanpur service page.
  2. *B2B SaaS Founder / Startup* (looking to hire a SaaS/software architect): Sees strong projects (`VectorCyb`, `Freelancer CRM`), but lacks a dedicated SaaS Development service overview, SLA/architecture deliverables, and verified client testimonials.

## Schema & GEO Findings

- **Strengths**: `robots.txt` explicitly permits `Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Applebot`; `SpeakableSpecification` and answer-first paragraphs are present on `/`.
- **Gaps**:
  - **Duplicate JSON-LD on subpages**: Static `@graph` in `index.html` appears on every CSR subpage alongside page-specific Helmet schemas.
  - **Missing `ProfessionalService` schema**: Needed for Kanpur local service entity disambiguation.
  - **Off-site AI entity footprint**: AI answer engines rely heavily on third-party citations (Clutch, GoodFirms, LinkedIn, GitHub, Dev.to, YouTube, Reddit). Building brand mentions on those platforms correlates strongly with AI search citations.
