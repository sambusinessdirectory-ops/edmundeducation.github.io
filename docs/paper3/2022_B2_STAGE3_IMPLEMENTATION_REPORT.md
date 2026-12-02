# 2022 B2 Stage 3 implementation and QA report

Status: `AUTOMATED CHECKS PASS · UNCERTIFIED · PUBLICATION PENDING`

## Outcome

Stage 3 contains **105 stable steps**: eight cue transactions measured against the authentic 445.370-second Part B podcast and 97 atomic official-tapescript review steps. The opening cue provides note-sheet/recording orientation; the final transcript unit is the completion step. Completing that final step marks all 105 Stage 3 steps complete and keeps Stage 3 active. It does not automatically open Stage 4.

The two requested integration corrections are included:

1. Stage 2 no longer renders `這頁支援哪個任務？` or the Task A/B/C checkbox fieldset. Existing Stage 2 stable IDs and default authored classifications remain unchanged.
2. Selecting Stage 3 on the top rail scrolls the main document once to the authentic Data File page-3 note-taking sheet. Later transcript navigation does not repeatedly move the main document away from that sheet.

## Teaching flow

1. Orient the learner to the five authentic note-sheet fields and the three speakers.
2. Distinguish normal Play from explicit cue Replay.
3. Play each cue continuously to its verified endpoint, pause once, and write only the mapped generated note.
4. Separate corrections and final decisions: 1980 decision versus 1981 founding, science-fiction 3D versus achievable 3D-like effects, and current paid trainees versus Pris’s historical training.
5. Review all 97 official-tapescript units in source order with stable IDs, Traditional Chinese teaching translations, task/type marks, and red strike on Type 6 copy only.
6. Seek forward to project every crossed cue/note/mark; seek backward to remove later generated state while preserving learner-authored textarea text.
7. Complete Stage 3 without automatic entry to later stages.

## Recording and source provenance

- Full supplied file: `2022 DSE Listening.mp4`, 3071.610026 seconds, SHA-256 `37d0a5871616ea31587524587055ae9b50333e476a77b6a81b8cb6f6bba7b9ab`.
- Part B cut: source 2597.90–3043.27 seconds, duration **445.370 seconds**.
- Delivered object: `DSE Listening - Recordings/DSE 2022 Part B.mp3`.
- Part B SHA-256: `fc303a195a2d87f836d2097fd0d352ce79e8e489ec84ccc7a727bcbd7a6299f9`.
- Recorded verification: full remote readback matched; see `tools/listening/dse-2022-audio-provenance.json`.
- Spoken wording: 97 `official-recording-tapescript` records in `paper3/2022-b2/sentence-analysis-data.js`.
- Traditional Chinese: interface-authored teaching translation from the supplied revised benchmark analysis; not presented as an official transcript.

## Authentic note-sheet fields and cue mapping

| Field | Printed heading | Cue(s) |
|---|---|---|
| `3-1` | Awards | `awards` |
| `3-2` | Products and Services of Shiny Diamond Lighting Ltd | `products` |
| `3-3` | History of Shiny Diamond Lighting Ltd | `history-start`, `history-finish` |
| `3-4` | Jobs at Shiny Diamond Lighting Ltd | `jobs` |
| `3-5` | 3D Projections and Neon | `projections`, `neon` |

The complete start/endpoint, replay start, exact quotations, speakers, notes, task associations, correction decisions, Chinese explanations, transcript targets, and timing confidence are in [2022_B2_STAGE3_CUE_LEDGER.md](./2022_B2_STAGE3_CUE_LEDGER.md). Every cue and transcript step is traced to its runtime owner in [2022_B2_STAGE3_SOURCE_MAPPING.md](./2022_B2_STAGE3_SOURCE_MAPPING.md).

## Implemented behavior

