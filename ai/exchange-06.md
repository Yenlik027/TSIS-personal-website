---
id: 6
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 06 — Content decisions and open items (baseline v1.1)

## Prompt summary

Filled in the Checkpoint #01 checklist (name, official KZ / RU names, untranslated proper names, photo, 2FA) and resolved open items OI-01 and OI-02.

## Exact prompt

**Prompt 1 of 3:**

````text
Checklist before Checkpoint #01

* [ ] Confirm the full name to publish (C-01).- Yerkin Yenlik, Еркін Еңлік, Еркин Енлик

[ ] Find the official Kazakh and Russian names of KBTU and NSPM on the institutions' websites. КБТУ-Казахстанско-Британский технический университет, ҚБТУ-Қазақстан-Британ техникалық университеті. РФМШ-Республиканская физико-математическая школа, РФММ-Республикалық физика-математика мектебі

* [ ] Decide whether "Scolastica", "Volunteers League NSPM" and "Lachin Olympiad Judo" stay untranslated. Volunteers League NSPM-Лига волонтеров РФМШ, РФММ еріктілер лигасы, others can be stay untranslated
* [ ] Choose the profile photo: own photo, neutral background, no other people, no name badges.  i will send it later
* [ ] Turn on two-factor authentication for GitHub and the university email account. ok
* [ ] Confirm that y_yerkin@kbtu.kz is active and that you are comfortable publishing it. ok
* [ ] Review the privacy statement draft and the Section 5 classification, then approve or change them. ok
* [ ] Bring to the checkpoint: baseline v1.0, the backlog and iteration plan, and this Task 2 document. ok
* [ ] After the checkpoint, fill in the "Changes after checkpoint" table with the feedback you actually received. ok
````

**Prompt 2 of 3:**

````text
Open items: OI-01 — the official English school name is Republican Physics and Mathematics School. OI-02 — use [Yenlik Yerkin / Yerkin Yenlik]. Email obfuscation: M-01 + M-06 + M-07.
````

**Prompt 3 of 3:**

````text
Open items: OI-01 — the official English school name is Republican Physics and Mathematics School. OI-02 — use Yerkin Yenlik. Email obfuscation: M-01 + M-06 + M-07.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

**Response 1 of 3:**

# Task 2 content decisions recorded (updates to the content inventory)

| Content ID | Item | Decision | Status |
|---|---|---|---|
| C-01 | Full name | EN: **Yerkin Yenlik** · KZ: **Еркін Еңлік** · RU: **Еркин Енлик** | Confirmed |
| C-08 | University name | EN: Kazakh-British Technical University (KBTU) · KZ: **Қазақстан-Британ техникалық университеті (ҚБТУ)** · RU: **Казахстанско-Британский технический университет (КБТУ)** | Confirmed |
| C-09 | School name | KZ: **Республикалық физика-математика мектебі (РФММ)** · RU: **Республиканская физико-математическая школа (РФМШ)** · EN: see open item OI-01 | Partly confirmed |
| C-12 | Volunteering organisation | EN: Volunteers League NSPM · KZ: **РФММ еріктілер лигасы** · RU: **Лига волонтеров РФМШ** | Confirmed |
| C-11, C-12 | "Lachin Olympiad Judo", "Scolastica", "Bukhar Zhuray 36" | Kept untranslated in all three languages | Confirmed |
| C-22 | Profile photo | Will be provided later; a placeholder is used until then | Pending |
| C-19, Section 5 | Privacy statement and data classification | Approved without changes | Confirmed |
| E-05 | 2FA on GitHub and university email | Enabled | Confirmed |
| C-16 | y_yerkin@kbtu.kz | Active, approved for publication | Confirmed |

## Open items found during this check

| ID | Issue | Why it matters | Proposed resolution |
|---|---|---|---|
| OI-01 | **The English school name may not match the official names.** The baseline uses "National School of Physics and Mathematics (NSPM)", but the official Kazakh and Russian names mean "**Republican** Physics and Mathematics School" (RPhMS / RPMS). | The three language versions must name the same institution consistently (Task 5), and FR-05 should use the official name (E-03, false claims). | Check the English name on the school's official website. If it is "Republican Physics and Mathematics School", update FR-05, AC-05 and C-09. The volunteer organisation's English name (C-12) should then use the same abbreviation. |
| OI-02 | **Name order in English.** "Yerkin Yenlik" puts the surname first. International readers usually expect the given name first ("Yenlik Yerkin"). | It affects the page title, the header and the footer. | Choose one order and use it everywhere. Both are acceptable if consistent. |
| OI-03 | **Profile photo pending.** | FR-16 and AC-16 cannot be tested until the photo is added. | Use a neutral placeholder (initials) during development. Replace it before the final deployment, and add it to the launch checklist. |

