# 2021 DSE Paper 3 B2 Super Curation — Stage 2 source mapping and QA

## Scope

This release implements only Stage 2, **資料分類 / Data Categorization**. Stage 1 remains the prerequisite and Stages 3–5 remain locked. The interaction model follows the 2025 Super Curation references, while every title, page, person, date, task relationship, and teaching note below comes from the 2021 B2 paper.

Stage 2 is deliberately provisional. It teaches learners to sort a document from its title, type, writer/speaker, intended reader, date, explicit Stage 1 route, and likely task relationship before close reading. It does not extract sentence evidence, analyse the recording, reveal model answers, or begin writing.

## Stage 1 review corrections retained

- `To: Nico Lin`, `From: Anthony Au`, and `Subject: The Victoria Cup – Things to do` are all `noise` annotations. They render as red strike-through marks, not green source hints.
- The Boss Letter has exactly one round badge for each task: one `A` beside the Task A writing contract, one `B` beside the Task B writing contract, and one `C` beside the Task C writing contract.
- Stage 2 uses separate square document stamps. These are hidden when the learner returns to Stage 1, so the two marking systems never stack on the same view.

## 2021 source inventory and initial categorization

| Order | Stable step ID | Printed page / reader section | 2021 document | DOM target key and semantic locator | Initial classification | Why this is the correct initial classification | Data/code location |
|---:|---|---|---|---|---|---|---|
| 1 | `2021-category-volunteer-opportunity-notice` | 22 / `#page-5` | Volunteer opportunities notice sent to Hong Kong charities | `volunteer-notice` → exact `h2` text | A | Stage 1 explicitly routes the learner to the charity notice for Task A. | `super-curation-category-data.js:6`; resolver `super-curation.js:60` |
| 2 | `2021-category-charity-google-forms` | 22 / `#page-5` | Hong Kong Charity Google Forms | `charity-forms` → exact `h2` text | A | The forms are the applications submitted under the Task A volunteer notice. | `super-curation-category-data.js:17`; resolver `super-curation.js:61` |
| 3 | `2021-category-geeta-singh-letter` | 24 / `#page-7` | Letter to the Editor … from Ms. Geeta Singh | `singh-letter` → exact `h2` text | B | Stage 1 explicitly identifies this as Task B's complaint source. | `super-curation-category-data.js:28`; resolver `super-curation.js:63` |
| 4 | `2021-category-phone-transcript` | 25 / `#page-8` | Transcript of phone conversation between Sana Javed and Leon Barnes | `phone-transcript` → exact `h2` text | B | Stage 1 explicitly identifies it as a possible Task B supplementary source; its older external method still requires later adoption checking. | `super-curation-category-data.js:39`; resolver `super-curation.js:64` |
| 5 | `2021-category-bon-accord-news` | 26 / `#page-9` | Bon Accord News article · 22 April 2021 | `bon-accord-news` → `.masthead` starts with title | C | Stage 1 explicitly gives this article as the Task C starting point. | `super-curation-category-data.js:50`; resolver `super-curation.js:65` |
| 6 | `2021-category-summer-li-interview` | 27 / `#page-10` | Interview with singer Summer Li from Sonic Attack | `summer-li-interview` → `h2` starts with title | C | The article's comment thread indirectly routes the learner to this poster-related interview. | `super-curation-category-data.js:61`; resolver `super-curation.js:66` |
| 7 | `2021-category-committee-minutes` | 23 / `#page-6` | Minutes of the Victoria Cup Committee meeting | `committee-minutes` → exact `h2` text | A + B | Its agenda contains both charity/ball-kid material and ticket/Fanzone material. It is the required multi-task example. | `super-curation-category-data.js:72`; resolver `super-curation.js:62` |
| 8 | `2021-category-listening-concerns-arrangements` | 20 / `#page-3` | Concerns about Tournament and Special Arrangements | `listening-concerns-arrangements` → exact `.notes-form-body h3` text | B | From the Boss Letter alone, this is the closest match to Task B's requirement to present Ms Singh's various complaints and the organiser's responses. | `super-curation-category-data.js:83`; resolver `super-curation.js:67` |
| 9 | `2021-category-listening-tickets` | 20 / `#page-3` | Tickets | `listening-tickets` → exact `.notes-form-body h3` text | ? + red strike / excluded | The Boss Letter never identifies tickets as a required topic. Information learned later from Ms Singh's letter, the minutes, or the recording must not be back-projected into Stage 2. | `super-curation-category-data.js:94`; resolver `super-curation.js:68` |
| 10 | `2021-category-listening-activity-day` | 20 / `#page-3` | Activity Day | `listening-activity-day` → exact `.notes-form-body h3` text | ? + red strike / excluded | None of the three Stage 1 writing contracts asks for a separate Activity Day. | `super-curation-category-data.js:105`; resolver `super-curation.js:69` |
| 11 | `2021-category-listening-charities` | 20 / `#page-3` | Charities | `listening-charities` → exact `.notes-form-body h3` text | A | Task A explicitly handles charity selection and follow-up support. | `super-curation-category-data.js:116`; resolver `super-curation.js:70` |
| 12 | `2021-category-listening-advertising` | 20 / `#page-3` | Advertising | `listening-advertising` → exact `.notes-form-body h3` text | C | Task C explicitly handles the Victoria Cup promotional poster. | `super-curation-category-data.js:127`; resolver `super-curation.js:71` |
| 13 | `2021-category-listening-contact-details` | 20 / `#page-3` | Contact Details | `listening-contact-details` → exact `.notes-form-body h3` text | ? + red strike / excluded | Stage 1 already specifies all three recipients; contact details do not answer A, B, or C. | `super-curation-category-data.js:138`; resolver `super-curation.js:72` |

