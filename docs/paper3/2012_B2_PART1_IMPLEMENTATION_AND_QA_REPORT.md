# 2012 DSE Paper 3 B2 — Part 1 implementation and QA

> Current integration note: Part 2 was subsequently approved and rebuilt as a separate 14-real-step continuation. All 67 Stage 1 steps and all 14 Stage 2 steps are freely selectable, and the two implemented stages can be entered without a completion gate. Stages 3–5 remain unimplemented.

## Outcome

Part 1 is implemented as a 67-step task-instruction lesson inside the native 2012 B2 reader. It teaches the situation and source inventory, the Manjula-to-Nicky instruction email, and the Task A/B/C contracts. Stage 2 stays disabled until this lesson is complete; Stages 3–5 remain visible and disabled.

The lesson uses only reconstructed 2012 wording. The 2025 implementation and manuals supplied the product language, architecture, interactions, and teaching pattern; no 2025 answer, evidence, page reference, or task conclusion was transferred.

## Teaching flow

1. Establish Nicky Leung, Cultural Commons, Manjula Pillai, and the global source/restriction rules.
2. Locate the Bookmark note sheet and the three-item instruction email.
3. Extract Task A's survey-introduction purpose, reader, three required content points, body-language exclusion, named newsletter route, source combination, and approximate length.
4. Extract Task B's public website advice-page genre, monthly body-language focus, template, problem-plus-advice pairing, named research route, source combination, and approximate length.
5. Extract Task C's Fairfax school-newsletter audience, special-edition context, two required content areas, Lionel Chan statistics route, source combination, and approximate length.
6. Separate administrative/contextual wording from usable task content, then complete Stage 1 without opening later-stage evidence.

Exact step count: **67**. Exact route count: **6**.

## Interaction and state

- Fixed five-stage progress rail; both implemented stages are always selectable, while Stages 3–5 are labelled `未實作`.
- Traditional Chinese teaching dock with stable step IDs, exact phrase focus, Task A/B/C colours, Previous/Next, counters, unrestricted step jump, bookmarks, and local help draft.
- Spotlight is independent from the active outline and can be disabled.
- Progress uses the versioned key `edmund-paper3-2012-b2-super-curation-v1`; restoration resolves the saved stable ID and safely falls back if the sequence later changes.
- Reverse navigation reconstructs the visible marks from the current step, so later annotations do not remain visible.
- Source routes reveal only the referenced heading/template. Sibling evidence is hidden visually and from accessibility until a later stage.
- Keyboard support: Left/Right for navigation and Escape for help/close behavior; existing reader controls remain intact.

## Files created or modified

Implementation:

- `paper3/2012-b2/index.html`
- `paper3/2012-b2/super-curation-data.js`
- `paper3/2012-b2/super-curation.js`
- `paper3/2012-b2/super-curation.css`

QA, mapping, and governance:

- `tools/generate-2012-b2-part1-source-mapping.mjs`
- `tools/test-2012-b2-super-curation-part1.mjs`
- `docs/paper3/2012_B2_PART1_SOURCE_MAPPING.md`
- `docs/paper3/2012_B2_PART1_IMPLEMENTATION_AND_QA_REPORT.md`
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md`
- `tools/paper3/paper3-compliance.json`
- `tools/paper3/verify-paper3-compliance.mjs`
- `tools/paper3/changed-2012-b2-part1.txt`
- `.github/workflows/paper3-compliance.yml`
- `.github/workflows/pages-paper3-fast.yml`
- `.github/workflows/pages.yml`

## Verification results

Automated browser acceptance: **PASS**.

- All 67 stable IDs are unique and present in the source map.
- Every exact phrase target resolves; target audit is empty; no console error was recorded.
- Full forward journey, 67/67 completion, and full reverse projection passed.
- Reload passed at beginning, middle, and final states.
- Spotlight on (four masks) and off (zero masks, active outline retained) passed.
- Six routes passed; the Task C statistics route leaves its heading visible and its table hidden.
- Bookmark and writable local “Need more help” draft passed.
- Stage 2 was selectable before 67/67; every Stage 1 jump option was enabled; direct access to the final card did not falsely complete the stage. Stages 3–5 stayed unavailable because no content has been implemented.
- Four wide 2520 × 1512 screenshots were generated.

Visible browser walkthrough: **PASS**.

- Navigated through every step to the final state and back to step 1 using the rendered controls.
- At each reverse position, visible marks never exceeded the current step.
- Reload preserved a middle step, step 1 after reverse navigation, and the final 67/67 completion.
- Task C route showed its heading and arrow while the table remained invisible.
- Stage 1 and Stage 2 remained freely switchable; the three later stages were explicitly labelled `未實作`.

Regression boundary: the copied `paper3/2025-b2/` reference tree is recursively identical to its inspected source tree; no 2025 file was edited.

## Screenshots

- `2012-b2-stage1-01-first-step-wide.png`
- `2012-b2-stage1-02-middle-step-wide.png`
- `2012-b2-stage1-03-source-route-wide.png`
- `2012-b2-stage1-04-final-step-wide.png`

## Known limitations

- This handoff is a source/integration package verified on a local HTTP server; it has not been published to the production website.
- Saved progress is browser-local and is not synchronized across devices.
- The help form deliberately saves a private local draft and does not transmit it.
- The wide desktop experience is the release target. Existing reader fallbacks prevent breakage on smaller screens, but no mobile design or screenshots were produced.
- Part 2 is now implemented separately after approval. Parts 3–5 remain intentionally absent and labelled `未實作`.

## Part 2 status

Part 2 was approved and implemented as a separate 16-step categorization manifest/controller. See `docs/paper3/2012_B2_PART2_IMPLEMENTATION_AND_QA_REPORT.md`. Part 3 still requires separate review and approval.
