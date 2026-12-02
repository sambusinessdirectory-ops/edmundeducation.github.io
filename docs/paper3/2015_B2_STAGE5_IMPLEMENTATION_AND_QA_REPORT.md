# 2015 B2 Stage 5 implementation and QA report

## Outcome

Stage 5 supplies the model-essay workflow for Task A (Task 8), Task B (Task 9) and Task C (Task 10) while preserving Stages 1–4. All five stage buttons are freely accessible. Following the exact 2025 Stage 5 reference, each model is mounted inside its original answer-book task card; the learner can switch tasks, follow sentence guidance, filter confirmed evidence and open a cloned original-page source reference without entering a separate writing workspace.

The supplied `2015_B2_Full_Marks_Target_Model_Essays.md` Version 1.0 (12 November 2026) is now the canonical model authority. Its Task 8, 9 and 10 models replace the earlier internal drafts exactly. The learner-facing writer/reader/purpose/content/sources task-brief panel, its toggle and its five analysis steps per task were removed at the user's direction.

## Discovery and authority

| Source | Use |
| --- | --- |
| 2015 QAB pp.1, 3, 5 | exact genre, reader, source scope and word targets |
| 2015 boss letter p.4 | exact content requirements, source routes and restrictions |
| 2015 Data File pp.4–10 | task facts, updates, rejected material and document relationships |
| `stage3-cue-ledger.json` | 19 listening endpoints; 7 Task A and 4 Task B confirmed writing cues |
| `stage4-evidence-ledger.json` | 206 fact-line/visual units; 52 confirmed bank candidates; 43 rejected/replaced items across the combined Stage 3/4 ledger |
| Golden Manual v8.2 physical pp.56–60 | five-stage journey; per-task evidence state; source visits/returns; supplied-model authority rule |
| 2025 Stage 5-only code-annotated PDF, 183 pages | original-card model mounting, natural essay layout, left dock, right bank, current sentence and original-page source modal |
| V7 requirements and normative builder | provenance, nested semantic layers, reduced motion, keyboard/assistive meaning and state integrity |
| `2015_B2_Full_Marks_Target_Model_Essays.md` Version 1.0 | canonical Task 8/9/10 full-marks-target model wording |
| actual 2025 writing bridge and model controller | interface and submission architecture only; no 2025 task content copied |

## Internal task contracts

The full structured contracts remain in `stage5-task-briefs.json` for traceability and answer-field integrity. They are not rendered as a learner-facing brief. Each stores writer/role, reader, purpose, genre, target length, exact content requirements, specified sources, restrictions, organization, sign-off, Stage 4 evidence IDs, Stage 3 cue IDs and answer-book field mapping.

- Task A: business enquiry to Daniella Wong, around 120 words. It must identify the tour, products/designs, at least 20,000 of each item, beginning-of-May deadline and quotation request.
- Task B: persuasive email to Anca Ma, around 180 words. It must justify the landmark, state the public benefit, answer operational/security concerns, identify only the 60 kg crane and 45 kg lights as heavy equipment, and preserve pending-approval language.
- Task C: factual website article for Hong Kong fans, around 200 words. It must summarize the incident, answer the magazine’s claim, add Bernie Lee and Donna Rae, attribute unverified claims and use no direct quotations.

## Stage sequence and state

There are 160 learner-facing steps: six optional preparation steps, 28 canonical model units, 63 exact source visits and 63 explicit returns. All model/source steps are directly selectable without writing a draft. Opening the model disclosure inside the original Task 8/9/10 answer-book card displays one continuous essay; the current sentence is highlighted in place and its explanation remains in the left guide.

State key: `edmund-paper3-2015-b2-stage5-v1`.

Persisted fields include current task, one current step per task, completed and visited IDs, bookmarks, model open/position fields, per-task evidence filters, source origin, spotlight, open state and completion. Legacy plan/draft values remain readable for migration and answer-book safety but are no longer rendered as a second workspace. Model access never changes the original answer fields.

## Evidence ledger

`stage5-content-ledger.json` has 225 records: all 206 Stage 4 units plus all 19 Stage 3 cues. It records source kind/ID/page/phrase, task ownership, evidence type, confirmed/rejected/replaced/update state, paraphrase requirement, mandatory/model usage, planned location, answer handling, risk and copy warning. Sixty-three records are confirmed writing evidence (52 Stage 4 bank candidates plus 11 Task A/B listening cues). Rejected and replaced records never appear in the Stage 5 evidence bank or internal teacher models.

The learner evidence bank shows only confirmed task IDs. Filters are All, Data File, Listening and Model used. Model used grows progressively as canonical model units are reached and shrinks on rewind. A source button opens a clone of the original page with the exact source marked in blue, then offers explicit original-page travel and return.

## Model authority and direct access

The supplied Version 1.0 models are the approved canonical set. Accordingly:

- `modelAuthority.approved` is `true`.
- each original answer-book task card contains its own full-marks-target model disclosure.
- an empty draft never blocks navigation, completion or model access.
- opening the model never overwrites or populates a learner draft.
- 28 sentence/paragraph units retain stable evidence IDs.
- each used evidence item has an explicit source-visit and source-return route.
- runtime reconstruction of all three models is compared exactly with the canonical Markdown after normalizing Markdown-only formatting.
- the essay is rendered as normal paragraphs/lists/sign-off blocks, with inline task-colour evidence and purple structure marks progressively revealed; sentence explanations are not embedded as stacked cards.

