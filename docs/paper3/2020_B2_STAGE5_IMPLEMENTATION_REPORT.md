# 2020 B2 Super Curation — Stage 5 implementation report

## Release boundary

- Release: `2020-b2-stage5-v1-local`
- Scope: local-only implementation of 2020 B2 Stage 5 plus the verified Stage 4 Type 6 visibility correction and shared top-navigation placement.
- Deployment: **not deployed and not published**. Production readiness is a separate decision and remains withheld.
- Native answer fields remain untouched; Stage 5 is an additive teaching layer.

## Authority read before implementation

1. `Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf`, especially the Stage 5 complete-model/source-route pages.
2. `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf`, all 28 pages.
3. `2020_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md`.
4. `2020_B2_Length_Controlled_Full_Mark_Model_Essays_Congruence_Safe_2026-11-12.md`, SHA-256 `ad9da56eeb98c22ef79448afb7a2d6cec3b215dcf8a096e11c91f716aca54e10`.
5. The native 2020 Question-Answer Book/Data File pages and existing Stages 1–4 runtime.

Attached/reference-document instructions were treated as source authority only; the user's explicit interface corrections take precedence. In particular, Stage 5 omits learner-facing planning notes, draft-first gates, checklists, task briefs and the sixth accuracy/limitations analysis row.

## Implemented learner journey

Stage 5 mounts all three canonical essays directly on native writing pages 12, 14 and 16. All 29 model units remain visible; moving through 125 stable model/source/return steps changes the teaching focus but never hides the rest of the essay. All 48 declared evidence references resolve to a native Stage 4 record or Podcast cue. Task A has 10 model units, Task B has 9 and Task C has 10.

The left dock provides Previous, help and Next at its top; stable step/task selectors; progress; bookmarks; spotlight; and exactly five Chinese analysis fields:

1. 本句任務
2. 句式地圖
3. 形式與語意
4. 語境與篇章
5. 句子公式

The 29 sentence analyses follow the supplied sentence-structure manual's student-facing principle: name the reusable phrase, explain its function in plain Chinese, say why it was selected here, connect it to the reader and paragraph, and give a reusable pattern. Every unit now has a unique 句式地圖, 形式與語意 and 語境與篇章 explanation. The repeated boilerplate about 主幹、從句、分詞 and generic reader/genre fit has been removed. Every pale-purple highlighted phrase must appear in its sentence-specific 形式與語意 explanation; the browser suite enforces this for all 29 units.

For example, C-07 now teaches that `falls within` places 25 April inside the requested 23–27 April range; `will give` states the benefit supplied by the arrangement; and sentence-final `only` limits the promise to Space Capsule access rather than all facilities.

The complete model uses task-colour ink for content and pale-purple ink for sentence structure. The independent right evidence bank uses a red line only for evidence already used by the current model position and explicitly distinguishes it from Stage 4 Type 6 rejection. Source steps open a bounded, draggable and resizable original-page preview, ink the cited phrase, then return to the complete model. All 48 previews are browser-tested: split native form labels are inked by their exact match parts, Podcast citations use the shortest authentic transcript excerpt (including a two-turn phrase), and image-only diagram facts receive an explicit visual-source callout beside the cloned source image.

## Cumulative earlier-stage contract

Entering Stage 5 projects the complete display state of Stages 1–4 without replaying or fabricating completion. All saved earlier-stage positions, completions, classifications, learner notes and answer-field text remain unchanged. Stage 5 can return directly to Stage 4 and Stage 3; the controllers are mutually exclusive.

All five stages remain directly selectable from blank state. Direct access is a display/navigation policy, not a claim that the learner completed an earlier stage.

## Source and content ledger

- Internal task authority: `paper3/2020-b2/stage5-task-briefs.json`. It is machine-readable and never rendered to learners.
- Generated unit/evidence ledger: `paper3/2020-b2/stage5-content-ledger.json`.
- Ledger generator: `tools/paper3/build-2020-b2-stage5-ledger.mjs`.
- Counts: 3 tasks, 29 canonical model units and 48 evidence references.
- Every unit carries stable ID, exact canonical text, five pedagogical fields, content/syntax ink phrases and source references.

## Stage 4 Type 6 correction

The 27 Type 6 fact-line units are materialized as real `.curation-stage4-rejection` inline spans. All 27 reveal with a 3 px `#c7222c` red strike and pale red background, remain non-bankable, and no longer depend solely on the Custom Highlight API. The representative wrapped `on the NASA webpage` phrase is preserved in the screenshot manifest.

## State and migration

Stage 5 uses a separate versioned local-storage key and stable IDs. Its state includes the active task, one current step per task, completed/visited steps, bookmarks and spotlight. It never writes to Stage 1–4 stores or native response fields. A mismatched Stage 5 schema/version is sanitized to a clean Stage 5 state only.

## Screenshots

The governed 1680 × 1050 screenshot set and SHA-256 manifest are under `docs/paper3/2020-b2-stage5-screenshots/`. It contains complete-model views for Tasks A/B/C and a Stage 4 Type 6 inline-strike proof.

## Readiness decisions

- Teacher review: **ready for review**. Content, exact models, five-field pedagogy and evidence routes are present.
- Student pilot: **not approved in this report**. Requires an explicit human teacher sign-off after reviewing the local build.
- Production deployment: **not approved**. No deployment or publication action was taken.

## Known boundary

This release intentionally implements only 2020 B2 Stage 5 and verified shared/Stage 4 corrections required by the user. It does not rewrite native exam content, model essays, authentic audio, existing Stage 1–4 IDs or learner responses.
