---
id: 7
date: 2026-12-02
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: planning
---
# Exchange 07 — Task 3: software design and UML

## Prompt summary

Asked for architecture, sitemap, wireframes, sequence and component diagrams in Mermaid, project structure, language mechanism, storage and design decisions with trade-offs; then answered the Checkpoint #02 checklist.

## Exact prompt

**Prompt 1 of 2:**

````text
Now Task 3 — Software design and UML. Base everything on baseline v1.0 and keep all IDs traceable. Do not generate the website code yet.

1. Architecture decision: compare a single-page site with anchor sections versus a multi-page site for my requirements (FR-13, FR-15, NFR-02, NFR-06), recommend one, and describe the final architecture (static files on InfinityFree, no build step, no server-side code).
2. Sitemap: provide it as a Mermaid diagram (graph TD) including the 404 page.
3. Low-fidelity wireframes for desktop (1366 px) and mobile (375 px): give them as clear ASCII wireframes showing header, navigation, language selector, each section, the contact form and the footer. I will redraw them in a wireframing tool myself.
4. Project structure: a file and folder tree (HTML, CSS, JS, lang/en.json, ru.json, kk.json, fonts, images, docs/diagrams, README.md, AGENTS.md, LICENSE, .htaccess), with one line explaining the responsibility of each file.
5. Language-switching mechanism: explain step by step how the language is selected, loaded, applied to the DOM (text, <title>, meta description, html lang, aria-labels, validation messages), stored in localStorage and restored, including the English default (FR-04) and what happens if a JSON file fails to load. Show the structure of a language JSON file with a few example keys.
6. UML in editable Mermaid source:
   a) a sequence diagram for switching the language (US-02, AC-02, AC-03);
   b) a sequence diagram for submitting the compose-message form with validation (FR-14, AC-11, AC-17);
   c) a component diagram (or class diagram) showing the HTML page, CSS, i18n module, form validation module, language JSON files, localStorage, and the browser's mail client.
7. Storage approach: what is stored where (repository, hosting, browser localStorage) and why no database is needed.
8. At least two design decisions with trade-offs in a table: Decision ID (DD-01, ...) | Decision | Alternatives considered | Reasons | Trade-offs | Linked requirements. Include at least: i18n with JSON files vs separate HTML pages per language, and plain CSS vs a CSS framework.
9. Reused components: list every third-party component (fonts, icons, any library) with its exact licence and how it will be credited.

End with a short checklist for Checkpoint #02 (Design approval).
````

**Prompt 2 of 2:**

````text
Checklist for Checkpoint #02:
- KBTU start year: 2024 (3rd year in 2026–2027; consistent with finishing school in 2024).
- DD-01 – DD-06: approved without changes.
- Wireframes: redrawn in Excalidraw (desktop and mobile), exported as PNG to docs/wireframes/.
- Mermaid diagrams: all four rendered in mermaid.live and display correctly; .mmd sources kept for docs/diagrams/.
- Licence for my own code: MIT. Texts and photo remain all rights reserved.
- Checkpoint materials prepared: sitemap, wireframes, UML, architecture, design decisions, multilingual plan.
- Teacher feedback: will be recorded in the "Changes after checkpoint" table after the review.
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

**Response 1 of 2:**

# Task 3: Software design and UML

**Basis:** baseline v1.1 (the latest revision of v1.0, including OI-01 and OI-02). All IDs stay traceable.

## 1. Architecture decision

### 1.1 Single page vs. multi-page

| Criterion | Single page with anchor sections | Multi-page (one HTML file per section) |
|---|---|---|
| FR-13: every section in ≤ 1 click | ✅ Anchor links scroll to the section instantly | ✅ Links load another page |
| FR-15: custom 404 page | ✅ A separate `404.html` file is still needed | ✅ Same |
| NFR-02: usability | ✅ Visitors can read everything by scrolling; little content per section | ⚠️ Many short pages; more clicks for a full picture |
| NFR-06: performance | ✅ One HTML, one CSS, one language file per visit | ⚠️ A new page load for every section |
| Language switching (FR-02 – FR-04) | ✅ One page to re-translate; the scroll position is kept, so the visitor stays in the same section (AC-02) | ⚠️ Language state must carry across many pages |
| Maintainability (NFR-07) | ✅ Header, footer and language selector exist once | ⚠️ Header and footer duplicated in every file (no build step to share them) |
| Drawbacks | One long page; one `<title>` for the whole site | More files, more duplication |

