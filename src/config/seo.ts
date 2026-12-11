import type { Governed } from './types'
import { OWNER_APPROVAL_2026_12_09, OWNER_APPROVAL_2026_12_11 } from './ownerApproval'

/**
 * Page metadata — the single source of truth for <title>, description, Open Graph,
 * X/Twitter Card and JSON-LD (Amendment B). Rendered into the HTML <head> at build time
 * by src/head/renderHead.ts; index.html contains only the <!--app-head--> placeholder.
 */

/**
 * M-01 — Rev 2 (2026-12-11): working name + the brief's hero heading (§1.3, §2.1).
 * Pending with the rest of the Rev 2 homepage (Sheikh approval, brief §1.3).
 */
export const pageTitle: Governed<string> = {
  value: 'SIG Malaysia | Supporting Saudi Investment Group in Malaysia',
  approval: { ...OWNER_APPROVAL_2026_12_11, matrixId: 'M-01', note: 'Rev 2: working name + hero heading from the brief; awaiting homepage approval.' },
  source: 'SIG_Malaysia_Website_Brief_Rev2.pdf §1.3 + §2.1',
}

/** M-02 — Rev 2: the brief's footer standing description, verbatim (§6.3). */
export const pageDescription: Governed<string> = {
  value:
    'SIG Malaysia supports Saudi Investment Group through local research, project introductions and coordination with Malaysian partners.',
  approval: { ...OWNER_APPROVAL_2026_12_11, matrixId: 'M-02', note: 'Rev 2: standing description from the brief §6.3; awaiting homepage approval.' },
  source: 'SIG_Malaysia_Website_Brief_Rev2.pdf §6.3',
}

/** M-03 — social title/description reuse M-01/M-02; image alt below. */
export const socialImageAlt: Governed<string> = {
  value: 'Saudi Investment Group logo with the name Saudi Investment Group Malaysia, the tagline Invest. Improve. Innovate. and a network globe on navy blue',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'M-03', note: 'Describes the final OG image; depends on C-01 and C-30.' },
  source: 'SOCIAL_SHARING_SPECIFICATION.md §1',
}

/** M-04 — the structured-data graph as a whole (fields are emitted per their own approvals). */
export const structuredDataApproval: Governed<null> = {
  value: null,
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'M-04', note: 'Organization/WebSite/WebPage graph; only name/url/logo emitted in drafts.' },
  source: 'SEO_AEO_GEO_SPECIFICATION.md §5',
}
