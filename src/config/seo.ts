import type { Governed } from './types'
import { OWNER_APPROVAL_2026_12_09, OWNER_APPROVAL_2026_12_11_META } from './ownerApproval'

/**
 * Page metadata — the single source of truth for <title>, description, Open Graph,
 * X/Twitter Card and JSON-LD (Amendment B). Rendered into the HTML <head> at build time
 * by src/head/renderHead.ts; index.html contains only the <!--app-head--> placeholder.
 */

/** M-01 — homepage title (owner's wording, 2026-12-11). Also used for og:title and twitter:title. */
export const pageTitle: Governed<string> = {
  value: 'Supporting Saudi Investment Group in Malaysia',
  approval: { ...OWNER_APPROVAL_2026_12_11_META, matrixId: 'M-01', note: 'Owner-supplied title (the hero heading).' },
  source: 'Owner message 2026-12-11; hero heading in SIG_Malaysia_Website_Brief_Rev2.pdf §2.1',
}

/** M-02 — homepage description (owner's wording: the hero intro). Also used for og/twitter. */
export const pageDescription: Governed<string> = {
  value:
    'We help Saudi Investment Group understand Malaysian opportunities. We meet local businesses, gather the facts behind their proposals and coordinate the next steps when SIG wishes to take a closer look.',
  approval: { ...OWNER_APPROVAL_2026_12_11_META, matrixId: 'M-02', note: 'Owner-supplied description (the hero intro, verbatim).' },
  source: 'Owner message 2026-12-11; hero intro in SIG_Malaysia_Website_Brief_Rev2.pdf §2.1',
}

/** M-03 — social image alt: the share image is the group logo on its own. */
export const socialImageAlt: Governed<string> = {
  value: 'Saudi Investment Group logo',
  approval: { ...OWNER_APPROVAL_2026_12_11_META, matrixId: 'M-03', note: 'Describes the logo-only share image.' },
  source: 'public/images/social/og-logo.jpg',
}

/** M-04 — the structured-data graph as a whole (fields are emitted per their own approvals). */
export const structuredDataApproval: Governed<null> = {
  value: null,
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'M-04', note: 'Organization/WebSite/WebPage graph; only name/url/logo emitted in drafts.' },
  source: 'SEO_AEO_GEO_SPECIFICATION.md §5',
}