**Recommendation: a single page with anchor sections, plus a separate `404.html`.** The content is short, a static host with no build step cannot share a header between pages without duplicating it, and switching language without leaving the page directly satisfies AC-02. This is recorded as design decision DD-01.

### 1.2 Final architecture

```
Browser (visitor)
   │  HTTPS (HTTP redirected by .htaccess)
   ▼
InfinityFree static hosting (Apache) — htdocs/
   ├─ index.html, 404.html     structure; English text inside the HTML
   ├─ css/, fonts/, images/    presentation and media
   ├─ js/                      behaviour: i18n, navigation, form validation
   └─ lang/*.json              translatable text
   ▲
   └─ files uploaded through the File Manager or FTP from the GitHub repository
```

- **Static files only:** no PHP, no database, no build step, no server-side processing.
- **Three-layer separation:** content in `lang/*.json`, structure in HTML, presentation in CSS, and behaviour in small vanilla-JavaScript modules.
- **Progressive enhancement:** the HTML already contains the full English text. Without JavaScript the site still works in English. With JavaScript, visitors also get language switching and form validation.

---

## 2. Sitemap

```mermaid
graph TD
    Root["https://&lt;subdomain&gt;.freedev.app"] --> Index["index.html (single page)"]
    Root --> NotFound["404.html — custom error page"]

    Index --> Home["#home — name, introduction, photo"]
    Index --> Education["#education — KBTU, school"]
    Index --> Subjects["#subjects — 5 completed subjects"]
    Index --> Achievements["#achievements — judo, extracurricular"]
    Index --> Hobbies["#hobbies"]
    Index --> Projects["#projects"]
    Index --> Plans["#plans — future plans"]
    Index --> Contact["#contact — email, form, privacy statement"]

    NotFound -->|"Back to Home"| Index

    Header["Global header: navigation + KZ / RU / EN selector"] -.-> Index
    Header -.-> NotFound
```

---

## 3. Low-fidelity wireframes

### 3.1 Desktop (1366 px)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER (sticky)                                                              │
│ [Yerkin Yenlik]  Home Education Subjects Achievements Hobbies Projects      │
│                  Plans Contact                              [KZ][RU][EN]     │
├──────────────────────────────────────────────────────────────────────────────┤
│ #home                                                                        │
│   ┌──────────┐   Yerkin Yenlik                                              │
│   │  PHOTO   │   Information Systems student, 3rd year, KBTU                │
│   │ (or "YY")│   2–4 sentence introduction ...................................│
│   └──────────┘   [Contact me]                                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ #education                                                                   │
│   ● 2024–now   KBTU — Information Systems, 3rd year                         │
│   ● 2021–2024  Republican Physics and Mathematics School, Almaty           │
├──────────────────────────────────────────────────────────────────────────────┤
│ #subjects                                                                    │
│   ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                        │
│   │Programming   │ │Web           │ │Databases     │                        │
│   │Principles    │ │Development   │ │ description  │                        │
│   └──────────────┘ └──────────────┘ └──────────────┘                        │
│   ┌──────────────┐ ┌──────────────┐                                         │
│   │OOP           │ │Calculus      │                                         │
│   └──────────────┘ └──────────────┘                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ #achievements                                                                │
│   2018       1st place — Lachin Olympiad Judo                               │
│   2022–2024  Scolastica — helping pupils with math                          │
│   2022–2024  SMM specialist — "Bukhar Zhuray 36"                            │
│   2022–2024  Volunteers League of the RPhMS                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ #hobbies      [Drawing]   [Volleyball]   [Reading books]                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ #projects     Project 1: This website (link to repository) · More coming soon│
├──────────────────────────────────────────────────────────────────────────────┤
│ #plans        → Business analyst career   → Master's degree abroad          │
├──────────────────────────────────────────────────────────────────────────────┤
│ #contact                                                                     │
│   Email: y_yerkin@kbtu.kz        │  Name    [______________________]        │
│   (mailto link)                  │  Email   [______________________]        │
│                                  │  Message [______________________]        │
│   Privacy statement              │          [______________________]        │
│   (3–5 sentences)                │  ⚠ inline error message here             │
│                                  │                          [ Send ]        │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER   © 2026 Yerkin Yenlik · Last updated: ...                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

