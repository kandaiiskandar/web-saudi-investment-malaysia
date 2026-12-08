# Decision Log — Phase 2

**Date:** 2026-12-09. Approval status values: **Confirmed** (required by the Phase 2 brief or measured fact) · **Proposed** (recommendation awaiting owner approval) · **Client** (needs client/company information or legal input).

| ID | Decision | Reason | Alternatives considered | Trade‑offs | Implementation implications | Status |
|----|----------|--------|------------------------|-----------|-----------------------------|--------|
| D‑01 | H1 = confirmed display name, placed in the Introduction section (not over the hero) | Preserves the original centred intro and clean image hero; gives the entity a real H1 | H1 over hero image; "SIG" alone as H1 | Hero stays text‑free (as original); H1 not in first viewport on very short screens | `Introduction.tsx`; display name from `site.ts` (draft until C‑01) | Confirmed (placement) / Client (name) |
| D‑02 | Keep React 19 + Vite 6 + TypeScript | Working deploy, brief requirement | Astro, Next.js static export | Must hand‑write a small prerender script | None new | Confirmed |
| D‑03 | Plain CSS with custom‑property tokens in 3 files | Brief; tiny site; no material need for Tailwind | Tailwind, CSS Modules, per‑component CSS | Global class names need naming discipline | `styles/tokens.css`, `global.css`, `components.css` | Confirmed (approach) / Proposed (3‑file split) |
| D‑04 | Prerender with `react-dom/static` `prerender`, built via `vite build --ssr` + `scripts/prerender.mjs` | Ships with React 19; static output; waits for Suspense; no deps | `renderToString` (fallback), headless browser, SSG plugin, request‑time SSR | ~60 lines of custom script to maintain | New `entry-server.tsx`, `prerender.mjs`; build script chain | Proposed |
| D‑05 | `hydrateRoot` when `#root` has element children, otherwise `createRoot` | Works for prerendered prod and un‑rendered dev template | Always hydrate (breaks dev), `import.meta.env.DEV` switch | Relies on DOM check | `main.tsx` | Proposed |
| D‑06 | Phase 1 head metadata as static text in `index.html`; consistency checked against `config/seo.ts` at build | Simplest, guaranteed without JS | Render head with React 19 metadata hoisting; runtime head manager | Values exist in two places (validated) until Phase 2 moves head into render | `index.html`, validation in `prerender.mjs` | Proposed |
| D‑07 | No router in Phase 1; future pages as separate prerendered HTML files | Brief; crawlability; Apache serves folders | React Router now | Full page loads between pages (acceptable) | `FUTURE_PAGE_ARCHITECTURE.md` | Confirmed |
| D‑08 | Change Vite `base` from `'./'` to `'/'` during implementation | Root‑absolute public paths; nested routes later; site is served at domain root | Keep `'./'` (works for one root page only) | Would break if ever deployed in a subfolder (not planned) | `vite.config.ts` one line | Proposed |
| D‑09 | Self‑host Open Sans (OFL) WOFF2, Latin subset, `swap`, preload one file | Brief; no third‑party requests; performance | Google Fonts CDN; system fonts | Need to obtain font files from an official source (download needs owner OK) | `public/fonts/`, `@font-face` | Confirmed (self‑host) / Proposed (variable vs static files) |
| D‑10 | Release gate: production build fails if draft content is rendered; `build:local` / `--allow-draft` for local review | Turns content approval into a mechanical control | Manual checklist only; env‑based content swapping | A main build will fail until approvals are complete (intended) | `data-content-status` attributes, validator, extra script | Proposed |
| D‑11 | Sector icons: inline SVG with Lucide (ISC) path data, semantically matched | Brief (inline SVG, accurate icons); no icon font; no dependency | FontAwesome SVGs (licence/attribution), npm `lucide-react` (dependency), custom drawn | Must keep licence notice | `SectorIcon.tsx` | Confirmed (inline SVG) / Proposed (Lucide, mapping) |
| D‑12 | Inactive nav/footer items rendered as non‑focusable text with visually hidden ", coming soon"; cards and Read More show visible "Coming soon" | No dead links; honest affordance; valid ARIA | `<a href="#">`; `aria-disabled` focusable spans with tooltip; hiding items | Keyboard users don't "visit" inactive items (they are not actions) | `NavItem.tsx` | Confirmed (inactive, visible) / Proposed (exact pattern) |
| D‑13 | Contact Us inactive in Phase 1 unless the Saudi HQ footer block is approved, then optional `#contact` anchor | No confirmed Malaysian contacts | Always anchor to footer | One more client decision | `navigation.ts` status | Client (OQ 21) |
| D‑14 | Static hero and media‑band images; no video | Brief; performance; reduced motion | Desktop‑only video | Less motion than original | `Hero.tsx`, `MediaBand.tsx` | Confirmed |
| D‑15 | `.htaccess`: HTTPS + non‑www 301, narrower immutable caching for `/assets/`, versioned public filenames, security headers, CSP Report‑Only, short HSTS first | Canonical host, cache safety, baseline security | Leave as is; enforce CSP immediately; long HSTS at once | Server directive support on Hostinger unverified | `public/.htaccess` | Proposed |
| D‑16 | Static `404.html` (noindex) + `ErrorDocument` | Custom 404 behaviour | Hostinger default 404; SPA fallback to index (soft 404) | One extra static file (not a route) | `public/404.html` | Proposed |
| D‑17 | OG image path `/images/social/og-image.jpg`, recommended versioned name | Brief path; caching safety | Root `/og-image.jpg` | Renaming on change | `index.html`, image file | Confirmed (path) / Proposed (versioning) |
| D‑18 | `lang="en-MY"`, `og:locale en_MY` | Malaysian site in English | `en`, `en-US` (original) | None significant | `index.html` | Proposed |
| D‑19 | Allow all crawlers incl. AI crawlers in robots.txt | Visibility; no sensitive content | Block AI training crawlers | Content may be used by AI systems | `robots.txt` | Client |
| D‑20 | `llms.txt` optional, only with approved facts | Experimental; low cost | Skip | Uncertain benefit | `public/llms.txt` | Proposed (optional) |
| D‑21 | No lint/test frameworks added in Phase 1; validation in prerender script + manual/Lighthouse checks | No new deps rule | ESLint, Vitest, Playwright | Less automated coverage | — | Proposed |
| D‑22 | About Us copy attributed to "Saudi Investment Group" (parent), not presented as Malaysian facts, until C‑04 is approved | Brief: separate Saudi info from Malaysian | Publish verbatim as the Malaysian company's description | Copy may feel less "local" until approved | `data/company.ts` scope + section wording | Confirmed (rule) / Client (wording) |
| D‑23 | Header height 88 px, logo 48 px tall until master logo arrives | 350 px source is soft above ~45 px at 2× DPR | Original 116/60 px | Slightly smaller logo than original | CSS token | Proposed |
| D‑24 | Media bands shorter than original (max 440 px vs 650 px) | Content density, mobile scroll length | Keep 650 px | Less dramatic | CSS | Proposed |
| D‑25 | Sector grid 2 columns on mobile | Brief | Original single column | — | CSS | Confirmed |
| D‑26 | Copyright year: build year in HTML, updated client‑side after hydration with `suppressHydrationWarning` on one span | Correct without JS; no hydration error | Client‑only year (absent without JS); static year | One deliberate exception to render purity | `Footer.tsx` | Proposed |
| D‑27 | Original copyright grey `#777` on navy replaced by `#C9D6E2` | 1.87:1 fails WCAG; 5.65:1 passes | Keep original | Minor visual change | Token | Proposed |
| D‑28 | Exclude `docs/discovery/screenshots/` and `raw/` (≈ 23 MB) from git | Repo size | Commit all; Git LFS | Screenshots stay local only | `.gitignore` | Proposed (P2) |

