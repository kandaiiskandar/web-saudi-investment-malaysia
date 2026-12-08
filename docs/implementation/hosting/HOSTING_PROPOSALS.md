# Hosting Proposals — for release review only (Amendment E)

**Status:** Proposed · **Not applied.** · **Date:** 2026-12-09

The working `public/.htaccess` from the Hello World deployment is **unchanged** in Phase 3 and is still copied into the build output. The files in this folder are proposals for the release review. Nothing here has been tested on Hostinger, and a clean local syntax review is **not** evidence that Hostinger's server (Apache or LiteSpeed — unverified) accepts every directive.

| File | Purpose | Risk if applied unverified |
|------|---------|----------------------------|
| `htaccess.proposed` | HTTPS + non‑www 301, narrower caching, security headers, CSP Report‑Only, custom 404 | An unsupported directive (for example `<If>`) can make every request return HTTP 500 |
| `404.proposed.html` | Static, `noindex` custom 404 page | Low; only active once `ErrorDocument 404 /404.html` is added and the file is placed in `public/` |

## Known issue in the current (kept) `.htaccess`

The current rule caches every `js|css|svg|png|jpg|jpeg|webp|woff2` response for one year as `immutable`. That is safe for Vite's hashed files in `/assets/`, but **not** for un‑hashed public files. Phase 3 mitigates this by giving every public asset a versioned filename (`…-v1.svg`, `open-sans-latin-wght-v44.woff2`, `og-image-placeholder-v1.jpg`). Keep doing this: when an image is replaced, use a new filename (`…-v2…`) instead of overwriting.

Note also that `robots.txt` and `sitemap.xml` are not matched by the current rule, so they get the server default caching.

## Suggested rollout (after explicit approval)

1. Keep a copy of the live `.htaccess`.
2. Apply **one block at a time** on production, checking the site after each: (a) redirects → (b) `ErrorDocument` + `404.html` → (c) cache rules → (d) security headers → (e) CSP Report‑Only.
3. If any step returns HTTP 500, restore the previous file immediately.
4. Verify with `curl -sI http://saudiinvestmentgroupmalaysia.com/`, `curl -sI https://www.saudiinvestmentgroupmalaysia.com/` (expect a single 301 to `https://saudiinvestmentgroupmalaysia.com/`), `curl -sI https://saudiinvestmentgroupmalaysia.com/does-not-exist` (expect 404), and check the response headers.
5. Raise HSTS `max-age` only after HTTPS has been stable on both apex and `www`.

## CSP note

The prerendered page contains one inline script, `document.documentElement.classList.add('js')`, used for the no‑JavaScript navigation fallback. An enforced CSP must allow it with a hash. Its SHA‑256 is recorded in `htaccess.proposed` and must be recalculated if the script text changes:

```bash
printf "%s" "document.documentElement.classList.add('js')" | openssl dgst -sha256 -binary | openssl base64
```

The JSON‑LD block is a data block and is not subject to `script-src`.
