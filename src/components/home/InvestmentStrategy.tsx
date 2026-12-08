import { investmentStrategy } from '../../data/company'
import { readMore } from '../../config/navigation'
import { DraftMarker } from '../common/DraftMarker'

export function InvestmentStrategy() {
  const { value, approval } = investmentStrategy
  return (
    <section id="investment-strategy" className="strategy section" aria-labelledby="strategy-title" data-content-status={approval.status}>
      <div className="container container--text">
        <h2 id="strategy-title" className="section-title">
          {value.heading}
        </h2>
        <DraftMarker approvals={[approval]}>
          Original Saudi Investment Group wording, unedited. Not confirmed for the Malaysian entity.
        </DraftMarker>
        <h3 className="strategy__subheading">{value.subheading}</h3>
        <p className="strategy__text">
          {value.lines.map((line, i) => (
            <span key={i} className="strategy__line">
              {line}
            </span>
          ))}
        </p>
        <ul className="strategy__list">
          {value.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="strategy__action">
          {readMore.target.status === 'live' ? (
            <a className="button" href={readMore.target.href}>
              {readMore.label}
            </a>
          ) : (
            <>
              <span className="button button--inactive" data-nav-status="planned">
                {readMore.label}
                <span className="visually-hidden"> — coming soon</span>
              </span>
              <span className="strategy__soon" aria-hidden="true">
                Coming soon
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
