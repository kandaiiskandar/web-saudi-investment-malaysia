import { REQUIRED_RELEASE_CATEGORIES } from '../config/types'

/**
 * Release-gate validator (Amendment A).
 *
 * Input is treated as untrusted `unknown` so the same function can be exercised with
 * synthetic JSON fixtures (scripts/test-release-gate.mjs) without touching real content.
 *
 * An item passes only when ALL hold:
 *   - it has an `approval` object;
 *   - `approval.status` is exactly 'approved' (missing / unknown / draft / pending all fail);
 *   - `approvedBy`, `approvedOn` (YYYY-MM-DD) and `evidence` are non-empty.
 * The manifest also fails when any required category has no items.
 */

export interface ApprovalProblem {
  id: string
  category: string
  label: string
  status: string
  reason: string
}

export interface ApprovalReport {
  ok: boolean
  checked: number
  problems: ApprovalProblem[]
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const nonEmpty = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

export function validateApprovals(manifest: unknown): ApprovalReport {
  const problems: ApprovalProblem[] = []
  if (!Array.isArray(manifest)) {
    return { ok: false, checked: 0, problems: [{ id: '(manifest)', category: '-', label: 'Release manifest', status: 'missing', reason: 'manifest is not an array' }] }
  }

  const seenCategories = new Set<string>()
  manifest.forEach((raw, index) => {
    const item = isRecord(raw) ? raw : {}
    const id = nonEmpty(item.id) ? item.id : `(item ${index})`
    const category = nonEmpty(item.category) ? item.category : '(none)'
    const label = nonEmpty(item.label) ? item.label : id
    seenCategories.add(category)
    const fail = (status: string, reason: string) => problems.push({ id, category, label, status, reason })

    if (!REQUIRED_RELEASE_CATEGORIES.includes(category as never)) {
      fail('-', `unknown release category "${category}"`)
    }
    const approval = item.approval
    if (!isRecord(approval)) return fail('missing', 'no approval record (missing status is never treated as approved)')
    const status = approval.status
    if (status === undefined || status === null || status === '') return fail('missing', 'approval status missing')
    if (status !== 'approved') {
      const known = ['draft', 'pending', 'unknown'].includes(String(status))
      return fail(String(status), known ? `status is "${String(status)}"` : `unrecognised status "${String(status)}"`)
    }
    if (!nonEmpty(approval.approvedBy)) return fail('approved', 'approved without approvedBy')
    if (!nonEmpty(approval.approvedOn) || !ISO_DATE.test(approval.approvedOn)) return fail('approved', 'approved without a valid approvedOn date (YYYY-MM-DD)')
    if (!nonEmpty(approval.evidence)) return fail('approved', 'approved without evidence reference')
  })

  for (const category of REQUIRED_RELEASE_CATEGORIES) {
    if (!seenCategories.has(category)) {
      problems.push({ id: `(category ${category})`, category, label: category, status: 'missing', reason: 'required category has no items in the release manifest' })
    }
  }

  return { ok: problems.length === 0, checked: manifest.length, problems }
}
