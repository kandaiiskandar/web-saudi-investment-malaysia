# Discovery Summary — Phase 1

**Project:** Saudi Investment Group — Malaysian corporate website rebuild (homepage only)
**Reference site:** https://www.saudi-investment-group.com/ · **New domain:** https://saudiinvestmentgroupmalaysia.com/
**Date:** 2026-12-08 · **Branch:** `feature/corporate-homepage` (local, not pushed)

Labels used below: **[Verified]** observed directly · **[Recommendation]** proposal needing approval · **[Assumption]** inferred · **[Unverified]** stated by others, not checked · **[Unavailable]** could not be found or accessed.

---

## 1. Executive summary

The reference site was fully accessible (robots.txt allows everything except `/wp-admin/`; no login, CAPTCHA or blocking was met). It is a 2020‑era WordPress site (Salient theme + WPBakery) with a short homepage: header, hero video, tagline, three cards, About Us, Investment Strategy, a 12‑sector "Invest In" grid and a navy footer. It has strong visual motion (four video/parallax bands) but thin, inconsistent content, no H1, no meta description, no Open Graph image, no favicon, no structured data, no sitemap and three broken links. **[Verified]**

No Malaysia‑specific corporate information exists on the reference site, so the Malaysian entity name, address, contacts and regulatory position must come from the client before launch. **[Verified]**

The existing repo is a clean, client‑side‑rendered React 19 + Vite 6 + TypeScript Hello World. The recommended approach is to keep the stack and add build‑time prerendering using React's own `react-dom/static` API (no new packages), producing static HTML that Hostinger's existing `npm run build` → `dist` deploy can serve unchanged. **[Recommendation]**

## 2. Existing repository status

- React 19.2.0, Vite 6.4.6, TypeScript 5.9.3, @vitejs/plugin-react 4.7.0; one component (`App.tsx`), one stylesheet; no router, tests or linting. **[Verified]**
- `vite.config.ts` uses `base: './'`; `public/.htaccess` adds caching, compression and disables indexes. **[Verified]**
- Client‑side rendering only: built `index.html` has an empty `#root`. **[Verified]**
- No GitHub Actions, webhooks or deployment records in the repo. Live production HTML matches the hashes of a local build of `main`. **[Verified]**
- Hostinger deploys from **`main`** — the only remote branch; the setting itself lives in hPanel and was not readable. **[Assumption]**
- README's deployment section is out of date (says Hostinger does not build). **[Verified]**
- Details: `REPOSITORY_AUDIT.md`.

## 3. Git branch status

| Check | Result |
|-------|--------|
| Start branch / status | `main`, clean, up to date with `origin/main` **[Verified]** |
| Uncommitted changes | None **[Verified]** |
| `feature/corporate-homepage` | Did not exist; created from `main` @ `b038458` and checked out **[Verified]** |
| Changes | Only untracked `docs/discovery/`. Nothing committed, pushed, merged or deployed. `main` untouched. Hello World untouched **[Verified]** |

## 4. Original homepage structure (order preserved)

Header (logo + 5 nav items + webmail icon) → Hero video → "SIG / INVEST. IMPROVE. INNOVATE." → 3 image cards (About SIG, Investment Thesis, Where We Are) → puzzle video band → About Us → businessman video band → Investment Strategy (+ READ MORE → 404) → parallax leaves band → Invest In (12 sector icons) → Footer (About SIG, The Company, Investment Strategy, Address; © 2020). **[Verified]** Full detail with positions, desktop/mobile behaviour and per‑section improvements: `WEBSITE_STRUCTURE.md`.

## 5. Extracted corporate content

- Name: "SAUDI INVESTMENT GROUP" / "Saudi Investment Group (SIG)". **[Verified]**
- Description, founding year 2014, evolution from private equity firm to diversified asset manager, investment philosophy, 12 homepage sectors. **[Verified on source; claims Unverified]**
- Future pages: Investment Thesis (core competencies, criteria, $2M–$25M ticket), services/government affairs (on "Where We Are"), 7 executive bios, contact form, careers, legal pages. **[Verified on source]**
- Mission and vision: **[Unavailable]** — not present.
- Contact: Almurjan Tower, Prince Sultan Street, Jeddah 21352, KSA; info@sig.world (careers page uses info@saudiinvestmentgroup.com). No phone, no social media. **[Verified]**
- Only Malaysia reference: the CIO bio (Wan Hafikah Wan Chik, EZW representative for Malaysia, Indonesia and Thailand). **[Verified]**
- Inventory with source URLs, sections, dates, status and phase: `CONTENT_INVENTORY.md`, `content-inventory.json` (39 items).

