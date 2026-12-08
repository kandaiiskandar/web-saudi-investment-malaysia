# web-saudi-investment-malaysia

Corporate homepage for **saudiinvestmentgroupmalaysia.com**, built with React 19, Vite 6, TypeScript (strict) and plain CSS. The page is **prerendered at build time** into static HTML, and React then hydrates it for the few interactive parts (the mobile menu). Production is a folder of static files; there is no server, database or third-party request.

> **Status (2026-12-09):** Phase 3 is implemented locally on `feature/corporate-homepage` and not committed. The production build is **intentionally blocked** until the client approves the corporate content, logo and images. See `docs/implementation/REMAINING_BLOCKERS.md`.

## Requirements

Node.js 18 or newer (22.23.5 is pinned in `.nvmrc` and `.tool-versions`). Run `npm install` once. No other tools are needed to build.

## Commands

| Command | What it does | Output |
|---------|--------------|--------|
| `npm run dev` | Development server with hot reload at http://localhost:5173. Renders in the browser (no prerender) and always uses `noindex` | — |
| `npm run build:local` | **Draft review build.** Type-checks, builds, prerenders and validates, but lets unapproved content through. Marked as a draft: `noindex, nofollow`, a visible "Local draft build" banner, `robots.txt` = `Disallow: /`, and a `DRAFT-BUILD-NOT-FOR-DEPLOYMENT.txt` file | `dist-draft/` (git-ignored) |
| `npm run preview:local` | Serves `dist-draft/` at http://localhost:4173. **All draft indicators (inline Draft markers and the draft banner) are hidden by default** at the owner's request (2026-12-09); add `?review=draft` (http://localhost:4173/?review=draft) to show them. Hidden is not approved: `noindex`, `robots.txt` `Disallow: /`, every approval status and the release gate are unchanged, and the production checks reject this mode. Without JavaScript the markers still show | — |
| `npm run build` | **Release build.** Same pipeline, but fails if any governed item is not approved or the rendered HTML fails a check. On failure it deletes `dist/` | `dist/` |
| `npm run preview` | Serves a successful `dist/` | — |
| `npm run test:gate` | Release-gate tests with synthetic fixtures (53 checks). Never changes real approval statuses | — |

**Never upload or deploy `dist-draft/`.** Since 2026-12-09 every governed item is approved by the owner (project chat "approve all", message `cmsg_012NsDaF7nBePnrArMAqLDBmJnGMdboMCDcQuMeTt2U5W1`), so `npm run build` succeeds and `dist/` is the deployable, indexable site. Use Node 18.18+ (Node 22 recommended).

## How prerendering works

```
npm run build
  prebuild   node scripts/clean.mjs dist dist-ssr          remove any previous output first
  tsc -b                                                     type-check
  vite build                                  → dist/        client JS/CSS + index.html template + public/
  vite build --ssr src/entry-server.tsx       → dist-ssr/    Node bundle (temporary)
  node scripts/prerender.mjs --mode=production
      1. validate approvals from the typed config (src/release/)      ← primary release gate
      2. render <App/> with react-dom/static prerender
      3. inject <head> (from src/head/renderHead.ts) and the HTML into dist/index.html
      4. write robots.txt and sitemap.xml
      5. check the final HTML (one H1, heading order, metadata, JSON-LD, links, assets, no drafts)
      6. delete dist-ssr/          any failure → delete dist/ and exit 1
```

- `index.html` contains only two placeholders: `<!--app-head-->` and `<!--app-html-->`. **All metadata** (title, description, canonical, Open Graph, X Card, JSON-LD) is generated from `src/config/site.ts`, `src/config/seo.ts` and `src/config/images.ts`. Edit those files, not `index.html`.
- `src/main.tsx` hydrates the prerendered HTML (`hydrateRoot`) and falls back to `createRoot` in dev.
- Render output must be a pure function of config and data: no `window`, `Date` or random values during render. Browser-only code goes in `useEffect`. The copyright year is the build year (`__BUILD_YEAR__`, overridable with `BUILD_YEAR=2027 npm run build`). After hydration it moves to the current year through normal React state.
- The page works without JavaScript. An inline `<head>` script adds the `js` class to `<html>`; without it, CSS shows the full navigation list instead of the menu button.

## Project structure

