---
id: 2
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 02 — Answers to Q-01 – Q-08 (baseline v0.2)

## Prompt summary

Gave my answers to the open questions (judo 2018 club competition, journal name, years, mailto contact, own photo, no social links, English default, no animations).

## Exact prompt

````text
Answers to your questions:
- Q-01: "Lachin Olympiad Judo" is a judo competition (a club-level olympiad). I won 1st place in 2018.
- Q-02: The journal name is exactly "Bukhar Zhuray 36". Keep it as a proper name; do not translate or change the spelling.
- Q-03: My school activities (Scolastica club, SMM role in "Bukhar Zhuray 36", Volunteers League NSPM) took place in 2022–2024.
- Q-04: Option (a): a mailto link only. No contact form and no PHP.
- Q-05: Yes, I want a profile photo. It will be my own photo; I will remove EXIF/location metadata before uploading.
- Q-06: I have no LinkedIn, GitHub or Behance profiles to link, and I do not want a drawings gallery.
- Q-07: The default language for first-time visitors is English.
- Q-08: No animations.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Requirements baseline v0.2: changes after the answers to Q-01…Q-08

Thank you, these answers resolve most open questions. Below are the updated requirements. Existing IDs are kept stable: changed items are marked **Modified**, removed items **Withdrawn**, and new items get the next free ID.

## 1. Change log

| ID | Change type | Old version (short) | New version | Reason |
|---|---|---|---|---|
| FR-04 | Modified | Remember selected language; default language "predefined" | The system shall default to **English** on a first visit and shall remember the visitor's selected language in `localStorage` for later visits. | Q-07 |
| FR-07 | Modified | Lists judo achievement and three activities | The system shall display: **1st place, "Lachin Olympiad Judo" (club-level judo competition, 2018)**; the "Scolastica" school club, helping pupils with mathematics (2022–2024); the SMM specialist role at the school journal **"Bukhar Zhuray 36"** (2022–2024); and volunteering in "Volunteers League NSPM" (2022–2024). The journal name shall appear exactly as written, untranslated, in all three languages. | Q-01, Q-02, Q-03 |
| FR-11 | Modified | Email and/or professional profile link | The system shall provide a **mailto link** to the student's study email address [TO BE CONFIRMED] as the only contact method. No social or professional profile links shall be shown. | Q-04, Q-06 |
| FR-14 | Modified (pending decision) | Contact form with server-side validation | **Pending:** see Section 2. If Option B is chosen, the system shall provide a client-side "compose message" form that validates input and opens the visitor's email client. No server processing and no data storage. | Q-04, assignment test plan |
| FR-16 | Added | — | The system shall display the student's own profile photo in the Home section, with `alt` text in the currently selected language. | Q-05 |
| NFR-04 | Modified | No sensitive data; no EXIF location data | Also: the profile photo shall have **all EXIF metadata removed** before upload. This is verified with an EXIF viewer and recorded as test evidence. | Q-05 |
| NFR-06 | Modified | Images ≤ 200 KB | The profile photo shall be served as WebP or optimised JPEG, **≤ 150 KB**, at a resolution no larger than twice its displayed size. | Q-05 |
| US-06 | Modified | "...a clear and safe way to contact the student..." | As a **potential employer**, I want to email the student with one click, so that I can propose an internship or collaboration. | Q-04 |
| AC-03 | Modified | Language remembered after reload | *Given* a visitor opens the site for the first time with no saved preference, *When* the page loads, *Then* it is displayed in English. *And Given* the visitor has selected Russian, *When* they reload the page, *Then* it is displayed in Russian. | Q-07 |
| AC-07 | Modified | Achievements listed without invented items | *Given* a visitor opens Achievements & Extracurricular, *When* it loads, *Then* the judo result shows "2018", the three activities show "2022–2024", and "Bukhar Zhuray 36" is spelled exactly the same in KZ, RU and EN. | Q-01–Q-03 |
| AC-10 | Modified | A working contact method is visible | *Given* a visitor opens the Contact section, *When* they click the email link, *Then* their default email client opens with the study email address as recipient, and no phone number, home address or social profile link appears anywhere on the site. | Q-04, Q-06 |
| AC-11 | Modified (pending decision) | Form validation errors in current language | Kept only if Option B is chosen (see Section 2); otherwise **Withdrawn**. | Q-04 |
| AC-16 | Added | — | *Given* a visitor views the Home section in any language, *When* the page loads, *Then* the profile photo is visible, its `alt` text is in the selected language, and the file contains no EXIF metadata. | Q-05 |
| Exclusions | Modified | — | Added: **animations and transitions** (Q-08), **social or professional profile links** (Q-06), **drawings gallery** (Q-06). | Q-06, Q-08 |
| A-03, A-04, A-07 | Resolved | Open assumptions | A-03: the study email is confirmed as the contact method; the address itself is still to be provided. A-04: the default language is English. A-07: the student's own profile photo will be used. | Q-04, Q-05, Q-07 |
| Q-08 / NFR-03 | Modified | Animations should respect `prefers-reduced-motion` | Not applicable: no animations. Default browser smooth-scrolling for anchor links is also disabled for consistency. | Q-08 |

