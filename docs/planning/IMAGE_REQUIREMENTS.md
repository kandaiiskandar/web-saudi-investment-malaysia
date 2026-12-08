# Image Requirements

**Status:** Specification · **Date:** 2026-12-09
**Rules [Confirmed]:** static images (no autoplay video); appropriately licensed or original imagery only; no assumption that publicly accessible images are licensed; no hotlinking; logo unmodified and not recreated by AI. No production images have been generated, downloaded or purchased in this phase.

---

## 1. Global delivery rules

| Rule | Value |
|------|-------|
| Formats | AVIF (primary), WebP (fallback), JPEG (final fallback) via `<picture>`. OG image JPEG only |
| Colour | sRGB, 8‑bit, metadata stripped (no EXIF/GPS) |
| Quality starting points | AVIF q≈50–60 (cq‑level ~28), WebP q≈75–80, JPEG q≈78–82 progressive. Tune visually |
| Widths (`srcset`) | Per slot below; always include the intrinsic `width`/`height` attributes |
| Naming | `{slot}-{subject}-v{n}-{width}.{ext}`, e.g. `hero-global-network-v1-1920.avif` (version bump on replacement → safe long caching) |
| Location | `public/images/{branding,hero,cards,sections,social}/` |
| Loading | Hero eager + `fetchpriority="high"` + `<link rel="preload" as="image" imagesrcset imagesizes>` (AVIF); everything else `loading="lazy" decoding="async"` |
| Processing tool | Decide in build phase (e.g. Squoosh CLI, `sharp` one‑off script outside the project, or an image editor). No image tooling becomes a project dependency without approval |
| Text in images | None (except OG image) |
| Focal point | Recorded per image in `config/images.ts` as `object-position` |

## 2. Slot specifications

### H1 — Hero (1 image, art‑directed)

| Property | Desktop/tablet (≥ 768 px) | Mobile (< 768 px) |
|----------|---------------------------|-------------------|
| Display | full width, height `clamp(280px, 45vw, 640px)` | full width, ~300–360 px tall |
| Aspect ratio of master | 12:5 (2.4:1) | 4:3 |
| Master size | 2880 × 1200 px minimum | 1200 × 900 px |
| `srcset` widths | 960, 1440, 1920, 2560 | 480, 768, 1080 |
| `sizes` | `100vw` | `100vw` |
| Cropping | `object-fit: cover`; subject centred with ≥ 15 % safe margin on all sides (the 2.4:1 box crops top/bottom on mid widths) | separate crop, not just scaled |
| Size target | AVIF ≤ 180 KB @1920; ≤ 260 KB @2560 | AVIF ≤ 80 KB @1080 |
| Concept | Global financial investment, digital networks, corporate strategy, international business; deep blue/navy grade; e.g. hands with a glowing digital globe (as original), abstract data network over a world map, or a night skyline with light trails | same scene, tighter crop |
| Alt | Short description of the scene, e.g. "Digital globe with glowing network connections" | same |
| Candidate source | (a) Original still `HOME-PAGE-IMAGE-A-SIG.jpg` **only if the client confirms the licence** (C‑27); (b) licensed stock; (c) commissioned | |

### C1–C3 — Feature cards (3 images)

| Property | Value |
|----------|-------|
| Display | ~370 px wide desktop (3 columns in 1200 px), full width mobile (≤ 600 px) |
| Aspect ratio | 3:2 |
| Master size | 1500 × 1000 px minimum |
| `srcset` widths | 400, 600, 800, 1200 |
| `sizes` | `(min-width: 1024px) 380px, (min-width: 640px) 33vw, 100vw` (adjust to final grid) |
| Size target | AVIF ≤ 60 KB @800 |
| Cropping | `object-fit: cover`, centred subject |
| Alt | `""` inside linked cards (link name = card label); descriptive alt for non‑linked cards optional — choose `""` for consistency (images are illustrative) |

| Card | Concept | Note |
|------|---------|------|
| C1 About SIG | Modern corporate tower / skyline, low angle, glass and sky, blue hour | Original used Riyadh Kingdom Centre; Saudi vs neutral vs Kuala Lumpur skyline is a client decision (OQ 19) |
| C2 Investment Thesis | Pen and documents, strategy meeting, or financial charts on paper | Avoid screens with readable fake numbers |
| C3 Where We Are | Globe, world map or ASEAN region detail | Avoid incorrect borders/flags |

