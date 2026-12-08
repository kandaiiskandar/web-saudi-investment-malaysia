# Component Specification

**Status:** Draft for approval · **Date:** 2026-12-09
All components are function components in TypeScript, server‑render safe (see `PRERENDERING_PLAN.md §6`), and read content from `src/config/*` and `src/data/*`. Visual rules: `DESIGN_SPECIFICATION.md`, tokens: `DESIGN_SYSTEM.md`.

---

## 0. Shared types (`src/config/types.ts` or co‑located)

```ts
export type ApprovalStatus = 'approved' | 'draft'

export type NavTarget =
  | { kind: 'page'; href: `/${string}`; status: 'live' | 'planned' }
  | { kind: 'anchor'; href: `#${string}`; status: 'live' }

export interface NavEntry {
  id: string
  label: string            // exact original label, e.g. 'Investment Thesis'
  target: NavTarget
}

export interface ContentBlock {
  id: string               // matches content-inventory.json id, e.g. 'home-about-p1'
  text: string
  status: ApprovalStatus
  scope: 'sig-global' | 'malaysia'
  source: string           // provenance, e.g. 'discovery:home-about-p1 (saudi-investment-group.com, 2026-12-08)'
}
```

`status: 'planned'` = future route; rendered inactive. A planned target flips to `live` only when its page exists in `dist/` (validated by `prerender.mjs`).

---

## 1. `App.tsx`

Composition only:

```
<SkipLink/> <Header/>
<main id="main">
  <Hero/> <Introduction/> <FeatureCards/>
  <MediaBand id="collaboration"/> <AboutUs/>
  <MediaBand id="growth"/> <InvestmentStrategy/>
  <MediaBand id="sustainability"/> <InvestmentSectors/>
</main>
<Footer/>
```

Order is fixed by the brief **[Confirmed]**. No state.

## 2. Layout components

### `SkipLink`
- `<a class="skip-link" href="#main">Skip to main content</a>`; visually hidden until focused. `<main id="main" tabindex="-1">` so focus lands.

### `Header`
- Props: none. Reads `site.displayName`, `navigation.header`, `images.logo`.
- Markup: `<header class="site-header">` → logo link (`<a href="/"><img … width height alt={site.displayName}></a>`) → `<nav aria-label="Main">` with `<ul>` of `NavItem` → menu toggle `<button>` (hidden ≥ 1024 px).
- State: `isOpen: boolean` (false initially on server and client).
- Effects (client only): Escape closes and returns focus to toggle; `matchMedia('(min-width: 1024px)')` change closes; scroll lock on `<body>` while open; focus moves to first item on open.
- Accessibility: toggle has `aria-expanded`, `aria-controls="site-menu"`, accessible name "Open menu" / "Close menu". Active item has `aria-current="page"`.
- Sticky positioning; `html { scroll-padding-top: var(--header-height) }` so anchors and focus are not hidden (WCAG 2.4.11).

### `MobileNavigation`
- Props: `{ id: string; open: boolean; items: NavEntry[]; onNavigate(): void }`.
- Same `<ul>` items as desktop (single source; desktop and mobile may share one list rendered once and restyled by CSS — preferred to avoid duplicate links for screen readers). If kept as one list, `MobileNavigation` is just the panel wrapper. **[Recommendation: one list, CSS‑driven]**
- Focus containment while open (Tab cycles between toggle and items).
- No‑JS: list visible stacked (see `PRERENDERING_PLAN.md §5`).

### `Footer`
- Reads `navigation.footerGroups`, `site.copyrightHolder`, `company.headquarters` (optional, gated by status).
- Markup: `<footer class="site-footer">` → 4 `<section aria-labelledby>` groups with `<h2>` labels → `<address>` (only if HQ approved or rendered as draft) → legal line (optional) → copyright `<p>`.
- Year handling: `PRERENDERING_PLAN.md §6.4`.
- HQ block wording **[Confirmed rule]:** must be labelled "Saudi Investment Group — Headquarters, Kingdom of Saudi Arabia". Never "Malaysia office".

## 3. Common components

### `NavItem`
- Props: `{ entry: NavEntry; current?: boolean; variant: 'header' | 'footer' | 'card' | 'button' }`.
- Rendering rules:

| Target | Output |
|--------|--------|
| `page` + `live` | `<a href={href}>` (+ `aria-current="page"` when current) |
| `anchor` + `live` | `<a href={href}>` |
| `page` + `planned` | `<span class="nav-item nav-item--inactive">{label}<span class="visually-hidden">, coming soon</span></span>` |

- Never outputs `href="#"`, `javascript:` or links to the original domain. **[Confirmed rule]**
- Inactive items are **not** focusable by default (they are not controls). Decision D‑12 records the alternative of focusable `tabindex="0"` with tooltip; recommended default: not focusable, with visible "Coming soon" text where the layout allows (cards, Read More) and the visually hidden suffix in nav/footer.

### `ResponsiveImage`
- Props: `{ image: ImageEntry; sizes: string; priority?: boolean; decorative?: boolean; className?: string }`.
- `ImageEntry` (from `config/images.ts`): `{ id, basePath, widths: number[], width, height, alt, formats: ('avif'|'webp'|'jpg')[], mobile?: { basePath, widths, width, height } }`.
- Output: `<picture>` with `<source type="image/avif" srcset>`, `<source type="image/webp" srcset>`, optional `media="(max-width: 767px)"` art‑direction sources, and `<img src(jpg) srcset width height alt loading decoding fetchpriority>`.
- `priority` → `loading="eager" fetchpriority="high"`; otherwise `loading="lazy" decoding="async"`.
- `decorative` → `alt=""` and `role` unchanged (empty alt is enough).
- Always sets `width`/`height` → no layout shift.

### `SectorIcon`
- Props: `{ name: SectorIconName }`; renders `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">` with path data.
- Mapping (Lucide, ISC licence; replaces mismatched originals) **[Recommendation — approval of visual change C‑11]**:

