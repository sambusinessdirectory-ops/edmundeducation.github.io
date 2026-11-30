# 2020 B2 Super Curation Part 2 implementation and QA report

Revision: `2020-b2-part2-v6`

## Outcome and scope

Part 2 / Stage 2 Data Categorization is implemented in the native 2020 B2 reader. It begins only after the 68-step Part 1 sequence is complete. Its first explicit step reopens Ellen Ochoa's instruction email with every completed Stage 1 annotation visible as the classification contract; it then presents one classification step for each of the nine relevant 2020 source documents, explicitly labels all six podcast note-sheet sub-headings, and ends with a separate completion step.

Part 1's 68 stable IDs and authored records remain unchanged. Stages 3–5 remain visible but disabled. No podcast transcript, sentence-level Data File extraction, model answer or writing workflow has been added.

## Teaching flow

Stage 2 deliberately separates whole-document relevance from sentence-level usability:

1. open Stage 2 on a dedicated, non-classifiable boss-letter authority review with every completed Stage 1 annotation and A/B/C paragraph badge visible;
2. read the document title and the Part 1 source route;
3. identify document form, writer/speaker, intended reader and date/time;
4. review the initial A/B/C hypothesis;
5. inspect all six podcast sub-headings individually: Mars Oxygen, Mars Temperature, Mars Dust storms and Star Pod Adventure Camp are marked `不取材`; Tarkov is Task A; Open Day is Task C;
6. keep more than one task where the document genuinely serves several task sections;
7. keep `尚待確認` where a heading suggests relevance but later listening or reading must verify it;
8. show the authored provisional route through source-local A/B/C/?/不取材 stamps, without a separate page-wide task-choice form;
9. open `日後核對方向` to see the later verification route and misclassification risk;
10. advance one source or sub-heading at a time, with an in-reader A/B/C/?/不取材 stamp on every visited target;
11. complete Stage 2, with Stage 3 still locked.

## Seventeen-step sequence

| Order | Stable ID | Source | Initial classification |
| ---: | --- | --- | --- |
| 1 | `2020-category-boss-letter-authority` | Data File p.4 annotated instruction email | classification authority; no reclassification controls |
| 2 | `2020-category-listening-note-sheet` | Data File p.3 podcast note sheet | A + C + `尚待確認` |
| 3 | `2020-category-note-mars-oxygen` | Podcast · Dangers of Mars: Oxygen | 不取材 |
| 4 | `2020-category-note-mars-temperature` | Podcast · Dangers of Mars: Temperature | 不取材 |
| 5 | `2020-category-note-mars-dust-storms` | Podcast · Dangers of Mars: Dust storms | 不取材 |
| 6 | `2020-category-note-tarkov` | Podcast · Tarkov | A |
| 7 | `2020-category-note-adventure-camp` | Podcast · Star Pod Adventure Camp | 不取材 |
| 8 | `2020-category-note-open-day` | Podcast · Open Day | C |
| 9 | `2020-category-management-committee-minutes` | Data File p.5 committee minutes | A + B + C |
| 10 | `2020-category-tarkov-powerpoint-slide` | Data File p.6 legacy Tarkov slide | A |
| 11 | `2020-category-standard-medical-form` | Data File p.6 medical form | B |
| 12 | `2020-category-instructor-feedback` | Data File p.7 instructor feedback | A |
| 13 | `2020-category-locae-foundation-letter` | Data File p.8 Locae letter | C |
| 14 | `2020-category-mat-engineering-assessment` | Data File p.9 M.A.T. assessment | B |
| 15 | `2020-category-star-pod-website` | Data File p.10 website | C + `尚待確認` |
| 16 | `2020-category-space-capsule-feasibility` | Data File p.11 capsule assessment | C |
| 17 | `2020-category-complete` | Stage 2 completion | completion record |

The full source-document audit is in `docs/paper3/2020_B2_PART2_SOURCE_INVENTORY.md`; the generated source-to-code ledger is in `docs/paper3/2020_B2_PART2_SOURCE_MAPPING.md`.

## State, migration and re-entry

