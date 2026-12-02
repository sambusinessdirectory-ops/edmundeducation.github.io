# 2018 B2 Super Curation Part 5 implementation and QA report

## Result

Stage 5 is implemented as a 122-step, draft-first writing sequence. It covers all three 2018 B2 writing tasks and terminates after Stage 5. Parts 1–4, their stable IDs and saved progress remain intact. Navigation is deliberately open across all five stages and every stable step at the user's request. The 2025 Stage 5 reference vocabulary is now reproduced faithfully with three independent meanings: task-colour factual content, pale-purple reusable structures, and red evidence-bank lines for content already used by the benchmark.

The three supplied essays are labelled **Approved benchmark · not an official HKEAA answer**. Their authority is `2018_B2_Final_Congruence_Safe_Model_Essays_and_Audit_2026-11-12.md`, SHA-256 `2035cf57a7db5f65de2ed8110fc3a615f542576b646bcc1ad7b674c40344f0c4`.

## Teaching flow

Each task follows the same auditable sequence while retaining its own genre, audience, purpose, evidence route and checklist:

1. Read the task contract: writer, reader, genre, purpose, length and tone.
2. Check the audited content ledger.
3. Plan from the task-specific evidence bank.
4. Write an independent English draft. The draft is saved locally and is never auto-submitted.
5. Run the task-specific proofreading checklist.
6. Choose whether to reveal the Approved benchmark. A blank draft produces an explicit warning; the model is never copied into the learner's draft.
7. Review every stable model unit with an exact sentence, a Traditional Chinese reason, task-colour factual content and exact pale-purple reusable structure phrases.
8. Follow the persistent red evidence-bank line as each benchmark sentence consumes content. For every evidence-bearing unit, open the mapped opaque 2018 source preview, see the exact source phrase receive a navy line, and return to the same unit.
9. Explicitly transfer only the learner's draft to the native answer fields. Existing text requires confirmation before replacement.
10. Open the existing writing-submission bridge and submit only by an explicit learner action.

The final step records Stage 5 completion and does not open or disclose another stage.

## Counts and task contracts

| Task | Formal task | Genre | Target | Content points | Model units | Canonical count |
| --- | ---: | --- | --- | ---: | ---: | ---: |
| A | 8 | Internal funding report | around 220 words | 13 | 19 | 227 |
| B | 9 | Professional reply email | around 120 words | 7 | 13 | 125 |
| C | 10 | Professional feedback email | around 150 words | 8 | 15 | 151 |
| **Total** | — | — | — | **28** | **47** | — |

The canonical count is the authority's count over all stable model units, including supplied headings or subject lines where present. It is a verification value, not a target the learner must imitate mechanically.

## Source and model audit

- All 28 audited content points map to destination model units.
- All 47 units have a stable ID, exact model text, Traditional Chinese teaching reason and reusable structure note.
- All 47 units have one or more exact model-text substrings mapped to the independent pale-purple sentence-structure layer.
- Evidence-bearing units use only 2018 evidence IDs from the Stage 4 ledger or its verified Part 3 imports.
- Stage 5 opens with the complete curated evidence inventory: Task A 14, Task B 10 and Task C 11. It does not depend on the learner first completing Stage 4.
- Red bank lines are accumulated and restored independently per task; rewinding one task removes only that task's later use marks.
- Original-source phrases use a separate navy line. Red in the bank means “used by the benchmark”, not “rejected”.
- Each source route has an explicit source-preview step and a stable return step.
- The full 122-row step-to-source-to-code map is in `2018_B2_PART5_SOURCE_MAPPING.md`.
- The complete 28-point content ledger, task contracts and checklists are in `2018_B2_PART5_CONTENT_LEDGER.md`.

## State and migration

The lesson state schema advances from 7 to 8. Migration accepts schemas 1–7 and preserves earlier-stage progress. Stage 5 persists:

- current stable writing-step ID;
- independent current/cutoff stable step IDs for Tasks A, B and C;
- completed and visited writing-step IDs;
- Task A/B/C planning notes and independent drafts;
- task-specific checklist states;
- explicit model-reveal state;
- source-preview origin and return IDs;
- evidence filter, bookmarks, spotlight and display preferences;
- Stage 5 completion.

Changing the sequence does not shift progress by numerical position because restoration is by stable ID. Re-entry never auto-submits or auto-plays media.

## Free-navigation contract

