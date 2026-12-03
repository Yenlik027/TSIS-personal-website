---
id: 14
date: 2026-12-03
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: review
---
# Exchange 14 — Task 7: agentic code review

## Prompt summary

Asked the assistant to act as a senior code reviewer of all files against requirements, security, accessibility and maintainability, without changing files, with file and line evidence.

## Exact prompt

````text
Task 7 — Agentic code review.

Act as a senior code reviewer. Review the code of my personal website repository (the project folder you are working in: index.html, 404.html, css/styles.css, js/i18n.js, js/nav.js, js/form.js, lang/*.json, .htaccess, README.md, AGENTS.md). Do NOT change any files yet — this step is review only.

Review it against these four areas:
1. Requirements — does the code actually implement FR-01 – FR-16 and NFR-01 – NFR-09 and the acceptance criteria from Task 1? Point out anything missing, partial or different from the requirement.
2. Security and privacy — headers and CSP in .htaccess, input handling in the form, mailto construction, anything that could leak personal data, anything that weakens HTTPS.
3. Accessibility — keyboard use, focus management, ARIA usage, labels and error messages, language attributes, contrast, reduced motion.
4. Maintainability — duplication, naming, comments, dead code, consistency between index.html/404.html and the JSON files, how easy it is to add a new section or a fourth language, documentation accuracy (README / AGENTS.md vs the real code).

For every finding give:
- an ID (R-01, R-02, …),
- area (Requirements / Security / Accessibility / Maintainability),
- file and line number,
- what the problem is and why it matters (with evidence from the code, not guesses),
- severity (High / Medium / Low),
- a concrete suggested fix.

Give between 6 and 10 findings, ordered by severity. Be honest: if something is already good, do not invent a problem. If a finding is a matter of opinion or has a trade-off, say so — I will decide for each finding whether to accept it, accept it with a correction, or reject it, and I need to justify each decision in my report.

End with a short summary table: ID | area | severity | one-line suggestion.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Code review: personal website (Task 7)

**Scope:** `index.html`, `404.html`, `css/styles.css`, `js/i18n.js`, `js/nav.js`, `js/form.js`, `lang/*.json`, `.htaccess`, `README.md`, `AGENTS.md`. I read every file in full and changed nothing.

## Already good (no finding)

- **Security.**
  - The CSP is strict: `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, and there are no inline scripts or styles.
  - HTTPS redirect and HSTS are in place.
  - Every form value goes into the mailto link through `encodeURIComponent` (`form.js:98-100`).
  - Nothing is sent to a server.
  - No secrets or personal data beyond the Public list.
- **Accessibility.**
  - Skip link, labelled sections, and `aria-expanded` / `aria-controls` / `aria-pressed`.
  - `aria-invalid` and `aria-describedby` on form errors; focus moves to the first invalid field (AC-18).
  - `lang` is set on the language names.
  - Visible `:focus-visible`, no motion at all, and a no-JS fallback for the mobile menu (`styles.css:276`).
- **Requirements.** I traced FR-01 – FR-16 to the sections, each marked with an FR comment in `index.html`. The three JSON files have identical keys.

## Findings

### R-01: README is out of date
- **Area:** Maintainability (documentation accuracy)
- **Severity:** Medium
- **Where:** `README.md:5`, `:32-35`, `:61`, `:64`
- **Problem:** The README no longer matches the deployed project.
  - Line 5 still says the live URL is "to be added after deployment".
  - Line 33 lists the images without `hero-lattice.svg`.
  - Line 35 says `docs/wireframes/` contains PNG wireframes, but the folder holds only `.gitkeep`.
  - Line 61 tells you to upload the empty `fonts/` folder.
  - Line 64 (step 4) says to issue a free SSL certificate. During deployment we found that a free InfinityFree subdomain cannot get its own certificate and is already covered.
- **Why it matters:** The README is a graded deliverable (Task 4 and Task 8). A reviewer who follows it will get wrong instructions.
- **Fix:**
  - Put in the real URL `https://yenlik-yerkin.freedev.app`.
  - Fix the file list.
  - Either add the wireframe images or point to where they are (the report).
  - Rewrite step 4: the subdomain is covered automatically; only check that `https://` works.
  - Mention the InfinityFree browser check (the `__test` cookie).

### R-02: Language switching has a race condition
- **Area:** Requirements (FR-02, AC-02)
- **Severity:** Medium
- **Where:** `js/i18n.js:139-171`
- **Problem:** `pending` only blocks a second click on the *same* language. If a visitor clicks **RU** and then **KZ** before `ru.json` has loaded, both requests are in flight, and whichever finishes **last** wins.
  - If `ru.json` arrives after `kk.json`, the page ends up in Russian.
  - The RU button is marked pressed, and `localStorage` stores `ru`, although the visitor chose KZ last.
  - This is most likely on a slow mobile network or on shared free hosting, and only before each file is cached.
- **Why it matters:** The visible state contradicts the user's last action.
- **Fix:** Give each request a counter and ignore stale responses:
  ```js
  let requestId = 0;
  // in setLanguage, before the await:
  const myRequest = ++requestId;
  dict = await load(code);
  if (myRequest !== requestId) return false;   // a newer click won
  ```

### R-03: The form gives no fallback when no email app opens
- **Area:** Accessibility / usability (FR-14, AC-17)
- **Severity:** Low – Medium
- **Where:** `js/form.js:112-113`; message text in `index.html:271` and `form.handoff` in `lang/*.json`
- **Problem:** After a valid submit, the code sets `window.location.href` to a `mailto:` link and shows "Your email app will open…". On many desktop computers (for example Chrome on Windows with no mail client set up) nothing happens. There is no error and no hint what to do next.
- **Why it matters:** The visitor may think the message was sent.
- **Fix:** Extend the `form.handoff` text in all three languages, e.g. "Your email app will open with the message ready to send. If nothing opens, write to y_yerkin@kbtu.kz." The browser cannot reliably tell whether a mail app opened, so a clear text is the honest solution.

### R-04: No cache-busting for CSS, JS and JSON
- **Area:** Maintainability / dependability
- **Severity:** Low
- **Where:** `index.html:9-12`, `404.html:10-11`, `js/i18n.js:21` and `:89`
- **Problem:** The files are requested by fixed names (`/css/styles.css`, `/lang/kk.json`). Testing already showed the effect twice.
  - After the D-03 re-upload, the browser used the old `styles.css`.
  - During the D-11 retest, the browser served the old `kk.json` from cache.
- **Why it matters:** Returning visitors can see an outdated design or text after an update.
- **Fix:** Add a version to the links (`/css/styles.css?v=1.1`, the same for the scripts and `LANG_PATH + code + ".json?v=1.1"`), and bump it on each release.
- **Trade-off:** The version has to be changed by hand. Another option is a short `Cache-Control` header in `.htaccess`, but the host may override it.

### R-05: Misleading comment in `.htaccess`
- **Area:** Maintainability (comments)
- **Severity:** Low
- **Where:** `.htaccess:17-19`
- **Problem:** The comment says "Enable only AFTER the free SSL certificate is active…", but the redirect is enabled and HTTPS works. A future maintainer may think it is still pending, or disable it.
- **Fix:** Replace the comment with: "HTTP → HTTPS redirect. The free subdomain is covered by the host's certificate (verified 3 Dec 2026). `X-Forwarded-Proto` is checked because InfinityFree terminates TLS at a proxy."

### R-06: Language buttons do nothing without JavaScript
- **Area:** Accessibility
- **Severity:** Low
- **Where:** `index.html:22-26`, `404.html:20-24`, `css/styles.css:276-279`
- **Problem:** Without JavaScript the mobile menu is handled correctly: `@media (scripting: none)` shows the full menu. But the KZ / RU / EN buttons stay visible and focusable, and pressing them does nothing.
- **Why it matters:** These are controls that look working but are not.
- **Fix:** Add `.lang-switch { display: none; }` inside the existing `@media (scripting: none)` block.
- **Trade-off:** Visitors without JavaScript then see only English with no hint that other languages exist. Very few visitors browse without JavaScript.

### R-07: Supported languages are listed in several places
- **Area:** Maintainability (adding a 4th language)
- **Severity:** Low
- **Where:** `js/i18n.js:18`, `index.html:23-25`, `404.html:21-23`
- **Problem:** Adding a language needs edits in four places: the `SUPPORTED` array, the buttons in both HTML files, and a new JSON file. If the array and the buttons get out of sync, a button silently does nothing, because `setLanguage` returns `false`.
- **Fix:** Build the list from the markup: `const SUPPORTED = [...document.querySelectorAll("[data-lang]")].map(b => b.dataset.lang);`.
- **Trade-off (opinion):** The fixed list is also a safety check against a typo in the markup. With only 3 languages and 2 pages, the duplication is small. It is reasonable to keep it and document the steps in AGENTS.md instead.

### R-08: Statistics read in a different order than they look
- **Area:** Accessibility (WCAG 1.3.2)
- **Severity:** Low
- **Where:** `css/styles.css:386`, `index.html:79-96`
- **Problem:** `flex-direction: column-reverse` shows the number above the label ("3rd" / "YEAR AT KBTU"). A screen reader reads the markup order: "year at KBTU, 3rd".
- **Assessment (opinion, likely no change):** `<dl>` requires `<dt>` before `<dd>`, so the markup cannot be swapped without dropping the description-list semantics. Both reading orders make sense, so WCAG 1.3.2 is still met.
- **Fix if wanted:** Replace `<dl>` with `<div>`s and put the number first. That loses the term/description pairing, so the change has a real cost.

## Summary

| ID | Area | Severity | Suggestion |
|---|---|---|---|
| R-01 | Maintainability | Medium | Update README: live URL, file list, wireframes, SSL step, host check |
| R-02 | Requirements | Medium | Ignore stale language responses with a request counter |
| R-03 | Accessibility / usability | Low–Medium | Add "if nothing opens, write to …" to the handoff message (3 languages) |
| R-04 | Maintainability | Low | Add `?v=` version to CSS, JS and JSON URLs |
| R-05 | Maintainability | Low | Replace the outdated "enable only after SSL" comment |
| R-06 | Accessibility | Low | Hide the language switch when scripting is unavailable |
| R-07 | Maintainability | Low (opinion) | Derive `SUPPORTED` from the buttons, or document the steps |
| R-08 | Accessibility | Low (opinion) | Change stats markup order — probably not worth it |

---

Скопируй мой ответ целиком для `03_AI_Evidence`. Дальше тебе нужно решить по каждому пункту: **accept / correct / reject**.

Задание требует минимум 3 accept, 1 «принять с исправлением» и 1 reject, и у каждого решения должна быть своя причина. Напиши своё решение по каждому пункту.

Если не знаешь, как решить, вот мой вариант, а решение за тобой:
- **Accept:** R-01, R-02, R-05.
- **Accept с исправлением:** R-04 (версию ставим, но только на CSS и JSON) или R-03 (своя формулировка текста).
- **Reject:** R-08. Причина: замена `<dl>` ухудшит семантику, а WCAG и так соблюдён.

## Output used

Eight findings R-01 – R-08; decisions in docs/05_ai_review.md.

## Problems found

R-07 and R-08 were marked by the reviewer itself as matters of opinion; R-08 was rejected.

## Changes made

Decided on every finding (next exchange).

## Verification sources

Each finding checked against the cited file and line.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 14, screenshot 1](../docs/evidence/ai-screenshots/exchange-14-01.jpg)
![Exchange 14, screenshot 2](../docs/evidence/ai-screenshots/exchange-14-02.jpg)
![Exchange 14, screenshot 3](../docs/evidence/ai-screenshots/exchange-14-03.jpg)
![Exchange 14, screenshot 4](../docs/evidence/ai-screenshots/exchange-14-04.jpg)
![Exchange 14, screenshot 5](../docs/evidence/ai-screenshots/exchange-14-05.jpg)
![Exchange 14, screenshot 6](../docs/evidence/ai-screenshots/exchange-14-06.jpg)
