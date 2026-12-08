# Content Approval Matrix and Release Gates

**Status:** Open · **Date:** 2026-12-09
**Rule [Confirmed]:** local implementation may use clearly marked draft content. **Production release must not proceed** while any item marked *Release blocker* is unresolved or while draft content is rendered (enforced by the build release gate, `PRERENDERING_PLAN.md §8`).

Status values: **Approved** (client confirmed in writing) · **Draft** (usable locally, marked) · **Pending** (no usable value yet) · **Not used** (excluded unless approved).
Owner: who must supply or approve. "Client" = the project owner / authorised company representative; "Counsel" = the client's legal adviser.

None of the items below has been approved yet. Phase 1 open questions referenced as OQ n (`docs/discovery/OPEN_QUESTIONS.md`).

---

## 1. Identity and entity

| ID | Item | Draft treatment for local build | Where used | Owner | Release blocker | OQ | Status |
|----|------|-------------------------------|-----------|-------|-----------------|----|--------|
| C‑01 | Confirmed display name (e.g. "Saudi Investment Group Malaysia" vs "Saudi Investment Group" vs "SIG Malaysia") | "Saudi Investment Group Malaysia", marked draft | H1, `<title>`, logo alt, OG/Twitter, JSON‑LD `name`, footer | Client | **Yes** | 3 | Draft |
| C‑02 | Malaysian legal entity name and SSM number (if any) | Omitted | JSON‑LD `legalName`, footer, copyright | Client | **Yes** if the site is presented as a Malaysian company; otherwise record "no separate entity" | 1 | Pending |
| C‑03 | Short name usage ("SIG") | "SIG" | Eyebrow, card label "About SIG", footer group | Client | No (original) | — | Draft (original wording) |
| C‑04 | Corporate relationship wording (branch / subsidiary / affiliate / representative / licensee) | Not shown; About Us attributed to "Saudi Investment Group" | Intro entity statement, About Us lead‑in, JSON‑LD `parentOrganization` | Client + Counsel | **Yes** | 2 | Pending |
| C‑16 | Copyright holder | `© {year} Saudi Investment Group Malaysia` marked draft | Footer | Client | **Yes** | 6 | Draft |
| C‑19 | Logo usage on the Malaysian domain + supply of original master file | Reference PNG (350 × 90) from `docs/discovery/reference-assets/` copied for local work only | Header, OG image, JSON‑LD `logo` | Client | **Yes** (master file + written usage confirmation) | 15 | Pending — **no supplied logo found in the repository (checked 2026‑12‑09)** |
| C‑20 | Favicon derived from the circular emblem (crop only) | Keep current neutral `favicon.svg` locally | Browser tab, apple‑touch‑icon | Client | No (fallback: neutral favicon) | 17 | Pending |
| C‑21 | Reversed (white) logo for navy backgrounds | Not used; footer shows no logo | Footer / OG | Client | No | 16 | Not used |

## 2. Corporate content (About Us, Strategy, Sectors)

Source text: `docs/discovery/CONTENT_INVENTORY.md` §2 (verbatim from saudi-investment-group.com, 2026‑12‑08). All describe the **original Saudi Investment Group**, not a Malaysian entity.

| ID | Item (inventory id) | Claim risk | Draft treatment | Owner | Release blocker | OQ | Status |
|----|---------------------|-----------|-----------------|-------|-----------------|----|--------|
| C‑05 | About p1 (`home-about-p1`) — "leading global investment vehicle with assets under management…" | Superlative + AUM claim; may imply regulated activity | Verbatim, marked draft, attributed to Saudi Investment Group | Client + Counsel | **Yes** | 4, 5 | Draft |
| C‑06 | About p2 (`home-about-p2`) — "offers … investment strategies to investors…" | Could read as an investment offer in Malaysia (Capital Markets and Services Act 2007 context — counsel to advise) | Verbatim, marked draft | Client + Counsel | **Yes** | 4, 5 | Draft |
| C‑07 | About p3 (`home-about-p3`) — "Founded in 2014 … private equity … diversified asset management company" | 2014 / history belong to the Saudi entity | Verbatim, marked draft | Client | **Yes** | 5 | Draft |
| C‑08 | Strategy paragraph (`home-strategy-p`) | Low; contains typo "easily meltdown" | Verbatim, marked draft | Client | **Yes** (approve wording / copy‑edit) | 11 | Draft |
| C‑09 | Strategy list (`home-strategy-list`) — Healthcare "largest single segment of SIG's investment portfolio"; Real Estate | Portfolio claim | Verbatim, marked draft | Client | **Yes** | 5 | Draft |
| C‑10 | 12 investment sectors (`home-invest-in-sectors`) as applicable to Malaysia | Implies Malaysian activity in each sector | Verbatim list, marked draft, note "from original SIG site" | Client | **Yes** | 10 | Draft |
| C‑11 | Replacement sector icons (visual change) | None (design) | Proposed icons used | Client | No | — | Draft |
| C‑12 | Approved investment activities (what the Malaysian entity actually does) | Regulatory | Not stated | Client + Counsel | **Yes** (needed for meta description, JSON‑LD `description`) | 4 | Pending |
| C‑22 | Tagline "INVEST. IMPROVE. INNOVATE." | None (original identity) | Used | Client | No | — | Draft (original) |
| C‑23 | Approved corporate history (founding year, milestones) for any entity named on the site | Factual accuracy | Only as part of C‑07 draft | Client | **Yes** if shown | 5 | Pending |

