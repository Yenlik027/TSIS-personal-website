# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | URL | HTTPS |
|---|---|---|
| InfinityFree (website hosting) | https://yenlik-yerkin.freedev.app | Yes — host certificate for free subdomains, HTTP → HTTPS redirect, HSTS |
| GitHub (source repository) | https://github.com/Yenlik027/tsis01-24B031749 | Yes |

The vibe-coding tool (Claude Code desktop app) runs locally and has no public project URL.

## Public URL

https://yenlik-yerkin.freedev.app

## Release tag

Git tag `v1.0` on the final commit of `main`; its full 40-character SHA (`git rev-parse v1.0`) is entered in the submission form and in `submission/04_Demo.txt`.

## Launch date

First deployment: 3 December 2026. Final release: see the tag date.

## Deployment details

| Item | Value |
|---|---|
| Public URL | **https://yenlik-yerkin.freedev.app** |
| Hosting | InfinityFree free plan, subdomain `yenlik-yerkin.freedev.app`, files in `htdocs/` |
| HTTPS | Covered by the host's certificate for free subdomains; HTTP → HTTPS redirect in `.htaccess`; HSTS |
| Uploaded | `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `lang/`, `images/` (not `docs/`, README, AGENTS, LICENSE) |
| Method | InfinityFree File Manager, "Upload & Unzip" of ZIP archives (old files deleted first, because the File Manager does not overwrite) |
| Release | Git tag **`v1.0`** on commit **`ee721cd0014474a1f1f51591e13d7132dae00488`**, pushed to GitHub; source archive `02_Source_v1.0.zip`. Documentation-only commits after the tag (no deployed file changed): `46d7540` diagram fix D-12, `3780d5f` Excalidraw wireframes |
| Launch date | 3 December 2026 |
| Live = repository check | SHA-256 of all 12 deployed files compared: 11 identical; the photo is the same picture in a slightly different WebP encoding from an earlier upload (720×960, no metadata) |

Steps followed: create the hosting account and free subdomain → open the File Manager in `htdocs` → delete the default files → upload the site archive → check that the free subdomain is already covered by HTTPS → upload `.htaccess` → test the live site (languages, links, images, form, mobile, 404, headers) → re-upload after every fix → tag the release.

## Screenshots

<div class="figure">
<img src="evidence/live-desktop.png" alt="Live site desktop">
<p class="caption">Figure 6.1 — Home, desktop 1366 px, English (live site).</p>
</div>

<div class="figure">
<img src="evidence/live-notfound.png" alt="Custom 404 page">
<p class="caption">Figure 6.2 — Custom 404 page (live, HTTP 404).</p>
</div>

<div class="figure tall">
<img src="evidence/sections-1.png" alt="Education, subjects and achievements sections">
<p class="caption">Figure 6.3 — Education, Completed subjects and Achievements sections (desktop).</p>
</div>

<div class="figure tall">
<img src="evidence/sections-2.png" alt="Hobbies, projects, plans and contact sections">
<p class="caption">Figure 6.4 — Hobbies, Projects, Future plans, Contact with form and privacy statement, footer.</p>
</div>

Phone screenshots (Russian and Kazakh versions, the form and the Mail draft) and the Lighthouse, W3C, WAVE and user-test screenshots are in [04_testing.md](04_testing.md#evidence-screenshots).

### Author's screenshots of the live site and the hosting panel

<div class="figure-row">
<div class="figure half"><img src="evidence/live-404-kk.jpg" alt="Live 404 page in Kazakh"><p class="caption">Figure 6.5 — Live custom 404 page in Kazakh (author's browser).</p></div>
<div class="figure half"><img src="evidence/live-404-en.jpg" alt="Live 404 page in English"><p class="caption">Figure 6.6 — The same page in English.</p></div>
</div>

<div class="figure">
<img src="evidence/deploy-filemanager.jpg" alt="InfinityFree File Manager, htdocs">
<p class="caption">Figure 6.7 — InfinityFree File Manager: deployed files in <code>htdocs</code> (index.html, 404.html, .htaccess, css, images, js, lang).</p>
</div>

## Checks on hosted site

- HTTP → HTTPS redirect, valid certificate, HSTS and the other security headers (TC-16, TC-18).
- All three languages, Kazakh letters, language memory after reload, 404 page in the saved language (TC-02 – TC-04, TC-14, TC-17).
- Mobile menu, layouts at 320 / 375 / 768 / 1366 px, form validation and the email hand-off on a phone (TC-05, TC-06, TC-08 – TC-11).
- Lighthouse, W3C, WAVE on the live site or the deployed files (M-01 – M-03).
- After each re-upload: every deployed file returned 200, 0 failed requests; file hashes compared with the repository.
- Markers for automated checks (`data-testid`, `data-section`) checked on the live site after the final upload.

## Hosting limitations

- InfinityFree browser check and `__test` cookie (cannot be disabled on the free plan); lowers Lighthouse Best Practices to 77 and blocks URL-based checkers.
- The form depends on an email app on the visitor's device; the site cannot confirm delivery.
- Without JavaScript the site is readable in English only and the language buttons do not work.
- Firefox not tested; screen-reader announcement (AC-18) not tested with a real screen reader.
- Scripts have no version parameter, so a returning visitor may keep an old script for a while after an update.
- Backlog from the review: R-03, R-06, R-07.