### B1–B3 — Media bands (3 images)

| Property | Value |
|----------|-------|
| Display | full width, height `clamp(200px, 30vw, 440px)` |
| Aspect ratio of master | 16:5 (3.2:1) desktop; mobile uses the same file cropped by `object-fit: cover` (bands are decorative, so no separate mobile crop unless the subject is lost) |
| Master size | 2880 × 900 px minimum |
| `srcset` widths | 768, 1280, 1920, 2560 |
| `sizes` | `100vw` |
| Size target | AVIF ≤ 150 KB @1920 |
| Alt | `""` (decorative) |

| Band | Theme [Confirmed] | Concept |
|------|-------------------|---------|
| B1 (after cards) | Strategic collaboration and problem solving | Hands completing a puzzle, team at a whiteboard, or abstract connected nodes |
| B2 (after About Us) | Corporate growth and modern business infrastructure | Glass office towers looking up, bridges, port cranes, modern interiors |
| B3 (after Investment Strategy) | Sustainability and long‑term investment | Green leaves/forest canopy, wind turbines, solar field, seedling |

### L1 — Logo

| Property | Value |
|----------|-------|
| Required file | Original master from the client: SVG/AI/EPS preferred, or PNG ≥ 1400 px wide, transparent **(Pending — not in repo; checked 2026‑12‑09)** |
| Delivered | SVG if supplied (unmodified); otherwise PNG at 2× display size (≈ 374 × 96 for 48 px height; ≈ 466 × 120 if 60 px height is restored) |
| Interim (local only) | `docs/discovery/reference-assets/original-logo-3.png` (350 × 90, 13.7 KB) copied to `public/images/branding/` for development; marked in the matrix as not release‑approved |
| Rules | No recolouring, re‑typesetting, effects, AI upscaling or redraw. Optimisation must be lossless (e.g. `oxipng`/SVGO with safe presets) |
| Alt | `{displayName}` |

### F1 — Favicons (pending C‑20)

| File | Size | Notes |
|------|------|-------|
| `favicon.ico` | 32 × 32 (+16) | Crop of circular emblem only, unmodified |
| `favicon.svg` | vector | Only if the master is vector |
| `apple-touch-icon.png` | 180 × 180 | Emblem on white with padding |
Until approved: keep the existing neutral `favicon.svg`.

### S1 — Social sharing image

See `SOCIAL_SHARING_SPECIFICATION.md §3`. Summary: `public/images/social/og-image.jpg`, 1200 × 630, JPEG, ≤ 300 KB (target ≤ 200 KB), unmodified logo on a white panel, licensed investment‑themed background with navy treatment.

## 3. Performance budget (homepage, first load)

| Resource | Budget |
|----------|--------|
| Hero (LCP) | ≤ 180 KB desktop / ≤ 80 KB mobile |
| All images above the fold | ≤ 250 KB |
| Total images on full scroll | ≤ 900 KB desktop, ≤ 550 KB mobile |
| Fonts | ≤ 110 KB (variable Latin WOFF2) or ≤ 3 × 35 KB static |
| JS (gzip) | ≤ 70 KB (React + app) |
| CSS (gzip) | ≤ 15 KB |

## 4. Accessibility

- Meaningful images: concise alt describing content, not "image of".
- Decorative images: `alt=""`.
- No information conveyed only through imagery.
- No flashing content.

## 5. Placeholders for local development

Until licensed images exist, use solid `--color-navy-100` blocks (CSS) with the correct aspect ratio, or client‑owned images. Do **not** download images from the original site or stock sites without a confirmed licence. Placeholder slots render `data-content-status="draft"` so the release gate catches them.

## 6. Media rights register (to be completed before release)

| File | Source / creator | Licence type | Licence ID / proof | Licensee | Expiry / restrictions | Added by | Date |
|------|------------------|-------------|--------------------|----------|----------------------|----------|------|
| | | | | | | | |
