# 2012 DSE Paper 3 B2 — Part 2 implementation and QA

## Outcome

Part 2 / Data Categorization was rebuilt as **14 real classification steps**: eight official Data File documents and six authentic Bookmark note-sheet headings. There is no artificial contents transition and no artificial completion page. Entry opens the first real source; confirming the fourteenth real source completes Stage 2 in place.

The 2025 Stage 2 code-annotated sequence was re-read page by page before this rebuild. Its governing interaction is now preserved: the complete source document stays readable, the current heading receives focus and a provisional stamp, later stamps stay withheld during backward navigation, and the last real item becomes the completion state.

## Teaching flow

| Order | Stable step ID | Exact source heading | Initial classification |
| ---: | --- | --- | --- |
| 1 | `p2-doc-bookmark-note-sheet` | Listening note-taking sheet for podcast programme Bookmark | Task A + Task B + Task C |
| 2 | `p2-doc-boss-email` | Email from Manjula Pillai to Nicky Leung | Instruction only |
| 3 | `p2-doc-nepalese-blog` | Extract from a Nepalese teenager’s blog | Task C |
| 4 | `p2-doc-isobel-research` | Extract from Isobel Tait’s article ‘A Review of Research into Body Language’ | Task B |
| 5 | `p2-doc-living-newsletter` | Article from Living in Hong Kong newsletter | Task A |
| 6 | `p2-doc-lionel-statistics` | Appendix of statistics from Lionel Chan’s research article Tracking Hong Kong Newcomers | Task C |
| 7 | `p2-doc-kowloon-herald` | Article from the Kowloon Herald, 15th February 2012 | Task C |
| 8 | `p2-doc-cultural-commons-webpage` | Cultural Commons webpage | Task C |
| 9 | `p2-note-fun-day-details` | Fun Day details | Uncertain |
| 10 | `p2-note-body-language` | Body language | Task B |
| 11 | `p2-note-lionel-chan` | Lionel Chan | Uncertain |
| 12 | `p2-note-communication-barriers` | Communication barriers | Task A |
| 13 | `p2-note-practical-difficulties` | Practical difficulties newcomers to Hong Kong face | Task C |
| 14 | `p2-note-lionel-book` | Lionel Chan’s book ‘An Immigrant’s Song’ | Uncertain |

## Corrected interaction model

- The current source page, all source words, Chinese translations, note textareas, surrounding pages and original-scan disclosure remain available.
- All completed Stage 1 highlights, restrictions, route cues and rejection marks remain visible as the cumulative annotation layer beneath Stage 2.
- Stage 2 no longer applies page-level `display:none`, sibling `visibility:hidden` or body redaction.
- Only the current exact heading receives the yellow focus outline. Confirmed provisional A/B/C/?/i stamps appear at or before the visible step.
- The left dock places Previous, Need more help and Next at the top, matching the supplied Stage 2 reference.
- `顯示讀後修正` is separate from `需要更多協助`; revision guidance remains learner-triggered.
- A read-only right evidence-bank shell shows Task A/B/C at 0 sentences. It reinforces that Stage 2 classifies sources; Stage 4 will collect evidence.
- A/B/C selections, multi-task selection, Uncertain and Instruction-only remain explicit and accessible without depending on colour alone.
- The first confirmed choice is retained in `categoryInitialSelections`; later revision updates only `categorySelections`.
- Saved-state sequence version is `3`. Old removed step IDs are filtered, valid real-step choices survive, and the legacy `A+B+C` selection for `Lionel Chan’s book ‘An Immigrant’s Song’` is migrated to `Uncertain (?)`; completion restores only when all 14 real steps are confirmed and complete.
- The last real step shows `完成本集`; after confirmation it remains visible as `Stage 2 已完成` at 14/14.
- After completion, returning to any earlier step restores an enabled `下一步` button; only the final step keeps the disabled completion label.
- Stage 1 and Stage 2 can be entered at any time, and all 14 Stage 2 steps are selectable from the jump menu. A direct jump to the final card records only that card and cannot falsely complete Stage 2.
- Stage 3 Podcast, Stage 4 sentence-level Data File reading and Stage 5 Writing remain absent and labelled `未實作`.

