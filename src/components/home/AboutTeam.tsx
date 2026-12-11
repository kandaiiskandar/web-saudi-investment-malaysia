import type React from 'react'
import { aboutImage } from '../../config/images'
import { contentStatusAttr } from '../../config/types'
import { about } from '../../config/navigation'
import { aboutTeam, WORKING_NAME } from '../../data/homepage'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { NavItem } from '../common/NavItem'
import { ArrowIcon } from '../common/ArrowIcon'

/** About the team — reference "About" layout: framed portrait image with gold corner and badge, copy beside it. */
export function AboutTeam() {
  const a = aboutTeam.value
  const [badgeName, badgeLabel] = WORKING_NAME.split(' ')
  return (
    <section className="about section-block" id="about" aria-labelledby="about-title" {...contentStatusAttr(aboutTeam.approval)}>
      <div className="about__grid">
        <div className="about__media" data-reveal="left">
          <span className="about__corner" aria-hidden="true" />
          <ResponsiveImage image={aboutImage} sizes="(min-width: 1101px) 45vw, 100vw" className="about__picture" />
          <div className="about__badge" aria-hidden="true">
            <span className="about__badge-name">{badgeName}</span>
            <span className="about__badge-label">{badgeLabel}</span>
          </div>
        </div>
        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            {a.eyebrow}
          </p>
          <h2 id="about-title" className="display" data-reveal style={{ '--reveal-delay': 1 } as React.CSSProperties}>
            {a.title}
            <em>{a.titleEmphasis}</em>
          </h2>
          <p className="about__lead" data-reveal style={{ '--reveal-delay': 2 } as React.CSSProperties}>{a.text}</p>
          <NavItem entry={{ ...about, label: a.link.label }} className="text-link">
            <ArrowIcon />
          </NavItem>
        </div>
      </div>
    </section>
  )
}
