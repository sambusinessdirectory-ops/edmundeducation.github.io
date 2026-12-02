# 2015 DSE Paper 3 B2 · Part 2 source inventory

Status: reviewed for the Stage 2 Data Categorization implementation on 17 November 2026.

## Scope and method

Stage 2 classifies source documents from their title, document type, metadata and Part 1 route before detailed reading. The Malcolm Parker boss letter is not repeated: Stage 1 already teaches it as the instruction source. Pages 1–2 are cover/situation/navigation material, not task evidence documents. The authentic page 3 note sheet is classified one printed heading at a time. Pages 4 and 9 contain two separate documents, so their headings receive separate records and separate DOM targets.

Reference behavior comes from the 2025 implementation and Golden Manual: provisional labels may be revised, cross-task use adds a label, authentic note headings remain native, and uncertain/noise headings are not forced into A/B/C. The supplied full/Stage-2 annotated 2025 PDF was unavailable at its stated path during this audit; the preserved 2025 source, Golden Manual, 2015 native reader, and supplied 2015 deep analysis were used instead.

Task labels in the interface are A/B/C, corresponding to official Tasks 8/9/10.

## Inventory

| Stable ID | Page | Native DOM target | Title / type | Writer, reader, date | Part 1 source reference | Initial classification | Possible classification after reading | Reason |
|---|---:|---|---|---|---|---|---|---|
| `p2-doc-ultimatum-information` | 4 | `#page-4 .bubble-email > h2:nth-of-type(2)` | Information page for Ultimatum Products / supplier information page | Ultimatum Products; prospective customer; date not printed | `p1-task-a-source-ultimatum-page`, `p1-route-a-ultimatum-page` | A | A | Boss letter directly names this supplier page for the product enquiry. |
| `p2-doc-myface` | 5 | `#page-5 .bubble-myface > h2` | Bubblegum MyFace Page / social page | Bubblegum; fans; “8 days ago” | `p1-task-a-source-myface-selection`, `p1-route-a-myface-page` | A | A | Boss letter identifies it as the source for popularity and suggestions. |
| `p2-doc-anca-email` | 6 | `#page-6 .bubble-email > h2:first-of-type` | Email from Anca Ma to Starsky Chung / reply thread | Anca Ma to Starsky Chung, 10 Apr 2015; embedded Starsky enquiry dated 2 Apr | `p1-task-b-source-anca-response`, `p1-route-b-anca-response` | B | B | Task B must answer Ms Ma’s questions and concerns. |
| `p2-doc-hket-article` | 7 | `#page-7 .bubble-newspaper > h2` | Article from The Hong Kong Economic Times / newspaper article with survey tables | Newspaper publisher/readers; author and date not printed | `p1-task-b-required-concerns` | B | B | The title and landmark survey can indirectly support the filming-location case. |
| `p2-doc-skype-chat` | 8 | `#page-8 .bubble-skype > h2` | Skype chat between Eduardo de Luca and Malcolm Parker / instant-message conversation | Eduardo de Luca and Malcolm Parker; 13 Apr 2015 | `p1-task-b-required-concerns`, `p1-task-c-required-respond-claims` | B | B + C | The director/chat title first suggests the video task; reading later reveals material relevant to the publicity response as well. |
| `p2-doc-gossip-week` | 9 | `#page-9 .bubble-gossip > h2:first-of-type` | Article from Gossip Week magazine / magazine report | Bob Murdoch; magazine readers; 14 Mar 2015, 8:35pm GMT | `p1-task-c-publicity-context`, `p1-route-c-gossip-week` | C | C | Boss letter explicitly requires a response to Gossip Week’s claims. |
| `p2-doc-equipment-email` | 9 | `#page-9 .bubble-gossip > h2:nth-of-type(2)` | Email from Eduardo de Luca to Malcolm Parker / equipment-list email | Eduardo to Malcolm; 13 Apr 2015 | `p1-task-b-required-concerns` | B | B | The subject and document type connect to filming-equipment concerns. |
| `p2-doc-news-transcript` | 10 | `#page-10 .bubble-transcript > h2` | A Closer Look at the Week’s News / news transcript | Reporter, Bernie Lee, police, Donna Rae and Mark Nelson; TV audience; date not printed | `p1-task-c-required-similar-incidents`, `p1-route-c-news-transcript`, `p1-task-c-restriction-no-direct-quotes` | C | C | Its transcript/case-study form matches the required similar incidents and factual response. |
| `p2-note-performance` | 3 | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(1)` | Performance at Atlantic Plaza / note field | Candidate’s notes from Skype conference, 2 Apr 2015 | `p1-situation-recording-source-and-speakers` | Uncertain | Not A/B/C | The heading alone does not answer a task; later checking shows a separate performance schedule. |
| `p2-note-music-video` | 3 | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(2)` | Music Video (May 19) / note field | Candidate’s notes from Skype conference, 2 Apr 2015 | `p1-task-b-required-concerns` | B | B | Music video and date match the Peak Sky Deck filming task. |
| `p2-note-interview-rules` | 3 | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(3)` | Rules about interviews with band / note field | Candidate’s notes from Skype conference, 2 Apr 2015 | `p1-situation-recording-source-and-speakers` | Uncertain | Not A/B/C | Topic similarity can mislead; none of the three task contracts asks for interview rules. |
| `p2-note-merchandise` | 3 | `#page-3 .conference-notes .notes-form-body > h3:nth-of-type(4)` | Merchandise / Souvenirs for Asian Tour / note field | Candidate’s notes from Skype conference, 2 Apr 2015 | `p1-task-a-source-skype` | A | A | Merchandise/souvenirs directly match the supplier email. |

## Coverage assertions

- Eight post-instruction source documents are represented once each.
- Both page 9 documents have independent records and independent headings.
- All four authentic note-sheet headings are represented once each; no field is merged or invented.
- Every record has a stable ID, source page, exact native selector, title/type, metadata, Part 1 reference, provisional category, possible later category and reason.
- Stage 2 contains no sentence-level evidence extraction and no Stage 3–5 implementation.

## Reference record

- 2025 reference implementation: `paper3/2025-b2/super-curation.js`, especially its `categoryPages`, `noteSheetMarks`, category controls and stamp projection.
- Golden Manual 2025 B2 v8.2: page 56 (five-stage journey and provisional Stage 2 model), page 127 (stamps and cross-task discovery), pages 152–154 (authentic per-heading note-sheet ownership).
- 2015 native source: `paper3/2015-b2/index.html`.
- 2015 source reasoning: `2015_B2_Fact_Line_Deep_Analysis.md` supplied by the user.
