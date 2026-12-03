# 2023 B2 Stage 4 implementation and QA

Status: **UNCERTIFIED**

Native-reader review: **NOT RUN**

Student-without-marking-scheme review: **NOT RUN**

Project-owner approval: **NOT RUN**

## Scope and authority

This release preserves the approved 2023 B2 Stage 4 Data File / Fact File curation for printed pages 5–10 and corrects the shared presentation shell: all 18 original pages remain in one continuous reader, while each later stage visibly carries forward every earlier teaching layer. Stages 1–4 remain directly available; Stage 5 remains locked.

Provenance inventory:

| Source | Role | Provenance |
| --- | --- | --- |
| Original 2023 B2 Data File pages 5–10 and their reconstructed native pages | Candidate-visible source surface and reading order | authentic candidate-visible source |
| Golden Manual v8.2 | Process, schema, whole-source boundary and completion-gate authority | project manual |
| `2023_B2_Paper3_Complete_Clause_by_Clause_and_Visual_Deep_Analysis_V1.0_2026-12-02.md` | 428 clause/fragment/visual analyses and approved learner explanations | project-supplied third-party analysis; not represented as official |
| Official recording/tapescript and official marking information already in the project | Corroboration only | official; not used as the learner-facing reason |
| 2025 full and Stage 4 code-annotated no-spotlight PDFs | Interaction and layout model | project reference, not 2023 evidence |

No missing candidate-visible page was identified inside the approved Stage 4 boundary. Situation, contents, task email, note-taking sheet, Podcast, Boss Letter and Question-Answer Book remain outside this Stage 4 source inventory.

## Complete source-unit reconciliation

Golden Manual v8.2 requires one learner-facing Next step per reviewed whole grammatical sentence, standalone heading, label or metadata field. The corrected runtime contains exactly **219** learner-facing units:

| Source ID | Page | Document | Learner steps | Preserved clause/visual analyses |
| --- | ---: | --- | ---: | ---: |
| `data-file-page-5` | 5 | *Big Cheese Celebrity Food Gossip* article | 28 | 62 |
| `data-file-page-6` | 6 | Promotional-video storyboard and Dante Cruz’s comments | 21 | 40 |
| `data-file-page-7` | 7 | William Puddle / Archie Li chat | 46 | 71 |
| `data-file-page-8` | 8 | Dante Cruz’s all-staff email | 27 | 61 |
| `data-file-page-9` | 9 | Corporate Training Intranet | 47 | 90 |
| `data-file-page-10` | 10 | Participant reviews | 50 | 104 |
| **Total** |  |  | **219** | **428** |

The former 428-step runtime incorrectly promoted each clause fragment and visual observation to a separate Next step. The corrected design keeps every reviewed whole source unit intact while retaining the supplied sub-analysis inside its four learner prompts.

Exactly 424 analyses are displayed inside their whole-source unit. Four page-10 publication-acknowledgement fragments are retained in the ledger as documented administrative exclusions under `p10-u50`; they are not promoted beyond the manual’s reviewed 50 page-10 units.

## Learner-facing schema

Every one of the 219 units has:

- the exact whole-source excerpt;
- a Traditional Chinese translation;
- exactly one primary Type 1–6 classification;
- exactly one approved answer status;
- exactly the four approved prompts;
- all related clause/fragment explanations and visual relationships;
- stable `pN-uN` identity and source-order position.

Primary type totals are Type 1 `14`, Type 2 `18`, Type 3 `10`, Type 4 `10`, Type 5 `121`, and Type 6 `46`.

Answer-status totals are `不寫入答案 88`, `只作指路 33`, `只保留結論 10`, `只控制語氣／格式 14`, `只用來判斷證據狀態 27`, `合併寫入 43`, and `獨立寫入 4`.

All 46 Type 6 units remain visible and explicitly rejected; none is silently deleted. Confirmation and later evidence continue to control status. The Dante delivery-company clue remains a visible detour to the later all-staff email and returns to the original storyboard line.

Fourteen visual analyses remain attached to the relevant whole-source units through explicit selectors. This includes the flood photograph, storyboard pictures and sequence, chat/email hierarchy, course icons/layout, emoticons, and review-table structure.

## State migration and cumulative stages

The new primary IDs are `p5-u1` through `p10-u50`. Every former 428-fragment ID remains a legacy alias for position and bookmark migration.

Completion migration is stricter: a corrected whole-source unit is marked complete from an old 428-fragment save only when all of that unit’s displayed component analyses were complete. This preserves valid work without falsely marking a partly viewed sentence complete. Existing 219-unit IDs are preserved directly.

