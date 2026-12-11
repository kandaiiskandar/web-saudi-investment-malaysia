import { contentStatusAttr } from '../../config/types'
import { contact } from '../../config/navigation'
import { closing } from '../../data/homepage'
import { NavItem } from '../common/NavItem'
import { ArrowIcon } from '../common/ArrowIcon'

/** Closing invitation in the reference site's centred CTA-banner layout. */
export function ClosingInvitation() {
  const c = closing.value
  return (
    <section className="cta-banner section-block" id="contact" aria-labelledby="cta-title" {...contentStatusAttr(closing.approval)}>
      <div className="cta-banner__inner" data-reveal>
        <p className="eyebrow eyebrow--center">{c.eyebrow}</p>
        <h2 id="cta-title" className="display display--center">
          {c.title}
          <em>{c.titleEmphasis}</em>
          {c.titleEnd}
        </h2>
        <span className="cta-banner__rule" aria-hidden="true" />
        <p className="cta-banner__text">{c.text}</p>
        <NavItem entry={{ ...contact, id: 'cta-contact-page', label: c.button.label }} className="btn-cta">
          <ArrowIcon />
        </NavItem>
      </div>
    </section>
  )
}
