# 2018 B2 Part 4 implementation and QA report

## Outcome

Part 4 / Stage 4 is implemented as a **114-step** guided evidence sequence: all 106 pre-existing Stage 4 objects are unchanged, and eight visible Podcast review steps are inserted at their Task A and Task C source boundaries. Parts 1–3 retain their stable 40-step, 13-step and 29-step sequences. Stage 4 completion does not rewrite any Stage 5 model essay or drafting content.

## Teaching flow

1. Orient the learner to actual source order and the six semantic evidence types.
2. Review the Podcast funding subsection and its four verified Task A points before reading Acorn and Gamezstart.
3. Introduce each of the six Data File documents, then read all 89 evidence units in source context, preserving all 87 authored analysis blocks without truncation.
4. Build Task A evidence from the Gamezstart blog and Acorn pages, separating claims, examples, advertising language and confirmed conditions.
5. Read questionnaire visuals for Task C without inventing percentages.
6. Reconstruct the page 9 email chronology for Task B and separate the old weekend plan from Angel’s final weekday decision.
7. Detour to the later Skype chat, confirm guest/mailing/discount decisions, revise the document-level Part 2 classification to Task B + C, and keep sentence-level labels separate.
8. Review the Podcast advice subsection and its two verified Task C points before continuing to artwork evidence.
9. Audit the Task A/B/C evidence bank and complete Stage 4.

## Exact inventories

- Stage 4 steps: **114**.
- Verbatim authority blocks: **87 / 87**, with complete raw Markdown retained and field-level rendering.
- Sources: **7** total; **6** direct Data File documents and **1** indirect podcast/transcript source.
- Data File evidence: **89** stable units.
- Part 3 imports: **6** stable entries, each curated through a visible Podcast evidence step.
- Visible Podcast review steps: **8** in Task sequence.
- Evidence bank at completion: **14 Task A**, **10 Task B**, **11 Task C**.
- Explicit detours / returns: **3 / 3**.
- Part 2 document-level classification revisions: **1**.
- Unresolved target ambiguities: **0**.

## Files created or modified for Part 4

- `paper3/2018-b2/super-curation-stage4-analysis.js` — generated verbatim copy of all 87 direct-source authored analysis blocks.
- `paper3/2018-b2/super-curation-stage4-data.js` — paper-specific source inventory, evidence ledger, imports and 114-step sequence.
- `paper3/2018-b2/super-curation.js` — schema 9 state, cumulative prerequisite promotion, deterministic fixed-anchor Stage 4 focus, full authority rendering, exact matching, progressive reveal, stamps, bank, detours, revisit/return, revision and completion.
- `paper3/2018-b2/super-curation.css` — wide desktop Stage 4 composition, marks, bank, stamps, spotlight/non-spotlight and reduced motion.
- `paper3/2018-b2/super-curation-data.js` — Parts 1–3 lesson records and the five freely selectable stage definitions; all stable records remain intact.
- `paper3/2018-b2/index.html` — load order and cache-busted Stage 4 assets.
- `tools/test-2018-b2-super-curation-part1.mjs`, `part2.mjs`, `part3.mjs` — prerequisite regressions updated for schema 9 and cumulative prerequisite promotion.
- `tools/test-2018-b2-super-curation-part4.mjs` — complete Stage 4 structural and artifact audit.
- `tools/test-2018-b2-super-curation-browser.cjs` — live cumulative-promotion, cumulative-visual-projection, Podcast transaction and fixed-anchor focus regression.
- `docs/paper3/2018_B2_PART4_EVIDENCE_LEDGER.md`, `2018_B2_PART4_SOURCE_MAPPING.md`, this report, the compliance report and compliance JSON.
- Fourteen repository-local wide-desktop Stage 4 screenshots retained as the established visual baseline.

## Corrections made during verification

- Corrected the Acorn continuation printed-page display from a fixed source start page to each step’s actual reader page + 30, so reader page 7 displays printed page 37.
- Corrected Crossroads chronology metadata to 12 April 2:31PM → 12 April 9:14PM → 13 April 3:34PM.
- Prevented the Skype source stamp from becoming “confirmed Task C” before the explicit Task B + C document-level reclassification step.
- Moved the classification mutation out of the compact sentence-evidence record so only `2018-reclassify-skype-task-b-c` changes saved classification state.
- Replaced inherited smooth window scrolling with CSS-proof `instant` positioning and a short fixed-anchor correction loop, so every Stage 4 target remains visible at 220px despite reader reflow or rapid Next actions.
- These are Part 4 defects only. No Part 1–3 step, cue, classification, generated note or navigation rule was rewritten.

