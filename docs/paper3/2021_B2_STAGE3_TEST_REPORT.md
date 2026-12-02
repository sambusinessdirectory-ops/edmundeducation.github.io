# 2021 B2 Stage 3 test report

## Manual audit

The implementation was rebuilt after a complete audit of both controlling references:

- Golden Manual: all 183 pages, with a 183-line per-page SHA-256 manifest.
- Full code-annotated reference: all 615 pages, with a 615-line per-page SHA-256 manifest.
- The annotated Stage 3 span (pages 41–197) was additionally rendered into seven contact sheets and visually inspected page by page.

The rebuilt contract includes the manual's single-player ownership model, 19 audited stops, continuous cue boundaries, six authentic note fields, bilingual movable/resizable transcript, copy-only rejection ink, follow behavior, full 0.5×–3× speed range, persistent stable state, responsive layout and reduced-motion handling.

## Automated result

Command:

`node --check dist/paper3/2021-b2/super-curation.js && node --test tests/*.test.cjs && git diff --check`

Result: all 36 tests passed; syntax and whitespace checks passed.

The suites verify:

1. Stage 1 To/From/Subject metadata remains red-struck and exactly one round stamp appears per task.
2. Every Stage 2 note-sheet subheading is decided from the Boss Letter only; `Tickets` remains excluded at Stage 2.
3. No shipped 2021 asset contains `你會先把這個分欄標去哪裏？`, `.curation-category-choice`, or `[data-task-choice]`; every active-stage step is visible and directly selectable from the start.
4. Stage 3 has 18 answer cues, one final stop, 144 one-sentence transcript-review steps and 166 total steps.
5. All 173 English transcript turns have one aligned professional Traditional Chinese translation.
6. The six authentic page-20 textareas are the only note surfaces.
7. Cue boundaries are continuous and remain correct at every supported speed from 0.5× through 3×.
8. Red rejection ink applies only to irrelevant English copy, never the speaker label or Chinese translation.
9. Transcript follow, drag/resize controls, four handles, full bilingual visibility without playback placeholders, pin visibility and persistence are present.
10. Generated notes use the required two-character typewriter transaction without overwriting learner text.
11. Reload migration preserves stable cue/note state without persisting raw audio time or falsely completing the expanded Stage 3.
12. Stage 3 completion keeps Stages 4 and 5 locked.

## Visible-browser result

The production build was exercised through the visible local UI with the actual recording:

- The cache-busted v5 controller loaded with no console errors.
- Zero unsupported classification prompts and zero classification-option controls were present.
- A fresh 0:00 state showed all 146 bilingual transcript turns and no `尚未播放` placeholders.
- Cue 1 played at 3×, stopped at the audited 1:20 meeting-relative endpoint, wrote the complete note and enabled progression.
- Seeking to the recording end immediately wrote all 18 cue notes; seeking back to 0:00 removed every generated note.
- Early greeting/repair lines were marked `不採用`; speaker names and Chinese translations remained clean.
- The transcript exposed 19 timeline pins, a Chinese toggle, follow toggle, fit/reset control and four resize handles.
- Stage 1–2 saved state migrated into the 166-step Stage 3 without exposing later stages.
- Non-spotlight desktop layout kept the dock, original note sheet, single player and transcript usable together.

## Release gate

Release is permitted only when the permanent hosted URL serves the same v5 asset set and the live UI repeats the full-step-menu, full-transcript, bidirectional-seek and no-console-error checks.
