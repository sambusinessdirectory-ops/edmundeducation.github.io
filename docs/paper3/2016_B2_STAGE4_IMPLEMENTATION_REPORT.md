# 2016 B2 Super Curation — Stage 4 Implementation Report

## Outcome

Stage 4 (Data File / Fact File / 逐句取證) is implemented for the seven approved 2016 source documents only. It contains all 235 stable fact-line/visual steps from the source-reconciled V3 analysis in Data File page order, preserves every authoritative analysis field, and stops with Stage 5 locked.

## Architecture

- The authoritative V3 Markdown is archived byte-for-byte in the repository, SHA-256 bound to the generated manifest, and parsed deterministically into a committed audit JSON and runtime data.
- Runtime source and controller are compressed into a deterministic gzip payload loaded after Stage 3.
- Stage 4 owns a separate versioned local-storage record. Stage 1–3 storage is read only for handoff and is not migrated or rewritten.
- Exact targets use scoped, punctuation-tolerant text ranges. CSS Custom Highlights avoid destructive DOM wrapping and permit overlapping evidence without blanket paragraph colouring.
- Persistent highlighting distinguishes every record class: 39 direct Task A/B/C evidence units retain cyan/yellow/rose, all 35 Type 4 contextual units use pale green, all 126 Type 5 guidance units use standard green, and all 35 Type 6 noise units use the 3 px red strike.
- Six visual records use explicit selectors for the WhatsApp chronology, plough photograph, thumbs-up approval, interview webpage frame, news/survey browser frame and survey table.
- Search, free step selection, bookmarks, help drafts, forward/backward recomputation, spotlight, persistence and keyboard navigation use stable IDs.
- A right-side A/B/C bank accepts only confirmed direct evidence. Type 6, provisional, contextual, duplicated and rejected material is excluded.

## UI and reference fidelity

- Five-stage rail with Stage 4 active and Stage 5 disabled.
- Left evidence dock shows the exact excerpt/visual description, Traditional Chinese translation, type, decision and all four analysis explanations.
- Current evidence remains visibly outlined with spotlight on or off.
- Persistent colours match the requested teaching hierarchy: A cyan, B yellow, C rose, Type 4 pale green (`#dff2d8`), Type 5 standard green (`#b9e7aa`) and Type 6 red strike (`#c7222c`). The exact current record retains a separate dark-green outline.
- Rounded-square A/B/C stamps display confirmed or revised classification state.
- Four-mask spotlight preserves the dock, rail, bank and exact source region.

## Native source correction

The source-reconciled V3 audit exposed two reconstruction omissions: the survey column heading was singular `Response` instead of printed `Responses`, and the publication acknowledgement omitted “by the Hong Kong Examinations and Assessment Authority”. Both exact phrases were restored so every V3 unit resolves to native text. No task content was changed.

## Earlier-stage integration

The only approved Stage 3 controller change is the rail boundary: Stage 4 becomes enabled when its runtime handshake exists; Stage 5 remains disabled. The Stage 3 gzip was rebuilt deterministically. Chromium and Firefox Stage 3 lifecycle regressions pass unchanged apart from the intentional Stage 4 unlock expectation.

## Generated and authored deliverables

- `2016_B2_STAGE4_SOURCE_INVENTORY.md`
- `2016_B2_STAGE4_SOURCE_MAPPING.md`
- `2016_B2_STAGE4_EVIDENCE_LEDGER.md`
- `2016_B2_STAGE4_CHRONOLOGY_UPDATES_REJECTIONS.md`
- `2016_B2_STAGE4_CLASSIFICATION_BANK_ROUTES.md`
- this implementation report
- browser/static test scripts and browser report
- three Stage 4 screenshots in `test-results/2016-b2-part4/`
- Part 5 plan, kept separate and unimplemented

## Verification summary

- 235/235 stable records parsed with no missing analysis field: manual 22, minutes 44, Ms Ip email 22, WhatsApp 28, resident interview 53, news/survey 34 and O’Conner email 32.
- 235/235 exact browser targets; zero adjacent/approximate fallbacks.
- 39 bank rows at completion: A 13, B 13, C 13.
- 35/35 Type 4 records resolve to 35 pale-green exact ranges.
- 126/126 Type 5 records resolve to 122 green exact ranges plus all six explicit visual targets.
- 35/35 Type 6 ranges retain the persistent red strike and remain non-bankable.
- V3 source SHA-256: `3b3e06c4e54cb52b49427e21216898c687501c9d1fa0821eaeb5e9cdd145b44f`.
- Rewind, persistence, free access, search, bookmark, help, spotlight, revisions and final lock verified.
- Exact-target indexing completed in 7 ms in the final Chromium test run; cached canonical source models avoid repeated full-document scans.
- Normal motion: one flight clone maximum and zero leaks; reduced motion: no clone with the same semantic bank result.
- Stage 3 static and Chromium/Firefox browser regressions pass.

## Matching ambiguities

No ambiguity remains unresolved. Bracketed subjects, ellipses, smart punctuation and split header/table cells are canonicalised only for matching; the learner still sees the exact authoritative excerpt. Six non-text units use explicit visual selectors. The staff-manual title uses its exact sibling heading selector. `[Recording ends]` retains its literal bracketed target. The survey heading and publication acknowledgement were restored to the native page rather than approximated against adjacent text.

## Screenshot catalogue

`test-results/2016-b2-part4/` contains separate wide-desktop captures for the first step, spotlight, non-spotlight, Task A, Task B, Task C, multi-task evidence, correction, rejection, classification revision, source detour, return route, evidence-bank revisit and final completion.

The old untracked Stage 1/2 static scripts in this worktree still assert an obsolete Stage 2 cache-buster string (`20261122-stage2-v3`) while the approved page already uses `20261123-stage2-v4`; that stale assertion is unrelated to Stage 4 and those user-owned files were not modified.
