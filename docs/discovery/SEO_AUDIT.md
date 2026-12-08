# SEO Audit — Reference Site (and recommendations for saudiinvestmentgroupmalaysia.com)

Checked 2026-12-08 with raw HTTP (`curl`) and rendered DOM (Playwright). "Exists" = verified present; "Missing" = verified absent.

## Findings — homepage

| Item | Reference site | Status |
|------|---------------|--------|
| `<title>` | `SAUDI INVESTMENT GROUP` (22 chars, all caps, no descriptor) | Exists, weak |
| Meta description | — | **Missing** |
| Canonical | `https://www.saudi-investment-group.com/` | Exists |
| Meta robots | — (defaults to index, follow) | Not set |
| `robots.txt` | `User-agent: * / Disallow: /wp-admin/ / Allow: /wp-admin/admin-ajax.php` — no `Sitemap:` line | Exists, minimal |
| XML sitemap | `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` all **404** | **Missing** |
| `<html lang>` | `en-US` | Exists |
| Viewport | `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0` | Exists, **blocks pinch‑zoom** (accessibility fail, WCAG 1.4.4) |
| H1 | **None** on the homepage | **Missing** |
| Heading order | H2 "SIG" → H3 tagline → H2 ABOUT US → H2 INVESTMENT STRATEGY → H3 → H2 INVEST IN → 12 × H4 sectors → 4 × H4 footer headings | Skips H1; H4 used for list items and footer labels |
| Image alt text | Logo has alt; 3 card images have `alt=""`; webmail icon `alt=""` | Partial |
| Semantic HTML | `<header>`, `<nav>` only. No `<main>`, `<footer>`, `<section>`, `<address>` | Poor |
| Structured data (JSON‑LD / microdata) | None on any page | **Missing** |
| Internal linking | Header nav (5), 3 cards, 1 CTA, footer (9). 3 links to 404 pages; 2 links to `#` | Broken links present |
| Mobile responsiveness | Responsive (Salient). No horizontal scroll at 390 px (document width = 390). Sector grid becomes a very long single column | OK |
| Indexability | 200, indexable, canonical self‑referencing | OK |
| HTML content availability | Server‑rendered by WordPress; all copy is in the initial HTML without JS (verified with curl) | Good |
| URL structure | Lowercase, hyphenated, trailing slash (`/investment-thesis/`) | Good |
| HTTPS | Apex `https://saudi-investment-group.com/` → 301 to `www`. **`http://www.` returns 200 without redirecting to HTTPS** | Issue |
| Performance (observed) | ~24 stylesheets, jQuery, WooCommerce assets on a non‑shop page, 10.5 MB hero video autoplay, PNG photos up to 417 KB | Heavy |
| Analytics | None detected | — |
| Inner pages | Titles follow `PAGE – SAUDI INVESTMENT GROUP`; no descriptions; canonical present; 404 pages for two linked URLs | Partial |

## Current new domain (verified)

`https://saudiinvestmentgroupmalaysia.com/` serves the Hello World build (title "Hello, World!", description "A simple landing page to test deployment to Hostinger."). `robots.txt` → 404. Served by Hostinger CDN (`server: hcdn`, `platform: hostinger`). It is indexable today with placeholder content.

## Recommendations for the new production domain (not implemented)

1. **Prerendered HTML** for `/` so all homepage text, headings, links and JSON‑LD are in the delivered HTML (the current app renders into an empty `<div id="root">`). See `REPOSITORY_AUDIT.md`.
2. **Title (≈ 50–60 chars):** e.g. `Saudi Investment Group Malaysia | Investment & Advisory` — final wording depends on the confirmed entity name and activities.
3. **Meta description (≈ 140–160 chars)** written from approved copy only.
4. **Canonical:** `https://saudiinvestmentgroupmalaysia.com/` (decide www vs apex once; 301 the other; force HTTPS in `.htaccess`).
5. **One H1** (company name + tagline), H2 per section, sector names as a `<ul>` (H3 only if each gets a description).
6. **Semantic landmarks:** `<header>`, `<nav aria-label>`, `<main>`, `<section aria-labelledby>`, `<footer>`, `<address>`.
7. **Viewport:** `width=device-width, initial-scale=1` (allow zoom).
8. **robots.txt** with `Sitemap: https://saudiinvestmentgroupmalaysia.com/sitemap.xml`; **sitemap.xml** listing only live routes (Phase 1: `/`).
9. **JSON‑LD** `Organization` (+ `WebSite`) with only confirmed facts — see `AEO_GEO_AUDIT.md`.
10. **Alt text** for every meaningful image; empty alt only for decorative bands.
11. **No dead links:** inactive nav items rendered as non‑links until their pages exist.
12. **Performance:** WebP/AVIF images with `srcset`, poster image for LCP, no autoplay video on mobile or under `prefers-reduced-motion`, self‑hosted fonts, long‑cache hashed assets (already in `.htaccess`).
13. **`lang="en"`** (or `en-MY`) and `hreflang` only if real translated versions are added later.
14. **Search Console / Bing Webmaster** verification after launch (client accounts).
15. **Placeholder exposure:** until the new homepage ships, consider `noindex` on the Hello World page — client decision, since it is live production.
