# Requirements baseline

The requirements were written before any design or code. Version history: v0.1 (first draft with open questions Q-01 – Q-08) → v0.2 (answers) → **v1.0** (frozen for Checkpoint #01) → **v1.1** (official school name and English name order). All IDs below are stable and are used in the design, the tests and the code comments.

## Target audience

| ID | Audience group | Main user goals |
|---|---|---|
| AUD-01 | Academic staff (KBTU teachers, master's admission committees) | G-01 see education, major and completed subjects quickly; G-02 understand academic plans; G-03 read in their preferred language |
| AUD-02 | Employers and internship recruiters (business analysis / IT) | G-04 understand who the student is within 30 seconds; G-05 see subjects and extracurricular experience; G-06 find a safe, professional way to make contact |
| AUD-03 | Peers, school community, volunteer organisations | G-07 learn about activities and hobbies; G-08 use the site comfortably on a phone |

## User goals

- G-01 see education, major and completed subjects quickly
- G-02 understand academic plans
- G-03 read in their preferred language
- G-04 understand who the student is within 30 seconds
- G-05 see subjects and extracurricular experience
- G-06 find a safe, professional way to make contact
- G-07 learn about activities and hobbies
- G-08 use the site comfortably on a phone

## Scope

a public, static, three-language personal website with the sections Home, Education, Completed Subjects, Achievements & Extracurricular, Hobbies, Projects, Future Plans, Contact & Privacy; a language switcher on every section; responsive layout; deployment to InfinityFree over HTTPS; a contact form with validation.

## Constraints

| ID | Constraint |
|---|---|
| C-01 | Free hosting only (InfinityFree, free subdomain); no paid services or subscriptions |
| C-02 | Static HTML, CSS and JavaScript; no build step |
| C-03 | Truthful content only: no invented achievements, projects or skills |
| C-04 | No home address, phone number, ID numbers, grades or scanned documents |
| C-05 | One developer, hard deadline 6 December 2026, 23:59:59 |
| C-06 | Only free tiers of AI and vibe-coding tools |
| C-07 | InfinityFree limits: unreliable PHP `mail()`, limited resources, occasional outages, a browser check for bots |

## Risks

| ID | Risk | L | I | Mitigation |
|---|---|---|---|---|
| R-01 | The AI invents facts (fake achievements, projects, skills) | H | H | Check every generated sentence against the content inventory; remove anything unverified |
| R-02 | Kazakh or Russian translations are inaccurate or incomplete | M | H | The student proofreads; key-completeness check across the three language files |
| R-03 | Personal data leaks (phone, address, photo metadata) | M | H | Data classification; EXIF removed; no photos of other people |
| R-04 | HTTPS not active before the deadline | M | H | Deploy early; HTTP→HTTPS redirect |
| R-05 | Contact form fails because of mail restrictions | H | M | `mailto:` instead of PHP `mail()`; recorded as a limitation |
| R-06 | Kazakh letters (ә ғ қ ң ө ұ ү һ і) display incorrectly | L | M | UTF-8 everywhere; test on the deployed site |
| R-07 | Deadline missed because of scope creep | M | H | MoSCoW backlog; Must items first |
| R-08 | Free AI tokens run out | M | M | Focused prompts; code kept in Git |
| R-09 | Design too similar to another student's site | L | H | Original design from own content and wireframes |
| R-10 | Copyright problems with images, icons or fonts | M | M | Own images and own SVG icons only |

L = likelihood, I = impact (L / M / H).

## Exclusions

authentication and login; blog, CMS or admin panel; server-side processing or storage of visitor data; PHP and databases; animations (student decision Q-08); social or professional profile links and a drawings gallery (Q-06); grades, documents, phone number, home address and ID numbers; paid hosting, domains, analytics and tracking cookies.

## Functional requirements (baseline v1.1)

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Home: name, 2–4 sentence introduction and a visible language selector | Must |
| FR-02 | KZ / RU / EN language selector on every page or section | Must |
| FR-03 | All text, labels, buttons, validation messages, `<title>`, meta description and `<html lang>` follow the selected language | Must |
| FR-04 | English by default on the first visit; the selected language is remembered in `localStorage` | Should |
| FR-05 | Education: KBTU, Information Systems, 3rd year; Republican Physics and Mathematics School, Almaty (2021–2024) | Must |
| FR-06 | Completed subjects: Programming Principles, Web Development, Databases, Object-Oriented Programming, Calculus, each with an accurate description | Must |
| FR-07 | Achievements & extracurricular: judo 1st place (2018); Scolastica, "Bukhar Zhuray 36" SMM, Volunteers League (2022–2024); proper names not translated | Must |
| FR-08 | Hobbies: drawing, volleyball, reading books | Must |
| FR-09 | Projects: honest "coming soon" message; this website listed as the first project | Must |
| FR-10 | Future plans: business analyst career, master's degree abroad | Must |
| FR-11 | Contact: mailto link and plain-text address y_yerkin@kbtu.kz; no phone number, address or social links | Must |
| FR-12 | Privacy statement: what is published, what is omitted, no visitor data collected | Must |
| FR-13 | Navigation reaches every section in ≤ 1 click and collapses into a menu button on small screens | Must |
| FR-14 | Client-side compose-message form with translated validation that opens the email client | Must |
| FR-15 | Custom 404 page with a link back to Home | Should |
| FR-16 | The student's own profile photo on Home, with `alt` text in the selected language | Must |

FR-14 in detail: fields Name (2–60 characters), Email (valid format) and Message (10–1000 characters); validation in JavaScript on submit with the browser pop-ups disabled (`novalidate`), so every message comes from the language files; inline errors linked with `aria-describedby`, a summary in an `aria-live` region, focus on the first invalid field; on success the page builds a URL-encoded `mailto:` link; nothing is sent or stored by the site.

## Non-functional requirements

| ID | Category | Measurable target |
|---|---|---|
| NFR-01 | Responsiveness | Works from 320 to 1920 px with no horizontal scrolling; tested at 375 / 768 / 1366 / 1920 px |
| NFR-02 | Usability | Any section and the language switch reachable in ≤ 1 click; an external tester completes the given tasks without help |
| NFR-03 | Accessibility | WCAG 2.1 AA basics; Lighthouse Accessibility ≥ 90; contrast ≥ 4.5:1; full keyboard operation with visible focus |
| NFR-04 | Privacy | 0 sensitive items published; photo contains no EXIF metadata |
| NFR-05 | Security | 100 % HTTPS with HTTP→HTTPS redirect; 0 secrets in the repository; all form input validated |
| NFR-06 | Performance | Lighthouse Performance (mobile) ≥ 85; page ≤ 1.5 MB; photo ≤ 150 KB |
| NFR-07 | Maintainability | All UI text in `en.json` / `ru.json` / `kk.json` with identical keys; 0 W3C HTML errors; README present |
| NFR-08 | Compatibility | Latest Chrome, Firefox and Safari or Edge, desktop and mobile |
| NFR-09 | Internationalisation | UTF-8 on every page; all Kazakh-specific letters render correctly on the deployed site |

## User stories

| ID | User story | Implements |
|---|---|---|
| US-01 | As a **recruiter**, I want to see a short introduction on the Home page, so that I can understand who the student is within 30 seconds. | FR-01, FR-13, FR-16, NFR-02 |
| US-02 | As a **visitor who prefers Kazakh, Russian or English**, I want to switch the language from any section, so that I can read everything in the language I understand best. | FR-02, FR-03, FR-04, NFR-09 |
| US-03 | As a **university admissions reviewer**, I want to see the education history and completed subjects, so that I can evaluate the academic background. | FR-05, FR-06 |
| US-04 | As a **recruiter**, I want to see achievements, activities, hobbies, projects and future plans, so that I can judge initiative and career direction. | FR-07 – FR-10 |
| US-05 | As a **mobile user**, I want the site to be readable and navigable on my phone, so that I can browse it without zooming. | FR-13, NFR-01, NFR-06, NFR-08 |
| US-06 | As a **potential employer**, I want a clear and safe way to contact the student, so that I can propose an internship. | FR-11, FR-14, NFR-05 |
| US-07 | As the **site owner**, I want a privacy statement and no sensitive personal data on the site, so that my information stays protected. | FR-12, NFR-04, NFR-05 |
| US-08 | As a **visitor using a keyboard or screen reader**, I want accessible navigation and image descriptions, so that I can use the site without a mouse or without seeing images. | NFR-03, FR-13, FR-16 |

## Acceptance criteria (Given / When / Then)

| ID | Story | Given | When | Then |
|---|---|---|---|---|
| AC-01 | US-01 | a visitor opens the root URL on a 1366 px screen | the page finishes loading | the name, introduction, photo and KZ / RU / EN selector are visible without scrolling |
| AC-02 | US-02 | a visitor is reading any section in Russian | they select "KZ" | all text and the tab title appear in Kazakh, `<html lang>` becomes `kk`, and the visitor stays on the same section |
| AC-03 | US-02 | a first-time visitor opens the site / a visitor has chosen a language | the page loads / they reload it | the site is in English / the chosen language is kept |
| AC-04 | US-02 | the site is deployed on HTTPS | the visitor views the Kazakh version | ә ғ қ ң ө ұ ү һ і render correctly, with no "?" or broken glyphs |
| AC-05 | US-03 | a visitor is on the page | they open "Education" | KBTU, Information Systems, 3rd year and Republican Physics and Mathematics School, Almaty, 2021–2024 are shown |
| AC-06 | US-03 | a visitor opens Completed Subjects | the section loads | all five subjects are listed with descriptions in the selected language |
| AC-07 | US-04 | a visitor opens Achievements | the section loads | judo shows 2018, activities show 2022–2024, "Bukhar Zhuray 36" is identical in all languages, nothing is invented |
| AC-08 | US-05 | a visitor opens the site at 375 px | they scroll through every section | no horizontal scrolling, readable text, a working menu button |
| AC-09 | US-05 | the deployed site is audited with Lighthouse (mobile) | the audit completes | Performance ≥ 85 |
| AC-10 | US-06 | a visitor opens Contact | they use the email link | the email app opens addressed to y_yerkin@kbtu.kz; no phone, address or social links anywhere |
| AC-11 | US-06 | a field is empty, too short, too long, or the email is invalid | the visitor presses "Send" | submission is blocked, inline errors appear in the selected language, and switching language re-translates visible errors |
| AC-12 | US-07 | a visitor reads the privacy statement | — | it lists what is published, what is omitted, and that no visitor data is collected |
| AC-13 | US-07 | a visitor types the `http://` URL | the request is made | they are redirected to `https://` with a valid certificate |
| AC-14 | US-08 | a visitor uses only Tab and Enter | they move through the page | every link, button, field and the selector receives visible focus and can be activated |
| AC-15 | US-08 | the site is audited | Lighthouse runs | Accessibility ≥ 90 and no image lacks `alt` text |
| AC-16 | US-01, US-07 | the photo is shown | the language changes / the file is inspected | the `alt` text is in the selected language; the file has no EXIF metadata |
| AC-17 | US-06 | all fields are valid | the visitor presses "Send" | the email app opens with recipient, subject and body pre-filled; the page sends no network request |
| AC-18 | US-08 | a validation error occurs | the visitor submits | the error is announced and focus moves to the first invalid field |

## Backlog and iterations

| ID | Item | Priority | Iteration | Status |
|---|---|---|---|---|
| PB-01 | Requirements baseline (audience, scope, risks, FR, NFR, stories, AC) | Must | 1 | Done |
| PB-02 | Content inventory, data classification, privacy and ethics | Must | 1 | Done |
| PB-03 | Sitemap and low-fidelity wireframes | Must | 1 | Done |
| PB-04 | UML in Mermaid (sequence and component diagrams) | Must | 1 | Done |
| PB-05 | Architecture and design decisions with trade-offs | Must | 1 | Done |
| PB-06 | Repository: README, AGENTS, LICENSE, `.gitignore` | Must | 1 | Done |
| PB-07 | English source texts, fact-checked | Must | 1 | Done |
| PB-08 | Profile photo: WebP, no EXIF, `alt` texts | Must | 1 → 2 | Done (added in iteration 2) |
| PB-09 | Semantic HTML, CSS, responsive header with menu button | Must | 1 | Done |
| PB-10 | Content sections | Must | 1 | Done |
| PB-11 | i18n engine (JSON, selector, `localStorage`, `<html lang>`, title, meta) | Must | 1 | Done |
| PB-12 | Contact section and privacy statement | Must | 1 | Done |
| PB-13 | First deployment to InfinityFree with HTTPS | Must | 1 → 2 | Done |
| PB-14 | Compose-message form with translated validation | Must | 2 | Done (built together with iteration 1 code) |
| PB-15 | Kazakh and Russian translations, reviewed | Must | 2 | Done |
| PB-16 | Accessibility pass | Must | 2 | Done |
| PB-17 | Custom 404 page in three languages | Should | 2 | Done |
| PB-18 | Performance optimisation (Lighthouse ≥ 85) | Should | 2 | Done (98) |
| PB-19 | Test plan, ≥ 12 tests, traceability | Must | 2 | Done (22 tests) |
| PB-20 | Manual user test with another person | Must | 2 | Done |
| PB-21 | Agentic code review with decisions | Must | 2 | Done |
| PB-22 | Defect fixes and refactoring | Must | 2 | Done |
| PB-23 | Final deployment, tag `v1.0`, launch evidence | Must | 2 | Done |
| PB-24 | Submission package | Must | 2 | Done |
| PB-25 | Fourth language | Could | — | Not taken |
| PB-26 | Print stylesheet | Could | 2 | Done (small `@media print` rules) |
| PB-27 – PB-31 | Authentication, animations, blog/CMS, PHP/database, social links/gallery | Won't | — | Excluded |

**Iteration 1 — Foundation and working prototype.** Goal: approved requirements and design and a working English-first prototype with the language mechanism. Checkpoints #01 (requirements) and #02 (design); ends with #03 (prototype).

**Iteration 2 — Complete, verify and launch.** Goal: full KZ / RU translations, visual redesign with the real photo, deployment, testing, code review and launch evidence. Checkpoint #04 (quality); ends with #05 (launch).

**Definition of Done:** meets its acceptance criteria on the deployed site; texts exist in KZ, RU and EN; committed with a meaningful message; no placeholder text, invented facts, secrets or unused code; evidence saved.

## Requirements change log

| Version | ID | Change | Reason |
|---|---|---|---|
| v0.2 | Q-01 – Q-08 | Judo = club-level competition, 2018; journal name "Bukhar Zhuray 36" kept as written; activities 2022–2024; contact by form → mailto; own photo (FR-16 added); no social links; English default; no animations | Student's answers |
| v1.0 | FR-05 | School period 2021–2024 added | Q-11 |
| v1.0 | FR-11 | Contact address y_yerkin@kbtu.kz, also as plain text | Q-09 |
| v1.0 | FR-14, AC-11, AC-17, AC-18 | Compose-message form → mailto (option B) defined; AC-17 and AC-18 added | Q-10 |
| v1.1 | FR-05, AC-05 | Official English school name "Republican Physics and Mathematics School" (KZ РФММ, RU РФМШ) | OI-01 |
| v1.1 | C-01 | English name order "Yerkin Yenlik" used everywhere | OI-02 |
| Iter. 2 | FR-01 | Home also shows a headline, two action buttons and four key facts | Redesign |
| Iter. 2 | DD-05 | Self-hosted fonts replaced by system font stacks | Defect D-03 |

The same requirements in machine-readable form: [requirements.csv](requirements.csv).
