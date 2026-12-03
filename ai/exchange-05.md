---
id: 5
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 05 — Task 2: content, privacy and ethics

## Prompt summary

Asked for the content inventory, personal data classification, risk assessment (oversharing, copyright, false claims, bias, account security), contact method assessment and a privacy statement draft.

## Exact prompt

````text
Part C: Task 2 — Content, privacy and ethics
4. Content inventory: a table listing every content item on the site (each text block per section, the profile photo, icons, fonts, form labels and validation messages) with columns: Content ID | Section | Item | KZ status | RU status | EN status | Source | Owner | Licence. Use "Own content" for my texts and photo. For any external asset you suggest (icons, fonts), propose a free, openly licensed option that supports Kazakh Cyrillic where relevant, and state its exact licence.
5. Personal data classification: a table of every personal detail related to me (name, photo, university, major, year of study, school, city, school years, judo achievement, activities, hobbies, plans, university email, personal email, phone, home address, ID numbers, grades, date of birth, documents) classified as Public / Private / Omitted, with a one-line justification for each.
6. Privacy and ethical risk assessment covering: oversharing, copyright, false claims, bias in AI-generated text, and account security (GitHub, InfinityFree, email). For each: the risk, a concrete example in my project, the mitigation, and how I will verify the mitigation.
7. Contact method: my contact is the university email y_yerkin@kbtu.kz via mailto and the client-side form (FR-11, FR-14). Assess the risks of publishing it (spam, scraping) and recommend proportionate mitigations that keep the site static and accessible. Explain the trade-offs of each mitigation.
8. Draft the short privacy statement for the website in English (3–5 sentences), consistent with FR-12 and the form behaviour in FR-14. I will translate and review the Kazakh and Russian versions myself.

Rules:
- Keep all IDs consistent with baseline v1.0 so the work stays traceable.
- Use only facts I have provided; mark anything missing as [TO BE CONFIRMED].
- End with a short checklist of what I must prepare or confirm before Checkpoint #01.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Task 2: Content, privacy and ethics (backlog item PB-02)

Status values used below:
- **Not started**: the text does not exist yet.
- **Draft**: written, not yet reviewed.
- **Reviewed**: checked by the student.
- **N/A**: not language-dependent.

All texts are still **Not started**, because writing them is part of PB-07 (English) and PB-15 (Kazakh and Russian).

## 4. Content inventory

### 4.1 Text content

| Content ID | Section | Item | KZ status | RU status | EN status | Source | Owner | Licence |
|---|---|---|---|---|---|---|---|---|
| C-01 | Global | Student's full name [TO BE CONFIRMED] | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-02 | Global | Navigation labels (Home, Education, Subjects, Achievements, Hobbies, Projects, Plans, Contact) | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-03 | Global | Language selector labels "KZ / RU / EN" and its accessible label ("Choose language") | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-04 | Global | Page `<title>` and meta description | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-05 | Global | Skip link ("Skip to main content") and menu button labels ("Open menu" / "Close menu") | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-06 | Home | Introduction (2–4 sentences) | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-07 | Home | `alt` text of the profile photo | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-08 | Education | KBTU, Information Systems, 3rd year | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-09 | Education | National School of Physics and Mathematics, Almaty, 2021–2024 | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-10 | Subjects | Descriptions of Programming Principles, Web Development, Databases, Object-Oriented Programming and Calculus (5 blocks) | Not started | Not started | Not started | Own content, checked against course syllabi | Student | All rights reserved |
| C-11 | Achievements | 1st place, "Lachin Olympiad Judo", 2018 | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-12 | Extracurricular | "Scolastica" club; SMM specialist at "Bukhar Zhuray 36"; Volunteers League NSPM (2022–2024) | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-13 | Hobbies | Drawing, volleyball, reading books | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-14 | Projects | "Projects coming soon" message, and this website as Project #1 | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-15 | Future plans | Business analyst career, master's degree abroad | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-16 | Contact | Contact text, mailto link and plain-text address y_yerkin@kbtu.kz | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-17 | Contact form | Field labels (Name, Email, Message), hints, "Send" button | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-18 | Contact form | Validation messages: name required, name 2–60 characters, email required, invalid email, message required, message 10–1000 characters, note that the email app will open | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-19 | Privacy | Privacy statement (draft in Section 8) | Not started | Not started | Draft | Own content, AI-assisted draft | Student | All rights reserved |
| C-20 | 404 page | Error message and "Back to Home" link | Not started | Not started | Not started | Own content | Student | All rights reserved |
| C-21 | Footer | "© 2026 [name]" and "Last updated" date | Not started | Not started | Not started | Own content | Student | All rights reserved |

