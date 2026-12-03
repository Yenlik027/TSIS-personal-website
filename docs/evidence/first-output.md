# First usable output (exact response)

The response to the initial prompt, 2 December 2026. The generated code itself is the first commit of the repository: `dbd3072` ("feat: initial version generated from requirements and design (Task 4)").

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
