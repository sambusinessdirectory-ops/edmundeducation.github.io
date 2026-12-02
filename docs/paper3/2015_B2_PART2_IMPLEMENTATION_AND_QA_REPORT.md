# 2015 DSE Paper 3 B2 — Part 2 implementation and QA report

## Delivered scope

This release adds Part 2 / Stage 2 Data Categorization to the completed 54-step Part 1 lesson. It classifies 12 authentic 2015 source units: eight post-instruction documents and four native listening-note headings. Stage 3 Podcast, Stage 4 sentence-level evidence extraction and Stage 5 Writing remain visible but locked.

Part 1 source text, stable IDs and teaching order remain intact. The MyFace route retains the user-approved split: “You could have a look at the Bubblegum MyFace page that we set up” is a green source hint; “select the items…” remains the blue Task A requirement.

## Source and category contract

- Eight source documents are categorized independently, including both documents on Data File page 9.
- The authentic page 3 note sheet remains mounted; each of its four printed headings has its own stable categorization step.
- No synthetic note sheet, merged heading or invented field is used.
- Initial labels are provisional. The learner may select A, B, C, multiple tasks, or “暫未分類／不屬三項任務”.
- The Skype chat demonstrates later B+C use without replacing its initial B label.
- Performance at Atlantic Plaza and Rules about interviews with band demonstrate uncertainty followed by justified exclusion from A/B/C.
- Explanations stop at document-level routes and possible revisions; no detailed answer evidence is extracted.
- The complete reviewed inventory is `docs/paper3/2015_B2_PART2_SOURCE_INVENTORY.md`.

## Interaction and state contract

- Stage 1 and Stage 2 are both accessible immediately; Part 1 completion is not a prerequisite for opening Part 2.
- Every implemented step is directly selectable from its stage dropdown, regardless of earlier completion. Stage 1 remains revisitable and returning to Stage 2 resumes its saved stable step ID.
- Stage 2 retains the complete Stage 1 boss-letter annotation layer: exact-phrase colours, numbered requirements and the paragraph-level A/B/C marks remain visible even when Stage 1 is still incomplete.
- Stage 2 has its own completed IDs, bookmarks, current selections, immutable original provisional choices, completion flag and current step while sharing the existing spotlight and local help-draft preferences.
- Schema 2 restores schema 1 saves without losing Part 1 progress.
- A/B/C and uncertain stamps project beside the authentic document or note heading. Future Stage 2 stamps disappear on rewind and return when reached again.
- The complete Skype conference/podcast sheet carries an additional upper-left A+B stamp pair because the recording supports both tasks; the four printed subheading stamps remain independently projected.
- Stage 1 route stamps are suppressed during Stage 2 to avoid duplicate letters, then restored when the learner returns to Stage 1.
- The active source heading is centered deterministically before spotlight geometry is projected.
- Stage 3–5 controls remain disabled after Stage 2 completion.

## Files created or modified

