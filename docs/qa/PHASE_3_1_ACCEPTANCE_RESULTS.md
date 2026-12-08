# Acceptance Results — Phase 3.1

**Date:** 2026-12-09 · Criteria: `docs/planning/ACCEPTANCE_CRITERIA.md §8` (P1–P8) and the Phase 3.1 brief §30. Evidence: `PHASE_3_1_TEST_REPORT.md`.

## Phase 3.1 criteria

| ID | Criterion | Status | Evidence |
|----|-----------|--------|----------|
| P1 | Images audited before integration | **Verified** | `docs/assets/IMAGE_AUDIT.md` (format, MIME, size, content, artefacts, watermark, provenance for 01–08) |
| P2 | All placeholders replaced, none shipped | **Verified** | `public/images/placeholders/` removed (moved to `docs/assets/superseded-placeholders/`); 0 `data-placeholder` in output |
| P3 | No upscaling; AVIF + WebP + JPEG; within size targets | **Verified** with one note | Script refuses widths above the crop. Every normally served file meets its target; WebP 1536 growth banner is 132 KB vs ≈ 120 KB goal (AVIF 69 KB is what Chrome serves) |
| P4 | Logo unmodified, +17 %, ratio intact | **Verified** | Same file and hash; 218 × 56 / 163 × 42; ratio 3.889 at 8 widths |
| P5 | Hero preload matches, single download | **Verified** | One hero request on mobile and desktop |
| P6 | About / Strategy share one column, 65–80 chars | **Verified** | Same left/width at 8 widths; 77–79 chars per line from 768 px up |
| P7 | Review mode draft-only | **Verified** | test:gate C27/C28; DOM checks |
| P8 | Unverified rights block release | **Verified** | test:gate A16–A18; `npm run build` exit 1 |

## Brief §30 completion boundary

| Item | Status |
|------|--------|
| All suitable supplied images integrated | Implemented + Verified (8/8; 05 integrated with a resolution caveat) |
| Placeholders replaced | Verified |
| Variants optimized | Verified |
| Homepage visually refined | Implemented; visually checked in screenshots. Owner review **Pending** |
| Social image prepared | Implemented (draft); platform previews **Not Tested** |
| Responsive verification | Verified at 320–1920 px (Chrome) |
| Performance measured | Verified (browser APIs); Lighthouse **Not Tested** |
| Regression tests | Verified (53/53, builds as expected) |
| Report delivered | `docs/implementation/PHASE_3_1_REPORT.md` |
| Ready for local visual review | Yes |

## Earlier Build criteria affected by this phase

| ID | Status after Phase 3.1 |
|----|------------------------|
| B6 logo unmodified, 3.89:1 | Verified (larger display, same file). Master still missing (R4) |
| B9 colours / no gradients / square corners | Verified on the website. The social image uses a navy shade gradient inside the picture only |
| B10 no third-party requests | Verified (0) |
| B11 cards 3 columns / stacked | Verified (3 from 720 px, 1 below) |
| B13 static media bands | Verified |
| B20 no hydration warnings | Verified |
| B29 alt text policy | Verified (hero now descriptive) |
| B32 reduced motion | Card zoom uses a transition, which the global reduced-motion rule shortens to ≈ 0 s (rule unchanged from Phase 3) |
| B34 Lighthouse | **Not Tested** |
| B35 hero LCP, preloaded, others lazy | Verified |
| B36 width/height, CLS < 0.1 | Verified (CLS 0; now also enforced by the HTML check) |
| B37 image budgets | Verified (79 KB mobile, 241 KB desktop after full scroll) |
| B42 OG image 1200 × 630 ≤ 300 KB, absolute HTTPS | Verified (219.2 KB) |

## Release criteria (unchanged)

R1–R7 remain **Pending**. In particular R3 (media rights register complete) is now the main image blocker: the files exist, but no licence or creator is recorded for any of them.
