# Asset Inventory — Homepage (plus noted future‑page assets)

- **Method:** rendered DOM (`img`, computed `background-image`, `<video>` sources) and `HEAD` requests for size/type. Extracted 2026-12-08.
- **Licensing:** the client has authorised reuse of the original **branding and approved content**. Image and video licensing is **not** established: several assets are clearly stock media (one video filename matches a stock‑library naming pattern). Treat every photo/video as **verify** unless the client confirms they hold the licence.
- **Rule for the rebuild:** nothing is hotlinked. Approved assets will be downloaded, optimised and committed under `public/` or `src/assets/` in the implementation phase. Only the logo has been copied so far, to `docs/discovery/reference-assets/` as a reference.

## Homepage assets

| # | Asset | URL (all under `https://www.saudi-investment-group.com/wp-content/uploads/`) | Format | Dimensions | Size | Section | Description | Action |
|---|-------|------|--------|-----------|------|---------|-------------|--------|
| A1 | Logo | `2020/06/logo-3.png` | PNG (RGBA) | 350 × 90 | 13.7 KB | Header | Emblem + "SAUDI INVESTMENT GROUP" wordmark | **Retain** (request vector master) |
| A2 | Hero video A | `2020/06/HOME-PAGE-A-SIG.mp4` | MP4 | not measured (player box 1800 × 700) | 10.5 MB | Hero | Hands holding a glowing digital globe, network lines, data numbers, dark blue | **Verify** licence; replace with optimised still or short compressed loop |
| A3 | Card image 1 | `2020/06/1-1.png` | PNG | 1440 × 1001 | 417 KB | Cards — About SIG | Kingdom Centre tower, Riyadh, at night | **Verify** (Saudi‑specific; consider replacement) |
| A4 | Card image 2 | `2020/06/SMALL_IMAGE_B_POSITION_INVESTMENT_STRATEGY.jpg` | JPEG | 1440 × 1014 | 72 KB | Cards — Investment Thesis | Fountain pen over paper with the word "investment" | **Verify** |
| A5 | Card image 3 | `2020/06/3.png` | PNG | 1440 × 1001 | 373 KB | Cards — Where We Are | Glass globe on moss, forest background | **Verify** |
| A6 | Puzzle video | `2020/06/a-creative-completes-the-black-or-white-light-puzzle-putting-the-last-missing-piece-concept-cooperation-teamwork-creativity-and-access-solution_rgc5iwbafx_1080__D.mp4` | MP4 (1080p per filename) | not measured | 1.2 MB | Band after cards | Hand placing last glowing puzzle piece | **Verify** (stock naming pattern) / replace |
| A7 | Video B | `2020/06/HOME-PAGE-B-SIG.mp4` | MP4 | not measured | 1.9 MB | Band after About | Businessman, arms open, between glass towers | **Verify** / replace |
| A8 | Parallax background | `2020/06/3_Investment_Strategy-1.jpg` | JPEG | not measured (CSS bg) | 339 KB | Band after Strategy | Green leaves, hand reaching in, soft focus | **Verify** / replace |
| A9 | Sector icons ×12 | FontAwesome 4.6.4 icon font (theme) | Icon font | 30 px in 89 px circles | — | Invest In | plus‑square, home, futbol, suitcase, windows, snowflake, bolt, money, clone, tag, bus, tint | **Replace** with open‑licence SVG icons (e.g. Lucide/Heroicons, MIT/ISC) |
| A10 | Webmail icon | `2020/06/web-mail-logo-300x215-1-24x17.png` | PNG | 24 × 17 | 848 B | Header nav | Envelope | **Remove** (links to staff webmail) |
| A11 | GTranslate flags/arrows | `/wp-content/plugins/gtranslate/...` | PNG | 16 × 16 | small | Footer | Language switcher | **Remove** |
| A12 | Favicon | — | — | — | — | — | **None.** `/favicon.ico` returns 404; no `<link rel="icon">` | **Create** from logo emblem (needs approval — no modification of the logo itself, just a crop of the emblem; confirm with client) |
| A13 | Social sharing image | — | — | — | — | — | **None** (no `og:image`) | **Create** in a later phase (see `SOCIAL_SHARING_AUDIT.md`) |
| A14 | Unused hero still | `2020/06/HOME-PAGE-IMAGE-A-SIG.jpg` | JPEG | not measured | 265 KB | Used on /investment-thesis/ | Same scene as hero video A (likely poster) | **Verify** — useful as a hero poster if licensed |

Videos: none have a `poster` attribute; all autoplay muted and loop; no captions needed (no speech, decorative).

## Future‑page assets (Phase 2 reference only)

| Page | Assets |
|------|--------|
| /investment-thesis/ | Videos `INVESTMENT_STRATEGY_palm_image-2.mp4`, `HOME-PAGE-C-SIG.mp4`; backgrounds `14-2.jpg`, `HOME-PAGE-IMAGE-A-SIG.jpg` |
| /where-we-are/ | Videos `SIG_SERVICES-1.mp4`, `2020/07/SIG_SERVICES_2ND_VIDEO.mp4`, `Governemt-Affairs-video-A.mp4`, `TEAM-APPROACH-VIDEO.mp4`, `BUSINESS-PLAN-VIDEO.mp4`; PDFs `Content-Mistakes.pdf`, `Click-Here-Deal-Review.pdf` (not opened) |
| /executive-team/ | `EXECUTIVE_TEAM_PAGE-1.mp4`; portraits `2020/08/Prince_Abdulaziz.jpg` (1440 × 1509), `2024/12/kk.jpg` (1440 × 1472) — personal images, **explicit consent required** |
| /contact-us/ | `email-sign-contact-us_r8_pt_qy__d_1080__D-1.mp4` |
| /careers/, /leadership-team/ | `2020/07/taxservice.jpg`, `2020/07/VC1.jpeg` |

## Replacement image concepts (no images generated or purchased)

Keep the navy‑and‑white corporate tone; prefer licensed stock (e.g. Unsplash/Pexels licence, or a paid library the client owns) or client photography.

| Slot | Concept |
|------|---------|
| Hero | Kuala Lumpur skyline at dusk (KLCC/TRX/Merdeka 118) with cool blue grade, or an abstract navy data‑network motif with space for an overlaid H1 |
| About card | Modern Malaysian or regional office tower exterior, low‑angle, glass and sky |
| Investment Thesis card | Close‑up of a business meeting / documents / pen on contract, warm‑neutral |
| Where We Are card | Stylised world or ASEAN map, globe, or Kuala Lumpur aerial |
| Media bands | One calm band: green growth / sustainability (aligns with renewables, agriculture); one architectural band |
| Sector icons | Consistent line‑icon set in navy, matched to each sector (hospital cross, building, trophy, ship, chip, wheat, sun/wind, coins, crate/scale, utensils, hotel bed, pickaxe/gem) |

Images should be delivered as AVIF/WebP with JPEG fallback, ≤ 200 KB for full‑bleed bands at 1920 w, with descriptive alt text.
