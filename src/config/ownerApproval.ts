import type { Approval } from './types'

/**
 * Written approval by the project owner of every remaining governed item "as it currently
 * stands" — project chat, 2026-12-09 MYT, in reply to the list of 20 open release items.
 * Items with no value (Malaysian legal name, relationship wording, Malaysian contacts) are
 * approved as left off the site: they render nothing and are omitted from JSON-LD.
 */
export const OWNER_APPROVAL_2026_12_09 = {
  status: 'approved',
  approvedBy: 'iskandar (project owner)',
  approvedOn: '2026-12-09',
  evidence: 'Project chat message cmsg_012NsDaF7nBePnrArMAqLDBmJnGMdboMCDcQuMeTt2U5W1: "approve all" (2026-12-08T17:53:24Z), replying to the list of 20 open release items',
} as const satisfies Omit<Approval, 'matrixId'>

/**
 * Owner approval of the Rev 2 homepage items still open on 2026-12-11 (homepage copy H-01–H-06,
 * page title M-01, description M-02, favicon C-20), given in the project chat as "approve all".
 * Brief §1.3 also names Sheikh as approver of the name, logo treatment and homepage; that sign-off
 * is the owner's to obtain and is not separately recorded here.
 */
export const OWNER_APPROVAL_2026_12_11 = {
  status: 'approved',
  approvedBy: 'iskandar (project owner)',
  approvedOn: '2026-12-11',
  evidence:
    'Project chat message cmsg_012NsDaF7nBePnrArMAqLDBmFAogmZ4PJUUrxdsrXGYcwx: "approve all" (2026-12-11T11:29:18Z), after the favicon approval request and the question whether to merge PR 5',
} as const satisfies Omit<Approval, 'matrixId'>

/** Owner approval to copy the group website's homepage photos (hero rotation + About image). */
export const OWNER_APPROVAL_2026_12_11_PHOTOS = {
  status: 'approved',
  approvedBy: 'iskandar (project owner)',
  approvedOn: '2026-12-11',
  evidence:
    'Project chat message cmsg_012NsDaF7nBePnrArMAqLDBmKsGAwQvPBxUpKX1pd2acRf: "i approve all" (2026-12-11T11:33:03Z), answering whether to copy the Riyadh photos from saudiinvestment.group',
} as const satisfies Omit<Approval, 'matrixId'>

/** Owner approval of the homepage meta tags update (title, description, logo-only share image). */
export const OWNER_APPROVAL_2026_12_11_META = {
  status: 'approved',
  approvedBy: 'iskandar (project owner)',
  approvedOn: '2026-12-11',
  evidence:
    'Project chat messages cmsg_012NsDaF7nBePnrArMAqLDBm5DTFEpBzAm8QWU2RaMZBPX (title and description wording, logo-only share like saudiinvestment.group) and cmsg_012NsDaF7nBePnrArMAqLDBm8tyg15n837g6HHa6CyPaJj ("ok, create a new branch to update it and open a PR"), 2026-12-11',
} as const satisfies Omit<Approval, 'matrixId'>
