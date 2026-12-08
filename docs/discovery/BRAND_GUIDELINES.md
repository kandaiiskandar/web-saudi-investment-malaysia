# Brand Guidelines — as observed on the reference site

- **Sources:** rendered computed CSS (Playwright `getComputedStyle`) on https://www.saudi-investment-group.com/, the theme's inline dynamic CSS, and pixel analysis of the logo file. Extracted 2026-12-08.
- **Supplied original logo:** **none was supplied** with the brief. The logo below is the one served by the reference website. A reference copy is saved at `reference-assets/original-logo-3.png` (reference only — not a production asset).
- **Legend:** **M** = measured from computed CSS or file pixels. **E** = visual estimate.

---

## 1. Logo

| Property | Value | |
|----------|-------|--|
| File | `https://www.saudi-investment-group.com/wp-content/uploads/2020/06/logo-3.png` | M |
| Format | PNG, 8‑bit RGBA, transparent background (76 % of pixels transparent) | M |
| Intrinsic size | **350 × 90 px** (served as both 1x and 2x in `srcset`, so the browser reports 175 × 45 at 2x density) | M |
| Aspect ratio | **3.89 : 1** (350 / 90) | M |
| File size | 13,984 bytes | M |
| Rendered size | 233 × 60 px desktop header; 93 × 24 px tablet/mobile header | M |
| Construction | Circular emblem (left): stylised white lion/wolf head on a navy/steel‑blue glossy disc with "SIG" lettering; wordmark (right) "SAUDI" over "INVESTMENT GROUP" in a bold sans‑serif, two lines | E |
| Wordmark colour | **#395E84** (single flat colour) | M |
| Emblem colours | White #FFFFFF, steel blue ≈ #537692, deep navy ≈ #214C6F (gradient/gloss) | M (dominant pixels) |
| Alt text | `SAUDI INVESTMENT GROUP` | M |

**Rules for the rebuild:** reuse the logo unmodified (no recolouring, cropping, re‑typesetting or redraw). Request a vector (SVG/AI/EPS) or ≥ 2× high‑resolution master from the client — the only available raster is 350 × 90 px, which is just enough for a 175 × 45 slot at 2x and will look soft at the 233 × 60 size used on desktop. Keep the 3.89 : 1 ratio. The emblem's white lion needs a dark disc behind it, so the logo should sit on white or light backgrounds (as in the original header); a reversed version for the navy footer is not available.

## 2. Colours

| Role | Value | Where used | |
|------|-------|-----------|--|
| **Primary / accent navy** | **#265174** — rgb(38, 81, 116) | Headings, nav links, body links, buttons, card label bars, icon circles and borders, footer background | M |
| Logo wordmark blue | #395E84 | Logo only | M |
| Body text grey | #676767 — rgb(103, 103, 103) | Default paragraph text, Strategy copy | M |
| About Us body text | #265174 | About Us paragraphs (navy, not grey) | M |
| Copyright text | #777777 — rgb(119, 119, 119) | Copyright bar | M |
| White | #FFFFFF | Header, page background, footer text, button text | M |
| Off‑canvas menu bg | #000000 | Mobile/tablet menu panel | M |
| Off‑canvas close button | #FF1053 | Mobile menu close — Salient theme default, **not a brand colour** | M |
| Theme extras (unused visually) | #2AC4EA, #3452FF, #32D6FF, #333333 | Present in theme CSS only; not visible on homepage | M |
| Border | 2 px solid #265174 (icon circles); 1 px solid #CCCCCC (form inputs) | | M |
| `<body>` background | #1C1C1C behind the page wrapper (white `.container-wrap` covers it) | | M |

**Secondary colours:** the site effectively has **one brand colour** (navy) plus neutrals. Any secondary/accent colour for the rebuild would be a new design decision, not an extracted value.

## 3. Typography

| Element | Family | Size / line‑height | Weight | Colour | Transform | |
|---------|--------|---------------------|--------|--------|-----------|--|
| Body | Open Sans | 14 px / 26 px (base) | 400 | #676767 | none | M |
| Paragraph (content) | Open Sans | 16 px / 26 px | 400 | #676767 or #265174 | none | M |
| Bold in copy (`strong`) | Open Sans | inherit | 600 | #265174 | none | M |
| H2 (section titles) | Open Sans | 34 px / 44 px | 600 | #265174 | uppercase in content, centred | M |
| H3 (tagline, sub‑heads) | Open Sans | 22 px / 34 px | 600 | #265174 | none | M |
| H4 (sector labels) | Open Sans | 18 px / 32 px | 600 | #265174 | none | M |
| Nav links | Open Sans | 14 px / 20 px | 700 | #265174 | uppercase (content) | M |
| Footer headings | Open Sans | 16 px | 700 | #FFFFFF | uppercase, 2 px letter‑spacing, underlined | M |
| Footer links | Open Sans | 16 px / 26 px | 400–600 | #FFFFFF | none | M |
| Button | Open Sans | 16 px | 400 | #FFFFFF on #265174 | none (text typed in caps) | M |
| Mobile menu links | Open Sans | ≈ 32 px | 400 | #FFFFFF | uppercase | E |

- Weights loaded: Open Sans 400, 600, 700 (300 declared but unused). Served from Google Fonts by the theme.
- Icon font: FontAwesome 4.6.4 (sector icons, back‑to‑top).
- **Rebuild recommendation:** self‑host Open Sans (variable or 400/600/700 WOFF2) to avoid a third‑party font request; replace FontAwesome with inline SVG.

## 4. Spacing & layout

| Token | Value | |
|-------|-------|--|
| Content container | max‑width 1425 px on a 1440 viewport (Salient "full width"); content columns inset 98 px each side → ≈ 1245 px content width | M |
| Section padding | 50 px top/bottom (title rows 50/0, content rows 0/50); card/sector rows 30 px | M |
| Parallax band | 200 px top/bottom padding | M |
| Video bands | 650 px tall (desktop) | M |
| Card grid | 3 columns, ≈ 397 px image width, ~30 px gutters | M/E |
| Sector grid | 4 columns desktop, 2 tablet, 1 mobile | M (screenshots) |
| Icon circle | 89 × 89 px, 2 px border, radius 100 px, icon 30 px | M |
| Button | padding 10 px × 20 px, radius 0, height 42 px | M |
| Header | 116 px tall at top (desktop) | M |

## 5. Borders, radius, effects

- Square corners everywhere except the circular icons (radius 0 on buttons and cards).
- No shadows observed on cards or buttons (E).
- Image entrance animations and parallax background.

## 6. Visual hierarchy (observed)

1. Full‑bleed motion media (video) dominates; text sections are short and centred between media bands.
2. Navy uppercase H2 section titles, centred.
3. Body copy small and grey; the About Us block uses navy and bold for emphasis.
4. Single brand colour gives a conservative corporate look; imagery is stock "finance/tech/nature" themes.

## 7. Preserve vs. modernise (recommendation, needs approval)

| Preserve | Modernise (proposed) |
|----------|----------------------|
| Logo, unchanged | Higher‑resolution logo master |
| Navy #265174 as primary | Add accessible tints/shades derived from #265174 for hover/focus states |
| Open Sans | Self‑hosted, `font-display: swap` |
| Section order and tagline | Real H1, better contrast for grey body text (#676767 on white = 5.7:1, passes AA; could stay) |
| Square, sober components | Remove pink close button; consistent focus rings |