- The existing local-storage key remains `edmund-paper3-2020-b2-curation-v1` so approved Part 1 progress is not stranded.
- The persisted schema is now 5: schemas 1–4 all migrate forward without changing the local-storage key.
- A completed schema-1 Part 1 state migrates directly to the boss-letter authority review while retaining all 68 completed IDs, bookmarks, help drafts and spotlight preference.
- A schema-2 Stage 2 save retains its classifications but reopens at the boss-letter authority review and resets invalid Stage 2 completion.
- A schema-3 save also reopens at the new authority review with `0/17` Stage 2 progress, so prior completion IDs cannot bypass the missing first step.
- Every source document projects its authored provisional task route onto the authentic source target. Schema-4 checkbox edits reset to those authored routes because the page-wide choice form no longer exists.
- Stage 1 and Stage 2 have independent current-step IDs and completion lists.
- Reloads restore the beginning, middle and completed Stage 2 positions. Learners can re-enter Stage 1 and return to the exact saved Stage 2 position.

## Acceptance evidence

| Requirement | Authoritative evidence | Result |
| --- | --- | --- |
| Part 1 preserved | The parsed 68-record `steps` array is identical to the approved Part 1 source archive; the Part 1 browser regression exercises all 68 | Pass |
| Stage 1 → Stage 2 transition | Part 1 terminal button changes stage and restores after reload | Pass |
| Boss-letter authority step | Stage 2 opens at `1/17` on Ellen's full instruction email; every completed mark and all three A/B/C paragraph badges are visible, classification controls are absent, and unrelated Stage 1 pages remain unmarked | Pass |
| One step per relevant document | Nine document records and nine inventory rows | Pass |
| Every podcast sub-heading labeled | Six separate stable steps and six stamps: four `不取材`, `Tarkov` → A, `Open Day` → C | Pass |
| A, B and C cases | Tarkov slide, medical form and Locae letter captures/assertions | Pass |
| Multi-task case | Committee minutes initial A+B+C | Pass |
| Uncertain case | Note sheet A+C+? and website C+? | Pass |
| Traditional Chinese teaching | Every record has a Chinese initial reason, later-verification reminder, risk and help text | Pass |
| No page-wide task-choice form | Browser test asserts that neither `你會先標哪個任務？` nor `#curation-task-controls` exists on authority, source, excluded or completion steps | Pass |
| Forward/backward navigation | Browser test completes 16 non-final records and reverses from position 16 to 0 without future stamps | Pass |
| Saved state and schema migration | Browser test verifies schema 1, schema 2, schema 3 and schema 4 migrations into schema 5; legacy checkbox edits reset to authored routes | Pass |
| Completion and re-entry | Final reload, Stage 1 re-entry and return to the completed Stage 2 step are asserted | Pass |
| Spotlight on/off | Zero masks off, four masks on, source outline retained | Pass |
| Bookmark and contextual help | Stage 2 bookmark saves by stable document ID; a per-document question draft is saved locally and not sent | Pass |
| Keyboard access | Focus-visible CSS and Enter activation for document stamps are asserted | Pass |
| Wide layout | 2520×1512 run asserts separate 420px teaching dock and reader region | Pass |
| Stage 3–5 boundary | Podcast, Data File reading and Writing buttons stay disabled before and after Stage 2 completion | Pass |
| Console health | No browser `console.error` or uncaught page error during either regression | Pass |

## Verification commands and results

- `node --check paper3/2020-b2/super-curation-data.js` — pass.
- `node --check paper3/2020-b2/super-curation.js` — pass.
- `node --check tools/test-2020-b2-super-curation-part2.mjs` — pass.
- `node tools/generate-2020-b2-part2-source-mapping.mjs` — generated 17 mapped records.
- `node tools/test-2020-b2-super-curation-part1.mjs` against the local preview — pass: 68 steps, exact targets, routes, help, bookmarks, reloads, spotlight, reverse navigation and four wide captures.
- `node tools/test-2020-b2-super-curation-part2.mjs` against the local preview — verifies all four migrations, complete removal of the page-wide task-choice form, the explicit boss-letter authority step and retained annotations, nine documents, six labeled podcast sub-headings, authored A/B/C routes, four excluded branches, multi-task, uncertainty, reloads, reverse navigation, spotlight, completion/re-entry and locked later stages.
- Approved Part 1 archive comparison — pass: all 68 parsed teaching records are identical to `2020-b2-stage1-source.zip`.
- `git diff --check` for the 2020 implementation, tests and documentation — pass.

