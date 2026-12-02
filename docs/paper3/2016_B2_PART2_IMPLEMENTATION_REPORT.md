# 2016 DSE Paper 3 B2 Super Curation — Part 2 Implementation Report

## Outcome

Stage 2 (`資料分類`) is implemented as a 13-step source-heading classification pass. Stage 1 remains the original 57-step controller and retains its storage record, stable IDs, selective highlights, source routes, bookmarks, help drafts, spotlight state and completion state. Stages 3–5 remain locked.

## Architecture

- `super-curation-data.js` owns paper-specific data: the unchanged Stage 1 steps plus the 13 Stage 2 classification records.
- `super-curation.js` remains the completed Part 1 controller.
- `super-curation-stage2.js` is the additive Stage 2 controller. It reuses the established rail, dock, help dialog, task map, masks and navigation controls without copying 2025 content.
- `2016_B2_PART2_SOURCE_INVENTORY.md` records the full human-auditable source inventory.
- `2016_B2_PART2_SOURCE_MAPPING.md` is the stable-ID/DOM classification manifest.

## State and migration

- Existing Part 1 key remains `edmund-paper3-2016-b2-super-curation-stage1-v2` with version `2016-b2-super-curation-stage1-v2`.
- Part 2 uses `edmund-paper3-2016-b2-super-curation-stage1-v2-stage2-v1` with schema `1` and version `2016-b2-super-curation-stage2-v1`.
- The new record stores `migratedFrom: 2016-b2-super-curation-stage1-v2`.
- Stage 2 does not write to, replace or reshape Part 1 state. It reads Part 1 completion only as the entry gate.
- Stage 2 persists current stable ID, completed IDs, learner selections, uncertain/no-task status, revision-panel state, bookmarks, help drafts, spotlight, completion and active-stage re-entry.
- Initial tasks, possible later tasks and learner selections remain separate data. A later multi-task discovery never destroys the original provisional classification.

## Teaching and visual behavior

- Each active source receives one heading outline. Stage 2 does not create sentence marks and suppresses Stage 1 word fills while classification is active.
- Reached headings receive rounded-square A/B/C icons. `?` represents a genuinely uncertain title; `×` represents a confirmed non-A/B/C heading.
- Data File page headers receive 46×50 task-coloured stamps aggregated from reached headings. Page 9 keeps the news article and survey as separate stable sources while aggregating B+C at page level.
- The meeting minutes begin at C and may be revised to A+C. WhatsApp begins at B and may be revised to B+C.
- The listening-sheet title begins as uncertain. Museum directions and Dr Jones' Talk are explicit non-writing branches.
- `顯示讀後修正` reveals only category-level revision guidance; it does not disclose sentence evidence or model answers.
- Choice controls allow A/B/C combinations, `未能確定`, and `不屬 A/B/C`.

## Acceptance evidence

Static checks:

- `node tools/test-2016-b2-super-curation-part1.mjs`
- `node tools/test-2016-b2-super-curation-part2.mjs`

Browser checks:

- `node tools/e2e-2016-b2-super-curation-part1.mjs`
- `node tools/e2e-2016-b2-super-curation-part2.mjs`

Verified behavior:

1. Stage 1 regression: 57 stable steps, exact phrase targeting, forward/reverse navigation, routes, selective boss-letter highlighting, persistence and completion.
2. Stage 1 → Stage 2 gate: Stage 2 is disabled before completion and opens on the final Stage 1 action.
3. Stage 2 inventory: 13 unique IDs and 13 exact DOM targets.
4. Initial selection, learner revision, multi-task selection and explicit uncertain/no-task outcomes.
5. Rounded-square source icons and page stamps, including page-9 aggregation.
6. Previous, Next, unlocked jump list, stage rail, bookmark and help draft.
7. Spotlight on/off and active-heading focus.
8. Reload persistence and completed Stage 2 re-entry.
9. Stage 3–5 remain disabled and no later evidence or answers are revealed.
10. Browser console/page errors: zero.

Generated screenshots and browser reports are under `test-results/2016-b2-part1/` and `test-results/2016-b2-part2/`.
