# Phase 3.1 Report — Visual Refinement and Asset Integration

**Date:** 2026-12-09 · **Branch:** `feature/corporate-homepage` at `b038458` (HEAD unchanged; all work uncommitted) · **Status:** complete for local review. **Stopped. Waiting for the project owner's visual review and explicit authorization.**

Legend: **Implemented** = code/assets in place · **Verified** = run and observed · **Pending** = waits on someone else · **Failed** · **Not Tested**.

## 1. Image audit findings

All eight files in `~/Downloads/web-image-saudi/` are valid sRGB JPEGs, contain no watermark or readable text, and match their intended slots. **Provenance is unverified:** macOS download metadata shows every file came from `images.openai.com` via `chatgpt.com`. Several look AI-generated (01, 02, 03, 05, 06); 04, 07 and 08 look like stock photography or illustration. 02 depicts the real Riyadh skyline. 05 is only 900 × 702 px. Source files were read only. Details: `docs/assets/IMAGE_AUDIT.md`.

## 2. Image mapping

Unchanged from the brief (01 hero, 02–04 cards, 05–07 banners, 08 social background). Verified visually. The hero has an extra art-directed 4:3 mobile crop from the same source.

## 3. Original and optimized sizes

8 sources totalling 1.35 MB → 56 responsive files (24 AVIF, 24 WebP, 8 JPEG fallbacks) + social JPEG + 2 favicons. Pages actually transfer **79 KB of images on a 390 px phone and 241 KB on a 1440 px desktop** (full scroll). Examples: hero 197.5 KB → 69.7 KB AVIF at 1536 px (13.0 KB on phones); cards 2.7–8.9 KB at 400 px. No image was upscaled, so widths stop at the source width (hero 1536, banners 900/1536/1920). Details: `docs/assets/IMAGE_OPTIMIZATION_REPORT.md`, `ASSET_INVENTORY.md`.

## 4. Visual improvements (Implemented, Verified in browser)

Larger logo and clearer desktop nav; full-width image-led hero (12:5, 4:3 on phones); refined intro hierarchy; equal-height cards with real images and clearly inactive "Coming soon" states; 16:5 banners with focal points; **About Us and Investment Strategy aligned in one 672 px reading column** (fixes the Phase 3 defect); sector grid on a pale band with white icon circles and natural label wrapping; better footer column balance; quieter draft markers. Full list: `VISUAL_REFINEMENT_DECISIONS.md`.

## 5. Logo

Same 350 × 90 reference PNG, unmodified (not redrawn, recoloured or regenerated), shown 17 % larger (56 px desktop, 42 px mobile), ratio 3.889 at all widths. **Limitation:** on 2× screens it is upscaled ≈ 1.25× and slightly soft; a vector or ≥ 1400 px master is still needed (C-19, Pending). The favicon is now a crop of the original emblem at 32/48 px (C-20, Pending).

## 6. Social sharing image

`public/images/social/og-image.jpg`: 1200 × 630, 219.2 KB, background 08, original logo overlaid unmodified on a white panel, draft display name, tagline and domain. Metadata points to `https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg` with width/height/type/alt. Status **draft/pending** (08 rights, C-19, C-01, C-22). External previews **Not Tested**.

## 7. Responsive verification

**Verified** in Chrome at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, CLS 0, 0 console messages, correct nav mode, correct responsive file chosen at every width. Known visual limitation: banner 05 is soft at ≥ 1440 px (source resolution).

## 8. Performance vs Phase 3

Mobile (simulated slow 4G + 4× CPU): LCP 564 → **628 ms**, CLS 0 → 0, transfer after scroll 143.5 → **198.1 KB**. Desktop: LCP 28 → 64 ms, transfer 144.3 → 360.3 KB. 0 third-party requests, one hero download, below-fold banners lazy. Lighthouse **Not Tested** (not installed). Local numbers only; production performance not verified.

## 9. Regression tests

`tsc -b` ✓ · `npm run build:local` ✓ · `npm run build` blocked as designed (28 items) ✓ · `npm run test:gate` **53/53** ✓ (7 new tests) · hydration ✓ · no-JS ✓ · keyboard mobile nav ✓ · dev server ✓.

## 10. SEO and metadata