### 4.2 Media and external assets

| Content ID | Section | Item | KZ status | RU status | EN status | Source | Owner | Licence |
|---|---|---|---|---|---|---|---|---|
| C-22 | Home | Profile photo (WebP, ≤ 150 KB, EXIF removed) | N/A | N/A | N/A | Own content | Student | All rights reserved |
| C-23 | Global | Font: **Noto Sans**, self-hosted, Cyrillic subset (covers ә ғ қ ң ө ұ ү һ і) | N/A | N/A | N/A | Google Noto project | Google / Noto authors | **SIL Open Font License 1.1** |
| C-24 | Global | UI icons (menu, close, mail, globe): **Lucide**, inline SVG | N/A | N/A | N/A | lucide.dev | Lucide contributors | **ISC License** |
| C-25 | Global | Favicon, made by the student (initials on a coloured square) | N/A | N/A | N/A | Own content | Student | All rights reserved |

### 4.3 Notes on the inventory

1. **Self-hosted font.** Loading Noto Sans from the site's own `/fonts/` folder instead of the Google Fonts CDN means visitors' browsers make no requests to third parties. This keeps the privacy statement accurate. The OFL 1.1 licence text must be included in the repository (`fonts/OFL.txt`).
2. **No flags in the language selector.** Languages are not countries, and flags give no information to screen readers. Text labels (KZ / RU / EN) are clearer and accessible.
3. **Proper names to confirm:**
   - The official Kazakh and Russian names of KBTU and of the National School of Physics and Mathematics are **[TO BE CONFIRMED]**. Use the official names from the institutions' own websites, not a machine translation.
   - "Bukhar Zhuray 36" stays exactly as written in all languages (Q-02).
   - Should "Scolastica", "Volunteers League NSPM" and "Lachin Olympiad Judo" be kept untranslated, like "Bukhar Zhuray 36"? **[TO BE CONFIRMED]**
4. **Licences for the repository.** README.md needs a "Licences" section listing C-23 and C-24 with their licence names and links.

---

## 5. Personal data classification

Definitions used in this project:
- **Public**: published on the website.
- **Private**: exists in the student's own files or accounts, but is never published and never committed to the repository.
- **Omitted**: not used anywhere in the project.

| # | Personal detail | Class | Justification |
|---|---|---|---|
| 1 | Full name [TO BE CONFIRMED] | Public | A personal website needs a name so academic and professional visitors can identify the owner. |
| 2 | Profile photo (processed version) | Public | The student agreed (Q-05). It is the student's own photo, with no other people and EXIF data removed. |
| 3 | Original photo file (with EXIF) | Private | It may contain the GPS location, the device and the time it was taken. It stays only on the student's device. |
| 4 | University (KBTU) | Public | Required by the assignment and relevant for all audiences. |
| 5 | Major (Information Systems) | Public | Required by the assignment. |
| 6 | Year of study (3rd year) | Public | Useful context for recruiters. Shown with "as of 2026", so it does not become misleading later. |
| 7 | High school (NSPM) | Public | Required by the assignment. |
| 8 | City (Almaty) | Public | Only as part of the school's name and location. It does not reveal where the student lives now. |
| 9 | School years (2021–2024) | Public | Gives the timeline context and is not sensitive. |
| 10 | Judo achievement (2018) | Public | A real achievement the student chose to share. |
| 11 | Extracurricular activities | Public | Required by the assignment and shows soft skills. |
| 12 | Hobbies | Public | Required by the assignment and low risk. |
| 13 | Future plans | Public | Required by the assignment. Kept general (no specific universities or companies). |
| 14 | University email (y_yerkin@kbtu.kz) | Public | The chosen contact method (FR-11). It is an institutional, not personal, address (see Section 7). |
| 15 | Personal email | Omitted | Not needed, because the university email covers contact. |
| 16 | Phone number | Omitted | Forbidden by the assignment and C-04; high risk of spam and harassment. |
| 17 | Home address | Omitted | Forbidden by the assignment and C-04; a physical safety risk. |
| 18 | ID numbers (IIN, student ID, passport) | Omitted | Forbidden by the assignment; an identity theft risk. Also not used in the subdomain name. |
| 19 | Grades / GPA / transcripts | Omitted | Forbidden by the assignment. |
| 20 | Date of birth | Omitted | Not needed for any user goal, and it is commonly used in identity checks. |
| 21 | Documents (diplomas, certificates, scans) | Omitted | Forbidden by the assignment; scans often contain ID numbers and signatures. |
| 22 | Account credentials (GitHub, InfinityFree, email) | Private | Never published, never committed, never included in the submission (assignment rule). |

