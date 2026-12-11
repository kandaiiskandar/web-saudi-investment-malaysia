// Negative/positive tests for the release gate, using synthetic fixtures only.
// Real corporate approval statuses are never modified.
//
//   npm run test:gate
//
// Requires dist-ssr/entry-server.js (the npm script builds it first) and removes it afterwards.

import { rm, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkDocument, checkTemplate } from './lib/html-checks.mjs'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = join(root, 'dist-ssr')
const server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

let passed = 0
let failed = 0
const results = []
function expect(name, condition, detail = '') {
  if (condition) passed++
  else failed++
  results.push(`${condition ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

// ---------- A. Approval validator (typed data, primary gate) ----------
const CATEGORIES = [
  'corporate-display-name', 'corporate-identity-relationship', 'about-us', 'investment-strategy', 'investment-sectors',
  'contact-information', 'copyright-holder', 'metadata-claims', 'logo', 'media-rights',
]
const approved = { status: 'approved', matrixId: 'TEST', approvedBy: 'Synthetic Reviewer', approvedOn: '2026-01-01', evidence: 'fixture' }
const approvedFixture = () => CATEGORIES.map((category, i) => ({ id: `fx-${i}`, category, label: `Synthetic ${category}`, approval: { ...approved } }))
const mutate = (fn) => {
  const f = approvedFixture()
  fn(f)
  return f
}
const v = (m) => server.validateApprovals(m)

expect('A1 all-approved synthetic manifest passes', v(approvedFixture()).ok)
expect('A2 missing approval object is rejected', !v(mutate((f) => delete f[0].approval)).ok)
expect('A3 missing status is rejected', !v(mutate((f) => delete f[0].approval.status)).ok)
expect('A4 draft corporate content is rejected', !v(mutate((f) => (f[2].approval.status = 'draft'))).ok)
expect('A5 pending item is rejected', !v(mutate((f) => (f[1].approval.status = 'pending'))).ok)
expect('A6 unknown status is rejected', !v(mutate((f) => (f[0].approval.status = 'unknown'))).ok)
expect('A7 unrecognised status string is rejected', !v(mutate((f) => (f[0].approval.status = 'approved-ish'))).ok)
expect('A8 unapproved media is rejected', !v(mutate((f) => (f[9].approval.status = 'pending'))).ok)
expect('A9 approved without evidence is rejected', !v(mutate((f) => delete f[3].approval.evidence)).ok)
expect('A10 approved without approver is rejected', !v(mutate((f) => delete f[3].approval.approvedBy)).ok)
expect('A11 approved with invalid date is rejected', !v(mutate((f) => (f[3].approval.approvedOn = 'last week'))).ok)
expect('A12 missing required category is rejected', !v(mutate((f) => f.splice(8, 1))).ok)
expect('A13 non-array manifest is rejected', !v({}).ok)
const real = v(server.getReleaseManifest())
// Rev 2 homepage (2026-12-11): only the new homepage copy (H-xx, awaiting Sheikh approval per the brief §1.3)
// may be open; every other item stays approved with approver, date and evidence.
const realOpen = real.problems.map((p) => p.id)
expect('A14 real manifest: only Rev 2 homepage items (home-*, meta title + description) are open', !real.ok && realOpen.every((id) => id.startsWith('home-') || id === 'meta-title' || id === 'meta-description' || id === 'favicon'), `${realOpen.length}/${real.checked} open: ${realOpen.join(', ')}`)
const realCategories = new Set(server.getReleaseManifest().map((i) => i.category))
expect('A15 real manifest covers every required category', CATEGORIES.every((c) => realCategories.has(c)))
// Phase 3.1: real images replaced the placeholders, but their rights are unverified — each must still block.
const media = server.getReleaseManifest().filter((i) => i.category === 'media-rights')
const mediaBlocked = media.filter((i) => real.problems.some((p) => p.id === i.id))
// Rev 2 homepage: 2 hero slides + About image + social image.
expect('A16 every image slot + social image has a rights record in the manifest', media.length === 4, `${media.length} media items`)
// After the owner's approval (2026-12-09) every media item must either block or carry full evidence.
const fullyEvidenced = (i) => i.approval?.status === 'approved' && i.approval.approvedBy && /^\d{4}-\d{2}-\d{2}$/.test(i.approval.approvedOn ?? '') && i.approval.evidence
expect('A17 each image is either blocking or approved with approver, date and evidence', media.every((i) => mediaBlocked.includes(i) || fullyEvidenced(i)), `${mediaBlocked.length}/${media.length} blocked`)
expect(
  'A18 a media item marked approved without evidence is still rejected',
  !v(mutate((f) => { f[9].approval = { status: 'approved', matrixId: 'C-27', approvedBy: 'Owner', approvedOn: '2026-12-09' } })).ok,
)

// ---------- B. Escaping ----------
const nasty = { name: 'A </script><script>alert(1)</script> & “quotes”   line', url: 'https://example.test/?a=1&b=<2>' }
const ld = server.serializeJsonLd(nasty)
expect('B1 JSON-LD serialisation cannot terminate the script element', !/<\/script/i.test(ld) && !ld.includes('<'))
expect('B2 JSON-LD serialisation round-trips', JSON.stringify(JSON.parse(ld)) === JSON.stringify(nasty))
expect('B3 attribute escaping', server.escapeHtml(`"><script>&'`) === '&quot;&gt;&lt;script&gt;&amp;&#39;')

// ---------- C. Rendered-HTML checks (secondary gate) ----------
const SITE = 'https://example.test/'
const ctx = (mode = 'production', files = ['/index.html', '/img/og.jpg', '/assets/app.js', '/real-page/index.html']) => ({
  mode,
  siteUrl: SITE,
  htmlLang: 'en-MY',
  fileExists: (p) => files.includes(p.endsWith('/') ? `${p}index.html` : p),
})
const graph = (org = { '@type': 'Organization', name: 'Example', url: SITE }) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebSite', url: SITE }, { '@type': 'WebPage', url: SITE }] })
const filler = '<p>' + 'Lorem ipsum dolor sit amet. '.repeat(90) + '</p>'
function doc({ head = '', body = '', robots = 'index, follow', ldJson = graph() } = {}) {
  return `<!doctype html><html lang="en-MY"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Example</title><meta name="description" content="Example description" /><link rel="canonical" href="${SITE}" />
<meta name="robots" content="${robots}" />
<meta property="og:type" content="website" /><meta property="og:site_name" content="Example" /><meta property="og:title" content="Example" />
<meta property="og:description" content="Example" /><meta property="og:url" content="${SITE}" /><meta property="og:image" content="https://example.test/img/og.jpg" />
<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="Alt" />
<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="Example" /><meta name="twitter:description" content="Example" />
<meta name="twitter:image" content="https://example.test/img/og.jpg" />
<script type="application/ld+json">${ldJson}</script>${head}</head><body><div id="root"><header><a href="/">Home</a></header>
<main id="main"><h1>Example</h1><h2>Section</h2><h3>Sub</h3><p><a href="#main">Top</a></p>${filler}${body}</main></div>
<script type="module" src="/assets/app.js"></script></body></html>`
}
const errorsFor = (html, mode) => checkDocument(html, ctx(mode))
const rejects = (name, html, pattern, mode = 'production') => {
  const errors = errorsFor(html, mode)
  expect(name, errors.some((e) => pattern.test(e)), errors.length ? errors.join(' | ') : 'no error raised')
}

const valid = errorsFor(doc())
expect('C1 valid synthetic production document passes', valid.length === 0, valid.join(' | '))
expect('C2 valid synthetic draft document (noindex) passes', errorsFor(doc({ robots: 'noindex, nofollow' }), 'draft').length === 0)
expect('C3 template without <!--app-html--> placeholder is rejected', checkTemplate('<head><!--app-head--></head><div id="root"></div>').length > 0)
expect('C4 template with duplicated placeholder is rejected', checkTemplate('<!--app-head--><!--app-html--><!--app-html-->').length > 0)
rejects('C5 unreplaced placeholder in output', doc({ body: '<!--app-html-->' }), /not replaced/)
rejects('C6 missing <h1>', doc().replace('<h1>Example</h1>', '<h2>Example</h2>'), /exactly one <h1>/)
rejects('C7 two <h1>', doc({ body: '<h1>Again</h1>' }), /exactly one <h1>/)
rejects('C8 skipped heading level (h2 → h4)', doc({ body: '<h2>A</h2><h4>B</h4>' }), /heading level skipped/)
rejects('C9 invalid JSON-LD', doc({ ldJson: '{"@context": "https://schema.org", "@graph": [' }), /does not parse/)
rejects('C10 JSON-LD Organization without name', doc({ ldJson: graph({ '@type': 'Organization', url: SITE }) }), /requires name/)
rejects('C11 forbidden JSON-LD type (FAQPage)', doc({ ldJson: graph().replace('"WebPage"', '"FAQPage"') }), /forbidden type FAQPage|missing WebPage/)
rejects('C12 missing meta description', doc().replace(/<meta name="description"[^>]*>/, ''), /meta description/)
rejects('C13 missing og:image', doc().replace(/<meta property="og:image" [^>]*>/, ''), /missing og:image$/)
rejects('C14 og:image file missing from output', doc().replace(/img\/og\.jpg/g, 'img/missing.jpg'), /og:image file not found/)
rejects('C15 wrong canonical', doc().replace(`href="${SITE}"`, 'href="https://www.saudi-investment-group.com/"'), /canonical/)
rejects('C16 broken internal link', doc({ body: '<a href="/investment-thesis/">Thesis</a>' }), /broken internal link/)
rejects('C17 "#" link', doc({ body: '<a href="#">x</a>' }), /"#" link/)
rejects('C18 link to the original website', doc({ body: '<a href="https://www.saudi-investment-group.com/">x</a>' }), /original website/)
rejects('C19 in-page anchor without target', doc({ body: '<a href="#nowhere">x</a>' }), /in-page link target not found/)
rejects('C20 draft content rendered in production', doc({ body: '<p data-content-status="draft">x</p>' }), /unapproved content/)
rejects('C21 placeholder image rendered in production', doc({ body: '<picture data-placeholder="true"></picture>' }), /placeholder images/)
rejects('C22 production HTML with noindex', doc({ robots: 'noindex, nofollow' }), /must not be noindex/)
rejects('C23 draft HTML without noindex', doc(), /must carry a noindex/, 'draft')
rejects('C24 referenced asset missing', doc({ body: '<img src="/img/nope.png" alt="" />' }), /referenced file missing/)
rejects('C25 empty shell (no prerendered content)', doc().replace(filler, ''), /too small/)
rejects('C26 viewport blocking zoom', doc().replace('initial-scale=1"', 'initial-scale=1, maximum-scale=1"'), /blocks zoom/)
rejects('C27 visual review mode in production HTML', doc({ head: `<script>document.documentElement.setAttribute('data-review-mode','clean')</script>` }), /review mode/)
expect('C28 visual review mode is allowed in draft HTML', errorsFor(doc({ robots: 'noindex, nofollow', head: '<style>[data-review-mode=clean] .x{}</style>' }), 'draft').length === 0)
rejects('C29 <img> without width/height', doc({ body: '<img src="/img/og.jpg" alt="" />' }), /without width\/height/)
rejects('C30 <img> without alt', doc({ body: '<img src="/img/og.jpg" width="1" height="1" />' }), /without alt/)

// ---------- D. Real draft output checked as if it were a production build ----------
const draftHtmlPath = join(root, 'dist-draft', 'index.html')
if (existsSync(draftHtmlPath)) {
  const html = await readFile(draftHtmlPath, 'utf8')
  const errs = checkDocument(html, {
    mode: 'production',
    siteUrl: server.SITE_URL,
    htmlLang: server.LOCALE.htmlLang,
    fileExists: (p) => existsSync(join(root, 'dist-draft', p.endsWith('/') ? `${p}index.html` : p)),
  })
  expect('D1 real draft HTML is rejected by production HTML checks', errs.length > 0, errs.join(' | '))
  const draftErrs = checkDocument(html, {
    mode: 'draft',
    siteUrl: server.SITE_URL,
    htmlLang: server.LOCALE.htmlLang,
    fileExists: (p) => existsSync(join(root, 'dist-draft', p.endsWith('/') ? `${p}index.html` : p)),
  })
  expect('D2 real draft HTML passes draft-mode mechanical checks', draftErrs.length === 0, draftErrs.join(' | '))
} else {
  results.push('SKIP  D1/D2 — run `npm run build:local` first to check the real draft output')
}

await rm(ssrDir, { recursive: true, force: true })
console.log(results.join('\n'))
console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
