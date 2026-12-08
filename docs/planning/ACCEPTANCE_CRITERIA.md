# Acceptance Criteria — Homepage

**Date:** 2026-12-09 · Two levels: **Build** (local implementation complete) and **Release** (allowed to merge to `main`). Each criterion is testable; method in brackets.

## 1. Git and scope (Build)

- [ ] B1 All work on `feature/corporate-homepage`; `main` unchanged; nothing pushed, merged or deployed without approval. [`git log main`, `git status`]
- [ ] B2 No new runtime or dev dependencies in `package.json`. [diff]
- [ ] B3 No routes, placeholder pages or sitemap entries for future pages. [`ls dist`, sitemap]
- [ ] B4 Discovery documents preserved. [`git status`]

## 2. Structure and design (Build)

- [ ] B5 Sections appear in this order: Header, Hero, Introduction, Feature cards, Media band, About Us, Media band, Investment Strategy, Media band, Invest In, Footer. [visual + DOM]
- [ ] B6 Original logo displayed unmodified, correct 3.89:1 ratio, links to `/`. [visual, file hash vs supplied master]
- [ ] B7 Nav labels exactly: Home, Investment Thesis, Where We Are, Executive Team, Contact Us. No webmail icon, no search, no Google Translate. [DOM]
- [ ] B8 Tagline text exactly "INVEST. IMPROVE. INNOVATE." [DOM]
- [ ] B9 Colours limited to tokens in `DESIGN_SYSTEM.md`; no gold/purple/neon; no gradients, glassmorphism or decorative shadows; square corners except sector circles. [CSS review]
- [ ] B10 Open Sans served from the site's own origin; no third‑party requests of any kind. [Network panel: all requests same origin]
- [ ] B11 Feature cards: 3 columns ≥ 1024 px, stacked < 640 px; About SIG scrolls to About Us; other two are non‑links with "Coming soon". [manual]
- [ ] B12 Sector grid: 12 labels in original order and wording; 4 columns desktop, 2 columns mobile; semantically accurate SVG icons; no descriptions. [manual]
- [ ] B13 Media bands are static images; no video or autoplay anywhere. [DOM]
- [ ] B14 Read More never links to `/investment-strategy/`; inactive in Phase 1. [DOM]
- [ ] B15 Footer: navy, four groups, inactive future links, dynamic year, no Malaysian contact details unless approved; Saudi HQ (if shown) labelled as Saudi headquarters. [DOM]
- [ ] B16 No testimonials, statistics, awards, returns, client logos or regulatory claims. [content review]

## 3. Rendering and build (Build)

- [ ] B17 `npm run build` is the deployment entry point; output is static files in `dist/` only; `dist-ssr/` absent after build. [ls]
- [ ] B18 `dist/index.html` contains all visible homepage text, one H1, H2/H3 hierarchy, title, description, canonical, OG/Twitter tags and JSON‑LD before any JS runs. [`grep`]
- [ ] B19 With JavaScript disabled, the page is styled, readable and its navigation is reachable. [browser]
- [ ] B20 With JavaScript enabled, no hydration errors or warnings in the console. [browser]
- [ ] B21 `npm run dev` works with HMR. [manual]
- [ ] B22 *(extended in Phase 3, Amendment A: the primary gate also validates typed approval records)* Prerender validator runs and fails the build on: missing placeholder, ≠ 1 H1, dead links, invalid JSON‑LD, missing OG image file, draft content without the local flag. [deliberate negative tests]
- [ ] B23 No Node server, browser or Chromium needed to build or serve. [script review]
- [ ] B44 *(added in Phase 3, Amendment F)* Draft builds (`npm run build:local`) go to `dist-draft/` with noindex, a visible draft banner, `Disallow: /` and a marker file. A failed `npm run build` leaves no `dist/`. [build log, ls]

## 4. Accessibility — WCAG 2.2 AA target (Build)

