# Ladon website

Website and user manual for **Ladon**, the security camera app by ghosted.technologies.
Plain HTML and CSS, served by GitHub Pages from the `main` branch.

- `index.html` — home page
- `manual.html` — user manual
- `downloads/ladon_v0.2.N_beta.apk` — the Android app the Download button links to. To publish a new version, swap in the new file (keep the `ladon_v0.2.N_beta.apk` name) and update the link and version text in `android.html` and `downloads.html`.
- `downloads/Ladon-User-Manual.pdf` — PDF copy of the manual. After editing `manual.html`, rebuild it with `node tools/make-manual-pdf.js "$PWD/manual.html" "$PWD/downloads/Ladon-User-Manual.pdf"` (needs Playwright + Chromium).
