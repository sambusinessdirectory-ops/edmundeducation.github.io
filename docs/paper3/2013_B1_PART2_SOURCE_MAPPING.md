# 2013 B1 Super Curation · Stage 2 source mapping

- Lesson version: `2013-b1-stage2-v1.0.1`
- Source surface: `paper3/2013-b1/index.html`
- Teaching data: `paper3/2013-b1/super-curation-stage2-data.js`
- Controller: `paper3/2013-b1/super-curation.js`

| Stable Stage 2 step ID | 2013 page | Document title / exact phrase | DOM target | Initial classification | Reason | Implementation location |
|---|---|---|---|---|---|---|
| `2013-b1-category-wto-statistics` | DF p.5 | Travel statistics from the World Travel Organisation | `#source-2013-b1-wto` | A | Boss Letter explicitly names the WTO statistics for Task A. | `paper3/2013-b1/super-curation-stage2-data.js:17` |
| `2013-b1-category-holiday-adverts` | DF p.5 | Advertisements from holiday companies | `#source-2013-b1-holiday-adverts` | C | Boss Letter says the travel adverts “might help” Task C. | `paper3/2013-b1/super-curation-stage2-data.js:29` |
| `2013-b1-category-beacon-hotel` | DF p.6 | Webpage for the Beacon Hotel | `#source-2013-b1-beacon` | C | Boss Letter explicitly names the Beacon Hotel webpage for Task C. | `paper3/2013-b1/super-curation-stage2-data.js:41` |
| `2013-b1-category-airport-committee` | DF p.7 | Press conference excerpt from the International Airport Committee | `#source-2013-b1-airport-committee` | A | Boss Letter explicitly names the press-conference excerpt for Task A. | `paper3/2013-b1/super-curation-stage2-data.js:53` |
| `2013-b1-category-travel-bloggers` | DF p.7 | Travel bloggers webpage | `#source-2013-b1-travel-bloggers` | A+C | Boss Letter names the same webpage under both Task A and Task C. | `paper3/2013-b1/super-curation-stage2-data.js:65` |
| `2013-b1-category-sales-minutes` | DF p.8 | Minutes from sales meeting at Asia Life magazine | `#source-2013-b1-sales-minutes` | B | Boss Letter routes Task B to the last sales-meeting minutes. | `paper3/2013-b1/super-curation-stage2-data.js:77` |
| `2013-b1-category-plaza-advert` | DF p.9 | Advertisement for the next issue from the Plaza Hotel | `#source-2013-b1-plaza-advert` | B | Boss Letter routes Task B to the advert and sales-team notes. | `paper3/2013-b1/super-curation-stage2-data.js:89` |
| `2013-b1-category-podcast-overview` | DF p.3 | Listening note-taking sheet for podcast of Travel Report show | `#source-2013-b1-travel-report-notes` | Overview only | The sheet is routed to A and C, but its five headings must be classified separately. | `paper3/2013-b1/super-curation-stage2-data.js:104` |
| `2013-b1-category-note-why-people-travel` | DF p.3 | Why people travel | `#source-2013-b1-note-why` | A | Task 5 requests six reasons people travel. | `paper3/2013-b1/super-curation-stage2-data.js:114` |
| `2013-b1-category-note-tourism-past` | DF p.3 | Information about travel and tourism in the past | `#source-2013-b1-note-past` | Listening-only | The learner must take notes, but Tasks 5–7 do not request past-tourism content. | `paper3/2013-b1/super-curation-stage2-data.js:124` |
| `2013-b1-category-note-adrian-statistics` | DF p.3 | Adrian’s statistics | `#source-2013-b1-note-adrian` | A | Task 5’s destination fields correspond to this native table heading. | `paper3/2013-b1/super-curation-stage2-data.js:134` |
| `2013-b1-category-note-unusual-hotels` | DF p.3 | Unusual hotels | `#source-2013-b1-note-hotels` | C | Task 7 is the unusual-hotels article and routes to the podcast notes. | `paper3/2013-b1/super-curation-stage2-data.js:144` |
| `2013-b1-category-note-effects` | DF p.3 | Effects of travel and tourism | `#source-2013-b1-note-effects` | Listening-only | B1 Tasks 5–7 do not request tourism effects; the B2 route must not be transferred. | `paper3/2013-b1/super-curation-stage2-data.js:154` |

The seven written-document decisions are confirmed by the exact Boss Letter routes already mapped in `docs/paper3/2013_B1_STAGE1_SOURCE_MAPPING.md`. Podcast heading decisions are confirmed by the native p.3 headings and the Task 5/7 QAB answer frames; Stage 2 does not supply any missing recording content.