```
index.html                    template with <!--app-head--> / <!--app-html--> placeholders
vite.config.ts                base '/', build-year define, dev-only head injection
scripts/
  assets/build-image-assets.mjs  one-off image pipeline (crops, AVIF/WebP/JPEG, favicon, social image); not part of the build
  clean.mjs                   removes previous output before a build
  prerender.mjs               render, inject, validate, release gate, cleanup
  lib/html-checks.mjs         rendered-HTML checks (secondary safeguard)
  test-release-gate.mjs       synthetic fixture tests (npm run test:gate)
src/
  main.tsx / entry-server.tsx client hydration / build-time render API
  App.tsx                     homepage composition (fixed section order)
  config/                     site.ts, navigation.ts, seo.ts, images.ts, types.ts
  data/                       company.ts (About, Strategy), investmentSectors.ts, contact.ts
  release/                    manifest.ts (governed items), validateApprovals.ts
  head/                       renderHead.ts, structuredData.ts, escape.ts
  components/layout/          SkipLink, Header (disclosure nav), Footer
  components/home/            Hero, Introduction, FeatureCards, MediaBand, AboutUs, InvestmentStrategy, InvestmentSectors
  components/common/          NavItem, ResponsiveImage, SectorIcon, DraftMarker
  styles/                     tokens.css, global.css, components.css
public/                       .htaccess (unchanged), favicons/, fonts/, images/{branding,hero,cards,banners,social}/
docs/                         discovery/, planning/, implementation/, qa/
```

## Content approval

Every corporate fact, claim, contact detail, metadata value, logo and image is stored as `{ value, approval, source }`:

```ts
approval: { status: 'approved' | 'draft' | 'pending' | 'unknown', matrixId: 'C-05', approvedBy?, approvedOn?, evidence? }
```

To approve an item after the client (and counsel, where required) has confirmed it in writing:

1. Update the wording or value if it changed.
2. Set `status: 'approved'` **and** fill `approvedBy`, `approvedOn: 'YYYY-MM-DD'` and `evidence` (email or message reference). An "approved" status without all three still fails the gate.
3. Record it in `docs/planning/CONTENT_APPROVAL_MATRIX.md §8`.

`src/release/manifest.ts` lists everything the gate checks (28 items in 10 categories). A missing status is never treated as approved. Do not set statuses to `approved` just to make the build pass.

While an item is unapproved, the page shows a visible **Draft** marker with its matrix ID. In production mode, unapproved draft-only fields are also left out of the JSON-LD.

## Replacing images

Since Phase 3.1 the page uses the eight images the owner supplied (`docs/assets/`). The owner approved their usage rights on 2026-12-09 (recorded in `docs/implementation/ASSET_STATUS.md`). Images are produced by `node scripts/assets/build-image-assets.mjs --src=<folder>` (needs FFmpeg, cwebp, macOS `sips` and Chrome; nothing is added to `package.json`). To replace one, re-run the script with a **new filename**, update the slot's `photoVariant(...)` call in `src/config/images.ts`, record the licence in `docs/implementation/ASSET_STATUS.md`, and only then approve the slot's `rights.approval`. `ResponsiveImage` already renders `<picture>` with AVIF → WebP → fallback, `srcset`/`sizes`, an art-directed mobile hero, and lazy loading for everything below the fold. The logo in use is an unmodified reference copy (350 × 90 PNG). Replace it with the supplied master once it arrives, without editing or recolouring it.

## Adding a future page

See `docs/planning/FUTURE_PAGE_ARCHITECTURE.md`. In short: add the page component and an entry to `routes` in `src/entry-server.tsx`, make `render(path)` and `renderHead(mode, route)` route-aware, have `prerender.mjs` write `dist/<route>/index.html` per route, then switch the navigation entry in `src/config/navigation.ts` from `planned` to `live`. Planned entries render as non-focusable "coming soon" text. The validator rejects any live link whose target file is missing, so a page cannot be linked before it exists.

## Deployment safety

- Work happens on `feature/corporate-homepage`. Do **not** push, merge into `main`, open a PR or deploy without the project owner's explicit written approval.
- **How Hostinger builds is unverified.** Hostinger's Git feature may simply copy the repository rather than run `npm run build`. Confirm the deploy branch, build command and Node version in hPanel before any release.
- Only a successful `npm run build` produces a deployable `dist/`. If the gate fails, there is no `dist/` to upload.
- `public/.htaccess` is the original working file. The proposed redirect, caching, security-header, CSP and 404 changes are in `docs/implementation/hosting/` for release review. They are not applied and not tested on Hostinger.
- The current `.htaccess` caches images and fonts for a year, so always give replaced public files a new versioned name.

## Documentation

- `docs/implementation/PHASE_3_1_REPORT.md`: Phase 3.1 visual refinement and image integration
- `docs/assets/`: image audit, optimization report, asset inventory
- `docs/implementation/PHASE_3_REPORT.md`: implementation report
- `docs/implementation/IMPLEMENTATION_DECISIONS.md`: decisions and deviations from Phase 2
- `docs/implementation/ASSET_STATUS.md`: logo, images, media rights register
- `docs/implementation/REMAINING_BLOCKERS.md`: what must be approved before release
- `docs/qa/TEST_REPORT.md`, `docs/qa/ACCEPTANCE_RESULTS.md`: verification results
- `docs/qa/screenshots/`: local screenshots (git-ignored)

Third-party notices: Open Sans (SIL OFL 1.1, `public/fonts/OFL.txt`) and Lucide icon paths (ISC, `docs/implementation/THIRD_PARTY_NOTICES.md`).
