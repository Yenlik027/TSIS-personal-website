# AGENTS.md — instructions for AI coding agents

## Scope

Static, three-language (KZ / RU / EN) personal website of Yerkin Yenlik, a 3rd-year Information Systems student at KBTU. Requirements baseline v1.1 (FR-01 – FR-16, NFR-01 – NFR-09, AC-01 – AC-18) and design decisions DD-01 – DD-06 are defined in the project report.

**Repository layout:** website files in `src/` (uploaded to `htdocs` as they are); documentation in `docs/`; AI exchanges in `ai/`; submission files in `submission/`.

**In scope:** content sections, language switching, responsive layout, accessibility, compose-message form (mailto), 404 page, deployment files.
**Out of scope — do not add:** authentication, back-end code (PHP, Node), databases, frameworks (React, Vue, Bootstrap, Tailwind), build tools, CDNs, analytics, cookies, animations, social media links, galleries.

## Commands

| Task | Command |
|---|---|
| Run locally | `cd src && python3 -m http.server 8000`, then open http://localhost:8000 |
| Check that language files have identical keys | Run the key comparison snippet below from `src/` |
| Validate HTML | https://validator.w3.org/ (upload `src/index.html` and `src/404.html`) |
| Accessibility / performance | Chrome DevTools → Lighthouse (mobile and desktop) |

Key comparison snippet:

```bash
python3 - <<'EOF'
import json
def keys(d, p=""):
    out = set()
    for k, v in d.items():
        out |= keys(v, p + k + ".") if isinstance(v, dict) else {p + k}
    return out
base = keys(json.load(open("lang/en.json", encoding="utf-8")))
for code in ("ru", "kk"):
    other = keys(json.load(open(f"lang/{code}.json", encoding="utf-8")))
    print(code, "missing:", sorted(base - other), "extra:", sorted(other - base))
EOF
```

## Conventions

- **HTML:** semantic elements (`header`, `nav`, `main`, `section`, `footer`); every section has an `id` used by the navigation and an `aria-labelledby` heading. Absolute asset paths (`/css/...`, `/js/...`) so `404.html` works at any URL.
- **Translations:** every visible string has a key. Text → `data-i18n="section.key"`; attributes → `data-i18n-attr="attr:section.key; attr2:key2"`. English stays in the HTML as fallback (DD-04) and must match `lang/en.json`.
- **Language files:** `lang/en.json`, `lang/ru.json`, `lang/kk.json` must always have identical keys. Never leave a key out of one file.
- **Proper names** "Lachin Olympiad Judo", "Scolastica", "Bukhar Zhuray 36" are never translated.
- **CSS:** one file, mobile-first, custom properties in `:root`, breakpoints at 600 px and 960 px, no animations or transitions, visible `:focus-visible` outline, contrast ≥ 4.5:1.
- **JavaScript:** vanilla ES2017+, one IIFE per file, `"use strict"`, no global variables except `window.I18n`. Modules communicate through the `i18n:change` event.
- **Automated-check markers (do not remove):** language buttons `data-testid="lang-kk" / "lang-ru" / "lang-en"`, menu button `data-testid="menu"`, content blocks `data-section="intro" / "education" / "subjects" / "activities" / "projects" / "plans" / "contact" / "privacy"`; `<meta charset="utf-8">`, viewport meta and a meaningful `<title>` on every page.
- **Commits:** small and meaningful, e.g. `feat(i18n): ...`, `fix(form): ...`, `docs: ...`, referencing requirement IDs where useful.

## Rules

1. **No invented facts.** Use only the facts in the requirements baseline. Never add achievements, projects, skills, grades or dates that the author has not confirmed.
2. **No personal data** beyond what is classified as Public: no phone number, home address, ID numbers, grades, date of birth or documents.
3. **No secrets** in any file (passwords, FTP details, API keys, tokens).
4. **No external requests at runtime:** no CDN fonts, icons or scripts; only `https://` and relative URLs.
5. **Keep language files in sync** and update English in both the HTML and `en.json`.
6. Explain every change in terms of requirement IDs; the author must be able to explain all code.

## Acceptance criteria (summary)

| ID | Criterion |
|---|---|
| AC-01 | Name, introduction, photo and language selector visible without scrolling at 1366 px |
| AC-02 | Switching RU → KZ translates all text and `<title>`, sets `lang="kk"`, keeps the current section |
| AC-03 | First visit shows English; a chosen language persists after reload |
| AC-04 | Kazakh letters ә ғ қ ң ө ұ ү һ і render correctly on the live HTTPS site |
| AC-05 | Education: KBTU, Information Systems, 3rd year; Republican Physics and Mathematics School, Almaty, 2021–2024 |
| AC-06 | Five subjects with descriptions in the selected language |
| AC-07 | Judo 2018; activities 2022–2024; "Bukhar Zhuray 36" identical in all languages; nothing invented |
| AC-08 | At 375 px: no horizontal scroll, readable text, working menu button |
| AC-09 | Lighthouse Performance (mobile) ≥ 85 |
| AC-10 | Email link opens a draft to y_yerkin@kbtu.kz; no phone number, address or social links anywhere |
| AC-11 | Invalid form input blocks submission and shows inline errors in the selected language; errors re-translate on language switch |
| AC-12 | Privacy statement: what is published, what is omitted, no visitor data collected |
| AC-13 | `http://` redirects to `https://` with a valid certificate |
| AC-14 | All interactive elements reachable with Tab and have visible focus |
| AC-15 | Lighthouse Accessibility ≥ 90; no image without `alt` |
| AC-16 | Photo has `alt` in the selected language and no EXIF metadata |
| AC-17 | Valid input opens the email app with recipient, subject and body pre-filled; no network request |
| AC-18 | Validation errors are announced and focus moves to the first invalid field |

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
