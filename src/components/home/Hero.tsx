import { heroImage } from '../../config/images'
import { contentStatusAttr } from '../../config/types'
import { toContactSection, toOurWork } from '../../config/navigation'
import { hero } from '../../data/homepage'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { NavItem } from '../common/NavItem'
import { ArrowIcon } from '../common/ArrowIcon'

/** Full-viewport hero (reference: saudiinvestment.group): cover photo, dark gradient, eyebrow, title, intro, two buttons. */
export function Hero() {
  const h = hero.value
  return (
    <section className="hero" id="home" aria-labelledby="hero-title" {...contentStatusAttr(hero.approval)}>
      <div className="hero__media">
        <ResponsiveImage image={heroImage} sizes="100vw" priority className="hero__picture" />
      </div>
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
    </section>
  )
}
