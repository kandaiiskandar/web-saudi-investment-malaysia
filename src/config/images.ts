import type { Approval } from './types'
import { OWNER_APPROVAL_2026_12_09 } from './ownerApproval'

/**
 * Image manifest — the only place image paths, dimensions, alt text and rights live.
 * Paths are public (non-imported) URLs so the client and SSR bundles produce identical markup.
 *
 * Image files are produced by scripts/assets/build-image-assets.mjs (Phase 3.1) and listed in
 * docs/assets/ASSET_INVENTORY.md. Replacing an image:
 *   1. Export AVIF + WebP (+ one JPEG fallback) with a NEW filename (e.g. …-v2-1280.avif) — the host caches images for a year.
 *   2. Update the slot's `photoVariant(...)` call below.
 *   3. Record the licence in docs/implementation/ASSET_STATUS.md (media rights register); only then set `rights`
 *      to approved with approvedBy / approvedOn / evidence. Never approve to make a build pass.
 */

export type ImageFormat = 'avif' | 'webp' | 'jpg' | 'png' | 'svg'
export type PublicPath = `/${string}`

export interface ImageFile {
  path: PublicPath
  /** Intrinsic pixel width of this file (srcset `w` descriptor). */
  width: number
}

export interface ImageSource {
  format: ImageFormat
  files: ImageFile[]
}

export interface ImageVariant {
  /** Intrinsic dimensions of the largest file — sets width/height attributes (prevents layout shift). */
  width: number
  height: number
  /** Ordered by preference: avif, webp, then the fallback format. */
  sources: ImageSource[]
  fallback: PublicPath
}

export interface ImageRights {
  approval: Approval
  /** Creator / supplier. */
  source: string
  /** Licence type and reference, null when none is recorded. */
  licence: string | null
}

export interface ImageSlot {
  id: string
  description: string
  /** '' = decorative. */
  alt: string
  desktop: ImageVariant
  /** Art-directed crop used below 768 px. */
  mobile?: ImageVariant
  objectPosition?: string
  /** True while the slot shows an in-project placeholder rather than a licensed image. */
  placeholder: boolean
  rights: ImageRights
}

const MOBILE_MEDIA = '(max-width: 767px)'
export { MOBILE_MEDIA }

/**
 * Photo variant built from the files written by scripts/assets/build-image-assets.mjs:
 *   /images/<dir>/<name>-<width>.avif|webp  for every width, plus one JPEG fallback width.
 */
const photoVariant = (
  dir: 'hero' | 'cards' | 'banners',
  name: string,
  ratio: readonly [number, number],
  widths: readonly number[],
  jpgWidth: number,
): ImageVariant => {
  const files = (ext: string, list: readonly number[]): ImageFile[] =>
    list.map((width) => ({ path: `/images/${dir}/${name}-${width}.${ext}` as PublicPath, width }))
  const largest = Math.max(...widths)
  return {
    width: largest,
    height: Math.round((largest * ratio[1]) / ratio[0]),
    sources: [
      { format: 'avif', files: files('avif', widths) },
      { format: 'webp', files: files('webp', widths) },
      { format: 'jpg', files: files('jpg', [jpgWidth]) },
    ],
    fallback: `/images/${dir}/${name}-${jpgWidth}.jpg`,
  }
}

/**
 * Rights for the eight images supplied by the project owner on 2026-12-09
 * (~/Downloads/web-image-saudi/01–08.jpeg). macOS download metadata records every file as
 * saved from images.openai.com via chatgpt.com; the creator and licence are NOT known.
 * Authorised for local integration and review only — see docs/assets/IMAGE_AUDIT.md.
 */
/** Image-rights approval given in writing by the project owner (project chat, 2026-12-09 MYT). */
const OWNER_IMAGE_APPROVAL = {
  status: 'approved',
  approvedBy: 'iskandar (project owner)',
  approvedOn: '2026-12-09',
  evidence: 'Project chat message cmsg_012NsDaF7nBePnrArMAqLDBmUGCkgrri4VEiYtNUDR9B6B: "approve all the images" (2026-12-08T17:49:09Z)',
} as const

const suppliedRights = (matrixId: string, sourceFile: string): ImageRights => ({
  approval: {
    ...OWNER_IMAGE_APPROVAL,
    matrixId,
    note:
      'Approved by the project owner. Origin as recorded: downloaded via ChatGPT (images.openai.com); no creator or licence document is on file. ' +
      'The owner accepts responsibility for the right to use it — see docs/implementation/ASSET_STATUS.md.',
  },
  source: `Project owner, supplied 2026-12-09 as ${sourceFile} (download metadata: images.openai.com via chatgpt.com)`,
  licence: null,
})

export const heroImage: ImageSlot = {
  id: 'hero',
  description: 'Hero — illuminated world map with network connections (source 01)',
  alt: 'Illuminated world map at night with glowing network lines connecting the continents',
  desktop: photoVariant('hero', 'hero-global-investment', [12, 5], [640, 960, 1280, 1536], 1280),
  mobile: photoVariant('hero', 'hero-global-investment-mobile', [4, 3], [480, 800, 1200], 800),
  objectPosition: '50% 45%',
  placeholder: false,
  rights: suppliedRights('C-27', '01.jpeg'),
}

