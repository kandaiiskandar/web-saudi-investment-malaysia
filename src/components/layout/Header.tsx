import { useCallback, useEffect, useRef, useState } from 'react'
import { getInTouch, headerNav } from '../../config/navigation'
import { logo } from '../../config/images'
import { workingName } from '../../data/homepage'
import { NavItem } from '../common/NavItem'
import { LanguageSwitch } from './LanguageSwitch'

const DRAWER_ID = 'mobile-menu'
const DESKTOP_QUERY = '(min-width: 1101px)'
const SOLID_AFTER = 60

/**
 * Fixed header modelled on the reference site (saudiinvestment.group):
 * transparent over the hero with a white logo and links, solid ivory once the page scrolls.
 * Desktop (> 1100 px): logo · six links · language selector · Get in Touch.
 * Mobile: a native <button> toggles a full-screen dark drawer (aria-expanded / aria-controls).
 * Escape closes and returns focus to the button; activating a link, clicking outside the header,
 * tabbing out of it, or widening to desktop also closes it. Without JavaScript the header is
 * solid and the drawer's list is shown in place.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > SOLID_AFTER)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const inside = (target: EventTarget | null) => !!headerRef.current && headerRef.current.contains(target as Node)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(true)
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!inside(event.target)) close(false)
    }
    const onFocusIn = (event: FocusEvent) => {
      if (!inside(event.target)) close(false)
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onDesktop = () => {
      if (desktop.matches) close(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('focusin', onFocusIn)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('focusin', onFocusIn)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open, close])

  const className = ['site-header', solid && !open ? 'site-header--solid' : '', open ? 'site-header--open' : ''].filter(Boolean).join(' ')

  return (
    <header ref={headerRef} className={className}>
      <div className="site-header__bar">
        <a className="site-header__logo" href="/">
          <img src={logo.path} width={logo.width} height={logo.height} alt={workingName.value} />
        </a>
        <nav className="site-nav" aria-label="Main">
          <ul className="site-nav__list">
            {headerNav.map((entry) => (
              <li key={entry.id}>
                <NavItem entry={entry} className="site-nav__link" />
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <LanguageSwitch />
          <NavItem entry={getInTouch} className="header-cta" />
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={DRAWER_ID}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="visually-hidden">Menu</span>
          </button>
        </div>
      </div>
      <div id={DRAWER_ID} className="mobile-drawer">
        <nav aria-label="Main (mobile)">
          <ul className="mobile-drawer__list">
            {headerNav.map((entry) => (
              <li key={entry.id}>
                <NavItem entry={entry} className="mobile-drawer__link" onNavigate={() => close(false)} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer__foot">
          <LanguageSwitch variant="row" />
          <NavItem entry={getInTouch} className="mobile-drawer__cta" onNavigate={() => close(false)} />
        </div>
      </div>
    </header>
  )
}
