import { LOCALE, SITE_URL, SITE_ORIGIN, THEME_COLOR } from '../config/site'
import { workingName } from '../data/homepage'
import { pageDescription, pageTitle, socialImageAlt } from '../config/seo'
import { MOBILE_MEDIA, favicon, heroImage, socialImage, type ImageVariant } from '../config/images'
import { escapeHtml as e, serializeJsonLd } from './escape'
import { buildStructuredData } from './structuredData'

/**
 * production  → release-eligible head: indexable robots directive.
 * draft       → `npm run build:local`: noindex, nofollow + draft build marker.
 * development → `npm run dev`: same as draft.
 */
export type HeadMode = 'production' | 'draft' | 'development'

export const FONT_PATH = '/fonts/open-sans-latin-wght-v44.woff2'

/**
 * Rev 2 typography matches the visual master (saudiinvestment.group): Cormorant Garamond
 * (headings) + Jost (text), loaded from Google Fonts exactly as the reference does.
 * Self-hosting them is a follow-up (needs the font files added to public/fonts/).
 */
const GOOGLE_FONTS_CSS =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap'

/**
 * Local visual review mode (draft and dev only — never emitted in production HTML).
 * Owner's request (2026-12-09): the local preview hides ALL draft indicators by default —
 * inline "Draft" markers and the draft banner — so the design reads as a finished page.
 * Add `?review=draft` to the URL to show them again. Hidden ≠ approved: noindex, robots
 * Disallow, every approval status and the production release gate are unchanged, and
 * scripts/lib/html-checks.mjs rejects production HTML that contains this marker.
 */
export const REVIEW_MODE_ATTR = 'data-review-mode'
const REVIEW_MODE_TAGS = [
  `<script>try{if(new URLSearchParams(location.search).get('review')!=='draft')document.documentElement.setAttribute('${REVIEW_MODE_ATTR}','clean')}catch(e){}</script>`,
  `<style>[${REVIEW_MODE_ATTR}=clean] .draft-marker,[${REVIEW_MODE_ATTR}=clean] .draft-build-banner{display:none!important}</style>`,
]

/**
 * Hero preload matching what <picture> will choose: AVIF candidates with the same srcset/sizes
 * and the same media split, so the preloaded file is the one the image uses (no duplicate
 * download). `type` makes browsers without AVIF skip the preload rather than fetch a wrong file.
 */
function heroPreload(variant: ImageVariant, media?: string): string {
  const avif = variant.sources.find((s) => s.format === 'avif')
  const attrs = avif
    ? `imagesrcset="${e(avif.files.map((f) => `${f.path} ${f.width}w`).join(', '))}" imagesizes="100vw" type="image/avif"`
    : `href="${e(variant.fallback)}"`
  return `<link rel="preload" as="image" ${attrs}${media ? ` media="${e(media)}"` : ''} fetchpriority="high" />`
}

/** Render the complete <head> metadata from typed configuration (Amendment B). */
export function renderHead(mode: HeadMode): string {
  const isRelease = mode === 'production'
  const title = pageTitle.value
  const description = pageDescription.value
  const ogImage = `${SITE_ORIGIN}${socialImage.path}`

  const tags: string[] = [
    // Runs before first paint; lets CSS collapse the mobile menu only when JS is available
    // (no-JS visitors get the full navigation list). Outside React's root → no hydration impact.
    `<script>document.documentElement.classList.add('js')</script>`,
    ...(isRelease ? [] : REVIEW_MODE_TAGS),
    `<title>${e(title)}</title>`,
    `<meta name="description" content="${e(description)}" />`,
    `<link rel="canonical" href="${e(SITE_URL)}" />`,
    isRelease
      ? `<meta name="robots" content="index, follow, max-image-preview:large" />`
      : `<meta name="robots" content="noindex, nofollow" />`,
    ...(isRelease ? [] : [`<meta name="sig-build" content="${mode} — not for deployment" />`]),
    `<meta name="theme-color" content="${e(THEME_COLOR)}" />`,
    ...favicon.files.map((f) => `<link rel="icon" href="${e(f.path)}" type="image/png" sizes="${f.size}x${f.size}" />`),
    `<link rel="apple-touch-icon" href="${e(favicon.appleTouchIcon.path)}" />`,
    `<link rel="preconnect" href="https://fonts.googleapis.com" />`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `<link rel="stylesheet" href="${e(GOOGLE_FONTS_CSS)}" />`,
    heroPreload(heroImage.desktop, heroImage.mobile ? '(min-width: 768px)' : undefined),
    ...(heroImage.mobile ? [heroPreload(heroImage.mobile, MOBILE_MEDIA)] : []),
    // Open Graph (Facebook, LinkedIn, WhatsApp, Telegram)
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${e(workingName.value)}" />`,
    `<meta property="og:title" content="${e(title)}" />`,
    `<meta property="og:description" content="${e(description)}" />`,
    `<meta property="og:url" content="${e(SITE_URL)}" />`,
    `<meta property="og:locale" content="${e(LOCALE.ogLocale)}" />`,
    `<meta property="og:image" content="${e(ogImage)}" />`,
    `<meta property="og:image:secure_url" content="${e(ogImage)}" />`,
    `<meta property="og:image:type" content="${e(socialImage.type)}" />`,
    `<meta property="og:image:width" content="${socialImage.width}" />`,
    `<meta property="og:image:height" content="${socialImage.height}" />`,
    `<meta property="og:image:alt" content="${e(socialImageAlt.value)}" />`,
    // X / Twitter
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${e(title)}" />`,
    `<meta name="twitter:description" content="${e(description)}" />`,
    `<meta name="twitter:image" content="${e(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${e(socialImageAlt.value)}" />`,
    `<script type="application/ld+json">${serializeJsonLd(buildStructuredData(mode))}</script>`,
  ]
  return tags.join('\n    ')
}
