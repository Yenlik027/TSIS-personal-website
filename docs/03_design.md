# Design

## Sitemap and wireframes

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
<p class="caption">Figure 3.1 — Sitemap (source: <code>docs/diagrams/sitemap.mmd</code>).</p>

### Wireframes

Drawn in Excalidraw (source `docs/diagrams/wireframes.excalidraw`, exported PNGs in the same folder).

<div class="figure-row">
<div class="figure wf-desktop">
<img src="diagrams/wireframe-desktop.png" alt="Desktop wireframe">
<p class="caption">Figure 3.2 — Desktop wireframe (1366 px).</p>
</div>
<div class="figure wf-mobile">
<img src="diagrams/wireframe-mobile.png" alt="Mobile wireframe">
<p class="caption">Figure 3.3 — Mobile wireframe (375 px).</p>
</div>
</div>

The final visual design (iteration 2) keeps this structure and adds a headline with an accent word, a framed photo with a KBTU badge, four key facts and cards for the timeline and subjects (see Task 8 screenshots).

## UML diagrams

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
<p class="caption">Figure 3.4 — Sequence diagram: switching the language (US-02, AC-02, AC-03). Source: <code>docs/diagrams/seq-language.mmd</code>.</p>

```mermaid
sequenceDiagram
    actor V as Visitor
    participant F as Form (index.html)
    participant J as form.js
    participant I as i18n.js
    participant A as aria-live status
    participant M as Visitor's mail client

    Note over F,I: i18n.js keeps data-msg-* attributes on the inputs<br/>translated into the current language
    V->>F: fill in name, email, message
    V->>F: press "Send"
    F->>J: submit event (novalidate)
    J->>J: preventDefault()
    J->>J: check name (2–60), email format, message (10–1000), trimmed
    alt one or more fields invalid
        J->>F: read message from data-msg-required / -length / -invalid
        J->>F: show inline errors, aria-invalid="true", remember data-msg-attr
        J->>A: show summary from data-msg-summary
        J->>F: move focus to first invalid field
        F-->>V: submission blocked
        V->>I: switches language
        I-->>J: event "i18n:change"
        J->>F: re-read data-msg-* and re-translate visible errors
    else all fields valid
        J->>J: build mailto:y_yerkin@kbtu.kz?subject=...&body=... (URL-encoded)
        J->>A: show handoff text from data-msg-handoff
        J->>M: window.location.href = mailto URL
        M-->>V: email draft opens, pre-filled
        Note over J,M: No network request from the page, no data stored
    end
```
<p class="caption">Figure 3.5 — Sequence diagram: compose-message form (FR-14, AC-11, AC-17, AC-18). Source: <code>docs/diagrams/seq-form.mmd</code>.</p>

```mermaid
classDiagram
    class IndexPage {
        <<HTML document>>
        +header, nav, main, sections, footer
        +data-i18n / data-i18n-attr keys
        +data-msg-* error texts on inputs
        +built-in English text (DD-04)
    }
    class NotFoundPage {
        <<HTML document>>
        +link back to Home
    }
    class Styles {
        <<CSS: styles.css>>
        +responsive layout 320–1920 px
        +focus styles
        +system font stacks
    }
    class I18n {
        <<JS module: i18n.js>>
        -current: string
        -cache: Map
        -originals: Map
        +setLanguage(code)
        +getLanguage()
        -load(code): Promise
        -apply(dict)
        -storeLanguage(code)
    }
    class Nav {
        <<JS module: nav.js>>
        -setOpen(open)
        -syncLabel()
    }
    class FormValidator {
        <<JS module: form.js>>
        -check(input): string
        -showError(input, attr)
        -validateAll()
        -buildMailto(): string
    }
    class LanguageFile {
        <<JSON: en / ru / kk>>
        +meta, nav, home, form, notFound, system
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
    I18n --> IndexPage : translates text and attributes
    I18n ..> FormValidator : i18n change event
    I18n ..> Nav : i18n change event
    FormValidator --> MailClient : mailto hand-off
```
<p class="caption">Figure 3.6 — Component / class diagram. Source: <code>docs/diagrams/components.mmd</code>. The form and component diagrams were updated after implementation to match the real code (defects D-05 and D-12).</p>