## 3. Contact and location

| ID | Item | Draft treatment | Owner | Release blocker | OQ | Status |
|----|------|-----------------|-------|-----------------|----|--------|
| C‑13 | Show Saudi HQ address (Almurjan Tower, Prince Sultan Street, Jeddah 21352, KSA) clearly labelled as Saudi headquarters | Shown in footer, labelled "Headquarters, Kingdom of Saudi Arabia", marked draft | Client | **Yes** (approve or remove) | 7 | Draft |
| C‑14 | Contact email (info@sig.world vs info@saudiinvestmentgroup.com vs a Malaysian domain address) | Not shown | Client | No if omitted; **Yes** if shown | 8 | Pending |
| C‑15 | Malaysian office address, phone, email | **Not shown — must not be invented** | Client | **Yes** if any Malaysian contact is published | 7, 8 | Pending |
| C‑24 | Contact Us nav behaviour in Phase 1 (inactive vs in‑page link to footer) | Inactive | Client | No | 21 | Draft |

## 4. Legal and compliance

| ID | Item | Draft treatment | Owner | Release blocker | Status |
|----|------|-----------------|-------|-----------------|--------|
| C‑17 | Footer legal line ("information only, not an offer or solicitation") | Shown, marked draft | Counsel | **Yes** (approve wording or remove) | Draft |
| C‑18 | Privacy notice need for Phase 1 (no cookies, forms or analytics planned) | None | Counsel | No (advisable to confirm) | Pending |
| C‑25 | Regulatory/licensing statements | **None shown** — none may be added without counsel | Counsel | — | Not used |
| C‑26 | Third‑party company references (from executive bios) | Not on homepage | — | — | Not used |

## 5. Media rights

| ID | Item | Draft treatment | Owner | Release blocker | Status |
|----|------|-----------------|-------|-----------------|--------|
| C‑27 | Hero image licence | Local placeholder: neutral navy block or client‑owned image; no unlicensed downloads | Client / designer | **Yes** | Pending |
| C‑28 | Three card images licence | As above | Client / designer | **Yes** | Pending |
| C‑29 | Three media band images licence | As above | Client / designer | **Yes** | Pending |
| C‑30 | OG image composition (uses logo + licensed background) | Not created until C‑19 and a licensed background exist | Client / designer | **Yes** | Pending |
| C‑31 | Open Sans (SIL OFL 1.1) and Lucide icons (ISC) | Licences permit self‑hosting/copying with notice | Developer | No | Approved by licence terms (record notices) |
| C‑32 | Original site photos/videos (Riyadh tower, pen, glass globe, puzzle, businessman, leaves, hero globe) | **Not reused** unless the client confirms it holds the licence | Client | — | Not used |

## 6. SEO / metadata values (derived; approve after sections 1–3)

| ID | Item | Draft value (local only) | Depends on | Status |
|----|------|-------------------------|-----------|--------|
| M‑01 | `<title>` | `Saudi Investment Group Malaysia — Invest. Improve. Innovate.` | C‑01 | Draft |
| M‑02 | Meta description | `Saudi Investment Group Malaysia: [approved activity statement]. Invest. Improve. Innovate.` — placeholder until C‑04/C‑12 | C‑01, C‑04, C‑12 | Pending |
| M‑03 | OG / Twitter title and description | Same as M‑01/M‑02 | as above | Pending |
| M‑04 | JSON‑LD Organization fields | Only `name`, `url`, `logo` (draft) | C‑01, C‑02, C‑04, C‑19 | Draft |

## 7. Release gates (production = merge to `main`)

| Gate | Condition | How verified |
|------|-----------|--------------|
| G1 Content | Every *Release blocker* above is **Approved** or removed from the page | This matrix updated with date + approver |
| G2 Mechanical | `npm run build` (no draft flag) succeeds → no `data-content-status="draft"` rendered | Build log |
| G3 Entity accuracy | No Saudi address presented as Malaysian; no AUM/licence/registration claims without approval | Reviewer checklist |
| G4 Media rights | Licence or ownership recorded for every image file in `public/images/` | `IMAGE_REQUIREMENTS.md §6` register |
| G5 Quality | `ACCEPTANCE_CRITERIA.md` checks pass | Test report |
| G6 Deployment safety | Hostinger deploy branch confirmed; explicit approval to merge | Owner's written go‑ahead |

## 8. Approval record (to be filled)

| ID | Decision | Approved by | Date | Evidence (email/message link) |
|----|----------|-------------|------|-------------------------------|
| | | | | |