The year "2024–now" for KBTU is shown only as a layout example. The actual start year is **[TO BE CONFIRMED]**: the 3rd year in 2026 suggests 2024, but the student must confirm it.

### 3.2 Mobile (375 px)

```
┌───────────────────────────────┐
│ Yerkin Yenlik  [KZ|RU|EN] [☰] │  ← sticky header; ☰ opens the menu
├───────────────────────────────┤
│ ┌───────────────────────────┐ │  ← menu (when open)
│ │ Home                      │ │
│ │ Education                 │ │
│ │ Subjects                  │ │
│ │ Achievements              │ │
│ │ Hobbies                   │ │
│ │ Projects                  │ │
│ │ Plans                     │ │
│ │ Contact                   │ │
│ └───────────────────────────┘ │
├───────────────────────────────┤
│        ┌────────┐             │
│        │ PHOTO  │             │
│        └────────┘             │
│  Yerkin Yenlik                │
│  IS student, 3rd year, KBTU   │
│  Introduction ............... │
│  [Contact me]                 │
├───────────────────────────────┤
│ Education                     │
│ ● KBTU — IS, 3rd year         │
│ ● RPhMS, Almaty, 2021–2024    │
├───────────────────────────────┤
│ Subjects                      │
│ ┌───────────────────────────┐ │
│ │ Programming Principles    │ │  ← cards stacked in
│ └───────────────────────────┘ │    a single column
│ ┌───────────────────────────┐ │
│ │ Web Development           │ │
│ └───────────────────────────┘ │
│  ...                          │
├───────────────────────────────┤
│ Achievements (vertical list)  │
│ Hobbies (wrapping tags)       │
│ Projects                      │
│ Plans                         │
├───────────────────────────────┤
│ Contact                       │
│ y_yerkin@kbtu.kz              │
│ Name    [__________________]  │
│ Email   [__________________]  │
│ Message [__________________]  │
│ ⚠ error message               │
│ [          Send           ]   │
│ Privacy statement             │
├───────────────────────────────┤
│ © 2026 Yerkin Yenlik          │
└───────────────────────────────┘
```

---

## 4. Project structure

```
personal-website/
├── index.html               Single page: semantic structure (header, nav, main, sections, footer); English text built in
├── 404.html                 Custom "page not found" page with a link back to Home (FR-15)
├── .htaccess                Apache config: HTTP→HTTPS redirect, ErrorDocument 404, UTF-8 charset, no directory listing
├── css/
│   └── styles.css           All presentation: layout, responsive breakpoints, colours, focus styles, @font-face
├── js/
│   ├── i18n.js              Language selection, JSON loading, DOM translation, localStorage persistence
│   ├── nav.js               Mobile menu open/close, aria-expanded, closes the menu after a link is chosen
│   └── form.js              Compose-form validation, translated inline errors, mailto hand-off (FR-14)
├── lang/
│   ├── en.json              English strings (same keys as the other two files)
│   ├── ru.json              Russian strings
│   └── kk.json              Kazakh strings
├── fonts/
│   ├── NotoSans-Regular.woff2   Self-hosted font, Latin and Cyrillic subset including Kazakh letters
│   ├── NotoSans-Bold.woff2      Bold weight for headings
│   └── OFL.txt                  SIL Open Font License 1.1 text (required by the licence)
├── images/
│   ├── profile.webp         Profile photo, ≤ 150 KB, no EXIF (added later; initials placeholder until then)
│   └── favicon.svg          Own favicon (initials)
├── licenses/
│   └── lucide-ISC.txt       ISC licence notice for the Lucide icons used inline
├── docs/
│   ├── diagrams/            Mermaid sources: sitemap.mmd, seq-language.mmd, seq-form.mmd, components.mmd
│   └── wireframes/          Exported wireframe images (desktop, mobile)
├── README.md                Project overview, structure, local run and deployment steps, licences
├── AGENTS.md                Instructions for AI agents: scope, commands, conventions, acceptance criteria
├── LICENSE                  Licence for the student's own source code (e.g. MIT); texts and photo remain all rights reserved
└── .gitignore               Excludes OS files, editor folders and local secrets
```

**Deployed to `htdocs/`:** `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `lang/`, `fonts/`, `images/`, `licenses/`. The `docs/` folder, README.md, AGENTS.md and LICENSE stay in the repository only.

**Local development note:** browsers block `fetch()` of JSON files opened directly from disk (`file://`), so the site must be run through a small local server, for example `python3 -m http.server 8000`. This command will be documented in README.md and AGENTS.md.