## Verification performed and results

- Production syntax: `node --check` on lesson data, Stage 4 data and controller — **pass**.
- Part 1 regression — **pass: 40 stable steps and 6 routes**.
- Part 2 regression — **pass: 13 stable classification steps, original choices preserved**.
- Part 3 regression — **pass: 29 steps, 20 cues, 5 note fields, 103 transcript turns**.
- Part 4 static/artifact audit — **pass: 114 steps, 87 verbatim analyses, 7 sources, 89 Data File evidence units, 6 imports, 3 detours, 1 revision, 14 screenshots**.
- Live Playwright regression against port 8765 — **pass: cumulative 40/13/29/114 prerequisite promotion, eight visible Podcast review steps, all prior-stage marks/notes projected, and a constant 220px Stage 4 target anchor across repeated Next actions**.
- Complete browser forward pass — **pass: all 114 steps**.
- Complete reverse pass — **pass: all 114 steps; visible marks and bank counts never increased while moving backward**.
- Every exact phrase / visual target — **pass: zero runtime target-audit errors**.
- Task A/B/C, multi-task, Types 4/5/6 — **pass**.
- All detours and exact return routes — **pass**.
- Bank revisit and return — **pass**.
- Duplicate prevention — **pass: 35 unique final entries**.
- Reload at first/middle/final, after revision and after bank addition — **pass**.
- Backward hiding and forward restoration — **pass**.
- Spotlight on/off and wide desktop — **pass; no overlay in non-spotlight mode**.
- Translation preference, keyboard Left/Right navigation, bookmarks/help controls — **pass**.
- Rapid navigation and console audit — **pass; no matching/rendering/state errors**.
- Final completion — **pass: 114/114, Stage 4 complete; Stage 5 remains freely selectable and its existing content is unchanged**.
- Compliance verifier and verifier self-test — **pass**.

### Acceptance test matrix

| # | Required test | Result | Authoritative evidence |
| ---: | --- | --- | --- |
| 1 | Fresh direct entry to Stage 4 | Pass | Stage 1–3 prerequisite state is promoted by stable ID; Stage 4 opens at its saved step without replaying earlier stages |
| 2 | Every Stage 4 step in order | Pass | Complete 1→114 browser pass; all stable IDs observed |
| 3 | Every Stage 4 step in reverse | Pass | Complete 114→1 browser pass; reveal/bank counts nonincreasing |
| 4 | Every source transition | Pass | Two Podcast subsections and six direct Data File sources traversed in the approved Task sequence |
| 5 | Every exact phrase target | Pass | Zero target-audit errors; each active target focused during the full pass |
| 6 | Repeated phrases in different sources | Pass | Selector-scoped unique matching; ambiguity is a visible failure, never first-match fallback |
| 7 | Every Task A evidence entry | Pass | All 35 Task A ledger units traversed; 14 final Task A bank entries |
| 8 | Every Task B evidence entry | Pass | All 33 Task B ledger units traversed; 10 final Task B bank entries |
| 9 | Every Task C evidence entry | Pass | All 21 Task C ledger units traversed; 11 final Task C bank entries |
| 10 | Multi-task evidence | Pass | Skype source projected as Task B + C only after explicit revision; sentences retain one task label |
| 11 | Type 4 semantic/tone evidence | Pass | All 16 Type 4 records present and traversed |
| 12 | Type 5 update/correction evidence | Pass | All 18 Type 5 records and update/replacement links audited |
| 13 | Type 6 distraction/rejected information | Pass | All 23 Type 6 records visibly struck and excluded from the bank |
| 14 | Every Part 2 classification revision | Pass | Sole document-level revision preserves original C and separately stores B + C |
| 15 | Every source detour | Pass | Three routeVisit steps reached the intended destination source |
| 16 | Every return route | Pass | Three routeReturn steps restored the exact trigger step/source position |
| 17 | Evidence-bank revisit and return | Pass | Eric confirmation revisit reached step 72 from step 75; return action restored the later position |
| 18 | Duplicate-evidence prevention | Pass | 35 unique stable bank IDs after completion and after repeated revisit/navigation |
| 19 | Reload at first, middle and final step | Pass | Stable IDs restored at first, middle and final steps without future evidence leakage or autoplay |
| 20 | Reload after classification revision | Pass | Original C and revised B + C state both restored |
| 21 | Reload after bank addition | Pass | Exact bank count and entry IDs restored |
| 22 | Backward navigation after later evidence | Pass | Future wrappers and bank entries hidden by cutoff projection |
| 23 | Forward navigation after returning earlier | Pass | Previously completed wrappers/bank entries restored from stable IDs |
| 24 | Spotlight on and off | Pass | Four masks when on; zero masks and no dark overlay when off |
| 25 | Wide-desktop layout | Pass | Fourteen visually inspected 2520×1512 Safari screenshots |
| 26 | Translation on and off | Pass | Native Chinese preference changed/persisted without changing English target identity |
| 27 | Keyboard navigation | Pass | ArrowLeft and ArrowRight moved exact adjacent stable steps; controls remained keyboard accessible |
| 28 | Browser console audit | Pass | No target, rendering, state, warning or error output |
| 29 | Rapid Previous/Next performance | Pass | Every active Stage 4 target is repositioned immediately to the same 220px desktop anchor; no smooth-scroll accumulation or off-screen target occurs |
| 30 | Regression and cumulative preservation of Stages 1–3 | Pass | Dedicated Part 1, Part 2 and Part 3 suites passed; direct entry to a later stage promotes all earlier completion IDs while preserving existing selections |
| 31 | Existing Stage 5 remains available | Pass | Direct entry promotes Stage 1–4 state by stable ID; no Stage 5 content was modified by this change |

