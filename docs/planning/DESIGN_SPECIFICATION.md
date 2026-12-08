# Design Specification — Homepage (Phase 1 build)

**Status:** Draft for approval · **Date:** 2026-12-09 · **Branch:** `feature/corporate-homepage`
**Sources:** `docs/discovery/` (WEBSITE_STRUCTURE, BRAND_GUIDELINES, CONTENT_INVENTORY, ASSET_INVENTORY, PAGE_INVENTORY, screenshots).
**Philosophy:** *Preserve Identity. Modernize Experience.*

Labels: **[Confirmed]** = stated in the Phase 2 brief or measured in discovery. **[Recommendation]** = proposal that needs approval. **[Pending]** = waits on client information (see `CONTENT_APPROVAL_MATRIX.md`).

---

## 1. Design direction

The new homepage is a faithful evolution of the 2020 Saudi Investment Group homepage: the same section order, navigation labels, tagline, single‑navy colour identity, square corporate components and image‑led rhythm (text sections separated by full‑bleed media bands). What changes is execution quality: sharper and lighter imagery, consistent spacing, readable type sizes, a real mobile layout, accessibility and crawlable HTML.

| Preserve **[Confirmed]** | Modernise **[Confirmed scope, details Recommendation]** |
|---|---|
| Original logo, unmodified | High‑resolution logo master (pending), correct aspect ratio, no blur |
| Name "Saudi Investment Group" / "SIG" (display form pending) | Single, consistent naming across H1, title, alt, JSON‑LD, footer |
| Navy #265174, wordmark blue #395E84, grey #676767, white | Derived accessible tints/shades for hover, focus, surfaces |
| Open Sans 400/600/700 | Self‑hosted WOFF2, fluid type scale, 16 px minimum body |
| Tagline INVEST. IMPROVE. INNOVATE. | Real H1 next to the tagline |
| Section order (11 parts) | Static, optimised imagery instead of autoplay video |
| Nav labels Home · Investment Thesis · Where We Are · Executive Team · Contact Us | Accessible hamburger menu, inactive‑state handling, no dead links |
| Three feature cards, 12 sectors, navy footer | Whole‑card targets, accurate SVG icons, 2‑column mobile sector grid |
| Square corners, 2 px navy icon circles | Visible focus rings, reduced‑motion support |

**Explicitly avoided [Confirmed]:** rebranding, gold/purple/neon accents, gradients as decoration, glassmorphism, heavy shadows, large radii, testimonials, statistics, awards, returns, client logos, regulatory claims, aggressive CTAs, autoplay video.

## 2. Page skeleton (order preserved) [Confirmed]

| # | Section | Element | Purpose | H‑level | Notes |
|---|---------|---------|---------|---------|-------|
| 1 | Header | `<header>` + `<nav aria-label="Main">` | Identity + navigation | — | Sticky, white |
| 2 | Hero | `<section aria-label="Introduction image">` inside `<main>` | Image‑led first impression | — | Static image, no text overlay |
| 3 | Introduction | `<section aria-labelledby="intro-title">` | Entity name + tagline | **H1** | Centred, close to original |
| 4 | Feature cards | `<section aria-labelledby="highlights-title">` | Three gateways | H2 (visually hidden) + H3 per card | 3 → 1 columns |
| 5 | Media band 1 | `<div role="presentation">` | Visual separation: collaboration / problem solving | — | Decorative, `alt=""` |
| 6 | About Us | `<section id="about" aria-labelledby="about-title">` | Corporate description | H2 | Draft content flagged |
| 7 | Media band 2 | decorative | Corporate growth / infrastructure | — | |
| 8 | Investment Strategy | `<section id="investment-strategy" aria-labelledby="strategy-title">` | Philosophy + focus list | H2, H3 "The Strategy" | Read More inactive |
| 9 | Media band 3 | decorative | Sustainability / long‑term investment | — | Replaces parallax leaves |
| 10 | Invest In | `<section id="sectors" aria-labelledby="sectors-title">` | 12 sector labels | H2 | `<ul>` grid |
| 11 | Footer | `<footer>` | Groups, Saudi HQ (if approved), legal line, copyright | H2 (visually styled as small caps labels) | Navy |

Landmarks: exactly one `<header>`, one `<main>` (sections 2–10), one `<footer>`. A "Skip to main content" link is the first focusable element. **[Recommendation]**

