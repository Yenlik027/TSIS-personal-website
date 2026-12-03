# Personal website — Yerkin Yenlik

A three-language (Kazakh, Russian, English) personal website built for the KBTU Software Engineering assignment **TSIS #01 — Vibe-Coded Personal Website**. It presents education, completed subjects, achievements, extracurricular activities, hobbies, projects, future plans and a contact method.

- **Live site:** https://yenlik-yerkin.freedev.app
- **Hosting:** InfinityFree (free plan, free subdomain, HTTPS)
- **Tech:** static HTML, CSS and vanilla JavaScript — no framework, no build step, no server-side code

## Features

| Feature | Requirements |
|---|---|
| Single page with anchor sections + custom 404 page | FR-01 – FR-13, FR-15 |
| Language switch KZ / RU / EN on every page, English by default, choice remembered in `localStorage` | FR-02 – FR-04 |
| Client-side compose-message form with translated validation; opens the visitor's email app (no data sent or stored) | FR-14 |
| Responsive layout (320–1920 px), keyboard accessible, WCAG 2.1 AA contrast | NFR-01, NFR-03 |
| No cookies, analytics, CDNs or external requests | NFR-04 – NFR-06 |

## Project structure

```
index.html          Single page: header, navigation, sections, contact form, footer (English text built in)
404.html            Custom "page not found" page
.htaccess           HTTPS redirect, 404 page, UTF-8, security headers, no directory listing
css/styles.css      All presentation (mobile-first, no animations)
js/i18n.js          Language selection, JSON loading, DOM translation, localStorage
js/nav.js           Mobile menu open/close
js/form.js          Form validation and mailto hand-off
lang/en.json        English strings
lang/ru.json        Russian strings   (same keys as en.json)
lang/kk.json        Kazakh strings    (same keys as en.json)
fonts/              (empty) place for optional self-hosted fonts — not uploaded
images/             favicon.svg, profile.webp (author's photo), hero-lattice.svg (hero background)
docs/diagrams/      Mermaid sources: sitemap, sequence diagrams, component diagram
docs/testing/       Task 6 test report (test cases, defects, manual checks, user test)
docs/wireframes/    placeholder; the desktop and mobile wireframes are in the project report (Task 3)
AGENTS.md           Instructions for AI coding agents
```

## Run locally

The language files are loaded with `fetch()`, which browsers block for pages opened directly from disk (`file://`). Run a small local web server from the project root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The 404 page can be checked at <http://localhost:8000/404.html>.

## Translations

- All visible text has a key in `data-i18n` (text) or `data-i18n-attr` (attributes such as `aria-label`, `alt`, `content`).
- `lang/en.json`, `lang/ru.json` and `lang/kk.json` must have **exactly the same keys**.
- English is also written directly in the HTML as the fallback (design decision DD-04). When you change English text, update both `index.html` / `404.html` **and** `lang/en.json`.
- Proper names "Lachin Olympiad Judo", "Scolastica" and "Bukhar Zhuray 36" are never translated.

## Deploy to InfinityFree

1. In the InfinityFree dashboard: **Hosting Accounts → Manage → File Manager → `htdocs`**.
2. Delete the default files in `htdocs` (e.g. `index2.html`).
3. Upload these files and folders so that `index.html` is directly inside `htdocs`:
   `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `lang/`, `images/`.
   Do **not** upload `docs/`, `fonts/` (empty), `README.md`, `AGENTS.md`, `LICENSE`.
   The File Manager's **Upload & Unzip** does not overwrite existing files: delete the old files in `htdocs` first.
   (Alternatively upload with an FTP client using the details from **FTP Details**.)
4. HTTPS: a free InfinityFree subdomain (e.g. `*.freedev.app`) is already covered by the host's certificate; a separate certificate cannot and need not be issued. Just check that `https://` opens without a warning.
5. Check `http://` → `https://` redirect, every language, the form and the mobile layout on the live URL.
6. After changing `css/styles.css` or `lang/*.json`, raise the version in `?v=` (in both HTML files and `LANG_VERSION` in `js/i18n.js`) so returning visitors do not get cached copies.
7. Tag the release in Git: `git tag v1.0 && git push --tags`.

**Hosting note:** InfinityFree puts a JavaScript browser check in front of the site (it loads `/aes.js` and sets a technical `__test` cookie). It is part of the free hosting and cannot be turned off. It can block tools that check the site by URL (W3C validator, the WAVE website), so upload the HTML files or use the WAVE browser extension instead.

## Licences

- **Code** (HTML, CSS, JavaScript, configuration): MIT — see [LICENSE](LICENSE).
- **Texts, personal information and photo**: © 2026 Yerkin Yenlik, all rights reserved. They are not covered by the MIT licence.
- **Fonts:** system font stacks only (no font files shipped, no third-party requests). Self-hosted Noto Sans / Playfair Display (SIL OFL 1.1) can be added later in `fonts/`.
- **Profile photo** (`images/profile.webp`): the author's own photo, resized to 720×960 WebP with all metadata removed.
- **Icons** (menu, close, mail): simple inline SVG shapes drawn for this project; no third-party icon set is used.

## AI-assisted development

This project was developed with an AI coding assistant (Claude Code, Claude Opus 5.5) following a documented process: requirements → design → implementation → testing → review → deployment. All facts on the site were provided and verified by the author.
