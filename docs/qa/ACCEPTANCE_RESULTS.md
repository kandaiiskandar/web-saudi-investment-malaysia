# Acceptance Results — Phase 3

**Date:** 2026-12-09 · Criteria from `docs/planning/ACCEPTANCE_CRITERIA.md`, with B26 amended (Amendment C) and B22 and B17 extended (Amendments A and F). Evidence is in `docs/qa/TEST_REPORT.md`.
**Implemented** = code exists · **Verified** = run and observed · **Pending** = waits on approvals or assets · **Failed** · **Not Tested**.

## Build criteria

| ID | Criterion (short) | Status | Note |
|----|-------------------|--------|------|
| B1 | Work on `feature/corporate-homepage`; `main` untouched; nothing pushed | Verified | `main` = `origin/main` = `b038458` (unchanged). No commits, no push |
| B2 | No new dependencies | Verified | Only `scripts` changed in `package.json` |
| B3 | No future routes / pages / sitemap entries | Verified | Output has only `index.html`; `routes = ['/']`; draft has no sitemap |
| B4 | Discovery docs preserved | Verified | `docs/discovery/` unchanged (screenshots/raw now git-ignored, still on disk) |
| B5 | Section order | Verified | Header, Hero, Intro, Cards, Band 1, About, Band 2, Strategy, Band 3, Invest In, Footer |
| B6 | Original logo unmodified, 3.89:1, links to `/` | Verified (reference file) / **Pending** (master) | SHA-256 identical to the discovery file. Measured ratio 3.889. Master logo not supplied (C-19) |
| B7 | Nav labels exact; no webmail, search or Translate | Verified | Home, Investment Thesis, Where We Are, Executive Team, Contact Us |
| B8 | Tagline exact | Verified | `INVEST. IMPROVE. INNOVATE.` |
| B9 | Token colours only; no gradients, glass, decorative shadows; square corners | Verified (CSS review) | Only the navy family, #676767 and white. Circles only on sector icons. No `box-shadow`, no CSS gradients in the site |
| B10 | Open Sans self-hosted; no third-party requests | Verified | 0 cross-origin requests |
| B11 | Cards 3 cols ≥ 1024 / stacked < 640; About SIG → About Us; others "Coming soon" | Verified | 3 columns from 720 px (I-25) |
| B12 | 12 sectors, original order and wording, 4/2 columns, accurate icons, no descriptions | Verified / **Pending** (C-10, C-11 approval) | |
| B13 | Static images only; no video | Verified | |
| B14 | Read More inactive, never `/investment-strategy/` | Verified | Non-focusable span + "Coming soon" |
| B15 | Navy footer, 4 groups, inactive future links, deterministic year, no Malaysian contacts; Saudi HQ labelled | Verified / **Pending** (C-13, C-16) | Year = build year, React state update after hydration (I-04) |
| B16 | No testimonials, statistics, awards, returns, logos, regulatory claims | Verified (content review) | The only claims are the original About/Strategy copy, marked draft and attributed |
| B17 | `npm run build` is the entry point; static `dist/` only; `dist-ssr/` absent | Verified (pipeline) / **Pending** (successful run needs approvals) | Release gate blocks today; failure removes `dist/` |
| B18 | Content, headings and metadata in HTML before JS | Verified | `dist-draft/index.html` |
| B19 | Styled and readable without JS; nav reachable | Verified | |
| B20 | No hydration errors | Verified | 0 console messages at 8 widths |
| B21 | Dev + HMR | Verified | |
| B22 | Validator fails on missing placeholder, ≠ 1 H1, dead links, bad JSON-LD, missing OG file, drafts; **plus** typed approval validation (Amendment A) | Verified | 46/46 gate tests |
| B23 | No server or browser needed to build or serve | Verified | Node + Vite only. Chrome was used for QA only |
| B24 | Landmarks + skip link | Verified | |
| B25 | Keyboard operable, logical order, visible focus | Verified | |
| B26 *(amended)* | Mobile menu: native button, `aria-expanded`/`aria-controls`, Escape closes, focus returns to toggle, closes on outside click / link / resize, **no focus trap or scroll lock**, no-JS fallback | Verified | Supersedes "focus contained while open" |
| B27 | Contrast ≥ 4.5:1 / 3:1 | Verified (computed) | Minimum 4.50:1 |
| B28 | Zoom allowed; reflow at 320 px | Verified | Text-only zoom Not Tested |
| B29 | Alt policy; icons `aria-hidden` | Verified | |
| B30 | Inactive items not links, "coming soon" exposed | Verified (DOM) | VoiceOver Not Tested |
| B31 | Anchors not hidden by sticky header | Verified | |
| B32 | Reduced motion | Verified | |
| B33 | Touch targets ≥ 44 × 44 on mobile | Verified | |
| B34 | Lighthouse ≥ 90 / 95 / 95 / 100 | **Not Tested** | Lighthouse not installed; LCP/CLS measured separately |
| B35 | Hero is LCP, preloaded, `fetchpriority="high"`; other images lazy | Verified | LCP element = hero placeholder (desktop and mobile) |
| B36 | Width/height on images; CLS < 0.1 | Verified | CLS 0 on load and after full scroll |
| B37 | Image and asset budgets with final images | **Pending** | No final images. Current JS 67.9 kB gzip, CSS 3.5 kB gzip, font 43 kB |
| B38 | Canonical = production URL | Verified | |
| B39 | robots.txt with sitemap; sitemap `/` only | Implemented / **Pending** | Generated in production mode only; draft is `Disallow: /` |
| B40 | JSON-LD only approved (draft-gated) fields | Verified | |
| B41 | Display name identical across H1, title, logo alt, og:site_name, JSON-LD, copyright | Verified | All read from `displayName` / `copyrightHolder` (same draft value) |
| B42 | OG/Twitter complete; image 1200 × 630 ≤ 300 KB | Verified (placeholder, 90.9 kB) / **Pending** (final image) | |
| B43 | No FAQ; no AI-visibility promises | Verified | |
| B44 *(new, Amendment F)* | Draft builds isolated and marked (`dist-draft/`, noindex, banner, `Disallow: /`, marker file); failed production build leaves no deployable output | Verified | |

## Release criteria

| ID | Criterion | Status |
|----|-----------|--------|
| R1 | All release blockers approved and recorded | **Pending**: 28 governed items open (`docs/implementation/REMAINING_BLOCKERS.md`) |
| R2 | `npm run build` succeeds | **Pending**: blocked by design today (expected negative test passed) |
| R3 | Media rights register complete | **Pending** |
| R4 | Logo master supplied and in use | **Pending** |
| R5 | Hostinger deploy branch and Node version confirmed | **Pending** |
| R6 | Owner's written approval to push / PR / merge | **Pending** |
| R7 | Post-deploy checks (redirects, headers, 404, social previews, Search Console) | **Not Tested**: needs a release |
