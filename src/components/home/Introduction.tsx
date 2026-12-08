import { displayName, shortName, tagline } from '../../config/site'
import { DraftMarker } from '../common/DraftMarker'

export function Introduction() {
  return (
    <section className="intro section" aria-labelledby="intro-title" data-content-status={displayName.approval.status}>
      <div className="container container--narrow intro__inner">
        <DraftMarker approvals={[displayName.approval]}>Display name pending client confirmation.</DraftMarker>
        {/* Decorative echo of the original "SIG" heading; hidden from assistive tech to avoid repetition. */}
        <p className="intro__eyebrow" aria-hidden="true">
          {shortName.value}
        </p>
        <h1 id="intro-title" className="intro__title">
          {displayName.value}
        </h1>
        <p className="tagline">{tagline.value}</p>
      </div>
    </section>
  )
}
