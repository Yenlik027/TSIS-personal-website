# AI workflow and agentic review

## AI workflow

All exchanges used **Claude Code** (desktop app), model **Claude Opus 5.5**, on 2–3 December 2026. Exact prompts, complete responses and the evaluation of each are in [ai/exchange-01.md … exchange-16.md](../ai/) and in 03_AI_Evidence.pdf.

| Exchange | Stage | Topic | Result |
|---|---|---|---|
| [exchange-01](../ai/exchange-01.md) | planning | Task 1 requirements baseline | Draft v0.1; open questions Q-01 – Q-08 |
| [exchange-02](../ai/exchange-02.md) | planning | Answers Q-01 – Q-08 | Baseline v0.2 |
| [exchange-03](../ai/exchange-03.md) | planning | Answers Q-09 – Q-11 | Baseline v1.0 |
| [exchange-04](../ai/exchange-04.md) | planning | Agile plan | MoSCoW backlog, 2 iterations |
| [exchange-05](../ai/exchange-05.md) | planning | Task 2 content, privacy, ethics | Inventory, classification, risks, privacy draft |
| [exchange-06](../ai/exchange-06.md) | planning | Content decisions, open items | Baseline v1.1 (official names) |
| [exchange-07](../ai/exchange-07.md) | planning / design | Task 3 design and UML | Architecture, sitemap, wireframes, 4 diagrams, DD-01 – DD-06 |
| [exchange-08](../ai/exchange-08.md) | implementation | Task 4 initial prompt | First working site (commit dbd3072) |
| [exchange-09](../ai/exchange-09.md) | refactoring | First redesign | Rejected and reverted |
| [exchange-10](../ai/exchange-10.md) | implementation | Task 5 translations | KZ / RU files, terminology table |
| [exchange-11](../ai/exchange-11.md) | refactoring | Redesign with own photo | Accepted design (4f65d34, 5442a6f) |
| [exchange-12](../ai/exchange-12.md) | testing | Task 6 testing | 22 tests, D-01 – D-06 found and fixed |
| [exchange-13](../ai/exchange-13.md) | debugging | Personal email in commits | History rewritten, verified on a fresh clone |
| [exchange-14](../ai/exchange-14.md) | review | Task 7 agentic review | Findings R-01 – R-08 |
| [exchange-15](../ai/exchange-15.md) | refactoring / debugging | Applying review decisions | 4 commits; upload mistake found and fixed |
| [exchange-16](../ai/exchange-16.md) | deployment | Task 8 release | Live = repository check, tag, demo file, reflection |

**Example of AI output that was wrong or needed correction:** the first redesign (rejected by the author); the original font plan (self-hosted fonts were never shipped, causing 404s, D-03); the Task 3 diagrams that no longer matched the code (D-05); an upload archive that contained only one of three scripts, so the menu and form briefly stopped working on the live site — found by checking every file after upload and fixed.

## Context given to the agent

The assistant was asked to act as a senior reviewer of all source files against requirements, security and privacy, accessibility and maintainability, **without changing files**, and to give evidence (file and line) for each finding.

The agent had the whole repository, the requirements baseline v1.1 (FR, NFR, AC), the design decisions and `AGENTS.md` in its context. Exact prompt and complete response: [ai/exchange-14.md](../ai/exchange-14.md).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Update README to match the deployed project (live URL, file list, SSL step for free subdomains, cache versions, host check) | accepted | README is a graded deliverable; the old deployment steps were wrong | `e8d5a60`, `README.md` |
| R-02 | Ignore stale language responses with a request counter (clicking RU then KZ quickly could end in RU) | accepted | Real defect: the visible state contradicted the last click | `4afb653`, `src/js/i18n.js`; race test (RU delayed 800 ms): old code ended in `ru`, fixed code ends in `kk` |
| R-03 | Add "if nothing opens, write to …" to the form hand-off message | deferred | The address is already shown next to the form; moved to the backlog | — |
| R-04 | Add a version parameter to CSS, JS and JSON URLs (cache-busting) | corrected | Applied only to CSS and language files (`?v=1.1`), which change with content and caused both stale-cache incidents; scripts not versioned (known cost recorded) | `6060a02`, `src/index.html`, `src/404.html`, `src/js/i18n.js`; requests checked: `/lang/kk.json?v=1.1`, `/css/styles.css?v=1.1` |
| R-05 | Replace the outdated "enable only after SSL" comment in `.htaccess` | accepted | The misleading comment could get the HTTPS redirect disabled | `e7f24d4`, `src/.htaccess` |
| R-06 | Hide the language buttons when JavaScript is unavailable | deferred | Hiding them also hides that other languages exist; few visitors browse without JavaScript | — |
| R-07 | Build the language list from the buttons instead of a fixed array | deferred | Small duplication; the fixed list also guards against a typo in the markup | — |
| R-08 | Change the statistics markup so the number comes first in the DOM | rejected | Replacing `<dl>` would remove the term/description semantics; both reading orders make sense, so WCAG 1.3.2 is already met | `src/index.html` (`<dl class="stats">`), `src/css/styles.css` (`column-reverse`) |

**Result: 3 accepted, 1 corrected, 1 rejected, 3 deferred to the backlog.** Full findings with file and line evidence: [ai/exchange-14.md](../ai/exchange-14.md). Implementation of the decisions: [ai/exchange-15.md](../ai/exchange-15.md).

## Verification of the changes

| Check | Result |
| --- | --- |
| R-02 race test: `ru.json` delayed to 800 ms, `kk.json` to 100 ms, click RU then KZ | Before the fix (old cached script): final language `ru`, RU pressed, `ru` stored — defect reproduced. After the fix: final language `kk`, `lang="kk"`, KZ pressed, `kk` stored |
| R-04 | Requests go to `/lang/ru.json?v=1.1`, `/lang/kk.json?v=1.1`; stylesheet `/css/styles.css?v=1.1` |
| Regression: form errors | Empty submit in RU shows «Введите ваше имя.»; after switching to EN the error is re-translated |
| Regression: failed requests | 0 |

## Deployment of the review changes (live site, 3 December 2026)

- The first upload archive contained only `js/i18n.js`, but the instruction said to replace the whole `js/` folder, so `nav.js` and `form.js` were missing on the live site for a few minutes (menu and form not working). Found by checking every file on the live site after the upload; fixed by uploading all three scripts.
- After the fix: all three scripts return 200, 0 failed requests, the mobile menu opens, the empty form shows the Kazakh error «Атыңызды енгізіңіз.», and the new `i18n.js` and `styles.css?v=1.1` are served.
- Lesson: an upload archive must be checked against the list of files that the instruction tells you to delete.

