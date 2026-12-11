import { useEffect, useId, useRef, useState } from 'react'

/**
 * English / العربية selector (brief §1.1). Only the English master copy exists, so Arabic is
 * shown but not selectable until the reviewed Arabic edition (and its RTL layout) is ready.
 * variant 'dropdown' = header button + menu; 'row' = the two buttons side by side (mobile drawer).
 */
const ARABIC_NOTE = 'Arabic edition in preparation'

export function LanguageSwitch({ variant = 'dropdown' }: { variant?: 'dropdown' | 'row' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const options = (itemClass: string) => (
    <>
      <button type="button" className={`${itemClass} ${itemClass}--active`} aria-pressed="true" lang="en" onClick={() => setOpen(false)}>
        English
      </button>
      <button type="button" className={itemClass} lang="ar" dir="rtl" aria-disabled="true" title={ARABIC_NOTE}>
        العربية<span className="visually-hidden"> ({ARABIC_NOTE})</span>
      </button>
    </>
  )

  if (variant === 'row') return <div className="lang-row">{options('lang-row__btn')}</div>

  return (
    <div ref={ref} className={open ? 'lang-drop lang-drop--open' : 'lang-drop'}>
      <button type="button" className="lang-drop__btn" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((v) => !v)}>
        <span>EN</span>
        <span className="visually-hidden">, change language</span>
        <span className="lang-drop__arrow" aria-hidden="true">
          ▾
        </span>
      </button>
      <div id={menuId} className="lang-drop__menu">
        {options('lang-drop__item')}
      </div>
    </div>
  )
}
