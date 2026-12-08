// Rendered-HTML checks used by scripts/prerender.mjs (secondary safeguard after the
// typed approval validator) and by scripts/test-release-gate.mjs with synthetic fixtures.
// Plain Node ESM, no dependencies. Regex-based: it only ever inspects HTML this project
// generates itself.

export const PLACEHOLDERS = ['<!--app-head-->', '<!--app-html-->']
const FORBIDDEN_LD_TYPES = ['FAQPage', 'Review', 'AggregateRating', 'FinancialProduct', 'Rating']
const UNAPPROVED_STATUS = /data-content-status="(?!approved")([^"]*)"/g

/** Template must contain each placeholder exactly once. */
export function checkTemplate(template) {
  const errors = []
  for (const ph of PLACEHOLDERS) {
    const count = template.split(ph).length - 1
    if (count !== 1) errors.push(`template: placeholder ${ph} found ${count} times (expected exactly 1)`)
  }
  return errors
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))
  return m ? decode(m[1]) : undefined
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const metaContent = (html, key, value) => {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (attr(tag, key) === value) return attr(tag, 'content')
  }
  return undefined
}

/**
 * @param {string} html  complete document
 * @param {{ mode: 'production'|'draft', siteUrl: string, htmlLang: string, fileExists: (publicPath: string) => boolean }} ctx
 * @returns {string[]} errors
 */
