# Test Report — Phase 3 Local Verification

**Date:** 2026-12-09 (≈ 00:30–01:15 MYT) · **Machine:** macOS (Darwin 25.2), Node 22.23.5, npm 10.9.9, Google Chrome (headless, driven over the Chrome DevTools Protocol by throwaway QA scripts outside the repository) · **Build under test:** `npm run build:local` → `dist-draft/`, served by `vite preview --outDir dist-draft` on `http://localhost:4173/`. The dev server ran on `http://localhost:5173/`.

Status terms: **Verified** = run and observed · **Failed** = run and did not meet the target · **Not Tested** = not run, with the reason.

No new packages were installed. Lighthouse is not installed on this machine, and adding it would need approval (a new dev dependency or an `npx` download), so Lighthouse scores are **Not Tested**. LCP, CLS and transfer size were measured instead with the browser's own Performance APIs.

---

## 1. Phase 3A — prerender scaffold on the Hello World page (before any homepage code)

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| A1 | Hello World content in generated HTML | Verified | `dist/index.html` `#root` contained the header, `<h1>Hello, World!</h1>` and footer |
| A2 | Readable without JavaScript | Verified | Chrome with script execution disabled: full text present, CSS applied |
| A3 | Client hydration | Verified | React fiber attached to the prerendered `<h1>`, 0 console messages. Negative control: editing the prerendered `<h1>` to "Tampered" produced React error #418 (hydration mismatch), so the check can detect failures |
| A4 | Dev mode and HMR | Verified | `npm run dev`: head injected (robots `noindex`). Editing `App.tsx` updated the `<h1>` without a full reload (a window marker survived) |
| A5 | TypeScript | Verified | `tsc -b` clean (after replacing a `process.env` read in `vite.config.ts`, because `@types/node` is not installed) |
| A6 | Output contains only static files | Verified | `dist/`: `.htaccess`, `assets/index-*.js`, `assets/index-*.css`, `favicon.svg`, `index.html` |
| A7 | Temporary SSR output removed | Verified | `dist-ssr/` absent after the build |

## 2. Build verification (final homepage)

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| B1 | `tsc -b` (strict) | Verified | Exit 0 |
| B2 | `npm run build:local` | Verified | Exit 0. "prerender: OK (draft) → dist-draft/index.html (24.7 KB); dist-ssr/ removed". Approval report lists 28 of 28 governed items not release-eligible (reported, not blocking) |
| B3 | `npm run build` (production release gate) | **Verified — expected negative result** | Exit 1. Primary gate: "release gate: 28 governed item(s) are not approved". Secondary HTML checks also failed: "JSON-LD Organization requires name and url" (unapproved name is withheld in production mode), "rendered HTML contains unapproved content (data-content-status: pending, draft)", "rendered HTML contains placeholder images". Then "removed dist/ so no partial or unapproved output remains". `dist/` and `dist-ssr/` both absent afterwards. This is the designed outcome while approvals are open, not an implementation failure |
| B4 | Prerendered HTML content | Verified | `dist-draft/index.html` holds every section's text, 1 × H1, the H2/H3 outline, title, description, canonical, robots, OG/Twitter tags and the JSON-LD graph before any JS runs |
| B5 | Static output structure | Verified | `dist-draft/` (512 KB on disk): `.htaccess`, `DRAFT-BUILD-NOT-FOR-DEPLOYMENT.txt`, `assets/index-*.js` (216.8 kB, 67.6 kB gzip), `assets/index-*.css` (13.5 kB, 3.5 kB gzip), `favicon.svg`, `fonts/OFL.txt`, `fonts/open-sans-latin-wght-v44.woff2`, `images/branding/…png`, 8 placeholder SVGs, `images/social/og-image-placeholder-v1.jpg`, `index.html`, `robots.txt` (`Disallow: /`). No sitemap in draft |
| B6 | Temporary output cleanup | Verified | `dist-ssr/` removed after successful and failed builds. `prebuild` removes stale `dist/` before every production build |
| B7 | Hydration (final page) | Verified | Production React bundle, 1280 px: menu button has a React fiber (hydrated), **0 console errors or warnings**, at all 8 widths too |
| B8 | Dev server + HMR (final page) | Verified | `npm run dev`: title and `noindex` injected by the dev head plugin. Editing the About Us heading in `AboutUs.tsx` hot-updated the DOM without a reload. File restored afterwards |
| B9 | No new dependencies | Verified | `dependencies` / `devDependencies` unchanged; only `scripts` changed |
| B10 | No third-party requests | Verified | Resource timing: 0 requests to other origins. Open Sans loaded from `/fonts/` |

## 3. Release-gate tests with synthetic fixtures (`npm run test:gate`) — 46 passed, 0 failed

Real approval statuses were not changed. The fixtures are generated in `scripts/test-release-gate.mjs`.

