# Prerendering Plan

**Status:** Specification only (nothing implemented) · **Date:** 2026-12-09
**Goal [Confirmed]:** the homepage HTML delivered by Hostinger already contains all content, headings, SEO/OG metadata and JSON‑LD; React hydrates it for interactivity; `npm run build` remains the only entry point; output is static files in `dist/`; no browser and no Node server in production.

---

## 1. Chosen approach

**Vite client build + Vite SSR build of a server entry + a small Node script using `react-dom/static` `prerender`, with `hydrateRoot` on the client.** No new packages: `react-dom@19.2.0` already ships `react-dom/static` (verified: `node_modules/react-dom/static.node.js` exports `prerender`, `prerenderToNodeStream`).

Fallback (one‑line change inside `entry-server.tsx`): `renderToString` from `react-dom/server`. Equivalent output for this page because nothing suspends.

## 2. Files involved

| File | Change | Role |
|------|--------|------|
| `index.html` | modify | Static `<head>`; `<div id="root"><!--app-html--></div>` placeholder |
| `src/entry-server.tsx` | new | `export async function render(): Promise<string>` |
| `src/main.tsx` | modify | hydrate vs. create root |
| `scripts/prerender.mjs` | new | orchestration, injection, validation, cleanup |
| `package.json` | modify | `build` chain + `build:local` |
| `.gitignore` | modify | `dist-ssr/` |
| `vite.config.ts` | modify | `base: '/'` only (D‑08); SSR needs no extra config |

## 3. Reference implementation sketch (for the build phase — not code to commit now)

`src/entry-server.tsx`

```tsx
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import App from './App'

export async function render(): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return new Response(prelude).text()
}
```

`src/main.tsx`

```tsx
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles/tokens.css'
import './styles/global.css'
import './styles/components.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Prerendered production HTML has element children; the dev server's template
// only has the <!--app-html--> comment, so fall back to a fresh client render.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
```

`scripts/prerender.mjs` (outline)

```js
// 1. read dist/index.html; assert it contains exactly one '<!--app-html-->'
// 2. const { render } = await import(pathToFileURL('dist-ssr/entry-server.js'))
// 3. const html = await render()
// 4. write dist/index.html with the placeholder replaced by html
// 5. validate (section 7); on failure: print reason, process.exit(1)
// 6. fs.rm('dist-ssr', { recursive: true, force: true })
```

`package.json` scripts (proposed)

```json
"build": "tsc -b && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs",
"build:local": "tsc -b && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs --allow-draft"
```

## 4. Why each requirement is met

| Requirement [Confirmed] | How |
|-------------------------|-----|
| Homepage content in generated HTML | `render()` output injected into `#root` in `dist/index.html` |
| Heading hierarchy without JS | Headings are part of the rendered component tree |
| SEO metadata in initial HTML | Written statically in `index.html` `<head>` (copied by Vite into `dist/index.html`) |
| JSON‑LD in initial HTML | Static `<script type="application/ld+json">` in `index.html` |
| Open Graph in initial HTML | Static meta tags in `index.html` |
| Readable without JS | CSS is a `<link>` in `<head>`; content is HTML; mobile menu has a no‑JS fallback (§5) |
| Hydration enables interactivity | `hydrateRoot` attaches handlers (menu toggle, Escape, focus management) |
| No hydration mismatch | Rules in §6; dev warnings checked during testing |
| Dev mode works | `npm run dev` unchanged; `createRoot` fallback |
| `npm run build` is the entry point | Same script name; Hostinger needs no setting change |
| Temporary SSR artefacts excluded | `dist-ssr/` is a sibling of `dist/`, git‑ignored and deleted at the end |

## 5. No‑JavaScript behaviour

- All sections, text, images (native `<picture>`/`loading="lazy"`), anchors (`#about`) work without JS.
- **Mobile menu without JS:** a tiny inline script in `<head>` (`document.documentElement.classList.add('js')`) runs before first paint. CSS hides the nav list behind the toggle only under `html.js`; without JS the full nav list shows stacked under the header. The class sits on `<html>`, outside React's root, so hydration is unaffected. Alternative rejected: toggling a `no-js` class from `main.tsx`, because it runs after paint and causes a visible jump. CSP needs a hash for this one inline script (D‑15).
- Inactive items are plain text in both modes.

## 6. Hydration‑safety rules

