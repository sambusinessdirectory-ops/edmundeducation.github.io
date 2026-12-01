# 2013 B2 Super Curation — Stage 4 Implementation Report

## Outcome

Stage 4 contains **207 stable clause-level steps** derived directly from the user-authored V4 source. The denominator and every stable step ID remain unchanged, but the teaching order now follows the routes established by the 2013 task instructions, Stage 2 categorisation and Stage 3 Podcast work instead of the Data File's printed page order.

Release: `2013-b2-stage4-v4.1-podcast-boundary` · state schema: `10` · Stage 4 data schema: `5` · sequence version: `5` · browser cache bundle: `20261201b`.

On a fresh jump to Stage 5, Stage 4 now starts at **1/207**. The former synthetic **52/207** handoff is removed. Genuine learner progress beyond step 1 is preserved, while the exact legacy auto-generated 52-step signature is migrated safely back to the new first step.

## Source inventory and teaching order

| Teaching range | Data File source | Page | Steps |
|---:|---|---:|---:|
| 1–25 | Interview notes from interview with Mei Cheng | 10 | 25 |
| 26–54 | Historian webpage, table and photographs | 11 | 29 |
| 55–75 | Queenie Lau editorial review | 7 | 21 |
| 76–99 | Asia Life editorial meeting minutes | 5 | 24 |
| 100–116 | 2013 Writers’ Guidelines | 6 | 17 |
| 117–129 | Letter printed from Kevin Hui | 10 | 13 |
| 130–164 | *See the World* TV transcript | 8 | 35 |
| 165–207 | Wildrovers forum | 9 | 43 |
| **Total** | **8 source documents** | **5–11** | **207** |

Two standalone Podcast checkpoints appear at task-route boundaries without changing the 207-step denominator. The complete journey therefore has 209 navigable positions: 207 authored fact lines plus two non-counted Podcast checkpoints.

- after both Task A sources—Mei Cheng and the New Territories Historian—and before Task B: **Hong Kong Tourism: Past and Present** notes;
- after Kevin Hui and before the next Task C source: **Effects of Tourism** notes.

The authoritative V4 source has SHA-256 `7d928ea01e6ef825e4cb8f37db084ba9edf1613f72bcbf1118705b4196d0c9d4`. The parser remains bounded from `# Data File page 5` through page 11 and stops before `# Track 7`. It proves 207/207 complete authored units, zero unparsed nonblank content and 207 per-block hashes. The generated mapping records both authored order and displayed teaching order for every stable ID.

## Explicit scope rules

The Stage 4 fact-line parser still excludes the Situation, Contents page, Podcast transcripts and boss letter because those are taught in Stages 1–3. The two Podcast review cards retrieve saved Stage 3 notes only; they do not create extra fact-line answers or reveal later writing content.

## Teaching interface

- The left dock contains the complete authored analysis for the current step.
- Each numbered step shows one labelled authored **原文節錄／視覺觀察** card; the same excerpt is not duplicated.
- The source document remains centred and focuses the exact 2013 phrase.
- The independent right-side panel is titled **三項寫作證據庫** and contains **62** usable Task A/B/C entries.
- Bank entries appear only after their corresponding usable source step is reached.
- A/B/C filters and entry-to-source return navigation are saved.
- Six source-reference comparisons now point only to earlier taught evidence; none reveals a future answer.
- Each Podcast boundary review is its own Previous/Next checkpoint, exposing the saved learner/generated notes only after the complete task source run.
- Spotlight on and off both work.
- Prior Stage 1–3 annotations and Podcast notes remain preserved.
- Backward navigation removes future Stage 4 ink without erasing completed/banked progress.

## Saved state and migration

Schema 10 restores Stage 1–3 state unchanged and continues to migrate earlier Stage 4 IDs through explicit `legacyIds` aliases. Current/completed/reached/bank/bookmark records resolve by stable ID before array position; Podcast checkpoint completion is stored separately so the fact denominator remains 207.

Stage 5 entry has three explicit cases:

1. Fresh state acknowledges only the new first Stage 4 step, so the rail reads **1/207**.
2. Genuine Stage 4 progress is preserved exactly.
3. The exact legacy synthetic 52-step prefix is recognised and collapsed to the new first step; unrelated learner progress is never discarded.

## Verification

The 1800 × 1100 Playwright journeys passed:

1. Exactly 207 unique stable IDs and 207 complete authored field sets.
2. Task-route source runs exactly 25/29/21/24/17/13/35/43.
3. Exactly 62 bank entries and six legal backward source routes.
4. Two correctly placed standalone, non-counted Podcast checkpoints with saved notes.
5. All 209 journey positions (207 facts + two checkpoints) pass forward and reverse navigation with no future annotations.
6. Beginning, middle and final reloads restore the stable current step.
7. Final step marks Stage 4 complete at 207/207.
8. Spotlight on and off both pass.
9. Stage 1–3 state and Podcast notes survive Stage 4 and Stage 5 entry.
10. Fresh Stage 5 entry shows Stage 4 at 1/207.
11. The exact legacy 52/207 auto-fill state migrates to 1/207.
12. Genuine Stage 4 progress survives Stage 5 reload and a new tab.
13. The exact Task A boundary is asserted as historian final fact → Podcast checkpoint → Task B first fact, including checkpoint reload.
14. JavaScript syntax checks and source-mapping validation pass.

Screenshots:

- `outputs/2013-b2-stage4-v4-task-route-reordered/01-first-step.png`
- `outputs/2013-b2-stage4-v4-task-route-reordered/02-podcast-review-boundary.png`
- `outputs/2013-b2-stage4-v4-task-route-reordered/02-representative-middle-step.png`
- `outputs/2013-b2-stage4-v4-task-route-reordered/03-source-reference-step.png`
- `outputs/2013-b2-stage4-v4-task-route-reordered/04-final-step.png`

## Known limitations

- The acceptance target is wide desktop. A compact safety fallback remains, but no mobile design is claimed.
- Forum claims retain their source status and are not upgraded into independently verified facts.
- The evidence bank supports selection and return routes; it does not compose answers.
- Podcast boundary reviews depend on saved Stage 3 notes; when none exist, the card truthfully reports that no notes have been saved.