| Group | Tests | Result |
|-------|-------|--------|
| A — typed approval validator | All-approved fixture passes. Rejected: missing approval object, missing status, draft corporate content, pending item, `unknown` status, unrecognised status string, unapproved media, approved without evidence, without approver, with an invalid date, missing required category, non-array manifest. The real manifest is blocked (28/28 open) and covers all 10 required categories | 15/15 Verified |
| B — escaping | JSON-LD cannot contain `</script` or `<`, round-trips through `JSON.parse`. Attribute escaping of `"><script>&'` | 3/3 Verified |
| C — rendered-HTML checks | Valid production and draft documents pass. Rejected: template missing or with duplicated placeholder, unreplaced placeholder, no H1, two H1s, skipped heading level, invalid JSON-LD, Organization without name, forbidden `FAQPage`, missing description, missing `og:image`, `og:image` file missing, wrong canonical, **broken internal link**, `href="#"`, link to the original website, in-page anchor without target, draft content in production, placeholder image in production, `noindex` in production, draft without `noindex`, missing referenced asset, empty shell, viewport blocking zoom | 26/26 Verified |
| D — real draft output | `dist-draft/index.html` checked in production mode is rejected (noindex, draft marker, unapproved content, placeholders). In draft mode it passes the mechanical checks | 2/2 Verified |

Brief §12 negative-test list: missing mandatory approval (A2/A3), draft corporate content (A4, C20), unapproved media (A8, C21), invalid structured data (C9–C11), missing required production metadata (C12–C15), broken internal links (C16), missing prerender placeholder (C3–C5), invalid heading structure (C6–C8) → **all Verified**.

## 4. Responsive verification (`vite preview`, Chrome, DPR 1; widths < 768 emulate mobile)

| Width | Horizontal overflow | Header / logo | Navigation | Hero height | Cards cols | Sectors cols | Footer cols | Media band | Console |
|------:|:---:|---|---|---:|:---:|:---:|:---:|---:|:---:|
| 320 | none | 65 px / 140 × 36 | toggle | 280 (mobile crop) | 1 | 2 | 1 | 200 | 0 |
| 360 | none | 65 / 140 × 36 | toggle | 280 (mobile) | 1 | 2 | 1 | 200 | 0 |
| 390 | none | 65 / 140 × 36 | toggle | 280 (mobile) | 1 | 2 | 1 | 200 | 0 |
| 768 | none | 65 / 140 × 36 | toggle | 346 | 3 | 4 | 2 | 230 | 0 |
| 1024 | none | 89 / 187 × 48 | inline | 461 | 3 | 4 | 4 | 307 | 0 |
| 1280 | none | 89 / 187 × 48 | inline | 576 | 3 | 4 | 4 | 384 | 0 |
| 1440 | none | 89 / 187 × 48 | inline | 640 | 3 | 4 | 4 | 432 | 0 |
| 1920 | none | 89 / 187 × 48 | inline | 640 | 3 | 4 | 4 | 440 | 0 |

The logo ratio was 3.889 at every width (source 350 × 90 = 3.889, so no distortion). The smallest rendered text is 12 px, used only for the "Draft" and "Coming soon" labels (design-system `--fs-label`). Body text is 16–17 px. Visual review of the 1440, 768 and 390 screenshots found no clipped text, no uneven sector rows, consistent section spacing, and hero/band crops that keep the placeholder label centred.

## 5. Accessibility verification (target WCAG 2.2 AA; automated and scripted checks only, not a formal audit)

