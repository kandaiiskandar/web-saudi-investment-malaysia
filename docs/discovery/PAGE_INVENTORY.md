# Page Inventory & Navigation Plan

Discovered from the homepage header and footer navigation on 2026-12-08. Every page was opened in a rendered browser; full‑page desktop screenshots are in `screenshots/pages/`. Raw text: `raw/internal-pages.json`.

## Inventory

| Page | Original URL | Nav label (location) | HTTP | Purpose | Main content sections | Dependencies | Proposed route | Phase |
|------|--------------|----------------------|------|---------|-----------------------|--------------|----------------|-------|
| Home | `/` | HOME (header), Home (footer) | 200 | Brand intro, overview | Hero video, tagline, 3 cards, About Us, Investment Strategy, Invest In sectors, footer | Logo, imagery, confirmed copy, Malaysian contact details | `/` | **Phase 1: Homepage** |
| Investment Thesis | `/investment-thesis/` | INVESTMENT THESIS (header, card) | 200 | Investment approach | Intro + activities, About text (duplicate of home), Core competencies (5), The Strategy (sector list), Investment Criteria (4) | Client confirmation of ticket size and sectors | `/investment-thesis` | Phase 2 |
| Where We Are | `/where-we-are/` | WHERE WE ARE (header, card) | 200 | Despite the label: services | SIG Services, industries list, vertical strategy, sustainability, Government Affairs, Team Approach, Business Plan (duplicate), 2 PDF links | Client to decide whether this becomes "Services" and/or a real "Locations" page with the Malaysian office | `/where-we-are` (or `/services`) | Phase 2 |
| Executive Team | `/executive-team/` | EXECUTIVE TEAM (header) | 200 | Leadership bios | 7 profiles, 2 photos | Consent for names, bios, photos; Malaysian team details | `/executive-team` | Phase 2 |
| Contact Us | `/contact-us/` | CONTACT US (header, footer) | 200 | Enquiries | Contact Form 7 (name*, email*, subject, message) + reCAPTCHA; address block | Form handling on static hosting (e.g. Hostinger PHP mail endpoint, Formspree, or mailto), Malaysian address, PDPA notice | `/contact` | Phase 2 |
| Careers | `/careers/` | Careers (footer) | 200 | Recruitment | Intro copy (garbled), CV upload form | File upload handling, PDPA notice | `/careers` | Phase 2 |
| Leadership Team | `/leadership-team/` | Leadership Team (footer) | 200 | Culture statement | One paragraph, background image | Could merge into Executive Team | `/leadership-team` (or merge) | Future: optional |
| Disclaimer | `/disclaimer/` | Disclaimer (footer) | 200 | Legal | 5 sub‑sections | Malaysian legal review | `/disclaimer` | Phase 2 |
| Privacy Policy | `/privacy-policy/` | Privacy Policy (footer) | 200 | Legal | 4 sub‑sections | PDPA 2010 rewrite by counsel | `/privacy-policy` | Phase 2 |
| Investment Strategy | `/investment-strategy/` | Investment Strategy (footer), READ MORE (home) | **404** | — | Page does not exist | Content is on /investment-thesis/ | Redirect/link to `/investment-thesis` | — |
| SIG Services | `/sig-services/` | SIG Services (footer) | **404** | — | Page does not exist | Content is on /where-we-are/ | Link to services route | — |
| Webmail | `https://ams206.hawkhost.com:2096/` | envelope icon (header) | not opened | Staff email login | — | — | **Drop** | — |
| Search | `/?s=` | header search overlay | — | WordPress search | — | — | Drop (small site) | Future: optional |
| Multilingual | GTranslate | footer dropdown | — | Machine translation | — | — | Drop; consider proper Bahasa Malaysia/Arabic versions | Future: optional |

## Navigation behaviour for Phase 1

Only the homepage will be built next. Recommended header nav (original labels and order kept):

| Label | Phase 1 behaviour |
|-------|-------------------|
| HOME | Active link to `/` |
| INVESTMENT THESIS | **Visible, inactive** (rendered as non‑link text with `aria-disabled="true"` and a "Coming soon" tooltip), or scroll to the homepage Investment Strategy section — client to choose |
| WHERE WE ARE | Visible, inactive |
| EXECUTIVE TEAM | Visible, inactive |
| CONTACT US | Scroll to footer contact block (`#contact`) — useful on day one; becomes `/contact` in Phase 2 |

Footer links: Careers, Leadership Team, Disclaimer, Privacy Policy, Investment Strategy, SIG Services → visible but inactive. **Note:** a privacy notice is legally advisable even for a brochure site once any analytics or form exists; prioritise Privacy Policy early in Phase 2.

Homepage cards: "ABOUT SIG" → `#about` anchor (works in Phase 1); "INVESTMENT THESIS" and "WHERE WE ARE" → inactive until Phase 2. Homepage "READ MORE" → inactive (or anchor) until `/investment-thesis` exists.

Inactive items should not be `<a href="#">` (avoids dead links for crawlers) and should not be listed in the sitemap until live.

## Routing note

The current app has no router. Phase 2 multi‑page routes on Hostinger (Apache) will need either prerendered static HTML per route (`/investment-thesis/index.html`) or an `.htaccess` SPA fallback. Prerendering per route is preferred for SEO — see `REPOSITORY_AUDIT.md`.
