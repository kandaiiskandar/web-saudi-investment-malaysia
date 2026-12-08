import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import App from './App'

// Build-time API consumed by scripts/prerender.mjs (never shipped to the browser).
export { renderHead } from './head/renderHead'
export { getReleaseManifest } from './release/manifest'
export { validateApprovals } from './release/validateApprovals'
export { escapeHtml, serializeJsonLd } from './head/escape'
export { SITE_URL, SITE_ORIGIN, LOCALE } from './config/site'

/** Routes that exist and may appear in the sitemap once approved. Future pages are added here. */
export const routes = [{ path: '/' as const }]

/** Render the homepage to static HTML (React 19 react-dom/static). */
export async function render(): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return new Response(prelude).text()
}
