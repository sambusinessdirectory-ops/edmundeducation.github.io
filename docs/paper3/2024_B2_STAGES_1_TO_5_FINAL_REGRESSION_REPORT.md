# 2024 B2 Super Curation · Stages 1–5 final regression report

Date: 2026-12-01
Scope: local implementation only; no publication or deployment.

## Final inventory

| Stage | Purpose | Stable steps | Authority / coverage result |
| --- | --- | ---: | --- |
| 1 | Boss letter / task contract | 40 | Three task contracts and six source routes retained |
| 2 | Data categorisation | 17 | All document/topic labels, revisions and square task stamps retained |
| 3 | Listening recording | 153 | 53 bilingual turns, 16 answer transactions and three rejected/superseded phrases retained |
| 4 | Fact-file line analysis | 329 | 301/301 direct-source units in ten uninterrupted A→B→C source runs, plus three Podcast reviews and five progressive revisions |
| 5 | Three writing tasks | 127 | 26/26 mandatory content points, 27 model units and 48 exact source-reference routes |

Total: **666 stable steps**.

## Regression results

- Stage 1 static and browser regressions: passed.
- Stage 2 static and browser regressions: passed.
- Stage 3 static regression: 23/23 cases passed; audio/browser regression passed.
- Stage 4 static authority regression passed; browser regression passed.
- Stage 5 static audit passed; browser regression passed at 1728×1117.
- Stage 4 completes the full Task A source line, then Task B, then Task C; every opened source remains in original line order and all detours point only to already-read sources with an exact return.
- Stage 4 reveals five A/B/C classification revisions progressively at their exact evidence triggers and keeps reading-line phase separate from sentence task.
- Stage 4 retains 65 usable evidence-bank entries and excludes 42 provisional, obsolete, rejected or not-for-writing raw sentences.
- Stage 4 v2/v3 state migrates to v4 by stable ID without resetting earlier progress; reversed detour IDs map explicitly and obsolete bank entries are removed.
- Stage 5 traversed all 127 steps in order and all 127 in reverse.
- All 48 Stage 5 source-reference targets resolved at runtime; no unresolved routes.
- Stage 5 shows each full essay throughout the walkthrough; the current unit is outlined without hiding other paragraphs.
- Removed planning, reveal, checklist, transfer and submission gates remain absent.
- Saved Stage 1–4 progress and annotations survive Stage 5 traversal, completion and reload unchanged.
- Spotlight and non-spotlight modes passed.
- Storage failure surfaced a visible warning while preserving the in-memory draft.
- Browser audit recorded zero JavaScript console errors and zero missing local resources.

## Stage 4 exactness proof

The authority parser found exactly 301 Markdown analysis blocks. Each block contains an exact excerpt or visual observation, semantic type, answer decision, explanation fields and raw Markdown hash. Regenerating `super-curation-stage4-analysis.js` from the supplied authority Markdown produced a byte-for-byte identical file. The previously questioned “I’m more worried about the participants of the next Whale Watching Cruise” block is present as a Task B Type 4 decision step.

## Earlier-stage preservation

State schema 6 migrates schemas 1–5 through stable IDs. Existing Stage 1–4 progress, classifications, listening state, evidence bank, source stamps, revisions, detours, bookmarks and display preferences remain in the sanitizer and were exercised through their regressions. All five stage buttons remain freely accessible; completion state does not block navigation.

## Model authority

The removed internal authority banner and filename are not rendered to students. Stage 5 presents the three 2024 paper-specific reference essays with short Traditional Chinese function, form/meaning and transferable-pattern guidance.

## Readiness decisions

- Teacher review: **ready**.
- Student pilot testing: **ready after teacher review of the three teacher-created models**.
- Production deployment: **not ready / not authorised**. No deployment was performed.
