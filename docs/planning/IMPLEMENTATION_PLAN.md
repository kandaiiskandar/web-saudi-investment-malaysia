# Implementation Plan — Homepage Build

**Status:** Awaiting approval to start · **Date:** 2026-12-09
**Branch:** `feature/corporate-homepage` only. No push, merge or deploy without explicit approval. `main` untouched. **[Confirmed]**
**Starts only after** the project owner approves this planning set. Content approvals can arrive in parallel; the build uses marked drafts until then.

---

## 0. Pre‑work decisions needed (owner)

| # | Decision | Default if no answer |
|---|----------|---------------------|
| P1 | Approve this planning set and decisions marked "Proposed" in `DECISION_LOG.md` | Do not start |
| P2 | Commit `docs/discovery/` + `docs/planning/` to the feature branch? Screenshots are ≈ 23 MB | Commit docs; keep `screenshots/` and `raw/` out of git (add to `.gitignore`) and archive locally |
| P3 | Supply logo master (C‑19) | Use reference PNG locally, gated |
| P4 | Image sourcing route: client‑owned/licensed originals, licensed stock, or commissioned | Navy placeholder blocks locally |

## 1. Ordered tasks

| # | Task | Depends on | Files to create | Files to modify | Done when |
|---|------|-----------|-----------------|-----------------|-----------|
| T1 | Safety check: confirm branch, clean tree, record `git status` | P1 | — | — | On `feature/corporate-homepage`, no unrelated changes |
| T2 | Commit planning/discovery docs (per P2) on feature branch (local commit only, if approved) | P2 | `.gitignore` entries | `.gitignore` | Docs tracked; nothing pushed |
| T3 | Prerender scaffold with the existing Hello World (prove the pipeline before UI work) | T1 | `src/entry-server.tsx`, `scripts/prerender.mjs` | `src/main.tsx`, `index.html` (placeholder), `package.json` (scripts), `.gitignore` (`dist-ssr/`), `vite.config.ts` (`base: '/'`) | `npm run build` produces `dist/index.html` with Hello World text inside `#root`; no `dist-ssr/`; `npm run dev` works; no hydration warnings |
| T4 | Design tokens and global CSS; self‑hosted Open Sans | T3 | `src/styles/tokens.css`, `global.css`, `components.css`, `public/fonts/*.woff2` (+ OFL licence text) | `src/main.tsx` (imports) | Tokens match `DESIGN_SYSTEM.md`; font loads from same origin |
| T5 | Config and data modules with draft statuses and provenance | T3 | `src/config/{types,site,navigation,seo,images}.ts`, `src/data/{company,investmentSectors}.ts` | — | Values match `CONTENT_APPROVAL_MATRIX.md` drafts; `tsc` passes |
| T6 | Common components | T4, T5 | `src/components/common/{NavItem,ResponsiveImage,SectorIcon,DraftMarker}.tsx` | — | Unit‑level manual check in page |
| T7 | Header + mobile navigation + skip link | T6 | `src/components/layout/{Header,MobileNavigation,SkipLink}.tsx` | — | Keyboard/ARIA behaviour per spec; no‑JS fallback |
| T8 | Footer | T6 | `src/components/layout/Footer.tsx` | — | Groups, inactive items, HQ gating, year handling |
| T9 | Home sections in order: Hero → Introduction → FeatureCards → MediaBand → AboutUs → InvestmentStrategy → InvestmentSectors | T6 | `src/components/home/*.tsx` | `src/App.tsx` (replace Hello World) | Section order matches spec; draft markers shown |
| T10 | Image pipeline: placeholders now; licensed images when available (AVIF/WebP/JPEG, srcset) | P4, T9 | `public/images/**` | `src/config/images.ts` | Budgets in `IMAGE_REQUIREMENTS.md §3` met |
| T11 | Head metadata, JSON‑LD, robots, sitemap, favicons | T5 | `public/robots.txt`, `public/sitemap.xml`, icons (pending C‑20) | `index.html` | Matches `SEO_AEO_GEO_SPECIFICATION.md`; drafts gated |
| T12 | Prerender validation + release gate | T3, T11 | — | `scripts/prerender.mjs` | All checks in `PRERENDERING_PLAN.md §7`; production build fails with drafts (expected) |
| T13 | `.htaccess` hardening + `404.html` (if D‑15/D‑16 approved) | T3 | `public/404.html` | `public/.htaccess` | Local syntax review; behaviour verified after deploy only |
| T14 | README update (build pipeline, deploy facts, release gate) | T12 | — | `README.md` | Accurate deployment section |
| T15 | Verification pass (see §3) and test report | T1–T14 | `docs/planning/TEST_REPORT.md` (or `docs/qa/`) | — | `ACCEPTANCE_CRITERIA.md` results recorded |
| T16 | Stop; report to owner with screenshots (1440/768/390) | T15 | — | — | Owner reviews; no push |