## Phase 3 amendments (2026‑12‑09)

The Phase 3 brief amended these decisions. Details are in `docs/implementation/IMPLEMENTATION_DECISIONS.md` (I‑01 to I‑30).

| Phase 2 ID | Change in Phase 3 | Status |
|------------|-------------------|--------|
| D‑06 | Head no longer static in `index.html`: generated from typed config by `src/head/renderHead.ts` and injected at build (`<!--app-head-->`) | Confirmed (brief Amendment B) |
| D‑08 | `base: '/'` applied | Confirmed (brief §5) |
| D‑10 | Primary release gate validates approval records in typed config/data (approver, date and evidence required); HTML scan kept as secondary. Draft builds go to `dist-draft/` | Confirmed (brief Amendments A, F) |
| D‑15, D‑16 | Not applied. Proposals moved to `docs/implementation/hosting/`; `public/.htaccess` unchanged | Confirmed (brief Amendment E) |
| D‑26 | Build year shared by both bundles plus a React state update after hydration; no `suppressHydrationWarning` | Confirmed (brief Amendment D) |
| D‑28 | Applied in `.gitignore` | Confirmed (brief §4) |
| Mobile menu (DESIGN_SPECIFICATION §3.1) | Disclosure pattern: no focus trap, no body scroll lock | Confirmed (brief Amendment C) |

