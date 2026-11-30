# 2024 B2 Super Curation Part 5 implementation and QA report

Version: `2024-b2-stage5-v3-full-essay` · runtime revision: `stage5-v5-no-support-count`

## Teaching flow

Stage 5 displays the complete Task A, B or C essay from the first task overview onward. The 27 stable units remain only as walkthrough anchors: the current location is outlined, but no other sentence or paragraph is hidden. Each anchor uses three student-facing Traditional Chinese fields: 寫作功能、形式與語意、可遷移句型. The precision/limitation field, student-facing authority label/file banner and redundant per-sentence verified-source count have been removed. Each of the 48 source steps retains red evidence-bank ink, a bounded original Data File or podcast preview, navy exact-source ink and return to the same full-essay position.

Exact Stage 5 count: **127 freely accessible steps**.

## State and navigation

Stable state stores the current step/task, per-task cursor, visited/completed/bookmarked IDs, reached model units, source-return position, evidence filter and Stage 5 completion. Stage 5 also projects the saved Stage 1 task marks, Stage 2 classifications, Stage 3 notes/transcript progress and Stage 4 evidence marks without altering those records. A browser regression snapshots every Stage 1–4 progress field, completes Stage 5, reloads, and requires byte-equivalent restored values. Bank/source consumption ink is derived from the stable per-task cursor, so rewind remains deterministic.

## Files created or modified

- `paper3/2024-b2/super-curation-stage5-data.js` — 27 model units, 127 prompts, 48 exact source routes and stable full-essay anchors.
- `paper3/2024-b2/super-curation.js` — full-essay display, three-field guidance, prior-stage annotation projection, source-step consumption and bounded previews.
- `paper3/2024-b2/super-curation.css` — full-essay layout, pale-purple structure marks, red evidence-bank ink and navy exact-source ink.
- `paper3/2024-b2/index.html` — corrected cache version.
- `tools/test-2024-b2-super-curation-part5.mjs` — static data and removed-label/count audit.
- `tools/test-2024-b2-super-curation-part5-browser.cjs` — full-essay visibility, prior-stage restoration, removed-count absence, source ink/preview and 127-step navigation regression.
- This report, source mapping and content ledger.

No file under `paper3/2025-b2/` was modified.

## Test results

- Static Stage 5 audit: 127 unique steps; 27 units; 26/26 content points; 48 source routes.
- Browser Stage 5 regression: 1728×1117; every task opens with its complete essay visible; the removed authority/file, precision/limitation and verified-source-count labels are absent; Stage 1–4 annotations remain visible and their saved progress is unchanged after Stage 5 completion plus reload; all 127 steps run forward and reverse; all 48 source targets resolve; zero JavaScript console errors; zero missing local resources.
- The rejected interface strings and six rejected control families remain absent from the Stage 5 DOM.
- Source visits and returns, deterministic evidence-bank consumption, spotlight and terminal completion remain verified.

## Known limitations / uncertainty

- The interface explains sentence function and evidence use; it does not claim that using more complex grammar by itself earns a higher score.

## Readiness

- Local implementation and verification: complete.
- Production deployment: not performed; deployment was not requested.