The Boss Letter on printed page 21 is not repeated as a Stage 2 category item because it is the completed Stage 1 task contract and routing source, not one of the documents being provisionally sorted. For all six listening-note subheadings, it is also the **only** permitted basis for the Stage 2 determination. Later knowledge from the source documents or recording cannot be used to justify an earlier stamp.

## Implementation map

| Concern | Implementation location |
|---|---|
| Thirteen 2021 records, metadata, initial/final possibilities, Traditional Chinese teaching notes, chronology/reliability cautions | `dist/paper3/2021-b2/super-curation-category-data.js:4` |
| Semantic DOM target resolution against exact 2021 headings | `dist/paper3/2021-b2/super-curation.js:59` |
| Stable Stage 1 + Stage 2 state, migration/sanitization, original-choice preservation | `dist/paper3/2021-b2/super-curation.js:150` |
| One document/subsection stamp holder per semantic heading; multi-task, excluded `?`, and red-strike handling | `dist/paper3/2021-b2/super-curation.js:145` and `dist/paper3/2021-b2/super-curation.js:359` |
| Fixed Golden Manual classification display with no learner option buttons | `dist/paper3/2021-b2/super-curation.js` |
| Stage rail, completion state, and Stage 3 lock | `dist/paper3/2021-b2/super-curation.js:439` |
| Stage 2 teaching card, metadata, summary, help, navigation | `dist/paper3/2021-b2/super-curation.js:589` |
| Forward/reverse Stage 1 ↔ Stage 2 transitions and saved completion | `dist/paper3/2021-b2/super-curation.js:647` |
| Stage 2 layout, stamps, summaries, responsive and reduced-motion behavior | `dist/paper3/2021-b2/super-curation-category.css:1` |
| Cache-safe parallel loading of Stage 1 and Stage 2 data/styles | `dist/paper3/native-facsimile.js` |

## Saved-state contract

The existing storage key remains `edmund-paper3-2021-b2-curation`. Existing Stage 1 fields and stable IDs remain valid. Stage 2 adds:

- `activeStage`
- `categoryStepId`
- `categoryCompletedIds`
- `categoryChoices`
- `categoryOriginalChoices`
- `categoryStageComplete`

An older Stage 1 save migrates by retaining all valid Stage 1 data and opening Stage 2 only when the saved Stage 1 completion can be verified from its final stable step ID. Invalid or unknown IDs are discarded. The first committed choice for every Stage 2 document is retained separately from later revisions.

## Browser QA completed

- All JavaScript files pass `node --check`; the repository passes `git diff --check`.
- Fresh Stage 1 completion transitions to Stage 2 step 1 of 13.
- The Stage 1 Boss Letter shows all three required red strikes and exactly `A`, `B`, `C` as its three round badges.
- All thirteen Stage 2 steps advance in order, and reverse navigation crosses safely back to the final Stage 1 step.
- Stage 2 presents the Golden Manual classification directly: no “你會先把…” prompt and no A/B/C/Not-used option buttons appear on any item.
- The A+B multi-task example, summary counts, and document/subsection stamps update together automatically.
- The listening note sheet title has no blanket question mark. Using the Boss Letter alone, `Concerns…` receives B, `Charities` receives A, and `Advertising` receives C. `Tickets`, `Activity Day`, and `Contact Details` receive `?` stamps and red strikes.
- A Stage 2 version change resets only the Stage 2 classification state, preventing an older saved `Tickets → B` choice from surviving this correction; completed Stage 1 work is preserved.
- Reload was verified at Stage 2 first, middle, and last positions.
- Stage rail navigation returns to completed Stage 1 and then back to Stage 2 without losing categorization state.
- Spotlight on/off was verified; category stamps are hidden in Stage 1.
- Stage 2 completion remains on the final step with `Stage 2 已完成 ✓`; Stages 3–5 remain locked and no Stage 3 content is disclosed.
- Wide desktop layout was visually checked at 1265 × 713.

## Stage 3 plan (not implemented)

Stage 3 should consume the unchanged Stage 2 stable IDs and both original/current classification choices. It should introduce recording controls and note capture only after explicit approval, split the Zoom recording into navigable teaching units, distinguish speaker/claim/update/correction, and revise the initially unconfirmed note sheet at section level. It must not alter the Stage 1 step sequence or overwrite Stage 2's original-choice audit trail.
