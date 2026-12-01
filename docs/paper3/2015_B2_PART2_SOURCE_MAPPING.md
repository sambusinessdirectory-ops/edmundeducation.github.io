# 2015 DSE Paper 3 B2 · Part 2 source-to-code mapping

This release ledger connects every learner-facing Part 2 step to the authentic 2015 source and its paper-specific implementation record. The fuller metadata, possible later classification and audit rationale are in `2015_B2_PART2_SOURCE_INVENTORY.md`.

| Step ID | 2015 page | Document title | Native DOM target | Initial task | Classification reason | Implementation location |
|---|---:|---|---|---|---|---|
| `p2-doc-ultimatum-information` | 4 | Information page for Ultimatum Products | `#page-4 .bubble-email > h2:nth-of-type(2)` | A | Boss letter explicitly points to the supplier page for the product enquiry. | `paper3/2015-b2/super-curation-stage2-data.js:8` |
| `p2-doc-myface` | 5 | Bubblegum MyFace Page | `#page-5 .bubble-myface > h2` | A | Boss letter names MyFace as the source for popularity and suggestions. | `paper3/2015-b2/super-curation-stage2-data.js:18` |
| `p2-doc-anca-email` | 6 | Email from Anca Ma to Starsky Chung | `#page-6 .bubble-email > h2:first-of-type` | B | Task B must answer Ms Ma’s questions and concerns. | `paper3/2015-b2/super-curation-stage2-data.js:28` |
| `p2-doc-hket-article` | 7 | Article from The Hong Kong Economic Times | `#page-7 .bubble-newspaper > h2` | B | Landmark recognition is indirectly relevant to persuading the filming venue. | `paper3/2015-b2/super-curation-stage2-data.js:38` |
| `p2-doc-skype-chat` | 8 | Skype chat between Eduardo de Luca and Malcolm Parker | `#page-8 .bubble-skype > h2` | B | The director/chat title suggests filming first; later reading can add C. | `paper3/2015-b2/super-curation-stage2-data.js:48` |
| `p2-doc-gossip-week` | 9 | Article from Gossip Week magazine | `#page-9 .bubble-gossip > h2:first-of-type` | C | Boss letter explicitly requires a response to Gossip Week’s claims. | `paper3/2015-b2/super-curation-stage2-data.js:58` |
| `p2-doc-equipment-email` | 9 | Email from Eduardo de Luca to Malcolm Parker | `#page-9 .bubble-gossip > h2:nth-of-type(2)` | B | The equipment-list subject connects to venue concerns. | `paper3/2015-b2/super-curation-stage2-data.js:68` |
| `p2-doc-news-transcript` | 10 | Extract of transcript of UK news programme A Closer Look at the Week’s News | `#page-10 .bubble-transcript > h2` | C | The news/case-study form matches the requested similar incidents. | `paper3/2015-b2/super-curation-stage2-data.js:78` |
| `p2-note-performance` | 3 | Performance at Atlantic Plaza | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(1)` | Uncertain | The heading does not answer any task contract; later checking excludes it. | `paper3/2015-b2/super-curation-stage2-data.js:88` |
| `p2-note-music-video` | 3 | Music Video (May 19) | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(2)` | B | Music video and 19 May match the Peak Sky Deck filming task. | `paper3/2015-b2/super-curation-stage2-data.js:98` |
| `p2-note-interview-rules` | 3 | Rules about interviews with band | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(3)` | Uncertain | None of the three task contracts asks for interview rules. | `paper3/2015-b2/super-curation-stage2-data.js:108` |
| `p2-note-merchandise` | 3 | Merchandise / Souvenirs for Asian Tour | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(4)` | A | Merchandise/souvenirs directly match the supplier email. | `paper3/2015-b2/super-curation-stage2-data.js:118` |

## Shared runtime locations

- Native target binding and category stamp hosts: `paper3/2015-b2/super-curation.js` (`categorySteps` initialization and the target-binding loop).
- Stable schema 1→2 restoration and category persistence: `paper3/2015-b2/super-curation.js` (`blankState`, `restore`, `persist`).
- Provisional choices, multi-task/uncertain interaction and progressive projection: `paper3/2015-b2/super-curation.js` (`categoryChoice`, `syncCategoryStamp`, `render`).
- Stage transition, Previous/Next, return/re-entry and final Stage 2 completion: `paper3/2015-b2/super-curation.js` (`setCurrent`, `setStage`, navigation listeners).
- Visual category controls and stamps: `paper3/2015-b2/super-curation.css` under “2015 Part 2: document-level provisional categorization”.
