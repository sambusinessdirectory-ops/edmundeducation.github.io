# 2022 B2 Golden Manual Compliance Index — V4 Candidate

Status: `IMPLEMENTED AND LOCALLY TESTED · UNCERTIFIED · PUBLICATION PENDING`

The earlier V2/V3 all-PASS and “verified live” conclusions are withdrawn. They did not establish full semantic or source-level parity. This index reports only evidence observed for the V4 repair candidate.

## Authorities and inspected coverage

| Authority | Coverage / identity |
|---|---|
| Golden Manual v8.2 | Complete 183-page manual inspected; SHA-256 `97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6` |
| 2025 line-by-line reference | Complete 24,425-line guide inspected; SHA-256 `07ea1cef96461df1d0384bbaeefc45e47808b2dde1859a8d7d9d0c6793ce28d2` |
| Revised 2022 analysis/model PDF | 108/108 pages inspected; 173 authored records atomized into 308 units; revised essays from PDF pages 7, 12 and 17 |
| Candidate-visible native source | 34 additional printed/native units explicitly included or excluded; no runtime classification fallback remains |
| Official recording/tapescript | Part B recording duration 445.370 seconds; complete 97-unit official transcript model; eight cue transactions |
| Unit register | `tools/paper3/2022-b2-v4-source-unit-change-register.md` contains all 342 reviewed source units |

## Current compliance matrix

| Area | Status | Evidence |
|---|---|---|
| 19-page paper order | PASS | Chromium and Firefox confirm 11 Data File + 8 QAB pages |
| Source provenance | PASS | Every record distinguishes candidate-visible content, official tapescript content, revised benchmark analysis, or reviewed native supplement |
| Atomic source ledger | PASS | 308 revised-PDF units + 34 explicit native units = 342; browser binding comparison reports zero missing |
| Stable locators | PASS | Authored IDs and native page/ordinal IDs are committed in data; no keyword/page classification fallback remains |
| Visual/table relationships | PASS | Mountain sketch, staff/profit graphs, ranking table, EPD relationships, survey and both product visuals have explicit reviewed targets |
| Type/status/translation/prompts | PASS | All 342 units have one Type, one answer status, a Traditional Chinese translation and exactly four prompts; zero provisional records |
| Boss phrase layer | PASS | 14 phrase marks, 8 numbered requirement points and 3 task paragraphs are present and progressively projected |
| Five-stage controller | PASS | V4 counts: 29 Boss, 8 categorisation, 105 podcast, 230 data and 121 writing steps |
| Task quick jumps | PASS | A/B/C owner is present in Data and Writing stages |
| Route visit/return | PASS | Normalized SVG path, visit/return direction, faded history and exact return journey tested |
| Podcast hierarchy | PASS | Five authentic section containers and 97 synchronized official transcript units |
| Cue state machine | PASS | Real recording test completed 8/8 full cue replays and 72/72 endpoint-rate stops across all nine supported speeds; each boundary stopped within tolerance and wrote only its authentic field |
| Seek/rewind integrity | PASS | Forward seek deterministically projects every crossed cue, generated note and transcript mark; backward seek removes downstream generated projection without deleting independent learner text |
| Stage 2 task-choice removal | PASS | Both browsers confirm the invented `這頁支援哪個任務？` Task A/B/C fieldset is absent while the eight stable categorisation steps remain |
| Stage 3 note-sheet entry | PASS | Clicking Stage 3 aligns the authentic Data File page-3 note sheet below the fixed rail once; later transcript work does not force main-document scrolling |
| Stage 3 completion boundary | PASS | Final completion marks 105/105, remains in Stage 3 and cannot spill automatically into Stage 4 |
| Podcast restore preferences | PASS | Translation, cue pins and playback speed restore by slot/reload; first/middle/final Stage 3 IDs restore paused without autoplay; audio `currentTime` is intentionally not persisted |
| Note mirrors | PASS | Five authentic fields retained; mirrors are non-destructive and `aria-hidden` |
| Evidence bank | PASS | Next banks one transaction; Back removes future projection; current model use has a separate new-use state |
| Revised model essays | PASS | The three supplied revised essays are used; structure/evidence layers and explicit source routes are present |
| Essay-source mapping | PASS | Keyword scoring removed; 36 explicit stable source visits cover single- and multi-source model sentences |
| Source preview | PASS | Movable/resizable preview reconstructs the original page, identifies navy model use and marks the exact mapped target |
| Persistence/import | PASS | Five slots, known IDs, categories, drafts, visits, evidence and bookmarks are sanitized; V3 migration is conservative |
| Desktop geometry | PASS | At matched 1440 and 1600 viewports, 2022 reader geometry equals current 2025 (1600: x=460, width=806) |
| Mobile/reduced motion | PASS | 390×844 refit/no-overflow and reduced-motion browser journeys pass |
| Chromium/Firefox | PASS | Full V4 conformance suite passes both engines |
| CI wiring | PASS LOCALLY | Build/workflow load and check V4 plus its reviewed manifest; CI has not run on this branch |
| Public release identity | NOT VERIFIED | Candidate has not been committed, pushed, deployed or cache-busted on the public URL |
| Native-reader human review | NOT RUN | Required human review remains outstanding |
| Student-without-marking-scheme review | NOT RUN | Required human review remains outstanding |
| Project-owner approval | NOT RUN | The project owner has not approved the corrected candidate |

## Exact local checks

- `node tools/test-2022-b2-super-curation-v4.cjs` — PASS in Chromium and Firefox.
- `node tools/test-2022-b2-vs-2025-parity.cjs` — PASS; inner semantics, 342-unit binding, transcript hierarchy, boss marks, essay layers, explicit routes and exact geometry.
- `node tools/test-2022-b2-real-audio-boundaries.cjs` — PASS, 8/8 full authentic cue replays plus 72/72 cue/rate endpoint stops, pause/resume, Previous, rapid Replay and natural media end.
- `node tools/capture-2022-b2-stage3-followup.cjs` — PASS, nine manually inspected 1800×1100 Stage 3 screenshots.
- `node --check paper3/2022-b2/sentence-analysis-data.js` — PASS.
- `node --check paper3/2022-b2/super-curation-v4.js` — PASS.

## Truthful release state

- Implementation: `COMPLETE FOR THE IDENTIFIED V4 + STAGE 2/3 FOLLOW-UP SCOPE`
- Automated tests: `PASS LOCALLY`
- Human reviews: `NOT RUN`
- Live deployment: `NOT RUN`
- Certification: `UNCERTIFIED`

No public release may be called verified until CI, deployment identity, cache-busted live checks and all required human approvals are recorded.
