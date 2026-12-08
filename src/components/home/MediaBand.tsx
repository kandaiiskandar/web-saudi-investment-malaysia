import { mediaBandImages, type MediaBandId } from '../../config/images'
import { ResponsiveImage } from '../common/ResponsiveImage'

/** Decorative full-bleed image band between text sections (alt="", lazy-loaded). */
export function MediaBand({ id }: { id: MediaBandId }) {
  return (
    <div className="media-band">
      <ResponsiveImage image={mediaBandImages[id]} sizes="100vw" className="media-band__picture" />
    </div>
  )
}
