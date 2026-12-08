import { heroImage } from '../../config/images'
import { ResponsiveImage } from '../common/ResponsiveImage'

/** Full-width static hero image — no text overlay, no CTA, no video, no carousel. */
export function Hero() {
  return (
    <section className="hero" aria-label="Featured image">
      <ResponsiveImage image={heroImage} sizes="100vw" priority className="hero__picture" />
    </section>
  )
}
