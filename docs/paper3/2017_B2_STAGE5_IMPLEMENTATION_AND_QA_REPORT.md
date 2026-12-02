# 2017 B2 Stage 5 · Implementation and QA report

## Decision

Stage 5 retains the complete essays, source tracing, learner drafting, revision and explicit submission. Its 31 Traditional-Chinese sentence/heading lessons now follow the function-first method in `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf`: each lesson presents the sentence task, a compact sentence map, form and meaning, discourse context and reader effect. The former “可遷移”, “限制” and “寫作提示” rows are not rendered. Per the user’s correction, Tasks A, B and C no longer contain task-brief, content-plan or fact/tone-check screens. Model text is never copied into a learner field.

## Authority and model status

- Models: `docs/paper3/2017_B2_Full_Marks_Target_Model_Essays.md`; supplied teacher-created examination-ready practice, retained at SHA-256 `4306a766e7996fda13b20386db5e2eae8a18dac8438a92a4d60e8af3fc5596ef`, not official HKEAA answers. The static audit proves the Task 8–10 runtime text matches this authority.
- Evidence: `2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md` reconciled to the verified Stage 4 ledger and exact source targets.
- Governing standard: `Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf`; its Stage 5 preparation, benchmark, atomic-unit, evidence-state, persistence, accessibility and release requirements are applied.
- Sentence-pedagogy authority: `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf`; its function-first, contextual bilingual method is adapted to the 2017 paper without copying its unrelated Wellness Month examples.
- Original paper: `paper3/2017-b2/index.html` and its native Task 8/9/10 response fields.
## Architecture

- Authority: `paper3/2017-b2/super-curation-stage5-data.js`.
- Runtime: `paper3/2017-b2/super-curation-stage5.js`.
- Presentation: `paper3/2017-b2/super-curation-stage5.css`.
- Storage: `edmund-paper3-2017-b2-writing-v1`, schema 4; drafts, task/model positions, evidence-use projection, bookmarks, spotlight, translation preference and floating-preview geometry are sanitized independently of Stages 1–4. Legacy plans/checks are retained only for safe migration and are not rendered.
- Bridge: Task A → Task 8 / fields 12–13; Task B → Task 9 / fields 14–15; Task C → Task 10 / fields 16–17. Bridge routes are `/paper3/2017-b2/?curation=1&stage=writing&task=A|B|C`.
- Task A/B/C flow: independent draft → complete essay → five-part sentence/heading lesson (with full essay retained) → revision → explicit submission view.

Final browser verification is run against both the canonical development preview and the permanent local mirror before handoff.

## Test matrix

| # | Category | Result |
|---:|---|---|
| 1 | opening Stage 5 completes Stages 1–4 and starts the 151-step flow | PASS |
| 2 | all Stage 5 steps remain directly accessible without completion gates | PASS |
| 3 | Task A, B and C task-brief, content-plan and fact/tone-check screens are absent | PASS |
| 4 | Task A full essay opens after preparation | PASS |
| 5 | Task A keeps the full essay visible while the dock owns sentence teaching | PASS |
| 6 | Next enters an explicit source step and automatically opens the floating preview | PASS |
| 7 | Next closes the preview and returns to the exact model sentence | PASS |
| 8 | Task B full essay appears | PASS |
| 9 | Task C full essay appears | PASS |
| 10 | every model evidence source/return route (53) | PASS |
| 11 | completed red evidence state persists independently for Tasks A and B | PASS |
| 12 | source preview supports keyboard moving and four-corner resizing | PASS |
| 13 | spotlight focuses the selected sentence while retaining the full essay | PASS |
| 14 | non-spotlight preserves the full essay and navigation | PASS |
| 15 | reload restores first, middle and final model positions | PASS |
| 16 | submission bridge reads three separate answer-book fields and never auto-submits | PASS |
| 17 | empty submission is rejected without a request | PASS |
| 18 | legacy state migration preserves learner plan and draft | PASS |
| 19 | storage failure is detected and reported | PASS |
| 20 | all 151 Stage 5 steps traverse in order | PASS |
| 21 | completed Task A, B and C evidence banks are fully red | PASS |
| 22 | all 151 Stage 5 steps traverse in reverse | PASS |
| 23 | full red evidence state survives rewind for Tasks A, B and C | PASS |
| 24 | keyboard previous/next navigation | PASS |
| 25 | final step marks the complete five-stage sequence | PASS |
| 26 | wide desktop layout and keyboard-accessible task buttons | PASS |
| 27 | responsive layouts keep the current sentence visible at 1100, 768, 390 and 200% zoom-equivalent width | PASS |
| 28 | browser console has no Stage 5 state, bridge or rendering errors | PASS |
| 29 | Static authority: 151 steps / 31 units / 53 source visits / 53 returns / 27 content points | PASS |
| 30 | JavaScript syntax for Stage 5 authority and runtime | PASS |
| 31 | Floating model-source previews preserve essay position | PASS (53 routes) |
| 32 | Visual review at wide desktop, 1100, 768, 390 and 200% zoom-equivalent widths | PASS (20 screenshots) |
| 33 | Stage 1–4 cumulative state remains visible on Stage 5 entry | PASS |
| 34 | Type 6 exclusions cannot enter Stage 5 evidence or model guidance | PASS |
| 35 | No production deployment or publication action | PASS |
| 36 | Stage 5 progress bar opens at step 1/151 and never shows the obsolete unavailable label | PASS |
| 37 | Final-position jump with 68 completed Stage 4 steps reports 68/240 and 171 remaining; it cannot masquerade as Stage 4 completion | PASS |
| 38 | One uninterrupted same-page Stage 1→5 run completes 44/16/20/240/151 stable steps with no post-start reload | PASS |

