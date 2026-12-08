# Website Structure — Reference Homepage

- **Source:** https://www.saudi-investment-group.com/
- **Extracted:** 2026-12-08 (rendered with headless Chromium via Playwright, 1440 × 900, 768 × 1024, 390 × 844)
- **Platform (verified from page generator tags):** WordPress 5.4.26, Salient theme 9.0.1 (child theme), WPBakery Page Builder 5.5.2, WooCommerce 4.2.5 (unused on homepage), Contact Form 7, GTranslate, Nectar Slider
- **Rendered page height:** 5,220 px desktop · 6,847 px tablet · 7,042 px mobile
- **Raw data:** `raw/homepage-desktop.json`, `raw/homepage-rendered.html`, `raw/homepage-mobile-390.json`, `raw/homepage-tablet-768.json`

Legend: **Verified** = measured from the rendered DOM. **Estimate** = visual reading of screenshots.

---

## Page skeleton (original order preserved)

| # | Section | Desktop Y / height (px) | Screenshot |
|---|---------|-------------------------|-----------|
| 0 | Header (sticky) | 0 / 116 | `screenshots/desktop-1440-header.png` |
| 1 | Hero — background video A | 116 / 650 | `screenshots/desktop-1440-hero.png` |
| 2 | Intro — "SIG / INVEST. IMPROVE. INNOVATE." | 766 / 219 | full page |
| 3 | Three feature cards | 985 / 402 | full page |
| 4 | Video band — puzzle | 1408 / 650 | full page |
| 5 | About Us (`#aboutus`) | 2058 / 350 | full page |
| 6 | Video band B — businessman / buildings | 2429 / 650 | full page |
| 7 | Investment Strategy | 3079 / 440 | full page |
| 8 | Parallax image band — leaves / hand | 3540 / 401 | full page |
| 9 | Invest In — 12 sector icons (3 rows × 4) | 3941 / 811 | full page |
| 10 | Footer (4 columns + copyright bar) | 4792 / 428 | `screenshots/desktop-1440-footer.png` |

Semantic landmarks (verified): 1 `<header>`, 1 `<nav>`, **0** `<main>`, **0** `<footer>`, **0** `<section>`, **0** `<article>`. **No `<h1>`** on the homepage.

---

## 0. Header