---

## 5. Language-switching mechanism

### 5.1 Step by step

| Step | What happens | Requirements |
|---|---|---|
| 1. Markup | Every translatable element has a key: `data-i18n="nav.home"` for text, and `data-i18n-attr="aria-label:nav.menuOpen"` for attributes. The HTML already contains the English text. | FR-03, NFR-07 |
| 2. Start-up | `i18n.js` reads `localStorage.getItem("lang")`. If the value is `kk`, `ru` or `en`, it is used; otherwise the language is **`en`**. The browser language is ignored, as decided in Q-07. | FR-04, AC-03 |
| 3. Fast path for English | If the language is `en`, nothing is loaded: the built-in HTML text is already English. | NFR-06 |
| 4. Loading | For `kk` or `ru`, the script fetches `lang/{code}.json`. Loaded files are cached in memory, so switching back is instant. | FR-02 |
| 5. Applying | For each `[data-i18n]` element, the text is replaced with the value of its key. For each `[data-i18n-attr]` element, the listed attributes are set (`aria-label`, `alt`, `placeholder`). Then `document.title`, the meta description, and `<html lang>` (`kk` / `ru` / `en`) are updated. The active button in the selector gets `aria-pressed="true"`. | FR-03, AC-02, AC-16 |
| 6. Validation messages | Every error currently shown stores its key in `data-error-key`. After a language change, `form.js` re-translates the visible errors. | FR-14, AC-11 |
| 7. Storing | After a successful switch, `localStorage.setItem("lang", code)` saves the choice. This is wrapped in `try/catch`, because some private browsing modes block storage; the switch still works for the current visit. | FR-04, AC-03 |
| 8. Position | The page is not reloaded, so the scroll position and the current section are kept. | AC-02 |
| 9. Failure handling | If the JSON request fails (network error, 404, invalid JSON): the current text stays as it is, so nothing is blanked; the selector returns to the previous language; a short notice in the current language is shown in an `aria-live` region ("Could not load the language. Please try again."); the error is logged to the console. A key missing from a language file keeps the English text, so no raw key such as `nav.home` is ever shown. | NFR-05, Task 6 error handling |

### 5.2 Language file structure (`lang/en.json`, excerpt)

```json
{
  "meta": {
    "title": "Yerkin Yenlik — Information Systems student at KBTU",
    "description": "Personal website of Yerkin Yenlik: education, subjects, activities and plans."
  },
  "nav": {
    "home": "Home",
    "education": "Education",
    "contact": "Contact",
    "menuOpen": "Open menu",
    "menuClose": "Close menu",
    "language": "Choose language",
    "skip": "Skip to main content"
  },
  "home": {
    "title": "Yerkin Yenlik",
    "subtitle": "Information Systems student, 3rd year, KBTU",
    "photoAlt": "Portrait of Yerkin Yenlik"
  },
  "form": {
    "labels": { "name": "Name", "email": "Email", "message": "Message", "send": "Send" },
    "errors": {
      "nameRequired": "Please enter your name.",
      "nameLength": "Name must be 2–60 characters long.",
      "emailRequired": "Please enter your email address.",
      "emailInvalid": "Please enter a valid email address, e.g. name@example.com.",
      "messageRequired": "Please enter a message.",
      "messageLength": "Message must be 10–1000 characters long."
    },
    "handoff": "Your email app will open with the message ready to send."
  },
  "system": {
    "langLoadError": "Could not load the language. Please try again."
  }
}
```

`ru.json` and `kk.json` must contain **exactly the same keys**. Checking this is a test case in Task 6 (NFR-07).

---

## 6. UML (Mermaid source)

### 6a. Sequence diagram: switching the language (US-02, AC-02, AC-03)

