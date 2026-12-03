---
id: 8
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: implementation
---
# Exchange 08 — Task 4: initial implementation prompt

## Prompt summary

The initial implementation prompt: generate the website from baseline v1.1 and the Task 3 design, using only confirmed facts.

## Exact prompt

````text
Task 3 is approved. KBTU start year: [2024]. Licence for my own code: MIT.

Now Task 4 — Implementation (first version). Generate the website from the approved requirements (baseline v1.1) and design (Task 3). This is my initial implementation prompt; I will save it and your first usable output as evidence.

Context:
- Follow the file structure from Task 3, Section 4 exactly.
- Architecture: single page with anchor sections + 404.html (DD-01), JSON-based i18n with English built into the HTML (DD-02, DD-04), plain CSS (DD-03), self-hosted Noto Sans (DD-05), vanilla JavaScript, no build step (DD-06).
- Content: use only the confirmed facts from baseline v1.1 and the Task 2 content inventory (name "Yerkin Yenlik", KBTU, Information Systems, 3rd year, Republican Physics and Mathematics School, Almaty, 2021–2024, judo 2018, three activities 2022–2024, hobbies, plans, y_yerkin@kbtu.kz, the approved privacy statement). Write short, neutral subject descriptions that describe what is studied in each course, without claiming expertise; I will verify them.
- Profile photo is not ready: use an accessible initials placeholder ("YY") that can later be replaced by images/profile.webp.

