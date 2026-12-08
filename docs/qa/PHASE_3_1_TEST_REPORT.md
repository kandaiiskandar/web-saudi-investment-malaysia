# Test Report — Phase 3.1 Local Verification

**Date:** 2026-12-09 (≈ 01:10–02:10 MYT) · **Machine:** macOS (Darwin 25.2), Node 22.23.5, Google Chrome (headless, driven over the DevTools Protocol by throwaway scripts outside the repository) · **Build under test:** `npm run build:local` → `dist-draft/`, served by `npm run preview:local` at http://localhost:4173/. Raw data: `docs/qa/phase-3.1/responsive.json`, `perf.json`.

Status terms: **Verified** = run and observed · **Failed** = run and did not meet the target · **Not Tested** = not run, with the reason.

## 1. Build and regression

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| R1 | TypeScript (`tsc -b`, strict) | Verified | Exit 0 |
| R2 | `npm run build:local` | Verified | "prerender: OK (draft) → dist-draft/index.html (29.3 KB)"; 28 of 28 governed items reported as not release-eligible (not blocking in draft) |
| R3 | `npm run build` (release gate) | **Verified — expected negative result** | Exit 1: "release gate: 28 governed item(s) are not approved", plus HTML checks "unapproved content" and "JSON-LD Organization requires name and url"; `dist/` and `dist-ssr/` removed. The Phase 3 "placeholder images" error is gone because no placeholders remain; the 8 media items still block through the typed gate |
| R4 | `npm run test:gate` | Verified | **53 passed, 0 failed** (46 from Phase 3 + 7 new: A16–A18 image rights, C27–C28 review mode, C29–C30 `<img>` width/height/alt) |
| R5 | Image rights still block release | Verified | A16: 8 media items in the manifest; A17: 8/8 blocked; A18: "approved" without evidence still rejected |
| R6 | Static prerendering | Verified | All section text, 1 H1, H2/H3 outline, `<picture>` markup with AVIF/WebP/JPEG `srcset` present in `dist-draft/index.html` before JS |
| R7 | Hydration | Verified | React fiber on the menu button at 1280 px; 0 console messages at all 8 widths |
| R8 | No-JavaScript (390 px) | Verified | No `js` class, toggle hidden, full nav list visible, H1 present, 0 px overflow, hero AVIF still loads. Screenshot `mobile-390-no-javascript.png` |
| R9 | Mobile navigation (390 px, keyboard) | Verified | Enter opens (`aria-expanded=true`, list visible); Tab moves to "Home"; Escape closes and returns focus to the toggle |
| R10 | Dev server | Verified | `vite` dev page contains `noindex, nofollow`, the review-mode tags, the emblem favicon and both hero preloads |
| R11 | Draft isolation | Verified | Draft banner, `noindex`, `robots.txt` `Disallow: /`, `DRAFT-BUILD-NOT-FOR-DEPLOYMENT.txt` present; banner text updated to mention unverified image rights |
| R12 | Image availability | Verified | Every `src`/`srcset`/`imagesrcset` path exists in `dist-draft/` (HTML check), 0 broken images at all widths |
| R13 | No new dependencies | Verified | `dependencies`/`devDependencies` unchanged |

## 2. Visual review mode

| Check | Result |
|-------|--------|
| Without query: 6 inline Draft markers visible, `data-review-mode` absent | Verified |
| `?review=clean`: 0 markers visible (6 still in the DOM), banner shows "Visual review mode: inline draft markers hidden; approval statuses unchanged.", robots still `noindex, nofollow`, 22 unapproved `data-content-status` attributes still present | Verified |
| Production HTML containing the mode is rejected | Verified (test C27) |

## 3. Responsive verification (Chrome, DPR 1; < 768 px emulates a phone)

| Width | Overflow | Header / logo | Nav | Hero box → file | Cards | Bands (px) → files | Text column left/width | Chars/line | Sectors | Footer | CLS | Console |
|------:|:-:|---|---|---|:-:|---|---|:-:|:-:|:-:|:-:|:-:|
| 320 | 0 | 69 / 163×42 | toggle | 320×240 → mobile-480.avif | 1 | 200 → 640 | 20 / 280 | 34 | 2 | 1 | 0 | 0 |
| 360 | 0 | 69 / 163×42 | toggle | 360×270 → mobile-480 | 1 | 200 → 640 | 20 / 320 | 39 | 2 | 1 | 0 | 0 |
| 390 | 0 | 69 / 163×42 | toggle | 390×293 → mobile-480 | 1 | 200 → 640 | 20 / 350 | 43 | 2 | 1 | 0 | 0 |
| 768 | 0 | 69 / 163×42 | toggle | 768×320 → 960.avif | 3 | 240 → 900 / 1280 / 1280 | 48 / 672 | 79 | 4 | 2 | 0 | 0 |
| 1024 | 0 | 89 / 218×56 | inline | 1024×427 → 1280 | 3 | 320 → 900 / 1280 / 1280 | 176 / 672 | 78 | 4 | 4 | 0 | 0 |
| 1280 | 0 | 89 / 218×56 | inline | 1280×533 → 1280 | 3 | 400 → 900 / 1280 / 1280 | 304 / 672 | 77 | 4 | 4 | 0 | 0 |
| 1440 | 0 | 89 / 218×56 | inline | 1440×600 → 1536 | 3 | 450 → 900 / 1536 / 1920 | 384 / 672 | 77 | 4 | 4 | 0 | 0 |
| 1920 | 0 | 89 / 218×56 | inline | 1920×720 → 1536 | 3 | 600 → 900 / 1536 / 1920 | 624 / 672 | 77 | 4 | 4 | 0 | 0 |

