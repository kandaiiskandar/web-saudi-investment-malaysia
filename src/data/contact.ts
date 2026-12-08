import type { Governed } from '../config/types'
import { OWNER_APPROVAL_2026_12_09 } from '../config/ownerApproval'

export interface PostalAddress {
  /** Visible label — must make clear this is the Saudi headquarters, never a Malaysian office. */
  label: string
  lines: string[]
}

/**
 * C-13 — original Saudi headquarters address, shown for local review only and clearly
 * labelled as Saudi headquarters. "P.O.Box" (no number on the source) and the email
 * (C-14, two conflicting addresses on the source) are intentionally omitted.
 */
export const saudiHeadquarters: Governed<PostalAddress> = {
  value: {
    label: 'Saudi Investment Group — Headquarters, Kingdom of Saudi Arabia',
    lines: ['Almurjan Tower', 'Prince Sultan Street', 'Jeddah 21352', 'Kingdom of Saudi Arabia'],
  },
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-13', note: 'Show (labelled as Saudi HQ) or remove — client decision (OQ 7).' },
  source: 'discovery:home-footer-address (saudi-investment-group.com, captured 2026-12-08)',
}

/** C-15 — Malaysian address / phone / email. Unknown; must not be invented. Not rendered. */
export const malaysianContact: Governed<null> = {
  value: null,
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-15', note: 'Approved as left off the site: no Malaysian contact details exist, so nothing is rendered.' },
  source: 'none — awaiting client',
}
