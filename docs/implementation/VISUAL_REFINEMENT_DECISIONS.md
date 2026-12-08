# Visual Refinement Decisions — Phase 3.1

**Date:** 2026-12-09 · Principle: *Preserve identity, modernize experience.* Colours stay navy `#265174`, brand blue `#395E84`, body `#676767`, white; Open Sans; square corners. No gradients, glass effects, neon, shadows, carousels, video, hero headline or CTA were added to the page.

| # | Area | Decision | Why |
|---|------|----------|-----|
| V-01 | Logo | 36 → 42 px tall on mobile, 48 → 56 px on desktop (+17 %), width `auto`. File unchanged | Brief asks for +10–20 %. 56 px keeps the 88 px desktop header balanced (16 px above and below). Ratio 3.889 measured at all widths |
| V-02 | Header height | Mobile 64 → 68 px; desktop stays 88 px | Room for the larger logo without crowding |
| V-03 | Desktop navigation | 14 → 15 px, weight 700 → 600, tracking 0.06 em, fluid gap 20–36 px, `nowrap`; current-page underline offset 8 px | More readable at 1024–1920 px without changing labels, order or inactive behaviour. Fits at 1024 px with no wrapping (verified) |
| V-04 | Hero | 12:5 box on ≥ 768 px (max 720 px tall), art-directed 4:3 crop below 768 px (max 440 px). Navy-900 backdrop. Descriptive alt text | Image-led like the original. A 12:5 image in a phone-height box would show only a strip of the globe, so the mobile crop keeps the whole map |
| V-05 | Hero preload | `<link rel=preload as=image type=image/avif imagesrcset imagesizes media>` for each hero set, generated from the same config as `<picture>` | Phase 3 preloaded the fallback URL, which would have caused a second download once real `srcset` existed. Verified: one hero request per load |
| V-06 | Introduction | "SIG" weight 700 + 0.16 em tracking; H1 weight 600; 48 px navy rule; tagline in brand blue `#395E84` with 0.16 em tracking; tighter section padding into the cards | Clearer hierarchy (eyebrow, name, tagline) and a shorter gap to the cards. Content and approval markers unchanged |
| V-07 | Feature cards | 3 equal columns from 720 px (16 px gap), 1 column below; caption bars stretch to equal height in a row; inactive cards use a darker navy bar (navy-700) and keep "Coming soon"; the active About SIG card gets a 3 % image zoom on hover/focus (off under reduced motion) | Consistent card heights; inactive cards look intentionally unavailable rather than broken; one restrained cue on the only clickable card |
| V-08 | Media bands | Height `clamp(200px, 31.25vw, 600px)` = exact 16:5 between 640 and 1920 px; focal points via `object-position`; navy-900 backdrop; lazy, `alt=""` | Consistent proportions; phones keep a usable 200 px band that narrows around the subject |
| V-09 | About Us + Investment Strategy | Both now use one 672 px reading column (`.container--text`), centred headings with a 48 px rule, left-aligned body text, line-height 1.75 | Fixes the Phase 3 misalignment (About used 760 px centred, Strategy 1200 px left). Measured: identical left edge and width at every width, ≈ 77–79 characters per line on desktop/tablet |
| V-10 | Section titles | Tracking 0.04 → 0.06 em plus a short navy rule | Matches the intro rule; gives headings more presence without new colours |
| V-11 | Investment sectors | Pale navy-50 section background, white-filled icon circles, icon 76–88 px fluid, labels max 16 ch with natural word wrapping (was `overflow-wrap: anywhere`, which could split words) | Separates the grid from the band above; long labels such as "Commodities (mainly in physical trading)" wrap on word boundaries |
| V-12 | Footer | Address column 1.4× wider on desktop; larger vertical padding; link line-height 1.4; copyright centred on phones | Better column alignment and readability. Content, inactive links and the Saudi-HQ marker unchanged |
| V-13 | Draft markers | Smaller (13 px), lighter dashed border, navy-700 text | Still visible on every unapproved block, but no longer dominates the design |
| V-14 | Visual review mode | `?review=clean` on the draft preview hides inline markers; global banner stays and says the mode is on | Lets the owner judge the design. Only emitted in draft/dev HTML; production checks reject it (test C27) |
| V-15 | Favicon | Emblem crop from the original logo (32/48 px PNG) replaces the "SIG" text placeholder | Brief: use the original emblem where resolution permits. No 180 px touch icon because that would need upscaling |
| V-16 | Social image | Navy shade over 08 on the left, logo on a white panel (the logo's blue wordmark needs a light background), 52 px name, tagline, rule, domain; 72 px safe margins | Readable at thumbnail size on WhatsApp/LinkedIn; the logo file is overlaid unmodified. Gradient is used inside the social image only, not on the website |

## Not changed

React rendering, prerender pipeline, hydration, typed configuration, approval validator, release gate, draft isolation, navigation structure and labels, section order, all content wording and approval statuses, `public/.htaccess`, deployment workflow, `package.json` dependencies.
