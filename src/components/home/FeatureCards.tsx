import { featureCards } from '../../config/navigation'
import { cardImages } from '../../config/images'
import { ResponsiveImage } from '../common/ResponsiveImage'

// Matches .card-grid: 3 columns from 720 px (max ≈ 389 px in the 1200 px container), 1 column below.
const SIZES = '(min-width: 1240px) 390px, (min-width: 720px) 32vw, 100vw'

export function FeatureCards() {
  return (
    <section className="highlights section" aria-labelledby="highlights-title">
      <div className="container">
        <h2 id="highlights-title" className="visually-hidden">
          Highlights
        </h2>
        <ul className="card-grid">
          {featureCards.map((card) => {
            const image = cardImages[card.id as keyof typeof cardImages]
            const media = (
              <div className="feature-card__media">
                <ResponsiveImage image={image} sizes={SIZES} />
              </div>
            )
            if (card.target.status === 'live') {
              return (
                <li key={card.id}>
                  <a className="feature-card feature-card--link" href={card.target.href}>
                    {media}
                    <span className="feature-card__bar">
                      <h3 className="feature-card__label">{card.label}</h3>
                    </span>
                  </a>
                </li>
              )
            }
            return (
              <li key={card.id}>
                <div className="feature-card feature-card--inactive" data-nav-status="planned">
                  {media}
                  <div className="feature-card__bar">
                    <h3 className="feature-card__label">{card.label}</h3>
                    <span className="soon-tag">Coming soon</span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