| 39 | All 31 sentence/heading units contain the five retained pedagogical fields; no rendered “可遷移”, “限制” or “寫作提示” row remains | PASS |

## Screenshot evidence

| # | File | Reviewed state |
|---:|---|---|
| 1 | `tmp/2017-b2-stage5-screenshots/01-first-stage5-step.png` | reviewed |
| 2 | `tmp/2017-b2-stage5-screenshots/02-task-a-draft.png` | reviewed |
| 3 | `tmp/2017-b2-stage5-screenshots/03-task-a-full-essay.png` | reviewed |
| 4 | `tmp/2017-b2-stage5-screenshots/04-task-a-sentence-analysis.png` | reviewed |
| 5 | `tmp/2017-b2-stage5-screenshots/05-source-reference-visit.png` | reviewed |
| 6 | `tmp/2017-b2-stage5-screenshots/06-return-from-source.png` | reviewed |
| 7 | `tmp/2017-b2-stage5-screenshots/07-task-b-draft.png` | reviewed |
| 8 | `tmp/2017-b2-stage5-screenshots/08-task-b-full-essay.png` | reviewed |
| 9 | `tmp/2017-b2-stage5-screenshots/09-task-b-sentence-analysis.png` | reviewed |
| 10 | `tmp/2017-b2-stage5-screenshots/10-task-c-draft.png` | reviewed |
| 11 | `tmp/2017-b2-stage5-screenshots/11-task-c-full-essay.png` | reviewed |
| 12 | `tmp/2017-b2-stage5-screenshots/12-task-c-format-analysis.png` | reviewed |
| 13 | `tmp/2017-b2-stage5-screenshots/13-spotlight.png` | reviewed |
| 14 | `tmp/2017-b2-stage5-screenshots/14-non-spotlight.png` | reviewed |
| 15 | `tmp/2017-b2-stage5-screenshots/15-submission-bridge.png` | reviewed |
| 16 | `tmp/2017-b2-stage5-screenshots/16-final-stage5-step.png` | reviewed |
| 17 | `tmp/2017-b2-stage5-screenshots/17-responsive-1100.png` | reviewed |
| 18 | `tmp/2017-b2-stage5-screenshots/18-responsive-768.png` | reviewed |
| 19 | `tmp/2017-b2-stage5-screenshots/19-responsive-390.png` | reviewed |
| 20 | `tmp/2017-b2-stage5-screenshots/20-zoom-200-equivalent.png` | reviewed |

Manual visual inspection on 1 December 2026 confirmed readable full essays for Tasks A/B/C, stable dock controls, legible Traditional-Chinese analysis in the dock, task-colour content keywords, pale-purple structure marks, persistent three-task evidence cards, red used-evidence strokes, navy source-use strokes in a floating preview, correct spotlight masking, usable submission controls and a coherent final-completion state.

## Known limitations

- The authenticated external Writing Submission service was not called. The local bridge mapping, separation and no-auto-submit behavior were tested; a real account submission remains outside this local-only task.
- The supplied practice models remain non-official HKEAA answers; the user has approved them as the benchmark for this local implementation.
- No production publish or deploy was performed.

## Readiness

| Gate | Decision | Reason |
|---|---|---|
| Teacher review | READY | Complete paper-specific briefs, evidence ledger, models, Chinese-led guides, traceability and screenshots are available. |
| Student pilot | CONDITIONAL | Use a pilot submission account before testing authenticated external submission. |
| Production | NOT READY | External authenticated submission is unverified and deployment was not authorised. |
