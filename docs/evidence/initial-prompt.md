# Initial implementation prompt (exact)

Sent to Claude Code (desktop app), model Claude Opus 5.5, on 2 December 2026 (Task 4). Also in [ai/exchange-08.md](../../ai/exchange-08.md).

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