- [ ] B24 Landmarks: one header, nav (labelled), main, footer; skip link works. [VoiceOver rotor / DevTools]
- [ ] B25 All interactive elements reachable and operable by keyboard; logical order; visible `:focus-visible` ring ≥ 3:1. [manual]
- [ ] B26 *(amended in Phase 3, Amendment C)* Mobile menu is a disclosure: native button with `aria-expanded`/`aria-controls`, Escape closes, focus returns to the toggle, closes on outside click / link activation / resize to desktop, visible focus, no‑JS fallback. **No focus trap and no body scroll lock** (not modal). ~~focus contained while open~~ [manual]
- [ ] B27 Text contrast ≥ 4.5:1 (normal) / 3:1 (large, UI). [DevTools/contrast check]
- [ ] B28 Zoom allowed; content reflows at 320 px width / 400 % zoom without horizontal scrolling. [manual]
- [ ] B29 Alt text per policy; decorative images `alt=""`; icons `aria-hidden`. [DOM]
- [ ] B30 Inactive items are not links/buttons and expose "coming soon" to assistive tech. [VoiceOver]
- [ ] B31 Anchored targets not hidden behind the sticky header (2.4.11). [manual]
- [ ] B32 `prefers-reduced-motion` disables smooth scrolling and transitions. [DevTools emulation]
- [ ] B33 Touch targets ≥ 44 × 44 px on mobile layouts. [DevTools]

## 5. Performance (Build — targets, not guarantees)

- [ ] B34 Lighthouse (mobile, `npm run preview`): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100 where achievable. Scores recorded with date and conditions.
- [ ] B35 Hero is the LCP element, preloaded, `fetchpriority="high"`; all other images lazy.
- [ ] B36 All images have width/height; CLS < 0.1.
- [ ] B37 Image and asset budgets in `IMAGE_REQUIREMENTS.md §3` met (with final images).

## 6. SEO / AEO / GEO / Social (Build)

- [ ] B38 Canonical `https://saudiinvestmentgroupmalaysia.com/`; nothing references the original site's canonical.
- [ ] B39 `robots.txt` with sitemap line; `sitemap.xml` lists `/` only.
- [ ] B40 JSON‑LD Organization/WebSite/WebPage contain only approved (or, locally, draft‑gated) fields; no registration, licence, rating or unverified relationships.
- [ ] B41 Display name identical across H1, title, logo alt, `og:site_name`, JSON‑LD and copyright.
- [ ] B42 OG/Twitter tags complete with absolute HTTPS image URL; image 1200 × 630, ≤ 300 KB (when the image exists).
- [ ] B43 No FAQ content; no promises of AI visibility in any copy.

## 7. Release criteria (before merge to `main`)

- [ ] R1 All release blockers in `CONTENT_APPROVAL_MATRIX.md` approved and recorded (who/when/evidence).
- [ ] R2 `npm run build` without the draft flag succeeds.
- [ ] R3 Media rights register complete for every file in `public/images/`.
- [ ] R4 Logo master supplied and in use; logo usage confirmed.
- [ ] R5 Hostinger deploy branch and Node version confirmed in hPanel.
- [ ] R6 Explicit written approval from the owner to push, open a PR and merge.
- [ ] R7 Post‑deploy (on production, after approval): HTTPS and non‑www redirects return a single 301; security headers present; 404 page returns 404; social previews checked on the five platforms and recorded (until done, report them as "not tested"); Search Console/Bing sitemap submitted by the owner.


## 8. Phase 3.1 additions (image integration and visual refinement)

Results are recorded in `docs/qa/PHASE_3_1_ACCEPTANCE_RESULTS.md`.

- [ ] P1 All eight supplied images audited (format, size, content, watermark, provenance) before integration. [`docs/assets/IMAGE_AUDIT.md`]
- [ ] P2 Every placeholder replaced; no placeholder file shipped in `public/`. [`ls public/images`, DOM `data-placeholder`]
- [ ] P3 No image upscaled; AVIF + WebP + JPEG fallback; sizes within the Phase 3.1 targets. [optimization report]
- [ ] P4 Logo unmodified, +10–20 % larger, ratio 3.889 at all widths. [hash, DOM measurement]
- [ ] P5 Hero preload matches the `<picture>` choice; one hero download per page load. [network log]
- [ ] P6 About Us and Investment Strategy share one text column (same left edge and width, 65–80 characters per line). [DOM measurement]
- [ ] P7 Visual review mode (`?review=clean`) hides inline markers only in draft/dev output; production HTML containing it is rejected. [test:gate C27/C28]
- [ ] P8 Unverified image rights still block the production build. [test:gate A16–A18, `npm run build`]
