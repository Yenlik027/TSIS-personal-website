---
id: 16
date: 2026-12-03
tool: Claude Code (desktop app)
model: Claude Opus 5.5
stage: deployment
---
# Exchange 16 — Task 8: release, demo file and reflection

## Prompt summary

Asked to check the live site against the latest commit, create tag v1.0, a source archive and 04_Demo.txt, and to write the reflection only from my own answers.

## Exact prompt

````text
Task 8 — Deployment, release and reflection.

Part A — Release. The site is deployed at https://yenlik-yerkin.freedev.app and all fixes from Task 6 and Task 7 are live. Please:
1. Check that the live site matches the latest commit on main (all files, all three languages, menu, form, 404 page).
2. Create an annotated Git tag v1.0 on that commit and push it to GitHub.
3. Create a source archive of the tagged version (git archive) for submission.
4. Write 04_Demo.txt with: the live URL, the GitHub repository URL, the tag and the final commit id, the date, how to check the main features in 2–3 minutes, and the known limitations (InfinityFree browser check and __test cookie, mailto depends on the visitor's email app, Firefox not tested, items left in the backlog). No passwords, no FTP or hosting account details, no personal data beyond what is already public on the site.

Part B — Reflection (400–600 words, first person, plain academic English). Use the real facts of this project (requirements → design → implementation → translations → testing → review → deployment, the defects we found and fixed, the decisions I made) and my own answers below. Do not invent experiences or feelings that are not in my answers. Structure: what I built and how; what worked well with the AI assistant; where the AI was wrong or I had to correct or reject it; what I learned about software engineering; what I would do differently next time. Give the word count at the end.

My answers:
1. What was the most useful thing the AI did for me? [fully maked my website also checked errors and make commits]
2. Where did I disagree with the AI or have to correct it? [the design only]
3. What was the hardest or most surprising part for me? [nothing was hard]
4. What would I do differently next time? [i will write better prompts about my wishes and needs so that ai could understand me like i want]
````

## Complete response

<!-- complete response as received; personal email replaced by a placeholder -->

# Task 8: Deployment, release and reflection

## Part A — Release

**1. Live site vs latest commit (`ee721cd`).** I downloaded every published file from the live site and compared SHA-256 hashes with the repository:

| File | Live = repo? |
|---|---|
| `index.html`, `404.html`, `css/styles.css` | ✅ identical |
| `js/i18n.js`, `js/nav.js`, `js/form.js` | ✅ identical |
| `lang/en.json`, `lang/ru.json`, `lang/kk.json` | ✅ identical |
| `images/favicon.svg`, `images/hero-lattice.svg` | ✅ identical |
| `images/profile.webp` | ⚠️ same photo, 720×960, no metadata, but a different WebP encoding (16,928 vs 17,240 bytes), from an earlier upload |

Functional checks on the live site:
- All three languages work: EN "Turning information into decisions", RU "Превращаю информацию в решения", KZ "Ақпаратты шешімге айналдырамын".
- The menu opens.
- The form shows translated errors.
- A missing page returns status 404 with the custom page.

**2. Tag.** The annotated tag `v1.0` is on commit `ee721cd0014474a1f1f51591e13d7132dae00488` and is pushed to GitHub.

**3. Source archive.** `submission/02_Source_v1.0.zip` is a `git archive` of tag v1.0 (36 files).

**4. Demo file.** [04_Demo.txt](04_Demo.txt) contains:
- the live URL, repository, tag, commit and date;
- a 6-step feature check you can do in 2–3 minutes;
- the known limitations: the InfinityFree browser check and `__test` cookie, mailto, no-JS, Firefox not tested, script caching, the photo encoding, and the backlog items R-03, R-06, R-07.

It contains no passwords, no hosting details and no private data.

## Part B — Reflection

The reflection is in [Task8_Reflection.md](Task8_Reflection.md). It is **535 words**, in the required structure. It uses only your four answers and real project facts:
- the AI built the site, checked errors and made commits;
- you disagreed only on the design, with the flower redesign rejected;
- nothing was hard;
- next time you would write better prompts.

I added no feelings or experiences you didn't mention.

---

**Что тебе сделать сейчас:**
1. **Прочитай рефлексию** и поправь, если что-то звучит не по-твоему. Это твой текст, преподаватель может спросить по нему.
2. **Сделай скриншоты живого сайта для Task 8:**
   - главная на компьютере;
   - главная на телефоне;
   - сайт на казахском;
   - страница 404 (открой `https://yenlik-yerkin.freedev.app/abc`);
   - страница тега на GitHub: https://github.com/Yenlik027/TSIS-personal-website/releases/tag/v1.0
3. **Необязательно:** чтобы фото на сайте совпадало с репозиторием байт в байт, перезалей `images/profile.webp`. Можно и не делать, это записано как ограничение.

Все файлы для сдачи лежат в папке `TSIS01-personal-website/submission` на рабочем столе. **Все 8 заданий выполнены.** Осталось собрать `01_Report.pdf`, `03_AI_Evidence.pdf` и презентацию.

## Output used

Hash comparison of all deployed files, tag, source archive, 04_Demo.txt, reflection (535 words).

## Problems found

The live photo was a different encoding of the same picture; after reading the Submission Guide the repository structure had to change, so the tag was moved to the final commit.

## Changes made

Reflection kept with my own answers; release documents updated for the course structure.

## Verification sources

SHA-256 comparison of live files; git ls-remote for the tag.

## Screenshots

No screenshots were taken of this exchange; the exact prompt and complete response above are the record.
