# Content, privacy and ethics

## Content inventory (kk, ru, en)

| ID | Section | Item | KZ | RU | EN | Source / owner / licence |
|---|---|---|---|---|---|---|
| C-01 | Global | Name: Еркін Еңлік / Еркин Енлик / Yerkin Yenlik | Reviewed | Reviewed | Reviewed | Own content, all rights reserved |
| C-02 – C-05 | Global | Navigation, language selector labels, `<title>`, meta description, skip link, menu labels | Reviewed | Reviewed | Reviewed | Own content |
| C-06 | Home | Introduction, headline, key facts | Reviewed | Reviewed | Reviewed | Own content |
| C-07 | Home | Photo `alt` text | Reviewed | Reviewed | Reviewed | Own content |
| C-08 | Education | KBTU (official KZ / RU names), Information Systems, 3rd year, 2024 – present | Reviewed | Reviewed | Reviewed | Own content |
| C-09 | Education | Republican Physics and Mathematics School (РФММ / РФМШ), Almaty, 2021–2024 | Reviewed | Reviewed | Reviewed | Own content |
| C-10 | Subjects | Five subject descriptions (what was studied, no claimed expertise) | Reviewed | Reviewed | Reviewed | Own content, AI-drafted, checked by the author |
| C-11, C-12 | Achievements | Lachin Olympiad Judo 2018; Scolastica; "Bukhar Zhuray 36"; Volunteers League (РФММ еріктілер лигасы / Лига волонтеров РФМШ) | Reviewed | Reviewed | Reviewed | Own content; proper names untranslated |
| C-13 – C-15 | Hobbies, Projects, Plans | Drawing, volleyball, reading; this website + "coming soon"; business analyst, master's abroad | Reviewed | Reviewed | Reviewed | Own content |
| C-16 – C-18 | Contact | Email, form labels, 7 validation messages, hand-off text | Reviewed | Reviewed | Reviewed | Own content |
| C-19 | Privacy | Privacy statement (see "Contact method" below) | Reviewed | Reviewed | Reviewed | Own content, AI-assisted draft |
| C-20, C-21 | 404, footer | Error page texts, copyright, "last updated" | Reviewed | Reviewed | Reviewed | Own content |

**Media and assets**

| ID | Asset | Source | Owner | Licence |
|---|---|---|---|---|
| C-22 | Profile photo `images/profile.webp` (720×960, 17 KB, all metadata removed) | Author's own photo | Author | All rights reserved |
| C-23 | Fonts | System font stacks only (no font files shipped, no third-party requests). The Task 3 plan for self-hosted Noto Sans / Playfair Display was dropped (D-03) | — | — |
| C-24 | Icons (menu, close, mail, arrow, graduation cap) | Simple inline SVG shapes drawn for this project (instead of the planned Lucide set) | Author | MIT with the code |
| C-25 | Favicon `images/favicon.svg` ("YY" on teal) and hero background `images/hero-lattice.svg` | Created for this project | Author | MIT with the code |

No stock images, no images from the internet, no third-party libraries and no CDN are used. Content was not copied from the reference sites or from other students.

## Public / private / omitted

| Data | Class | Justification |
|---|---|---|
| Full name, processed profile photo | Public | Identifies the site owner; own photo, no other people, metadata removed |
| University, major, year (as of 2026), school, city (as part of the school name), school years | Public | Required by the assignment; not sensitive |
| Judo achievement, activities, hobbies, general future plans | Public | Chosen by the author; low risk |
| University email y_yerkin@kbtu.kz | Public | The chosen contact method; institutional address |
| Original photo with EXIF | Private | May contain location, device and time; stays on the author's device |
| Account credentials (GitHub, InfinityFree, email) | Private | Never published, committed or submitted |
| Personal email | Omitted | Not needed (it was later found in commit metadata and removed, see D-06) |
| Phone number, home address, ID numbers (IIN, student ID, passport), grades / GPA, date of birth, documents | Omitted | Forbidden by the assignment or not needed; identity, safety and privacy risks |

## Permissions

- The profile photo is the author's own photo; no other people appear in it, so no third-party consent is needed. All metadata was removed before publishing.
- No photos, texts or logos of other people or organisations are used. Institution names are written as text only.
- The university email address y_yerkin@kbtu.kz is published with the author's own approval (Task 2 checklist).
- The user-test participant agreed to take part and is not named in the documents (recorded as "Participant 1").

## Risk assessment: oversharing, copyright, false claims, bias, account security

| ID | Risk | Example in this project | Mitigation | Verification |
|---|---|---|---|---|
| E-01 | Oversharing | AI text adding a birth year; a photo with a name badge or location data | Publish only "Public" items; neutral photo; EXIF removed | Manual page review; metadata check (Pillow); repository scan for phone / IIN patterns (TC-07, automated checks) |
| E-02 | Copyright | Using fonts, icons or images without checking the licence; copying a reference layout | Own photo, own SVG icons, system fonts; own wireframes | Asset table above; no third-party files in the repository |
| E-03 | False claims | Judo described as "national champion"; "experienced SQL developer" after one course; invented projects | Only facts from the baseline; subjects describe what was studied | Fact check of EN texts; KZ / RU checked to say the same as EN (AC-07). In the redesign the author rejected template elements (GPA, "research projects", "Download CV") as untruthful or forbidden |
| E-04 | Bias in AI text | Promotional tone, gendered wording, unnatural machine-translated Kazakh | Neutral, personal voice; translations reviewed by the author; gender-neutral Russian forms ("Я учусь…") | Author's review; user test participant read the site |
| E-05 | Account security | Weak passwords; FTP password committed; phishing after publishing the email | 2FA on GitHub and university email; no credentials in files; `.gitignore` | Repository secret scan (no matches); `04_Demo.txt` has no credentials |

### Hosting cookie (finding from testing)

Testing showed that InfinityFree places a browser check in front of the site that sets a technical `__test` cookie. The site's own code sets no cookies; the privacy statement was updated in all three languages to say this (defect D-11).

## Contact method

Publishing y_yerkin@kbtu.kz brings spam (CR-01), possible phishing using site details (CR-02), the address is also in the public repository (CR-03), and the account may be closed after graduation (CR-04). Options considered: plain mailto link (M-01), HTML entities (M-02), JavaScript-built address (M-03), "[at]" spelling (M-04), address as an image (M-05), no address in metadata (M-06), careful email behaviour (M-07). **Decision: M-01 + M-06 + M-07.** Obfuscation was rejected because it harms accessibility (M-03 – M-05) and gives little protection while the address is in the repository anyway. The compose form adds no exposure: it sends nothing to a server.

### Privacy statement (final, English version on the site)

> This website shares only the information I have chosen to make public: my studies, activities, interests and plans. My phone number, home address, grades, ID numbers and personal documents are intentionally not published. The site itself uses no cookies, analytics or tracking, and it does not collect or store visitor data; your language choice is saved only in your own browser, and the hosting provider may keep standard technical server logs and sets one technical cookie (__test) to protect the site from bots. The contact form does not send anything to a server: it only opens your own email app with your message, so you decide whether to send it. For any questions about this website, contact me at y_yerkin@kbtu.kz.