export const cardImages: Record<'about-sig' | 'investment-thesis' | 'where-we-are', ImageSlot> = {
  'about-sig': {
    id: 'card-about-sig',
    description: 'Card C1 — city skyline at dusk with a landmark tower (source 02)',
    alt: '',
    desktop: photoVariant('cards', 'card-about-sig', [3, 2], [400, 800, 1200], 800),
    objectPosition: '50% 40%',
    placeholder: false,
    rights: suppliedRights('C-28', '02.jpeg'),
  },
  'investment-thesis': {
    id: 'card-investment-thesis',
    description: 'Card C2 — hand with pen reviewing printed charts (source 03)',
    alt: '',
    desktop: photoVariant('cards', 'card-investment-thesis', [3, 2], [400, 800, 1200], 800),
    objectPosition: '35% 50%',
    placeholder: false,
    rights: suppliedRights('C-28', '03.jpeg'),
  },
  'where-we-are': {
    id: 'card-where-we-are',
    description: 'Card C3 — glass globe on a dark blue surface (source 04)',
    alt: '',
    desktop: photoVariant('cards', 'card-global-presence', [3, 2], [400, 800, 1200], 800),
    objectPosition: '65% 50%',
    placeholder: false,
    rights: suppliedRights('C-28', '04.jpeg'),
  },
}

export type MediaBandId = 'collaboration' | 'growth' | 'sustainability'

export const mediaBandImages: Record<MediaBandId, ImageSlot> = {
  collaboration: {
    id: 'band-collaboration',
    description: 'Band B1 — interlocking glass puzzle pieces (source 05; 900 px source, see audit)',
    alt: '',
    desktop: photoVariant('banners', 'banner-strategic-collaboration', [16, 5], [640, 900], 900),
    objectPosition: '35% 50%',
    placeholder: false,
    rights: suppliedRights('C-29', '05.jpeg'),
  },
  growth: {
    id: 'band-growth',
    description: 'Band B2 — glass office towers seen from below (source 06)',
    alt: '',
    desktop: photoVariant('banners', 'banner-corporate-growth', [16, 5], [640, 1280, 1536], 1280),
    objectPosition: '50% 40%',
    placeholder: false,
    rights: suppliedRights('C-29', '06.jpeg'),
  },
  sustainability: {
    id: 'band-sustainability',
    description: 'Band B3 — wind turbines on green coastal hills (source 07)',
    alt: '',
    desktop: photoVariant('banners', 'banner-sustainable-future', [16, 5], [640, 1280, 1920], 1280),
    objectPosition: '50% 60%',
    placeholder: false,
    rights: suppliedRights('C-29', '07.jpeg'),
  },
}

/**
 * L1 / C-19 — logo. No supplied master exists in the repository (checked 2026-12-09).
 * This is the discovery reference PNG, copied byte-for-byte (unmodified) for local review only.
 * Provenance: docs/discovery/reference-assets/original-logo-3.png, captured from
 * https://www.saudi-investment-group.com/ on 2026-12-08 (350 × 90, RGBA PNG).
 */
export const logo = {
  path: '/images/branding/sig-logo-reference-350x90.png' as PublicPath,
  width: 350,
  height: 90,
  rights: {
    approval: {
      ...OWNER_APPROVAL_2026_12_09,
      matrixId: 'C-19',
      note: 'Reference copy from the original website. Needs supplied master file + written usage confirmation for the Malaysian domain.',
    },
    source: 'docs/discovery/reference-assets/original-logo-3.png (saudi-investment-group.com, captured 2026-12-08)',
    licence: null,
  } satisfies ImageRights,
}

/**
 * S1 / C-30 — social sharing image (1200 × 630 JPEG, draft composition). Background = source 08
 * (rights unverified); logo = the unmodified 350 × 90 reference PNG (C-19 pending); text = draft
 * display name (C-01) + tagline (C-22) + domain. Rendered by scripts/assets/build-image-assets.mjs.
 */
export const socialImage = {
  path: '/images/social/og-image.jpg' as PublicPath,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  rights: {
    approval: {
      ...OWNER_IMAGE_APPROVAL,
      matrixId: 'C-30',
      note: 'Image rights approved by the owner. The text and logo inside the image still depend on C-01, C-19 and C-22, which are separate release items (not approved).',
    },
    source: 'Composed in-project: owner-supplied 08.jpeg background (images.openai.com via chatgpt.com, unverified) + reference logo + draft text',
    licence: null,
  } satisfies ImageRights,
}

/**
 * F1 / C-20 — favicon: square crop of the circular emblem from the original logo reference PNG
 * (78 × 78 px of source, downscaled only — no redraw, recolour or effect). No 180 px Apple touch
 * icon: the source is too small to produce one without upscaling.
 */
export const favicon = {
  files: [
    { path: '/favicons/favicon-emblem-48.png' as PublicPath, size: 48 },
    { path: '/favicons/favicon-emblem-32.png' as PublicPath, size: 32 },
  ],
  rights: {
    approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-20', note: 'Emblem crop from the reference logo; needs the logo master (C-19) and approval of the crop.' },
    source: 'Cropped from public/images/branding/sig-logo-reference-350x90.png (x 1–78, y 6–83) by scripts/assets/build-image-assets.mjs',
    licence: null,
  } satisfies ImageRights,
}

export const allImageSlots: ImageSlot[] = [heroImage, ...Object.values(cardImages), ...Object.values(mediaBandImages)]
