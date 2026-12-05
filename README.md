# Ladon website

Website and user manual for **Ladon**, the security camera app by ghosted.technologies.
Plain HTML and CSS, served by GitHub Pages from the `main` branch.

- `index.html` — home page
- `manual.html` — user manual
- `downloads/Ladon-latest.apk` — the app file the Download button links to. Replace it to publish a new version.
- `downloads/Ladon-User-Manual.pdf` — PDF copy of the manual. After editing `manual.html`, rebuild it with `node tools/make-manual-pdf.js "$PWD/manual.html" "$PWD/downloads/Ladon-User-Manual.pdf"` (needs Playwright + Chromium).