## Architecture and page structure

| Criterion | Single page with anchors | Multi-page |
|---|---|---|
| Every section in ≤ 1 click (FR-13) | Yes (anchor links) | Yes (page links) |
| Language switch keeps the position (AC-02) | Yes, no reload | State must carry across pages |
| Duplication without a build step (NFR-07) | Header / footer exist once | Duplicated in every file |
| Performance (NFR-06) | One HTML, CSS and language file per visit | New page load per section |

**Chosen: one page with anchor sections plus `404.html` (DD-01).**

```
Browser (visitor)
   │  HTTPS (HTTP redirected by .htaccess)
   ▼
InfinityFree static hosting (Apache) — htdocs/
   ├─ index.html, 404.html     structure; English text built in
   ├─ css/styles.css           presentation
   ├─ images/                  photo, favicon, hero background
   ├─ js/i18n.js, nav.js, form.js   behaviour
   └─ lang/en.json, ru.json, kk.json   translatable text
   ▲
   └─ uploaded with the File Manager from the GitHub repository
```

Static files only (no PHP, database or build step). Content lives in `lang/*.json`, structure in HTML, presentation in CSS and behaviour in three small vanilla-JavaScript modules that communicate through the `i18n:change` event. Progressive enhancement: the HTML already contains the full English text, so the site is readable without JavaScript.

## Navigation

The sticky header contains the brand link, eight anchor links (Contact highlighted as a button) and the KZ / RU / EN selector. Below 960 px the links collapse into a menu button (`aria-expanded`, closes on link choice, Escape, or when the screen becomes wide). Without JavaScript the full menu is shown.

## Language switching

1. Every translatable element has a key: `data-i18n="nav.home"` for text, `data-i18n-attr="aria-label:nav.menuOpen; …"` for attributes. English is written in the HTML (DD-04) and captured at start-up as a fallback.
2. At start-up `i18n.js` reads `localStorage["lang"]`. If it is `kk` or `ru`, that file is loaded; otherwise the built-in English stays (FR-04).
3. A click on KZ / RU / EN calls `setLanguage(code)`: the file `lang/{code}.json?v=1.1` is fetched once and cached in memory, every key is applied, `document.title`, the meta description, `<html lang>` and `aria-pressed` are updated, the choice is saved (`try/catch` for blocked storage) and the event `i18n:change` is dispatched. The page is not reloaded, so the visitor stays in the same section (AC-02).
4. `form.js` and `nav.js` listen to `i18n:change` to re-translate visible errors and the menu label.
5. Failure handling: if a file cannot be loaded, the current text stays, the previous language stays selected and a notice is shown in an `aria-live` region; a missing key keeps the English text, so a raw key is never shown.
6. Since the code review (R-02) every switch gets a request id, so if two languages are clicked quickly the last click wins.

## Storage

