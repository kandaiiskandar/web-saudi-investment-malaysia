import { useCallback, useEffect, useRef, useState } from 'react'
import { headerNav } from '../../config/navigation'
import { displayName } from '../../config/site'
import { logo } from '../../config/images'
import { NavItem } from '../common/NavItem'

const MENU_ID = 'site-menu'
const DESKTOP_QUERY = '(min-width: 1024px)'

/**
 * Sticky corporate header with disclosure navigation (Amendment C):
 * - one list of links for all widths; below 1024 px a native <button> toggles it
 *   (aria-expanded / aria-controls). Not a modal: no focus trap, no scroll lock.
 * - Escape closes and returns focus to the button; activating a link, clicking outside,
 *   tabbing out of the navigation, or widening to desktop also closes it.
 * - Without JavaScript the toggle is hidden by CSS and the list is shown in full.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(true)
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) close(false)
    }
    const onFocusIn = (event: FocusEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) close(false)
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

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__logo" href="/">
          <img src={logo.path} width={logo.width} height={logo.height} alt={displayName.value} />
        </a>
        <nav ref={navRef} className={open ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main">
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="menu-toggle__label">Menu</span>
          </button>
          <ul id={MENU_ID} className="site-nav__list">
            {headerNav.map((entry) => (
              <li key={entry.id} className="site-nav__item">
                <NavItem entry={entry} current={entry.id === 'home'} className="site-nav__link" onNavigate={() => close(false)} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
