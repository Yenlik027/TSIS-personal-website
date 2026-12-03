# TSIS #01 personal website

A three-language (Kazakh, Russian, English) personal website built for the KBTU Software Engineering assignment **TSIS #01 — Vibe-Coded Personal Website**. It presents education, completed subjects, achievements and extracurricular activities, hobbies, projects, future plans and a contact method.

## Student

- **Name:** Yerkin Yenlik (Еркін Еңлік / Еркин Енлик)
- **Student ID:** 24B031749
- **Programme:** Information Systems, 3rd year, KBTU
- **Group:** Tuesday 16:00–19:00

## Links

- **Live site:** https://yenlik-yerkin.freedev.app
- **Repository:** https://github.com/Yenlik027/tsis01-24B031749
- **Release:** tag `v1.0` (its full SHA is in `submission/04_Demo.txt` and in the submission form)
- **Vibe-coding tool:** Claude Code (Anthropic) desktop app, model Claude Opus 5.5 — runs locally, so there is no public project page
- **Hosting:** InfinityFree (free plan, free subdomain, HTTPS)

## Scope

| Feature | Requirements |
|---|---|
| Single page with anchor sections + custom 404 page | FR-01 – FR-13, FR-15 |
| Language switch KZ / RU / EN on every page, English by default, choice remembered in `localStorage`, `<html lang>` updated | FR-02 – FR-04 |
| Own profile photo with translated `alt` text | FR-16 |
| Client-side compose-message form with translated validation; opens the visitor's email app (no data sent or stored) | FR-14 |
| Responsive layout (320–1920 px), keyboard accessible, WCAG 2.1 AA contrast | NFR-01, NFR-03 |
| No cookies set by the site, no analytics, CDNs or external requests | NFR-04 – NFR-06 |

**Out of scope:** login, blog / CMS, server-side code, databases, frameworks, build tools, animations, social links. The site has no authentication (`has_auth: false`).

**Tech:** static HTML, CSS and vanilla JavaScript — no framework, no build step, no server-side code.

## How to run

The language files are loaded with `fetch()`, which browsers block for pages opened directly from disk (`file://`). Run a small local web server from the `src/` folder:

```bash
cd src
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The 404 page can be checked at <http://localhost:8000/404.html>.

### Deploy to InfinityFree

1. In the InfinityFree dashboard: **Hosting Accounts → Manage → File Manager → `htdocs`**.
2. Delete the old site files in `htdocs` (the File Manager's **Upload & Unzip** does not overwrite existing files).
3. Upload the **contents of `src/`** so that `index.html` is directly inside `htdocs`: `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `lang/`, `images/`. Nothing outside `src/` is uploaded.
4. HTTPS: a free InfinityFree subdomain (`*.freedev.app`) is already covered by the host's certificate; a separate certificate cannot and need not be issued. Check that `https://` opens without a warning and that `http://` redirects.
5. Check every language, the menu, the form, the 404 page and the mobile layout on the live URL.
6. After changing `src/css/styles.css` or `src/lang/*.json`, raise the version in `?v=` (in both HTML files and `LANG_VERSION` in `src/js/i18n.js`).
7. Tag the release: `git tag v1.0 && git push origin v1.0`.

**Hosting note:** InfinityFree puts a JavaScript browser check in front of the site (it loads `/aes.js` and sets a technical `__test` cookie). It cannot be turned off on the free plan and can block tools that check the site by URL, so upload HTML files to the W3C validator and use the WAVE browser extension.

### Translations

- Every visible string has a key in `data-i18n` (text) or `data-i18n-attr` (attributes such as `aria-label`, `alt`, `content`).
- `src/lang/en.json`, `ru.json` and `kk.json` must have **exactly the same keys** (96 each).
- English is also written in the HTML as the fallback (DD-04): when English text changes, update both the HTML and `en.json`.
- "Lachin Olympiad Judo", "Scolastica" and "Bukhar Zhuray 36" are never translated.

## Repository map

```
README.md                this file
AGENTS.md                instructions for AI coding agents
LICENSES.md              source, owner and licence of every asset and component
LICENSE                  MIT licence for the code
submission.json          data for the submission form
src/                     website files, uploaded to htdocs as they are
  index.html, 404.html, .htaccess
  css/styles.css
  js/i18n.js, js/nav.js, js/form.js
  lang/en.json, ru.json, kk.json
  images/profile.webp, favicon.svg, hero-lattice.svg
docs/
  01_requirements.md     T1: audience, goals, scope, risks, FR/NFR/US/AC, backlog
  02_content_privacy.md  T2: inventory, classification, risks, contact, privacy
  03_design.md           T3 design and UML; T4 implementation; T5 languages
  04_testing.md          T6: tests, automated and manual checks, defects, security
  05_ai_review.md        T7: AI workflow and agentic review decisions
  06_deployment.md       T8: launch evidence
  07_reflection.md       reflection (400–600 words)
  08_checkpoints.md      supervision checkpoints
  requirements.csv, tests.csv
  diagrams/              Mermaid sources, Excalidraw wireframes and PNG exports
  evidence/              screenshots, initial prompt, first output
ai/
  exchange-01.md … exchange-16.md   exact prompts and complete responses
submission/
  01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

## Licences

- **Code** (HTML, CSS, JavaScript, configuration): MIT — see [LICENSE](LICENSE).
- **Texts, personal information and photo:** © 2026 Yerkin Yenlik, all rights reserved; not covered by the MIT licence.
- No third-party libraries, fonts, icon sets or images are used. Details: [LICENSES.md](LICENSES.md).

## AI-assisted development

The project was developed with an AI coding assistant (Claude Code, Claude Opus 5.5) following a documented process: requirements → content and privacy → design → implementation → translations → testing → review → deployment. All facts on the site were provided and checked by the author. Every exchange is in `ai/`.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
