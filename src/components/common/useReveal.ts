import { useEffect } from 'react'

/**
 * Scroll-reveal like the reference site: elements marked data-reveal fade up (or in from the
 * left) the first time they enter the viewport. Runs only in the browser after hydration and
 * not at all for prefers-reduced-motion, so SSR / no-JS output is fully visible. Writes only a
 * data-revealed attribute React does not manage, so re-renders never undo it.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    const vh = window.innerHeight
    // Anything already on screen stays as it is (no flash); only content below the fold animates.
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.setAttribute('data-revealed', '')
    })
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-revealed', '')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    items.filter((el) => !el.hasAttribute('data-revealed')).forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