| Sector (exact label) | Original FA icon | New icon | Rationale |
|----------------------|-----------------|----------|-----------|
| Healthcare | plus‑square | `stethoscope` (or `heart-pulse`) | Medical |
| Real Estate | home | `building-2` | Commercial + residential |
| Sports | futbol | `trophy` | Sport generally, not one game |
| Marine Services & Oil Trading | suitcase | `ship` | Marine/shipping |
| Technology | windows logo | `cpu` | Avoids third‑party brand logo |
| Agriculture | snowflake | `wheat` | Crops |
| Renewable Energy | bolt | `wind` (or `sun`) | Renewables, not generic power |
| Financial Services | money | `landmark` | Financial institution |
| Commodities (mainly in physical trading) | clone | `package` | Physical goods |
| Food & Beverages | tag | `utensils` | Food |
| Hospitality | bus | `bed-double` | Hotels |
| Mines & Minerals | tint (drop) | `pickaxe` (or `gem`) | Mining |

### `DraftMarker`
- Props: `{ label?: string }`; renders `<p class="draft-marker" data-content-status="draft">Draft — pending client approval</p>`.
- Any component rendering a `ContentBlock` with `status: 'draft'` adds `data-content-status="draft"` on its wrapper; the release gate scans for this attribute. **[Recommendation D‑10]**

## 4. Home section components