## Screenshot evidence

All captures use the verified non-spotlight display and were visually inspected. Seven standard acceptance captures are 2520×1512; the dedicated podcast-subheading capture is 2520×2100 so all six printed headings and labels fit in one image.

- `2020-b2-stage2-00-boss-letter-annotations-wide.png` — Stage 2 step 1/17 is the boss-letter authority review; the full email, every completed mark and all A/B/C badges are visible.
- `2020-b2-stage2-01-first-wide.png` — first document, A+C+? and source metadata.
- `2020-b2-stage2-01b-podcast-subheadings-wide.png` — all six podcast sub-headings with explicit A/C/不取材 labels.
- `2020-b2-stage2-02-task-a-wide.png` — Task A legacy Tarkov document.
- `2020-b2-stage2-03-task-b-wide.png` — Task B medical document.
- `2020-b2-stage2-04-task-c-wide.png` — Task C Locae request letter.
- `2020-b2-stage2-05-multi-wide.png` — committee minutes with the authored A+B+C route and no page-wide task-choice form.
- `2020-b2-stage2-06-final-wide.png` — completed 17/17 Stage 2 state with later stages locked.

## Files in this implementation

- `paper3/2020-b2/index.html` — Part 2 cache version for the existing scoped assets.
- `paper3/2020-b2/super-curation-data.js` — preserved Part 1 records plus seventeen Stage 2 records.
- `paper3/2020-b2/super-curation.js` — two-stage controller, retained boss-letter annotations, migration, authored source-local stamps, completion and re-entry.
- `paper3/2020-b2/super-curation.css` — Stage 2 metadata, controls, stamps, focus and responsive presentation.
- `tools/test-2020-b2-super-curation-part1.mjs` — updated regression for the approved Stage 1→2 handoff.
- `tools/test-2020-b2-super-curation-part2.mjs` — complete Stage 2 browser acceptance test and screenshot capture.
- `tools/generate-2020-b2-part2-source-mapping.mjs` — generated source-to-code mapping.
- `docs/paper3/2020_B2_PART2_SOURCE_INVENTORY.md` — independent 2020 document audit.
- `docs/paper3/2020_B2_PART2_SOURCE_MAPPING.md` — generated seventeen-record ledger.
- `docs/paper3/2020_B2_PART2_IMPLEMENTATION_QA.md` — this report.
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json` — governance evidence.

## Decisions and remaining uncertainty

- The podcast note sheet is initially A+C, not B: Part 1 assigns recording notes to A and C, while Task B's official source is the Data File only. It remains uncertain because headings alone cannot prove which recorded facts are useful.
- The website is initially C+? because its Open Day post may support Task C, while a second Adventure Camp post on the same page may be irrelevant. Stage 4 must split the posts by date and purpose.
- Last year's Tarkov slide remains A-relevant but explicitly carries an outdated-material warning. Relevance does not validate every legacy detail.
- Page 6 is two documents, not one classification unit.

## Part 3 plan — not implemented

The next stage should be a separate Podcast workflow that keeps the current Stage 2 classifications visible as hypotheses. It should:

1. establish an audited speaker/segment inventory from the 2020 recording and official transcript authority;
2. create stable note IDs under the printed note-sheet headings;
3. reveal one verified listening fact at a time without importing Stage 4 sentence analysis;
4. let learners confirm, revise or reject only the note-sheet classifications affected by the recording;
5. retain source timestamps/speaker attribution and distinguish spoken fact from inference;
6. add schema-6 migration without changing Part 1 or Part 2 IDs;
7. keep Stage 4 and Stage 5 disabled;
8. add forward/reverse/reload/spotlight/accessibility tests and first/middle/multi-task/final screenshots.

This is a plan only; no Part 3 data, transcript content or controls are present in the current implementation.
