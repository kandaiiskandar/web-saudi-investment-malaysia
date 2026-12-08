// Build-time prerender, metadata injection, validation and release gate.
//
//   node scripts/prerender.mjs --mode=production --out=dist        (npm run build)
//   node scripts/prerender.mjs --mode=draft      --out=dist-draft  (npm run build:local)
//
// Steps: load the SSR bundle (dist-ssr/entry-server.js) → validate approvals from the typed
// config (Amendment A, production only blocks) → render <App/> with react-dom/static →
// inject head (generated from typed config, Amendment B) and body → write robots.txt /
// sitemap.xml → run rendered-HTML checks → remove dist-ssr/.
// Any failure removes the whole output directory and exits 1, so a failed build never
// leaves files that look deployable (Amendment F).

import { readFile, writeFile, rm, stat } from 'node:fs/promises'
import { existsSync, statSync } from 'node:fs'
import { resolve, join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { checkDocument, checkTemplate } from './lib/html-checks.mjs'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')))
const mode = args.mode
if (mode !== 'production' && mode !== 'draft') {
  console.error('prerender: --mode=production|draft is required')
  process.exit(2)
}
const outDir = resolve(root, args.out ?? (mode === 'production' ? 'dist' : 'dist-draft'))
const ssrDir = resolve(root, 'dist-ssr')
if (relative(root, outDir).startsWith('..') || outDir === root) {
  console.error('prerender: output directory must be inside the project')
  process.exit(2)
}

const log = (...m) => console.log('prerender:', ...m)
const problems = []

function fileExists(publicPath) {
  const rel = publicPath.endsWith('/') ? join(publicPath, 'index.html') : publicPath
  const full = join(outDir, rel)
  try {
    return statSync(full).isFile()
  } catch {
    return false
  }
}

function printApprovalReport(report, blocking) {
  const heading = blocking ? 'RELEASE GATE — unapproved items (production build blocked)' : 'Approval status (draft build: reported, not blocking)'
  console.log(`\n${heading}: ${report.problems.length} of ${report.checked} items not release-eligible`)
  for (const p of report.problems) console.log(`  - [${p.category}] ${p.label} (${p.id}): ${p.reason}`)
  console.log('')
}

let server
try {
  if (!existsSync(join(ssrDir, 'entry-server.js'))) throw new Error('dist-ssr/entry-server.js not found — run the SSR build first')
  server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

  // 1. Primary release gate: typed approval data (not rendered HTML)
  const report = server.validateApprovals(server.getReleaseManifest())
  if (!report.ok) {
    printApprovalReport(report, mode === 'production')
    if (mode === 'production') problems.push(`release gate: ${report.problems.length} governed item(s) are not approved`)
  } else {
    log(`approvals: all ${report.checked} governed items approved`)
  }

  // 2. Render and inject
  const templatePath = join(outDir, 'index.html')
  const template = await readFile(templatePath, 'utf8')
  const templateErrors = checkTemplate(template)
  if (templateErrors.length) throw new Error(templateErrors.join('; '))

  const appHtml = await server.render()
  const headHtml = server.renderHead(mode)
  let html = template
    .replace(/<html lang="[^"]*">/, () => `<html lang="${server.LOCALE.htmlLang}">`)
    .replace('<!--app-head-->', () => headHtml)
    .replace('<!--app-html-->', () => appHtml)
  if (mode === 'draft') {
    html = html.replace(
      '<body>',
      () => '<body>\n    <div class="draft-build-banner" role="note">Local draft build — contains unapproved content and images whose usage rights are unverified. Not for deployment.</div>',
    )
  }

  // 3. robots.txt and sitemap.xml (generated; never in public/)
  const today = new Date().toISOString().slice(0, 10)
  if (mode === 'production') {
    await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${server.SITE_ORIGIN}/sitemap.xml\n`)
    const urls = server.routes
      .map((r) => `  <url>\n    <loc>${server.escapeHtml(server.SITE_ORIGIN + r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
      .join('\n')
    await writeFile(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  } else {
    await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n')
    await writeFile(
      join(outDir, 'DRAFT-BUILD-NOT-FOR-DEPLOYMENT.txt'),
      `Local draft build (${new Date().toISOString()}).\nContains unapproved content and images whose usage rights are unverified. Do not upload or deploy.\n\n` +
        report.problems.map((p) => `- [${p.category}] ${p.label}: ${p.reason}`).join('\n') +
        '\n',
    )
  }

  await writeFile(templatePath, html)

  // 4. Secondary safeguard: rendered HTML checks
  const htmlErrors = checkDocument(html, { mode, siteUrl: server.SITE_URL, htmlLang: server.LOCALE.htmlLang, fileExists })
  problems.push(...htmlErrors.map((e) => `html: ${e}`))
} catch (error) {
  problems.push(`prerender error: ${error instanceof Error ? error.stack ?? error.message : String(error)}`)
} finally {
  await rm(ssrDir, { recursive: true, force: true })
}

if (problems.length) {
  console.error(`\nprerender: FAILED (${mode}) — ${problems.length} problem(s):`)
  for (const p of problems) console.error(`  ✗ ${p}`)
  await rm(outDir, { recursive: true, force: true })
  console.error(`prerender: removed ${relative(root, outDir)}/ so no partial or unapproved output remains.\n`)
  process.exit(1)
}

const size = (await stat(join(outDir, 'index.html'))).size
log(`OK (${mode}) → ${relative(root, outDir)}/index.html (${(size / 1024).toFixed(1)} KB); dist-ssr/ removed`)
if (mode === 'draft') log('draft output is for local review only (noindex, Disallow: /). Preview with: npm run preview:local')
