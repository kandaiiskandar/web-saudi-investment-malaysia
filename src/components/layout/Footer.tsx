import { useEffect, useState } from 'react'
import { footerNav } from '../../config/navigation'
import { logo } from '../../config/images'
import { contentStatusAttr } from '../../config/types'
import { footerDescription, GROUP_SITE, workingName } from '../../data/homepage'
import { NavItem } from '../common/NavItem'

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

/** Dark footer in the reference layout (brief §6.3): logo + standing description, page links, group site. */
export function Footer() {
  const year = useCopyrightYear()
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <img src={logo.path} width={logo.width} height={logo.height} alt={workingName.value} loading="lazy" />
          <p {...contentStatusAttr(footerDescription.approval)}>{footerDescription.value}</p>
        </div>
        <section className="site-footer__col" aria-labelledby="footer-pages">
          <h2 id="footer-pages" className="site-footer__heading">
            {workingName.value}
          </h2>
          <ul>
            {footerNav.map((entry) => (
              <li key={entry.id}>
                <NavItem entry={entry} className="site-footer__link" />
              </li>
            ))}
            <li>
              <a className="site-footer__link" href={GROUP_SITE.href} rel="noopener">
                {GROUP_SITE.label}
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div className="site-footer__bar">
        <p {...contentStatusAttr(workingName.approval)}>
          © {year} {workingName.value}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
