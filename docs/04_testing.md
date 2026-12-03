# Testing, security and quality

Build tested: live site at commit `9e7de7b`, retested after each fix; manual checks on 3 December 2026.
 All tests are also listed in [tests.csv](tests.csv), where test case TC-NN is T-NN. The CSV adds the retests T-23 and T-24 and the content, privacy, accessibility, user and validation checks T-25 – T-33, so that every acceptance criterion appears at least once.

## Automated checks

### Test cases

| ID | Linked | Test | Result |
|---|---|---|---|
| TC-01 | FR-13, NFR-02 | Every navigation link and button reaches an existing section, not hidden under the sticky header | Pass |
| TC-02 | AC-02, AC-06, FR-03 | EN → RU → KZ while on #plans: text, title, meta, `lang` change, section kept, 0 English strings in KZ | Pass |
| TC-03 | AC-03 | Choose KZ, reload → still KZ | Pass |
| TC-04 | AC-03 | Clear storage → English default | Pass |
| TC-05 | AC-01, AC-08, NFR-01 | 320 / 375 / 768 / 1366 px: no horizontal scroll; above-the-fold content at 1366 px | Pass |
| TC-06 | AC-08, FR-13 | Mobile menu: open, Escape (focus back), close after link | Pass |
| TC-07 | AC-10, NFR-04 | Only `mailto:y_yerkin@kbtu.kz`; 0 tel / social links; 0 phone or 12-digit numbers | Pass |
| TC-08 | AC-11, AC-18 | Empty form in KZ: 3 Kazakh errors, summary, focus on first field, `aria-invalid` | Pass |
| TC-09 | AC-11 | Length, format and spaces-only inputs give the right errors | Pass |
| TC-10 | AC-11 | Visible errors re-translate KZ → RU → EN | Pass |
| TC-11 | AC-17 | Valid form opens the email app pre-filled (author's iPhone) | Pass |
| TC-12 | AC-14 | Tab order starts with the skip link; visible focus ring on every stop | Pass |
| TC-13 | AC-15, AC-16 | In-page accessibility scan: alt, labels, names, one h1, landmarks, ids, ARIA references, contrast | Pass |
| TC-14 | FR-15 | Missing page → HTTP 404, custom page in the saved language | Pass |
| TC-15 | FR-02, NFR-05 | Failed language file: text stays, previous language kept, notice shown; retry works | Pass |
| TC-16 | AC-13 | `http://` → `https://`, valid certificate | Pass |
| TC-17 | AC-04, NFR-09 | Kazakh letters on the live site | Pass |
| TC-18 | NFR-05 | Security headers | Fail (no HSTS) → fixed → Pass |
| TC-19 | NFR-06 | No missing assets | Fail (4 × 404 fonts) → fixed → Pass |
| TC-20 | NFR-05 | `/css/` listing 403; `.htaccess` and README not served | Pass |
| TC-21 | NFR-08 | Other browsers | Chrome, desktop Safari, iPhone Safari: Pass; Firefox: Not run |
| TC-22 | AC-09, AC-15 | Lighthouse mobile | Pass (98 / 100) |

### Automated and manual checks

| Check | Tool | Result |
|---|---|---|
| M-01 Lighthouse (mobile) | PageSpeed Insights | Performance **98**, Accessibility **100**, Best Practices **77**, SEO **100**. Best Practices is lowered by the host's injected browser-check page, not by the site's files |
| M-02 HTML validation | W3C Nu HTML Checker, file upload | `index.html` and `404.html`: **no errors or warnings** |
| M-03 Accessibility | WAVE browser extension (Chrome) on the live site | **0 errors, 0 contrast errors, 0 alerts**, AIM score 10/10. The WAVE website by URL saw only the host's check page (2 errors), which is recorded as a hosting limitation |
| M-04 Valid form submission | Author's iPhone | Mail draft to y_yerkin@kbtu.kz with subject and body |
| M-05 Other browsers | Desktop Safari, iPhone Safari | Pass; Firefox not tested |
| JSON keys | Script from AGENTS.md | 96 identical keys; every HTML key exists; no unused keys |
| HTML structure, file references | Python script | No errors, no duplicate ids, all files exist |
| Secret / privacy scan | `grep` (passwords, keys, tokens, FTP, phone, IIN) | No matches in content |
| Commit metadata | `git log` | Personal Gmail found in 5 commits → D-06 (fixed) |
| Photo metadata | Pillow | 720×960, no EXIF / XMP / ICC |

### Traceability matrix

| AC | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-01, FR-16 | TC-05 | Pass |
| AC-02 | FR-02, FR-03 | TC-02 | Pass |
| AC-03 | FR-04 | TC-03, TC-04 | Pass |
| AC-04 | NFR-09 | TC-17 | Pass |
| AC-05 | FR-05 | TC-02 | Pass |
| AC-06 | FR-06 | TC-02 | Pass |
| AC-07 | FR-07 | TC-02, content review | Pass |
| AC-08 | NFR-01, FR-13 | TC-05, TC-06 | Pass |
| AC-09 | NFR-06 | TC-22 | Pass |
| AC-10 | FR-11 | TC-07, M-04 | Pass |
| AC-11 | FR-14 | TC-08, TC-09, TC-10 | Pass |
| AC-12 | FR-12 | TC-02 | Pass |
| AC-13 | NFR-05 | TC-16 | Pass |
| AC-14 | NFR-03 | TC-12 | Pass |
| AC-15 | NFR-03 | TC-13, TC-22, M-03 | Pass |
| AC-16 | FR-16, NFR-04 | TC-13, metadata check | Pass |
| AC-17 | FR-14 | TC-11 | Pass |
| AC-18 | NFR-03 | TC-08 | Pass (focus and live region; screen reader not tested) |

## Manual user testing

Run remotely on 3 December 2026: the author sent a friend (not involved in the project) the link and four tasks; the participant used a phone and answered in writing.

| Task | Completed? | Comments |
|---|---|---|
| U-1 Switch the site to Kazakh | Yes, without help | none |
| U-2 Find where the author went to school | Yes, without help | none |
| U-3 Find the hobbies | Yes, without help | none |
| U-4 Open the form and press Send (without sending) | Yes, without help | none |

Participant's comments (translated): "Everything works fast." "I didn't have to think: there is a menu where everything is visible, so it is clear and easy to find the information." "I like everything; nothing needs to be improved." **No changes were needed.** Limitations: one participant, remote and self-reported, no timing.

## Defects and corrections

| ID | Found in | Defect | Severity | Fix | Commit | Retest |
|---|---|---|---|---|---|---|
| D-01 | Task 5 check | Local preview server served an old copy (environment, not code) | Low | Server restarted from the project folder | — | Pass |
| D-02 | Live site, narrow screen | Kazakh headline word split «айналдыра / мын» | Medium | Fluid `clamp()` size, `overflow-wrap: normal` | `9e7de7b` | Pass |
| D-03 | TC-19 | 4 missing font files → 404 on every visit | Low | Font references removed; system fonts (DD-05 revised) | `ee2b7a3` | Pass (live) |
| D-04 | TC-18 | No HSTS header | Low | `Strict-Transport-Security: max-age=31536000` | `383e892` | Pass (live) |
| D-05 | Doc review | Form and component diagrams did not match the code | Low | Diagrams updated | `8a6c5a9` | Pass |
| D-06 | Privacy scan | Personal Gmail in metadata of the first public commits | Medium | No-reply address; history rewritten (email only) and force-pushed | all | Pass (0 matches) |
| D-07 | Redesign check | Key-fact values misaligned | Low | `justify-content: flex-end` | `4f65d34` | Pass |
| D-08 | Redesign check | Mobile header wrapped onto two rows | Low | Compact header below 600 px | `4f65d34` | Pass |
| D-09 | First version | Photo placeholder squeezed into an oval | Low | `flex-shrink: 0` | before `dbd3072` | Pass |
| D-10 | M-04 / M-05 screenshots | Page text showed through the 96 % opaque sticky header | Low | Solid header background | `20114e4` | Pass (live) |
| D-11 | M-01 / security review | Privacy text said "no cookies" but the host sets `__test` | Low | Privacy text updated in 3 languages | `20114e4` | Pass (live) |
| D-12 | Building this report | Component diagram did not render: a colon inside the label `event i18n:change` broke Mermaid syntax | Low (documentation) | Label changed; all four diagrams parsed with Mermaid 10.9.1 | `46d7540` | Pass (Figure 3.6) |

## HTTPS, input validation, secrets, authentication, failure handling, backup

| Area | Finding | Status |
|---|---|---|
| HTTPS | Free subdomain covered by the host's certificate; `.htaccess` HTTP → HTTPS redirect (checks `X-Forwarded-Proto` because TLS ends at a proxy) | OK |
| Headers | CSP `default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'`, HSTS, nosniff, Referrer-Policy, X-Frame-Options | OK (verified live) |
| Input validation | Client-side; nothing reaches a server; values URL-encoded into `mailto:` | OK |
| Secrets | None in repository or on the host; `.gitignore` excludes `.env`, FTP configs, original photos | OK |
| Personal data | Only Public data; photo metadata removed; personal email removed from commit history | OK |
| Graceful failure | Language-file failure keeps text and shows a notice; custom 404; site readable without JavaScript | OK |
| Directory listing / config | Listing disabled (403); `.htaccess`, README, AGENTS, LICENSE blocked | OK |
| Backup | GitHub repository with full history, tag `v1.0`, ZIP source archive | OK |
| Third-party code | None | OK |

**InfinityFree limitations:** a JavaScript browser check in front of the site (`/aes.js`, `__test` cookie, redirect to `?i=1`) that blocks URL-based checkers and lowers Lighthouse Best Practices; unreliable PHP `mail()` (one reason for `mailto:`); shared free resources and possible outages; no control over TLS settings or server logs.

Authentication: the site has no login (`has_auth: false`), so there are no passwords, sessions or test accounts.

## Evidence screenshots

<div class="figure">
<img src="evidence/lighthouse.png" alt="Lighthouse results">
<p class="caption">Figure 4.1 — M-01: Lighthouse via PageSpeed Insights, mobile: Performance 98, Accessibility 100, Best Practices 77, SEO 100.</p>
</div>

<div class="figure-row">
<div class="figure half"><img src="evidence/w3c-index.png" alt="W3C index.html"><p class="caption">Figure 4.2 — M-02: W3C checker, <code>index.html</code>: no errors or warnings.</p></div>
<div class="figure half"><img src="evidence/w3c-404.png" alt="W3C 404.html"><p class="caption">Figure 4.3 — M-02: W3C checker, <code>404.html</code>: no errors or warnings.</p></div>
</div>

<div class="figure">
<img src="evidence/wave.png" alt="WAVE extension results">
<p class="caption">Figure 4.4 — M-03: WAVE browser extension on the live site: 0 errors, 0 contrast errors, 0 alerts, AIM score 10/10.</p>
</div>

<div class="figure">
<img src="evidence/wave-website.png" alt="WAVE website result on host check page">
<p class="caption">Figure 4.5 — WAVE website by URL: it evaluated the empty InfinityFree browser-check page instead of the site (hosting limitation, see the security section).</p>
</div>

<div class="figure-row phones">
<div class="figure"><img src="evidence/phone-ru.png" alt="Russian version on iPhone"><p class="caption">Figure 4.6 — iPhone Safari, Russian.</p></div>
<div class="figure"><img src="evidence/phone-kk.png" alt="Kazakh version on iPhone"><p class="caption">Figure 4.7 — iPhone Safari, Kazakh letters.</p></div>
<div class="figure"><img src="evidence/phone-form.png" alt="Filled form on iPhone"><p class="caption">Figure 4.8 — M-04: valid form (author's email hidden).</p></div>
<div class="figure"><img src="evidence/phone-mail.png" alt="Mail draft opened"><p class="caption">Figure 4.9 — M-04: Mail draft to y_yerkin@kbtu.kz (author's email hidden).</p></div>
</div>

<div class="figure">
<img src="evidence/usertest-chat.png" alt="User test messages">
<p class="caption">Figure 4.10 — User test: tasks sent to the participant and the first reply ("Everything works fast").</p>
</div>
