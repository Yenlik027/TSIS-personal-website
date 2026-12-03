---
id: 4
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 04 — Agile plan: backlog and iterations

## Prompt summary

Asked for a prioritised MoSCoW backlog and at least two iterations based on baseline v1.0.

## Exact prompt

````text
The requirements baseline v1.0 is approved. Now let's continue with the Agile plan and Task 2.

Part B: Prioritised backlog and Agile plan
1. Create a prioritised product backlog based on baseline v1.0 using MoSCoW (Must / Should / Could / Won't). Columns: Backlog ID (PB-01, ...) | Item | Linked US / FR / NFR IDs | Priority | Estimate (hours) | Iteration. Include not only features but also engineering work: design and UML, repository setup (README.md, AGENTS.md), translations review, testing, agentic code review, deployment to InfinityFree, and documentation.
2. Split the work into at least two iterations . For each iteration give: goal, included backlog items, deliverables, and the teacher supervision checkpoint it ends with. The checkpoints are: #01 Requirements approval, #02 Design approval, #03 Prototype review, #04 Quality review, #05 Launch review.
3. Add an empty "Changes after checkpoint" table (Checkpoint | Feedback received | Change made | Affected IDs) that I will fill in after each teacher review.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Agile plan: prioritised backlog and iterations (based on baseline v1.0)

## 1. Product backlog (MoSCoW)

Estimates are in hours for one developer working with an AI assistant. The total effort has to fit within constraint C-05 (the fixed deadline).

### 1.1 Must

| Backlog ID | Item | Linked IDs | Priority | Estimate (h) | Iteration |
|---|---|---|---|---|---|
| PB-01 | Requirements baseline v1.0: audience, scope, risks, FR, NFR, user stories, acceptance criteria | All FR / NFR / US | Must | 3 (done) | 1 |
| PB-02 | Task 2: content inventory, personal data classification, privacy and ethics risk assessment, privacy statement draft | FR-12, NFR-04, US-07 | Must | 2 | 1 |
| PB-03 | Sitemap and low-fidelity wireframes (desktop and mobile) | FR-13, NFR-01, NFR-02 | Must | 1.5 | 1 |
| PB-04 | UML: sequence diagram (language switching) and component diagram, in Mermaid source | FR-02, FR-03, FR-04, NFR-07 | Must | 1 | 1 |
| PB-05 | Architecture description and at least 2 design decisions with trade-offs; licences of reused components | NFR-07 | Must | 1 | 1 |
| PB-06 | Repository setup: GitHub repository, README.md, AGENTS.md, LICENSE, `.gitignore`, folder structure | NFR-05, NFR-07 | Must | 1 | 1 |
| PB-07 | Write all English source texts (introduction, education, subject descriptions, activities, hobbies, plans, privacy) and verify every fact | FR-01, FR-05 – FR-10, FR-12 | Must | 2 | 1 |
| PB-08 | Prepare the profile photo: crop, compress to WebP ≤ 150 KB, remove EXIF, write `alt` texts | FR-16, NFR-04, NFR-06 | Must | 0.5 | 1 |
| PB-09 | AI-generated base: semantic HTML layout, CSS, responsive header with a menu button | FR-01, FR-13, NFR-01, NFR-08 | Must | 2 | 1 |
| PB-10 | Content sections: Education, Subjects, Achievements & Extracurricular, Hobbies, Projects, Future Plans, Home photo | FR-05 – FR-10, FR-16 | Must | 1.5 | 1 |
| PB-11 | i18n engine: `en.json` / `ru.json` / `kk.json`, language selector, `localStorage`, `<html lang>`, translated `<title>` and meta description, English by default | FR-02, FR-03, FR-04, NFR-07, NFR-09 | Must | 2 | 1 |
| PB-12 | Contact section (mailto link and plain-text address) and privacy statement | FR-11, FR-12, NFR-04 | Must | 1 | 1 |
| PB-13 | First deployment to InfinityFree: account, `*.freedev.app` subdomain, upload to `htdocs`, free SSL certificate, HTTP→HTTPS redirect in `.htaccess` | NFR-05, R-04 | Must | 1.5 | 1 |
| PB-14 | Compose-message form: fields, client-side validation, translated inline errors, `aria-live`, mailto hand-off | FR-14, AC-11, AC-17, AC-18 | Must | 2 | 2 |
| PB-15 | Kazakh and Russian translations of all keys; self-review of every string; check that all three language files have identical keys | FR-03, NFR-07, NFR-09, R-02 | Must | 3 | 2 |
| PB-16 | Accessibility pass: contrast, keyboard focus, `alt` texts, landmarks, labels | NFR-03, US-08 | Must | 1 | 2 |
| PB-19 | Test plan and traceability matrix (every AC → test case → result); run at least 12 tests, both automated (Lighthouse, W3C validator, WAVE, link checker) and manual | All AC, NFR-01 – NFR-09 | Must | 3 | 2 |
| PB-20 | Manual user test with at least one other person; record tasks, defects found and corrections | NFR-02 | Must | 1 | 2 |
| PB-21 | Agentic code review (requirements, security, accessibility, maintainability); verify each finding; document ≥ 3 accepted, 1 corrected and 1 rejected suggestion | NFR-03, NFR-05, NFR-07 | Must | 2 | 2 |
| PB-22 | Fix defects and refactor: remove unused code, placeholder text, unverified claims and unnecessary files | All | Must | 2 | 2 |
| PB-23 | Final deployment and launch evidence: retest on the live HTTPS URL, Git tag `v1.0`, final commit hash, screenshots, hosting limitations | NFR-05, AC-04, AC-13 | Must | 1 | 2 |
| PB-24 | Submission package: `01_Report.pdf`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`, 400–600-word reflection | — | Must | 4 | 2 |

### 1.2 Should

| Backlog ID | Item | Linked IDs | Priority | Estimate (h) | Iteration |
|---|---|---|---|---|---|
| PB-17 | Custom 404 page with a link back to Home, in all three languages | FR-15 | Should | 0.5 | 2 |
| PB-18 | Performance optimisation: image sizes, font loading, minimal CSS/JS, Lighthouse ≥ 85 | NFR-06, AC-09 | Should | 0.5 | 2 |

### 1.3 Could

| Backlog ID | Item | Linked IDs | Priority | Estimate (h) | Iteration |
|---|---|---|---|---|---|
| PB-25 | Additional fourth language (optional per the assignment) | FR-02, FR-03 | Could | 2 | Only if time remains |
| PB-26 | Print-friendly stylesheet (a CV-like printout of the page) | NFR-01 | Could | 0.5 | Only if time remains |

### 1.4 Won't (this release)

| Backlog ID | Item | Reason |
|---|---|---|
| PB-27 | Authentication or a private area | Out of scope (exclusions); a cosmetic login gets no credit |
| PB-28 | Animations and transitions | Student decision (Q-08) |
| PB-29 | Blog, CMS, admin panel | Out of scope; not needed for a personal profile |
| PB-30 | PHP back-end or database | Out of scope; `mail()` is unreliable on InfinityFree (C-07) |
| PB-31 | Social or professional profile links, drawings gallery | Student decision (Q-06) |

**Effort summary:** Iteration 1 ≈ 20 h, Iteration 2 ≈ 20 h, about 40 h in total for the Must and Should items. The Could items are taken only if Iteration 2 finishes early.

---

## 2. Iteration plan

The plan uses two iterations. Each one ends with a review and a short retrospective, and the five teacher supervision checkpoints are spread across them in order.

### Iteration 1: Foundation and working prototype

| Aspect | Content |
|---|---|
| **Goal** | Approved requirements and design, plus a working English-first prototype deployed over HTTPS with the language-switching mechanism in place |
| **Backlog items** | PB-01 – PB-13 |
| **Deliverables** | Requirements baseline v1.0; content inventory and privacy/ethics assessment; sitemap and wireframes; Mermaid UML source; architecture and design decisions; GitHub repository with README.md and AGENTS.md; prototype with all sections in English and a working language switch; first deployment on `https://<subdomain>.freedev.app` |
| **Checkpoints inside the iteration** | **#01 Requirements approval** after PB-01 – PB-02; **#02 Design approval** after PB-03 – PB-05 |
| **Ends with** | **#03 Prototype review**: first deployed version, repository structure, identified risks |
| **Exit criteria** | AC-01, AC-02 (structure), AC-03, AC-05 – AC-07, AC-13 pass on the deployed prototype |

### Iteration 2: Complete, verify and launch

| Aspect | Content |
|---|---|
| **Goal** | A complete, verified, three-language release with the contact form, full test evidence, an agentic review and launch documentation |
| **Backlog items** | PB-14 – PB-24 (plus PB-25 / PB-26 only if time remains) |
| **Deliverables** | Full KZ and RU translations, reviewed by the student; compose-message form; accessibility and performance fixes; 404 page; traceability matrix with at least 12 executed tests; user test record; agentic review log (accepted / corrected / rejected); Git tag `v1.0`; all five submission files |
| **Checkpoints inside the iteration** | **#04 Quality review** after PB-19 – PB-22 |
| **Ends with** | **#05 Launch review**: public URL, final evidence, reflection, short demonstration |
| **Exit criteria** | All AC-01 – AC-18 pass on the live HTTPS site; the Definition of Done below is met |

### Definition of Done (applies to every backlog item)
1. It meets its linked acceptance criteria and is verified on the deployed site, not only locally.
2. All its texts exist in KZ, RU and EN, and the student has reviewed them.
3. It is committed to the repository with a meaningful commit message.
4. It contains no placeholder text, invented facts, secrets or unused code.
5. Its evidence (screenshot, test result or AI exchange) is saved for the report.

---

## 3. Changes after checkpoint

The student fills this table in after each teacher review. It must record only feedback that was actually received; if a checkpoint brings no feedback, write "No changes requested".

| Checkpoint | Feedback received | Change made | Affected IDs |
|---|---|---|---|
| #01 Requirements approval | | | |
| #02 Design approval | | | |
| #03 Prototype review | | | |
| #04 Quality review | | | |
| #05 Launch review | | | |

---

**Next step:** Task 2: content inventory, personal data classification, privacy and ethics risk assessment, contact method assessment, and the privacy statement draft (backlog item PB-02).

## Output used

Backlog PB-01 – PB-31 with estimates, two iterations with checkpoints, Definition of Done, empty "changes after checkpoint" table.

## Problems found

The plan assumed teacher checkpoints; they were not held, which is recorded honestly in docs/08_checkpoints.md.

## Changes made

Used as the plan; statuses updated at the end in docs/01_requirements.md.

## Verification sources

Each backlog item links to FR / NFR / AC IDs.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 04, screenshot 1](../docs/evidence/ai-screenshots/exchange-04-01.jpg)
![Exchange 04, screenshot 2](../docs/evidence/ai-screenshots/exchange-04-02.jpg)
![Exchange 04, screenshot 3](../docs/evidence/ai-screenshots/exchange-04-03.jpg)
![Exchange 04, screenshot 4](../docs/evidence/ai-screenshots/exchange-04-04.jpg)
![Exchange 04, screenshot 5](../docs/evidence/ai-screenshots/exchange-04-05.jpg)
![Exchange 04, screenshot 6](../docs/evidence/ai-screenshots/exchange-04-06.jpg)
![Exchange 04, screenshot 7](../docs/evidence/ai-screenshots/exchange-04-07.jpg)
![Exchange 04, screenshot 8](../docs/evidence/ai-screenshots/exchange-04-08.jpg)
