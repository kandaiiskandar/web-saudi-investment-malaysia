# Existing Repository Audit

Inspected 2026-12-08 at `~/Documents/my_stuff/web-saudi` (GitHub `kandaiiskandar/web-saudi-investment-malaysia`, public). Nothing in the application was modified.

## Git

| Item | Finding |
|------|---------|
| Branch at start | `main`, up to date with `origin/main` |
| Working tree at start | Clean (no uncommitted changes) |
| Commits | `b038458 Add Hello World landing page (React + Vite + TypeScript)`, `88157ae first commit` |
| Remote branches | `origin/main` only (default branch `main`) |
| Feature branch | `feature/corporate-homepage` created locally from `main` at `b038458`. Not pushed. Did not exist before |
| Changes on feature branch | Only the new, untracked `docs/discovery/` folder. Not committed yet |

## Deployment

| Item | Finding | Confidence |
|------|---------|-----------|
| GitHub Actions | No `.github/` directory, no workflows | Verified |
| GitHub repo webhooks | None returned by the GitHub API | Verified |
| GitHub deployments | None recorded | Verified |
| Hostinger | Live site `https://saudiinvestmentgroupmalaysia.com/` served by Hostinger CDN (`server: hcdn`, `platform: hostinger`). Its HTML references `assets/index-CHujYI-u.js` and `assets/index-CgaBDa0z.css`, exactly the hashes of a local `npm run build` of `main` — so production is built from the current `main` code | Verified |
| Deployment branch | **Most likely `main`** — it is the only branch on GitHub, and the live build matches it. The branch setting itself lives in Hostinger hPanel (Git/GitHub integration via a Hostinger GitHub App, which leaves no webhook or workflow in the repo) and could not be read from here | Inferred |
| Build settings (from project brief) | Vite preset, `npm run build`, output `dist`, root `./` | Reported, not verified |
| README | The "Deploying from GitHub" section says Hostinger Git does **not** run `npm run build`. That contradicts the auto‑build setup now in use; the README is out of date (not changed in this phase) | Verified |

**Safety implication:** any push to `main` will likely trigger a production build. Pushing `feature/corporate-homepage` should not deploy if Hostinger is bound to `main`, but this should be confirmed in hPanel before the first push.

## Stack

| File | Content |
|------|---------|
| `package.json` | `"type": "module"`; scripts `dev`, `build: tsc -b && vite build`, `preview`. Deps: react 19.2.0, react-dom 19.2.0. Dev deps: @types/react 19.2.2, @types/react-dom 19.2.2, @vitejs/plugin-react 4.7.0, typescript 5.9.3, vite 6.4.6. All pinned exactly. `engines.node >= 18` |
| `.nvmrc`, `.tool-versions` | Node 22.23.5 (local machine currently runs Node 24.12.0 by default) |
| `vite.config.ts` | `base: './'` (relative asset URLs so the build works in a subfolder), React plugin only |
| `tsconfig*.json` | Project references; app: ES2022, `strict`, `noUnusedLocals/Parameters`, `verbatimModuleSyntax`, `jsx: react-jsx`, bundler resolution |
| `index.html` | Title "Hello, World!", description "A simple landing page to test deployment to Hostinger.", `./favicon.svg`, `<div id="root">`, `/src/main.tsx` |
| `src/main.tsx` | `createRoot(...).render(<StrictMode><App/></StrictMode>)` |
| `src/App.tsx` | Single component: sticky navbar ("MySite", Home/Contact anchors), hero ("Hello, World!"), footer with dynamic year |
| `src/index.css` | One global stylesheet, CSS custom properties, system font stack, one 480 px breakpoint |
| `public/` | `favicon.svg` (8 KB), `.htaccess` (`Options -Indexes`, `DirectoryIndex index.html`, 1‑year immutable cache for js/css/svg/png/jpg/webp/woff, `no-cache` for HTML, deflate) |
| `.gitignore` | node_modules, dist, tsbuildinfo, logs, `.env*`, editor files |
| Build output `dist/` | `index.html` (563 B), `assets/index-*.js` (195 KB unminified‑size, React runtime), `assets/index-*.css` (2 KB), `favicon.svg`, `.htaccess` |
| Router, state, CSS framework, tests, linting | None |

## Rendering model

**Client‑side rendering only.** The built `index.html` contains an empty `<div id="root"></div>`; all visible content is created by JavaScript. Google can render JS, but many social crawlers (WhatsApp, Facebook, LinkedIn, Telegram, X), some AI crawlers and simple fetchers read only the static HTML, so today they see no content.

## Options to deliver crawlable homepage HTML while keeping React + Vite

| Option | How | New dependencies | Hostinger compatibility | Trade‑offs |
|--------|-----|------------------|-------------------------|-----------|
| **A. Build‑time prerender with React's own static API (recommended)** | Add `src/entry-server.tsx` that renders `<App/>` with `react-dom/static` `prerender` (or `react-dom/server` `renderToString`); a small Node script runs after `vite build` (plus `vite build --ssr`) and injects the HTML into `dist/index.html`. Client uses `hydrateRoot`. `npm run build` stays the single command | **None** (react-dom 19 already ships `static` and `server` entries; Vite already supports `--ssr`) | Full: output is still static files in `dist/`; Hostinger's `npm run build` produces it | Small custom script to maintain; components must be SSR‑safe (no `window` at render). Scales to Phase 2 by prerendering each route |
| B. Framework plugin (e.g. `vite-react-ssg`, Vike in prerender mode) | Plugin generates static HTML per route | 1 package + router | Full (static output) | Less custom code, but adds a dependency and conventions; version coupling with Vite 6/React 19 must be checked |
| C. Headless‑browser prerender (Puppeteer/Playwright plugin) | Render built site in Chrome at build time and save HTML | Heavy (Chromium) | **Risky**: Hostinger's build environment may not provide a browser | Avoid |
| D. Hand‑written static HTML in `index.html` + React only for small widgets | Content lives in HTML | None | Full | Duplicates content, loses component model; poor fit for later pages |
| E. Server‑side rendering at request time | Node server | Node runtime | **Not available** on Single Web Hosting (Apache static/PHP) | Not viable |

**Recommendation:** Option A. It keeps the stack, adds no packages, stays a static `dist/` for Hostinger, puts the full homepage copy, headings, Open Graph tags and JSON‑LD into the delivered HTML, and extends to per‑route HTML in Phase 2 (`dist/investment-thesis/index.html`, which Apache serves without rewrite rules). Head tags (title, meta, OG, JSON‑LD) can simply be written directly into `index.html` for a one‑page Phase 1.

Additional notes for implementation (later):

- Keep `base: './'` only if subfolder deploys are still needed; for per‑route prerendering in Phase 2, `base: '/'` is simpler and avoids broken asset paths in nested folders.
- Extend `.htaccess`: force HTTPS and a single host (apex vs www), custom 404, `image/avif` caching; keep existing rules.
- Confirm Hostinger's build Node version matches `.nvmrc` (22).
- The Hello World implementation is untouched; it will be replaced only on approval.
