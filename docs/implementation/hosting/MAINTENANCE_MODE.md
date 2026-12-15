# Maintenance mode: take the site offline without deleting it

Client request (2026-12-15): "Retain the original development project, unpublish pages and hosting backup, while we working, update and confirming the info."

## What changes
- `public/maintenance.html`: a plain page that only says "Temporary Unavailable" (no logo, no external files, `noindex`).
- `public/.htaccess`: a MAINTENANCE MODE block. While a file named `maintenance.on` exists in the site root, every URL returns **HTTP 503** with the maintenance page. 503 tells Google the outage is temporary, so the site isn't dropped from search.
- `public/maintenance.on`: empty switch file.
- Nothing else. All site code, pages and images stay in the repo and on the server.

Tested on Apache 2.4: with the switch on, `/`, `/index.html` and any other path return 503 + maintenance page, . With the switch removed, the normal homepage returns 200.

## Step 1: back up the live hosting (before touching anything)
In Hostinger hPanel:
1. **Websites → Manage → Files → Backups**: generate a new backup (or download the latest files backup).
2. Also **File Manager → public_html**: select all, *Compress* to a .zip, and *Download* it. Keep it with the date in the name, e.g. `saudiinvestmentgroupmalaysia-public_html-2026-12-15.zip`.
3. Separately download the current live `public_html/.htaccess` as `.htaccess.live-backup`.

## Step 2: turn maintenance ON
Upload the contents of the `upload/` folder into `public_html/`:
- `.htaccess` (replaces the live one; it is the repo's `.htaccess` plus the maintenance block)
- `maintenance.html`
- `maintenance.on`

Check: open https://saudiinvestmentgroupmalaysia.com/ in a private window. You should see the maintenance page. `curl -sI https://saudiinvestmentgroupmalaysia.com/` should show `HTTP/... 503`.
If the site shows a 500 error instead, re-upload `.htaccess.live-backup` as `.htaccess` (instant rollback).

## Step 3: turn maintenance OFF (when the info is confirmed)
In File Manager, delete or rename `public_html/maintenance.on` (e.g. to `maintenance.off`). The site is live again immediately. Nothing else to change.
Before the next normal deploy, also delete `public/maintenance.on` from the repo, or the fresh upload will switch maintenance back on.

## Wording
The page shows only "Temporary Unavailable". Edit the `<h1>` (and `<title>`) in `maintenance.html` to change it.