## Performance observations

- The 114-step sequence and lookup maps are built once. Stable step/source/evidence/analysis maps make navigation and restoration constant-time.
- Exact phrase matching runs once at startup, caches selector + normalized phrase targets, and does not rescan the full document during navigation.
- Progressive projection toggles existing wrappers; it does not create duplicate wrappers while moving forward/backward.
- Evidence-bank rendering operates on the reached stable-ID set (35 entries at completion), with duplicate prevention before insertion.
- Event listeners are attached once. A full forward pass, reverse pass and rapid keyboard navigation remained responsive with no console errors.

## Known limitations and matching uncertainties

- No unresolved phrase ambiguity remains.
- Questionnaire bars do not print exact percentages; teaching uses reliable majority/comparative language only.
- Visual targets (three charts and artwork image) are selector-based because there is no authentic phrase to wrap.
- Stage 4 uses immediate deterministic focus at a 220px desktop anchor. The document advances only as needed to show the next active evidence, while the target stays fixed in the viewport and smooth-scroll accumulation is eliminated; other stages retain their established behavior.
- Part 4 does not persist a transient DOM node. It reconstructs targets from stable IDs and production data after reload.

## Screenshot inventory

1. `2018-part4-01-first-step.jpg` — First Stage 4 step.
2. `2018-part4-02-task-a-evidence.jpg` — Representative Task A evidence.
3. `2018-part4-03-task-c-evidence.jpg` — Representative Task C evidence.
4. `2018-part4-04-task-b-evidence.jpg` — Representative Task B evidence.
5. `2018-part4-05-rejected-information.jpg` — Rejected / obsolete information.
6. `2018-part4-06-source-detour.jpg` — Source detour.
7. `2018-part4-07-return-route.jpg` — Return route.
8. `2018-part4-08-update-confirmed.jpg` — Update / correction confirmed.
9. `2018-part4-09-evidence-bank-revisit.jpg` — Evidence-bank revisit with preserved later progress and return state.
10. `2018-part4-10-spotlight-view.jpg` — Spotlight view.
11. `2018-part4-11-non-spotlight-view.jpg` — Non-spotlight view.
12. `2018-part4-12-multi-task-source.jpg` — Multi-task source.
13. `2018-part4-13-classification-revision.jpg` — Part 2 classification revision.
14. `2018-part4-14-final-step.jpg` — Final Stage 4 step.

## Concise Part 5 plan (not implemented)

After approval, Part 5 should begin with a separate discovery/audit of the three authentic writing tasks and the completed evidence bank. It should define stable planning and sentence-analysis IDs, explicit evidence-to-draft provenance, task-specific tone/structure teaching, saved drafts and source revisit/return. It must preserve Parts 1–4, keep paper-specific model data separate from reusable writing logic, and withhold complete model responses until the pedagogical sequence explicitly reaches them. No Part 5 code or model answer has been added in this Part 4 change.
