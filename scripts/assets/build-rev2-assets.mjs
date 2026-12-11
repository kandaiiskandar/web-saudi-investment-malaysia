// One-off asset tool (Rev 2 homepage, 2026-12-11) — NOT part of `npm run build`.
//
// Produces the hero and About crops used by the Rev 2 homepage from the owner-supplied
// source images (same encoder settings as build-image-assets.mjs). The crops reproduce the
// reference site's geometry: a full-bleed cover hero (16:9 desktop, 3:4 mobile) and a
// 7:9 portrait About image (the reference uses 700 × 900).
//
//   node scripts/assets/build-rev2-assets.mjs --src="$HOME/Downloads/web-image-saudi"            (stand-ins)
//   node scripts/assets/build-rev2-assets.mjs --set=group --src=<folder with the group photos>     (reference photos)
//
// --set=group: the photos used on https://saudiinvestment.group/ (hero rotation img2.jpg, slide2.jpg,
// banner2.jpg and the About image temp-700x900.jpg from /wp-content/uploads/2026/09/), copied at
// the owner's request on 2026-12-11. Full frames, no recrop: the reference shows them with
// background-size: cover / object-fit: cover, which the site reproduces.
//
// Requirements: ffmpeg (libaom-av1) · cwebp · macOS sips. Sources are only read.

import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, existsSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')))
if (!args.src) {
  console.error('usage: node scripts/assets/build-rev2-assets.mjs --src=<folder with the source images>')
  process.exit(2)
}
const SRC = resolve(args.src)
const TMP = mkdtempSync(join(tmpdir(), 'sig-rev2-'))
const run = (cmd, argv) => execFileSync(cmd, argv, { stdio: ['ignore', 'pipe', 'pipe'] })
const Q = { webp: 76, avifCrf: 34, jpg: 76 }

const STANDIN_JOBS = [
  // Riyadh skyline at dusk, full frame (1600 × 900) — matches the reference hero subject and framing.
  { src: '02', dir: 'hero', name: 'hero-skyline', crop: { w: 1600, h: 900, x: 0, y: 0 }, ratio: [16, 9], widths: [640, 960, 1280, 1600], jpg: 1280 },
  // Portrait crop centred on the landmark tower for phones (cover box ≈ 65vh).
  { src: '02', dir: 'hero', name: 'hero-skyline-mobile', crop: { w: 675, h: 900, x: 483, y: 0 }, ratio: [3, 4], widths: [480, 675], jpg: 675 },
  // About image — 7:9 portrait like the reference's 700 × 900, centred on the middle tower.
  { src: '06', dir: 'cards', name: 'about-towers', crop: { w: 796, h: 1024, x: 504, y: 0 }, ratio: [7, 9], widths: [400, 700], jpg: 700 },
]

const GROUP_JOBS = [
  { file: 'img2.jpg', dir: 'hero', name: 'group-hero-1', crop: { w: 1536, h: 1024, x: 0, y: 0 }, ratio: [3, 2], widths: [640, 1024, 1536], jpg: 1024 },
  { file: 'slide2.jpg', dir: 'hero', name: 'group-hero-2', crop: { w: 2560, h: 1340, x: 0, y: 0 }, ratio: [2560, 1340], widths: [640, 1280, 1920], jpg: 1280 },
  { file: 'banner2.jpg', dir: 'hero', name: 'group-hero-3', crop: { w: 1920, h: 1080, x: 0, y: 0 }, ratio: [16, 9], widths: [640, 1280, 1920], jpg: 1280 },
  { file: 'temp-700x900.jpg', dir: 'cards', name: 'group-about', crop: { w: 700, h: 900, x: 0, y: 0 }, ratio: [7, 9], widths: [400, 700], jpg: 700 },
]
const JOBS = args.set === 'group' ? GROUP_JOBS : STANDIN_JOBS

const sourceFile = (n) => {
  if (n.includes('.')) return join(SRC, n)
  for (const ext of ['jpeg', 'jpg', 'png']) {
    const p = join(SRC, `${n}.${ext}`)
    if (existsSync(p)) return p
  }
  throw new Error(`source image ${n}.* not found in ${SRC}`)
}

for (const job of JOBS) {
  const outDir = join(root, 'public', 'images', job.dir)
  mkdirSync(outDir, { recursive: true })
  const master = join(TMP, `${job.name}-master.png`)
  const c = job.crop
  run('ffmpeg', ['-v', 'error', '-y', '-i', sourceFile(job.file ?? job.src), '-vf', `crop=${c.w}:${c.h}:${c.x}:${c.y}`, master])
  for (const width of job.widths) {
    if (width > c.w) throw new Error(`${job.name}: ${width} px would upscale a ${c.w} px crop`)
    const height = Math.round((width * job.ratio[1]) / job.ratio[0])
    const scaled = join(TMP, `${job.name}-${width}.png`)
    run('ffmpeg', ['-v', 'error', '-y', '-i', master, '-vf', `scale=${width}:${height}:flags=lanczos`, scaled])
    const base = join(outDir, `${job.name}-${width}`)
    run('ffmpeg', [
      '-v', 'error', '-y', '-i', scaled,
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', String(Q.avifCrf), '-b:v', '0', '-cpu-used', '3',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'tv',
      `${base}.avif`,
    ])
    run('cwebp', ['-quiet', '-q', String(Q.webp), '-m', '6', '-sharp_yuv', '-metadata', 'none', scaled, '-o', `${base}.webp`])
    if (width === job.jpg) run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(Q.jpg), scaled, '--out', `${base}.jpg`])
    for (const ext of ['avif', 'webp', ...(width === job.jpg ? ['jpg'] : [])]) {
      console.log(`${base.slice(root.length + 1)}.${ext}\t${width}×${height}\t${(statSync(`${base}.${ext}`).size / 1024).toFixed(1)} KB`)
    }
  }
}
