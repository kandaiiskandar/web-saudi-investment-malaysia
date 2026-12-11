import type { Approval } from './types'
import { OWNER_APPROVAL_2026_12_11, OWNER_APPROVAL_2026_12_11_PHOTOS } from './ownerApproval'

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


/**
 * Rev 2 homepage (2026-12-11): the photos used on the visual master, https://saudiinvestment.group/,
 * copied one to one at the owner's request (same files, same order, same cover treatment).
 * Sources: /wp-content/uploads/2026/09/{img2,slide2,banner2}.jpg (hero rotation) and temp-700x900.jpg
 * (About). Encoded by scripts/assets/build-rev2-assets.mjs --set=group; no recrop or edit.
 */
const groupPhotoRights = (matrixId: string, file: string): ImageRights => ({
  approval: {
    ...OWNER_APPROVAL_2026_12_11_PHOTOS,
    matrixId,
    note: 'Saudi Investment Group website photo reused unchanged on the SIG Malaysia site at the owner\'s request.',
  },
  source: `https://saudiinvestment.group/wp-content/uploads/2026/09/${file} (downloaded 2026-12-11)`,
  licence: null,
})

const groupHero = (n: 1 | 2 | 3, file: string, ratio: readonly [number, number], widths: readonly number[], jpg: number): ImageSlot => ({
  id: n === 1 ? 'hero' : `hero-${n}`,
  description: `Hero slide ${n} — Riyadh skyline (group website ${file})`,
  alt: '',
  desktop: photoVariant('hero', `group-hero-${n}`, ratio, widths, jpg),
  objectPosition: '50% 50%',
  placeholder: false,
  rights: groupPhotoRights('C-27', file),
})

export const heroSlides: ImageSlot[] = [
  groupHero(1, 'img2.jpg', [3, 2], [640, 1024, 1536], 1024),
  groupHero(2, 'slide2.jpg', [2560, 1340], [640, 1280, 1920], 1280),
  groupHero(3, 'banner2.jpg', [16, 9], [640, 1280, 1920], 1280),
]
export const heroImage: ImageSlot = heroSlides[0]

export const aboutImage: ImageSlot = {
  id: 'about',
  description: 'About the team — historic clock tower (group website temp-700x900.jpg)',
  alt: '',
  desktop: photoVariant('cards', 'group-about', [7, 9], [400, 700], 700),
  objectPosition: '50% 50%',
  placeholder: false,
  rights: groupPhotoRights('C-28', 'temp-700x900.jpg'),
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
 */
export const favicon = {
  files: [
    { path: '/favicons/sig-group-32x32.png' as PublicPath, size: 32 },
    { path: '/favicons/sig-group-192x192.png' as PublicPath, size: 192 },
  ],
  appleTouchIcon: { path: '/favicons/sig-group-180x180.png' as PublicPath, size: 180 },
  rights: {
    approval: {
      ...OWNER_APPROVAL_2026_12_11,
      matrixId: 'C-20',
      note: 'Group favicon (crop of the group logo) used unchanged.',
    },
    source: 'https://saudiinvestment.group/ favicon set (cropped-sig-logo-*.png)',
    licence: null,
  } satisfies ImageRights,
}

export const allImageSlots: ImageSlot[] = [...heroSlides, aboutImage]
