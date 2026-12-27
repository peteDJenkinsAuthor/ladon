# Ladon website

Website and user manual for **Ladon**, the security camera app by ghosted.technologies.
Plain HTML and CSS, served by GitHub Pages from the `main` branch.

- `index.html` — home page
- `manual.html` — user manual. It describes the version people can download.
- `tv.html` — the TV version (beta).
- `downloads/ladon_v1.0.0.apk` — Android phones, Android TV, Google TV, Shield. `downloads/ladon_v1.0.0_firetv.apk` — Fire TV. `tv.apk` and `firetv.apk` are short addresses for typing on a TV: small copies of the same files.
- `downloads/parts/` — the Windows and Mac apps, cut into pieces because GitHub won't take a file over 100 MB. `site.js` joins them in the browser. To publish a new one: `split -b 90m -d -a 3 --numeric-suffixes=1 FILE downloads/parts/FILE.`, then update `data-parts`, `data-sha` (one SHA-256 per piece), `data-size` and `data-name` on the download button.
- Update the SHA-256 table in `downloads.html` whenever a file changes.
- `downloads/Ladon-User-Manual.pdf` — PDF copy of the manual. After editing `manual.html`, rebuild it with `node tools/make-manual-pdf.js "$PWD/manual.html" "$PWD/downloads/Ladon-User-Manual.pdf"` (needs Playwright + Chromium).
- `dl.js` shows the download percentage inside every download button and checks the file's SHA-256 (`data-size` and `data-sha` on the link; update both when a file changes).