```mermaid
sequenceDiagram
    actor V as Visitor
    participant S as Language selector
    participant I as i18n.js
    participant C as In-memory cache
    participant H as Hosting (lang/*.json)
    participant D as DOM
    participant L as localStorage

    Note over I,L: Page load
    I->>L: getItem("lang")
    L-->>I: "ru" or null
    alt saved language is kk or ru
        I->>H: GET /lang/ru.json
        H-->>I: 200 JSON
        I->>D: apply translations
    else no saved value or "en"
        I->>D: keep built-in English (default, FR-04)
    end

    Note over V,L: Visitor switches language
    V->>S: click "KZ"
    S->>I: setLanguage("kk")
    I->>C: has "kk"?
    alt not cached
        I->>H: GET /lang/kk.json
        alt success
            H-->>I: 200 JSON
            I->>C: store "kk"
        else network error / 404 / invalid JSON
            H-->>I: error
            I->>D: keep current text, show aria-live notice
            I->>S: restore previous selection
        end
    end
    I->>D: replace [data-i18n] text and attributes
    I->>D: set document.title, meta description, html lang="kk"
    I->>D: re-translate visible form errors
    I->>L: setItem("lang", "kk") (try/catch)
    D-->>V: same section, now in Kazakh
```

### 6b. Sequence diagram: compose-message form (FR-14, AC-11, AC-17, AC-18)

```mermaid
sequenceDiagram
    actor V as Visitor
    participant F as Form (index.html)
    participant J as form.js
    participant I as i18n.js
    participant A as aria-live region
    participant M as Visitor's mail client

    V->>F: fill in name, email, message
    V->>F: press "Send"
    F->>J: submit event (novalidate)
    J->>J: preventDefault()
    J->>J: validate name (2–60), email format, message (10–1000)
    alt one or more fields invalid
        J->>I: t("form.errors.emailInvalid") ...
        I-->>J: message in current language
        J->>F: show inline errors, aria-invalid="true", store data-error-key
        J->>A: announce error summary
        J->>F: move focus to first invalid field
        F-->>V: submission blocked
    else all fields valid
        J->>J: build mailto:y_yerkin@kbtu.kz?subject=...&body=... (URL-encoded)
        J->>A: announce "Your email app will open..."
        J->>M: window.location.href = mailto URL
        M-->>V: email draft opens, pre-filled
        Note over J,M: No network request from the page, no data stored
    end
```

### 6c. Class / component diagram

```mermaid
classDiagram
    class IndexPage {
        <<HTML document>>
        +header, nav, main, sections, footer
        +data-i18n keys
        +built-in English text
    }
    class NotFoundPage {
        <<HTML document>>
        +link back to Home
    }
    class Styles {
        <<CSS>>
        +responsive layout
        +focus styles
        +@font-face Noto Sans
    }
    class I18n {
        <<JS module: i18n.js>>
        -currentLang: string
        -cache: Map
        +init()
        +setLanguage(code)
        +t(key): string
        -load(code): Promise
        -apply(dict)
        -save(code)
    }
    class Nav {
        <<JS module: nav.js>>
        +toggleMenu()
        +closeOnLinkClick()
    }
    class FormValidator {
        <<JS module: form.js>>
        +onSubmit(event)
        -validate(): errors
        -showErrors(errors)
        -retranslateErrors()
        -openMailClient(data)
    }
    class LanguageFile {
        <<JSON: en / ru / kk>>
        +meta, nav, home, form, system
    }
    class LocalStorage {
        <<Browser API>>
        +getItem("lang")
        +setItem("lang", code)
    }
    class MailClient {
        <<External: visitor's email app>>
        +opens mailto: draft
    }

    IndexPage ..> Styles : uses
    NotFoundPage ..> Styles : uses
    IndexPage ..> I18n : loads
    NotFoundPage ..> I18n : loads
    IndexPage ..> Nav : loads
    IndexPage ..> FormValidator : loads
    I18n --> LanguageFile : fetches
    I18n --> LocalStorage : reads / writes
    FormValidator --> I18n : t(key) for messages
    I18n --> FormValidator : notifies on language change
    FormValidator --> MailClient : mailto hand-off
```

---

## 7. Storage approach