Release (separate, needs explicit approval): approvals complete → production build passes gate → confirm Hostinger branch → push feature branch → PR → merge to `main` → post‑deploy checks (HTTPS/host redirects, headers, social debuggers, Search Console).

## 2. Technical decisions applied

Prerender via `react-dom/static` (D‑04); `hydrateRoot` + dev fallback (D‑05); static head in `index.html` (D‑06); no router (D‑07); `base: '/'` (D‑08); plain CSS tokens (D‑03); self‑hosted Open Sans (D‑09); release gate (D‑10); inline Lucide‑derived SVG (D‑11); inactive items as text (D‑12); static hero image (D‑14). See `DECISION_LOG.md`.

## 3. Testing requirements

| Area | Test | Tool (no new deps) |
|------|------|--------------------|
| Build | `npm run build:local` passes; `npm run build` passes only when no drafts | npm |
| Type safety | `tsc -b` clean | TypeScript |
| Prerender | HTML contains all section text, one H1, head tags, JSON‑LD | `grep`/`curl` on `dist/index.html` |
| No‑JS | Page readable and navigable with JS disabled | Browser DevTools |
| Hydration | No React hydration errors in console (dev SSR check + prod console) | Browser |
| Dev mode | `npm run dev` renders, HMR works | Vite |
| Responsive | 360, 390, 768, 1024, 1280, 1440, 1920 widths; no horizontal scroll at 320 px and 400 % zoom | Browser responsive mode |
| Keyboard | Tab order, skip link, menu open/close/Escape, focus visible everywhere | Manual |
| Screen reader | VoiceOver (macOS/iOS) smoke test: landmarks, headings, nav names, "coming soon" suffixes | Manual |
| Contrast | Tokens verified (ratios in `DESIGN_SYSTEM.md`) + spot checks | DevTools |
| Lighthouse | Performance ≥ 90 (mobile, simulated), Accessibility ≥ 95, Best Practices ≥ 95, SEO 100 where achievable — targets, not guarantees | Chrome Lighthouse on `npm run preview` |
| Links | No `href="#"`, no links to non‑existent routes | Prerender validator |
| Structured data | JSON‑LD valid | Schema.org validator (paste code) |
| Social | Local tag check; platform debuggers only after deploy | §5 of social spec |
| Hosting | `.htaccess` behaviour (redirects, headers, 404) | After deploy only — cannot be fully tested locally |

## 4. Risks and mitigations

| # | Risk | Likelihood | Impact | Mitigation |
|---|------|-----------|--------|-----------|
| R1 | Unapproved Saudi claims published as Malaysian facts | Medium | High (legal/reputational) | Draft statuses + build release gate + attribution wording + matrix sign‑off |
| R2 | Logo master never supplied; header/OG soft or blocked | Medium | Medium | 48 px header height interim; OG image blocked until master; escalate as release blocker |
| R3 | Image licences unavailable | Medium | Medium | Placeholders; licensed stock shortlist; register before release |
| R4 | Hostinger build Node version < 18 or differs | Low | High (build fails) | Confirm in hPanel; `engines` already ≥ 18; prerender uses only Node 18+ APIs |
| R5 | Hostinger deploys on push of a non‑main branch | Low | High | Confirm deploy branch before any push (G6) |
| R6 | Hydration mismatch (year, environment checks) | Low | Low–Medium | Rules in `PRERENDERING_PLAN.md §6`; console checks |
| R7 | `.htaccess` directive unsupported (e.g. `<If>`) causing 500 errors | Low–Medium | High | Use conservative directives; test immediately after deploy; keep previous `.htaccess` to roll back; fallback without `<If>` documented |
| R8 | Strict CSP blocks something after launch | Low | Medium | Report‑Only first |
| R9 | Long immutable cache serves stale public images | Medium (today's rules) | Medium | Versioned filenames + narrower cache rule |
| R10 | Release gate failure on Hostinger leaves site in unknown state | Low | Medium | Never merge with drafts; gate is a backstop, not the process |
| R11 | Scope creep (extra sections/pages) | Medium | Medium | Section list fixed; changes via approval only |
| R12 | Lighthouse target missed due to Hostinger TTFB/CDN | Low–Medium | Low | Targets not guarantees; measure locally and on production |
| R13 | 23 MB of screenshots bloats repo | Medium | Low | P2 default: exclude from git |

## 5. Acceptance criteria

Full list: `ACCEPTANCE_CRITERIA.md`. Phase is complete when all "Build" criteria pass locally and the test report is delivered; release criteria are evaluated separately before merging to `main`.

## 6. Rough effort (single developer, indicative)

T3: 0.5 day · T4–T6: 1 day · T7–T9: 1.5–2 days · T10–T13: 1 day (excluding image sourcing) · T14–T16: 0.5–1 day. Image licensing and content approvals are external dependencies and not included.
