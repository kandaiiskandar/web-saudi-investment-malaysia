# Design System — Tokens and Base Components

**Status:** Draft for approval · **Date:** 2026-12-09
**Source of measured values:** `docs/discovery/BRAND_GUIDELINES.md` (computed CSS, 2026‑12‑08).
**Implementation target:** `src/styles/tokens.css` (custom properties) + `src/styles/global.css`. Plain CSS, no framework. **[Confirmed]**

Contrast ratios below were calculated with the WCAG 2.x relative‑luminance formula on 2026‑12‑09.

---

## 1. Colour

### 1.1 Brand colours [Confirmed — measured]

| Token | Value | Use |
|-------|-------|-----|
| `--color-navy` | `#265174` | Primary: headings, nav, links, buttons, icon circles, footer background |
| `--color-wordmark` | `#395E84` | Logo only (reference; never applied to UI unless needed for harmony) |
| `--color-text` | `#676767` | Body copy (Investment Strategy, general) |
| `--color-white` | `#FFFFFF` | Page background, text on navy |

### 1.2 Derived shades and tints [Recommendation]

Derived from #265174 by mixing with black/white; no new hues introduced.

| Token | Value | Use | Contrast |
|-------|-------|-----|----------|
| `--color-navy-900` | `#132A3D` | Reserved (deepest text on tints) | — |
| `--color-navy-700` | `#1C3D58` | Hover/pressed on navy buttons and card bars; footer bottom bar | white on it 11.3:1 |
| `--color-navy` | `#265174` | Base | white on it 8.36:1; on white 8.36:1 |
| `--color-navy-500` | `#5B7A96` | Muted UI text for inactive nav items on white | 4.50:1 on white (AA, borderline — use ≥ 14 px 700 or 16 px) |
| `--color-navy-300` | `#B8C9D9` | Inactive button background (navy text on it 4.94:1); borders on navy | — |
| `--color-navy-200` | `#C9D6E2` | Secondary text on navy (copyright, legal line) | 5.65:1 on navy |
| `--color-navy-100` | `#DCE5EE` | Dividers, draft markers | — |
| `--color-navy-50`  | `#F4F7FA` | Optional alternating section surface | navy 7.78:1, grey text 5.26:1 on it |
| `--color-border` | `#DCE5EE` | Hairlines on white | — |
| `--color-focus` | `#265174` (on light) / `#FFFFFF` (on navy) | Focus ring | ≥ 3:1 against adjacent colours |

**Rejected:** original copyright grey `#777777` on navy (1.87:1 — fails). Salient pink `#FF1053`, theme cyans/blues (`#2AC4EA`, `#3452FF`, `#32D6FF`) — not brand colours. No gold, purple, neon. **[Confirmed]**

### 1.3 Semantic mapping

```css
--color-bg: var(--color-white);
--color-surface-alt: var(--color-navy-50);
--color-heading: var(--color-navy);
--color-body: var(--color-text);          /* #676767, 5.66:1 */
--color-body-emphasis: var(--color-navy); /* About Us text, as original */
--color-link: var(--color-navy);
--color-link-hover: var(--color-navy-700);
--color-text-muted: var(--color-navy-500);
--color-on-navy: var(--color-white);
--color-on-navy-muted: var(--color-navy-200);
```

## 2. Typography

