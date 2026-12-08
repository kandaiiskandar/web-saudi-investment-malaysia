# Technical Architecture

**Status:** Draft for approval · **Date:** 2026-12-09 · **Branch:** `feature/corporate-homepage`
**Repo state inspected (2026‑12‑09):** React 19.2.0, react‑dom 19.2.0, Vite 6.4.6, @vitejs/plugin-react 4.7.0, TypeScript 5.9.3, all pinned; `build: tsc -b && vite build`; `vite.config.ts` `base: './'`; `.nvmrc` 22.23.5 (local `node -v` = v22.23.5); `public/.htaccess` present; no router, tests, lint, CI. `node_modules/react-dom/static.node.js` exports `prerender` and `prerenderToNodeStream` (verified).

Nothing in this document has been implemented. No package, config or source file was changed.

---

## 1. Architecture summary

```
                 npm run build (local or Hostinger)
                               │
   ┌───────────────┬───────────┴─────────────┬──────────────────────┐
   │ tsc -b        │ vite build              │ vite build --ssr     │ node scripts/prerender.mjs
   │ type-check    │ → dist/ (client JS/CSS, │ → dist-ssr/          │ → imports dist-ssr/entry-server.js
   │               │   index.html template,  │   entry-server.js    │ → renders <App/> to HTML (react-dom/static)
   │               │   public/ files)        │   (Node module)      │ → injects into dist/index.html
   │               │                         │                      │ → validates output, deletes dist-ssr/
   └───────────────┴─────────────────────────┴──────────────────────┘
                               │
                    dist/  = static files only  →  Hostinger serves as‑is
                               │
   Browser: full HTML + CSS visible without JS → main.tsx hydrateRoot() attaches interactivity
```

- **Stack retained [Confirmed]:** React 19 + Vite 6 + TypeScript + plain CSS. No Astro/Next.js, no Tailwind, no router, no new runtime or dev dependencies.
- **Rendering [Recommendation]:** build‑time static prerendering with `react-dom/static` `prerender`, client `hydrateRoot`. Detailed in `PRERENDERING_PLAN.md`.
- **Production [Confirmed]:** static files in `dist/`; no Node server, no headless browser at build or runtime.

## 2. Rendering options evaluated

| Option | Verdict | Reason |
|--------|---------|--------|
| `react-dom/static` `prerender` (+ Vite SSR build) | **Chosen** | React 19's API built for static generation; waits for all Suspense content before resolving, so it stays correct if a future page loads data at build time. Ships with installed react‑dom. Returns a web `ReadableStream`; Node ≥ 18 converts it with `new Response(prelude).text()` |
| `react-dom/server` `renderToString` | Fallback | Simplest synchronous call, identical output for this homepage (no Suspense). Does not wait for Suspense data. Kept as a one‑line swap if `prerender` causes any issue |
| Vite SSR build (`vite build --ssr`) | **Chosen (as the bundler for the server entry)** | Compiles TSX/CSS‑importing modules for Node using the same Vite config and plugin as the client build, so server and client render the same code |
| `hydrateRoot` | **Chosen** for production | Re‑uses prerendered DOM; no flash, no layout shift |
| Development `createRoot` fallback | **Chosen** for `npm run dev` | Dev server serves the un‑rendered template, so `main.tsx` falls back to `createRoot` when `#root` has no element children |
| Headless‑browser prerender | Rejected | Needs Chromium in Hostinger's build environment **[Confirmed constraint]** |
| SSR server at request time | Rejected | No Node runtime on Single Web Hosting **[Confirmed constraint]** |
| Third‑party SSG plugin (`vite-react-ssg`, Vike) | Rejected for Phase 1 | Adds dependency and router conventions; unnecessary for one page |

## 3. Proposed repository structure (adapted)

