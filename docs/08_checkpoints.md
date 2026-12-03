# Supervision checkpoints

The checkpoints were **not presented to the teacher** during development, so no teacher feedback was received. At each checkpoint the author reviewed the work on their own; this file records those self-reviews and the changes they caused. Nothing here is a teacher comment.

## 01 Requirements

- **Teacher feedback:** not held.
- **Own review:** checked the official names of the university and the school; found that the English school name did not match the official Kazakh and Russian names (OI-01) and that the English name order was not decided (OI-02).
- **Change made:** baseline v1.1 — official name "Republican Physics and Mathematics School" (KZ РФММ, RU РФМШ); English name order "Yerkin Yenlik" everywhere.
- **Affected IDs:** FR-05, AC-05, C-01, C-09, C-12.

## 02 Design

- **Teacher feedback:** not held.
- **Own review:** confirmed the KBTU start year; approved the design decisions and the licence.
- **Change made:** education timeline "2024 – present"; DD-01 – DD-06 approved; MIT licence for the code, texts and photo all rights reserved. The Excalidraw wireframes were drawn later (commit `3780d5f`).
- **Affected IDs:** FR-05, DD-01 – DD-06.

## 03 Prototype

- **Teacher feedback:** not held.
- **Own review:** the first version looked too plain; Russian and Kazakh files still contained English; the photo was missing.
- **Change made:** translations (Task 5); a first, decorative redesign was rejected and reverted; a second redesign with the author's own photo was accepted.
- **Affected IDs:** FR-01, FR-03, FR-16.

## 04 Quality

- **Teacher feedback:** not held.
- **Own review:** 22 test cases, Lighthouse, W3C, WAVE, a phone test, Safari and a user test with another person; agentic code review.
- **Change made:** defects D-01 – D-11 fixed and retested; review changes R-01, R-02, R-04, R-05.
- **Affected IDs:** NFR-03 – NFR-07, AC-09 – AC-18.

## 05 Launch

- **Teacher feedback:** not held.
- **Own review:** live site compared with the repository (file hashes); course Submission Guide read.
- **Change made:** diagram syntax fix D-12; repository restructured to the course template (`src/`, `docs/`, `ai/`, `submission/`); markers for automated checks added; release tag `v1.0` on the final commit.
- **Affected IDs:** Task 3, Task 8.