## Submission bridge and data safety

The shared reader, bridge, topic map and CSS were ported from the inspected reference implementation. Only the six original final-answer textareas receive `data-save` and `data-word-task`; Stage 5 planning, evidence, model, checklist and metadata elements never do.

The original answer-book fields remain the only learner writing surface. The separate Writing Submission bridge remains explicit, blocks empty text, retains a dirty local draft, and submits only `{topic, answer, durationSeconds, topicResource}`. It never auto-submits or sends Stage 5 metadata.

## Automated verification

The Playwright package is unavailable in this checkout, so this revision was dynamically verified with macOS Safari 18.5 WebDriver. The Playwright regressions `tools/test-2015-b2-stage5.mjs` and `tools/test-2015-b2-stage5-model-preview.mjs` were updated for the reference layout and passed syntax checks, but are not falsely reported as executed here.

Current Safari verification: zero standalone workspace nodes; three models mounted under the original answer-book cards on pages 11, 13 and 15; direct empty-draft access; all 160 steps traversed; every source visit/return matched; blue source ink visible; Task B rewind reduced revealed units from 12 to 3; no default spotlight; forbidden draft-gate text absent.

Passed checks include:

- 160 total steps: 6 preparation, 28 model, 63 source visits and 63 returns.
- all five stage buttons enabled and Stage 5 direct URL entry.
- Stage 1 = 54 steps, Stage 2 = 12 records, Stage 3 data/runtime present, Stage 4 = 219 approved-route steps.
- every A/B/C preparation and model-route step forward and reverse.
- independent A/B/C subjects, plans and drafts; task switching and exact reload preservation.
- empty and non-empty drafts both allow progress and direct model access.
- checklist persistence.
- source preview and return.
- canonical Task 8/9/10 runtime text exactly matches the supplied Markdown.
- the removed task-brief panel, toggle and labels are absent from the learner DOM.
- model selection is available directly with an empty draft; explicit disclosure opening preserves the original answer fields.
- explicit answer-book transfer copies only subject/final draft; planning metadata excluded.
- explicit answer-book transfer passes independently for Tasks A, B and C; both email subjects and all three final answers map to their original answer-book fields while every continuation field is cleared.
- ArrowRight navigation ignores editable answer fields; spotlight defaults off and can still be enabled explicitly.
- all three shared Writing Submission panels block an empty answer before authentication or network submission.
- intercepted authenticated submissions for Tasks 8, 9 and 10 each reached the bridge endpoint with exactly four payload fields: `topic`, `answer`, `durationSeconds` and `topicResource`; the submitted answer matched the final text and contained no planning metadata.
- three Writing Submission bridge entries.
- Stage 5 → Stage 1 → Stage 5 free navigation.
- an inactive Stage 5 page-hide save cannot overwrite the shared shell stage; a fresh plain `?curation=1` reload remains in Stage 1.
- zero unexpected console or page errors.

The current visual evidence is `tmp/stage5-reference-layout-safari.png` and `tmp/stage5-reference-source-modal-safari.png`, showing the answer-book-mounted Task B model and cloned original-page source modal.

Canonical-model regression: `tools/test-2015-b2-stage5-model-preview.mjs` now asserts the same reference-layout invariants: zero standalone workspace, three original-card models, direct empty-draft access, one continuous essay per task and exact source visits/returns.

## Accessibility, motion and layout

Controls use native buttons, labels, details and selects with explicit accessible names. Task ownership is written in text, not color alone. Keyboard navigation ignores editable answer fields; Escape closes Stage 5. Focus rings are visible. Spotlight defaults off and has no effect on source meaning. At wide desktop the guide, original answer-book card and evidence bank remain simultaneously visible; below 1100 px the document returns to a single-column layout.

## Files

- `paper3/2015-b2/super-curation-stage5-data.js`
- `paper3/2015-b2/super-curation-stage5-runtime.js`
- `paper3/2015-b2/super-curation-stage5-reference-runtime.js`
- `paper3/2015-b2/stage5-task-briefs.json`
- `paper3/2015-b2/stage5-content-ledger.json`
- `docs/paper3/2015_B2_Full_Marks_Target_Model_Essays.md`
- `paper3/2015-b2/index.html`
- `paper3/2015-b2/super-curation.css`
- `paper3/2015-b2/super-curation-data.js`
- `paper3/2015-b2/super-curation.js`
- `paper3/2015-b2/super-curation-stage4-runtime.js`
- `paper3-writing-reader.mjs`
- `paper3-writing-bridge.mjs`
- `paper3-writing-bridge.css`
- `paper3-writing-topics.mjs`
- `tools/paper3/build-2015-b2-stage5-ledger.mjs`
- `tools/test-2015-b2-stage5.mjs`
- `tools/capture-2015-b2-stage5.mjs`

## Remaining work

No model-approval work remains. Production network submission still depends on the normal authenticated backend, while local browser acceptance verifies the exact outbound payload through an intercepted authenticated request.
