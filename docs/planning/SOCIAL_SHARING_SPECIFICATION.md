# Social Sharing Specification

**Status:** Specification · **Date:** 2026-12-09
**Platforms [Confirmed]:** WhatsApp, Facebook, LinkedIn, Telegram, X.
**Rule [Confirmed]:** all social metadata in the static/prerendered HTML (these crawlers do not run JavaScript). No claim of tested previews until tests have actually been run; **none have been run in this phase.**

---

## 1. Values (depend on approvals)

| Field | Draft (local only) | Final source |
|-------|--------------------|--------------|
| Title | `Saudi Investment Group Malaysia — Invest. Improve. Innovate.` | C‑01 (= `<title>`, M‑01) |
| Description | Placeholder, release‑gated | M‑02 (approved factual description, ≤ 160 chars; first ~100 chars must stand alone because WhatsApp/Telegram truncate) |
| Site name | `Saudi Investment Group Malaysia` | C‑01 |
| URL | `https://saudiinvestmentgroupmalaysia.com/` | Confirmed |
| Image | `https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg` | Proposed path [Confirmed in brief] (a versioned name such as `og-image-v1.jpg` is recommended for cache safety; D‑17) |
| Image alt | "{Display name} logo on a navy investment‑themed background" | — |
| Locale | `en_MY` | D‑18 |

## 2. Tags (in `index.html` `<head>`)

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="{site name}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="https://saudiinvestmentgroupmalaysia.com/">
<meta property="og:locale" content="en_MY">
<meta property="og:image" content="https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg">
<meta property="og:image:secure_url" content="https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{image alt}">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{description}">
<meta name="twitter:image" content="https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg">
<meta name="twitter:image:alt" content="{image alt}">
```

No `twitter:site` (no official X account known). No `fb:app_id` (not required for previews).

| Platform | Reads | Notes |
|----------|-------|-------|
| WhatsApp | OG title/description/image | Image should be ≤ 300 KB (larger images may not show a thumbnail — commonly reported, not tested); absolute HTTPS URL; caches per URL |
| Facebook | OG | 1200 × 630 recommended; `og:url` must equal canonical |
| LinkedIn | OG | Caches ~7 days; refresh via Post Inspector |
| Telegram | OG | Cache refresh via @WebpageBot |
| X | `twitter:*`, falls back to OG | `summary_large_image` shows 1.91:1 (2:1 crop possible) |

## 3. OG image design (1200 × 630)

| Property | Specification |
|----------|---------------|
| File | `public/images/social/og-image.jpg` (versioned name recommended) |
| Format | JPEG, sRGB, progressive, ≤ 300 KB hard limit, ≤ 200 KB target. PNG only if JPEG artefacts around the logo are unacceptable |
| Background | Licensed investment‑themed photograph (same family as the hero: global network / skyline) with a flat navy #265174 overlay at ~60–75 % opacity — no gradient, no glow |
| Logo | **Original logo, unmodified**, on a white rectangular panel (square corners) so the emblem and #395E84 wordmark stay legible; logo height ~120 px (needs the high‑resolution master, C‑19 — the 350 × 90 PNG is too small and would be upscaled) |
| Text (optional) | Tagline "INVEST. IMPROVE. INNOVATE." in white Open Sans 600, ≥ 40 px, letter‑spacing 0.08em. Display name only if not already legible in the logo |
| Safe area | All essential elements inside a centred 1000 × 520 px box; nothing critical within 60 px of edges (platforms crop to 1.91:1, 2:1 and sometimes square in chat apps — keep logo centred for the square crop) |
| Mobile legibility | Check at 300 px wide thumbnail: logo and tagline still readable |
| Tooling | Created by a designer or in a vector/image editor; **not** AI‑generated logo work. Background photo licence recorded in the media rights register |
| Status | Not created in this phase (blocked by C‑19 logo master and C‑30 background licence) |

## 4. Favicons / app icons

Covered in `IMAGE_REQUIREMENTS.md §F1`. `theme-color` `#265174`. No web manifest in Phase 1 (not a PWA) — optional.

## 5. Testing procedure (after a public deployment exists)

Social debuggers fetch from the public internet; they cannot read `localhost`. Testing therefore happens on the production domain after approved release (or on a temporary non‑indexed public preview if one is approved).

1. **Local static check (before release):** `npm run build` → inspect `dist/index.html`: all tags present, absolute HTTPS URLs, image file exists in `dist/images/social/`, size ≤ 300 KB, dimensions 1200 × 630 (`sips -g pixelWidth -g pixelHeight` on macOS).
2. **Raw fetch check (after deploy):** `curl -sA "facebookexternalhit/1.1" https://saudiinvestmentgroupmalaysia.com/ | grep -E 'og:|twitter:'` and `curl -sI https://saudiinvestmentgroupmalaysia.com/images/social/og-image.jpg` (expect 200, `image/jpeg`).
3. **Facebook:** Sharing Debugger → "Scrape Again" → verify title, description, image.
4. **LinkedIn:** Post Inspector → verify; re‑inspect to refresh cache.
5. **X:** compose a post (draft, not published) or use a preview tool; X's own Card Validator preview was removed, so verify in the composer.
6. **Telegram:** send the URL to @WebpageBot to refresh, then paste into a private chat (e.g. Saved Messages).
7. **WhatsApp:** paste the URL into a chat with yourself; WhatsApp caches — test with `?v=1` query only for diagnostics (canonical stays clean).
8. Record results (date, platform, screenshot) in the release test report. Until then, documents must say "not yet tested".

Posting or sending messages on any platform is a user action; these steps are run by the project owner or with their explicit approval.
