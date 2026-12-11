import type { ReactNode } from 'react'
import type { NavEntry } from '../../config/types'

interface NavItemProps {
  entry: NavEntry
  current?: boolean
  className?: string
  onNavigate?: () => void
  /** Extra content after the label, e.g. a decorative arrow icon. */
  children?: ReactNode
}

/**
 * One rule for every navigation target (no dead links):
 *   live page / anchor → <a href>
 *   planned page       → plain, non-focusable text + visually hidden ", coming soon"
 * Never renders href="#", javascript: URLs or links to the original domain.
 */
export function NavItem({ entry, current = false, className = 'nav-item', onNavigate, children }: NavItemProps) {
  const { target, label } = entry
  if (target.status === 'live') {
    return (
      <a className={className} href={target.href} aria-current={current ? 'page' : undefined} onClick={onNavigate}>
        {label}
        {children}
      </a>
    )
  }
  return (
    <span className={`${className} ${className}--inactive`} data-nav-status="planned">
      {label}
      {children}
      <span className="visually-hidden">, coming soon</span>
    </span>
  )
}