## 3. Section specifications

### 3.1 Header **[Confirmed structure; details Recommendation]**

> **Phase 3 amendment (Amendment C):** the mobile menu is implemented as **disclosure navigation**. The "focus is kept within the panel while open; body scroll locked" behaviour below is **superseded**: there is no focus trap and no scroll lock. See `docs/implementation/IMPLEMENTATION_DECISIONS.md` I‑03.

- White background, bottom border 1 px `--color-border` (no shadow at rest; a subtle 1 px border is enough when sticky).
- Logo left, links to `/` (`aria-label` not needed; the `<img alt>` carries the name). Rendered height **48 px desktop / 36 px mobile** at the logo's 3.89:1 ratio (≈ 187 × 48 / 140 × 36). The original 60 px height needs a ≥ 466 px‑wide source to stay sharp at 2× DPR; the only file available is 350 px, so 48 px is used until the master arrives. If the master arrives, desktop may return to 60 px.
- Desktop (≥ 1024 px): horizontal nav right‑aligned, uppercase, Open Sans 700, 14 px, letter‑spacing 0.04em, navy. Header height 88 px (original 116 px; reduced for content density, still generous). Sticky; no shrink animation.
- Active item (Home): `aria-current="page"` + 2 px navy underline offset 6 px (matches original underline).
- Inactive items (Investment Thesis, Where We Are, Executive Team): rendered as non‑link text in `--color-text-muted` (#5B7A96, 4.5:1), with a visually hidden ", coming soon" suffix in the accessible name. Not focusable (they are not controls); no hover change; cursor default. A visible "Soon" tag is optional on desktop (D‑12). Never `href="#"`.
- Contact Us: Phase 1 behaviour **[Pending — OQ 21]**. Recommended: inactive like the others, because no Malaysian contact block is confirmed. If the client approves showing the Saudi HQ in the footer, Contact Us may become an in‑page link to `#contact` (footer address).
- Webmail icon: **removed [Confirmed]**. Search overlay: not carried over.
- Mobile/tablet (< 1024 px): logo left, hamburger button right (44 × 44 px target, three 2 px navy bars, label "Menu" visually hidden). Opens a full‑width panel **below** the header (not black off‑canvas, not pink close button): white background, navy links 18 px 600 uppercase, 56 px row height, separators 1 px `--color-border`. Button toggles to an "X"; `aria-expanded`, `aria-controls`; Escape closes and returns focus to the button; focus is kept within the panel while open; body scroll locked. Panel closes on link activation and on resize to desktop.

### 3.2 Hero **[Confirmed: static image, no aggressive CTA]**

- Full‑bleed image, no text overlay, no CTA (the original hero also had none). Keeps the image‑led appearance.
- Height: `clamp(280px, 45vw, 640px)` (original 650 px at 1440). Mobile ≈ 300 px at 390 px width.
- Visual concept: global financial investment, digital networks, corporate strategy, international business; deep blue grade consistent with the navy palette (see `IMAGE_REQUIREMENTS.md §H1`).
- Art direction via `<picture>`: wide crop ≥ 768 px, 4:3 crop below. `object-fit: cover`, `object-position` set per image focal point.
- Loaded eagerly with `fetchpriority="high"`; it is the expected LCP element. Meaningful `alt` describing the image (it carries the brand mood; decorative `alt=""` is acceptable too — Recommendation: short descriptive alt, e.g. "Hands holding a glowing digital globe connected by data networks").
- Reduced motion: no animation exists, nothing to disable.

### 3.3 Introduction **[Confirmed: H1 here, tagline preserved]**

- Centred block, max‑width 760 px, padding `--space-section` top/bottom.
- Eyebrow (optional, preserves the original "SIG" heading as a visual element, not a heading): "SIG" in navy 600, 34 px desktop / 28 px mobile — **[Recommendation]**. Original had "SIG" as H2; making it decorative text avoids a weak heading.
- **H1:** the confirmed display name **[Pending — D‑01]**. Local draft value: "Saudi Investment Group Malaysia" marked draft. Style: 28–36 px fluid, 600, navy, sentence/title case (not all caps, for readability; the eyebrow already carries the caps feel).
- Tagline: `<p class="tagline">INVEST. IMPROVE. INNOVATE.</p>`, 20–22 px, 600, navy, letter‑spacing 0.08em. Keeps original wording and punctuation exactly.
- Optional one‑line entity statement below the tagline **only when approved** (C‑04 relationship wording). Not shown in draft unless marked draft.

### 3.4 Feature cards **[Confirmed: three cards, labels, layout]**

| Card | Label | Phase 1 behaviour | Image concept |
|------|-------|-------------------|---------------|
| 1 | ABOUT SIG | In‑page link to `#about` (smooth scroll unless reduced motion) | Modern corporate tower / skyline (Saudi skyline vs neutral/Malaysian — pending OQ 19) |
| 2 | INVESTMENT THESIS | Inactive (no link), "Coming soon" label | Documents / pen / strategy meeting |
| 3 | WHERE WE ARE | Inactive (no link), "Coming soon" label | Globe / world or ASEAN map |

- Card = image (3:2) above a navy label bar (white uppercase 16 px 700, 56 px tall) — preserves the original label‑bar pattern. Square corners, no shadow.
- Active card: the whole card is one `<a>`; hover darkens the label bar to `--color-navy-700` and zooms nothing (no transform; avoids motion). Focus: 3 px focus ring around the whole card.
- Inactive cards: not links. To keep the identity, the label bar stays navy and carries a small "Coming soon" tag (white outline, 12 px); the image is not dimmed. Cursor default. Accessible text: "Investment Thesis — coming soon".
- Grid: desktop ≥ 1024: 3 equal columns, gap 32 px. Tablet 640–1023: 3 columns if container ≥ 720 px with gap 20 px, else 1 column (CSS `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` capped at 3). Mobile < 640: single column.
- Headings: a visually hidden H2 "Highlights" (or "Explore SIG") — **[Recommendation]** — keeps the outline valid; each card label is an H3.

### 3.5 Media bands (×3) **[Confirmed: preserve separation, static imagery]**

- Full‑bleed, decorative, `alt=""`, `loading="lazy"`, `decoding="async"`.
- Height `clamp(200px, 30vw, 440px)` (original 650 px; reduced to keep content closer together while preserving rhythm).
- Themes: (1) strategic collaboration / problem solving, (2) corporate growth / modern business infrastructure, (3) sustainability / long‑term investment.
- No parallax, no autoplay video, no overlay text. Optional navy overlay at 0–15 % only if needed to harmonise stock images; no gradients.

### 3.6 About Us **[Confirmed content source: CONTENT_INVENTORY]**

- H2 "About Us" (displayed uppercase via CSS `text-transform`; source text stays "About Us" for readability by assistive tech).
- Body: three paragraphs from `home-about-p1..p3`, navy text as in original (#265174 on white = 8.36:1), 17 px / 1.65, max‑width 760 px, left‑aligned (original left‑aligned body under centred heading).
- All three paragraphs are **draft** until approved (C‑05..C‑07). Each paragraph carries draft status in data; in local builds a discreet "Draft — pending client approval" marker is shown above the section.
- Attribution separation **[Confirmed requirement]**: the content describes the original Saudi Investment Group. Until relationship wording is approved, the section must not imply the Malaysian entity holds AUM, was founded in 2014, or offers investment strategies in Malaysia. Recommended draft lead‑in (needs approval): "About Saudi Investment Group" as section subtitle so claims are attributed to the parent group.
- Bold emphasis on "Saudi Investment Group (SIG)" and the third paragraph is **not** reproduced as bold (readability); emphasis kept on the name only. **[Recommendation]**

### 3.7 Investment Strategy

- H2 "Investment Strategy", H3 "The Strategy" (left aligned), paragraph and two‑item bulleted list from `home-strategy-*`. Grey #676767 body (5.66:1) as original.
- Copy‑edit ("easily meltdown" → "easily melt down") only if OQ 11 approves; otherwise verbatim. **[Pending]**
- **Read More [Confirmed]:** never links to `/investment-strategy/`. Phase 1: rendered as a visually consistent button‑shaped, non‑interactive element: `<span class="button button--inactive">Read more <span class="visually-hidden">— coming soon</span></span>`, plus a visible "Coming soon" caption beneath. Becomes `<a href="/investment-thesis/">` when that route ships (configured in `navigation.ts`).
- Button style: navy background, white 16 px 600, padding 12 × 24, radius 0; inactive variant uses `--color-navy-300` background with navy text (contrast 4.9:1) to signal unavailability.

### 3.8 Invest In — sectors

- H2 "Invest In"; `<ul>` of 12 `<li>` items in the original order; label text exactly as the original.
- Item: 88 px circle, 2 px navy border, 32 px inline SVG icon (navy, stroke 1.75), label 17 px 600 navy below, centred, max 2 lines.
- Grid: desktop ≥ 1024: 4 columns; tablet 640–1023: 4 columns if item min width ≥ 150 px fits, otherwise 2 (`repeat(auto-fill, minmax(150px, 1fr))` capped at 4); mobile < 640: 2 columns. Row gap 40 px desktop / 28 px mobile; equal heights via grid alignment (fixes uneven tablet gaps observed in discovery).
- Icons are decorative (`aria-hidden="true"`); the label is the accessible name. No descriptions, no links. **[Confirmed]**
- Status: list flagged **draft for Malaysia** (C‑10). A one‑line note under the grid in local builds: "Sector list from the original Saudi Investment Group site — pending confirmation."

### 3.9 Footer **[Confirmed: navy, groups, no unconfirmed Malaysian details]**

- Background navy #265174; text white; link hover underline; focus ring white.
- 4 groups (desktop 4 columns, tablet 2 × 2, mobile stacked):

| Group heading | Phase 1 contents |
|---------------|------------------|
| About SIG | Home (active link `/`), About Us (in‑page `#about`) |
| The Company | Careers, Leadership Team, Contact Us, Disclaimer, Privacy Policy — **inactive** text items with "coming soon" accessible suffix |
| Investment Strategy | Investment Strategy (→ future `/investment-thesis/`), SIG Services (→ future `/where-we-are/`) — inactive |
| Corporate Address | **If approved (C‑13):** "Saudi Investment Group — Headquarters, Kingdom of Saudi Arabia", Almurjan Tower, Prince Sultan Street, Jeddah 21352, in `<address>`. Email only if the current address is confirmed (C‑14). **If not approved:** heading omitted or "Corporate Address — details coming soon". Never labelled as a Malaysian office. |

- Group headings: 14 px 700 uppercase, letter‑spacing 0.12em, white, 2 px white underline bar (preserves the original underlined heading look). Marked up as H2 for a valid outline. **[Recommendation]**
- Google Translate widget: **removed [Confirmed]**.
- Optional legal line (pending C‑17): "This website is for information only and does not constitute an offer or solicitation."
- Copyright bar: `© {year} {copyrightHolder}. All rights reserved.` Year dynamic (see `PRERENDERING_PLAN.md §6`); holder pending (C‑16). Colour on navy: `#C9D6E2` (5.65:1) — the original #777 on navy is only 1.87:1 and fails WCAG.

## 4. Responsive breakpoints [Recommendation]

| Name | Range | Notes |
|------|-------|-------|
| Mobile | < 640 px | Single column, hamburger, sectors 2‑col |
| Tablet | 640 – 1023 px | Hamburger, cards auto‑fit, sectors 2–4 col, footer 2 × 2 |
| Desktop | ≥ 1024 px | Inline nav, 3 cards, 4 sectors, 4 footer columns |
| Wide | ≥ 1440 px | Container capped at 1200 px content width |

Mobile‑first CSS (`min-width` queries). Verified widths in testing: 360, 390, 768, 1024, 1280, 1440, 1920.

## 5. Interaction & motion

- No entrance animations, parallax or autoplay. Smooth scroll for in‑page anchors only when `prefers-reduced-motion: no-preference`.
- Hover: colour changes only (≤ 150 ms). Focus: always visible (see `DESIGN_SYSTEM.md §Focus`).

## 6. Draft‑content presentation (local only)

Content whose status is `draft` renders a small outlined "Draft" marker in local/development builds. Production builds refuse to complete while draft content is rendered (release gate, `PRERENDERING_PLAN.md §8`). This keeps local work moving without risk of publishing unapproved claims.

## 7. Reference

Original layout screenshots: `docs/discovery/screenshots/desktop-1440-homepage-full.png`, `tablet-768-homepage-full.png`, `mobile-390-homepage-full.png`. Measured tokens: `docs/discovery/BRAND_GUIDELINES.md`. Tokens for the rebuild: `DESIGN_SYSTEM.md`.
