# Task 7 — Agentic code review: findings and decisions

- **Reviewer:** Claude Code (Claude Opus 5.5), asked to act as a senior code reviewer, review only (no file changes)
- **Scope:** `index.html`, `404.html`, `css/styles.css`, `js/*.js`, `lang/*.json`, `.htaccess`, `README.md`, `AGENTS.md`
- **Review areas:** requirements, security and privacy, accessibility, maintainability
- **Date:** 3 December 2026
- **Decisions:** made by the author after reading every finding

## Findings and decisions

| ID | Area | Severity | Finding | Decision | Justification | Commit |
|---|---|---|---|---|---|---|
| R-01 | Maintainability | Medium | README did not match the deployed project (placeholder URL, missing `hero-lattice.svg`, wireframes listed as PNGs, wrong SSL step, empty `fonts/` in the upload list) | **Accepted** | The README is a graded deliverable; wrong deployment steps would mislead anyone who repeats them | `e8d5a60` |
| R-02 | Requirements (FR-02, AC-02) | Medium | Race condition: clicking RU then KZ quickly could end in RU if `ru.json` arrived last, with RU stored as the choice | **Accepted** | Real defect: the visible state contradicts the last click. Reproduced before the fix (see evidence) | `4afb653` |
| R-03 | Accessibility / usability | Low–Medium | No fallback text when no email app opens | Not taken in this iteration | The email address is shown in the same section, directly above the form, so a fallback already exists on the page; candidate for the backlog | — |
| R-04 | Maintainability | Low | No cache-busting for CSS, JS and JSON | **Accepted with correction** | Version added to `styles.css` and the language files only, not to the scripts. These are the files that change with content and design updates, and both stale-cache incidents in Task 6 involved them. Known cost: a returning visitor may keep an old script until the browser cache expires (seen once while verifying R-02); the scripts stay compatible with the new file URLs | `6060a02` |
| R-05 | Maintainability | Low | `.htaccess` comment said the redirect should be enabled "only after SSL is active", although it is enabled and working | **Accepted** | Misleading comment could make a future maintainer disable HTTPS | `e7f24d4` |
| R-06 | Accessibility | Low | Language buttons do nothing without JavaScript | Not taken in this iteration | Hiding them would also hide that other languages exist; very few visitors browse without JavaScript. Backlog | — |
| R-07 | Maintainability | Low (opinion) | `SUPPORTED` languages listed separately from the buttons | Not taken in this iteration | With 3 languages and 2 pages the duplication is small, and the fixed list protects against a typo in the markup | — |
| R-08 | Accessibility (WCAG 1.3.2) | Low (opinion) | Statistics are shown number-first (CSS `column-reverse`) but read label-first by screen readers | **Rejected** | Replacing `<dl>` with `<div>`s would remove the term/description semantics, and both reading orders make sense, so WCAG 1.3.2 (meaningful sequence) is already met | — |

**Summary:** 3 accepted (R-01, R-02, R-05), 1 accepted with correction (R-04), 1 rejected (R-08), 3 not taken in this iteration (R-03, R-06, R-07; candidates for the backlog).

## Verification of the changes (local, 3 December 2026)

| Check | Result |
|---|---|
| R-02 race test: `ru.json` delayed to 800 ms, `kk.json` to 100 ms, click RU then KZ | **Before the fix** (old cached script): final language `ru`, RU pressed, `ru` stored — defect reproduced. **After the fix:** final language `kk`, `lang="kk"`, KZ pressed, `kk` stored; the stale RU response returned `false` |
| R-04 | Requests go to `/lang/ru.json?v=1.1`, `/lang/kk.json?v=1.1`; stylesheet `/css/styles.css?v=1.1` |
| Regression: form errors | Empty submit in RU shows «Введите ваше имя.»; after switching to EN the error is re-translated to "Please enter your name." |
| Regression: failed requests | 0 |
| Syntax | `node --check js/i18n.js` passes |

## Deployment of the review changes (live site, 3 December 2026)

- The first upload archive contained only `js/i18n.js`, but the instruction said to replace the whole `js/` folder, so `nav.js` and `form.js` were missing on the live site for a few minutes (menu and form not working). Found by checking every file on the live site after the upload; fixed by uploading all three scripts.
- After the fix: `i18n.js`, `nav.js`, `form.js` return 200, 0 failed requests, the mobile menu opens (`aria-expanded="true"`), the empty form shows the Kazakh error «Атыңызды енгізіңіз.», and the new `i18n.js` (with the R-02 fix) and `styles.css?v=1.1` are served.
- Lesson: an upload archive must be checked against the list of files that the instruction tells you to delete.
