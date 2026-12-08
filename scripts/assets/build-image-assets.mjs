// One-off asset tool (Phase 3.1) — NOT part of `npm run build`.
//
// Crops, resizes and encodes the eight owner-supplied source images into the responsive
// variants referenced by src/config/images.ts, crops the favicon from the original logo
// emblem, and renders the 1200 × 630 social image.
//
//   node scripts/assets/build-image-assets.mjs --src="$HOME/Downloads/web-image-saudi" [--tmp=/path/to/tmp]
//
// Requirements (already installed on the owner's Mac, not project dependencies):
//   ffmpeg (with libaom-av1) · cwebp · macOS sips · Google Chrome (social image only)
//
// The source files are only read, never modified. Output goes to public/images/** and
// public/favicons/**. Intermediate PNGs go to --tmp (default: the OS temp directory).
// Re-running overwrites the outputs with identical settings; a CHANGED image must get a
// new filename (e.g. …-v2-…) because the host caches images for a year.

import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, existsSync, statSync, writeFileSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')))
if (!args.src) {
  console.error('usage: node scripts/assets/build-image-assets.mjs --src=<folder with 01…08 source images> [--tmp=<dir>]')
  process.exit(2)
}
const SRC = resolve(args.src)
const TMP = args.tmp ? resolve(args.tmp) : mkdtempSync(join(tmpdir(), 'sig-assets-'))
mkdirSync(TMP, { recursive: true })
const CHROME = args.chrome ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const run = (cmd, argv) => execFileSync(cmd, argv, { stdio: ['ignore', 'pipe', 'pipe'] })
const kb = (p) => (statSync(p).size / 1024).toFixed(1)

/** Encoder settings (tuned visually; see docs/assets/IMAGE_OPTIMIZATION_REPORT.md). */
const Q = { webp: 76, avifCrf: 34, jpg: 76 }

function crop(srcFile, c, outPng) {
  run('ffmpeg', ['-v', 'error', '-y', '-i', srcFile, '-vf', `crop=${c.w}:${c.h}:${c.x}:${c.y}`, outPng])
}

function encode(masterPng, outBase, width, height, formats) {
  const scaled = join(TMP, `${outBase.split('/').pop()}-${width}.png`)
  run('ffmpeg', ['-v', 'error', '-y', '-i', masterPng, '-vf', `scale=${width}:${height}:flags=lanczos`, scaled])
  const outputs = []
  if (formats.includes('avif')) {
    const out = `${outBase}-${width}.avif`
    run('ffmpeg', [
      '-v', 'error', '-y', '-i', scaled,
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', String(Q.avifCrf), '-b:v', '0', '-cpu-used', '3',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'tv',
      out,
    ])
    outputs.push(out)
  }
  if (formats.includes('webp')) {
    const out = `${outBase}-${width}.webp`
    run('cwebp', ['-quiet', '-q', String(Q.webp), '-m', '6', '-sharp_yuv', '-metadata', 'none', scaled, '-o', out])
    outputs.push(out)
  }
  if (formats.includes('jpg')) {
    const out = `${outBase}-${width}.jpg`
    run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(Q.jpg), scaled, '--out', out])
    outputs.push(out)
  }
  return outputs
}

/**
 * Crops are expressed in source pixels (verified visually, see IMAGE_AUDIT.md).
 * `jpg` lists the single width exported as the legacy fallback.
 */
const JOBS = [
  { src: '01', dir: 'hero', name: 'hero-global-investment', crop: { w: 1536, h: 640, x: 0, y: 230 }, ratio: [12, 5], widths: [640, 960, 1280, 1536], jpg: 1280 },
  { src: '01', dir: 'hero', name: 'hero-global-investment-mobile', crop: { w: 1365, h: 1024, x: 86, y: 0 }, ratio: [4, 3], widths: [480, 800, 1200], jpg: 800 },
  { src: '02', dir: 'cards', name: 'card-about-sig', crop: { w: 1350, h: 900, x: 145, y: 0 }, ratio: [3, 2], widths: [400, 800, 1200], jpg: 800 },
  { src: '03', dir: 'cards', name: 'card-investment-thesis', crop: { w: 1620, h: 1080, x: 60, y: 0 }, ratio: [3, 2], widths: [400, 800, 1200], jpg: 800 },
  { src: '04', dir: 'cards', name: 'card-global-presence', crop: { w: 1350, h: 900, x: 698, y: 75 }, ratio: [3, 2], widths: [400, 800, 1200], jpg: 800 },
  { src: '05', dir: 'banners', name: 'banner-strategic-collaboration', crop: { w: 900, h: 281, x: 0, y: 230 }, ratio: [16, 5], widths: [640, 900], jpg: 900 },
  { src: '06', dir: 'banners', name: 'banner-corporate-growth', crop: { w: 1536, h: 480, x: 0, y: 180 }, ratio: [16, 5], widths: [640, 1280, 1536], jpg: 1280 },
  { src: '07', dir: 'banners', name: 'banner-sustainable-future', crop: { w: 1920, h: 600, x: 0, y: 440 }, ratio: [16, 5], widths: [640, 1280, 1920], jpg: 1280 },
]

