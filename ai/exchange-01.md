---
id: 1
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 01 — Task 1 requirements baseline

## Prompt summary

Asked the assistant, as a senior software engineer and requirements analyst, to write the Task 1 requirements baseline from my own facts (education, subjects, activities, hobbies, plans).

## Exact prompt

````text
Role: Act as a senior software engineer and requirements analyst helping me with a university Software Engineering assignment.

Project context:
I am a student at KBTU (Kazakh-British Technical University) building an original personal website through a documented vibe-coding workflow. The assignment requires applying requirements analysis, design, coding, testing, review and launch as one traceable engineering process. This prompt covers Task 1 only: the requirements baseline. Do not generate any code yet.

About me (only information I am comfortable publishing):
- Major at KBTU: [Information Systems], year of study: [3rd year]
- Previous high school: [National School of Physics and Mathematics, Almaty]
- Interests / hobbies: [Drawing, volleyball, reading books]
- Achievements: [1st place in "Lachin Olympiad Judo"]
- Extracurricular activities: [school club "Scolastica" helping pupils with math, SMM specialist in school journal "Bukhar Zhuray 36", volunteer in "Volunteers league NSPM"]
- Completed subjects I want to show: [Programming Principles, Web Development, Databases, Objected Oriented Programming, Calculus]
- Projects: [none yet]
- Future plans: [become a business analyst, master's degree abroad]

Fixed constraints:
- The website must fully support Kazakh, Russian and English, and work on desktop and mobile.
- Hosting: InfinityFree free hosting with a free subdomain (*.freedev.app), served over HTTPS. No paid hosting, domains or subscriptions.
- Tech: static HTML, CSS and JavaScript (PHP allowed only if needed for a contact form). No build step required for deployment.
- Privacy: no home address, phone number, personal ID numbers, grades or scanned documents may be published.
- Authentication: out of scope (I will not implement login).
- Deadline: December 6, 2026.

Please produce the following, using clear Markdown tables and stable IDs:
1. Target audience (2–3 groups) and their main user goals.
2. Project scope, constraints, risks (with likelihood, impact and mitigation) and explicit exclusions.
3. At least 8 functional requirements (FR-01, FR-02, ...), each one testable and written as "The system shall ...".
4. At least 6 non-functional requirements (NFR-01, ...) that must cover responsiveness, usability, accessibility, privacy, security, performance and maintainability. Each NFR must include a measurable target (e.g. a Lighthouse score, a screen width range, a WCAG level).
5. At least 6 user stories (US-01, ...) in the format "As a [role], I want [goal], so that [benefit]". Each story must link to the FR/NFR IDs it implements.
6. For every user story, at least one acceptance criterion (AC-01, ...) in Given / When / Then format, written so it can later be mapped directly to a test case.

Rules:
- Use only the facts I provided about myself; do not invent achievements, projects or skills. If something is missing, mark it as [TO BE CONFIRMED].
- Keep the requirements realistic for one student and a free static host.
- At the end, list any assumptions you made and questions you need me to answer before we move on to the backlog.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Task 1: Requirements Baseline, Personal Website (KBTU)

**Document status:** Draft v0.1 for Checkpoint #01 (Requirements approval)
**Scope of this document:** requirements only. No design or code yet.

---

## 1. Target audience and user goals

| ID | Audience group | Description | Main user goals |
|---|---|---|---|
| AUD-01 | Academic staff (KBTU teachers, admission committees for master's programmes abroad) | Evaluate the student's academic background and motivation | G-01: See education, major and completed subjects quickly. G-02: Understand future academic plans. G-03: Read the content in their preferred language (KZ / RU / EN). |
| AUD-02 | Potential employers and internship recruiters (business analysis / IT) | Screen candidates for internships or junior BA roles | G-04: Understand who the student is within 30 seconds. G-05: See skills, subjects and extracurricular experience. G-06: Find a safe, professional way to make contact. |
| AUD-03 | Peers, school community and volunteer organisations | Classmates, NSPM community, club members | G-07: Learn about the student's activities and hobbies. G-08: Use the site comfortably on a mobile phone. |

---

## 2. Scope, constraints, risks and exclusions

### 2.1 In scope
- A public, static, three-language (Kazakh, Russian, English) personal website.
- Sections: Home/Introduction, Education, Completed Subjects, Achievements & Extracurricular Activities, Hobbies, Projects, Future Plans, Contact & Privacy.
- Language switcher that works on every section or page.
- Responsive layout for mobile, tablet and desktop.
- Deployment to InfinityFree on a free `*.freedev.app` subdomain over HTTPS.
- An optional contact form with input validation (see Question Q-04).

### 2.2 Constraints

| ID | Constraint |
|---|---|
| C-01 | Free hosting only: InfinityFree, free subdomain, no paid services or subscriptions. |
| C-02 | Static HTML, CSS and JavaScript. PHP only for a contact form. No build step. |
| C-03 | The content must be truthful. No invented achievements, projects or skills. |
| C-04 | No home address, phone number, personal ID numbers, grades or scanned documents. |
| C-05 | One developer, hard deadline of 6 December 2026 (23:59:59). |
| C-06 | Only the free tiers of AI and vibe-coding tools may be used. |
| C-07 | InfinityFree limits: the PHP `mail()` function is unreliable or restricted, resources are limited, there are occasional outages and a browser security check for bots. |

### 2.3 Risks

Likelihood and impact use the scale L (low), M (medium), H (high).

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | The AI tool invents facts (fake achievements, projects, skills). | H | H | Review every generated sentence against the content inventory (Task 2) and remove anything unverified. |
| R-02 | Kazakh or Russian translations are inaccurate or partly untranslated. | M | H | The student proofreads every translation and checks that the language keys are complete in all three language files. |
| R-03 | Personal data leaks (phone number, address, photo metadata, other people in photos). | M | H | Classify the data as public, private or omitted, strip EXIF data from images, and avoid photos of other people without consent. |
| R-04 | HTTPS / SSL is not active on the free subdomain before the deadline. | M | H | Deploy early (by 4 December), issue the free SSL certificate in the InfinityFree panel and add an HTTP→HTTPS redirect. |
| R-05 | The contact form fails on InfinityFree because of the mail restrictions. | H | M | Use a mailto link or a third-party form endpoint instead of PHP `mail()`, and record this as a known limitation. |
| R-06 | Kazakh-specific characters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display incorrectly. | L | M | Use UTF-8 everywhere and fonts that support Kazakh Cyrillic, then test on the deployed site. |
| R-07 | The deadline is missed because of scope creep (animations, extra features). | M | H | Prioritise with MoSCoW in the backlog and deliver the Must-haves first. |
| R-08 | Free AI tokens run out mid-development. | M | M | Use detailed, focused prompts and keep source code in a Git repository so work can continue manually. |
| R-09 | The design looks too similar to another student's site (plagiarism risk). | L | H | Create an original design from personal content and wireframes, and do not reuse classmates' templates. |
| R-10 | Copyright problems with images, icons or fonts. | M | M | Use only the student's own images or openly licensed assets, and record source and licence for each. |

### 2.4 Explicit exclusions (out of scope)
- User authentication, login or private areas.
- Blog, CMS, admin panel or a database-driven content editor.
- Any personal ID numbers, grades, transcripts, certificates or scanned documents.
- Paid domain, paid hosting, analytics or tracking cookies.
- Server-side storage of visitor personal data.
- Languages other than Kazakh, Russian and English. Additional languages are optional and excluded from this baseline.

---

## 3. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The system shall display a Home section with the student's name, a short introduction (2–4 sentences) and a visible language selector. | Must |
| FR-02 | The system shall provide a language selector with Kazakh (KZ), Russian (RU) and English (EN) options on every page or section. | Must |
| FR-03 | The system shall display all visible text in the selected language, including navigation labels, buttons, headings, form labels, validation messages, the page `<title>` and the meta description. When the language changes, it shall update the `<html lang>` attribute. | Must |
| FR-04 | The system shall remember the visitor's selected language between page loads, for example with `localStorage`. On the first visit it shall default to a predefined language. | Should |
| FR-05 | The system shall display an Education section with KBTU, the major (Information Systems), the year of study (3rd year) and the previous high school (National School of Physics and Mathematics, Almaty). | Must |
| FR-06 | The system shall display a Completed Subjects section listing Programming Principles, Web Development, Databases, Object-Oriented Programming and Calculus, each with a short, accurate description of what was learned. | Must |
| FR-07 | The system shall display an Achievements & Extracurricular section listing: 1st place in the "Lachin Olympiad Judo"; the school club "Scolastica" (helping pupils with mathematics); the SMM specialist role at the school journal "Bukhar Zhuray 36"; and volunteering in "Volunteers League NSPM". | Must |
| FR-08 | The system shall display a Hobbies section with drawing, volleyball and reading books. | Must |
| FR-09 | The system shall display a Projects section. While no projects exist, it shall show an honest placeholder message (for example "Projects coming soon"), and this personal website itself may be listed as the first project. | Must |
| FR-10 | The system shall display a Future Plans section stating the goals of becoming a business analyst and pursuing a master's degree abroad. | Must |
| FR-11 | The system shall provide a Contact section with at least one safe contact method (a study email address and/or a professional profile link) that does not expose a phone number or home address. | Must |
| FR-12 | The system shall display a short privacy statement explaining what personal data is published, what is intentionally omitted, and that the site does not collect or store visitor data. | Must |
| FR-13 | The system shall provide navigation (a header menu, collapsing into a menu button on small screens) that reaches every main section in at most one click or tap. | Must |
| FR-14 | If a contact form is implemented, the system shall validate required fields and email format before submission and show error messages in the currently selected language. | Could |
| FR-15 | The system shall show a custom 404 page with a link back to the Home page. | Should |

---

## 4. Non-functional requirements

| ID | Category | Requirement | Measurable target |
|---|---|---|---|
| NFR-01 | Responsiveness | The layout shall adapt to mobile, tablet and desktop screens without horizontal scrolling or overlapping content. | Works at every width from 320 px to 1920 px. Tested at 375, 768, 1366 and 1920 px. |
| NFR-02 | Usability | A first-time visitor shall be able to find any main section and switch language without instructions. | Any section reachable in ≤ 1 click from navigation. Language switch reachable in ≤ 1 click. At least 1 external tester completes 5 given tasks without help. |
| NFR-03 | Accessibility | The site shall meet WCAG 2.1 Level AA basics. | Lighthouse Accessibility ≥ 90. Every meaningful image has `alt` text. Text contrast ratio ≥ 4.5:1. All interactive elements reachable and operable by keyboard with a visible focus indicator. |
| NFR-04 | Privacy | The site shall publish only data classified as "public" in the Task 2 inventory. | 0 occurrences of phone number, home address, ID numbers, grades or scanned documents (manual review checklist). Images contain no EXIF location data. |
| NFR-05 | Security | The site shall be served securely and contain no secrets. | 100% of pages load over HTTPS, and HTTP requests redirect to HTTPS. 0 passwords, API keys or credentials in the repository or deployed files. All form input validated on both client and server (if a form exists). |
| NFR-06 | Performance | Pages shall load quickly on mobile connections. | Lighthouse Performance ≥ 85 (mobile). Total page weight ≤ 1.5 MB. Images compressed (WebP or optimised JPEG, ≤ 200 KB each). |
| NFR-07 | Maintainability | All translatable text shall be stored separately from the HTML structure, and the code shall follow consistent conventions. | 100% of UI text lives in language files (e.g. `kk.json`, `ru.json`, `en.json`) with identical key sets. HTML passes the W3C validator with 0 errors. A README documents the structure and deployment steps. |
| NFR-08 | Compatibility | The site shall work in current major browsers. | Correct rendering and function in the latest Chrome, Firefox and Safari or Edge, desktop and mobile. |
| NFR-09 | Internationalisation | Kazakh and Russian Cyrillic characters shall display correctly. | UTF-8 declared on every page. All Kazakh-specific letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly on the deployed site. |

---

## 5. User stories

| ID | User story | Implements |
|---|---|---|
| US-01 | As a **recruiter**, I want to see a short introduction on the Home page, so that I can understand who the student is within 30 seconds. | FR-01, FR-13, NFR-02 |
| US-02 | As a **visitor who prefers Kazakh, Russian or English**, I want to switch the site language from any section, so that I can read everything in the language I understand best. | FR-02, FR-03, FR-04, NFR-09 |
| US-03 | As a **university admissions reviewer**, I want to see the education history and completed subjects, so that I can evaluate the academic background. | FR-05, FR-06 |
| US-04 | As a **recruiter**, I want to see achievements, extracurricular activities and future plans, so that I can judge the candidate's soft skills, initiative and career direction. | FR-07, FR-08, FR-09, FR-10 |
| US-05 | As a **mobile user**, I want the site to be readable and navigable on my phone, so that I can browse it comfortably without zooming. | FR-13, NFR-01, NFR-06, NFR-08 |
| US-06 | As a **potential employer**, I want a clear and safe way to contact the student, so that I can propose an internship or collaboration. | FR-11, FR-14, NFR-05 |
| US-07 | As the **site owner**, I want a privacy statement and no sensitive personal data on the site, so that my personal information stays protected. | FR-12, NFR-04, NFR-05 |
| US-08 | As a **visitor using a keyboard or screen reader**, I want accessible navigation and image descriptions, so that I can use the site without a mouse or without seeing the images. | NFR-03, FR-13 |

---

## 6. Acceptance criteria (Given / When / Then)

| ID | Story | Given | When | Then |
|---|---|---|---|---|
| AC-01 | US-01 | a visitor opens the site's root URL | the page finishes loading | the name, a 2–4 sentence introduction and the KZ / RU / EN language selector are visible without scrolling on a 1366 px desktop screen. |
| AC-02 | US-02 | a visitor is viewing any section in Russian | they select "KZ" in the language selector | all navigation labels, headings, body text, buttons and the browser tab title appear in Kazakh, `<html lang>` becomes `kk`, and the visitor stays on the same section. |
| AC-03 | US-02 | a visitor has selected English | they reload the page or open it again in the same browser | the site is displayed in English without selecting it again. |
| AC-04 | US-02 | the site is deployed on the public HTTPS URL | the visitor views the Kazakh version | all Kazakh-specific letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly, with no "?" symbols or broken glyphs. |
| AC-05 | US-03 | a visitor is on any page | they click "Education" in the navigation | KBTU, the Information Systems major, 3rd year of study and the National School of Physics and Mathematics (Almaty) are displayed. |
| AC-06 | US-03 | a visitor opens the Completed Subjects section | the section loads | all five subjects are listed, each with a short description, in the currently selected language. |
| AC-07 | US-04 | a visitor opens the Achievements & Extracurricular section | the section loads | the judo achievement and all three extracurricular activities are listed with no invented items, and the Future Plans section shows both stated goals. |
| AC-08 | US-05 | a visitor opens the site on a 375 px-wide mobile screen | they scroll through every section | there is no horizontal scrolling, text is readable without zooming, and the navigation collapses into a working menu button. |
| AC-09 | US-05 | the deployed site is tested with Lighthouse in mobile mode | the audit completes | the Performance score is ≥ 85. |
| AC-10 | US-06 | a visitor opens the Contact section | they view the contact options | at least one working contact method (email link or professional profile) is shown, and no phone number or home address appears anywhere on the site. |
| AC-11 | US-06 | a contact form exists and the visitor leaves a required field empty or enters an invalid email | they press "Send" | the form is not submitted and an error message is shown in the currently selected language. |
| AC-12 | US-07 | a visitor opens the privacy statement | they read it | it states what data is published, what is intentionally omitted, and that no visitor data is collected or stored. |
| AC-13 | US-07 | a visitor types the `http://` version of the URL | the request is made | the browser is redirected to the `https://` version and shows a valid certificate. |
| AC-14 | US-08 | a visitor navigates using only the Tab and Enter keys | they move through the page | every link, button and the language selector receive a visible focus indicator and can be activated. |
| AC-15 | US-08 | the site is audited with Lighthouse | the audit completes | the Accessibility score is ≥ 90 and no image is missing `alt` text. |

---

## 7. Assumptions

| ID | Assumption |
|---|---|
| A-01 | "Objected Oriented Programming" in the input means **Object-Oriented Programming**, and I have written it that way. |
| A-02 | The site will be a single page with anchor sections (or a few simple pages), which is enough for the required content. This will be decided in Task 3 (design). |
| A-03 | The contact method will be an email address made for study or professional use, not a personal email. |
| A-04 | The default language for first-time visitors is **[TO BE CONFIRMED]** (proposed: English, or the browser's language when it is KZ or RU). |
| A-05 | The personal website itself will be listed as the first entry in Projects, because no other projects exist yet. |
| A-06 | Subject descriptions will be written by the student, or drafted by AI and then verified by the student against real course content. |
| A-07 | Photos are optional. If used, they will be the student's own photos only. |

## 8. Questions to answer before the backlog

| ID | Question |
|---|---|
| Q-01 | Is **"Lachin Olympiad Judo"** a judo competition or an academic olympiad? What year was it, and at what level (city, national, international)? This affects how it is described in three languages. |
| Q-02 | Please confirm the exact spelling of the school journal name: **"Bukhar Zhuray 36"**. Is it perhaps "Bukhar Zhyrau"? Should it be translated or kept as a proper name? |
| Q-03 | What are the approximate years for school, the activities and the volunteering? These are needed for a timeline layout like karpathy.ai. Approximate years are enough. |
| Q-04 | Which contact method do you want: (a) a mailto link only, (b) a contact form through a free third-party service, or (c) a PHP form? Option (a) is the simplest and most reliable on InfinityFree. |
| Q-05 | Do you want a profile photo on the site? If yes, it must be your own photo with no location metadata. |
| Q-06 | Do you have professional profiles to link (LinkedIn, GitHub, Behance for drawings)? If you have drawings, should a small gallery be added as a "Could" requirement? |
| Q-07 | Which language should be the default for first-time visitors (see A-04)? |
| Q-08 | Do you want animations (encouraged by the assignment), and should they respect the `prefers-reduced-motion` accessibility setting? This is recommended. |

Once these questions are answered, the next step is the **prioritised backlog (MoSCoW), the plan for at least two iterations, and Task 2: content inventory, privacy and ethics**.

## Output used

Audience and goals, scope, constraints, risks, exclusions, FR-01 – FR-15, NFR-01 – NFR-09, user stories, Given/When/Then acceptance criteria, assumptions and open questions Q-01 – Q-08 became draft v0.1.

## Problems found

Several facts were unknown and correctly marked as questions instead of being invented (judo level and year, journal name, years of activities, contact method, photo, default language).

## Changes made

I answered Q-01 – Q-08 in the next exchange.

## Verification sources

Checked every fact against my own information; nothing was invented.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 01, screenshot 1](../docs/evidence/ai-screenshots/exchange-01-01.jpg)
![Exchange 01, screenshot 2](../docs/evidence/ai-screenshots/exchange-01-02.jpg)
![Exchange 01, screenshot 3](../docs/evidence/ai-screenshots/exchange-01-03.jpg)
![Exchange 01, screenshot 4](../docs/evidence/ai-screenshots/exchange-01-04.jpg)
![Exchange 01, screenshot 5](../docs/evidence/ai-screenshots/exchange-01-05.jpg)
![Exchange 01, screenshot 6](../docs/evidence/ai-screenshots/exchange-01-06.jpg)
![Exchange 01, screenshot 7](../docs/evidence/ai-screenshots/exchange-01-07.jpg)
![Exchange 01, screenshot 8](../docs/evidence/ai-screenshots/exchange-01-08.jpg)
![Exchange 01, screenshot 9](../docs/evidence/ai-screenshots/exchange-01-09.jpg)
![Exchange 01, screenshot 10](../docs/evidence/ai-screenshots/exchange-01-10.jpg)
![Exchange 01, screenshot 11](../docs/evidence/ai-screenshots/exchange-01-11.jpg)
![Exchange 01, screenshot 12](../docs/evidence/ai-screenshots/exchange-01-12.jpg)
![Exchange 01, screenshot 13](../docs/evidence/ai-screenshots/exchange-01-13.jpg)
![Exchange 01, screenshot 14](../docs/evidence/ai-screenshots/exchange-01-14.jpg)
![Exchange 01, screenshot 15](../docs/evidence/ai-screenshots/exchange-01-15.jpg)
![Exchange 01, screenshot 16](../docs/evidence/ai-screenshots/exchange-01-16.jpg)
