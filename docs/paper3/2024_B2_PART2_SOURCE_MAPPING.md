# 2024 B2 Part 2 source mapping

Mapping revision: `2024-b2-part2-v1`

## Deterministic sequence

| Step | Stable ID | Printed page | Native DOM target | Part 1 route / contract | 2024 fact-line authority | Initial → possible revised |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1 | `p2-doc-note-sheet` | 3 | `#p1-source-zoom` | `p1-route-cross-zoom` | Lines 1001–1139; relevant Zoom branches 7212–8707 | Uncertain → A+B+C |
| 2 | `p2-doc-radio-transcript` | 5 | `#p1-source-accident-documents` | `p1-route-task-a-accident-documents` | Lines 1679–2241 | A → A |
| 3 | `p2-doc-sydney-times` | 6 | `#p1-source-sydney-times` | `p1-route-task-a-accident-documents`, `p1-route-task-c-sydney-times` | Lines 2242–2738 | C → A+B+C |
| 4 | `p2-doc-sms` | 7 | `#p1-source-sms` | `p1-route-cross-sms` | Lines 2739–3412 | A+B+C → A+B+C |
| 5 | `p2-doc-shane-email` | 8 | `#p2-source-shane-email` | `p1-route-task-b-shane-email` | Lines 3413–3885 | B → B+C |
| 6 | `p2-doc-booking-calendar` | 8 | `#p2-source-booking-calendar` | `p1-route-task-b-shane-email` | Lines 3886–4195 | B → B |
| 7 | `p2-doc-yacht-brochure` | 9 | `#df9 .page-head` | `p1-task-c-yacht-content` | Lines 4196–4758 | C → C |
| 8 | `p2-doc-staff-minutes` | 10 | `#df10 .page-head` | `p1-route-task-a-accident-documents`, latest-decision constraints | Lines 4759–5441 | A → A+B+C |
| 9 | `p2-doc-company-handbook` | 11 | `#p1-source-handbook` | `p1-route-task-a-handbook-missing` | Lines 5442–5744 | A → A |
| 10 | `p2-doc-david-biography` | 11 | `#p2-source-biography` | SMS route and C identity requirement | Lines 5745–6235 | Uncertain → B+C |

The stable record, explanation, revision guidance, provenance, and source-status fields live in `paper3/2024-b2/super-curation-stage2-data.js`. The controller never infers a category from page number alone.

## State mapping

| State field | Purpose | Preservation rule |
| --- | --- | --- |
| `currentStepId`, `completedIds`, `bookmarks`, `stageComplete` | Existing Part 1 cursor and completion | Kept unchanged under schema 2; schema-1 saves migrate through the same Part 1 sanitizer. |
| `activeStage` | `instruction` or `categorize` | Stage 2 can be active only after Part 1 completion. |
| `categoryCurrentId` | Stable Part 2 cursor | Restored by document ID, not array position. |
| `categoryCompletedIds` | Completed source documents | Filtered against the current 10 stable IDs. |
| `categoryBookmarks` | Part 2 bookmarks | Kept separate from Part 1 bookmarks. |
| `categorySelections[id].originalTasks` / `originalUncertain` | First learner-confirmed provisional category | Written once on first Next; never overwritten by a later revision. |
| `categorySelections[id].currentTasks` / `currentUncertain` | Current saved category | Reversible on re-entry and persisted automatically. |
| `categorySelections[id].revisionSeen` | Revision-guidance state | Persists per document. |
| `categoryStageComplete` | Terminal Part 2 state | True only when the final stable ID is completed; it does not activate `podcast`. |

## UI/source mapping rules

- Part 1 phrase marks and task contracts stay intact. When Part 2 is active, all completed Part 1 marks remain visible but Part 1 route stamps are replaced by document-level category stamps.
- DF8 is deliberately split into two steps because the email and booking calendar are separate contents-list documents on one printed page.
- DF11 records target the digitized handbook and biography sections on the restored native page. The original scan remains available through the same page for visual verification.
- The task stamp is a square A/B/C mark. Multi-task documents receive overlapping separate squares; uncertain documents receive a square `?` mark.
- Spotlight targets the native source heading or exact document anchor. Turning spotlight off removes all masks without changing state.
- The final Part 2 button locks on step 10. Stage 3 remains disabled.
