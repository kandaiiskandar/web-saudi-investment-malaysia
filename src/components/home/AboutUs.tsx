import { ABOUT_SCOPE_NOTE, aboutUs } from '../../data/company'
import { relationshipWording } from '../../config/site'
import { DraftMarker } from '../common/DraftMarker'

export function AboutUs() {
  const approvals = [relationshipWording.approval, ...aboutUs.map((block) => block.approval)]
  const anyOpen = approvals.some((a) => a.status !== 'approved')
  return (
    <section id="about" className="about section" aria-labelledby="about-title" data-content-status={anyOpen ? 'draft' : 'approved'}>
      <div className="container container--text">
        <h2 id="about-title" className="section-title">
          About Us
        </h2>
        <DraftMarker approvals={approvals}>{ABOUT_SCOPE_NOTE}</DraftMarker>
        <div className="about__body">
          {aboutUs.map((block) => (
            <p key={block.approval.matrixId} data-content-status={block.approval.status} data-scope={block.scope}>
              {block.value.lead ? <strong>{block.value.lead}</strong> : null}
              {block.value.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
