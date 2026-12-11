# Rev 2 homepage (2026-12-11)

Source: `SIG_Malaysia_Website_Brief_Rev2.pdf` (11 Dec 2026), supplied by the owner in the project chat. Scope: homepage only.

## What was built
- **Visual master:** https://saudiinvestment.group/ (brief §1.1). Palette, Cormorant Garamond + Jost, spacing, transparent-to-solid fixed header, hero slide, About block (framed portrait, gold corner, badge), statistics strip, CTA banner and dark footer were measured from the reference on 2026-12-11 and reproduced in `src/styles/`.
- **Header:** logo → Home; About, Investments, Approach, Insights, Gallery, Contact; EN / العربية selector (Arabic shown but disabled until the reviewed Arabic edition exists); Get in Touch. Mobile: full-screen dark drawer.
- **Sections (brief §02):** Hero (2.1) → About the team (2.2) → Our work in Malaysia (2.3, in the statistics-strip layout) → Closing invitation (2.4). Footer: standing description + six pages + Saudi Investment Group (6.3).
- Copy is in `src/data/homepage.ts`, verbatim from the brief.

## Not done / open
- **Sector cards** are not on the homepage: brief §02 does not list them (they belong to Investments, §4.3).
- **Pages don't exist yet**, so the six menu items, "Meet SIG Malaysia" and "Contact the Malaysia Team" render as inactive text. "Get in Touch" and "Introduce an Opportunity" scroll to the closing invitation; "How We Work" scrolls to Our work.
- **Images:** the owner asked for the reference images one to one. Downloading them needs the owner's OK (asked 2026-12-11). Until then the same geometry uses already-approved images: hero = 02 (skyline, same subject as the reference hero), About = 06 (7:9 portrait like the reference 700 × 900). The hero is a single image; the reference rotates three. Crops: `scripts/assets/build-rev2-assets.mjs`.
- **Logo:** the 350 × 90 reference PNG, shown white over the hero/footer. Its emblem becomes a plain white disc there; the reference site's own logo file would fix this.
- **Fonts** load from Google Fonts like the reference; self-hosting is a follow-up.
- **Approval:** items H-01–H-06 are `pending` (brief §1.3: the homepage preview goes to Sheikh for approval). `npm run build` is therefore blocked; `npm run build:local` builds the preview.

## Verification
`npx tsc -b`, `npm run test:gate` (53/53), `npm run build:local` OK, no console errors, no horizontal overflow at 390 px, Escape closes the mobile menu and returns focus. Screenshots: `docs/qa/rev2-homepage/`.