```
index.html                     MODIFY  head metadata, JSON-LD, <!--app-html--> placeholder
vite.config.ts                 MODIFY  base '/' (decision D-08); no other change
package.json                   MODIFY  build script chain; "build:local" convenience script (D-10)
.gitignore                     MODIFY  add dist-ssr/
README.md                      MODIFY  correct deployment section, document build pipeline

scripts/
  prerender.mjs                NEW     render, inject, validate, clean up (plain Node ESM, no deps)

src/
  main.tsx                     MODIFY  hydrateRoot / createRoot switch, global CSS imports
  entry-server.tsx             NEW     export async render(): Promise<string>
  App.tsx                      REPLACE Hello World → homepage composition (Header, main sections, Footer)
  index.css                    DELETE  replaced by styles/*
  components/
    layout/
      Header.tsx               NEW     logo + desktop nav + menu toggle
      MobileNavigation.tsx     NEW     collapsible panel (state owned by Header)
      Footer.tsx               NEW
      SkipLink.tsx             NEW     (tiny; could live in App.tsx — decide during build)
    home/
      Hero.tsx                 NEW
      Introduction.tsx         NEW
      FeatureCards.tsx         NEW
      MediaBand.tsx            NEW     one component, 3 instances
      AboutUs.tsx              NEW
      InvestmentStrategy.tsx   NEW
      InvestmentSectors.tsx    NEW
    common/
      ResponsiveImage.tsx      NEW     <picture> with AVIF/WebP/JPEG + srcset
      NavItem.tsx              NEW     renders active link / in-page link / inactive item from config
      SectorIcon.tsx           NEW     inline SVG map
      DraftMarker.tsx          NEW     renders data-content-status="draft" marker
  config/
    site.ts                    NEW     canonical URL, names, locale, theme colour, copyright holder
    navigation.ts              NEW     single source of nav/footer/card/CTA targets + status
    seo.ts                     NEW     title/description/OG values + status (consumed by tests; see §6)
    images.ts                  NEW     image manifest: paths, widths, dimensions, alt text
  data/
    company.ts                 NEW     About/Strategy copy with approval status + provenance
    investmentSectors.ts       NEW     12 sectors, icon key, status
  styles/
    tokens.css                 NEW
    global.css                 NEW     reset, base typography, utilities, focus
    components.css             NEW     component styles grouped by BEM-like block names

public/
  .htaccess                    MODIFY  (D-15) HTTPS, canonical host, caching, headers, 404
  favicon.svg                  REPLACE pending emblem approval (C-20); otherwise keep neutral
  favicon.ico, apple-touch-icon.png   NEW (pending C-20)
  robots.txt                   NEW
  sitemap.xml                  NEW     "/" only
  404.html                     NEW     (recommendation D-16; static, noindex)
  fonts/open-sans-*.woff2      NEW     self-hosted
  images/branding/             NEW     logo (approved master)
  images/hero/                 NEW
  images/cards/                NEW
  images/sections/             NEW     media bands
  images/social/og-image.jpg   NEW     1200 × 630
  llms.txt                     OPTIONAL (D-20)
```

**Deviations from the suggested structure (with reasons):**
- `Container.tsx` and `SectionHeading.tsx` are **not** created: a `.container` class and a plain `<h2>` are simpler than wrapper components. **[Recommendation — avoid unnecessary abstraction]**
- `NavItem.tsx` and `DraftMarker.tsx` are added: they enforce the "no dead links" and "draft clearly marked" rules in one place.
- `config/images.ts` added so dimensions (CLS), alt text and srcset widths live in one typed manifest.
- `public/icons/` not needed: sector icons are inline SVG; favicons sit at the web root as browsers expect.
- Styles: three CSS files instead of one per component — small site, fewer requests (Vite bundles them into one file anyway). Per‑component CSS files are acceptable if preferred.

## 4. Module responsibilities

| Module | Responsibility | Must not |
|--------|---------------|----------|
| `config/site.ts` | `siteUrl = 'https://saudiinvestmentgroupmalaysia.com'`, `displayName`, `shortName`, `legalName?`, `copyrightHolder`, `locale = 'en-MY'`, `themeColor` — each with `status: 'approved' \| 'draft'` | Read `window`/`Date` at module load |
| `config/navigation.ts` | Ordered items: `{ id, label, href, kind: 'page' \| 'anchor', status: 'live' \| 'planned' }` for header, footer groups, cards, Read More | Contain URLs to the original site |
| `data/company.ts` | Copy blocks `{ id, text, status, scope: 'sig-global' \| 'malaysia', source: 'discovery:home-about-p1' }` | Contain unconfirmed Malaysia facts as approved |
| `data/investmentSectors.ts` | `{ id, label, icon, status }` × 12 in original order | Contain descriptions |
| `entry-server.tsx` | `render()` returns HTML string of `<App/>` | Touch DOM APIs |
| `main.tsx` | Mount: hydrate when prerendered, create root otherwise | Render different markup from server |

**Rule:** components never hard‑code corporate content or URLs; they read config/data. This makes the content approval matrix auditable against two files.

## 5. CSS architecture

- `tokens.css` → custom properties only (colour, type, space, layout, z‑index).
- `global.css` → modern reset, `@font-face`, base element styles, `.container`, `.visually-hidden`, `:focus-visible`, reduced‑motion rules.
- `components.css` → block‑scoped class names (`.site-header`, `.site-header__nav`, `.feature-card`, `.sector-grid`, …). No nesting beyond one level; no `!important`.
- All CSS imported once from `main.tsx`. The SSR build does not need CSS; the client build emits one hashed CSS file linked from `index.html` in `<head>`, so the prerendered HTML is styled before JS runs.
- No CSS‑in‑JS, no Tailwind (no material engineering requirement identified). **[Confirmed]**

## 6. Head metadata strategy

> **Phase 3 amendment (Amendment B):** superseded. `index.html` holds only `<!--app-head-->`. `src/head/renderHead.ts` generates the whole head from `config/site.ts`, `config/seo.ts` and `config/images.ts`, with escaped attributes and safely serialised JSON‑LD. It is injected by `scripts/prerender.mjs` at build time and by a dev‑only Vite plugin in `npm run dev`. `.htaccess` changes in §9 were not applied (Amendment E); see `docs/implementation/hosting/`.