**Family [Confirmed]:** Open Sans, self‑hosted WOFF2 (SIL Open Font License 1.1), weights 400/600/700 (or the variable `wght` axis 400–700), Latin subset, `font-display: swap`. Fallback stack: `"Open Sans", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Preload only the 400 (or variable) file.

### Type scale [Recommendation — fluid, based on measured originals]

| Token | Mobile → Desktop | Weight | Line height | Original (measured) | Use |
|-------|------------------|--------|-------------|---------------------|-----|
| `--fs-h1` | 28 → 36 px | 600 | 1.25 | (no H1 existed) | Intro H1 |
| `--fs-display` | 28 → 34 px | 600 | 1.3 | H2 34/44 | "SIG" eyebrow |
| `--fs-h2` | 24 → 32 px | 600 | 1.3 | H2 34/44 | Section titles (uppercase via CSS, letter‑spacing 0.04em) |
| `--fs-h3` | 19 → 22 px | 600 | 1.5 | H3 22/34 | "The Strategy", card labels |
| `--fs-tagline` | 18 → 22 px | 600 | 1.5 | H3 22/34 | Tagline (letter‑spacing 0.08em) |
| `--fs-sector` | 16 → 17 px | 600 | 1.4 | H4 18/32 | Sector labels |
| `--fs-body` | 16 → 17 px | 400 | 1.65 | 16/26 | Paragraphs |
| `--fs-nav` | 14 px | 700 | 1.4 | 14/20 | Desktop nav (uppercase, 0.04em) |
| `--fs-small` | 14 px | 400 | 1.5 | 14 | Copyright, captions, "Coming soon" |
| `--fs-label` | 12 px | 700 | 1.3 | — | Draft and Coming‑soon tags (uppercase, 0.08em) |

Implemented with `clamp()`, e.g. `--fs-h2: clamp(1.5rem, 1.1rem + 1.6vw, 2rem);`. Root font size stays 100 % (16 px) so user zoom and text scaling work. Measure: ≤ 75 characters for body copy.

## 3. Spacing [Recommendation]

4 px base scale: `--space-1: 4px` … `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`, `--space-7: 48px`, `--space-8: 64px`, `--space-9: 96px`.

| Token | Value | Original reference |
|-------|-------|--------------------|
| `--space-section` | `clamp(48px, 6vw, 80px)` vertical | 50 px section padding |
| `--space-gutter` | 20 px mobile / 32 px desktop | ~30 px card gutters |
| `--container-max` | 1200 px content width + gutters | ≈ 1245 px content width |
| `--container-narrow` | 760 px | Text blocks |

## 4. Layout primitives

- `.container` — `width: min(100% - 2 * var(--space-gutter), var(--container-max)); margin-inline: auto;`
- `.container--narrow` — max 760 px.
- Grids use CSS Grid with `auto-fit/minmax` and explicit column caps at breakpoints (see `DESIGN_SPECIFICATION.md §4`).
- Breakpoints (mobile‑first): 640, 1024, 1440 px. Defined once as comments in `tokens.css` (custom properties cannot be used inside media queries).

## 5. Shape, borders, elevation [Confirmed direction]

| Token | Value | Note |
|-------|-------|------|
| `--radius-0` | 0 | Buttons, cards, panels (original: square) |
| `--radius-circle` | 50 % | Sector icon circles only |
| `--border-hairline` | 1px solid var(--color-border) | Header bottom, mobile menu rows |
| `--border-icon` | 2px solid var(--color-navy) | Sector circles (original) |
| Shadows | none | Not used. Sticky header separated by hairline |
| Gradients | none | Not used |

## 6. Focus, states, motion

- **Focus ring:** `outline: 3px solid var(--color-focus); outline-offset: 3px;` via `:focus-visible`. On navy backgrounds use white. Never `outline: none` without a replacement. Meets WCAG 2.2 SC 2.4.7 and 2.4.11 (focus not obscured — sticky header height is accounted for with `scroll-padding-top`).
- **Hover:** colour only, `transition: color/background-color 150ms ease`. Disabled under `prefers-reduced-motion: reduce`.
- **Inactive (coming soon):** muted colour (`--color-navy-500` for text links; `--color-navy-300` background for buttons), `cursor: default`, rendered as plain text (not a link or button, so no `aria-disabled`), visible "Coming soon" text where space allows.
- **Draft marker:** 1 px dashed `--color-navy-300` outline + 12 px uppercase "Draft" tag. Development/local builds only.
- **Motion:** `html { scroll-behavior: smooth }` only inside `@media (prefers-reduced-motion: no-preference)`. No parallax, no entrance animation.
- **Target size:** interactive targets ≥ 44 × 44 px on touch layouts (exceeds WCAG 2.2 SC 2.5.8 minimum of 24 × 24).

## 7. Base components (style contracts)

| Component | Spec |
|-----------|------|
| Button (primary) | navy bg, white 16 px 600, padding 12 × 24, radius 0, min‑height 44 px; hover `--color-navy-700` |
| Button (inactive) | `--color-navy-300` bg, navy text, non‑interactive `<span>`, no hover change |
| Text link | navy, underline on hover/focus; in body copy always underlined |
| Nav link | 14 px 700 uppercase, active = 2 px underline offset 6 px |
| Card | image 3:2 + navy label bar 56 px, white uppercase 16 px 700 |
| Sector item | 88 px circle (2 px navy border), 32 px SVG icon, label 16–17 px 600 navy |
| Coming‑soon tag | 12 px 700 uppercase, 1 px outline, padding 2 × 6 |
| Visually hidden | standard clip pattern class `.visually-hidden` |

## 8. Iconography [Recommendation]

- Inline SVG, 24 × 24 viewBox, stroke‑based, `stroke-width: 1.75`, `stroke: currentColor`, `fill: none`, rendered at 32 px.
- Source: Lucide (ISC licence) path data copied into `SectorIcon.tsx` with licence attribution in a code comment and in `docs/` (no npm dependency). See `COMPONENT_SPECIFICATION.md §SectorIcon` for the mapping.
- UI icons (hamburger, close) drawn in CSS or the same inline SVG approach.

## 9. Imagery treatment

Navy‑compatible, cool or neutral colour grading; no heavy filters; no text in images (except the OG image). Full rules in `IMAGE_REQUIREMENTS.md`.

## 10. Logo usage [Confirmed rules]

- Unmodified; no recolouring, redrawing, cropping (except a favicon crop of the emblem, which needs separate approval), effects or AI recreation.
- Placed on white/light only (no reversed version exists; the white lion needs its dark disc). The footer therefore does **not** show the logo unless a reversed master is supplied or a white panel is used.
- Clear space: at least the height of the "S" of SAUDI (≈ 25 % of logo height) on all sides.
- Minimum size: 28 px tall.