The baseline remains **v1.0**. These are content-level confirmations recorded in the inventory and do not change any requirement. If OI-01 changes the English school name, FR-05 and AC-05 will be updated as a minor revision (**v1.1**).

---

*Для тебя, в PDF необязательно:* проверь, как школа официально называется по-английски (OI-01), и выбери порядок имени (OI-02). Потом отправь промпт Task 3 из моего предыдущего сообщения. Верхний блок «Answers to the open items» в нём теперь можно заменить коротким текстом:

```text
Open items: OI-01 — the official English school name is [...]. OI-02 — use [Yenlik Yerkin / Yerkin Yenlik]. Email obfuscation: M-01 + M-06 + M-07.
```

Дальше начинай со строки «Now Task 3 — Software design and UML…» и отправляй всё целиком.

**Response 2 of 3:**

# Baseline v1.1: change log

| ID | Change type | Old version | New version | Reason |
|---|---|---|---|---|
| FR-05 | Modified | National School of Physics and Mathematics, Almaty (2021–2024) | **Republican Physics and Mathematics School**, Almaty (2021–2024) | OI-01: official English name |
| AC-05 | Modified | "...NSPM Almaty 2021–2024" | "...Republican Physics and Mathematics School, Almaty, 2021–2024" | OI-01 |
| C-09 | Modified | EN name unconfirmed | EN: Republican Physics and Mathematics School · KZ: Республикалық физика-математика мектебі (РФММ) · RU: Республиканская физико-математическая школа (РФМШ) | OI-01 |
| C-12 | Modified | EN: Volunteers League NSPM | EN: **Volunteers League of the Republican Physics and Mathematics School** (full name used, because the official English abbreviation is not confirmed) · KZ: РФММ еріктілер лигасы · RU: Лига волонтеров РФМШ | OI-01, consistency across languages |
| FR-11 / Section 7 | Decision recorded | Mitigation options M-01 – M-07 | **M-01 + M-06 + M-07** selected: plain mailto link and plain-text address, no email in metadata or structured data, careful email handling. M-02 – M-05 not applied. | Student decision |
| OI-01 | Resolved | — | — | — |

## Still open

| ID | Item |
|---|---|
| OI-02 | **Name order in English is not decided yet.** The answer still contains both options, "[Yenlik Yerkin / Yerkin Yenlik]". Please choose one; it will be used in the page title, header and footer in the English version. |
| OI-03 | Profile photo: an initials placeholder is used until the photo is provided. |

Once OI-02 is answered, the design work for Task 3 can start: sitemap, wireframes, UML, architecture and design decisions.

---

*Для тебя:* в OI-02 ты оставила оба варианта. Выбери один, например «Yenlik Yerkin» (сначала имя, так принято в английском). Отправь его вместе с промптом Task 3 (текст от «Now Task 3 — Software design and UML…» до конца) одним сообщением:

```text
OI-02: use "Yenlik Yerkin".

Now Task 3 — Software design and UML. ...
```

**Response 3 of 3:**

# Open item OI-02 resolved

| ID | Change type | Decision | Applies to |
|---|---|---|---|
| OI-02 | Resolved | The English name is written as **Yerkin Yenlik** (surname first). It is used the same way everywhere in the English version. | C-01, page `<title>`, header, footer (C-21), privacy statement |
| OI-01 | Already resolved in v1.1 | Republican Physics and Mathematics School | FR-05, AC-05, C-09, C-12 |
| Section 7 | Already recorded in v1.1 | M-01 + M-06 + M-07 | FR-11 |

**Current status:** baseline **v1.1**. All content questions are closed except OI-03 (profile photo; an initials placeholder is used until it is provided). The project is ready for Task 3 (Software design and UML).

---

*Для тебя:* всё записала. Теперь отправь сам промпт Task 3. Скопируй из моего более раннего сообщения часть, которая начинается со строки **«Now Task 3 — Software design and UML. Base everything on baseline v1.0…»**, и отправь её до конца, до строки «End with a short checklist for Checkpoint #02 (Design approval)».

Только замени в первой строке `baseline v1.0` на `baseline v1.1`.

## Output used

Confirmed content decisions; baseline v1.1 with the official school name "Republican Physics and Mathematics School"; English name order "Yerkin Yenlik".

## Problems found

The assistant found that the English school name did not match the official KZ / RU names (OI-01). My first message still contained both name orders, so it asked again (OI-02).

## Changes made

Official names and the name order used everywhere.

## Verification sources

Official names taken from the institutions; FR-05 and AC-05 updated.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 06, screenshot 1](../docs/evidence/ai-screenshots/exchange-06-01.jpg)
![Exchange 06, screenshot 2](../docs/evidence/ai-screenshots/exchange-06-02.jpg)
![Exchange 06, screenshot 3](../docs/evidence/ai-screenshots/exchange-06-03.jpg)
