# Social Sharing Audit

Checked 2026-12-08 on the homepage `<head>` (rendered and raw HTML) and inner pages.

## What the reference site has

| Tag | Value | Status |
|-----|-------|--------|
| `og:site_name` | `SAUDI INVESTMENT GROUP` | Exists |
| `og:url` | `https://www.saudi-investment-group.com/` | Exists |
| `og:title` | `HOME` | Exists, **unhelpful** |
| `og:type` | `article` | Exists, **wrong** for a homepage (`website`) |
| `og:description` | — | **Missing** |
| `og:image` (+ width/height/alt) | — | **Missing** |
| `og:locale` | — | Missing |
| `twitter:card` / `twitter:*` | — | **Missing** |
| Favicon | no `<link rel="icon">`; `/favicon.ico` → 404 | **Missing** |
| Apple touch icon | `/apple-touch-icon.png` → 404 | **Missing** |
| Web manifest / theme‑color | — | Missing |

Inner pages repeat the pattern (`og:title` = page name in caps, `og:type` = article, no image/description). 404 pages emit an empty `og:url`.

**Effect today (expected behaviour, not tested in each app):** WhatsApp, Facebook, LinkedIn, Telegram and X will show the title "HOME" (or the `<title>`), no description, and either no thumbnail or a scraped arbitrary image. Browser tabs show a generic icon.

## Current new domain

Hello World page: no Open Graph tags; favicon is the repo's `favicon.svg` (generic).

## Required for the new site (not implemented yet)

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="[Confirmed display name]">
<meta property="og:title" content="[Confirmed title]">
<meta property="og:description" content="[Approved 1–2 sentence description]">
<meta property="og:url" content="https://saudiinvestmentgroupmalaysia.com/">
<meta property="og:image" content="https://saudiinvestmentgroupmalaysia.com/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="[Description]">
<meta property="og:locale" content="en_MY">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="…">
<meta name="twitter:description" content="…">
<meta name="twitter:image" content="https://saudiinvestmentgroupmalaysia.com/og-image.jpg">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png"><!-- 180×180 -->
<meta name="theme-color" content="#265174">
```

Platform notes:

| Platform | Requirement |
|----------|-------------|
| WhatsApp | Absolute HTTPS `og:image`, ideally < 300 KB JPEG; reads OG tags from static HTML only (no JS) |
| Facebook | 1200 × 630 recommended; `og:url` must match canonical; re‑scrape via Sharing Debugger after launch |
| LinkedIn | 1200 × 627/630; caches aggressively — use Post Inspector after launch |
| Telegram | Uses OG tags; caches per URL (refresh via @WebpageBot) |
| X | `twitter:card=summary_large_image`; falls back to OG for title/description/image |

All crawlers above read **static HTML**, so these tags must be in the prerendered/built `index.html`, not injected by React at runtime.

## Recommended 1200 × 630 sharing image concept (not generated)

- **Background:** deep navy #265174 field with a subtle, darkened photographic layer (Kuala Lumpur skyline at dusk or abstract data‑network motif from the licensed hero image), 30–40 % opacity.
- **Left/centre:** the original logo, **unmodified**, on a white rounded panel or white band so the emblem and blue wordmark stay legible (the logo has no reversed version).
- **Text (optional, large, white Open Sans 600):** the confirmed display name and the tagline "Invest. Improve. Innovate."
- **Safe area:** keep logo and text inside the central ~1000 × 520 px (some apps crop to square or 1.91:1).
- **Format:** JPEG ≤ 300 KB, sRGB, file `public/og-image.jpg`.
- **Favicons:** derived from the logo emblem only after the client approves using a crop of the emblem (the logo itself is not altered).
