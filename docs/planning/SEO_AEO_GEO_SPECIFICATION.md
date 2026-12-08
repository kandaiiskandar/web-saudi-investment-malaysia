# SEO, AEO and GEO Specification

**Status:** Specification · **Date:** 2026-12-09
**Canonical URL [Confirmed]:** `https://saudiinvestmentgroupmalaysia.com/` (HTTPS, non‑www, trailing slash for the root).
**Principle [Confirmed]:** only verified and approved facts. No copied canonical from the original site. No registration numbers, licences, addresses, ratings or relationships unless approved. No promised rankings or AI citations.

Draft values below are for **local builds only** and are tracked in `CONTENT_APPROVAL_MATRIX.md §6`.

---

## 1. Document head (static in `index.html`)

```html
<!doctype html>
<html lang="en-MY">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add('js')</script>
  <title>{M-01 title}</title>
  <meta name="description" content="{M-02 description}">
  <link rel="canonical" href="https://saudiinvestmentgroupmalaysia.com/">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#265174">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/open-sans-latin-variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" as="image" type="image/avif" imagesrcset="…hero avif srcset…" imagesizes="100vw" fetchpriority="high">
  <!-- Open Graph + Twitter: SOCIAL_SHARING_SPECIFICATION.md §2 -->
  <!-- JSON-LD: §5 below -->
</head>
```

| Item | Specification | Status |
|------|---------------|--------|
| Title | 50–60 chars, entity name first. Draft: `Saudi Investment Group Malaysia — Invest. Improve. Innovate.` (60) | Draft (C‑01) |
| Meta description | 140–160 chars from approved copy only; must state what the entity is and does. Cannot be finalised until C‑04 + C‑12. Local builds use placeholder text that the release gate blocks | Pending |
| Canonical | Absolute, self‑referencing, HTTPS, non‑www | Confirmed |
| `lang` | `en-MY` (English, Malaysia) — recommendation; `en` acceptable | D‑18 |
| Robots meta | `index, follow, max-image-preview:large` in production. **Before launch**, the live Hello World page is indexable — recommend `noindex` only if the client wants (OQ 28); not part of this branch | Recommendation |
| Viewport | Zoom allowed (no `maximum-scale`, no `user-scalable=0`) | Confirmed fix |
| Charset | UTF‑8 first in head | — |

**Draft vs production metadata [Confirmed separation]:** `config/seo.ts` holds each value with `status`. The release gate fails the production build if any head value is `draft`. During local work, drafts are visible but cannot ship.

## 2. Heading hierarchy

```
H1  {Confirmed display name}                     (Introduction)
  H2  Highlights (visually hidden)               (Feature cards)
    H3  About SIG / Investment Thesis / Where We Are
  H2  About Us
  H2  Investment Strategy
    H3  The Strategy
  H2  Invest In
  H2  About SIG | The Company | Investment Strategy | Corporate Address   (footer groups)
```

Rules: exactly one H1; no skipped levels; sector labels are list items (not H4 as in the original); uppercase applied by CSS, not typed in caps (screen readers may spell all‑caps text letter by letter).

## 3. Semantic landmarks

`<header>` (banner) · `<nav aria-label="Main">` · `<main id="main">` · `<section aria-labelledby>` per content section · `<footer>` (contentinfo) · `<address>` for the HQ block (if approved). Skip link first in DOM.

## 4. Images

Alt policy in `IMAGE_REQUIREMENTS.md §4`. Logo alt = display name. Decorative bands `alt=""`. Width/height always set. Hero preloaded. No images in CSS backgrounds for meaningful content.

## 5. Structured data (JSON‑LD in initial HTML)