Stages 1–3, Podcast cue state, note fields, task classifications, translations, spotlight preference, bookmarks and stable positions are not regenerated. Direct Stage 4 entry continues to materialise legitimate prerequisite state without requiring clicks through Stages 1–3. Stage 5 remains unavailable after the 219th unit.

## Defect/change register

| Defect | Correction |
| --- | --- |
| Whole paragraphs or sentence fragments were treated as single learner steps | Reconciled against the complete reviewed 219-unit source ledger |
| 428 clause/visual analyses were incorrectly exposed as 428 separate Next steps | Nested all relevant analyses under their whole-source unit’s four prompts |
| Visuals were independent steps | Attached 14 visual analyses to their relevant textual source unit |
| Archie’s raw-chicken and tea-towel questions could be omitted | Preserved as reviewed source units `p7-u14`, `p7-u18` and `p7-u19` with surrounding transitions |
| Page-footer publication wording inflated the page-10 count | Recorded four fragments as documented administrative exclusions |
| Old fragment completion could falsely complete a merged whole sentence | Added all-components-required completion migration |
| Documentation called 219 “legacy” and 428 authoritative | Reversed and corrected: 219 learner units, 428 preserved analyses |
| Source-unit count alone was treated as coverage proof | Added two-way boundary/component reconciliation and source-order validation |
| Stage changes replaced the centre reader with a stage-specific page or subset | Keep original pages 1–18 mounted, visible and in printed order for every stage; stages now change guidance, marks and focus only |
| Direct entry marked prerequisite stage tabs complete but did not retain their annotations on the source | Project all 26 Stage 1 instruction marks into Stages 2–4, all eight Stage 2 classification marks into Stages 3–4, and all six completed Stage 3 note fields into Stage 4 without replaying prior Next actions |
| Stage 5 hid the source reader when it opened the writing workspace | Append the writing workspace after the same continuous reader instead of replacing it |
| Ordinary Next movement only centred a target after it was fully outside the viewport | Smoothly centre every ordinary source target in the safe reading area; keep reduced-motion and explicit route-visit positioning immediate |

## Automated verification

| Gate | Result | Evidence |
| --- | --- | --- |
| Exact 219 total and 28/21/46/27/47/50 pages | PASS | generator + `test-2023-b2-stage4-ledger.py` |
| All 428 analyses accounted for exactly once | PASS | 424 displayed + 4 documented exclusions |
| Exact source order and native-page resolution | PASS | exhaustive parser validation |
| One type, one status and four prompts per unit | PASS | exhaustive schema validation |
| All 14 visual selectors resolve | PASS | native-layout selector validation |
| Completion migration and Stage 5 lock present | PASS (static) | runtime source + embedded-reader assertions |
| Generated `index.html` contains 219/428 metadata | PASS | deterministic build + embedded validator |
| Focused Chromium journey across all 219 units | PASS | zero target/schema failures; raw-chicken, tea-towel and whole-sentence boundaries asserted |
| Dante email detour and return | PASS | page 6 → page 8 → page 6 with explicit visit/return phases |
| Old-fragment completion migration | PASS | partial component set stays incomplete; complete component set restores the whole unit |
| Final Stage 4 boundary | PASS | completed final unit disables Next and keeps Stage 5 locked |
| Cross-stage continuous reader | PASS | Chromium confirms 18/18 visible pages, `page-1` through `page-18`, in Stages 1–5 with the correct active source page |
| Cumulative direct-stage projection | PASS | Fresh-state Stage 2/3/4 entry retains 26 instruction marks, then eight classifications, then six completed note fields; all prior stage tabs and stable IDs are materialized without intermediary Next actions |
| Manual scrolling | PASS | scrolling from the active Stage 4 unit to page 10 leaves the curation step and all 18 pages intact |
| Page-boundary motion | PASS | page 5 → page 6 produces intermediate scroll positions and settles the exact target at the centre-safe position; reduced-motion remains immediate |
| Full Chromium/Firefox/WebKit audio and reverse-traversal deployment gate | NOT RUN locally | worktree server cannot provide the CI range-capable audio path; CI must pass before publication |
| Native-reader review | NOT RUN | human gate |
| Student-without-marking-scheme review | NOT RUN | human gate |
| Project-owner approval | NOT RUN | human gate |

Automated gates do not substitute for the three human reviews. The artifact remains **UNCERTIFIED** even after deployment.