- `paper3/2015-b2/index.html` — loads the isolated Stage 2 manifest before the controller and cache-busts the release.
- `paper3/2015-b2/super-curation-stage2-data.js` — 12 stable 2015 document/note-heading records, metadata, Part 1 references, provisional tasks and possible revisions.
- `paper3/2015-b2/super-curation.js` — schema migration, two-stage navigation, saved categories, native stamps, completion/re-entry and deterministic source focus.
- `paper3/2015-b2/super-curation.css` — Stage 2 category controls, multi-task/uncertain stamps and responsive states.
- `docs/paper3/2015_B2_PART2_SOURCE_INVENTORY.md` — required source inventory and mapping.
- `docs/paper3/2015_B2_PART2_SOURCE_MAPPING.md` — step-to-page/title/DOM/category/reason/code-line ledger.
- `tools/test-2015-b2-super-curation-part2.mjs` — exhaustive Stage 2 learner-path test.
- `tools/diagnose-2015-b2-curation.mjs` — focused runtime/focus diagnostic.
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json` — updated release evidence.

## Reference inspection

- The 2025 implementation’s `categoryPages`, `noteSheetMarks`, category checkboxes, provisional/final explanation and stamp projection were inspected.
- Golden Manual v8.2 was inspected through its bundled PDF runtime. Page 56 supplies the provisional Stage 2 model; page 127 supplies page-stamp/cross-task behavior; pages 152–154 require authentic per-heading note-sheet binding.
- The supplied 2015 native reader and `2015_B2_Fact_Line_Deep_Analysis.md` established the 2015-only source titles, task routes and uncertainty decisions.
- The previously supplied full/Stage-2 2025 annotated PDF was no longer present at its stated output path during this implementation; the directory contained only `.DS_Store`. No content was invented to fill that gap.

## Automated verification

Both browser suites ran against the local HTTP preview with bundled Playwright.

Part 1 result: PASS — 54 steps, exact targets, green MyFace hint/blue requirement split, seven routes, help, bookmarks, reloads, spotlight, reverse navigation and six wide screenshots.

Part 2 result: PASS — unrestricted fresh entry before Part 1 completion; direct access to every Stage 1 and Stage 2 dropdown step; complete boss-letter Stage 1 annotations retained in Stage 2; upper-left podcast A+B document stamps plus independent note-heading stamps; 12 unique native units; two separate page 9 targets; four separate note headings; A/B/C defaults; B+C saved selection with its original provisional B choice retained for future revision; uncertainty; forward and full reverse navigation; beginning/middle/end reload; Stage 1 return/Stage 2 resume; spotlight persistence; native target visibility; no duplicate Stage 1 route stamps; Stage 3 lock; zero target-audit or browser-console errors.

Syntax checks passed for the Part 1 data, Part 2 data and controller.

## Visual QA

Ten 2520 × 1512 screenshots were generated and visually reviewed:

1. `2015-b2-stage2-boss-letter-annotations.png` — complete green/blue/yellow/pink boss-letter annotations retained in Stage 2;
2. `2015-b2-stage2-podcast-ab-document-stamps.png` — upper-left A+B stamps on the complete podcast sheet, alongside the independent note-heading stamp;
3. `2015-b2-free-navigation-stage2-before-part1.png` — Stage 2 active from fresh state while Stage 1 remains 0/54;
4. `2015-b2-part2-01-first-document-wide.png` — Stage 2 entry and Task A supplier page;
5. `2015-b2-part2-02-task-a-wide.png` — MyFace Task A classification;
6. `2015-b2-part2-03-task-b-wide.png` — Anca Ma Task B classification;
7. `2015-b2-part2-04-task-c-wide.png` — Gossip Week Task C classification;
8. `2015-b2-part2-05-multi-task-wide.png` — saved B+C Skype chat classification;
9. `2015-b2-part2-06-uncertain-wide.png` — uncertain Performance note heading on the native sheet;
10. `2015-b2-part2-07-final-wide.png` — 12/12 completion with Stage 3–5 still locked.

The review caught and repaired four issues before sign-off: native CSS smooth scrolling delayed the active source beyond the captured viewport; Stage 1 plus Stage 2 produced duplicate route stamps; Stage 2 initially hid the boss-letter annotation layer; and the podcast classification existed only at subheading level. Final screenshots show centered authentic targets, retained boss-letter annotations, a single progressive category-stamp layer and the additional podcast A+B document stamps.

## Release boundary

Implemented: 2015 B2 Part 1 and Part 2 only.

Not implemented: Stage 3 Podcast, Stage 4 Data File sentence evidence, Stage 5 Writing, model answers, automatic grading, or changes to the 2025 lesson.

## Concise Part 3 plan (not implemented)

1. Audit the authentic 2015 recording, transcript and all four native page 3 note fields; create a cue-to-field manifest with stable IDs, exact times and correction/update semantics.
2. Extend saved state with a separate Stage 3 schema that preserves Part 1 and Part 2 choices, learner-authored note text, reached cue state and safe backward-seek behavior.
3. Bind the accepted player/transcript interaction to the existing native textareas—no synthetic worksheet—and project only reached cues, notes and task/noise marks.
4. Test every cue destination, pause/seek/replay, learner interruption, reload, return from Stage 2, spotlight/non-spotlight, wide layout and Stage 4 lock before requesting review.
