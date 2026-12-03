---
id: 3
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 03 — Answers to Q-09 – Q-11 (baseline v1.0)

## Prompt summary

Gave the contact email, chose the compose-form option and the school years.

## Exact prompt

````text
Answers to your questions:

* Q-09: y_yerkin@kbtu.kz
* Q-10: option B
* Q-11: 2021-2024
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Requirements baseline v1.0 (frozen for Checkpoint #01)

All open questions are now resolved. Below are the last changes and then the consolidated **v1.0 baseline**, the version to use in the report and for traceability from now on.

## 1. Change log (v0.2 → v1.0)

| ID | Change type | Old version (short) | New version | Reason |
|---|---|---|---|---|
| FR-05 | Modified | Education: KBTU, major, year, school | Adds the study period at the National School of Physics and Mathematics, Almaty: **2021–2024**. | Q-11 |
| FR-11 | Modified | Mailto link to study email [TO BE CONFIRMED] | The mailto link points to **y_yerkin@kbtu.kz**, and the address is also shown as plain text for visitors without a configured email client. | Q-09 |
| FR-14 | Modified (decision made) | Pending decision | **Must.** Client-side "compose message" form → mailto (Option B). Full definition in Section 2. | Q-10 |
| AC-11 | Modified (decision made) | Pending decision | **Kept and extended** (see Section 2). | Q-10 |
| AC-17 | Added | — | Successful form submission opens the email client with the message pre-filled. | Q-10 |
| AC-18 | Added | — | Form validation is accessible to screen readers. | Q-10, NFR-03 |
| Q-09…Q-11 | Resolved | Open | Closed. | — |

**Consistency check:** the extracurricular activities (2022–2024) fall within the school period (2021–2024), so the timeline is consistent. The judo competition (2018) comes before the school period and will be presented as a separate, earlier achievement.

## 2. FR-14: definition of the compose-message form

| Aspect | Specification |
|---|---|
| Fields | Name (required, 2–60 characters), Email (required, valid email format), Message (required, 10–1000 characters) |
| Validation | Client-side JavaScript, run on submit. The browser's built-in validation pop-ups are disabled (`novalidate`), so that every error message comes from the KZ/RU/EN language files. |
| Error display | Inline below each field, in the selected language, linked with `aria-describedby` and announced through `aria-live="polite"`. Focus moves to the first invalid field. |
| On success | Opens `mailto:y_yerkin@kbtu.kz` with a URL-encoded subject (e.g. "Website message from {name}") and the message as the body. |
| Data handling | Nothing is sent to a server or stored. The data leaves the browser only through the visitor's own email client. |
| Fallback | If no email client opens, the plain-text address y_yerkin@kbtu.kz stays visible next to the form. |
| Known limitation | The message is sent only if the visitor actually presses "Send" in their email client. The website cannot confirm delivery. This is recorded in `04_Demo.txt`. |

## 3. Consolidated baseline v1.0

### 3.1 Functional requirements

| ID | Requirement (short form) | Priority | Status |
|---|---|---|---|
| FR-01 | Home: name, 2–4 sentence introduction, visible language selector | Must | Active |
| FR-02 | KZ / RU / EN language selector on every page or section | Must | Active |
| FR-03 | All text, labels, buttons, validation messages, `<title>`, meta description and `<html lang>` follow the selected language | Must | Active |
| FR-04 | English by default on the first visit; the selected language is remembered in `localStorage` | Should | Active |
| FR-05 | Education: KBTU, Information Systems, 3rd year; National School of Physics and Mathematics, Almaty (2021–2024) | Must | Active |
| FR-06 | Completed subjects: Programming Principles, Web Development, Databases, Object-Oriented Programming, Calculus, each with an accurate description | Must | Active |
| FR-07 | Achievements & extracurricular: judo 1st place (2018); Scolastica, "Bukhar Zhuray 36" SMM, Volunteers League NSPM (2022–2024); the journal name is never translated | Must | Active |
| FR-08 | Hobbies: drawing, volleyball, reading books | Must | Active |
| FR-09 | Projects: honest "coming soon" message; this website listed as the first project | Must | Active |
| FR-10 | Future plans: business analyst career, master's degree abroad | Must | Active |
| FR-11 | Contact: mailto link and plain-text address y_yerkin@kbtu.kz; no phone number, address or social links | Must | Active |
| FR-12 | Privacy statement: what is published, what is omitted, no visitor data collected | Must | Active |
| FR-13 | Navigation reaches every section in ≤ 1 click and collapses into a menu button on small screens | Must | Active |
| FR-14 | Client-side compose-message form with translated validation that opens the email client (Section 2) | Must | Active |
| FR-15 | Custom 404 page with a link back to Home | Should | Active |
| FR-16 | The student's own profile photo on Home, with `alt` text in the selected language | Must | Active |

### 3.2 Non-functional requirements

| ID | Category | Measurable target |
|---|---|---|
| NFR-01 | Responsiveness | Works from 320 to 1920 px with no horizontal scrolling; tested at 375 / 768 / 1366 / 1920 px |
| NFR-02 | Usability | Any section and the language switch reachable in ≤ 1 click; 1 external tester completes 5 tasks without help |
| NFR-03 | Accessibility | WCAG 2.1 AA basics; Lighthouse Accessibility ≥ 90; contrast ≥ 4.5:1; full keyboard operation with visible focus |
| NFR-04 | Privacy | 0 sensitive items published; photo contains no EXIF metadata |
| NFR-05 | Security | 100% HTTPS with HTTP→HTTPS redirect; 0 secrets in the repository; all form input validated |
| NFR-06 | Performance | Lighthouse Performance (mobile) ≥ 85; page ≤ 1.5 MB; photo ≤ 150 KB |
| NFR-07 | Maintainability | All UI text in `en.json` / `ru.json` / `kk.json` with identical keys; 0 W3C HTML errors; README present |
| NFR-08 | Compatibility | Latest Chrome, Firefox and Safari or Edge, on desktop and mobile |
| NFR-09 | Internationalisation | UTF-8 on every page; all Kazakh-specific letters render correctly on the deployed site |

### 3.3 User stories

| ID | User story (short form) | Implements |
|---|---|---|
| US-01 | Recruiter: understand who the student is within 30 seconds | FR-01, FR-13, FR-16, NFR-02 |
| US-02 | Visitor: read the site in KZ, RU or EN | FR-02, FR-03, FR-04, NFR-09 |
| US-03 | Admissions reviewer: see education and completed subjects | FR-05, FR-06 |
| US-04 | Recruiter: see achievements, activities, hobbies, projects and plans | FR-07, FR-08, FR-09, FR-10 |
| US-05 | Mobile user: read and navigate comfortably on a phone | FR-13, NFR-01, NFR-06, NFR-08 |
| US-06 | Employer: email the student with one click or through a simple form | FR-11, FR-14, NFR-05 |
| US-07 | Site owner: keep personal data protected | FR-12, NFR-04, NFR-05 |
| US-08 | Keyboard or screen-reader user: use the site without a mouse or without seeing images | NFR-03, FR-13, FR-16 |

### 3.4 Acceptance criteria

| ID | Story | Criterion (short form) |
|---|---|---|
| AC-01 | US-01 | Name, introduction, photo and language selector visible without scrolling at 1366 px |
| AC-02 | US-02 | Switching RU → KZ translates all text and the `<title>`, sets `lang="kk"` and keeps the current section |
| AC-03 | US-02 | First visit shows English; a chosen language persists after reload |
| AC-04 | US-02 | Kazakh letters ә ғ қ ң ө ұ ү һ і render correctly on the live HTTPS site |
| AC-05 | US-03 | Education shows KBTU, Information Systems, 3rd year, NSPM Almaty 2021–2024 |
| AC-06 | US-03 | Five subjects listed with descriptions in the selected language |
| AC-07 | US-04 | Judo shows 2018, activities show 2022–2024, "Bukhar Zhuray 36" identical in all languages, no invented items |
| AC-08 | US-05 | At 375 px: no horizontal scroll, readable text, working menu button |
| AC-09 | US-05 | Lighthouse Performance (mobile) ≥ 85 |
| AC-10 | US-06 | Email link opens the client addressed to y_yerkin@kbtu.kz; no phone number, address or social links anywhere |
| AC-11 | US-06 | Empty, too short or too long fields, or an invalid email, block submission and show inline errors in the selected language; switching language re-translates visible errors |
| AC-12 | US-07 | Privacy statement lists what is published, what is omitted, and that no visitor data is collected |
| AC-13 | US-07 | `http://` redirects to `https://` with a valid certificate |
| AC-14 | US-08 | Every link, button, form field and the language selector is reachable with Tab and has visible focus |
| AC-15 | US-08 | Lighthouse Accessibility ≥ 90; no image without `alt` |
| AC-16 | US-01, US-07 | Photo visible with `alt` text in the selected language; the file has no EXIF metadata |
| AC-17 | US-06 | Valid input opens the email client with recipient, subject and body pre-filled; no network request is sent by the page |
| AC-18 | US-08 | On a validation error, the screen reader announces it and focus moves to the first invalid field |

### 3.5 Exclusions (final)

Authentication and login; blog or CMS; server-side processing or storage of visitor data; PHP; animations; social or professional profile links; drawings gallery; grades, documents, phone number, home address and ID numbers; paid hosting, domains, analytics and tracking cookies.

---

**Baseline v1.0 is ready for Checkpoint #01.** Next step: the prioritised MoSCoW backlog, the iteration plan, and Task 2 (content inventory, personal data classification, privacy and ethics risk assessment, privacy statement draft).

## Output used

Frozen baseline v1.0: FR-14 form definition, AC-17 and AC-18 added, consolidated FR / NFR / US / AC tables.

## Problems found

The school name was still the unofficial "National School of Physics and Mathematics" (fixed later, exchange 6).

## Changes made

Approved v1.0 for Checkpoint #01.

## Verification sources

Checked the timeline consistency note (activities inside school years).

## Screenshots

No screenshots were taken of this exchange; the exact prompt and complete response above are the record.