For a single page the `<head>` is **static text in `index.html`** (title, description, canonical, OG, Twitter, JSON‑LD, icons, theme colour, font preload, hero preload). Reasons: always present without JS, no runtime head manager, no hydration concerns. `config/seo.ts` holds the same values for a build‑time consistency check in `prerender.mjs` (title in HTML equals config; canonical equals `siteUrl + '/'`). When Phase 2 adds pages, head content moves into the per‑route render (see `FUTURE_PAGE_ARCHITECTURE.md`).

## 7. Build & Node compatibility

| Item | Value |
|------|-------|
| Entry point | `npm run build` (unchanged name) **[Confirmed]** |
| Proposed script | `tsc -b && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs` |
| Local draft build | `npm run build:local` → same chain with `ALLOW_DRAFT_CONTENT=true` (D‑10). Cross‑platform env setting without a new dependency: `prerender.mjs` also accepts a `--allow-draft` flag |
| Node required | Vite 6 supports Node 18, 20, 22+. `prerender` + `Response#text()` need Node ≥ 18. Repo pins 22.23.5 (`.nvmrc`). **Hostinger build Node version: unverified** — confirm in hPanel (OQ 25) and select 22.x if offered |
| Output | `dist/` only. `dist-ssr/` is outside `dist/`, git‑ignored, and deleted by the script **[Confirmed requirement]** |
| Failure mode | Any prerender error or failed validation → non‑zero exit → build fails → no broken HTML produced (Hostinger behaviour on failed build is unverified; expected to keep the previous deployment) |

## 8. Hosting compatibility (Hostinger Single Web Hosting)

- Serves static files; `.htaccess` honoured (Apache‑compatible directives; Hostinger's web server may be LiteSpeed — **unverified**; only widely supported directives are recommended).
- `dist/index.html` at web root; Phase 2 routes become `dist/<route>/index.html`, served by `DirectoryIndex` without rewrites.
- Deployment: Hostinger Git integration builds `main` **[Assumption from discovery; confirm OQ 25]**. This phase does not touch hPanel or GitHub.

## 9. `.htaccess` recommendations (not implemented) — D‑15

Current file: `Options -Indexes`, `DirectoryIndex index.html`, 1‑year immutable cache for `js|css|svg|png|jpg|jpeg|webp|woff2?`, `no-cache` for HTML, deflate.

**Issue found:** the immutable rule also matches **un‑hashed** files in `public/` (logo, hero, OG image, favicon). Replacing such a file without renaming it would leave visitors on a stale copy for a year. Fix with either (a) versioned filenames for every public image (`hero-v1.avif`), or (b) immutable caching only for `/assets/` (Vite‑hashed) and a shorter policy elsewhere. Recommended: **both**, versioned names plus a path match for `/assets/`:

```apache
# 1. HTTPS + canonical non-www host (single 301 hop)
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://saudiinvestmentgroupmalaysia.com%{REQUEST_URI} [L,R=301]

# 2. Custom 404
ErrorDocument 404 /404.html

# 3. Caching
<IfModule mod_headers.c>
  # Hashed build assets (Vite output under /assets/) – immutable
  <If "%{REQUEST_URI} =~ m#^/assets/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
  # Versioned public media/fonts – long but not immutable
  <FilesMatch "\.(avif|webp|jpe?g|png|svg|ico|woff2)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\.(html|xml|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>

  # 4. Security headers
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  # HSTS: start short; raise to 31536000 after HTTPS is confirmed stable on apex and www
  Header always set Strict-Transport-Security "max-age=300"
  # CSP: start in Report-Only; no third-party origins are needed
  Header always set Content-Security-Policy-Report-Only "default-src 'self'; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"
</IfModule>

# 5. MIME types
AddType image/avif .avif
AddType application/manifest+json .webmanifest
```

Notes: `<If>` requires Apache ≥ 2.4 (support on Hostinger's server unverified — fallback: rely on versioned filenames and use the `FilesMatch` long cache only). JSON‑LD inline `<script type="application/ld+json">` is a data block and is not blocked by `script-src`. Test the CSP in Report‑Only before enforcing. Canonical host = non‑www **[Confirmed in brief]**; DNS for `www` must stay pointed at Hostinger for the redirect to work.

## 10. Security & privacy scope [Confirmed]

No authentication, payments, forms, investment enquiries, cookies, analytics or tracking scripts in Phase 1. No third‑party requests at all (fonts and images self‑hosted, no Google Translate, no webmail link). This keeps a privacy notice optional for Phase 1 (legal confirmation still advised, C‑18).

## 11. Quality tooling (no new packages)

- Type safety: existing `tsc -b` (strict).
- Build‑time validation in `prerender.mjs` (see `PRERENDERING_PLAN.md §7`).
- Manual/CLI checks with tools available on the developer machine (Lighthouse in Chrome DevTools, `curl`, browser with JS disabled). Adding ESLint, Vitest or Playwright tests is **out of scope** unless approved (D‑21).

## 12. Decision log

See `DECISION_LOG.md` for every material decision with reason, alternatives, trade‑offs, implications and approval status.
