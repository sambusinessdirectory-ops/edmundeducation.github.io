# 2019 B2 Stage 4 Reference Implementation Report

## Outcome

The former generic 1/420 filter explorer has been replaced by the complete 2025 Stage 4 interaction grammar adapted to authentic 2019 content. Stage 4 now begins after the Boss Letter and contains exactly 208 persisted Fact File teaching states, ordered by physical source page and canonical source ordinal from `2019-B2-U0091` through `2019-B2-U0303`.

The 208 count is source-derived from physical pages 5–11. Situation, Contents, the Boss Letter and Podcast remain owned by Stages 1–3 and are not repeated. No 2025 quotation, task content or decision has been copied into 2019.

## Implemented contract

- The original Data File is the primary centre surface; the left dock owns one atomic decision and the right rail owns three task-isolated evidence banks.
- Every step resolves to an exact native source target, including dynamic range targeting where overlapping static wrappers would be invalid HTML.
- Only `獨立寫入`, `合併寫入` and `只保留結論` may enter a bank, and transfer occurs automatically through Next.
- Duplicate prevention uses stable IDs and normalized quotation identity.
- Task 8/9/10 quick-jumps and the 208-option selector change the view without marking skipped steps complete.
- A direct jump cumulatively reveals every annotation through the selected cutoff while leaving completion and evidence-bank state untouched; rewinding hides only later annotations.
- Direct stage entry is cumulative without prerequisite click-through: Stage 2 projects Stage 1, Stage 3 projects Stages 1–2, Stage 4 projects Stages 1–3 and Stage 5 projects Stages 1–4. Source classification remains document-owned: FilmTalk is B+C, the continued interview is C, and Government Regulations is A, each stamped at its own heading. Stages 4–5 include all six completed Stage 3 authentic note fields as labelled read-only projection. Projection never advances saved cursors, heard cues, note/generated-note state, completion IDs or bank state.
- Stage 5 displays the complete bankable Stage 4 set (Task 8 = 18, Task 9 = 19, Task 10 = 26) as a labelled projection even from blank storage; it does not insert those IDs into the learner's saved bank.
- Non-inline annotations are positioned inside their owning Fact File page from translation-free text-node offsets and refresh after font, image or page-size changes. Large image/document targets use transparent edge outlines rather than page-sized colour fills; same-page navigation preserves manual scrolling and only a physical page transition realigns the reader.
- Previous and arbitrary rewind project source marks and bank visibility to the selected cutoff while preserving completion history.
- One retained cross-source route visits an exact 2019 document and returns to the exact Stage 4 unit; the eight Boss Letter routes remain in Stage 1.
- The final gate enters Stage 5 only after all 208 units are complete; otherwise it returns to the earliest missing step.
- Spotlight changes geometry only; source decision, bank, current unit and completion state remain identical.
- Every unit displays all four verbatim analysis fields from the canonical 2019 Markdown. Missing authority text fails closed instead of being replaced by generic filler.
- v8→v9 migration retains compatible Stage 1–5 progress and maps the Stage 4 cursor by stable unit ID, filtering only the 27 Boss Letter units removed from this chapter.

## Verified inventory

- Page counts: P05 50, P06 30, P07 35, P08 34, P09 30, P10 18, P11 11. Six canonical page fields are corrected at the routing layer while stable IDs and decisions remain unchanged.
- Complete-run bank totals: Task 8 = 18, Task 9 = 19, Task 10 = 26.
- Literal authority audit: 208/208 units and 832/832 analysis fields match the canonical Markdown exactly; zero fields are omitted.
- Static validation: 53/53 PASS.
- Focused Stage 4 browser suite: PASS across exact FilmTalk B+C / interview C / Regulations A source stamps, all 208 units, all four analysis fields per unit, exact native targets, page-owned overlay bounds, transparent large-target backgrounds, blank-state Stage 2–5 cumulative projection including all six read-only Stage 3 note fields, unchanged note/cue/completion state, complete Stage 5 evidence projection, same-page scroll preservation, next-page fixed alignment, desktop/mobile layouts, v8→v9 migration and zero console/resource errors.
- Full Chromium/Firefox regression: 76/76 PASS.
- Stage 1 regression: 10/10 PASS.
- Stage 2 regression: 15/15 PASS.
- Stage 3 regression: PASS for all 107 transcript/translation pairs, all six complete generated note fields, rewind/replay, learner-text preservation, legacy compressed-note migration and reached-cue sparse-save repair.
- Desktop and 390×844 mobile rendering, migration, reload, rewind, route/return, duplicate prevention and the complete 208-step inventory are covered.

## Certification boundary

Independent human visual sign-off remains a separate requirement and is not inferred from these machine results.