| Component | Data | Key markup | Notes |
|-----------|------|-----------|-------|
| `Hero` | `images.hero` | `<section class="hero" aria-label="Featured image"><ResponsiveImage priority sizes="100vw"/></section>` | No heading, no CTA. Hero image is the LCP element |
| `Introduction` | `site.shortName`, `site.displayName`, `company.tagline`, optional `company.entityStatement` | `<section aria-labelledby="intro-title">` → `<p class="eyebrow" aria-hidden="true">SIG</p>` → `<h1 id="intro-title">` → `<p class="tagline">` | H1 text = `site.displayName`; draft until D‑01 confirmed. Eyebrow hidden from AT to avoid "SIG Saudi Investment Group…" repetition |
| `FeatureCards` | `navigation.cards`, `images.cards.*` | `<section aria-labelledby="highlights-title"><h2 class="visually-hidden">` → `<ul class="card-grid">` → `<li>` per card: live = whole‑card `<a>`, planned = `<div>` | Card label is `<h3>`. Image alt describes the image; for linked cards the link's accessible name is the H3 label (image alt kept short or empty to avoid duplication — choose `alt=""` inside links) |
| `MediaBand` | `images.bands[id]` | `<div class="media-band"><ResponsiveImage decorative sizes="100vw"/></div>` | Not a `<section>` (no heading) |
| `AboutUs` | `company.about[]` | `<section id="about" aria-labelledby="about-title"><h2 id="about-title">About Us</h2>` + `<p>` per block | Draft wrapper attribute while any block is draft |
| `InvestmentStrategy` | `company.strategy`, `navigation.readMore` | H2 + `<h3>The Strategy</h3>` + `<p>` + `<ul>` + `NavItem variant="button"` + caption "Coming soon" when planned | Never links to `/investment-strategy/` |
| `InvestmentSectors` | `investmentSectors` | `<section id="sectors" aria-labelledby="sectors-title"><h2>Invest In</h2><ul class="sector-grid">` → `<li><span class="sector-icon"><SectorIcon/></span><span class="sector-label">{label}</span></li>` | Labels not headings (they are list items, no descriptions) |

## 5. Config / data contents (Phase 1 values)

### `config/navigation.ts`

| id | label | target | status |
|----|-------|--------|--------|
| home | Home | `/` | live |
| investment-thesis | Investment Thesis | `/investment-thesis/` | planned |
| where-we-are | Where We Are | `/where-we-are/` | planned |
| executive-team | Executive Team | `/executive-team/` | planned |
| contact-us | Contact Us | `/contact-us/` | planned (D‑13: may become `#contact` if HQ block approved) |

Cards: about‑sig → `#about` (live); investment‑thesis → `/investment-thesis/` (planned); where‑we‑are → `/where-we-are/` (planned).
Read More → `/investment-thesis/` (planned).
Footer groups: About SIG [Home `/` live, About Us `#about` live]; The Company [Careers `/careers/`, Leadership Team (target TBD, Phase 2 decision), Contact Us `/contact-us/`, Disclaimer `/disclaimer/`, Privacy Policy `/privacy-policy/` — all planned]; Investment Strategy [Investment Strategy → `/investment-thesis/`, SIG Services → `/where-we-are/` — planned].

Trailing‑slash URLs match the prerendered folder structure (`/investment-thesis/index.html`) and the original site's URL style.

### `config/site.ts` (draft values)

| Key | Draft value | Status |
|-----|-------------|--------|
| siteUrl | `https://saudiinvestmentgroupmalaysia.com` | approved (brief) |
| displayName | `Saudi Investment Group Malaysia` | **draft** (C‑01) |
| shortName | `SIG` | approved (original) |
| legalName | — | pending (C‑02) |
| copyrightHolder | `Saudi Investment Group Malaysia` | **draft** (C‑16) |
| locale | `en-MY` / `og:locale en_MY` | recommendation (D‑18) |
| themeColor | `#265174` | approved |

## 6. Accessibility acceptance per component

Covered in `ACCEPTANCE_CRITERIA.md §4`. Key points: one H1; logical H2/H3; all interactive elements keyboard operable with visible focus; menu Escape and focus return; inactive items are plain text (no `aria-disabled` on non‑widgets, no fake links) with a visible or visually hidden "coming soon" cue; images with correct alt policy; 200 % zoom and 320 px width without horizontal scroll (WCAG 1.4.10).
