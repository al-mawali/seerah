# Seerah · سيرة
Offline-first CV builder (English / Arabic). Static site: no build step, no server.

## Deploy on GitHub Pages
1. Push these files to the repo root (`index.html`, `app.js`, `style.css`, `sw.js`, `manifest.webmanifest`, `icon.svg`).
2. Settings → Pages → Deploy from branch → `main` / `(root)`.
3. Optional custom domain: add `seerah.al-mawali.com` in Pages settings and a CNAME DNS record to `<user>.github.io`.

## On-prem
Copy the folder to any static web server (Nginx, Apache, IIS). HTTPS is required for offline install (service worker).

## CDN libraries (cached on first visit for offline use)
- IBM Plex Sans Arabic: Google Fonts
- html2pdf.js 0.10.1: cdnjs (PDF export)
- docx 8.5.0: jsDelivr (Word export)
For a fully air-gapped intranet, download these three and change the URLs in `index.html` and `SRC` in `app.js`.

## Releasing
Bump `V` in `sw.js` on every release so installed users get the update.

Developed by Habib AlMawali / حبيب المعولي — https://habib.al-mawali.com
