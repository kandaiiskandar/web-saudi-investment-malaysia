# Asset Status and Media Rights Register

**Updated:** 2026-12-09 (Phase 3.1) · **Branch:** `feature/corporate-homepage` (uncommitted) · **Source of truth:** `src/config/images.ts`

**Update 2026-12-09 — image rights approved by the owner.** The project owner (iskandar) approved all eight images and the social image in writing (project chat: "approve all the images", message `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B`). C-27, C-28, C-29 and C-30 are now `approved` in `src/config/images.ts` with that evidence. No separate licence document or creator is on file; the owner's approval is the recorded basis. The logo (C-19) and favicon (C-20) were not included in that approval; they were approved later the same day with all remaining items ("approve all").

History: Phase 3.1 replaced every placeholder with images the project owner supplied, but their usage rights are **unverified**: download metadata shows all eight came from `images.openai.com` via `chatgpt.com`, and no creator or licence is recorded (details in `docs/assets/IMAGE_AUDIT.md`). Every slot therefore stays `pending`, and `npm run build` refuses a production build until each has an approved rights record (approver, date, evidence).

Nothing is hotlinked: every file is served from the site's own origin.

## 1. Logo

| Item | Value |
|------|-------|
| Supplied master in repository | **None found** (searched the whole repository on 2026-12-09; only the discovery reference file exists) |
| File used for local review | `public/images/branding/sig-logo-reference-350x90.png` |
| Provenance | Byte-for-byte copy of `docs/discovery/reference-assets/original-logo-3.png`, captured from https://www.saudi-investment-group.com/ on 2026-12-08 during Phase 1 discovery |
| Integrity | SHA-256 `9fdd06b03fd6a94ff0a7b55b9e676d196d12fc20b56aa09bc1a09de8c8137a40` for both files (identical → not modified, recoloured, redrawn or recompressed) |
| Format / size | PNG, RGBA, 350 × 90 px, 13,984 bytes |
| Display | Phase 3.1: 56 px tall on desktop, 42 px on mobile (+17 %), width `auto` (ratio 3.889 preserved; measured 218 × 56 and 163 × 42 at all eight test widths) |
| Quality note | At 56 px on a 2× display the browser needs ≈ 436 px of source width; the 350 px file is upscaled ≈ 1.25× there and slightly soft. A vector or ≥ 1400 px master fixes this. The logo was not redrawn, recoloured or regenerated |
| Status | **Approved 2026-12-09 — C-19** by the owner (project chat "approve all", message `cmsg_012NsDaF7nBePnrArMAqLDBmJnGMdboMCDcQuMeTt2U5W1`), using this reference file as it stands. A vector or ≥ 1400 px master is still recommended |

## 2. Image slots

| Slot | Matrix | Source | File(s) | Loading | Alt | Status |
|------|--------|--------|---------|---------|-----|--------|
| Hero (≥ 768 px, 12:5) | C-27 | 01 | `/images/hero/hero-global-investment-{640…1536}.avif/webp`, `-1280.jpg` | eager, `fetchpriority="high"`, AVIF preloaded with `imagesrcset` + `media` | "Illuminated world map at night with glowing network lines connecting the continents" | Approved by owner 2026-12-09 |
| Hero (< 768 px, 4:3) | C-27 | 01 | `/images/hero/hero-global-investment-mobile-{480,800,1200}…`, `-800.jpg` | as above | same | Approved by owner 2026-12-09 |
| Card — About SIG | C-28 | 02 | `/images/cards/card-about-sig-{400,800,1200}…` | lazy | `""` (link name = card label) | Approved by owner 2026-12-09 (depicts Riyadh landmark) |
| Card — Investment Thesis | C-28 | 03 | `/images/cards/card-investment-thesis-…` | lazy | `""` | Approved by owner 2026-12-09 |
| Card — Where We Are | C-28 | 04 | `/images/cards/card-global-presence-…` | lazy | `""` | Approved by owner 2026-12-09 |
| Band 1 — collaboration | C-29 | 05 | `/images/banners/banner-strategic-collaboration-{640,900}…` | lazy | `""` (decorative) | Approved by owner 2026-12-09; low resolution |
| Band 2 — growth | C-29 | 06 | `/images/banners/banner-corporate-growth-{640,1280,1536}…` | lazy | `""` | Approved by owner 2026-12-09 |
| Band 3 — sustainability | C-29 | 07 | `/images/banners/banner-sustainable-future-{640,1280,1920}…` | lazy | `""` | Approved by owner 2026-12-09 |
| Social sharing (OG / X) | C-30 | 08 + logo | `/images/social/og-image.jpg` (1200 × 630, 219.2 KB) | — | draft M-03 | Image rights approved by owner 2026-12-09; embedded logo/name/tagline still depend on C-19, C-01, C-22 |
| Favicon | C-20 | logo emblem | `/favicons/favicon-emblem-32.png`, `-48.png` | — | — | Emblem crop — approved by owner 2026-12-09 |

