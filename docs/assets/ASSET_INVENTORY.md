# Production Asset Inventory — Phase 3.1

**Date:** 2026-12-09 · **Source of truth for paths, alt text and rights:** `src/config/images.ts` · **Rights register:** `docs/implementation/ASSET_STATUS.md`

**Provenance of 01–08 (all rows):** supplied by the project owner on 2026-12-09 in `~/Downloads/web-image-saudi/`. Download metadata: `images.openai.com` via `chatgpt.com`. Creator and licence unknown (see `IMAGE_AUDIT.md`). **Usage rights: unverified. Approval status: pending** (local review only). Nothing below has been approved.

Compression ratio = original source file size ÷ the file a typical desktop visitor downloads (AVIF, largest width served at 1440 px, DPR 1).

| Source | Original | Crop (x, y, w × h) | Destination files (`public/…`) | Optimized widths | Served at 1440 px | Ratio | Alt text | Matrix |
|--------|----------|--------------------|-------------------------------|------------------|-------------------|------:|----------|--------|
| `01.jpeg` | 1536 × 1024 · 197.5 KB | 0, 230, 1536 × 640 (12:5) | `images/hero/hero-global-investment-{640,960,1280,1536}.{avif,webp}` + `-1280.jpg` | 640–1536 | 1536.avif · 69.7 KB | 2.8× | "Illuminated world map at night with glowing network lines connecting the continents" | C-27 |
| `01.jpeg` (mobile) | same | 86, 0, 1365 × 1024 (4:3) | `images/hero/hero-global-investment-mobile-{480,800,1200}.{avif,webp}` + `-800.jpg` | 480–1200 | phone: 480.avif · 13.0 KB | 15.2× | same | C-27 |
| `02.jpeg` | 1600 × 900 · 188.7 KB | 145, 0, 1350 × 900 (3:2) | `images/cards/card-about-sig-{400,800,1200}.{avif,webp}` + `-800.jpg` | 400–1200 | 400.avif · 8.9 KB | 21.2× | `""` (link named by "About SIG") | C-28 |
| `03.jpeg` | 1920 × 1080 · 117.6 KB | 60, 0, 1620 × 1080 | `images/cards/card-investment-thesis-…` (same pattern) | 400–1200 | 400.avif · 3.7 KB | 31.8× | `""` (labelled card) | C-28 |
| `04.jpeg` | 2048 × 1152 · 77.3 KB | 698, 75, 1350 × 900 | `images/cards/card-global-presence-…` | 400–1200 | 400.avif · 2.7 KB | 28.6× | `""` (labelled card) | C-28 |
| `05.jpeg` | 900 × 702 · 43.0 KB | 0, 230, 900 × 281 (16:5) | `images/banners/banner-strategic-collaboration-{640,900}.{avif,webp}` + `-900.jpg` | 640, 900 | 900.avif · 12.2 KB | 3.5× | `""` (decorative) | C-29 |
| `06.jpeg` | 1536 × 1024 · 334.7 KB | 0, 180, 1536 × 480 | `images/banners/banner-corporate-growth-{640,1280,1536}.{avif,webp}` + `-1280.jpg` | 640–1536 | 1536.avif · 69.0 KB | 4.9× | `""` (decorative) | C-29 |
| `07.jpeg` | 1920 × 1080 · 215.4 KB | 0, 440, 1920 × 600 | `images/banners/banner-sustainable-future-{640,1280,1920}.{avif,webp}` + `-1280.jpg` | 640–1920 | 1920.avif · 55.8 KB | 3.9× | `""` (decorative) | C-29 |
| `08.jpeg` | 2059 × 1456 · 212.0 KB | 0, 240, 2059 × 1081 → 1200 × 630 | `images/social/og-image.jpg` (composition) | 1200 × 630 | 219.2 KB (not on the page) | 1.0× | `og:image:alt` (draft M-03): "Saudi Investment Group logo with the name Saudi Investment Group Malaysia, the tagline Invest. Improve. Innovate. and a network globe on navy blue" | C-30 |

Per-file sizes for every width and format: `IMAGE_OPTIMIZATION_REPORT.md §3` and `ls -l public/images/*/`.

## Brand assets

| File | Origin | Dimensions | Size | Use | Status |
|------|--------|-----------|-----:|-----|--------|
| `images/branding/sig-logo-reference-350x90.png` | Unchanged from Phase 3 (copy of the original site's logo, SHA-256 `9fdd06b0…`) | 350 × 90 | 13.7 KB | Header (now 56 px tall desktop / 42 px mobile), social image overlay | Pending C-19 (no master supplied) |
| `favicons/favicon-emblem-48.png` | Square crop of the emblem in the reference logo (x 1–78, y 6–83), Lanczos downscale only | 48 × 48 | 6.1 KB | `<link rel="icon">` | Pending C-20 |
| `favicons/favicon-emblem-32.png` | same | 32 × 32 | 3.1 KB | `<link rel="icon">` | Pending C-20 |

No Apple touch icon (180 px) was produced: the emblem is only ≈ 78 px in the reference file, so it would have to be upscaled.

## Removed from `public/` (moved, not deleted)

The Phase 3 placeholders are no longer referenced, so they were moved to `docs/assets/superseded-placeholders/` to keep them out of every build: 8 placeholder SVGs, `og-image-placeholder-v1.jpg`, and the "SIG" text favicon (`public/favicon.svg`, now `favicon-sig-text-placeholder.svg`; it was a tracked file, so Git shows it as deleted from `public/`).