| What | Where | Why |
|---|---|---|
| Source code, language files, diagrams, documentation, commit history | **GitHub repository** | Version control, backup of source files (Task 6), evidence of meaningful commits (Task 4) |
| Deployable site files | **InfinityFree `htdocs/`** | Public HTTPS delivery; static files only |
| Visitor's language choice (`"en"`, `"ru"` or `"kk"`) | **Visitor's browser `localStorage`** | Remembers the choice (FR-04) without cookies or a server; stays on the visitor's device and can be cleared by them |
| Contact form content | **Nowhere on the site's side**: the content goes from the browser straight to the visitor's own email app | FR-14 and the privacy statement promise that no visitor data is collected |
| Original photo with EXIF, account credentials | **Student's own device / password manager only** | Classified as Private in Task 2 |
| Server access logs | **InfinityFree** (outside the student's control) | Mentioned honestly in the privacy statement |

**Why no database is needed:** all content is fixed, written by the student and changes rarely, so it fits in versioned JSON and HTML files. No visitor data is collected (the privacy decision), and nothing is created or edited by users. A database would add attack surface, credentials to protect and InfinityFree resource limits, with no benefit for any requirement.

---

## 8. Design decisions

| ID | Decision | Alternatives considered | Reasons | Trade-offs | Linked requirements |
|---|---|---|---|---|---|
| DD-01 | Single page with anchor sections, plus a separate `404.html` | Multi-page site (one HTML per section) | Less content per section; no duplicated header or footer without a build step; one language file loaded per visit; language switch keeps the position | One long page; a single `<title>` and meta description for all sections; individual sections cannot have their own search-engine titles | FR-13, FR-15, NFR-02, NFR-06, AC-02 |
| DD-02 | i18n with JSON language files and a small JavaScript module | (a) Three separate HTML copies (`/en/`, `/ru/`, `/kk/`); (b) an i18n library (e.g. i18next) | Text separated from structure (NFR-07); one HTML structure, so the three versions cannot drift apart; translations editable without touching the markup; no library to license or update | Switching to KZ or RU needs JavaScript; search engines index mainly the English text; a short flash of English may appear before a saved KZ or RU choice is applied | FR-02, FR-03, FR-04, NFR-07, NFR-09 |
| DD-03 | Plain CSS (custom properties, Flexbox / Grid) | Bootstrap, Tailwind CSS, Bulma | Small design with no framework needed; full control over contrast and focus styles; smaller page weight; no unused CSS; no build step (Tailwind normally needs one) | More hand-written CSS; the responsive grid and form styles must be built and tested manually; no ready-made components | NFR-01, NFR-03, NFR-06, NFR-07 |
| DD-04 | English text built into the HTML as the default and fallback (progressive enhancement) | An empty HTML filled only from `en.json` | The site works without JavaScript or when a JSON file fails to load; no blank page on errors; English is shown instantly (FR-04) | English text exists in two places (HTML and `en.json`), so a consistency check between them is needed in Task 6 | FR-04, NFR-05, NFR-06 |
| DD-05 | Self-hosted Noto Sans font | Google Fonts CDN; system fonts only | Guaranteed Kazakh letter support (NFR-09); no third-party requests, so the privacy statement stays accurate | A slightly larger repository; the licence file must be shipped; font files are delivered from the student's own host | NFR-04, NFR-06, NFR-09 |
| DD-06 | Vanilla JavaScript, no framework, no build step | React or Vue (the default output of many vibe-coding platforms) | Matches C-02; uploads directly to InfinityFree; small, readable code the student can explain during the demonstration | AI-generated output from some platforms may need to be converted to plain HTML/CSS/JS | C-02, NFR-06, NFR-07 |

---

## 9. Reused third-party components

| Component | Used for | Licence | How it is credited |
|---|---|---|---|
| **Noto Sans** (Regular and Bold, WOFF2) | All text, including Kazakh Cyrillic | **SIL Open Font License 1.1** | `fonts/OFL.txt` shipped with the font files; listed in the README "Licences" section with a link to the source |
| **Lucide icons** (menu, close, mail, globe; copied as inline SVG) | Navigation and contact UI | **ISC License** | `licenses/lucide-ISC.txt` with the copyright notice; listed in the README "Licences" section |
| JavaScript libraries | — | — | None used |
| CSS frameworks | — | — | None used (DD-03) |
| **Own code** | Everything else | MIT (proposed; the student's choice) | `LICENSE` file; texts and photo are marked "All rights reserved" in the README |

---

## Checklist for Checkpoint #02 (Design approval)

- [ ] Confirm the KBTU start year for the Education timeline. The wireframe shows "2024" as an example only.
- [ ] Approve DD-01 – DD-06, or note any you want to change.
- [ ] Redraw the desktop and mobile wireframes in a wireframing tool (e.g. Excalidraw or Figma) and export them to `docs/wireframes/`.
- [ ] Render the four Mermaid diagrams (e.g. in mermaid.live), check that they display correctly, and keep the `.mmd` source files for `docs/diagrams/`.
- [ ] Confirm the licence for your own code (MIT proposed).
- [ ] Bring to the checkpoint: sitemap, wireframes, UML, architecture description, design decisions table, multilingual plan (Section 5).
- [ ] After the checkpoint, record the teacher's actual feedback in the "Changes after checkpoint" table (Checkpoint #02).

**Response 2 of 2:**

# Checkpoint #02 preparation recorded

| Item | Status | Effect on project artefacts |
|---|---|---|
| KBTU start year | **2024** confirmed | Education timeline: KBTU 2024 – present (3rd year, as of 2026); school 2021–2024. The two periods follow each other without overlap. Applies to C-08 and the wireframes. |
| DD-01 – DD-06 | Approved without changes | Design decisions frozen for implementation |
| Wireframes | Redrawn in Excalidraw, exported to `docs/wireframes/` | Evidence for Checkpoint #02 and the report |
| Mermaid diagrams | All four rendered and checked | Sources go to `docs/diagrams/*.mmd` |
| Code licence | MIT for code; texts and photo all rights reserved | `LICENSE` and README "Licences" section |
| Checkpoint materials | Prepared | Ready for teacher review |
| Teacher feedback | Pending | Will be recorded in "Changes after checkpoint" (#02) |

**Status:** requirements (v1.1), content and privacy (Task 2) and design (Task 3) are complete. Open item: OI-03 (profile photo; an initials placeholder is used until it is provided). The project is ready for **Task 4: implementation of the first version**.

---

*Для тебя:* теперь отправь промпт Task 4. Скопируй его из моего сообщения на две реплики выше, **без первой строки** («Task 3 is approved…»): начни со строки «Now Task 4 — Implementation (first version)…».

Когда отправишь, я попрошу выбрать папку для проекта на компьютере и начну генерировать сайт.

## Output used

Single-page architecture, sitemap, text wireframes, 4 Mermaid diagrams, DD-01 – DD-06, reused components list.

## Problems found

The checklist answer I sent said the wireframes were "redrawn in Excalidraw", which was not done at that time; it was done later (commit 3780d5f). Diagrams 6b and 6c later had to be synced with the code (D-05) and one had a syntax error (D-12).

## Changes made

Design approved; KBTU start year 2024; MIT licence for code.

## Verification sources

All four diagrams render with Mermaid 10.9.1; wireframes now in docs/diagrams/.

## Screenshots

Screenshots taken by the author of this exchange in the Claude Code desktop app (same text as above):

![Exchange 07, screenshot 1](../docs/evidence/ai-screenshots/exchange-07-01.jpg)
![Exchange 07, screenshot 2](../docs/evidence/ai-screenshots/exchange-07-02.jpg)
![Exchange 07, screenshot 3](../docs/evidence/ai-screenshots/exchange-07-03.jpg)
![Exchange 07, screenshot 4](../docs/evidence/ai-screenshots/exchange-07-04.jpg)
![Exchange 07, screenshot 5](../docs/evidence/ai-screenshots/exchange-07-05.jpg)
![Exchange 07, screenshot 6](../docs/evidence/ai-screenshots/exchange-07-06.jpg)
![Exchange 07, screenshot 7](../docs/evidence/ai-screenshots/exchange-07-07.jpg)
![Exchange 07, screenshot 8](../docs/evidence/ai-screenshots/exchange-07-08.jpg)
![Exchange 07, screenshot 9](../docs/evidence/ai-screenshots/exchange-07-09.jpg)
![Exchange 07, screenshot 10](../docs/evidence/ai-screenshots/exchange-07-10.jpg)
![Exchange 07, screenshot 11](../docs/evidence/ai-screenshots/exchange-07-11.jpg)
![Exchange 07, screenshot 12](../docs/evidence/ai-screenshots/exchange-07-12.jpg)
![Exchange 07, screenshot 13](../docs/evidence/ai-screenshots/exchange-07-13.jpg)
![Exchange 07, screenshot 14](../docs/evidence/ai-screenshots/exchange-07-14.jpg)
![Exchange 07, screenshot 15](../docs/evidence/ai-screenshots/exchange-07-15.jpg)
![Exchange 07, screenshot 16](../docs/evidence/ai-screenshots/exchange-07-16.jpg)
![Exchange 07, screenshot 17](../docs/evidence/ai-screenshots/exchange-07-17.jpg)
![Exchange 07, screenshot 18](../docs/evidence/ai-screenshots/exchange-07-18.jpg)
![Exchange 07, screenshot 19](../docs/evidence/ai-screenshots/exchange-07-19.jpg)
