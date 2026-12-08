import { useEffect, useState } from 'react'
import { footerNavGroups } from '../../config/navigation'
import { copyrightHolder } from '../../config/site'
import { saudiHeadquarters } from '../../data/contact'
import { NavItem } from '../common/NavItem'
import { DraftMarker } from '../common/DraftMarker'

/**
 * Copyright year (Amendment D): server and client both start from the build year
 * (__BUILD_YEAR__, identical in both bundles), so hydration always matches. After
 * hydration a normal state update moves it to the visitor's current year if a new
 * year has begun since the last build. No DOM writes, no suppressHydrationWarning.
 */
function useCopyrightYear(): number {
  const [year, setYear] = useState<number>(__BUILD_YEAR__)
  useEffect(() => {
    const current = new Date().getFullYear()
    if (current > __BUILD_YEAR__) setYear(current)
  }, [])
  return year
}

export function Footer() {
  const year = useCopyrightYear()
  const hq = saudiHeadquarters

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        {footerNavGroups.map((group) => (
          <section key={group.id} className="footer-group" aria-labelledby={`footer-${group.id}`}>
            <h2 id={`footer-${group.id}`} className="footer-group__heading">
              {group.heading}
            </h2>
            <ul className="footer-group__list">
              {group.items.map((item) => (
                <li key={item.id}>
                  <NavItem entry={item} className="footer-link" />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="footer-group" aria-labelledby="footer-address" data-content-status={hq.approval.status}>
          <h2 id="footer-address" className="footer-group__heading">
            Corporate Address
          </h2>
          <p className="footer-address__label">{hq.value.label}</p>
          <address className="footer-address">
            {hq.value.lines.map((line) => (
              <span key={line} className="footer-address__line">
                {line}
              </span>
            ))}
          </address>
          <DraftMarker approvals={[hq.approval]} inline>
            Saudi headquarters shown for review only — not a Malaysian office.
          </DraftMarker>
        </section>
      </div>
      <div className="site-footer__bar">
        <div className="container">
          <p className="site-footer__copyright" data-content-status={copyrightHolder.approval.status}>
            © {year} {copyrightHolder.value}. All rights reserved.{' '}
            <DraftMarker approvals={[copyrightHolder.approval]} inline>
              Copyright holder pending.
            </DraftMarker>
          </p>
        </div>
      </div>
    </footer>
  )
}