Title, description, canonical, OG/Twitter (now with the real image path and dimensions), JSON-LD, heading hierarchy and `noindex` in draft all **Verified**. Hero alt is now descriptive; decorative images keep `alt=""`. No approval status was changed; the social image alt text value was updated to describe the new composition (still draft, M-03).

## 11. Content and media approval status

All 28 governed items remain unapproved. Image slots C-27, C-28, C-29, C-30 and C-20 are **pending** with the source file and download origin recorded.

## 12. Remaining production blockers

Unchanged content blockers (display name, entity, relationship, About/Strategy wording, sectors, contacts, copyright, metadata) plus, for images: **written provenance/licence for all eight images**, a logo master, a higher-resolution source for 05 (recommended), and the client's view on the Riyadh skyline card. See `REMAINING_BLOCKERS.md`.

## 13. Files created and modified

**Created:** `scripts/assets/build-image-assets.mjs`, `scripts/assets/social-image-text.mjs`, `public/images/{hero,cards,banners}/*` (56 files), `public/images/social/og-image.jpg`, `public/favicons/favicon-emblem-{32,48}.png`, `docs/assets/{IMAGE_AUDIT,IMAGE_OPTIMIZATION_REPORT,ASSET_INVENTORY}.md`, `docs/assets/superseded-placeholders/` (moved files), `docs/implementation/{PHASE_3_1_REPORT,VISUAL_REFINEMENT_DECISIONS}.md`, `docs/qa/{PHASE_3_1_TEST_REPORT,PHASE_3_1_ACCEPTANCE_RESULTS}.md`, `docs/qa/phase-3.1/` (23 screenshots + 2 JSON).

**Modified:** `src/config/images.ts`, `src/config/seo.ts` (social alt value only), `src/head/renderHead.ts`, `src/components/common/ResponsiveImage.tsx`, `src/components/home/{AboutUs,InvestmentStrategy,FeatureCards}.tsx`, `src/styles/{tokens,global,components}.css`, `scripts/prerender.mjs` (draft banner wording), `scripts/lib/html-checks.mjs`, `scripts/test-release-gate.mjs`, `README.md`, `.gitignore` (ignore `docs/qa/phase-3.1/*.png`, as for Phase 3 screenshots), `docs/implementation/{ASSET_STATUS,REMAINING_BLOCKERS}.md`, `docs/planning/ACCEPTANCE_CRITERIA.md` (§8 added).

**Moved out of `public/`:** 8 placeholder SVGs, `og-image-placeholder-v1.jpg`, `public/favicon.svg` (tracked → shows as deleted; recoverable from Git).

## 14. Screenshots

`docs/qa/phase-3.1/`: full pages at 1440 / 768 / 390 (draft and clean review mode), desktop header+hero, feature cards, About Us, Investment Strategy, sectors and footer (draft and clean), mobile header+hero (draft and clean), mobile navigation open, mobile without JavaScript, social image. All are real Chrome captures of `dist-draft/`.

## 15. Git status

Branch `feature/corporate-homepage`, HEAD `b038458`. No commit, push, merge, PR, deployment, Hostinger or workflow change. Working tree: Phase 3 changes plus the Phase 3.1 files above, all uncommitted.

## 16. Local preview

```bash
npm run build:local
npm run preview:local
```

Then open http://localhost:4173/ (normal draft view) or http://localhost:4173/?review=clean (visual review mode: inline Draft markers hidden, global draft banner kept, nothing approved). To regenerate images: `node scripts/assets/build-image-assets.mjs --src="$HOME/Downloads/web-image-saudi"`.

## Addendum — draft indicators hidden by default (2026-12-09, owner request)

The owner asked to hide all draft indicators. The local preview (draft build and `npm run dev`) now hides the inline Draft markers **and** the draft banner by default; `http://localhost:4173/?review=draft` shows them again. This replaces the earlier `?review=clean` switch and the brief §23 requirement to keep a visible global warning, per the owner's instruction. Unchanged: `noindex, nofollow`, `robots.txt` `Disallow: /`, `DRAFT-BUILD-NOT-FOR-DEPLOYMENT.txt`, all 28 approval statuses (22 unapproved `data-content-status` attributes still in the HTML), and the release gate (`npm run build` still exits 1; test:gate 53/53). Verified in Chrome: default 0 markers and no banner, `?review=draft` 6 markers and the banner. Without JavaScript the markers remain visible. Screenshots: `docs/qa/phase-3.1/*-default-hidden-drafts.png`.
