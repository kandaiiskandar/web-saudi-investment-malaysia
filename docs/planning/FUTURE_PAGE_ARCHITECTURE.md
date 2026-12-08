# Future Page Architecture

**Status:** Specification (nothing built) · **Date:** 2026-12-09
**Rules [Confirmed]:** do not create future routes, placeholder pages or sitemap entries in Phase 1; do not install a router yet; document how a page is added, prerendered and activated.

## 1. Planned routes

| Route | Source content (discovery) | Notes |
|-------|----------------------------|-------|
| `/investment-thesis/` | Investment Thesis page | Target of nav, card, Read More, footer "Investment Strategy" |
| `/where-we-are/` | Where We Are (services content) | Target of nav, card, footer "SIG Services". Client to decide if it becomes services and/or locations |
| `/executive-team/` | Executive Team | Requires consent for names, bios, photos |
| `/contact-us/` | Contact Us | Form needs a static‑hosting handler + PDPA notice, or email link only |
| `/careers/` | Careers | Upload form not recommended on static hosting; email instructions instead |
| `/disclaimer/` | Disclaimer | Counsel review |
| `/privacy-policy/` | Privacy Policy | PDPA 2010 review; prioritise if analytics/forms are added |
| (Leadership Team) | Leadership Team | Merge into Executive Team or separate — decide in Phase 2 |

## 2. Routing model (no router library)

Multi‑page static site: **each route is its own prerendered HTML file** (`dist/investment-thesis/index.html`). Navigation between pages is ordinary full page loads via `<a href>`. This needs no client router, keeps every page crawlable, and lets Apache serve folders via `DirectoryIndex` without rewrites.

A client‑side router (e.g. React Router) is only worth adding if pages need shared client state or transitions; not expected for a corporate brochure site. **[Recommendation]**

## 3. How a page is added (procedure)

1. **Page component:** create `src/pages/InvestmentThesisPage.tsx` (Phase 1 keeps the homepage composition in `App.tsx`; when the second page arrives, move it to `src/pages/HomePage.tsx` and make `App` a layout that takes `children`).
2. **Route registry:** add an entry to `src/config/routes.ts`:
   ```ts
   export const routes = [
     { path: '/', page: 'home', title: '…', description: '…', status: 'approved' },
     { path: '/investment-thesis/', page: 'investment-thesis', title: '…', description: '…', status: 'approved' },
   ] as const
   ```
3. **Server entry:** `render(path)` looks up the route, renders `<Layout currentPath={path}><Page/></Layout>`, and also returns the route's head tags (title, description, canonical, OG, JSON‑LD `WebPage`). In Phase 2 the head moves from static `index.html` text into a `<!--app-head-->` placeholder filled per route.
4. **Client entry:** the prerender script writes a `data-route="/investment-thesis/"` attribute on `#root` (no inline script, CSP‑friendly); `main.tsx` reads it and hydrates the matching page component. Page components are imported lazily per route only if bundle size requires it. (Alternative: one Vite multi‑page input per route — more config, not recommended.)
5. **Prerender script:** iterate `routes`, write `dist/{path}/index.html` from the same template, validate each page (H1, canonical, links), and generate `sitemap.xml` from routes whose status is `approved`.
6. **Activate navigation:** change the item's `status` in `config/navigation.ts` from `planned` to `live`. Nav, footer, card and Read More update everywhere. The prerender validator refuses a `live` link whose file does not exist in `dist/`.
7. **Release:** content approval matrix updated for the new page; acceptance criteria re‑run.

## 4. Prerequisites to introduce with the first Phase 2 page

| Item | Why |
|------|-----|
| `base: '/'` in Vite (D‑08) | Relative `./assets/…` URLs break in `/investment-thesis/index.html` |
| `aria-current="page"` from `currentPath` | Correct active nav per page |
| Head moved into render | Unique title/description/canonical per page |
| `404.html` styled with the shared layout | Consistent error page |
| Sitemap generated | Avoid manual drift |

## 5. Trailing‑slash policy

Canonical URLs end with `/` (folder `index.html`). Apache redirects `/investment-thesis` → `/investment-thesis/` automatically for existing directories (`mod_dir`, DirectorySlash on by default — verify on Hostinger). Links in config always use the trailing slash.

## 6. Legacy URL mapping (optional)

The original site's 404 URLs (`/investment-strategy/`, `/sig-services/`) are on a **different domain**, so no redirects are needed on the new domain. If the client later points the old domain at this site, a redirect map would be added then.