- Every stage button is enabled from a fresh state. A learner may move directly to Parts 1, 2, 3, 4 or 5.
- Every entry in the active stage's step dropdown is enabled. Direct navigation preserves the selected stable step ID on reload.
- Previous and Next remain navigation controls. Unheard audio cues, unrevealed model gates and skipped steps do not block movement.
- Navigation does not fabricate completion. Heard cues, transcript reviews, generated notes, evidence steps, model reveal state and completed-step IDs remain separate persisted evidence.
- At an incomplete Part 3 or Part 4 terminal step, Next moves onward and explicitly preserves the incomplete stage status.
- Directly selecting a Stage 5 model/source/return/transfer/submission step displays the content required by that selected step. This does not change the saved per-task `modelReveal` choice; returning to a pre-model drafting step keeps the benchmark hidden unless the learner explicitly revealed it.
- Completed stages continue to display their check mark, but completion is no longer an access prerequisite.

## Transfer and submission contract

- Planning notes, teaching explanations, model text and checklist state are excluded from transfer.
- Task A transfers only its draft to the Task 8 answer field.
- Task B and C extract an optional leading `Subject:` line into the native subject field and transfer the remaining learner draft to the corresponding answer field.
- Existing native text requires explicit overwrite confirmation.
- The writing bridge is mounted lazily only on submission steps.
- No submission occurs during mount, navigation, reload, transfer or Stage 5 completion.
- Submission remains the bridge's existing explicit action and idempotence contract.

## Verification

| Check | Result |
| --- | --- |
| JavaScript syntax | Pass |
| Part 1 regression: 40 steps / 6 routes | Pass |
| Part 2 regression: 13 classifications | Pass |
| Part 3 regression: 29 steps / 20 cues / 5 fields / 103 turns | Pass |
| Part 4 regression: 106 steps / 87 authority analyses / 89 evidence units | Pass |
| Part 5 static audit: 122 unique steps / 47 units / 28 points | Pass |
| Exact purple structure audit | Pass; 47/47 units, every phrase found verbatim in its model unit |
| Stage 5 full evidence inventory | Pass; Task A 14 / Task B 10 / Task C 11 |
| Red evidence-bank line | Pass; 3px red midline, accumulated by per-task model cutoff |
| Navy source line | Pass; 5px navy midline on the exact source phrase |
| Source-preview opacity | Pass; panel `#fffdf8`, body `#fffdf8`, cards white, opacity 1 |
| Task switch and rewind | Pass; A and B positions persisted independently; rewinding A 13→1 retained B at 7 |
| Fresh-state stage buttons: Parts 1–5 enabled | Pass; 5/5 enabled |
| Active-stage step dropdown | Pass; 0 disabled options in Parts 4 and 5 |
| Direct Stage 1 → Stage 5 entry | Pass; opened Stage 5 step 1 with 0 completed steps |
| Direct Stage 5 terminal-step selection | Pass; opened step 122/122 while completion remained 0/122 |
| Incomplete Part 4 terminal → Part 5 | Pass; navigated onward while Part 4 remained incomplete |
| Direct model-step selection | Pass; selected model rendered without persisting the reveal choice |
| Live Stage 5 entry and first-step rendering | Pass |
| Planning note, independent draft and checklist persistence | Pass |
| Explicit model gate on drafting steps and direct model-step rendering | Pass |
| Sentence teaching and exact source preview | Pass |
| Reload at a source step | Pass |
| Spotlight disabled, no dark overlay | Pass |
| Browser console warning/error audit | Pass, none observed |
| Full 122-step traversal and final completion | Pass; 122/122 restored after reload |
| Task A/B/C native-field transfer | Pass; only learner drafts transferred |
| Task A/B/C submission controls | Pass; bridge mounted lazily and no submission was sent |

## Screenshot set

Seventeen 1253×705 browser-viewport captures cover the full Stage 5 flow. The corrected reference-fidelity state was additionally inspected live at wide desktop: the complete 14/10/11 bank, pale-purple structure layer, red bank lines, opaque source panel, navy source line and representative non-spotlight state were all visibly present.

## Known limitations

- The task model authority is a supplied Approved benchmark, not an official marking-scheme answer.
- Word counts are advisory. The interface does not auto-correct, grade or rewrite learner prose.
- Source previews reproduce the exact mapped evidence phrase and provenance card rather than a second editable copy of the complete Data File page.
- Network submission still depends on the existing writing bridge, authentication and server availability. Local drafting, transfer and review remain available without a successful submission.
- Audio `currentTime` remains governed by the unchanged Part 3 policy and is not part of Stage 5 state.

## Scope boundary

Implemented: Stage 5 planning, independent drafting, task checklists, Approved benchmark review, sentence-level teaching, source routes, native-field transfer, submission bridge and terminal completion.

Not implemented: any additional stage, automatic grading, automatic rewriting, automatic submission or 2025-content modification.
