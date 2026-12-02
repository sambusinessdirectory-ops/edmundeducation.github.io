# 2021 B2 Stages 1–5 regression report

## Scope

The regression pass covers the original document reader, Stage 1 boss-letter analysis, Stage 2 source classification, Stage 3 listening, Stage 4 close reading and the new Stage 5 writing workshop.

## Automated result

All **108** repository contract tests passed. Existing Stage 1–4 contracts were retained and updated only where the intended Stage 4-to-Stage 5 handoff and cache version changed.

## Preserved behavior

- Stage 1 retains one task stamp per task and boss-letter-only task determination.
- Stage 2 retains source classification and stable task/category routes.
- Stage 3 retains 166 stable listening steps, visible transcript lines, seek synchronization, cue stops and backward removal of projected notes.
- Stage 4 retains close-reading evidence, evidence-bank state and exact source navigation.
- All prior stage IDs remain stable; Stage 5 fields are additive.
- Stage 5 source inspection cannot mutate Stage 3/4 completion state.
- Existing local Stage 1–4 progress is preserved when Stage 5 navigation resets to its new five-step sequence.

## Loader and asset result

The native facsimile loader now loads Stage 5 CSS and data before the controller, using cache key `20261130-stage5-v1`. The 2021 B2 index requests the same version. Source-audit count is zero after load.

## Release boundary

This pass is a local implementation and QA handoff. It does not publish or deploy the site. Production release remains a separate decision.