## 6. Brand identity findings

- Logo: PNG 350 × 90 px, ratio 3.89 : 1, transparent, wordmark #395E84, emblem navy/steel blue with white lion. Only a web PNG exists; **no supplied logo was received**. **[Verified]**
- Primary colour **#265174** (headings, links, buttons, icon circles, footer). Body grey #676767, copyright #777777, white. No real secondary colour. **[Verified — computed CSS]**
- Typography: Open Sans 400/600/700; H2 34/44 600, H3 22/34 600, H4 18/32 600, body 16/26. **[Verified]**
- Square corners, 2 px navy circle icons, 50 px section rhythm. **[Verified]**
- Details: `BRAND_GUIDELINES.md`.

## 7. Asset inventory summary

Homepage uses 1 logo, 3 card photos (PNG/JPEG, up to 417 KB), 3 autoplay videos (1.2–10.5 MB), 1 parallax JPEG, 12 FontAwesome icons; no favicon, no OG image. All photos/videos look like stock and their licence is unknown → **verify** or replace; logo → **retain**; icons → replace with open‑licence SVG; webmail icon and translate widget → remove. **[Verified / Recommendation]** Details and replacement concepts: `ASSET_INVENTORY.md`.

## 8. Future page inventory

10 linked destinations found: 8 live (Investment Thesis, Where We Are, Executive Team, Contact Us, Careers, Leadership Team, Disclaimer, Privacy Policy) and 2 that return 404 (Investment Strategy, SIG Services). Phase 1 = Home; Phase 2 = Investment Thesis, Where We Are/Services, Executive Team, Contact, Careers, Disclaimer, Privacy Policy; Future = Leadership Team (merge?), search, multilingual. Non‑homepage nav items should stay visible but inactive in Phase 1. **[Verified / Recommendation]** See `PAGE_INVENTORY.md`.

## 9. SEO findings

Missing: H1, meta description, sitemap, structured data, semantic `<main>/<footer>`, alt text on cards. Problems: title is just the brand in caps; zoom disabled; 3 broken internal links; `http://www.` not redirected to HTTPS; heavy page (24 stylesheets, 10.5 MB hero video). Good: server‑rendered text, clean URLs, canonical present. The new domain currently serves an indexable Hello World page with no robots.txt. **[Verified]** See `SEO_AUDIT.md`.

## 10. AEO and GEO findings

Entity identity is weak and inconsistent (three domains, two emails, no legal name, no Saudi–Malaysia relationship statement), sector lists conflict across pages, no JSON‑LD or `sameAs`. Recommended: one confirmed entity statement, consistent naming, explicit parent relationship, `Organization` JSON‑LD with confirmed facts only, factual tone. No outcomes guaranteed. **[Verified / Recommendation]** See `AEO_GEO_AUDIT.md`.

## 11. Social sharing findings

Only `og:site_name`, `og:url`, `og:title` ("HOME") and `og:type` ("article"). No description, image, Twitter Card or favicon. Shares on WhatsApp/Facebook/LinkedIn/Telegram/X will show "HOME" with no thumbnail. Need full OG/Twitter tags in static HTML and a 1200 × 630 image (concept: navy field, licensed skyline/network image, unmodified logo on a white panel). **[Verified / Recommendation]** See `SOCIAL_SHARING_AUDIT.md`.

## 12. Recommended technical approach **[Recommendation]**