## Files created or modified

Implementation:

- `paper3/2012-b2/super-curation-stage2-data.js`
- `paper3/2012-b2/super-curation-stage2.js`
- `paper3/2012-b2/super-curation.js`
- `paper3/2012-b2/super-curation.css`

QA, mapping and governance:

- `tools/test-2012-b2-super-curation-part2.mjs`
- `tools/generate-2012-b2-part2-source-mapping.mjs`
- `docs/paper3/2012_B2_PART2_SOURCE_DOCUMENT_INVENTORY.md`
- `docs/paper3/2012_B2_PART2_SOURCE_MAPPING.md`
- `docs/paper3/2012_B2_PART2_IMPLEMENTATION_AND_QA_REPORT.md`
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md`
- `tools/paper3/paper3-compliance.json`

No file under `paper3/2025-b2/` was modified.

## Verification results

Stage 2 browser acceptance: **PASS**.

- 14/14 real stable steps; target audit empty; no transition/final pseudo-steps.
- Every current source reconstructed page contained more than 120 readable characters and was neither hidden nor removed from layout.
- Explicit word checks passed on the Bookmark sheet, Manjula email, Nepalese blog, Isobel article and Living in Hong Kong article.
- Stage 1 colour markings remained non-transparent after entering Stage 2.
- Native note fields and original-scan disclosures remained visible/available.
- Forward journey completed 14/14; reverse journey reached step 1 with zero future stamps.
- Reload passed at the beginning, middle and final real step.
- Stage 2 entry before Part 1 completion, Part 1 → Part 2, Stage 2 → Part 1 → Stage 2 and Part 1 67/67 preservation passed.
- All 14 jump options were enabled; jumping directly to the last item recorded 1/14 and did not falsely complete the stage.
- Original/revised classification history, bookmark, revision panel, help draft and spotlight on/off passed.
- A simulated v2 save carrying the erroneous A+B+C book stamp reloaded as the single purple `?` stamp and checked only `Uncertain`.
- Evidence bank stayed at 0/0/0 and Stage 3–5 controls stayed disabled with the `未實作` label.
- Completed-state forward review passed from step 1 to step 2, and the three top actions stayed inside the dock without overlap at a 402px viewport.
- No browser console or page error was recorded.

Part 1 regression: **PASS** — all 67 freely selectable exact-phrase steps, honest all-step completion, six routes, reverse projection, reload, help, bookmarks and spotlight pass.

2025 source scope: **UNCHANGED**. The existing broad 2025 smoke test reaches its unrelated external `Ask a question` dialogue dependency and times out waiting for `.learning-question-dialog`; no 2012 Stage 2 file is involved in that failure.

## Screenshots

All six captures are 2520 × 1512 wide desktop and were visually inspected:

- `2012-b2-stage2-01-first-multitask-wide.png`
- `2012-b2-stage2-02-task-b-source-wide.png`
- `2012-b2-stage2-03-task-a-source-wide.png`
- `2012-b2-stage2-04-task-c-source-wide.png`
- `2012-b2-stage2-05-uncertain-note-wide.png`
- `2012-b2-stage2-06-final-real-step-wide.png`

## Known limitations

- Local HTTP verification only; this rebuild is not deployed.
- Progress, classification choices and help drafts are browser-local.
- The right evidence bank is deliberately empty in Stage 2.
- Revision guidance identifies a later verification direction but does not supply sentence-level evidence.
- Wide desktop is the acceptance target; no primary mobile layout or mobile screenshot was added.
- The existing 2025 smoke suite’s external question-dialog dependency must be restored separately if that full suite is required to pass end to end.

## Part 3 plan — requires approval

After approval, Stage 3 should add a separate 2012 Podcast manifest/controller, map audited continuous cue intervals to the six native page-3 textareas, retain learner-authored notes, distinguish listening-only headings from A/B/C usefulness, and test seek/rewind/reload against the authoritative audio. It must not change these 14 Stage 2 IDs or pre-fill Stage 4 evidence. Do not begin Stage 3 before approval.