| What | Where | Why |
|---|---|---|
| Source code, language files, diagrams, documentation, history | GitHub repository | Version control, backup, evidence of commits |
| Deployable files | InfinityFree `htdocs/` | Public HTTPS delivery of static files |
| Visitor's language choice | Visitor's own `localStorage` | Remembers the choice without cookies or a server |
| Contact form content | Nowhere on the site side; goes directly to the visitor's email app | No visitor data collected |
| Original photo, credentials | Author's own device only | Classified Private |
| Server access logs | InfinityFree (outside the author's control) | Stated in the privacy statement |

**No database is needed:** all content is fixed, written by the author and changes rarely; no visitor data is collected and nothing is created by users. A database would add attack surface, credentials and hosting limits with no benefit.

## Design decisions and trade-offs

| ID | Decision | Alternatives | Reasons | Trade-offs |
|---|---|---|---|---|
| DD-01 | Single page with anchor sections + `404.html` | Multi-page site | No duplicated header without a build step; language switch keeps the position; one file per visit | One long page; one `<title>` for all sections |
| DD-02 | JSON language files + small JS module | Three HTML copies (`/en/`, `/ru/`, `/kk/`); i18next library | Text separated from structure; one structure, so versions cannot drift; no library to license | KZ / RU need JavaScript; search engines index mainly English; brief flash of English before a saved KZ / RU choice |
| DD-03 | Plain CSS (custom properties, Flexbox / Grid) | Bootstrap, Tailwind | Small design; full control over contrast and focus; no build step | More hand-written CSS |
| DD-04 | English built into the HTML as default and fallback | Empty HTML filled only from JSON | Works without JavaScript or when a file fails; no blank page | English exists in two places; consistency check needed |
| DD-05 | **Revised:** system font stacks (serif headings, sans-serif body) | Self-hosted Noto Sans / Playfair Display (original DD-05); Google Fonts CDN | No third-party requests; no missing files; Kazakh letters supported by system fonts | Typography differs slightly between operating systems |
| DD-06 | Vanilla JavaScript, no framework, no build step | React / Vue | Uploads directly to InfinityFree; small code the author can explain | Less component reuse |

## Reused components

**Third-party components:** none. No JavaScript or CSS libraries, no fonts, no icon sets, no CDN. Own code is MIT-licensed; texts and the photo are all rights reserved (`LICENSE`, README "Licences"). Full list: [LICENSES.md](../LICENSES.md).

## Implementation (Task 4)

### Platform and process

| Item | Value |
|---|---|
| Vibe-coding tool | **Claude Code** (Anthropic), desktop app, model **Claude Opus 5.5**; the assistant created and edited files in a local project folder and ran a browser for checks |
| Public project link | Claude Code works on local files, so there is no separate public project page; the full result is the GitHub repository |
| Context engineering | Each implementation prompt included the approved requirements (baseline v1.1), the Task 3 design (file structure, DD-01 – DD-06, language mechanism), confirmed facts only, and constraints (static files, InfinityFree, no build step) |

**Initial implementation prompt (exact beginning; full text in [evidence/initial-prompt.md](evidence/initial-prompt.md)):**

> Now Task 4 — Implementation (first version). Generate the website from the approved requirements (baseline v1.1) and design (Task 3). This is my initial implementation prompt; I will save it and your first usable output as evidence. Context: Follow the file structure from Task 3, Section 4 exactly. Architecture: single page with anchor sections + 404.html (DD-01), JSON-based i18n with English built into the HTML (DD-02, DD-04), plain CSS (DD-03), self-hosted Noto Sans (DD-05), vanilla JavaScript, no build step (DD-06). Content: use only the confirmed facts from baseline v1.1 and the Task 2 content inventory … Profile photo is not ready: use an accessible initials placeholder ("YY") …

**First usable output:** `index.html`, `404.html`, `css/styles.css`, `js/i18n.js`, `js/nav.js`, `js/form.js`, three language files with 84 identical keys (RU / KZ still English), `.htaccess`, README, AGENTS, LICENSE, `.gitignore`, the four Mermaid sources and a favicon. It was checked in a browser at 1366 px and 375 px: layout, menu, language switch structure, saved language, failure notice, form validation and the 404 page. One defect was fixed immediately (the photo placeholder was squeezed into an oval, D-09).

The exact initial prompt and the first usable output are saved in [evidence/initial-prompt.md](evidence/initial-prompt.md) and [evidence/first-output.md](evidence/first-output.md); the first generated code is commit `dbd3072`.

### Iterations of the code

| Step | Change | Commit |
|---|---|---|
| Initial version | Generated from requirements and design (Task 4) | `dbd3072` |
| Translations | Kazakh and Russian (Task 5) | `ab8667d` |
| Redesign 1 | The author rejected a first, pastel "flowers" variant (not committed) and asked to return to the previous version. A second redesign was based on the author's own photo and an example style: academic teal palette, serif headline, framed photo, key facts, cards | `4f65d34` |
| Redesign 2 | Hero background and framed photo closer to the reference (own SVG lattice, not copied) | `5442a6f` |
| Fixes from testing | Kazakh headline split, fonts, HSTS, diagrams, header, privacy text | `9e7de7b` … `20114e4` |
| Fixes from review | Language race, cache versions, `.htaccess` comment, README | `4afb653` … `e8d5a60` |

Commits follow a conventional style (`feat`, `fix`, `docs`, `perf`) with requirement or defect IDs; the full list is in Appendix A. Each commit records the AI as co-author.

### Code quality and cleanup

- Semantic HTML: `header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`; one `h1`; skip link.
- One CSS file, mobile-first, custom properties, breakpoints 600 / 960 px, visible `:focus-visible`, no animations, print rules.
- Three JavaScript modules (IIFE, `"use strict"`, no globals except `window.I18n`), commented with requirement IDs.
- Cleanup: no lorem ipsum or invented facts (subject descriptions checked by the author); unused font references removed (D-03); template elements such as GPA, "research projects" and "Download CV" were rejected as untruthful or forbidden; no packages or build tools.
- `README.md` documents features, structure, local run (`python3 -m http.server`), translations, deployment to InfinityFree, cache versions, hosting notes and licences. `AGENTS.md` gives AI agents the scope, out-of-scope list, commands (including a key-comparison script), conventions, rules (no invented facts, no personal data, no secrets) and the acceptance criteria.

## Three-language experience (Task 5)

- `lang/en.json`, `lang/ru.json` and `lang/kk.json` contain **96 identical keys**: navigation, all body text, buttons, form labels, 7 validation messages, form hand-off and summary, privacy statement, 404 page, footer, `<title>`, meta description, photo `alt`, menu labels, language-group label and the language-load error.
- Official names are used: KBTU — «Қазақстан-Британ техникалық университеті (ҚБТУ)» / «Казахстанско-Британский технический университет (КБТУ)»; school — «Республикалық физика-математика мектебі» / «Республиканская физико-математическая школа»; volunteers — «РФММ еріктілер лигасы» / «Лига волонтеров РФМШ». "Lachin Olympiad Judo", "Scolastica" and "Bukhar Zhuray 36" stay untranslated.
- `<html lang>` changes to `kk`, `ru` or `en`; every page declares UTF-8; the selector's language names carry their own `lang` attributes.
- The switcher is on both pages; switching keeps the scroll position; the 404 page opens in the saved language.
- The translations were produced with the AI assistant as natural text (not word-for-word) and reviewed by the author. Russian uses gender-neutral first-person forms.

**Terminology table**

| EN | KZ | RU |
|---|---|---|
| Home | Басты бет | Главная |
| Education | Білім | Образование |
| Completed subjects | Оқыған пәндерім | Пройденные дисциплины |
| Achievements | Жетістіктер | Достижения |
| Extracurricular activities | Сабақтан тыс белсенділік | Внеучебная деятельность |
| Projects / Future plans | Жобалар / Болашақ жоспарлар | Проекты / Планы на будущее |
| Contact / Privacy | Байланыс / Құпиялылық | Контакты / Конфиденциальность |
| Information Systems, 3rd year | Ақпараттық жүйелер, 3-курс | Информационные системы, 3 курс |
| Programming Principles | Бағдарламалау негіздері | Основы программирования |
| Web Development | Веб-әзірлеу | Веб-разработка |
| Databases | Деректер қоры | Базы данных |
| Object-Oriented Programming | Объектіге бағытталған бағдарламалау | Объектно-ориентированное программирование |
| Calculus | Математикалық талдау | Математический анализ |
| Send | Жіберу | Отправить |
| Page not found | Бет табылмады | Страница не найдена |

**Headline:** EN "Turning information into *decisions*" · RU «Превращаю информацию в *решения*» · KZ «Ақпаратты *шешімге* айналдырамын».

**Verification:** identical keys and no untranslated values (script); every language checked in the browser, including form errors, re-translation of visible errors and the 404 page; Kazakh letters ә ғ қ ң ө ұ ү і checked on the live HTTPS site (TC-17; һ does not occur in the content); a Kazakh headline word that split on narrow screens was fixed (D-02).