- **Position:** top, sticky, white background (`rgb(255,255,255)`), height 116 px on desktop at load (Salient shrinks on scroll).
- **Logo:** left. `logo-3.png` rendered 233 × 60 px desktop, 93 × 24 px on tablet/mobile. Alt: `SAUDI INVESTMENT GROUP`. Links to `/`.
- **Navigation (right, uppercase, Open Sans 14 px / 700, colour #265174):** HOME · INVESTMENT THESIS · WHERE WE ARE · EXECUTIVE TEAM · CONTACT US · envelope icon.
  - The envelope icon (`web-mail-logo-300x215-1-24x17.png`, no alt text) links to `https://ams206.hawkhost.com:2096/` — a third‑party **webmail login** for staff. Not inspected (login page). Must not be carried to the new site.
  - Active item (HOME) shows an underline (estimate from screenshot).
  - A hidden search overlay ("Hit enter to search or ESC to close") is present in the header markup.
- **Mobile/tablet (≤ 999 px):** logo left, hamburger right. Opens a full‑height black off‑canvas panel from the right with large white uppercase links and a pink (#ff1053, Salient default) round close button. Screenshots: `mobile-390-navigation-open.png`, `tablet-768-navigation-open.png`.
- **Proposed improvements:** semantic `<header>/<nav>` with `aria-current`; keep logo unchanged; remove webmail link; replace off‑canvas colours with brand navy; keep visible but mark inactive the Phase‑2 nav items (see `PAGE_INVENTORY.md`).

## 1. Hero — background video

- **Heading/text:** none. No headline, no CTA.
- **Media:** Nectar Slider with autoplay, muted, looping `HOME-PAGE-A-SIG.mp4` (10.5 MB). Visual: business person's hands holding a glowing digital globe / network of numbers.
- **Layout:** full‑bleed, 650 px tall on desktop (video scaled 1442 × 812, cropped).
- **Mobile:** same video, shorter (~280 px at 390 wide, estimate).
- **Proposed improvements:** add a real `<h1>` (e.g. company name + tagline) over the media; use a compressed poster image first (LCP) and lazy video, or a still image only on mobile; respect `prefers-reduced-motion`.

## 2. Intro / tagline

- **Heading:** `H2: SIG`; `H3: INVEST. IMPROVE. INNOVATE.` — centred, #265174, Open Sans 600, 34 px / 22 px.
- **Images / links:** none. Padding 50 px top/bottom.
- **Mobile:** same, centred.
- **Proposed improvements:** this is the natural `<h1>` candidate; the "SIG" acronym alone is weak for entity recognition — pair with the full name.

## 3. Feature cards (3 columns)

| Card | Image | Label bar | Link |
|------|-------|-----------|------|
| 1 | `1-1.png` — Kingdom Centre tower, Riyadh at night | ABOUT SIG | `/#aboutus` (anchor) |
| 2 | `SMALL_IMAGE_B_POSITION_INVESTMENT_STRATEGY.jpg` — fountain pen on paper reading "investment" | INVESTMENT THESIS | `/investment-thesis` |
| 3 | `3.png` — glass globe on moss in a forest | WHERE WE ARE | `/where-we-are/` |

- **Layout:** three equal columns, ~397 × 276 px images, navy (#265174) label bar under each image with white uppercase text. Images have an entrance animation (`img-with-animation`). Images have **empty alt** and the image link targets `#` (dead link); only the label is a real link.
- **Desktop:** 3 across. **Tablet/Mobile:** stacked single column, full width (verified in screenshots).
- **Proposed improvements:** make the whole card one link; meaningful alt text; the Riyadh skyline image is Saudi‑specific — consider a neutral or Kuala Lumpur image for the Malaysian site (client decision); responsive WebP/AVIF.

## 4. Video band — puzzle

- **Text:** none. Full‑bleed autoplay video (`a-creative-completes-the-black-or-white-light-puzzle…_1080__D.mp4`, 1.2 MB): hand placing the last glowing puzzle piece. 650 px tall.
- **Proposed improvements:** decorative only; could become a still image band or be removed to shorten the page.

## 5. About Us (`#aboutus`)

- **Heading:** `H2: ABOUT US`, centred.
- **Text (verbatim, see `CONTENT_INVENTORY.md`):** three paragraphs; company name, "SIG" and the whole third paragraph are bold (600) in navy; remaining text navy 16 px / 26 px, left‑aligned.
- **Images/links:** none.
- **Mobile:** single column, same text.
- **Proposed improvements:** this is the core entity description — keep as real HTML text in the prerendered page; client must confirm claims for the Malaysian context.

## 6. Video band B — businessman

- Full‑bleed autoplay video `HOME-PAGE-B-SIG.mp4` (1.9 MB): man in suit, arms outstretched, between glass office towers. No text. 650 px.

## 7. Investment Strategy

- **Headings:** `H2: INVESTMENT STRATEGY` (centred), `H3: The Strategy` (left).
- **Text:** one paragraph + bulleted list (Healthcare…, Real Estate…). Grey #676767, 16 px.
- **CTA:** `READ MORE` button, navy #265174 background, white 16 px text, padding 10 × 20 px, square corners, centred → `/investment-strategy/` which **returns 404** (verified).
- **Proposed improvements:** point CTA to the Investment Thesis route (or keep inactive until Phase 2).

## 8. Parallax band

- CSS background image `3_Investment_Strategy-1.jpg` (parallax): green leaves with a reaching hand, soft focus. 200 px padding top/bottom (≈ 401 px tall). Parallax disabled on mobile (`data-mobile-disable="on"`).

## 9. Invest In — sector grid

- **Heading:** `H2: INVEST IN`.
- **Items (H4 each):** Healthcare · Real Estate · Sports · Marine Services & Oil Trading · Technology · Agriculture · Renewable Energy · Financial Services · Commodities (mainly in physical trading) · Food & Beverages · Hospitality · Mines & Minerals.
- **Layout:** 3 rows × 4 columns. Each item = FontAwesome 4 icon (30 px, navy) inside an 89 × 89 px circle with 2 px navy border, label below (18 px / 600 navy). No descriptions, no links.
- **Mobile (390):** single column, 12 stacked items (long scroll). **Tablet (768):** 2 columns, with uneven row gaps (verified in screenshots). Footer becomes 2 × 2 on tablet.
- **Proposed improvements:** 2‑column grid on mobile; replace FontAwesome 4 icon font with inline SVG icons; some icon choices are mismatched (Hospitality = bus, Mines & Minerals = water drop, Agriculture = snowflake) — propose better‑matching icons (visual change, needs approval); optional one‑line descriptions only if client supplies them; use a list (`<ul>`) semantically.

## 10. Footer

- **Background:** navy #265174; text white; headings 16 px 700 uppercase, 2 px letter‑spacing, underlined.
- **Columns:**
  1. **ABOUT SIG** — Home (links to `#`), GTranslate language dropdown (English + 9 languages, uses Google Translate).
  2. **THE COMPANY** — Careers, Leadership Team, Contact Us, Disclaimer, Privacy Policy.
  3. **INVESTMENT STRATEGY** — Investment Strategy (404), SIG Services (404).
  4. **ADDRESS** — Almurjan Tower, Prince Sultan Street, P.O.Box, Jeddah 21352, Kingdom of Saudi Arabia, Email: info@sig.world (bold white).
- **Copyright bar:** `© 2020 SAUDI INVESTMENT GROUP. All rights reserved` (grey #777 on navy).
- **Social media links:** **none** found anywhere on the site.
- **Mobile:** columns stack.
- **Proposed improvements:** semantic `<footer>` + `<address>`; dynamic year; Malaysian contact details once confirmed; remove GTranslate widget; fix dead links.

---

## Internal links found on homepage

| Text | Target | Status |
|------|--------|--------|
| Logo, HOME | `/` | 200 |
| INVESTMENT THESIS (nav, card) | `/investment-thesis/` | 200 |
| WHERE WE ARE (nav, card) | `/where-we-are/` | 200 |
| EXECUTIVE TEAM | `/executive-team/` | 200 |
| CONTACT US (nav, footer) | `/contact-us/` | 200 |
| ABOUT SIG (card) | `/#aboutus` | anchor |
| READ MORE, footer "Investment Strategy" | `/investment-strategy/` | **404** |
| footer "SIG Services" | `/sig-services/` | **404** |
| Careers | `/careers/` | 200 |
| Leadership Team | `/leadership-team/` | 200 |
| Disclaimer | `/disclaimer/` | 200 |
| Privacy Policy | `/privacy-policy/` | 200 |
| footer "Home", card images | `#` | dead |

## External links

| Target | Purpose | Recommendation |
|--------|---------|----------------|
| `https://ams206.hawkhost.com:2096/` | Staff webmail (cPanel) login | Remove |
| `https://translate.google.com/` | GTranslate widget | Remove |

## Calls to action

Only one: `READ MORE` (broken). No contact CTA, no phone link, no email link (email is plain text).