One `<script type="application/ld+json">` with an `@graph`. **Only approved fields are emitted in production**; the draft version contains only `name`, `url`, `logo`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://saudiinvestmentgroupmalaysia.com/#organization",
      "name": "{C-01 display name}",
      "alternateName": "SIG",
      "url": "https://saudiinvestmentgroupmalaysia.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://saudiinvestmentgroupmalaysia.com/images/branding/{logo file}",
        "width": 0, "height": 0
      },
      "description": "{approved factual description, C-12}",
      "legalName": "{C-02, only if exists}",
      "parentOrganization": {
        "@type": "Organization",
        "name": "Saudi Investment Group",
        "url": "https://www.saudi-investment-group.com/"
      },
      "address": "{only an approved Malaysian address, C-15}",
      "email": "{only if approved, C-14}",
      "sameAs": []
    },
    {
      "@type": "WebSite",
      "@id": "https://saudiinvestmentgroupmalaysia.com/#website",
      "url": "https://saudiinvestmentgroupmalaysia.com/",
      "name": "{C-01 display name}",
      "inLanguage": "en-MY",
      "publisher": { "@id": "https://saudiinvestmentgroupmalaysia.com/#organization" }
    },
    {
      "@type": "WebPage",
      "@id": "https://saudiinvestmentgroupmalaysia.com/#webpage",
      "url": "https://saudiinvestmentgroupmalaysia.com/",
      "name": "{M-01 title}",
      "description": "{M-02 description}",
      "isPartOf": { "@id": "https://saudiinvestmentgroupmalaysia.com/#website" },
      "about": { "@id": "https://saudiinvestmentgroupmalaysia.com/#organization" },
      "primaryImageOfPage": "https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg",
      "inLanguage": "en-MY"
    }
  ]
}
```

Field rules:

| Field | Emit when |
|-------|-----------|
| `name`, `url`, `logo` | Always (draft until C‑01/C‑19) |
| `description` | C‑12 approved |
| `legalName` | C‑02 approved and a Malaysian entity exists |
| `parentOrganization` | C‑04 approved **and** the relationship is parent/subsidiary or branch. For other relationships use no property and describe it in text only |
| `address`, `telephone`, `email` | Approved Malaysian details only. The Saudi HQ is **not** emitted as this organisation's address unless the client confirms they are the same legal entity |
| `foundingDate` | Only for the entity named, if approved (2014 belongs to the Saudi entity) |
| `sameAs` | Official profiles that exist (none found in discovery) |
| `areaServed` | Only if approved wording exists |
| `knowsAbout` | Not used (sector list pending) |

No `FAQPage`, `Review`, `AggregateRating`, `FinancialProduct`, or `Corporation` with registration ids. **[Confirmed]**
Validation: Schema.org validator and Google Rich Results Test after deployment of a preview build (the test needs a public URL or pasted code — pasted code works locally).

## 6. robots.txt and sitemap

`public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://saudiinvestmentgroupmalaysia.com/sitemap.xml
```

`public/sitemap.xml` — **only live routes [Confirmed]**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://saudiinvestmentgroupmalaysia.com/</loc>
    <lastmod>{release date YYYY-MM-DD}</lastmod>
  </url>
</urlset>
```

No `changefreq`/`priority` (ignored by Google). In Phase 2 the sitemap is generated by `prerender.mjs` from the list of rendered routes (see `FUTURE_PAGE_ARCHITECTURE.md`). AI crawler policy (GPTBot, ClaudeBot, Google‑Extended, PerplexityBot…): allowed by default; the client may choose to block — record as decision D‑19.

## 7. HTTPS and canonical host

- 301 `http://*` and `https://www.` → `https://saudiinvestmentgroupmalaysia.com/` in one hop (`.htaccess`, `TECHNICAL_ARCHITECTURE.md §9`).
- HSTS introduced gradually.
- SSL certificate covering apex and www must be active in Hostinger (verify; not changed in this phase).
- Internal links root‑relative (`/`, `#about`); absolute URLs only in head metadata, JSON‑LD and sitemap.

## 8. Crawlability & mobile

- Full content in initial HTML (prerendered); verify with `curl -s https://… | grep '<h1'` after deploy.
- No content behind JS‑only interactions; mobile menu list exists in HTML.
- No dead links; inactive items are text.
- Mobile: responsive, tap targets ≥ 44 px, base font 16 px+, no horizontal scroll at 320 px.
- Custom 404 returns HTTP 404 (not soft 404) with `noindex` (D‑16).
- Post‑launch (client accounts): Google Search Console + Bing Webmaster Tools verification via DNS TXT (preferred — no meta tag needed), submit sitemap.

## 9. AEO / GEO plan

Goal: make it easy for search and answer engines to identify the entity correctly and describe it factually. **No outcome is promised.**

| Area | Implementation | Depends on |
|------|----------------|-----------|
| Entity identification | H1 = display name; same string in `<title>`, logo alt, `og:site_name`, JSON‑LD `name`, footer copyright | C‑01 |
| Consistent naming | One long form + "SIG" as the only short form. Do not alternate "the Company", all‑caps variants, or other domains | C‑01, C‑03 |
| Entity statement | One plain sentence near the H1 (Introduction) once approved: "{Legal/display name} is {relationship} of Saudi Investment Group, {activity}, based in {city}, Malaysia." | C‑02, C‑04, C‑12, C‑15 |
| Explicit relationship | Text + JSON‑LD `parentOrganization` only when verified; otherwise About Us is explicitly attributed to "Saudi Investment Group" so AI systems do not attribute the Saudi history/AUM to a Malaysian entity | C‑04 |
| Factual descriptions | Remove/attribute superlatives ("leading global") unless approved; keep sentences short and declarative | C‑05 |
| Semantic structure | Landmarks, heading outline, `<ul>` for sectors and strategy list, `<address>` | — |
| Sector terminology | Exact sector labels (one canonical list) reused in Phase 2 pages; no synonyms drift ("Marine Services & Oil Trading" stays identical) | C‑10 |
| Machine‑readable info | JSON‑LD graph (§5); sitemap; robots | — |
| Crawlable HTML | Prerendering | — |
| Metadata consistency | Single source `config/seo.ts`/`site.ts`; build check compares HTML head to config | — |
| Source provenance | Each content block keeps `source` in `data/company.ts` (internal, not rendered); this planning set records origin (saudi-investment-group.com, captured 2026‑12‑08) and approval date | — |
| No artificial FAQ | None added **[Confirmed]** | — |
| `llms.txt` (optional, experimental) | `/llms.txt` with the approved entity statement, the approved description and the list of live URLs. No claims beyond the page content. Low cost; benefit uncertain; can be omitted. Decision D‑20 | All approvals |
