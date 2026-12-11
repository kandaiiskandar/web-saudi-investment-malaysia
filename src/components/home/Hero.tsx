import { useEffect, useState } from 'react'
import { heroSlides } from '../../config/images'
import { contentStatusAttr } from '../../config/types'
import { toContactSection, toOurWork } from '../../config/navigation'
import { hero } from '../../data/homepage'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { NavItem } from '../common/NavItem'
import { ArrowIcon } from '../common/ArrowIcon'

const SLIDE_MS = 6000

/**
 * Full-viewport hero modelled on the reference (saudiinvestment.group): background photos that
 * cross-fade every 6 s with a slow zoom, dark gradient, eyebrow, title, intro, two buttons,
 * slide markers with a progress bar, and a "Scroll" cue on desktop.
 * Rotation is off for visitors who ask for reduced motion, and pauses while the page is hidden.
 * Server render and first client render both show slide 1, so hydration always matches.
 */
export function Hero() {
  const h = hero.value
  const [active, setActive] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [rotating, setRotating] = useState(false)
  const count = heroSlides.length

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    setRotating(count > 1 && !reduce.matches)
  }, [count])

  useEffect(() => {
    if (!rotating) return
    const id = window.setTimeout(() => {
      if (document.visibilityState === 'visible') setActive((i) => (i + 1) % count)
      setCycle((c) => c + 1)
    }, SLIDE_MS)
    return () => window.clearTimeout(id)
  }, [rotating, active, cycle, count])

  const show = (i: number) => {
    setActive(i)
    setCycle((c) => c + 1)
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" {...contentStatusAttr(hero.approval)}>
      {heroSlides.map((slide, i) => (
        <div key={slide.id} className={i === active ? 'hero__media hero__media--active' : 'hero__media'} aria-hidden={i === active ? undefined : true}>
          <ResponsiveImage image={slide} sizes="100vw" priority={i === 0} eager={i > 0} className="hero__picture" />
        </div>
      ))}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__text">
          <p className="hero__eyebrow">{h.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {h.title}
            <em>{h.titleEmphasis}</em>
          </h1>
          <p className="hero__intro">{h.intro}</p>
          <div className="hero__actions">
            <NavItem entry={toContactSection(h.primary.label)} className="btn-hero-primary">
              <ArrowIcon />
            </NavItem>
            <NavItem entry={toOurWork(h.secondary.label)} className="btn-hero-secondary" />
          </div>
        </div>
      </div>
      {count > 1 ? (
        <div className="hero__dots">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === active ? 'hero__dot hero__dot--active' : 'hero__dot'}
              aria-label={`Show background image ${i + 1} of ${count}`}
              aria-pressed={i === active}
              onClick={() => show(i)}
            />
          ))}
        </div>
      ) : null}
      {rotating ? <div key={`${active}-${cycle}`} className="hero__progress" aria-hidden="true" /> : null}
      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