---

## 6. Privacy and ethical risk assessment

| ID | Risk | Concrete example in this project | Mitigation | How it will be verified |
|---|---|---|---|---|
| E-01 | **Oversharing** | The AI-generated introduction adds "born in 2006", or a photo shows the school uniform with a name badge or the home window view. | Publish only the items marked "Public" in Section 5. Choose a photo with a neutral background. Remove EXIF data. | Before each deployment, a manual review of every page against the Section 5 table. An EXIF viewer shows the photo has no metadata (AC-16). A text search of the repository for digits that look like phone numbers or IINs. |
| E-02 | **Copyright** | Using a font, icon set or stock image found online without checking its licence, or copying a layout from a classmate's or reference site (e.g. karpathy.ai). | Use only own content and openly licensed assets (C-23, C-24). Record every source in the inventory. Design from own wireframes (PB-03). | Every non-own asset in Section 4 has a source and licence. Licence files are present in the repository. The design is compared with the reference sites to confirm it is original. |
| E-03 | **False claims** | The AI describes the judo result as "national champion", calls the student an "experienced SQL developer" after one Databases course, or invents a project. | Content uses only the facts from baseline v1.0. Subject descriptions describe what was *studied*, not claimed expertise. | Line-by-line fact check of all EN texts against baseline v1.0 (FR-05 – FR-10). Then a check that the KZ and RU versions say the same thing as EN, without added or removed claims (AC-07). |
| E-04 | **Bias in AI-generated text** | AI text uses gender stereotypes, overly formal or promotional tone ("visionary leader"), Western-centric phrasing, or unnatural Kazakh produced by machine translation. | The student rewrites the AI drafts in a personal, neutral voice. Translations are written or reviewed by the student, not accepted as raw machine output. | Every text block marked "Reviewed" by the student in the inventory. A native speaker or the external tester (PB-20) reads the KZ and RU versions and gives feedback. |
| E-05 | **Account security** | A weak or reused password on GitHub or InfinityFree, a hosting or FTP password committed to the repository, or the university email account compromised through phishing after it is published. | Unique strong passwords and two-factor authentication on GitHub and the email account. No credentials in any project file. A `.gitignore` for local configuration files. Watch for phishing emails that mention the website. | 2FA status checked in GitHub and email settings (screenshot without secrets). A repository search for "password", "ftp", "key" and "token" returns nothing sensitive (NFR-05). `04_Demo.txt` contains no credentials. |

---

## 7. Contact method assessment (y_yerkin@kbtu.kz)

### 7.1 Risks of publishing the address

| ID | Risk | Likelihood | Impact | Comment |
|---|---|---|---|---|
| CR-01 | Spam from bots that scrape email addresses from web pages | M | L–M | Any address in plain HTML will eventually be found by scrapers. University mail servers usually filter spam. |
| CR-02 | Phishing aimed at the student, using details from the site ("Dear volunteer of NSPM...") | L–M | M | Published personal details make phishing emails look more convincing. |
| CR-03 | The address is also in the public GitHub repository | H | L | The source code contains the address, so hiding it only on the website protects little. |
| CR-04 | The university account is deactivated after graduation | M (long term) | M | The contact method would stop working. This is recorded as a known limitation. |

### 7.2 Possible mitigations and trade-offs

| ID | Mitigation | Benefit | Trade-off | Recommendation |
|---|---|---|---|---|
| M-01 | Publish the address as normal text and a mailto link, and rely on the university spam filter | Most accessible and simplest; works without JavaScript; meets FR-11 | No protection against scraping | **Accept** (baseline) |
| M-02 | Encode the address as HTML character entities in the source | Stops the simplest scrapers; no visible or accessibility cost | Weak protection; modern scrapers decode entities | **Optional**: low cost, low benefit |
| M-03 | Build the address with JavaScript at runtime | Stops scrapers that do not run JavaScript | Visitors without JavaScript see no address; conflicts with the plain-text fallback in FR-11; the address is still visible in the repository source | **Reject**: hurts accessibility and gives little real protection |
| M-04 | Write it as "y_yerkin [at] kbtu [dot] kz" | Some protection against simple scrapers | Confusing for users and screen readers; the mailto link no longer works; scrapers handle this pattern easily | **Reject** |
| M-05 | Show the address only as an image | Hard for text scrapers | Fails accessibility (NFR-03); cannot be copied; breaks the mailto link | **Reject** |
| M-06 | Leave the address out of metadata, structured data (schema.org) and page titles | Less exposure in search snippets and data aggregators | None | **Accept** |
| M-07 | Never confirm sensitive information by email; treat unexpected emails that mention the site with suspicion | Reduces the phishing impact (CR-02) | Requires the student's attention | **Accept** (behavioural) |

