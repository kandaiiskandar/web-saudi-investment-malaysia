/**
 * Shared content-governance types.
 *
 * Every corporate fact, claim, contact detail, metadata value and media asset that the
 * homepage renders is wrapped in `Governed<T>` with an explicit `Approval`. The release
 * validator (src/release/validateApprovals.ts) reads these objects directly; a missing,
 * unknown, draft or pending status — or an "approved" status without approver, date and
 * evidence — blocks the production build (Amendment A).
 */

/** Only `approved` (with full evidence) is release-eligible. */
export type ApprovalStatus = 'approved' | 'draft' | 'pending' | 'unknown'

export interface Approval {
  status: ApprovalStatus
  /** Row in docs/planning/CONTENT_APPROVAL_MATRIX.md, e.g. "C-01". */
  matrixId: string
  /** Required when status is 'approved': person or role who approved. */
  approvedBy?: string
  /** Required when status is 'approved': ISO date (YYYY-MM-DD). */
  approvedOn?: string
  /** Required when status is 'approved': where the approval is recorded (email, message link, document). */
  evidence?: string
  /** Free-text note for reviewers (not rendered). */
  note?: string
}

/** A value plus its approval and provenance. */
export interface Governed<T> {
  value: T
  approval: Approval
  /** Provenance, e.g. "discovery:home-about-p1 (saudi-investment-group.com, captured 2026-12-08)". */
  source: string
}

/** Release categories that must all be represented in the release manifest. */
export type ReleaseCategory =
  | 'corporate-display-name'
  | 'corporate-identity-relationship'
  | 'about-us'
  | 'investment-strategy'
  | 'investment-sectors'
  | 'contact-information'
  | 'copyright-holder'
  | 'metadata-claims'
  | 'logo'
  | 'media-rights'

export const REQUIRED_RELEASE_CATEGORIES: readonly ReleaseCategory[] = [
  'corporate-display-name',
  'corporate-identity-relationship',
  'about-us',
  'investment-strategy',
  'investment-sectors',
  'contact-information',
  'copyright-holder',
  'metadata-claims',
  'logo',
  'media-rights',
]

/** Navigation target. `planned` targets render as inactive text, never as links. */
export type NavTarget =
  | { kind: 'page'; href: `/${string}`; status: 'live' | 'planned' }
  | { kind: 'anchor'; href: `#${string}`; status: 'live' }

export interface NavEntry {
  id: string
  /** Exact label (original wording); uppercase styling is applied by CSS. */
  label: string
  target: NavTarget
}

/** Status attribute written into the HTML so the secondary (rendered HTML) check can find it. */
export function contentStatusAttr(approval: Approval): { 'data-content-status': ApprovalStatus } {
  return { 'data-content-status': approval.status }
}

export function isApproved(approval: Approval | undefined): boolean {
  return approval?.status === 'approved'
}
