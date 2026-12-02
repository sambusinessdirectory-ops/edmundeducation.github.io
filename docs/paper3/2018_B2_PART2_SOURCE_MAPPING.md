# 2018 B2 Super Curation Part 2 source mapping

Scope: Stage 2 (`資料分類`) only. The 13-step sequence contains 12 classification decisions and one terminal screen. Initial classifications are an index for later evidence work, not evidence conclusions.

| # | Stable step ID | Reader / source page | DOM destination | Initial → possible final | Source decision |
| ---: | --- | --- | --- | --- | --- |
| 1 | `2018-category-anita-gamezstart-blog` | DF 5 / PDF 35 | `#page-5 .game-blog h2` | A → A | Gamezstart funding source; personal-viewpoint risk |
| 2 | `2018-category-melaka-acorn-grant` | DF 6–7 / PDF 36–37 | `#page-6 .game-bank h2` | A → A | Part 1 explicitly names MelakaBank; two pages form one document |
| 3 | `2018-category-questionnaire-results` | DF 8 / PDF 38 | `#page-8 .game-questionnaire h2` | C → C | Part 1 explicitly names questionnaire results for artwork feedback |
| 4 | `2018-category-crossroads-email-thread` | DF 9 / PDF 39 | `#page-9 .game-email-thread h2` | B → B | Part 1 explicitly names Angel/Tommy exchange; chronology risk |
| 5 | `2018-category-staff-skype-chat` | DF 10 / PDF 40 | `#page-10 .game-skype h2` | C → B+C | Staff-comments route initially suggests C; close reading can add B |
| 6 | `2018-category-mabel-artwork-email` | DF 11 / PDF 41 | `#page-11 .game-email-thread h2` | C → C | Internal artwork comments for Task C |
| 7 | `2018-category-listening-note-sheet` | DF 3 / PDF 33 | `#page-3 .game-notes h2` | A+C → A+C | Podcast is an explicit source for both A and C |
| 8 | `2018-category-note-company-information` | DF 3 / PDF 33 | first `.note-block label` | uncertain → unclassified | No direct Boss Letter requirement; likely background |
| 9 | `2018-category-note-funding` | DF 3 / PDF 33 | second `.note-block label` | A → A | Funding heading directly matches Task A |
| 10 | `2018-category-note-first-game` | DF 3 / PDF 33 | third `.note-block label` | uncertain → unclassified | First game is not requested; likely distraction |
| 11 | `2018-category-note-latest-game` | DF 3 / PDF 33 | fourth `.note-block label` | uncertain → unclassified | Contextually related but not yet tied to a deliverable |
| 12 | `2018-category-note-advice-latest-game` | DF 3 / PDF 33 | fifth `.note-block label` | C → C | Eric Park advice route initially maps to Task C |
| 13 | `2018-category-complete` | DF 3 / PDF 33 | `#page-3 .game-notes` | — | Derived completion state; Stage 3 remains closed |

## State and controller mapping

- Data schema and inventory: `paper3/2018-b2/super-curation-data.js` (`categories`).
- Stable schema-2 state and explicit schema-1 migration: `paper3/2018-b2/super-curation.js` (`sanitize`).
- Original vs current classification: `categorySelections[id].originalTasks`, `originalUncertain`, `currentTasks`, `uncertain`; `revisedTasks` is reserved and stays `null` in Stage 2.
- Safe reverse projection: `syncCategoryStamps()` removes every stamp and reprojects only records at or before the current Stage 2 index.
- Stage switch and completion: `setStage()`, Part 1 final transition, and `stage2Complete`; Stages 3–5 remain disabled.
- Navigation: current-stage step dropdown, cross-stage bookmark dropdown, previous/next, keyboard arrows, and stage-rail buttons.
- Visual focus: category target outline, task/uncertain stamp, spotlight masks, help, and revision guidance.

## Authorities

- `2018_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md` (authoritative 2018 source analysis; SHA-256 `b1bd99a343ee561147e465648bd8041ebc2643bef2871834261732776e334d69`).
- 2025 Golden Manual v8.2, Stage 2 guidance: classify before extraction; start provisionally from document titles and task contracts; revise after reading; preserve multi-task possibilities.
- `2025_B2_Super_Curation_Line_by_Line.md` and the actual `paper3/2025-b2/` Stage 2 implementation, used for interaction behavior only. No 2025 content was imported.
