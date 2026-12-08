# Phase 2 Report — Design Specification and Technical Architecture

**Date:** 2026-12-09 · **Branch:** `feature/corporate-homepage` (verified) · **Scope:** planning only. No application code, packages, config, images, commits, pushes, merges or deployments.

## 1. Design direction
*Preserve Identity. Modernize Experience.* Same section order, nav labels, tagline, logo and single‑navy identity (#265174, wordmark #395E84, grey #676767, white, Open Sans); square, sober components; modernised imagery, spacing, type, mobile, accessibility and crawlable HTML. Derived tints only; no new hues. → `DESIGN_SPECIFICATION.md`, `DESIGN_SYSTEM.md`

## 2. Homepage sections
Header (white, sticky, logo left, 5 original labels, hamburger < 1024 px, webmail removed) → static hero image (no text/CTA) → Introduction (decorative "SIG", **H1 = confirmed display name**, tagline) → 3 cards (About SIG = in‑page link; other two "Coming soon") → band 1 (collaboration) → About Us (draft, attributed to Saudi Investment Group) → band 2 (growth) → Investment Strategy (Read More inactive) → band 3 (sustainability) → Invest In (12 original labels, new accurate SVG icons, 4/2 columns) → navy footer (4 groups, inactive future links, Saudi HQ only if approved and labelled as such, dynamic year). Original copyright grey failed contrast (1.87:1); replaced.

## 3. Component architecture
`App` composes `Header`/`MobileNavigation`/`SkipLink`, seven home sections, `Footer`; shared `NavItem` (one rule for live/anchor/planned targets — no dead links), `ResponsiveImage`, `SectorIcon`, `DraftMarker`. All content and URLs live in `config/{site,navigation,seo,images}.ts` and `data/{company,investmentSectors}.ts` with approval status and provenance. → `COMPONENT_SPECIFICATION.md`

## 4. Rendering architecture
Build‑time prerender with React 19's `react-dom/static` `prerender` (verified present in installed react‑dom 19.2.0), `hydrateRoot` in production, `createRoot` fallback in dev. Head metadata and JSON‑LD static in `index.html`. No router, no server, no browser. → `PRERENDERING_PLAN.md`

## 5. Build strategy
`npm run build` = `tsc -b && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`. Output only `dist/`; `dist-ssr/` deleted and git‑ignored. Validator fails the build on missing content, ≠ 1 H1, dead links, bad JSON‑LD, or **draft content** (release gate; `build:local` allows drafts). No new dependencies. Node ≥ 18 (22 pinned); Hostinger's build Node version unverified. `base` to change to `'/'`. → `TECHNICAL_ARCHITECTURE.md`

## 6. SEO, AEO, GEO
Canonical `https://saudiinvestmentgroupmalaysia.com/`, `en-MY`, zoom allowed, single H1 + clean H2/H3 outline, landmarks, robots.txt, sitemap with `/` only, JSON‑LD Organization/WebSite/WebPage emitting only approved fields, HTTPS + non‑www 301. AEO/GEO: one consistent name, explicit verified relationship wording, factual copy, provenance, no FAQ, optional `llms.txt`, no promised outcomes. → `SEO_AEO_GEO_SPECIFICATION.md`

## 7. Social sharing
Full OG + Twitter `summary_large_image` tags in static HTML; 1200 × 630 JPEG ≤ 300 KB at `/images/social/og-image.jpg` (versioned name recommended), unmodified logo on white panel over a licensed navy‑treated background. Not created yet (needs logo master and licensed background). Testing procedure documented; **no platform preview has been tested.** → `SOCIAL_SHARING_SPECIFICATION.md`

## 8. Image requirements
Hero 2880 × 1200 (12:5) + mobile 1200 × 900 crop, AVIF ≤ 180 KB; cards 3:2 1500 × 1000, ≤ 60 KB; bands 16:5 2880 × 900, ≤ 150 KB; AVIF/WebP/JPEG `<picture>` + srcset; versioned filenames; placeholders until licensed; media rights register. No original site photos reused without a confirmed licence. → `IMAGE_REQUIREMENTS.md`

## 9. Future page readiness
Each page = its own prerendered `dist/<route>/index.html`; route registry + `render(path)`; activation by flipping `planned → live` in `navigation.ts`; sitemap generated from approved routes; validator blocks live links to missing pages. Nothing created now. → `FUTURE_PAGE_ARCHITECTURE.md`

## 10. Content approval
32 items tracked; release blockers: display name, legal entity, relationship wording, all three About Us paragraphs, strategy text/list, sector list for Malaysia, investment activities, Saudi HQ display, copyright holder, logo master + usage, legal line, all image licences. Six release gates (content, mechanical, entity accuracy, media rights, quality, deployment safety). **Logo: no supplied file in the repository (checked 2026‑12‑09); only the discovery reference PNG exists → pending.** → `CONTENT_APPROVAL_MATRIX.md`

## 11. Implementation sequence
T1 safety check → T2 commit docs (if approved) → **T3 prerender scaffold on Hello World first** → T4 tokens/fonts → T5 config/data → T6 common components → T7 header → T8 footer → T9 sections → T10 images → T11 metadata/robots/sitemap → T12 validator + gate → T13 `.htaccess`/404 → T14 README → T15 verification → T16 stop and report. → `IMPLEMENTATION_PLAN.md`, `ACCEPTANCE_CRITERIA.md`

## 12. Technical risks
Unapproved claims shipping (gate + matrix); missing logo master; image licences; Hostinger Node version and deploy branch unverified; `.htaccess` directive support (`<If>`) unverified; stale caching of un‑hashed public files under today's `.htaccess` rule; CSP breakage (Report‑Only first); hydration mismatch (rules defined).

## 13. Remaining decisions
Owner: approve plan and Proposed decisions (`DECISION_LOG.md`), commit docs and exclude 23 MB screenshots (D‑28), image sourcing route, `.htaccess`/404 changes, AI crawler policy. Client: display name, legal entity, Saudi–Malaysia relationship, which About/Strategy claims apply, sector list, Saudi HQ display, contacts, copyright holder, logo master and favicon crop, image licences, Contact Us behaviour, legal line wording. Hosting: confirm deploy branch and build Node version in hPanel.

## 14. Files created
```
docs/planning/
  DESIGN_SPECIFICATION.md        COMPONENT_SPECIFICATION.md    SEO_AEO_GEO_SPECIFICATION.md
  DESIGN_SYSTEM.md               CONTENT_APPROVAL_MATRIX.md    SOCIAL_SHARING_SPECIFICATION.md
  TECHNICAL_ARCHITECTURE.md      IMAGE_REQUIREMENTS.md         FUTURE_PAGE_ARCHITECTURE.md
  PRERENDERING_PLAN.md           IMPLEMENTATION_PLAN.md        ACCEPTANCE_CRITERIA.md
  DECISION_LOG.md                PHASE_2_REPORT.md
```
Nothing else in the repository changed. **Stopped — waiting for explicit approval before homepage implementation.**
