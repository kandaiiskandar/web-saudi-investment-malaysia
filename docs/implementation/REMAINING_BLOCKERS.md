# Remaining Production Release Blockers

**Date:** 2026-12-09 (updated after owner approval) · **Production build status:** **passes.** `npm run build` reports "approvals: all 28 governed items approved" and writes `dist/`.

> **Update 2026-12-09: all items cleared.** The project owner (iskandar) approved the 20 remaining items as they stand (project chat "approve all", message `cmsg_012NsDaF7nBePnrArMAqLDBmJnGMdboMCDcQuMeTt2U5W1`). The shared record is `src/config/ownerApproval.ts`. Three items have no content and were approved **as left off the site**: C-02 legal entity name (no `legalName` on the page or in JSON-LD), C-04 relationship statement (none published), C-15 Malaysian contact details (nothing rendered). The only wording change is the meta description (M-02), which was a draft placeholder and is now `Saudi Investment Group Malaysia. Invest. Improve. Innovate.` (approved name + tagline only). The logo (C-19) and favicon (C-20) are approved using the 350 × 90 reference file; a higher-resolution master is still recommended. The tables below are kept as the historical list of what was open.

_Historical status before the update:_ blocked; `npm run build` stopped with "20 governed item(s) are not approved".

Nothing below has been marked approved. Each item clears only when the client, or counsel where noted, confirms it in writing and the typed record is updated with approver, date and evidence. The matrix IDs refer to `docs/planning/CONTENT_APPROVAL_MATRIX.md`.

## 1. Client / counsel information (content)

| # | Blocker | IDs | Code location to update after approval | Owner |
|---|---------|-----|-----------------------------------------|-------|
| 1 | Confirmed display name (H1, title, logo alt, OG site name, JSON-LD name, copyright) | C-01, M-01 | `src/config/site.ts` `displayName`, `src/config/seo.ts` `pageTitle` | Client |
| 2 | Malaysian legal entity name / SSM number, or written confirmation that no separate entity exists | C-02 | `site.ts` `legalName` | Client |
| 3 | Saudi–Malaysia relationship wording (branch / subsidiary / affiliate / representative / licensee) | C-04 | `site.ts` `relationshipWording` | Client + counsel |
| 4 | About Us paragraphs 1–3: superlative and AUM claim, investment-strategy offer, founding year 2014 (Saudi entity) | C-05, C-06, C-07 | `src/data/company.ts` `aboutUs` | Client + counsel |
| 5 | Investment Strategy text (incl. "easily meltdown" copy-edit decision) and portfolio claim in the list | C-08, C-09 | `company.ts` `investmentStrategy` | Client |
| 6 | Which of the 12 sectors apply to Malaysia; sign-off on replacement icons | C-10, C-11 | `src/data/investmentSectors.ts` | Client |
| 7 | Whether global AUM / portfolio claims may be used at all on the Malaysian domain | C-05, C-09 | as above | Client + counsel |
| 8 | Show the Saudi HQ in the footer (labelled as Saudi HQ) or remove it | C-13 | `src/data/contact.ts` `saudiHeadquarters` | Client |
| 9 | Malaysian contact details (address / phone / email), or confirmation that none are published | C-14, C-15 | `contact.ts` `malaysianContact` (not rendered today) | Client |
| 10 | Copyright holder | C-16 | `site.ts` `copyrightHolder` | Client |
| 11 | Use of "SIG" and the tagline on the Malaysian domain | C-03, C-22 | `site.ts` `shortName`, `tagline` | Client |
| 12 | Approved activity statement → meta / social description and JSON-LD description | C-12, M-02, M-03 | `seo.ts` `pageDescription`, `socialImageAlt` | Client + counsel |
| 13 | Structured-data graph sign-off | M-04 | `seo.ts` `structuredDataApproval` | Client |

## 2. Brand and media

| # | Blocker | IDs | Notes |
|---|---------|-----|-------|
| 14 | **Logo master file** (SVG/AI/EPS or PNG ≥ 1400 px) plus written usage confirmation | C-19 | Not in the repository. The 350 × 90 reference PNG is used locally only |
| 15 | Favicon (emblem crop) | C-20 | Phase 3.1: emblem crop from the reference logo in use (32/48 px PNG); needs approval and ideally the master |
| 16 | ~~Hero image rights~~ | C-27 | **Cleared 2026-12-09**: approved by the owner in writing (project chat) |
| 17 | ~~Card image rights~~ | C-28 | **Cleared 2026-12-09** (owner). 02 still shows a Riyadh landmark: content choice, not a blocker |
| 18 | ~~Banner image rights~~ | C-29 | **Cleared 2026-12-09** (owner). 05 remains low resolution (quality, not a blocker) |
| 19 | Social image | C-30 | Image rights **cleared 2026-12-09** (owner). The name, tagline and logo inside it still depend on C-01, C-22, C-19 |

## 3. Owner / hosting decisions

| # | Item | Status |
|---|------|--------|
| 20 | Hostinger deploy branch and build Node version (hPanel) | Unverified. The README in `main` says Hostinger's Git feature does **not** run `npm run build`; project memory says auto-deploy from GitHub. Confirm before any push |
| 21 | Whether to apply the hosting proposals (`docs/implementation/hosting/`) | Proposed, untested on Hostinger |
| 22 | Footer legal line wording (C-17) and privacy-notice need (C-18) | Not rendered; counsel |
| 23 | AI crawler policy (D-19) | Default allow, client decision |
| 24 | Explicit written approval to commit, push, open a PR and merge | Not given; nothing committed |

## 4. Post-release checks that cannot be done locally

HTTPS and non-www redirects, security headers, 404 behaviour, social previews on WhatsApp, Facebook, LinkedIn, Telegram and X, Search Console / Bing submission, and Lighthouse on the real host. All are **Not Tested**.