| Check | Result | Evidence |
|-------|--------|----------|
| Keyboard order (desktop) | Verified | Tab: Skip link → logo (`/`) → Home → About SIG card → footer Home → footer About Us. Inactive items are not focusable, by design |
| Skip link | Verified | First focusable element. Enter moves focus to `<main id="main">` |
| Focus indicators | Verified | Every focused element showed a 3 px solid outline (navy on white, white on the navy footer). Screenshot `desktop-1440-keyboard-focus-card.png` |
| Mobile navigation (390 px) | Verified | Initially `aria-expanded="false"` and list hidden. Enter on the toggle opens it (`true`, list visible). Tab moves into the panel (Home). Shift+Tab returns to the toggle with the panel still open. Escape closes and focus returns to the toggle. Space reopens. A click outside closes. Widening to 1280 px closes it (`false`) and shows the inline list. `body` overflow stays `visible` (no scroll lock). 0 console messages |
| Heading hierarchy | Verified | H1 display name → H2 Highlights (visually hidden) → H3 ×3 cards → H2 About Us → H2 Investment Strategy → H3 The Strategy → H2 Invest In → H2 ×4 footer groups. No skipped levels |
| Landmarks | Verified | 1 `header`, 1 `nav` ("Main"), 1 `main`, 1 `footer`; sections labelled by headings |
| Colour contrast | Verified (computed) | 78 text nodes checked against their effective background: minimum 4.50:1 (muted inactive nav items `#5B7A96` on white, the documented borderline token). 0 below threshold. Not checked: text over images (none exists) |
| Image alternative text | Verified | Logo alt = display name. Hero, cards and bands have `alt=""` (placeholders / decorative; card links are named by their H3). All 12 sector SVGs `aria-hidden="true"` |
| Inactive items | Verified | 14 planned items rendered as `span`/`div` (not links or buttons), not focusable, accessible text ends with ", coming soon" / "— coming soon" (cards show a visible "Coming soon") |
| Anchors not hidden under sticky header (2.4.11) | Verified | After activating About SIG, the top of `#about` is at 104 px, below the header bottom (89 px) |
| Reduced motion | Verified | `prefers-reduced-motion: reduce` → `scroll-behavior: auto`, transitions ≈ 0 s. `no-preference` → `smooth`, 0.15 s |
| Reflow / zoom | Verified (by width) | No horizontal scrolling at 320 CSS px (the 1280 px @ 400 % case). Viewport allows zoom (no `maximum-scale`). Browser text-only zoom: Not Tested |
| Touch targets (390 px) | Verified | Logo link 140 × 44, menu button 44 × 44, About SIG card 350 × 289, footer Home 44 × 44, footer About Us 64 × 44 |
| No-JavaScript behaviour | Verified | JS disabled at 390 px: no `js` class, menu button hidden, full nav list visible and stacked, all content and headings present, Open Sans and CSS applied, no horizontal overflow. Screenshot `mobile-390-no-javascript.png` |
| Screen reader (VoiceOver) | **Not Tested** | Needs a person using VoiceOver. The accessibility tree was checked through the DOM only |

## 6. Performance (local, `vite preview`, cache disabled)

| Metric | Simulated mobile (390 px, 4× CPU slowdown, 150 ms RTT, 1.6 Mbps) | Desktop (1440 px, no throttling) | Target |
|--------|-----|-----|-----|
| LCP | 564 ms (hero mobile placeholder) | 28 ms (hero placeholder) | — |
| FCP | 564 ms | 28 ms | — |
| CLS (load) / after full scroll | 0 / 0 | 0 / 0 | < 0.1 ✓ |
| Requests on load | 10 | 10 | — |
| Transfer on load | 141.6 kB (HTML 5.4 kB, JS 67.9 kB, CSS + font 62.7 kB, images 5.6 kB) | 142.3 kB | JS ≤ 70 kB gzip ✓, fonts ≤ 110 kB ✓ |
| Transfer after full scroll | 143.5 kB | 144.3 kB | images ≤ 550/900 kB ✓ (placeholders only) |
| Lighthouse Performance / Accessibility / Best Practices / SEO | **Not Tested** (Lighthouse not installed; adding it needs approval) | **Not Tested** | ≥ 90 / ≥ 95 / ≥ 95 / 100 |

**Caveats:** the placeholder SVGs (2–8 kB) are far lighter than final photos will be, so LCP and image weight will change once licensed images arrive. The draft `noindex` would also fail Lighthouse's "page is blocked from indexing" SEO audit by design. These measurements come from the browser's PerformanceObserver, not from Lighthouse, and are not comparable to a Lighthouse score.

## 7. SEO / metadata / social

| Check | Result |
|-------|--------|
| Title, description, canonical `https://saudiinvestmentgroupmalaysia.com/`, `lang="en-MY"`, theme colour, OG (type, site_name, title, description, url, locale, image + secure_url/type/width/height/alt), X `summary_large_image` | Verified in `dist-draft/index.html`, generated from typed config |
| JSON-LD Organization / WebSite / WebPage | Verified, parses. Draft: name, alternateName, url, ids, inLanguage, primaryImageOfPage. Logo omitted (C-19 pending, not draft). No description, legalName, address, parentOrganization, FAQ, rating |
| robots.txt / sitemap | Verified per mode: draft `Disallow: /` and no sitemap. Production generator code exists but **Not Tested end-to-end**, because a production build cannot complete until approvals exist |
| OG image file | Verified: 1200 × 630 JPEG, 90.9 kB, placeholder |
| External social previews (WhatsApp, Facebook, LinkedIn, Telegram, X) | **Not Tested**: they need a public URL and a released build |

## 8. Not Tested (summary)

Lighthouse scores · VoiceOver/screen-reader pass · browser text-only zoom · Safari/Firefox/real devices (only Chrome was used) · AVIF/WebP delivery (no real images yet) · production `npm run build` success path and generated sitemap (blocked by open approvals, as designed) · Hostinger behaviour: `.htaccess`, redirects, headers, 404, build Node version · social platform previews.