const sourceFile = (n) => {
  for (const ext of ['jpeg', 'jpg', 'png', 'webp', 'avif', 'heic', 'tif', 'tiff']) {
    const p = join(SRC, `${n}.${ext}`)
    if (existsSync(p)) return p
  }
  throw new Error(`source image ${n}.* not found in ${SRC}`)
}

const report = []
for (const job of JOBS) {
  const srcFile = sourceFile(job.src)
  const outDir = join(root, 'public', 'images', job.dir)
  mkdirSync(outDir, { recursive: true })
  const master = join(TMP, `${job.name}-master.png`)
  crop(srcFile, job.crop, master)
  for (const width of job.widths) {
    if (width > job.crop.w) throw new Error(`${job.name}: ${width} px would upscale a ${job.crop.w} px crop`)
    const height = Math.round((width * job.ratio[1]) / job.ratio[0])
    const formats = ['avif', 'webp', ...(width === job.jpg ? ['jpg'] : [])]
    for (const out of encode(master, join(outDir, job.name), width, height, formats)) {
      report.push(`${out.slice(root.length + 1)}\t${width}×${height}\t${kb(out)} KB`)
    }
  }
}

// Favicon: square crop around the circular emblem of the ORIGINAL logo (x 3–77, y 9–80 of
// 350 × 90), downscaled only. 78 px of source → 32 and 48 px; no 180 px touch icon (would upscale).
const logoPath = join(root, 'public', 'images', 'branding', 'sig-logo-reference-350x90.png')
const favDir = join(root, 'public', 'favicons')
mkdirSync(favDir, { recursive: true })
const emblem = join(TMP, 'emblem-78.png')
run('ffmpeg', ['-v', 'error', '-y', '-i', logoPath, '-vf', 'crop=78:78:1:6', emblem])
for (const size of [32, 48]) {
  const out = join(favDir, `favicon-emblem-${size}.png`)
  run('ffmpeg', ['-v', 'error', '-y', '-i', emblem, '-vf', `scale=${size}:${size}:flags=lanczos`, out])
  report.push(`${out.slice(root.length + 1)}\t${size}×${size}\t${kb(out)} KB`)
}

// Social image: 08 cropped to 1.905:1 and scaled to 1200 × 630 as the background of an HTML
// composition (original logo file overlaid unmodified on a white panel), rendered by headless Chrome.
const socialDir = join(root, 'public', 'images', 'social')
mkdirSync(socialDir, { recursive: true })
const ogBg = join(TMP, 'og-background-1200.png')
run('ffmpeg', ['-v', 'error', '-y', '-i', sourceFile('08'), '-vf', 'crop=2059:1081:0:240,scale=1200:630:flags=lanczos', ogBg])
copyFileSync(logoPath, join(TMP, 'logo.png'))
copyFileSync(join(root, 'public', 'fonts', 'open-sans-latin-wght-v44.woff2'), join(TMP, 'open-sans.woff2'))
const SITE = await import(pathToFileURL(join(root, 'scripts', 'assets', 'social-image-text.mjs')).href)
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Open Sans';font-weight:400 700;src:url(open-sans.woff2) format('woff2')}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;font-family:'Open Sans',sans-serif;background:#132a3d url(og-background-1200.png) center/cover no-repeat;color:#fff}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(19,42,61,.92) 0%,rgba(19,42,61,.78) 46%,rgba(19,42,61,0) 72%)}
.panel{position:absolute;left:72px;top:72px;padding:18px 22px;background:#fff}
.panel img{display:block;width:350px;height:90px}
.text{position:absolute;left:72px;bottom:72px;width:620px}
h1{font-size:52px;line-height:1.12;font-weight:700;letter-spacing:-.005em}
.tag{margin-top:18px;font-size:24px;font-weight:600;letter-spacing:.14em;color:#dce5ee}
.rule{width:64px;height:3px;background:#fff;margin:26px 0 18px}
.domain{font-size:22px;font-weight:600;letter-spacing:.02em;color:#fff}
</style></head><body><div class="shade"></div>
<div class="panel"><img src="logo.png" width="350" height="90" alt=""></div>
<div class="text"><h1>${SITE.displayName}</h1><p class="tag">${SITE.tagline}</p><div class="rule"></div><p class="domain">${SITE.domain}</p></div>
</body></html>`
const htmlPath = join(TMP, 'og.html')
writeFileSync(htmlPath, html)
const ogPng = join(TMP, 'og-image.png')
run(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${ogPng}`, pathToFileURL(htmlPath).href])
const ogJpg = join(socialDir, 'og-image.jpg')
run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '84', ogPng, '--out', ogJpg])
report.push(`${ogJpg.slice(root.length + 1)}\t1200×630\t${kb(ogJpg)} KB`)

console.log(report.join('\n'))
console.log(`\nintermediates: ${TMP}`)