1. Keep React + Vite + TypeScript; keep Hostinger auto‑deploy and `npm run build` → `dist`.
2. Add build‑time prerendering with `react-dom/static` (`vite build` + `vite build --ssr` + small Node script) and `hydrateRoot`. No new dependencies.
3. Put title, description, canonical, OG/Twitter tags and `Organization` JSON‑LD directly in `index.html`.
4. Componentise the homepage (`Header`, `Hero`, `Intro`, `FeatureCards`, `About`, `Strategy`, `Sectors`, `Footer`) with content in a typed `content.ts` sourced from approved copy.
5. CSS: keep plain CSS with custom properties (brand tokens from `BRAND_GUIDELINES.md`); self‑host Open Sans; inline SVG icons.
6. Assets committed locally (no hotlinking), WebP/AVIF + `srcset`, poster stills, no autoplay video on mobile/reduced motion.
7. Add `robots.txt`, `sitemap.xml`, favicons; extend `.htaccess` (HTTPS + canonical host).

## 13. Proposed homepage improvements (keep section order) **[Recommendation]**

- Real H1 combining the confirmed company name and tagline over the hero.
- Hero as an optimised still (video optional on desktop only).
- Whole‑card links, alt text, inactive states for Phase 2 targets.
- About Us rewritten only where the client confirms the Malaysian facts.
- Fix READ MORE (inactive or anchor until Phase 2).
- Sector grid: 2 columns on mobile, accurate SVG icons, `<ul>` semantics, one canonical list.
- Footer: Malaysian address/contacts in `<address>`, `mailto:`/`tel:`, dynamic copyright, short legal disclaimer line; remove webmail and translate widgets.
- Allow zoom, visible focus styles, `prefers-reduced-motion`.

## 14. Information requiring client confirmation

Malaysian legal entity and relationship to SIG; display name; licensing/regulatory status and wording of AUM and investment‑offer claims; Malaysian address, phone, email; canonical sector list; copy‑edit permission; logo master and reversed logo; image/video licences; Saudi skyline image; nav behaviour for inactive pages; Hostinger deploy branch; canonical host; analytics. Full list (28 questions): `OPEN_QUESTIONS.md`.

## 15. Known limitations

- No original logo was supplied; analysis used the website's 350 × 90 PNG.
- Hostinger's deploy branch and build settings could not be read from the repo (hPanel‑only). **[Assumption: main]**
- Video intrinsic dimensions and durations were not measured (no media probe tool used); sizes come from HTTP headers.
- Screenshots of video sections show a single frame.
- The two PDFs on /where-we-are/ and the webmail link were not opened.
- Content was captured, not fact‑checked; no external registry lookups were made.
- Social preview behaviour per app is based on documented crawler behaviour, not live share tests.
- Computed styles were sampled from representative elements, not every element.

## 16. Files created

```
docs/discovery/
├── DISCOVERY_SUMMARY.md
├── WEBSITE_STRUCTURE.md
├── CONTENT_INVENTORY.md
├── BRAND_GUIDELINES.md
├── ASSET_INVENTORY.md
├── PAGE_INVENTORY.md
├── SEO_AUDIT.md
├── AEO_GEO_AUDIT.md
├── SOCIAL_SHARING_AUDIT.md
├── REPOSITORY_AUDIT.md
├── OPEN_QUESTIONS.md
├── content-inventory.json
├── screenshots/            (11 homepage shots + README.md + pages/ with 10 inner‑page shots, ≈ 23 MB)
├── raw/                    (rendered HTML, desktop/tablet/mobile DOM extraction JSON, inner‑page extraction JSON)
└── reference-assets/
    └── original-logo-3.png (reference copy only, not a production asset)
```

Scraping scripts were run from a temporary scratch folder and are not part of the repo. No application files changed; no packages were installed in the project.

## 17. Recommended next development phase

**Phase 1 build — homepage only**, after approval:

1. Get answers to the blocker questions (entity, contacts, licensing wording, logo master) — placeholders can be used meanwhile, clearly marked.
2. Commit `docs/discovery/` on `feature/corporate-homepage` (decide whether the 23 MB of screenshots belong in git or should be kept outside it).
3. Implement prerendering scaffold (no new deps), then the homepage components in the original order with the brand tokens.
4. Add SEO/OG/JSON‑LD, favicons, robots.txt, sitemap.xml, `.htaccess` updates.
5. Verify locally (build, Lighthouse, screenshots at 1440/768/390, HTML‑without‑JS check, OG debugger after deploy).
6. Push the feature branch only after confirming Hostinger won't deploy it; merge to `main` (which deploys) only with explicit approval.
