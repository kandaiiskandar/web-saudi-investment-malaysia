// Remove previous build output before a new build starts, so a failed build can
// never leave an older (or partial) dist/ behind that looks deployable.
// Usage: node scripts/clean.mjs dist dist-ssr
import { rm } from 'node:fs/promises'
import { resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
for (const dir of process.argv.slice(2)) {
  const target = resolve(root, dir)
  if (relative(root, target).startsWith('..') || target === root) {
    throw new Error(`clean: refusing to delete outside the project: ${dir}`)
  }
  await rm(target, { recursive: true, force: true })
}