- Wide fixed five-stage rail, left guidance dock, evidence bank, searchable step/bookmark picker, help form, spotlight/non-spotlight modes, and keyboard-accessible controls.
- Floating player with Play/Pause, explicit cue Replay, nine playback speeds (`0.5×` through `3×`), progress slider, elapsed/duration output, and eight endpoint pins.
- Draggable/resizable transcript with stable sentence IDs, English/Chinese toggle, automatic targeting on explicit transcript steps, and an eight-second manual-scroll grace period during playback.
- Type 6 red strike wraps English transcript copy only. Speaker labels and the Traditional Chinese translation remain outside the strike.
- Exact cue endpoint pause is guarded so the internal endpoint seek does not trigger the learner-facing general seek projection.
- Forward seek replaces cue-derived `heard`/`completed` state with exactly the crossed cues and regenerates their notes. Backward seek removes later cue state and notes. Independent learner text and non-podcast completion state are preserved.
- Translation visibility, cue-pin visibility, playback speed, stable position, heard/completed IDs, bookmarks, spotlight, dialogue preference, drafts, evidence, and slots are sanitized and persisted.
- Audio `currentTime` is intentionally **not persisted**. Re-entry restores the semantic step/cue state, keeps the audio paused, and never autoplays.

## Files changed or created

### Application and integration

- `paper3/2022-b2/super-curation-v4.js`
- `paper3/2022-b2/super-curation.css`
- `tools/add-paper3-study-support.py`

### Tests and evidence tooling

- `tools/test-2022-b2-super-curation-v3.cjs` (canonical V4 browser journey implementation)
- `tools/test-2022-b2-real-audio-boundaries.cjs`
- `tools/capture-2022-b2-stage3-followup.cjs`
- `tools/generate-2022-b2-stage3-docs.cjs`

### Documentation and screenshots

- `docs/paper3/2022_B2_STAGE3_CUE_LEDGER.md`
- `docs/paper3/2022_B2_STAGE3_SOURCE_MAPPING.md`
- `docs/paper3/2022_B2_STAGE3_IMPLEMENTATION_REPORT.md`
- `docs/paper3/screenshots/2022-b2-stage3-followup/` (nine 1800×1100 PNGs)

## Acceptance test evidence

| # | Required case | Status and evidence |
|---:|---|---|
| 1 | Fresh Stage 3 entry after Stage 2 | PASS — Chromium and Firefox enter Stage 2, confirm the removed prompt, then select Stage 3 and verify the note sheet is aligned immediately below the rail. |
| 2 | Every cue at normal speed | PASS — all 8 cue endpoints pass at `1×` in the authentic-media endpoint matrix. |
| 3 | Every cue at each supported speed | PASS — **72/72** authentic-media endpoint stops: 8 cues × 9 speeds (`0.5×`, `0.75×`, `1×`, `1.25×`, `1.5×`, `1.75×`, `2×`, `2.5×`, `3×`). |
| 4 | Pause immediately before an answer | PASS — each rate case begins 0.45 seconds before the endpoint and proves one exact pause within the asserted tolerance. |
| 5 | Resume after manual pause | PASS — authentic media is paused during the products cue, resumed from the measured paused time, and asserted never to seek backward. |
| 6 | Explicit replay of a completed cue | PASS — all 8 cues are replayed from their configured replay start through the authentic endpoint at `3×`; generated history notes remain non-duplicated. |
| 7 | Seeking backward and forward | PASS — both browsers verify forward projection of every crossed cue/note and backward removal of future note/strike state. |
| 8 | Repeated clicking of Play and Replay | PASS — rapid repeated Replay of the completed awards cue stops at the same endpoint and leaves exactly one generated `2021 Neon Award` note. |
| 9 | Previous during playback | PASS — authentic media pauses and the projected Stage 3 position moves back by exactly one step. |
| 10 | Next after cue completion | PASS — cue boundary unlocks Next; the final Stage 3 completion transaction remains in Stage 3 and disables repeat completion. |
| 11 | Reload during first, middle and final cue | PASS — Chromium and Firefox separately persist/reload the first, middle and final Stage 3 stable IDs and verify paused re-entry without autoplay. |
| 12 | Transcript manual scrolling | PASS — a wheel interaction fixes a learner-selected scroll position; a later playback `timeupdate` is asserted not to move it during the eight-second grace period. |
| 13 | Transcript automatic targeting | PASS — explicit transcript steps focus the stable matching row; 97 targets are present in both browsers. |
| 14 | English/Chinese switching | PASS — toggle works, persists across reload/slot restoration, and keeps Chinese outside the English rejection ink. |
| 15 | Spotlight on and off | PASS — both modes are rendered; podcast remains overlay-free and usable when spotlight is off. |
| 16 | Wide-desktop layout | PASS — visual set at 1800×1100 and parity tests at 1440/1600 widths. |
| 17 | Recording end behavior | PASS — the final authenticated cue stops at 443.50 of 445.37 seconds; normal Play through the remaining tail reaches native media end and stays in Stage 3. |
| 18 | Browser console/audio-event errors | PASS — zero page errors in Chromium/Firefox conformance and authentic-media checks. |
| 19 | Regression of Parts 1 and 2 | PASS — 29 Boss and 8 categorisation steps remain; stable source coverage, routing and navigation tests pass. |
| 20 | No automatic Stage 4/5 reveal | PASS — final Stage 3 completion stays on Stage 3. Stages 4/5 already existed before this scoped correction and were not rewritten. |

