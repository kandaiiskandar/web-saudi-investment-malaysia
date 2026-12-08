# web-saudi-investment-malaysia

A simple, static "Hello, World!" landing page built with **React**, **Vite** and **TypeScript**.
Its purpose is to test deploying a website from GitHub to **Hostinger Single Web Hosting**.

There is no backend, database, authentication or external API. The build output is plain HTML, CSS and JavaScript.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (22.23.5 recommended, pinned in `.tool-versions` for asdf/mise and `.nvmrc` for nvm). Check with `node -v`.

Pinned versions: React 19.2.0, Vite 6.4.6, @vitejs/plugin-react 4.7.0, TypeScript 5.9.3.

If an install failed earlier, delete `node_modules` and `package-lock.json` first, then run `npm install` again.

## Local development

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
```

This type-checks the code and writes the production files to the `dist/` folder.
To preview the production build locally:

```bash
npm run preview
```

## Project structure

```
public/          Static files copied as-is into dist/ (favicon, .htaccess)
src/App.tsx      The landing page (navbar, hero, footer)
src/index.css    Styles
src/main.tsx     React entry point
index.html       HTML template
vite.config.ts   Vite config (uses a relative base path)
```

## Deploying to Hostinger Single Web Hosting

Hostinger Single Web Hosting serves static files with Apache, so you only upload the **contents** of `dist/` (not the folder itself, and not the source code).

1. Run `npm run build`.
2. Log in to Hostinger hPanel and open **Files → File Manager** for your website (or connect with FTP).
3. Open the `public_html` folder and delete the default `default.php` / `index.php` placeholder, if present.
4. Upload everything **inside** `dist/` into `public_html`, so it looks like this:

   ```
   public_html/
   ├── .htaccess
   ├── favicon.svg
   ├── index.html
   └── assets/
       ├── index-xxxx.css
       └── index-xxxx.js
   ```

5. Visit your domain. You should see "Hello, World!".

Notes:

- `.htaccess` is a hidden file. On macOS press `Cmd + Shift + .` in Finder to show it, and make sure your FTP client shows hidden files. The site still works without it; it only adds caching, compression and disables directory listing.
- The Vite `base` is set to `./`, so the site also works when uploaded to a subfolder (for example `public_html/test/`).
- Re-run `npm run build` and re-upload `dist/` after every change. Delete the old files in `assets/` first, because file names change with each build.

### Deploying from GitHub (optional)

Hostinger's **Git** feature (hPanel → Advanced → Git) clones a repository into `public_html` but does **not** run `npm run build`. To deploy from GitHub you can either:

- upload the built `dist/` contents manually as described above, or
- use a GitHub Action that builds the site and uploads `dist/` to Hostinger over FTP, or pushes `dist/` to a separate branch that Hostinger pulls from.