**Recommended combination:** M-01 + M-06 + M-07, optionally M-02. Because of CR-03, obfuscation on the website has limited value, so it is better to keep the site fully accessible and rely on spam filtering and careful email handling. The compose form (FR-14) does not add exposure: it sends nothing to any server and only hands the message to the visitor's own email app.

---

## 8. Privacy statement draft (English)

> This website shares only the information I have chosen to make public: my studies, activities, interests and plans. My phone number, home address, grades, ID numbers and personal documents are intentionally not published. The site uses no cookies, analytics or tracking, and it does not collect or store visitor data; your language choice is saved only in your own browser, and the hosting provider may keep standard technical server logs. The contact form does not send anything to a server: it only opens your own email app with your message, so you decide whether to send it. For any questions about this website, contact me at y_yerkin@kbtu.kz.

How it matches the requirements:
- Sentences 1–2 state what is published and what is omitted (FR-12, AC-12).
- Sentence 3 says that no visitor data is collected. It also honestly mentions the language setting saved in `localStorage` (FR-04) and the hosting provider's server logs, which the student does not control.
- Sentence 4 describes the form behaviour (FR-14, AC-17).

---

## Checklist before Checkpoint #01

- [ ] Confirm the full name to publish (C-01).
- [ ] Find the official Kazakh and Russian names of KBTU and NSPM on the institutions' websites.
- [ ] Decide whether "Scolastica", "Volunteers League NSPM" and "Lachin Olympiad Judo" stay untranslated.
- [ ] Choose the profile photo: own photo, neutral background, no other people, no name badges.
- [ ] Turn on two-factor authentication for GitHub and the university email account.
- [ ] Confirm that y_yerkin@kbtu.kz is active and that you are comfortable publishing it.
- [ ] Review the privacy statement draft and the Section 5 classification, then approve or change them.
- [ ] Bring to the checkpoint: baseline v1.0, the backlog and iteration plan, and this Task 2 document.
- [ ] After the checkpoint, fill in the "Changes after checkpoint" table with the feedback you actually received.

## Output used

All Task 2 tables and the privacy statement draft (approved without changes).

## Problems found

The inventory planned Noto Sans and Lucide icons; later the site used system fonts and own SVG icons (D-03), so the final inventory was updated.

## Changes made

Chose contact mitigations M-01 + M-06 + M-07; enabled 2FA.

## Verification sources

Checked each classified item against what is actually on the site (later test TC-07).

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 05, screenshot 1](../docs/evidence/ai-screenshots/exchange-05-01.jpg)
![Exchange 05, screenshot 2](../docs/evidence/ai-screenshots/exchange-05-02.jpg)
![Exchange 05, screenshot 3](../docs/evidence/ai-screenshots/exchange-05-03.jpg)
![Exchange 05, screenshot 4](../docs/evidence/ai-screenshots/exchange-05-04.jpg)
![Exchange 05, screenshot 5](../docs/evidence/ai-screenshots/exchange-05-05.jpg)
![Exchange 05, screenshot 6](../docs/evidence/ai-screenshots/exchange-05-06.jpg)
![Exchange 05, screenshot 7](../docs/evidence/ai-screenshots/exchange-05-07.jpg)
![Exchange 05, screenshot 8](../docs/evidence/ai-screenshots/exchange-05-08.jpg)
![Exchange 05, screenshot 9](../docs/evidence/ai-screenshots/exchange-05-09.jpg)
![Exchange 05, screenshot 10](../docs/evidence/ai-screenshots/exchange-05-10.jpg)
![Exchange 05, screenshot 11](../docs/evidence/ai-screenshots/exchange-05-11.jpg)
![Exchange 05, screenshot 12](../docs/evidence/ai-screenshots/exchange-05-12.jpg)
![Exchange 05, screenshot 13](../docs/evidence/ai-screenshots/exchange-05-13.jpg)