What to produce in this step:
1. Complete code for index.html, 404.html, css/styles.css, js/i18n.js, js/nav.js, js/form.js and lang/en.json, implementing FR-01 – FR-16 and the language mechanism from Task 3, Section 5.
2. lang/ru.json and lang/kk.json with the same keys as en.json, but with English values for now — I will translate them in the next step (Task 5).
3. .htaccess with HTTP→HTTPS redirect, ErrorDocument 404, UTF-8 charset and no directory listing.
4. README.md (overview, structure, how to run locally, how to deploy to InfinityFree, licences) and AGENTS.md (scope, commands, coding conventions, acceptance criteria AC-01 – AC-18, rules: no invented facts, no secrets, keep language files in sync).
5. .gitignore and LICENSE (MIT for code; state that texts and photo are all rights reserved).
6. Put the Mermaid diagrams from Task 3 into docs/diagrams/*.mmd.

Rules:
- Semantic HTML, visible focus styles, WCAG 2.1 AA contrast, no animations, mobile-first responsive CSS (320–1920 px).
- No external requests at runtime (no CDNs, no analytics).
- No placeholder text like "lorem ipsum" and no invented achievements or projects.
- Font and icon files: tell me exactly which files to download and from where, if you cannot add them yourself.

After generating, give me: a short summary of files created, how to run it locally, which acceptance criteria should already pass, and a list of known gaps for the next iteration.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

Writing the remaining project files (licence, diagrams), then I'll run the site locally to check it.

The photo circle is squeezed into an oval on desktop. Fixing that, then checking mobile, the language switch and the form.

# Task 4: first implementation, summary

The first working version of the website is generated, running locally and checked in a browser at 1366 px (desktop) and 375 px (mobile).

## 1. Files created

| File | Purpose | Requirements |
|---|---|---|
| [index.html](personal-website/index.html) | Single page: header, KZ/RU/EN selector, navigation, 8 sections, contact form, footer. English text built in. | FR-01 – FR-14, FR-16 |
| [404.html](personal-website/404.html) | Custom error page with a language selector and "Back to Home" | FR-15 |
| [css/styles.css](personal-website/css/styles.css) | Mobile-first layout (breakpoints at 600 and 960 px), AA contrast, focus ring, no animations | NFR-01, NFR-03 |
| [js/i18n.js](personal-website/js/i18n.js) | Loads `lang/*.json`, translates text and attributes, sets `<html lang>`, `localStorage`, English default, failure handling | FR-02 – FR-04 |
| [js/nav.js](personal-website/js/nav.js) | Mobile menu: `aria-expanded`, Escape key, closes after a link is chosen | FR-13 |
| [js/form.js](personal-website/js/form.js) | Validation, translated inline errors, focus on the first invalid field, mailto hand-off | FR-14 |
| [lang/en.json](personal-website/lang/en.json), `ru.json`, `kk.json` | 84 keys each, identical. RU and KZ still contain the English values. | NFR-07 |
| [.htaccess](personal-website/.htaccess) | HTTPS redirect, 404 page, UTF-8, security headers, no directory listing | NFR-05 |
| [README.md](personal-website/README.md), [AGENTS.md](personal-website/AGENTS.md), [LICENSE](personal-website/LICENSE), `.gitignore` | Documentation, agent instructions, MIT licence (code only) | Task 4 |
| `docs/diagrams/*.mmd`, [images/favicon.svg](personal-website/images/favicon.svg) | The 4 Mermaid diagrams; own favicon | Task 3 |

## 2. How to run it locally

From the `personal-website` folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## 3. What was verified in the browser

| Check | Result |
|---|---|
| Desktop layout at 1366 px: name, introduction, placeholder and selector visible without scrolling (AC-01) | ✅ |
| Mobile at 375 px: no horizontal scroll; the menu opens, closes and closes after a link is chosen (AC-08) | ✅ |
| Switching to RU: `lang="ru"`, choice saved, section position kept (AC-02, structure only) | ✅ |
| After a reload, the saved language is restored; English for first-time visitors (AC-03) | ✅ |
| Simulated failure loading a language file: text unchanged, notice shown, previous language stays selected | ✅ |
| Empty form: 3 inline errors and a summary, focus moves to the first invalid field (AC-11, AC-18) | ✅ |
| Invalid email gets its own message; a corrected field clears its error | ✅ |
| `404.html` displays correctly | ✅ |
| Language files have identical keys; every key used in the HTML exists | ✅ |

Found and fixed during the check: on desktop the photo placeholder was squeezed into an oval, so I added `flex-shrink: 0` to keep it round.

**Not verifiable locally:**
- The **valid** form submission (AC-17) needs a real email app on your device, so test it manually.
- The HTTPS redirect and the `.htaccess` 404 page work only on InfinityFree. Python's local server ignores `.htaccess`.

## 4. Known gaps for the next iteration

1. **Kazakh and Russian translations** (Task 5). The RU and KZ files currently repeat the English text.
2. **Font files are missing.** Until they are added, the site falls back to the system font and the browser console shows two 404 errors. Download Noto Sans from fonts.google.com/noto/specimen/Noto+Sans, convert it to WOFF2 and put `NotoSans-Regular.woff2`, `NotoSans-Bold.woff2` and `OFL.txt` into `fonts/`. Alternatively, we can decide to use system fonts only.
3. **Photo (OI-03).** Replace the placeholder with `images/profile.webp`; the ready `<img>` line is in a comment in `index.html`.
4. **Deviation from the design.**
   - Icons: instead of Lucide, I drew three simple SVG icons myself, so no third-party licence is needed.
   - Form messages: these are stored in `data-msg-*` attributes rather than looked up through `t(key)`.
   Diagrams 6b and 6c should be updated to match the code.
5. **Subject descriptions** are neutral drafts. You need to check that they match your actual KBTU courses.
6. **Git repository, first commit and deployment** have not been done yet.

---

*Для тебя:* сайт уже открыт во встроенном браузере справа, посмотри его. Для `03_AI_Evidence.pdf` сохрани свой промпт и этот ответ: это и есть «first usable output». Ещё сделай пару скриншотов сайта (десктоп и мобильный).

Следующий промпт будет про Task 5, переводы на казахский и русский. Скажи, когда будешь готова, и я дам текст.

If you want to keep this work, I can move this session to a folder you choose.

## Output used

First usable output: all site files, 84 identical language keys (RU / KZ still English), .htaccess, README, AGENTS, LICENSE, diagrams (commit dbd3072).

## Problems found

Photo placeholder squeezed into an oval (D-09, fixed at once); font files missing; Lucide icons replaced by own SVG; diagrams differed from the code.

## Changes made

First commit made; gaps planned for the next exchanges.

## Verification sources

Checked in a browser at 1366 px and 375 px: layout, menu, language switch structure, saved language, failure notice, form validation, 404 page.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 08, screenshot 1](../docs/evidence/ai-screenshots/exchange-08-01.jpg)
![Exchange 08, screenshot 2](../docs/evidence/ai-screenshots/exchange-08-02.jpg)
![Exchange 08, screenshot 3](../docs/evidence/ai-screenshots/exchange-08-03.jpg)
![Exchange 08, screenshot 4](../docs/evidence/ai-screenshots/exchange-08-04.jpg)
![Exchange 08, screenshot 5](../docs/evidence/ai-screenshots/exchange-08-05.jpg)
![Exchange 08, screenshot 6](../docs/evidence/ai-screenshots/exchange-08-06.jpg)
![Exchange 08, screenshot 7](../docs/evidence/ai-screenshots/exchange-08-07.jpg)
![Exchange 08, screenshot 8](../docs/evidence/ai-screenshots/exchange-08-08.jpg)
![Exchange 08, screenshot 9](../docs/evidence/ai-screenshots/exchange-08-09.jpg)
![Exchange 08, screenshot 10](../docs/evidence/ai-screenshots/exchange-08-10.jpg)
![Exchange 08, screenshot 11](../docs/evidence/ai-screenshots/exchange-08-11.jpg)
![Exchange 08, screenshot 12](../docs/evidence/ai-screenshots/exchange-08-12.jpg)
![Exchange 08, screenshot 13](../docs/evidence/ai-screenshots/exchange-08-13.jpg)
![Exchange 08, screenshot 14](../docs/evidence/ai-screenshots/exchange-08-14.jpg)