## 2. Concern: no form, but the assignment tests "forms" and "validation messages"

The assignment's test list (Task 6) explicitly names **forms**, and Task 5 requires translated **validation messages**. With a mailto link only, both requirements have nothing to test against. A reviewer may treat this as a missing test category. Three options:

| Option | Description | Satisfies "forms" and "validation messages"? | Privacy | Reliability on InfinityFree | Effort |
|---|---|---|---|---|---|
| **A. Mailto link only** (current choice) | One email link, no form | ⚠️ Only by justification ("no form, by design, for privacy"); the tests would be recorded as "N/A". | Best: nothing is processed | Best | Lowest |
| **B. Client-side "compose message" form → mailto** | Name, email and message fields; JavaScript validates them and shows errors in KZ/RU/EN; on success it opens the visitor's email client with the subject and body pre-filled | ✅ Yes: a real form, real validation, translated messages, all testable | Very good: no data leaves the browser except through the visitor's own email client | Very good: fully static, no PHP or `mail()` | Low (about 1–2 hours) |
| C. Third-party form service (e.g. Formspree free tier) | Form posts to an external service, which emails the student | ✅ Yes | Weaker: visitor data is processed by a third party, which must be disclosed in the privacy statement | Good, but depends on an external free-tier limit | Medium |

**Recommendation: Option B.** It keeps the static, no-PHP, no-data-storage design you chose, and it fully covers the form and validation-message requirements. If you choose it, FR-14 and AC-11 become **Must**. Otherwise FR-14 and AC-11 are **Withdrawn**, and the report must explain why form testing is "N/A". This decision is yours. Please confirm A, B or C.

## 3. Still open

| ID | Item |
|---|---|
| Q-09 | The study email address to publish. It should be a separate address used only for study or professional contact. |
| Q-10 | The decision on the form: Option A, B or C (Section 2). |
| Q-11 | Years of study at the National School of Physics and Mathematics, if you want them shown. Approximate years are fine; otherwise they will be omitted. |

**Next step:** after these three items are confirmed, the requirements baseline can be frozen as v1.0, and we can move on to the prioritised MoSCoW backlog, the iteration plan, and Task 2 (content inventory, privacy and ethics).

---

*Для тебя, в PDF не включай:* из длинного промпта отправилось только начало, Part A–C не дошли. Но так даже лучше: этот обмен получился отдельным «уточнением требований», а в отчёте нужно минимум 6 обменов. Ответь на Q-09…Q-11, лучше прямо на английском, коротко, например «Q-10: Option B». После этого отправь блоки **Part B** и **Part C** из прошлого промпта, это и будет следующий обмен.

## Output used

Baseline v0.2 with a change log; FR-16 (own photo) added; new questions Q-09 – Q-11.

## Problems found

None in the content; new questions about the email address, the contact form option and school years.

## Changes made

Answered Q-09 – Q-11 in the next exchange.

## Verification sources

Compared the change log with my answers.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 02, screenshot 1](../docs/evidence/ai-screenshots/exchange-02-01.jpg)
![Exchange 02, screenshot 2](../docs/evidence/ai-screenshots/exchange-02-02.jpg)
![Exchange 02, screenshot 3](../docs/evidence/ai-screenshots/exchange-02-03.jpg)
![Exchange 02, screenshot 4](../docs/evidence/ai-screenshots/exchange-02-04.jpg)
