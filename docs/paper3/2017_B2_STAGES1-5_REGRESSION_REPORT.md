# 2017 B2 · Stages 1–5 regression report

## Scope

The Stage 5 addition is isolated from the existing Stage 1–4 state. The Stage 4 Type 6 correction is also covered: all **112/112** authority Type 6 items (62 Data File + 50 recording) have resolved strike targets, but each strike appears only when its canonical step is reached. Rewind removes later rejection strikes together with later progressive notes and accepted source marks.

## Required commands

| Command | Coverage |
|---|---|
| `node tools/test-2017-b2-super-curation-part1.mjs` | Stage 1 task instructions and state |
| `node tools/test-2017-b2-super-curation-part2.mjs` | Stage 2 source classification and state |
| `node tools/test-2017-b2-super-curation-part2-browser.cjs` | Stage 2 browser behavior |
| `node tools/paper3/check-2017-b2-stage3.mjs` | Stage 3 cue/transcript/audio authority |
| `node tools/paper3/test-2017-b2-stage3-v2-browser.cjs` | Stage 3 seek, rewind, pause and bilingual highlight alignment |
| `node tools/paper3/check-2017-b2-stage4.mjs` | Stage 4 424-unit authority and mapping |
| `node tools/paper3/test-2017-b2-stage4-browser.cjs` | Stage 4 traversal, exact inline marks, 112 Type 6 strikes and Stage 5 handoff |
| `node tools/test-2017-b2-super-curation-part5.mjs` | Stage 5 static authority |
| `node tools/paper3/test-2017-b2-stage5-browser.cjs` | Stage 5 151-step browser, 53 automatic source visits/returns, bridge, persistence and 20 screenshots |
| `node tools/paper3/test-2017-b2-stages1-5-journey.cjs` | One uninterrupted same-page journey through 44/16/20/240/151 stable steps |

## Invariants

- Existing Stage 1–4 storage and completion state are neither renamed nor cleared.
- Stage 5 uses `edmund-paper3-2017-b2-writing-v1` and never writes a model to native answer fields.
- Stage 4 continues to omit the first 78 duplicated prerequisite steps.
- Stage 3 fast-forward restores notes; rewind removes later notes; pause and bilingual highlight alignment remain authoritative.
- Stage 4 resolves all 112 Type 6 targets while revealing red strikes progressively; step 2 and rewind do not expose later rejection answers.
- A jump to Stage 4 step 240/240 does not imply completion: the top bar is derived from stable completed IDs (the reported 68-completed state now shows `68/240 已完成` and 171 remaining).
- Stage 5 shows its saved progress (for example, `0/151`) instead of `尚未實作`; clicking it from any earlier state marks Stages 1–4 complete and opens the writing flow at step 1/151.
- The user-removed task-brief, content-plan and fact/tone-check screens remain absent for Tasks A, B and C; the retained independent draft does not lock navigation.
- Stage 5 shows the complete Task A/B/C essays during Traditional-Chinese sentence/heading analysis.
- The left dock owns the active sentence explanation, while the right bank preserves independent Task A/B/C red-use state and source inspection uses a movable/resizable floating preview with a navy use line.
- Submission remains explicit and task-separated; no automatic submission occurs.
- Legacy Stage 5 plans and drafts remain preserved and are restored into the active Golden Manual controls.
- A separate uninterrupted journey completes Stages 1–5 in one page session with no reload after the fresh start.

## Release decision

The local implementation is suitable for teacher review. Student pilot and production remain conditional as stated in `2017_B2_STAGE5_IMPLEMENTATION_AND_QA_REPORT.md`. No production deployment is authorised or performed.