About Us and Investment Strategy have the **same left edge and width at every width** (Phase 3 defect fixed). Logo ratio 3.889 everywhere (no distortion). All 12 images use `loading` as intended: hero `eager/high`, cards and bands `lazy`. Card caption bars are equal height within a row at 768–1920 px (single-column phones: 60–71 px, depending on whether "Coming soon" wraps). The smallest text is 12 px ("Draft" and "Coming soon" labels, unchanged design token).

Visual inspection of the 1440, 768 and 390 screenshots: no clipped text, hero globe kept in frame on phones and desktop, Kingdom Centre centred in its card, pen and charts visible, globe at ≈ 62 % of the third card, banner subjects kept (puzzle pieces, tower tips, turbines and horizon). **Defect noted, not fixable in CSS:** banner 1 (source 05, 900 px) is visibly soft at 1440 px and above.

## 4. Performance (local preview, cache disabled)

| Metric | Phase 3 (placeholders) mobile | **Phase 3.1 mobile** (390 px, 4× CPU, 150 ms RTT, 1.6 Mbps) | Phase 3 desktop | **Phase 3.1 desktop** (1440 px, unthrottled) |
|--------|---:|---:|---:|---:|
| LCP | 564 ms (placeholder SVG) | **628 ms** (hero `mobile-480.avif`) | 28 ms | **64 ms** (hero `1536.avif`) |
| FCP | 564 ms | 580 ms | 28 ms | 64 ms |
| CLS load / after full scroll | 0 / 0 | **0 / 0** | 0 / 0 | **0 / 0** |
| Requests on load / after scroll | 10 / — | 11 / 13 | 10 / — | 11 / 13 |
| Transfer on load | 141.6 KB | **173.9 KB** | 142.3 KB | **235.1 KB** |
| Transfer after full scroll | 143.5 KB | **198.1 KB** | 144.3 KB | **360.3 KB** |
| Images (after scroll) | ≈ 7 KB | **79.0 KB** | ≈ 8 KB | **241.2 KB** |
| JavaScript | 67.9 KB (with HTML) | 66.8 KB | — | 66.8 KB |
| CSS | — | 4.1 KB | — | 4.1 KB |
| Font | — | 42.3 KB | — | 42.3 KB |
| HTML | 5.4 KB | 6.0 KB | — | 6.0 KB |
| Third-party requests | 0 | **0** | 0 | **0** |
| Hero downloads per load | 1 | **1** | 1 | **1** |

Hero is the LCP element, preloaded and fetched once (no duplicate from the preload). On load the three cards and the first band also load: they are `loading="lazy"` but within Chrome's built-in lazy-load distance of the first viewport, which is normal browser behaviour. Bands 2 and 3 load only on scroll.

**Lighthouse: Not Tested.** It is not installed; running it would mean downloading `lighthouse` from npm (needs approval). These numbers come from the browser's Performance APIs on localhost, so they are not Lighthouse scores and not real-world Core Web Vitals. Production performance has **not** been verified.

## 5. SEO and metadata (from `dist-draft/index.html`)

| Check | Result |
|-------|--------|
| Title, description, canonical `https://saudiinvestmentgroupmalaysia.com/` still generated from typed config | Verified |
| `og:image` / `twitter:image` = `https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg`, `og:image:type image/jpeg`, width 1200, height 630, alt from M-03 (draft) | Verified (file exists in output; 1200 × 630, 219.2 KB) |
| JSON-LD Organization / WebSite / WebPage parse; `primaryImageOfPage` points to the new OG image in draft | Verified |
| Heading hierarchy H1 → H2 → H3, no skips | Verified (HTML check) |
| Alt text: hero descriptive, cards `""` (named by card label), bands `""`, logo alt = display name, sector icons `aria-hidden` | Verified |
| `noindex, nofollow` in draft and dev | Verified |
| Social platform previews (WhatsApp, Facebook, LinkedIn, Telegram, X) | **Not Tested**: need a public URL |

## 6. Not Tested

Lighthouse · VoiceOver / screen reader · Safari, Firefox and real devices (Chrome only) · DPR 2/3 srcset selection (Chrome ran at DPR 1; selection follows the standard `w`-descriptor algorithm) · production build success path · Hostinger behaviour · social previews.