### Exact commands passed

- `node --check paper3/2022-b2/super-curation-v4.js`
- `node --check tools/test-2022-b2-super-curation-v3.cjs`
- `node --check tools/capture-2022-b2-stage3-followup.cjs`
- `node --check tools/generate-2022-b2-stage3-docs.cjs`
- `node tools/test-2022-b2-super-curation-v4.cjs` — PASS in Chromium and Firefox; counts: 29 / 8 / **105** / 230 / 121.
- `node tools/test-2022-b2-real-audio-boundaries.cjs` — PASS: **8/8 full cue replays; 72/72 endpoint-rate stops**.
- `node tools/test-2022-b2-vs-2025-parity.cjs` — PASS architecture and matched geometry.
- `node tools/test-paper3-b2-sentence-analysis.mjs` — PASS.
- `node tools/test-paper3-b2-listening-notes.mjs` — PASS.
- `git diff --check` — PASS.

## Screenshot evidence

1. [Stage 3 first step](./screenshots/2022-b2-stage3-followup/01-stage3-first-step.png)
2. [Floating audio controls and cue pins](./screenshots/2022-b2-stage3-followup/02-floating-audio-controls.png)
3. [Active cue before playback](./screenshots/2022-b2-stage3-followup/03-active-cue-before-playback.png)
4. [Answer boundary paused](./screenshots/2022-b2-stage3-followup/04-answer-boundary-paused.png)
5. [Generated note in authentic field](./screenshots/2022-b2-stage3-followup/05-generated-note.png)
6. [Transcript-review step](./screenshots/2022-b2-stage3-followup/06-transcript-review.png)
7. [Chinese transcript](./screenshots/2022-b2-stage3-followup/07-chinese-transcript.png)
8. [Final Stage 3 step](./screenshots/2022-b2-stage3-followup/08-final-stage3-step.png)
9. [Non-spotlight view](./screenshots/2022-b2-stage3-followup/09-non-spotlight.png)

All nine images were regenerated from the corrected candidate and manually inspected at full rendered size.

## Timing uncertainties and review limits

- Cue endpoints are high-confidence and tested against the actual MP3.
- The 97 atomic sentence spans are medium-confidence proportional placements within five verified section bands. They are reliable stable navigation targets but are not claimed as word-perfect subtitle timings.
- Browser autoplay policy may require the learner’s first Play click; the product intentionally does not bypass that policy.
- Two goal-listed local reference PDFs/Markdown files were absent at their stated paths during this correction. No content, cue time, transcript wording, field or mapping was changed based on an unavailable source.
- Native-reader human review: `NOT RUN`.
- Student-without-marking-scheme review: `NOT RUN`.
- Project-owner approval: `NOT RUN`.

The release therefore remains **UNCERTIFIED** even after automated deployment verification.

## Concise Part 4 plan — not implemented in this change

After project-owner review of Stage 3, reconcile every Data File clause and visual relationship against the complete source-unit ledger, preserve the existing 230 stable Stage 4 units unless a proven defect requires a migration, verify task/evidence/route ownership with matched 2025 interaction tests, and publish only after independent native-reader and student-without-marking-scheme reviews. No Stage 4 content or classification was changed in this correction.
