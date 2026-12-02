# 2016 B2 Super Curation — Stage 5 Implementation Report

Version: `2016-b2-super-curation-stage5-v3-unified-journey`  
Baseline: `d434c49d800bb289b031609f696e857373128648`  
Status: completed and approved for production publication on 2 December 2026.

## Delivered

- Full Task A/B/C model essays remain visible in the centre while the current sentence or heading is outlined.
- Supplied models are verbatim: 35 stable units, 49 explicit source visits and 49 paired returns (133 stable steps).
- Stage 5 is one continuous Task A → Task B → Task C journey with one cursor, one global counter, one 133-option selector and one saved position. The task-local tabs and three independent progress states have been removed.
- Five analysis angles are mostly Traditional Chinese: function, form/meaning, reader effect, transferable pattern, and precision/limits.
- Task content uses A/B/C colours; syntax uses pale purple; evidence-bank rows already used by the current model are red-lined and explicitly labelled as used rather than rejected.
- Every mapped source visit opens the original page automatically, scrolls the inner document directly to the exact original phrase or Stage 3 note, applies a visible navy strike/focus treatment, and red-lines the matching evidence-bank row. Next closes the preview and returns to the same model sentence; multiple sources receive separate visit/return cycles and source-free units do not open a preview.
- Source preview is bounded, movable, resizable, avoids the current model sentence where space permits, remembers its geometry and supports reduced motion. Manual re-open remains available after the required automatic visit.
- Existing Question-Answer Book textareas are reused; there is no duplicate Stage 5 draft box.
- Every stage is freely accessible. Direct entry to any later stage projects prior annotations without replay, and native answers persist across stage switches and reloads.
- Fanling evidence is no longer treated as one red block: optional village human-impact content is yellow, context is pale green, guidance is green, and unrelated biography remains red-struck.

## Verification

- Stage 5 static contract: PASS — one 133-step A→B→C journey; 35 exact units; 49 source visits/returns; no task-local cursor or task tabs; all source IDs resolve.
- Stage 5 browser acceptance: PASS — all 133 steps traversed as one route; boundaries are A 1–37, B 38–77 and C 78–133; all 49 previews open automatically, scroll the struck original text/note into the visible preview area and mark it exactly; all returns close correctly; schema-v1 and task-local schema-v2 migration, desktop and 390 px mobile pass with no console errors or missing assets.
- Stage 4 static contract: PASS — 235 records; 42 bank entries.
- Stage 4 browser regression: PASS — cumulative Stages 1–3, free Stage 5 access, all 235 targets, Fanling colour split.
- Stage 3 static contract: PASS.
- Stage 3 browser regression: PASS in Chromium and Firefox.
- The user's pre-existing untracked Stage 1–2 harnesses were not modified; their stale cache-version assertion is superseded by the tracked Stage 4 cumulative regression, which verifies direct Stage 2/3/4 inheritance.

## Readiness

- Teacher review: ready.
- Student pilot: ready after teacher confirmation of the supplied model essays and optional Fanling evidence selection.
- Production deployment: approved and included in the completed 2016 B2 release.