Full per-file inventory: `docs/assets/ASSET_INVENTORY.md`. Phase 3 placeholders were moved to `docs/assets/superseded-placeholders/` (not deleted).

## 3. Responsive image delivery (now exercised with real files)

`ResponsiveImage` renders `<picture>` with AVIF → WebP → JPEG sources, `srcset` `w` descriptors, `sizes`, an art-directed hero source for < 768 px (with its own `width`/`height`), and intrinsic `width`/`height` on every `<img>`. Verified in Chrome: AVIF selected at every width, one hero download only, CLS 0 (see `docs/qa/PHASE_3_1_TEST_REPORT.md`).

## 4. How to approve or replace an image

1. Obtain written evidence of the right to use the image on saudiinvestmentgroupmalaysia.com (licence, or confirmation it was generated in the owner's own account under terms that permit commercial use).
2. Fill the register below.
3. Only then set `rights.approval` in `src/config/images.ts` to `{ status: 'approved', matrixId, approvedBy, approvedOn: 'YYYY-MM-DD', evidence }`.
4. To replace an image, re-run `scripts/assets/build-image-assets.mjs` with a **new filename** (e.g. `…-v2-…`): the host caches images for a year.

## 5. Media rights register (complete before release)

| File | Source / creator | Licence type | Licence ID / proof | Licensee | Expiry / restrictions | Added by | Date |
|------|------------------|-------------|--------------------|----------|----------------------|----------|------|
| `images/branding/sig-logo-reference-350x90.png` | Saudi Investment Group (reference copy from original site) | **None recorded** | — | — | Local review only | Claude (Phase 3) | 2026-12-09 |
| `images/hero/hero-global-investment*` | Owner-supplied `01.jpeg`; downloaded via ChatGPT (`images.openai.com`); creator unknown, possibly AI-generated | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/cards/card-about-sig-*` | Owner-supplied `02.jpeg`; same origin; depicts Riyadh skyline | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/cards/card-investment-thesis-*` | Owner-supplied `03.jpeg`; same origin | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/cards/card-global-presence-*` | Owner-supplied `04.jpeg`; same origin; stock-like | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/banners/banner-strategic-collaboration-*` | Owner-supplied `05.jpeg`; same origin | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/banners/banner-corporate-growth-*` | Owner-supplied `06.jpeg`; same origin | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/banners/banner-sustainable-future-*` | Owner-supplied `07.jpeg`; same origin; stock-like | Owner approval (no licence document) | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `images/social/og-image.jpg` | Composed in-project from owner-supplied `08.jpeg` (same origin, stock-vector-like) + reference logo + draft text | Owner approval for the image; logo inside still pending C-19 | Project chat `cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B` | Project owner | Approved 2026-12-09 by iskandar | Claude (Phase 3.1) | 2026-12-09 |
| `favicons/favicon-emblem-{32,48}.png` | Crop of the reference logo emblem | Owner approval | project chat "approve all", message `cmsg_012NsDaF7nBePnrArMAqLDBmJnGMdboMCDcQuMeTt2U5W1` | Project owner | Approved 2026-12-09 (C-20) | Claude (Phase 3.1) | 2026-12-09 |
| `fonts/open-sans-latin-wght-v44.woff2` | Google Fonts | SIL OFL 1.1 | `fonts/OFL.txt` | Anyone | Keep licence with font | Claude (Phase 3) | 2026-12-09 |
| Sector icons (inline SVG) | Lucide | ISC | `docs/implementation/THIRD_PARTY_NOTICES.md` | Anyone | Keep notice | Claude (Phase 3) | 2026-12-09 |
