import type { Governed } from './types'
import { OWNER_APPROVAL_2026_12_09 } from './ownerApproval'

/**
 * Page metadata — the single source of truth for <title>, description, Open Graph,
 * X/Twitter Card and JSON-LD (Amendment B). Rendered into the HTML <head> at build time
 * by src/head/renderHead.ts; index.html contains only the <!--app-head--> placeholder.
 */

/** M-01 — depends on C-01. */
export const pageTitle: Governed<string> = {
  value: 'Saudi Investment Group Malaysia — Invest. Improve. Innovate.',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'M-01', note: 'Depends on display name C-01.' },
  source: 'CONTENT_APPROVAL_MATRIX.md M-01',
}

/**
 * M-02 — cannot be finalised until the relationship (C-04) and activities (C-12) are approved.
 * The draft text deliberately makes no corporate claim.
 */
export const pageDescription: Governed<string> = {
  value:
    // Built only from already-approved wording (display name C-01 + tagline C-22); no new claim.
    'Saudi Investment Group Malaysia. Invest. Improve. Innovate.',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'M-02', note: 'Approved 2026-12-09. Draft text ("Draft homepage … pending") replaced by name + tagline so production does not publish the word Draft.' },
  source: 'Display name (C-01) + tagline (C-22); no corporate claim',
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
