# Task 6 — Test report (testing, security and quality)

- **System under test:** https://yenlik-yerkin.freedev.app (deployed on InfinityFree)
- **Build tested:** commit `9e7de7b` (live at test time); fixes in `ee2b7a3`, `383e892`, `8a6c5a9`
- **Note:** commit hashes in this report are the ones after the history rewrite for D-06
- **Date:** 3 December 2026
- **Tool:** Claude Code (desktop app), model Claude Opus 5.5, built-in Chromium browser; Python 3 scripts for local checks
- **Baseline:** requirements v1.1 (FR-01 – FR-16, NFR-01 – NFR-09, AC-01 – AC-18)

Status values: **Pass** (verified), **Fail** (defect found), **Not run** (not verified).

Manual checks M-01 – M-05 and the user test (section 7) were run by the author on 3 December 2026; screenshots are in the evidence file.

## 1. Executed test cases

| Test ID | Linked AC / NFR | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| TC-01 | FR-13, NFR-02 | Click every navigation link, the brand link and both hero buttons | Each link has an existing target section; section is not hidden under the sticky header | 11/11 links point to existing ids; after clicking "Plans" the section top is at 68 px, header height 69 px | Pass | Browser script output |
| TC-02 | AC-02, AC-06, FR-03 | Open site (EN), press RU, then KZ while on #plans | All text, `<title>`, meta description and `html lang` change; same section stays visible | RU and KZ titles, meta, nav and headings translated; `lang` = `ru` / `kk`; hash `#plans` kept; 0 English strings left in KZ | Pass | Browser script output, screenshots |
| TC-03 | AC-03, FR-04 | Choose KZ, reload the page | Page reopens in KZ | `lang` = `kk`, `localStorage.lang` = `kk`, Kazakh title | Pass | Browser script output |
| TC-04 | AC-03, FR-04 | Clear storage, open the site | English is shown by default | `lang` = `en`, EN button pressed, nothing stored | Pass | Browser script output |
| TC-05 | AC-01, AC-08, NFR-01 | Open at 320, 375, 768 and 1366 px | No horizontal scroll; at 1366 px name, intro, photo and language switch visible without scrolling | `scrollWidth` = viewport width at all four sizes; above-the-fold check true for all four elements at 1366 px | Pass | Screenshots 375 px, 1366 px |
| TC-06 | AC-08, FR-13 | At 375 px open the menu, press Escape, open again and choose a link | Menu opens with "Close menu" label, Escape closes and returns focus to the button, choosing a link closes the menu | `aria-expanded` true → false; focus back on button; after link: closed, hash `#hobbies` | Pass | Browser script output |
| TC-07 | AC-10, NFR-04 | Inspect all links and visible text | One mailto link to y_yerkin@kbtu.kz; no `tel:` links, no social links, no phone or 12-digit ID numbers | Exactly `mailto:y_yerkin@kbtu.kz`; 0 tel links; 0 external links; 0 phone / 12-digit matches | Pass | Browser script output |
| TC-08 | AC-11, AC-18, FR-14 | In KZ press "Жіберу" with empty fields | Submission blocked, 3 inline errors in Kazakh, summary shown, focus on first field | 3 Kazakh errors, summary «Белгіленген өрістерді түзетіңіз.», focus `cf-name`, `aria-invalid="true"`, `aria-describedby` set | Pass | Browser script output |
| TC-09 | AC-11, FR-14 | Submit with name "A", email "aru@mail", message "short"; then 1001-char message, 61-char name, spaces-only name | Matching length / format errors each time | Length error for name and message, format error for email, required error for spaces-only name | Pass | Browser script output |
| TC-10 | AC-11, FR-03 | With errors visible switch KZ → RU → EN | Visible errors re-translate | Errors and summary shown in KZ, then RU, then EN | Pass | Browser script output |
| TC-11 | AC-17, FR-14 | Fill valid data and press Send | Email app opens with recipient, subject and body; no network request | Author's iPhone (Safari → Mail): draft opened with To `y_yerkin@kbtu.kz`, subject "Message from … via the personal website", message and signature in the body; nothing sent | Pass | M-04 screenshots |
| TC-12 | AC-14, NFR-03 | Press Tab from the top of the page and through the hero and form | First stop is "Skip to main content"; every stop has a visible focus ring; logical order | Skip link is the first tabbable element and appears at the top when focused; focus ring 3 px solid orange (#c2410c); order hero buttons → email link → form fields | Pass | Browser script output, screenshot |
| TC-13 | AC-15, AC-16, NFR-03 | Automated accessibility scan in the page | Every image has alt; every input has a label; every control has a name; one h1; landmarks present; no duplicate ids; no broken ARIA references; text contrast ≥ 4.5:1 (3:1 large) | 1 image with alt; 0 unlabeled inputs; 0 unnamed controls; 1 h1; header/nav/main/footer present; 0 duplicate ids; 0 broken references; 0 low-contrast texts | Pass | Browser script output |
| TC-14 | FR-15 | Open https://yenlik-yerkin.freedev.app/this-page-does-not-exist | Custom 404 page, HTTP 404, in the saved language | HTTP 404, custom page «Бет табылмады» with «Басты бетке оралу» button | Pass | Screenshot |
| TC-15 | FR-02, NFR-05 | Simulate a failed language-file request, then retry | Text stays readable, previous language stays selected, notice shown; next switch works and hides the notice | Text stayed English, EN still selected, notice «Could not load the language…» visible; retry switched to RU and hid the notice | Pass | Browser script output |
| TC-16 | AC-13, NFR-05 | Open `http://yenlik-yerkin.freedev.app/` | Redirect to `https://` with a valid certificate | Final URL `https://yenlik-yerkin.freedev.app/`, page loaded without certificate warning | Pass | Browser navigation |
| TC-17 | AC-04, NFR-09 | Switch the live site to KZ and inspect the text | Kazakh letters display correctly | ә ғ қ ң ө ұ ү і present and rendered; һ does not occur in the content | Pass | Screenshot, script output |
| TC-18 | NFR-05 | Read response headers of the live page | Security headers present | CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options present; **HSTS missing** | Fail → fixed → **retest Pass** | Defect D-04 |
| TC-19 | NFR-06 | List failed resource requests on page load | No missing assets | **4 × 404** for `/fonts/*.woff2` | Fail → fixed → **retest Pass** | Defect D-03 |
| TC-20 | NFR-05 | Request `/css/`, `/.htaccess`, `/README.md` | No directory listing, configuration not readable | `/css/` → 403 Forbidden; `/.htaccess` request refused; README not served | Pass | Browser navigation |
| TC-21 | NFR-08 | Repeat TC-02, TC-05, TC-08 in other browsers | Same behaviour | Chromium (built-in browser): Pass. Safari / Firefox not run | Partly run | Manual test |
| TC-22 | AC-09, AC-15 | Lighthouse audit (mobile) | Performance ≥ 85, Accessibility ≥ 90 | Lighthouse 12 via PageSpeed Insights, mobile: Performance 98, Accessibility 100, Best Practices 77, SEO 100 | Pass | M-01 screenshot |

## 2. Automated checks

| Check | Tool | Result |
|---|---|---|
| HTML structure (`index.html`, `404.html`) | Python `html.parser` script: unclosed / misnested tags, duplicate ids, img alt, local file references | No errors, no duplicate ids, all referenced files exist |
| CSS references | Script: every `url()` target exists | 4 missing font files → D-03 (fixed) |
| JSON language files | Parse + key comparison script (AGENTS.md) | All three parse; 96 identical keys; every key used in HTML exists; no unused keys |
| Privacy / secret scan of tracked files | `grep` for phone numbers, 12-digit IIN, password, secret, API key, token, FTP credentials, private keys | No matches in content (only the words in comments / rules) |
| Email addresses in tracked files | `grep` | Only `y_yerkin@kbtu.kz` (public, approved) and `name@example.com` (example in error text) |
| Email addresses in commit metadata | `git log` | Personal Gmail in the first 5 commits → D-06 (fixed: history rewritten) |
| Photo metadata | Pillow | `profile.webp` 720×960, no EXIF / XMP / ICC metadata |
| In-page accessibility scan | Browser script | See TC-13 |

## 3. Requirements traceability matrix

| AC | Requirement | Test case(s) | Result |
|---|---|---|---|
| AC-01 | FR-01, FR-16 | TC-05 | Pass |
| AC-02 | FR-02, FR-03 | TC-02 | Pass |
| AC-03 | FR-04 | TC-03, TC-04 | Pass |
| AC-04 | NFR-09 | TC-17 | Pass |
| AC-05 | FR-05 | TC-02 (content in three languages), manual M-02 | Pass |
| AC-06 | FR-06 | TC-02 | Pass |
| AC-07 | FR-07 | TC-02, content review | Pass |
| AC-08 | NFR-01, FR-13 | TC-05, TC-06 | Pass |
| AC-09 | NFR-06 | TC-22 | Pass (Performance 98) |
| AC-10 | FR-11 | TC-07 | Pass (link, privacy text, email app opened in M-04) |
| AC-11 | FR-14 | TC-08, TC-09, TC-10 | Pass |
| AC-12 | FR-12 | TC-02 (privacy text in three languages) | Pass |
| AC-13 | NFR-05 | TC-16 | Pass |
| AC-14 | NFR-03 | TC-12 | Pass (full tab-through by a person recommended) |
| AC-15 | NFR-03 | TC-13, TC-22, M-03 | Pass (Lighthouse Accessibility 100, WAVE 0 errors) |
| AC-16 | FR-16, NFR-04 | TC-13, metadata check | Pass |
| AC-17 | FR-14 | TC-11 | Pass (M-04) |
| AC-18 | NFR-03 | TC-08 | Pass for focus and live region; screen-reader announcement not tested |

## 4. Security and dependability review

| Area | Finding | Status |
|---|---|---|
| HTTPS | Free subdomain is covered by InfinityFree's system-wide certificate; `.htaccess` redirects HTTP → HTTPS | OK |
| Security headers | CSP (`default-src 'self'`, `form-action 'self' mailto:`, `frame-ancestors 'none'`), nosniff, Referrer-Policy, X-Frame-Options DENY; HSTS added in `383e892` | OK (verified live) |
| Input validation | Client-side only, but nothing is sent to a server: the form only builds a `mailto:` link with URL-encoded values, so there is no server-side attack surface | OK |
| Secret handling | No credentials, tokens or keys in the repository or on the host; `.gitignore` excludes `.env`, FTP configs and original photos | OK |
| Personal data | Only data classified Public in Task 2 is published; photo metadata removed. Personal email removed from commit metadata | OK (D-06 fixed) |
| Graceful failure | Failed language file keeps readable text and shows a notice (TC-15); custom 404 page (TC-14); without JavaScript the site stays readable in English and the form falls back to its mailto action | OK |
| Directory listing / config files | Listing disabled (403); `.htaccess` not readable | OK |
| Backup of source files | GitHub repository https://github.com/Yenlik027/TSIS-personal-website (full history) + local copy on the author's computer | OK |
| Third-party code | None: no libraries, CDNs, analytics or font files | OK |

**InfinityFree limitations**
- A JavaScript "browser check" can block automated tools that fetch the site by URL (validators, link checkers); upload the HTML files to the validator instead.
- The same check is injected by the host in front of every first visit: a page that loads `/aes.js`, sets a `__test` cookie and redirects to `?i=1` (confirmed with `curl`). Consequences found in testing:
  - Lighthouse Best Practices is 77 ("Does not use HTTPS — 1 insecure request", "Issues logged in DevTools"); both come from the host's check page, not from the site's files.
  - The WAVE web service (by URL) evaluated the empty check page: 2 errors (no title, no language), AIM 7.3. The WAVE browser extension, which runs after the check, reports 0 errors on the real page.
  - The site's own code sets no cookies, but the host sets the technical `__test` cookie. The privacy statement now mentions this (D-11).
  - This cannot be changed on the free plan; it is accepted as a hosting limitation.
- PHP `mail()` is unreliable, which is one reason the form uses `mailto:`.
- Shared free resources: occasional slowness or outages are possible; errors for blocked paths are shown on `errors.infinityfree.net`.
- No control over TLS settings or server logs (mentioned in the privacy statement).

## 5. Defect log

| Defect ID | Found in test | Description | Severity | Fix | Commit | Retest result |
|---|---|---|---|---|---|---|
| D-01 | Task 5 browser check | Local preview server kept serving the old copy from the temporary folder, so translations looked missing | Low (test environment only, no code defect) | Restarted the local server from the Desktop project folder | — | Pass |
| D-02 | Live-site check (narrow screen) | Kazakh word «айналдырамын» in the hero headline split into «айналдыра / мын» | Medium (readability, NFR-01) | Fluid headline size `clamp(1.75rem, 8.5vw, 2.4rem)`, `overflow-wrap: normal` | `9e7de7b` | Pass at 320 / 375 px locally and on the live site |
| D-03 | TC-19 | `@font-face` pointed to four font files that were never shipped → 4 × 404 per visit | Low (NFR-06, console errors) | Removed `@font-face`; system font stacks (DD-05 revised); README / LICENSE updated | `ee2b7a3` | Pass — live site after re-upload: 0 failed requests (3 Dec 2026) |
| D-04 | TC-18 | No `Strict-Transport-Security` header | Low (NFR-05) | Added `Strict-Transport-Security: max-age=31536000` | `383e892` | Pass — live header `strict-transport-security: max-age=31536000` (3 Dec 2026) |
| D-05 | Code / documentation review | Form sequence and component diagrams described the Task 3 design (`t(key)`, Noto Sans), not the code | Low (documentation, traceability) | Diagrams updated to `data-msg-*` attributes and `i18n:change` events | `8a6c5a9` | Pass (diagrams match the code) |
| D-06 | Privacy scan of the repository | Personal Gmail address stored as author email in the first 5 public commits (classified "Omitted" in Task 2) | Medium (NFR-04, privacy) | Repository set to the GitHub no-reply address; history rewritten with `git filter-branch` (author/committer email only, content unchanged) and force-pushed; commit hashes changed | all commits | Pass — 0 commits with the personal email on GitHub (3 Dec 2026) |
| D-07 | Redesign check (1366 px) | Key-fact values misaligned when labels wrapped onto two lines | Low (visual) | `justify-content: flex-end` on stat items | `4f65d34` | Pass |
| D-08 | Redesign check (375 px) | Header wrapped onto two rows on phones | Low (NFR-01) | Compact brand and language buttons below 600 px | `4f65d34` | Pass |
| D-09 | First version check (1366 px) | Photo placeholder squeezed into an oval next to long text | Low (visual) | `flex-shrink: 0` on the avatar | before `dbd3072` | Pass |

| D-10 | M-04 / M-05 (iPhone screenshots) | Sticky header background is 96 % opaque (`rgba(255,255,255,0.96)`), so page text shows faintly through the header while scrolling | Low (visual) | Solid `var(--color-surface)` background | `20114e4` | Pass locally and on the live site after re-upload (3 Dec 2026) |
| D-11 | M-01 / security review | Privacy text says the site uses no cookies, but InfinityFree adds the `__test` cookie | Low (accuracy of the privacy statement, NFR-04) | Privacy text now says the site itself uses no cookies and the host sets one technical `__test` cookie against bots (EN, RU, KZ) | `20114e4` | Pass locally and on the live site in all three languages (3 Dec 2026) |
| D-12 | Report build (Mermaid render) | Component diagram failed to render: a second colon in the label `event i18n:change` breaks Mermaid class-diagram syntax | Low (documentation) | Label changed to "i18n change event"; all four diagrams parsed with Mermaid 10.9.1 | this commit | Pass |

**Observation (no fix needed now):** after the re-upload the browser first used its cached copy of `styles.css`, so returning visitors may see an old style for a short time after an update. A version parameter in the stylesheet link (e.g. `styles.css?v=2`) would avoid this.

## 6. Checks to run manually (and what to record)

| ID | What | How | Record |
|---|---|---|---|
| M-01 | Lighthouse (AC-09, AC-15) | Chrome → open the site → F12 → **Lighthouse** tab → Mode: Navigation, Device: **Mobile**, categories Performance, Accessibility, Best Practices, SEO → **Analyze page load** | Screenshot of the four scores; Performance ≥ 85, Accessibility ≥ 90 |
| M-02 | W3C HTML validator | https://validator.w3.org/#validate_by_upload → upload `index.html`, then `404.html` (upload, because InfinityFree's browser check can block validation by URL) | Screenshot: number of errors / warnings |
| M-03 | WAVE accessibility | https://wave.webaim.org/ → enter the site URL (or use the WAVE browser extension) | Screenshot of the summary (errors, contrast errors, alerts) |
| M-04 | Valid form submission (AC-17) | On your own phone or computer fill in name, email and a 10+ character message, press Send | Screenshot of the email draft: recipient y_yerkin@kbtu.kz, subject and body filled |
| M-05 | Other browsers (NFR-08) | Repeat language switch, mobile view and empty-form submission in **Safari** and **Firefox** (or phone browser) | Pass / fail per browser with a screenshot |

### Results (3 December 2026)

| ID | Result | Status |
|---|---|---|
| M-01 | PageSpeed Insights (Lighthouse), mobile: **Performance 98, Accessibility 100, Best Practices 77, SEO 100**. Best Practices is lowered by the host's injected check page (section 4) | Pass (targets ≥ 85 / ≥ 90 met) |
| M-02 | W3C Nu HTML Checker (vnu 26.11.28), file upload: `index.html` and `404.html` — "No errors or warnings to show" | Pass |
| M-03 | WAVE web service by URL: evaluated InfinityFree's check page, not the site (2 errors: no title, no language). WAVE browser extension in Chrome on the live site: **0 errors, 0 contrast errors, 0 alerts**, 11 features, AIM score 10/10 | Pass (extension) |
| M-04 | iPhone, Safari: valid form opened the Mail app with recipient, subject and body filled | Pass |
| M-05 | Desktop Safari (macOS) and Safari on iPhone: KZ / RU / EN switch, Kazakh letters, photo and mobile layout correct. Firefox not tested | Pass (Safari); Firefox Not run |

## 7. Manual user test (another person)

The test was run remotely: the author sent the participant the link and four tasks in a messenger, and the participant reported back in writing. Times per task were not measured, which is a limitation of this test.

### Tasks sent to the participant (Russian, as sent)

> Помоги с учёбой, 5 минут: открой сайт https://yenlik-yerkin.freedev.app и сделай 4 вещи: 1) переключи на казахский, 2) найди, где я училась в школе, 3) найди мои хобби, 4) открой форму и нажми Send (не отправляй). Потом напиши, сколько примерно времени ушло на каждое, что было непонятно и что бы улучшила.

Follow-up questions: did all four work? did you have to search or think? phone or laptop? one thing to improve?

### Results

Participant: Participant 1 (a friend of the author, not involved in the project), device: phone, date: 3 December 2026.

| Task | Completed? | Time | Problems / comments of the participant | My correction |
|---|---|---|---|---|
| U-1 Switch to Kazakh | Yes | not measured | none | — |
| U-2 Find the school | Yes | not measured | none | — |
| U-3 Find the hobbies | Yes | not measured | none | — |
| U-4 Open the form and press Send | Yes | not measured | none | — |

Participant's comments (translated from Russian): "Everything works fast." "I didn't have to think: there is a menu where everything is visible, so it is clear and easy to find the information." "I like everything; nothing needs to be improved."

**Conclusion:** 4 of 4 tasks completed without help on a phone; no usability problems reported, so no changes were made from this test. Limitations: one participant, remote and self-reported, no timing.
