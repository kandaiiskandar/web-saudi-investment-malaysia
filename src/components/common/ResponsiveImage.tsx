import { MOBILE_MEDIA, type ImageSlot, type ImageSource, type ImageVariant } from '../../config/images'

const MIME: Record<ImageSource['format'], string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
  svg: 'image/svg+xml',
}

const srcSet = (source: ImageSource) => source.files.map((f) => `${f.path} ${f.width}w`).join(', ')

interface ResponsiveImageProps {
  image: ImageSlot
  sizes: string
  /** Above-the-fold LCP image: eager + high fetch priority. Everything else lazy-loads. */
  priority?: boolean
  className?: string
  /** Load immediately but at low priority (e.g. later hero slides). */
  eager?: boolean
}

/**
 * Native responsive image: <picture> with AVIF → WebP → fallback sources, optional
 * art-directed mobile crop (< 768 px), and intrinsic width/height to prevent layout shift.
 */
export function ResponsiveImage({ image, sizes, priority = false, className, eager = false }: ResponsiveImageProps) {
  const sources = (variant: ImageVariant, media?: string) =>
    variant.sources.map((source) => (
      <source
        key={`${media ?? 'all'}-${source.format}`}
        type={MIME[source.format]}
        srcSet={srcSet(source)}
        sizes={sizes}
        media={media}
        // Per-source intrinsic size: lets the browser reserve the right box for an art-directed crop.
        width={media ? variant.width : undefined}
        height={media ? variant.height : undefined}
      />
    ))
  const fallback = image.desktop.sources.find((s) => s.files.some((f) => f.path === image.desktop.fallback))

  return (
    <picture
      className={className}
      data-image-slot={image.id}
      data-content-status={image.rights.approval.status}
      data-placeholder={image.placeholder ? 'true' : undefined}
    >
      {image.mobile ? sources(image.mobile, MOBILE_MEDIA) : null}
      {sources(image.desktop)}
      <img
        src={image.desktop.fallback}
        srcSet={fallback ? srcSet(fallback) : undefined}
        sizes={fallback ? sizes : undefined}
        width={image.desktop.width}
        height={image.desktop.height}
        alt={image.alt}
        loading={priority || eager ? 'eager' : 'lazy'}
        decoding={priority ? 'auto' : 'async'}
        fetchPriority={priority ? 'high' : eager ? 'low' : undefined}
        style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
      />
    </picture>
  )
}
