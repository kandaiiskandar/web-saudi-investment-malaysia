import type { Approval } from '../../config/types'

interface DraftMarkerProps {
  approvals: Approval[]
  children: string
  inline?: boolean
}

/**
 * Visible review marker for content that is not approved. Renders nothing once every
 * approval it covers is 'approved'. Carries data-content-status so the rendered-HTML
 * check (secondary safeguard) can also detect unapproved content.
 */
export function DraftMarker({ approvals, children, inline = false }: DraftMarkerProps) {
  const open = approvals.filter((a) => a.status !== 'approved')
  if (open.length === 0) return null
  const ids = [...new Set(open.map((a) => a.matrixId))].join(', ')
  const status = open.some((a) => a.status === 'pending') ? 'pending' : open[0].status
  const Tag = inline ? 'span' : 'p'
  return (
    <Tag className={inline ? 'draft-marker draft-marker--inline' : 'draft-marker'} data-content-status={status}>
      <span className="draft-marker__tag">Draft</span> {children} <span className="draft-marker__ids">({ids})</span>
    </Tag>
  )
}
