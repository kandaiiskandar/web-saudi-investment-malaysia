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
