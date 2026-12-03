---
id: 12
date: 2026-12-03
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: testing
---
# Exchange 12 — Task 6: testing, security and quality

## Prompt summary

Asked for at least 12 tests with traceability, automated checks, a security review and fixes, on the deployed site.

## Exact prompt

````text
The site is deployed at https://yenlik-yerkin.freedev.app (HTTPS works, .htaccess uploaded). Now Task 6 — Testing, security and quality.

Please do the following and report the results:

1. Test plan and execution: run at least 12 test cases (TC-01, ...) on the DEPLOYED site, covering at least: navigation, three-language switching, language persistence, responsive layouts (320, 375, 768, 1366 px), links (including the mailto link), the contact form (empty fields, invalid email, too short/long values, error re-translation, valid submission), accessibility (keyboard navigation, focus, alt text, page language), browser compatibility, error handling (404 page, failed language file), HTTPS and the HTTP→HTTPS redirect, and Kazakh characters on the live site.
   For each test give: Test ID | Linked AC / NFR | Steps | Expected result | Actual result | Status (Pass / Fail / Not run) | Evidence.

2. Automated checks where suitable: HTML validity, accessibility issues, broken links, missing assets, JSON key consistency, and a privacy scan of the repository (no phone numbers, ID numbers, passwords or secrets). Use what you can run here; for tools you cannot run (e.g. Lighthouse, W3C validator, WAVE), tell me exactly how to run them myself and what to record.

3. Requirements traceability matrix: map EVERY acceptance criterion AC-01 – AC-18 to its test case(s) and result. Mark anything not yet verified honestly.

4. Security and dependability review: HTTPS, input validation, secret handling, security headers, graceful failure, and backup of source files (GitHub). Note any hosting limitations of InfinityFree.

5. Defect log: Defect ID | Found in test | Description | Severity | Fix | Commit | Retest result. Include the defects already found and fixed (Kazakh headline word split, local preview server serving an old folder). Fix any new defects you find, commit them with meaningful messages, and tell me what I need to re-upload.

6. Manual user test: prepare a short script (5–6 tasks, in Russian or Kazakh) that I can give to another person, plus a table where I record their results, problems and my corrections.

Do not mark anything as passed unless you actually verified it.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

Navigation, language switching and the English default all pass. Next: language persistence, the form and links.

Form validation, error translation and language persistence pass. Now the layout across screen sizes and accessibility.

Mobile menu, Escape, and layout at 320 / 375 / 768 / 1366 px pass. Now accessibility: keyboard, labels, `alt` texts, contrast.

Focus is visible (orange 3 px outline) and the order is logical. Checking that the first Tab press lands on "Skip to main content", plus labels, `alt` texts and contrast.

The automated checks found no problems: `alt` texts, labels, control names, landmarks and contrast are all fine. Checking the skip link separately, then the security headers and error handling.

Now syncing the diagrams with the actual code (they still described the old design).

Fixes are committed and pushed. Writing the test report into the repository: the test table, traceability matrix, defect log and user-test script.

# Task 6: Testing, security and quality

The full report is in [docs/testing/test-report.md](personal-website/docs/testing/test-report.md) and on GitHub (commit `5366f87`).

## 1. Test results on the deployed site

| Result | Count | Tests |
|---|---|---|
| **Pass** | 17 | Navigation; KZ/RU/EN switching; language persistence; English default; layouts at 320 / 375 / 768 / 1366 px; mobile menu and Escape; mailto link and no phone numbers or IDs; empty and invalid form input; error re-translation; keyboard focus and skip link; automated accessibility scan; custom 404; failed language file; HTTP → HTTPS; Kazakh letters live; no directory listing |
| **Fail → fixed** | 2 | TC-18 missing HSTS header (D-04); TC-19 four 404s for font files (D-03) |
| **Partly run** | 1 | TC-21 browsers: Chromium passes; Safari and Firefox are for you |
| **Not run** | 2 | TC-11 valid form submission (it would open the Mail app on my side); TC-22 Lighthouse (not available here) |

## 2. Automated checks
- HTML structure, duplicate IDs, links to local files: no errors.
- JSON: 96 identical keys in en/ru/kk, no missing or unused keys.
- Repository privacy scan: no phone numbers, IIN, passwords or keys. The only email in the files is y_yerkin@kbtu.kz.
- Photo: no metadata.
- In-page accessibility: no images without `alt`, no inputs without labels, no unnamed buttons, contrast passes everywhere.

## 3. Traceability
All AC-01 – AC-18 are mapped to tests. **Not yet verified:** AC-09 (Lighthouse Performance), the Lighthouse score in AC-15, and AC-17 (valid submission). Partly verified: AC-18 (no screen-reader test).

## 4. Security
- HTTPS, CSP, nosniff, Referrer-Policy and X-Frame-Options are present; HSTS has been added.
- The form sends nothing to a server; there are no secrets or third-party code.
- On failure the text stays readable; the 404 page is custom; the backup is on GitHub.
- InfinityFree limitations are described in the report.

## 5. Defects

| ID | Problem | Status |
|---|---|---|
| D-01 | Local server served an old folder | Fixed (environment) |
| D-02 | Kazakh word split in the headline | Fixed `39dfb74`, verified live |
| D-03 | Font files missing → 404 | Fixed `186d1de`, needs re-upload |
| D-04 | No HSTS header | Fixed `418ae8a`, needs re-upload |
| D-05 | UML diagrams did not match the code | Fixed `ae06452` |
| **D-06** | **Your personal Gmail is in the author field of the first 5 public commits** | **Open** |
| D-07 – D-09 | Minor layout issues found while building | Fixed |

**About D-06.** New commits now go out under the hidden GitHub address `Yenlik027@users.noreply.github.com`, so your Gmail no longer appears there. The 5 old commits can be rewritten, which needs a force-push and changes their hashes. Answer this in the box below. Also turn on **GitHub → Settings → Emails → "Keep my email addresses private"** yourself.

## What you need to do
1. **Re-upload** to `htdocs` (same as before: delete, then Upload & Unzip): first `site-upload.zip`, then `htaccess-upload.zip`. Then tell me, and I'll re-check D-03 and D-04 on the live site.
2. **Manual checks M-01 – M-05** (instructions are in the report): Lighthouse, W3C validator by file upload, WAVE, a valid form submission on your phone, and Safari/Firefox.
3. **User test with another person:** the Russian script and the results table are in section 7 of the report.

*Для тебя:* сохрани этот обмен как Exchange «Testing» для `03_AI_Evidence.pdf`.

## Output used

22 test cases, automated checks, traceability matrix, defect log, security review (commits 9e7de7b – 75938dc).

## Problems found

Found real defects: missing font files (D-03), no HSTS (D-04), outdated diagrams (D-05), personal email in commit metadata (D-06).

## Changes made

Fixes uploaded to the live site; I ran Lighthouse, W3C, WAVE, the phone form test, Safari and the user test myself.

## Verification sources

Retests on the live site; screenshots in docs/evidence/.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 12, screenshot 1](../docs/evidence/ai-screenshots/exchange-12-01.jpg)
![Exchange 12, screenshot 2](../docs/evidence/ai-screenshots/exchange-12-02.jpg)
![Exchange 12, screenshot 3](../docs/evidence/ai-screenshots/exchange-12-03.jpg)