export function checkDocument(html, ctx) {
  const errors = []
  const err = (m) => errors.push(m)
  const release = ctx.mode === 'production'

  // Placeholders must be gone
  for (const ph of PLACEHOLDERS) if (html.includes(ph)) err(`placeholder ${ph} was not replaced`)

  // Body content
  const root = html.match(/<div id="root">([\s\S]*)<\/div>\s*(?:<script|<\/body>)/)
  const appHtml = root ? root[1] : ''
  if (appHtml.length < 2000) err(`prerendered #root content too small (${appHtml.length} bytes) — empty shell?`)
  if (!/<main\b/.test(appHtml)) err('prerendered content has no <main> landmark')

  // Headings
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]))
  const h1s = levels.filter((l) => l === 1).length
  if (h1s !== 1) err(`expected exactly one <h1>, found ${h1s}`)
  if (levels.length && levels[0] !== 1) err(`first heading is <h${levels[0]}>, expected <h1>`)
  levels.forEach((l, i) => {
    if (i > 0 && l > levels[i - 1] + 1) err(`heading level skipped: <h${levels[i - 1]}> followed by <h${l}>`)
  })

  // Document head
  const lang = html.match(/<html\b[^>]*\slang="([^"]*)"/i)?.[1]
  if (lang !== ctx.htmlLang) err(`<html lang> is "${lang}", expected "${ctx.htmlLang}"`)
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim()
  if (!title) err('missing <title>')
  if (!metaContent(html, 'name', 'description')) err('missing meta description')
  const canonical = (html.match(/<link\b[^>]*rel="canonical"[^>]*>/i) ?? [])[0]
  if (!canonical || attr(canonical, 'href') !== ctx.siteUrl) err(`canonical must be ${ctx.siteUrl}`)
  if (!/<meta name="viewport"[^>]*width=device-width/i.test(html)) err('missing responsive viewport meta')
  if (/maximum-scale|user-scalable\s*=\s*(no|0)/i.test(html)) err('viewport blocks zoom')

  const robots = metaContent(html, 'name', 'robots') ?? ''
  if (release) {
    if (/noindex/i.test(robots)) err('production HTML must not be noindex')
    if (metaContent(html, 'name', 'sig-build')) err('production HTML carries a draft build marker')
  } else if (!/noindex/i.test(robots)) {
    err('draft HTML must carry a noindex robots directive')
  }

  // Social metadata
  for (const p of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) {
    if (!metaContent(html, 'property', p)) err(`missing ${p}`)
  }
  for (const n of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!metaContent(html, 'name', n)) err(`missing ${n}`)
  }
  if (metaContent(html, 'property', 'og:url') && metaContent(html, 'property', 'og:url') !== ctx.siteUrl) err('og:url must equal the canonical URL')
  const ogImage = metaContent(html, 'property', 'og:image')
  if (ogImage) {
    if (!ogImage.startsWith('https://')) err('og:image must be an absolute https:// URL')
    const origin = new URL(ctx.siteUrl).origin
    if (ogImage.startsWith(origin) && !ctx.fileExists(ogImage.slice(origin.length))) err(`og:image file not found in output: ${ogImage}`)
  }
  if (metaContent(html, 'name', 'twitter:card') !== 'summary_large_image') err('twitter:card must be summary_large_image')

  // Structured data
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1])
  if (ldBlocks.length === 0) err('missing JSON-LD')
  for (const block of ldBlocks) {
    let data
    try {
      data = JSON.parse(block)
    } catch (e) {
      err(`JSON-LD does not parse: ${e.message}`)
      continue
    }
    const graph = Array.isArray(data['@graph']) ? data['@graph'] : [data]
    const byType = (t) => graph.find((n) => n && n['@type'] === t)
    if (data['@context'] !== 'https://schema.org') err('JSON-LD @context must be https://schema.org')
    for (const t of ['Organization', 'WebSite', 'WebPage']) if (!byType(t)) err(`JSON-LD missing ${t}`)
    const org = byType('Organization')
    if (org && (!org.name || !org.url)) err('JSON-LD Organization requires name and url')
    if (byType('WebPage') && !byType('WebPage').url) err('JSON-LD WebPage requires url')
    const types = JSON.stringify(data).match(/"@type":"([^"]+)"/g) ?? []
    for (const t of types) {
      const name = t.slice(9, -1)
      if (FORBIDDEN_LD_TYPES.includes(name)) err(`JSON-LD contains forbidden type ${name}`)
    }
  }

  // Links and referenced files
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(m[0], 'href')
    if (href === undefined) err(`<a> without href: ${m[0]}`)
    else if (href === '' || href === '#') err(`empty or "#" link: ${m[0]}`)
    else if (/^javascript:/i.test(href)) err(`javascript: link: ${m[0]}`)
    else if (/saudi-investment-group\.com/i.test(href)) err(`link to the original website: ${href}`)
    else if (href.startsWith('#')) {
      if (!ids.has(href.slice(1))) err(`in-page link target not found: ${href}`)
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const path = href.split(/[?#]/)[0]
      if (!ctx.fileExists(path)) err(`broken internal link: ${href}`)
    }
  }
  const refs = new Set()
  for (const m of html.matchAll(/\s(?:src|href)="(\/[^"/][^"]*)"/g)) refs.add(m[1])
  for (const m of html.matchAll(/\s(?:srcset|srcSet|imagesrcset)="([^"]*)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0]
      if (url.startsWith('/') && !url.startsWith('//')) refs.add(url)
    }
  }
  for (const ref of refs) {
    const path = ref.split(/[?#]/)[0]
    if (!ctx.fileExists(path)) err(`referenced file missing from output: ${ref}`)
  }

  // Release gate, secondary safeguard: nothing unapproved may be rendered
  if (release) {
    const open = new Set([...html.matchAll(UNAPPROVED_STATUS)].map((m) => m[1]))
    if (open.size) err(`rendered HTML contains unapproved content (data-content-status: ${[...open].join(', ')})`)
    if (/data-placeholder="true"/.test(html)) err('rendered HTML contains placeholder images')
    // Local visual review mode (Phase 3.1) is draft-only and must never ship
    if (/data-review-mode/.test(html)) err('production HTML contains the local visual review mode')
  }

  // Images: every <img> needs intrinsic width/height (layout stability) and an alt attribute
  for (const m of appHtml.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(m[0], 'alt') === undefined) err(`<img> without alt attribute: ${m[0].slice(0, 120)}`)
    if (!attr(m[0], 'width') || !attr(m[0], 'height')) err(`<img> without width/height: ${m[0].slice(0, 120)}`)
  }

  return errors
}
