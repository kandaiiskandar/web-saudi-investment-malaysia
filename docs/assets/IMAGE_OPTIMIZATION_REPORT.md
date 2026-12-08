# Image Optimization Report — Phase 3.1

**Date:** 2026-12-09 · **Tool:** `scripts/assets/build-image-assets.mjs` (one-off, not part of `npm run build`)

## 1. Tools used (already installed; no project dependency added)

| Tool | Version | Used for |
|------|---------|----------|
| FFmpeg | 7.1.1 (`libaom-av1`) | Crops, Lanczos downscaling, AVIF encoding (still picture, 4:2:0, BT.709 matrix, sRGB transfer tags) |
| cwebp | 1.5.0 | WebP encoding (`-q 76 -m 6 -sharp_yuv`, metadata stripped) |
| macOS `sips` | system | JPEG fallback encoding (quality 76) and the social-image JPEG (quality 84) |
| Google Chrome (headless) | system | Rendering the 1200 × 630 social composition |

ImageMagick, `avifenc` and libvips are not installed and were not needed. Command to reproduce:

```bash
node scripts/assets/build-image-assets.mjs --src="$HOME/Downloads/web-image-saudi"
```

## 2. Method

1. Crop each source to the target aspect ratio at full source resolution (crop boxes in the script and in `ASSET_INVENTORY.md`).
2. Downscale (never upscale: the script stops if a width exceeds the crop) to each `srcset` width.
3. Encode AVIF and WebP at every width, plus one JPEG fallback width per slot for browsers with neither format.
4. Inspect decoded AVIF output visually (hero, two cards, the collaboration banner). No visible banding, colour shift or blocking at normal viewing size.

**Widths deviate from the brief where the source is smaller than the target.** No source is wide enough for 1920/2400 px hero or banner variants, except 07 (1920 px). Upscaling was not done:

| Slot | Brief widths | Produced | Reason |
|------|--------------|----------|--------|
| Hero desktop | 640, 960, 1280, 1920, 2400 | 640, 960, 1280, **1536** | Source 1536 px wide |
| Hero mobile (art-directed 4:3) | — (only if needed) | 480, 800, 1200 | 12:5 in a phone-height box would show only a slice of the globe |
| Cards | 400, 800, 1200 | 400, 800, 1200 | — |
| Banner 05 | 640, 1280, 1920, 2400 | 640, **900** | Source 900 px wide |
| Banner 06 | as above | 640, 1280, **1536** | Source 1536 px wide |
| Banner 07 | as above | 640, 1280, 1920 | Source 1920 px wide |

## 3. Results against the targets (normally served = AVIF; WebP shown for browsers without AVIF)

| Slot | Served file (typical) | AVIF | WebP | Target | Met |
|------|----------------------|-----:|-----:|-------:|:---:|
| Hero desktop | 1536 × 640 (1440 px+ screens) | 69.7 KB | 137.9 KB | ≤ 250 KB | ✓ |
| Hero desktop | 1280 × 533 | 54.0 KB | 104.5 KB | ≤ 250 KB | ✓ |
| Hero mobile | 480 × 360 (DPR 1) / 1200 × 900 (DPR 3) | 13.0 / 55.8 KB | 24.8 / 109.4 KB | ≤ 150 KB | ✓ |
| Card About SIG | 400 / 800 | 8.9 / 30.6 KB | 16.5 / 55.5 KB | ≈ 70 KB | ✓ |
| Card Investment Thesis | 400 / 800 | 3.7 / 7.2 KB | 9.2 / 20.6 KB | ≈ 70 KB | ✓ |
| Card Where We Are | 400 / 800 | 2.7 / 5.7 KB | 5.2 / 13.0 KB | ≈ 70 KB | ✓ |
| Banner collaboration | 900 × 281 | 12.2 KB | 21.6 KB | ≈ 120 KB | ✓ |
| Banner growth | 1280 / 1536 | 49.7 / 69.0 KB | 94.9 / 132.4 KB | ≈ 120 KB | ✓ AVIF · WebP 1536 slightly over |
| Banner sustainability | 1280 / 1920 | 25.1 / 55.8 KB | 58.7 / 120.5 KB | ≈ 120 KB | ✓ |
| Social image | 1200 × 630 JPEG | — | — | < 300 KB | ✓ 219.2 KB |

AVIF is 40–70 % smaller than WebP for every file, so it is beneficial everywhere and listed first in each `<picture>`. JPEG fallbacks (52–245 KB) are only used by browsers with neither AVIF nor WebP support.

## 4. Totals

- 56 responsive files (24 AVIF, 24 WebP, 8 JPEG fallbacks) + 1 social JPEG + 2 favicon PNGs in `public/images/` and `public/favicons/`: **3.3 MB on disk**, almost all of it fallbacks and large variants a given visitor never downloads.
- Measured actual transfer, whole page after scrolling to the end (cache disabled): **79 KB of images on a 390 px phone, 241 KB on a 1440 px desktop** (see `docs/qa/PHASE_3_1_TEST_REPORT.md`).

## 5. Known limitations

- 05 is soft above ≈ 900 px viewport width (1.6× upscale at 1440 px). Needs a larger source.
- 01 and 06 are upscaled ≈ 1.25× on 1920 px screens.
- AVIF tuning used one CRF (34) for all images; per-image tuning could save a little more, but the totals are already well under budget.
