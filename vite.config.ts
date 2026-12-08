import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Build year shared by the client and SSR builds (deterministic copyright year, Amendment D).
// Override with BUILD_YEAR=2027 for reproducible builds.
// (Read through globalThis because @types/node is intentionally not installed.)
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {}
const buildYear = Number(env.BUILD_YEAR ?? new Date().getFullYear())

// Development only: fill the <!--app-head--> placeholder from the typed head config,
// so `npm run dev` shows the same metadata as the prerendered build (always draft/noindex).
function devHeadInjection(): Plugin {
  return {
    name: 'sig-dev-head-injection',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        if (!ctx.server) return html
        const mod = await ctx.server.ssrLoadModule('/src/head/renderHead.ts')
        return html.replace('<!--app-head-->', mod.renderHead('development'))
      },
    },
  }
}

// Root-absolute base: the site is served from the domain root (decision D-08).
export default defineConfig({
  base: '/',
  define: {
    __BUILD_YEAR__: JSON.stringify(buildYear),
  },
  plugins: [react(), devHeadInjection()],
})
