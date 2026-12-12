// One-off asset tool (2026-12-11) — NOT part of `npm run build`.
// Builds the logo-only social sharing image: the group logo, unchanged and at its native size,
// centred on a 600 × 600 white canvas. Requirements: ffmpeg.
//
//   node scripts/assets/build-og-logo.mjs

import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const logo = join(root, 'public/images/branding/sig-logo-group-276x300.png')
const out = join(root, 'public/images/social/og-logo.jpg')
execFileSync('ffmpeg', [
  '-v', 'error', '-y',
  '-f', 'lavfi', '-i', 'color=white:s=600x600',
  '-i', logo,
  '-filter_complex', '[0][1]overlay=(W-w)/2:(H-h)/2',
  '-frames:v', '1', '-q:v', '2', out,
])
console.log(`wrote ${out}`)
