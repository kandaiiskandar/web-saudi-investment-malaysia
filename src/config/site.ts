import type { Governed } from './types'
import { OWNER_APPROVAL_2026_12_09, OWNER_APPROVAL_2026_12_11_META } from './ownerApproval'

/** Canonical production origin (Phase 3 brief §3). Not a corporate claim; used for absolute URLs. */
export const SITE_ORIGIN = 'https://saudiinvestmentgroupmalaysia.com'
export const SITE_URL = `${SITE_ORIGIN}/`

export const LOCALE = { htmlLang: 'en-MY', ogLocale: 'en_MY' } as const
export const THEME_COLOR = '#1c2330'

/** C-01 — proposed display name. Pending client confirmation (OQ 3). */
export const displayName: Governed<string> = {
  value: 'SIG Malaysia',
  approval: {
    ...OWNER_APPROVAL_2026_12_11_META,
    matrixId: 'C-01',
    note: 'Organisation name in structured data, aligned with the working name "SIG Malaysia" (Rev 2 brief).',
  },
  source: 'SIG_Malaysia_Website_Brief_Rev2.pdf (working name); owner meta tags update 2026-12-11',
}

/** C-03 — short name used by the original site. */
export const shortName: Governed<string> = {
  value: 'SIG',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-03', note: 'Original wording; usage on the Malaysian domain not yet confirmed.' },
  source: 'discovery:home-intro-heading (saudi-investment-group.com, captured 2026-12-08)',
}

/** C-02 — Malaysian legal entity name / SSM number. Unknown; never rendered until approved. */
export const legalName: Governed<string | null> = {
  value: null,
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-02', note: 'Approved as left off the site: no legal entity name supplied; omitted from the page and JSON-LD.' },
  source: 'none — awaiting client',
}

/**
 * C-04 — relationship between the Malaysian entity and Saudi Investment Group.
 * Not rendered anywhere. Until approved, About Us is attributed to the original group.
 */
export const relationshipWording: Governed<string | null> = {
  value: null,
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-04', note: 'Approved as left off the site: no relationship statement is published.' },
  source: 'none — awaiting client and counsel',
}

/** C-16 — copyright holder shown in the footer. */
export const copyrightHolder: Governed<string> = {
  value: 'Saudi Investment Group Malaysia',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-16', note: 'Depends on C-01/C-02.' },
  source: 'Phase 2 draft (CONTENT_APPROVAL_MATRIX C-16)',
}

/** C-22 — original tagline, preserved exactly. */
export const tagline: Governed<string> = {
  value: 'INVEST. IMPROVE. INNOVATE.',
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-22', note: 'Original identity wording; reuse on the Malaysian domain to be confirmed with C-19.' },
  source: 'discovery:home-tagline (saudi-investment-group.com, captured 2026-12-08)',
}