> **Phase 3 amendment (Amendment D):** item 4 below is superseded. Both bundles receive the build year through Vite `define` (`__BUILD_YEAR__`). The footer starts from that value and moves to the current year with a normal React state update after hydration. No `suppressHydrationWarning` and no DOM writes. Head metadata is generated from typed config, not written statically (Amendment B). Draft output goes to `dist-draft/` (Amendment F). See `docs/implementation/IMPLEMENTATION_DECISIONS.md`.

1. Render output must be a pure function of config/data. No `window`, `document`, `localStorage`, `matchMedia`, `Math.random()`, or `Date` reads during render (single documented exception: item 4).
2. Browser‑only work happens in `useEffect` (menu listeners, resize close, scroll lock).
3. Initial state identical on server and client (menu closed).
4. **Copyright year:** `Footer` renders `<span ref={yearRef} suppressHydrationWarning>{new Date().getFullYear()}</span>`. The server HTML carries the build year (correct for crawlers and no‑JS readers until the next deploy). React keeps the server text when hydrating a suppressed mismatch, so a `useEffect` compares `yearRef.current.textContent` with the current year and writes it if different. Visitors therefore always see the current year without a hydration error. This is the only intentional server/client difference.
5. `useId()` for ARIA ids (stable across server/client).
6. No conditional rendering based on viewport; responsive differences are CSS only.
7. `StrictMode` wraps the tree identically in both entries.
8. Images: identical `src/srcset/sizes` strings come from `config/images.ts`; public paths (no imports of image files), so server and client builds cannot produce different hashed URLs.

## 7. Build‑time validation in `prerender.mjs`

The script fails the build (exit 1) if any of these is false:

| Check | Purpose |
|-------|---------|
| Placeholder found exactly once and replaced | Prevent an empty shell being deployed |
| Rendered HTML length > 2 KB and contains `<main` | Sanity |
| Exactly one `<h1` | Heading rule |
| `<title>` and `<link rel="canonical" href="https://saudiinvestmentgroupmalaysia.com/">` present | SEO |
| `og:image` is absolute `https://` and the file exists in `dist/` | Social |
| JSON‑LD block parses as JSON | Structured data |
| No `href="#"` and no link to `saudi-investment-group.com` paths that 404 | No dead links |
| Every `href` starting with `/` resolves to a file in `dist/` or is `/` | No broken internal links |
| **Release gate:** no `data-content-status="draft"` in the HTML and no `"status":"draft"` in head config unless `--allow-draft` | Unapproved content cannot reach production |
| `dist-ssr/` removed | Clean document root |

## 8. Release gate behaviour

- Local: `npm run build:local` → drafts allowed, draft markers visible, output usable for review only.
- Hostinger (`npm run build` on `main`): fails while any draft content is rendered. This makes "approve content before release" a mechanical gate rather than a reminder. **[Recommendation — D‑10]**
- Hostinger's behaviour on a failed build (keep previous site vs. partial deploy) is **unverified**; the gate must not be relied on as the only control — merging to `main` still requires explicit approval.

## 9. Compatibility notes

- **Vite config:** the SSR build reuses `vite.config.ts` (React plugin). `--ssr` externalises `react`/`react-dom`, resolved from `node_modules` at prerender time — available because Hostinger runs `npm install` before `npm run build` (inferred from the working auto‑build; confirm).
- **`base`:** works with `'./'` for the single root page, but `'/'` is recommended (D‑08) so root‑absolute public paths (`/images/...`) and future nested routes resolve identically.
- **TypeScript:** `entry-server.tsx` is inside `src/`, covered by `tsconfig.app.json` (DOM lib present; no Node types needed). `prerender.mjs` is plain JS, not type‑checked (acceptable for ~60 lines; JSDoc types optional).
- **Node:** ≥ 18 required (web streams, `Response`), 22.x recommended to match `.nvmrc`. Hostinger build Node version unverified.
- **CSS in SSR:** CSS is imported only from `main.tsx`, so the SSR bundle has no CSS side effects.
- **Comments in `index.html`:** Vite preserves the `<!--app-html-->` comment in the built HTML (standard Vite SSR pattern); the validation step catches it if not.

## 10. Testing the prerender (build phase)

1. `npm run build:local` → open `dist/index.html` source: content, H1, meta, JSON‑LD present.
2. `npm run preview` with JS disabled in the browser → page readable, styled, nav reachable.
3. With JS enabled → no hydration warnings in console (check with a development build of the SSR + client pair, or React's production console error #418/#423 absent).
4. `npm run dev` → page renders and updates with HMR.
5. `ls` repo root and `dist/` → no `dist-ssr/`.
6. `npm run build` (no flag) with draft content → fails with the release‑gate message (expected until approval).
