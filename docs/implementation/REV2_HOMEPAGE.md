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
- **Images (updated 2026-12-11):** the group website's photos are now used one to one (hero rotation img2 → slide2 → banner2, About temp-700x900), approved by the owner ("i approve all"). Encoded with `scripts/assets/build-rev2-assets.mjs --set=group`. Earlier note: the owner asked for the reference images one to one. Downloading them needs the owner's OK (asked 2026-12-11). Until then the same geometry uses already-approved images: hero = 02 (skyline, same subject as the reference hero), About = 06 (7:9 portrait like the reference 700 × 900). The hero is a single image; the reference rotates three. Crops: `scripts/assets/build-rev2-assets.mjs`.
- **Logo (updated 2026-12-11):** the group logo copied unchanged from saudiinvestment.group (`public/images/branding/sig-logo-group-276x300.png`, owner approval "ok copy it in"). Shown white over the hero and gold when the header turns solid and in the footer, at the reference sizes. The SIG Malaysia logo treatment is still for Sheikh's approval. The favicon now uses the group site's own favicon set (copied unchanged; pending the owner's explicit OK). The social image still uses the old logo.
- **Fonts** load from Google Fonts like the reference; self-hosting is a follow-up.
- **Approval:** the owner approved all open items on 2026-12-11 ("approve all"): H-01–H-06, M-01, M-02, C-20. `npm run build` now passes (30/30). Sheikh sign-off (brief §1.3) is the owner's to obtain.

## Verification
`npx tsc -b`, `npm run test:gate` (53/53), `npm run build:local` OK, no console errors, no horizontal overflow at 390 px, Escape closes the mobile menu and returns focus. Screenshots: `docs/qa/rev2-homepage/`.

## Requirement check (2026-12-11, second pass)

Second pass added: hero rotation with slide markers, progress bar and "Scroll" cue; scroll-reveal animations; and the page title, description and og:site_name taken from the brief (title "SIG Malaysia | Supporting Saudi Investment Group in Malaysia", description = §6.3 standing description, both pending).

| Brief | Requirement | Status |
|---|---|---|
| 1.1 | Reference nav order, typography, colours, spacing | Met |
| 1.1 | Hero treatment (full-screen photo, gradient, rotation, markers, progress, scroll cue) | Met (same 3 photos, same order) |
| 1.1 | Buttons, footer | Met |
| 1.1 | Cards, gallery interaction | Not on the homepage (Investments / Gallery pages) |
| 1.1 | Approved SIG assets, same crop | Met: group photos and logo copied one to one (owner's choice over Malaysian photography) |
| 1.1 | Logo leads to Home | Met (group logo copied unchanged, 2026-12-11) |
| 1.1 | Menu order; Get in Touch in header | Met |
| 1.1 | EN / العربية selector; RTL when Arabic is ready | Met (Arabic disabled until the reviewed edition) |
| 1.2 | Malaysian support role in first screen and footer | Met |
| 1.2 | Statistics strip replaced by four functions | Met |
| 1.2 | Portfolio-card layout for sectors | Not on the homepage (§02 doesn't list it; Investments page) |
| 1.2 | Leadership and local contact slots reserved | Nothing shown on the homepage; slots belong to About / Contact |
| 1.3 | Working name in the private preview | Met |
| 1.3 | Sheikh approval of name, logo, homepage | **Waiting**: H-01–H-06, M-01, M-02 pending; production build blocked |
| 2.1 | Hero copy + two buttons → Contact / Approach | Copy met; buttons scroll to sections until those pages exist |
| 2.2 | About copy + "Meet SIG Malaysia" → About | Copy met; link inactive until About exists |
| 2.3 | Four functions | Met |
| 2.4 | Closing copy + button → Contact | Copy met; button inactive until Contact exists |
| 6.3 | Standing description + 7 links | Met (6 page links inactive until built) |
| 6.4 | Enquiry routing, privacy notice, legal name, local contacts | **Waiting on details** (no form on the homepage) |
| 6.4 | No live project names, deal terms or counterparty logos | Met (reference logo marquee and portfolio left out) |
| — | Social share image | Not met: still the Phase 3.1 image with the old name/tagline; regenerate once logo and photos are final |
