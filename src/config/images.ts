import type { Approval } from './types'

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

/**
 * Rev 2 homepage (2026-12-11). Geometry copied from the reference site (saudiinvestment.group):
 * full-bleed cover hero and a 7:9 portrait About image. Until the owner confirms which final
 * photographs to use (reference files or Malaysian photography, brief §1.1), the slots use
 * owner-supplied images already approved for this site: 02 (skyline, as on the reference
 * hero) and 06 (towers). Crops: scripts/assets/build-rev2-assets.mjs.
 */
export const heroImage: ImageSlot = {
  id: 'hero',
  description: 'Hero — city skyline at dusk with a landmark tower (source 02)',
  alt: '',
  desktop: photoVariant('hero', 'hero-skyline', [16, 9], [640, 960, 1280, 1600], 1280),
  mobile: photoVariant('hero', 'hero-skyline-mobile', [3, 4], [480, 675], 675),
  objectPosition: '50% 50%',
  placeholder: false,
  rights: suppliedRights('C-28', '02.jpeg'),
}

/** Second hero slide (the reference hero rotates several photos). Stand-in: source 01, Phase 3.1 crops. */
export const heroImage2: ImageSlot = {
  id: 'hero-2',
  description: 'Hero slide 2 — illuminated world map with network connections (source 01)',
  alt: '',
  desktop: photoVariant('hero', 'hero-global-investment', [12, 5], [640, 960, 1280, 1536], 1280),
  mobile: photoVariant('hero', 'hero-global-investment-mobile', [4, 3], [480, 800, 1200], 800),
  objectPosition: '50% 45%',
  placeholder: false,
  rights: suppliedRights('C-27', '01.jpeg'),
}

/** Hero slideshow order. */
export const heroSlides: ImageSlot[] = [heroImage, heroImage2]

export const aboutImage: ImageSlot = {
  id: 'about',
  description: 'About the team — glass office towers seen from below (source 06)',
  alt: '',
  desktop: photoVariant('cards', 'about-towers', [7, 9], [400, 700], 700),
  objectPosition: '50% 50%',
  placeholder: false,
  rights: suppliedRights('C-29', '06.jpeg'),
}

/**
 * L1 / C-19 — logo. Rev 2 (2026-12-11): the group logo from the visual master, copied unchanged
 * (byte-for-byte) at the owner's request: https://saudiinvestment.group/wp-content/uploads/2026/09/sig-logo.png
 * (276 × 300 RGBA PNG, SHA-256 446a32ef…87f6, downloaded 2026-12-11). Shown white over the hero and
 * in its original gold on light backgrounds, as the reference does. The SIG Malaysia logo treatment
 * is still for Sheikh's approval (brief §1.3).
 */
export const logo = {
  path: '/images/branding/sig-logo-group-276x300.png' as PublicPath,
  width: 276,
  height: 300,
  rights: {
    approval: {
      status: 'approved',
      matrixId: 'C-19',
      approvedBy: 'iskandar (project owner)',
      approvedOn: '2026-12-11',
      evidence: 'Project chat message cmsg_012NsDaF7nBePnrArMAqLDBmG2A3bAcLVDRFgajh3Bmysx: "ok copy it in" (2026-12-11T11:18:38Z), answering whether to copy the group logo',
      note: 'Group logo used unchanged; final SIG Malaysia logo treatment awaits Sheikh approval (brief §1.3).',
    },
    source: 'https://saudiinvestment.group/wp-content/uploads/2026/09/sig-logo.png (Saudi Investment Group website)',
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
 * F1 / C-20 — favicon. Rev 2 (2026-12-11): the group site's own favicon set, copied unchanged from
 * https://saudiinvestment.group/wp-content/uploads/2026/09/cropped-sig-logo-{32x32,192x192,180x180}.png
 * (square crops of the group logo C-19), with the same sizes and rel values as the reference.
 * PENDING: the owner approved copying the logo; explicit approval of this favicon set is not yet recorded.
 */
export const favicon = {
  files: [
    { path: '/favicons/sig-group-32x32.png' as PublicPath, size: 32 },
    { path: '/favicons/sig-group-192x192.png' as PublicPath, size: 192 },
  ],
  appleTouchIcon: { path: '/favicons/sig-group-180x180.png' as PublicPath, size: 180 },
  rights: {
    approval: {
      status: 'pending',
      matrixId: 'C-20',
      note: 'Group favicon (crop of the group logo) used unchanged; awaiting the owner\'s explicit approval.',
    },
    source: 'https://saudiinvestment.group/ favicon set (cropped-sig-logo-*.png)',
    licence: null,
  } satisfies ImageRights,
}

export const allImageSlots: ImageSlot[] = [...heroSlides, aboutImage]
