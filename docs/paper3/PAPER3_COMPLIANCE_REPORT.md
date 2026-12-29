# Paper 3 compliance report

Compliance revision: `paper3-2023-b2-evidence-writing-20261229-startup`

## 2023 B2 · From listening evidence to three complete models · 29 December 2026

The [2023 B2 reader](/paper3/2023-b2/curation/index.html?curation=1) opens all five chapters. Selecting a chapter does not complete earlier work. If an older save matches the previous bulk completion pattern, the reader retains an exportable snapshot and places the uncertain listening history back into review. Its history cannot distinguish a genuine pause from an automatically granted stop. This migration preserves personal text that differs from generated note lines.

### What the learner encounters

The original 219 reading IDs remain stable. The separate D10 acknowledgement, `p10-u51`, is Type 6 and earns no content point. All 428 supplied components are accounted for. There are 28, 21, 46, 27, 47 and 51 readings on pages 5 through 10. Eight cross-checks each return to their source. These 220 readings, 16 comparison steps, ten listening checks and one audit give 247 steps.

| After | Task | Confirmed cues | What changes |
|---|---|---|---|
| D7 u26 | 8 | 05, 06, 07 | Separate the flood, the disputed hygiene account and the reason William’s eyes watered. The chat states that cleaning footage was cut. Handwashing is an inference. |
| D8 u18 | 9 | 08, 09, 10, 12 | Connect social media and fire safety to job needs. Distinguish the annual review credit from the reward for the first ten to complete all three courses. |
| D8 u25 | 10 | 14, 15, 16 | Confirm the title, the first fully interactive online TV cooking show, the viewers’ choice of ingredients and a fully live broadcast. |

Cues 01–04, 11 and 13 stay in listening. Cue 17 closes the meeting. Thirty-five distinct claims can be supported by print alone. With all ten checks the 45 claims split into 13, 20 and 12. These are teaching records, not an exam mark allocation.

The 46 writing units cover the announcement, staff email with Subject, and spoken promotion with production notes kept separate. Ninety keywords and 46 structure spans support individual explanations. The 59 print and 26 meeting visits each return to the same unit, giving 216 steps. An unavailable recording stays pending.

### Opening a chapter on a fresh visit

The reader waits for the guide and native answer sheets to be styled before offering the chapter controls. A failed stylesheet gives the learner a reload button. The original desktop test could issue a click before the writing layout was ready. The startup test holds back the native stylesheet, then checks that the first heading stays visible after a single click. It also exercises immediate and delayed stylesheet failures and a successful reload in Chromium and WebKit.

### Verification scope and sources

The technical checks below cover the reader and its evidence. The generated source ledger keeps its independent review status. Publishing permission is separate from certification of the supplied teaching records. The standard is Golden Manual v8.2 pp. 6–7, 13, 19–22, 125–129, 142–149 and 177–183. The 2025 line-by-line reference and source were checked at super-curation.js L14–15, L94, L214, L256–273, L337–359, L535–605, L651–696, L766–810 and L869–919. See the [2023 source mapping](2023_B2_STAGE4_SOURCE_MAPPING.md). The machine ledger records digests, requirements, references and commands per path.

Use Playwright with a local HTTP server at the repository root. Set `URL` to the 2023 B2 lesson, for example `http://127.0.0.1:4173/paper3/2023-b2/curation/?curation=1`. Save the complete changed path list in `/tmp/paper3-2023-b2-paths.txt`. The Safari test can also use a configured SafariDriver session. A run with `PAPER3_ENGINE=webkit` records WebKit.

```sh
python3 tools/build-2023-b2-reader.py
node tools/validate-2023-b2-verbatim.mjs
node tools/paper3/validate-v7-requirements.mjs
python3 tools/paper3/test-2023-b2-stage4-ledger.py
node tools/check-2023-b2-v7.cjs "$URL"
node tools/paper3/test-2023-b2-page10-annotations.cjs
node tools/paper3/test-2023-b2-lifecycle.cjs chromium
node tools/paper3/test-2023-b2-integrity.cjs chromium
node tools/paper3/test-2023-b2-integrity.cjs webkit
PAPER3_ENGINE=webkit node tools/paper3/test-2023-b2-source-ranges.cjs "$URL"
PAPER3_ENGINE=webkit node tools/paper3/test-2023-b2-stage4-safari.mjs "$URL" /tmp/paper3-2023-b2-proof
node tools/paper3/test-2023-b2-startup.cjs
node tools/paper3/check-2023-b2-models.cjs "$URL" chromium,webkit
PAPER3_MODEL_WIDTH=390 PAPER3_MODEL_HEIGHT=844 node tools/paper3/check-2023-b2-models.cjs "$URL" chromium,webkit
node tools/paper3/test-verify-paper3-compliance.mjs
node tools/paper3/verify-paper3-compliance.mjs --changed-files /tmp/paper3-2023-b2-paths.txt
```

### Evidence by changed file

| ID | File | Checked behaviour |
|---|---|---|
| `P3-23-B2-2023-B2-STAGE4-SOURCE-MAPPING-MD` | `docs/paper3/2023_B2_STAGE4_SOURCE_MAPPING.md` | Shows each preserved reading, its source and component count, including the final acknowledgement. |
| `P3-23-B2-EVIDENCE-JS` | `paper3/2023-b2/curation/evidence.js` | Stage 4 renders the individual teaching decision, reading prompts, cross-checks and heard-only meeting cards. Stage 5 mounts three complete models, then shows each source and returns to the active sentence. The task bank tracks collection and use separately. |
| `P3-23-B2-GUIDE-DATA-JS` | `paper3/2023-b2/curation/guide-data.js` | The edition contains 220 decisions, 45 distinct content points, ten meeting comparisons and 46 model units. All 85 source references have specific quote ranges. Context-only references have no automatic credit. |
| `P3-2023-STAGE4-INDEX` | `paper3/2023-b2/curation/index.html` | The rebuilt entry point embeds the edition and six illustrations. All five chapters are selectable. No marking data script is loaded. The reader waits for the guide and native answer sheets to be styled before offering the chapter controls. A failed stylesheet gives the learner a reload button. |
| `P3-23-B2-JOURNEY-JS` | `paper3/2023-b2/curation/journey.js` | Preserves the 219 original locators and separates the acknowledgement, eight visits and returns, ten listening comparisons and final audit. The three writing tasks have 216 individually addressable positions. |
| `P3-2023-STAGE4-LESSON` | `paper3/2023-b2/curation/lesson.js` | Gives the added steps distinct stable keys. Preserves the current reading or writing step without treating navigation as playback. |
| `P3-23-B2-MEETING-JS` | `paper3/2023-b2/curation/meeting.js` | Rounds display time to centiseconds before flooring each second. Cue 8 displays 3:03 and cue 11 displays 4:48. The media endpoints are unchanged. |
| `P3-2023-RELATED-AUDIO-PROJECTION` | `paper3/2023-b2/curation/podcast-v4.js` | Projects generated lines from confirmed stops into six existing note areas and retains independent student text. |
| `P3-2023-CUMULATIVE-PODCAST` | `paper3/2023-b2/curation/podcast-v7.js` | The single player records confirmed stops before typing, preserves state outside listening, and retracts affected evidence on rewind. |
| `P3-23-B2-READER-STORAGE-JS` | `paper3/2023-b2/curation/reader-storage.js` | Keeps a recovery snapshot for each old slot. Removes unreliable completion and generated notes from the previous bulk completion pattern while retaining drafts and ordinary personal text. |
| `P3-23-B2-READER-UPGRADE-JS` | `paper3/2023-b2/curation/reader-upgrade.js` | The reading view and guided lesson use the revised task texts. Planning, Subject and answer fields use the native note store. |
| `P3-2023-STAGE4-SHELL` | `paper3/2023-b2/curation/reference-shell.js` | Exact paper offsets preserve printed punctuation and trademark characters. The same annotator projects individual source ranges for reading, rejection and writing. |
| `P3-2023-STAGE4-CONTROLLER` | `paper3/2023-b2/curation/reference/interactions.js` | Rail, page selection, bookmarks and picker navigate by stable position without filling earlier chapters. Slot switches suspend pending writes before applying the new state. |
| `P3-2023-STAGE4-LAYOUT` | `paper3/2023-b2/curation/reference/layout.js` | Adds an editable Subject to the native Task 9 page. Its stored value stays independent of the body. |
| `P3-2023-STAGE4-SOURCE-FOCUS` | `paper3/2023-b2/curation/reference/source-focus.js` | Focuses the current paper, comparison or meeting card and clears the arrow after leaving it. Writing preserves page scroll during each visit. Keeps the active sentence in view by waiting for the document and both shadow roots. Empty HTTP error responses trigger the recovery prompt. |
| `P3-23-B2-TEST-STARTUP` | `tools/paper3/test-2023-b2-startup.cjs` | Delays the native answer stylesheet and simulates both immediate and delayed HTTP 503 responses in Chromium and WebKit. Verifies recovery, the first visible heading, task colour and stable scroll. |
| `P3-2023-STAGE4-UNITS` | `paper3/2023-b2/curation/source-units.js` | Preserves the original unit order, adds the D10 acknowledgement and records exact ranges for native text and fourteen visual anchors. |
| `P3-2023-STAGE4-LEDGER` | `paper3/2023-b2/stage4-evidence-ledger.json` | Reconciles 414 text components and 14 visuals with 220 readings. The authority record retains its original independent review status. |
| `P3-23-B2-BUILD-2023-B2-READER-PY` | `tools/build-2023-b2-reader.py` | Inlines the ordered reader scripts and the six 2023 teaching illustrations without a network dependency for those images. |
| `P3-2023-STAGE4-CROSS-BROWSER-GATE` | `tools/check-2023-b2-v7.cjs` | Verifies the real entry link, five fresh jumps, 17 playback transactions, reload, 247 learner actions and the Stage 5 handoff. Checks the cue 16 pause before selecting cue 17. |
| `P3-23-B2-2023-B2-STAGE4-REVIEWED-BOUNDARIES-JSON` | `tools/paper3/2023-b2-stage4-reviewed-boundaries.json` | Describes the final four-component acknowledgement, the printed evidence for handwashing and exact reading boundaries. |
| `P3-23-B2-CHECK-2023-B2-MODELS-CJS` | `tools/paper3/check-2023-b2-models.cjs` | Pins the authored models and claim-use records. Walks 216 writing positions, measuring visibility, ink, source quotations, and unchanged position on every return. |
| `P3-23-B2-GENERATE-2023-B2-STAGE4-MJS` | `tools/paper3/generate-2023-b2-stage4.mjs` | Converts authority components to native printed offsets without compatibility expansion and refuses unresolved anchors. |
| `P3-23-B2-TEST-2023-B2-INTEGRITY-CJS` | `tools/paper3/test-2023-b2-integrity.cjs` | Exercises six listening cutoffs, translated readings, window movement and resizing, return, mobile controls and clock labels. |
| `P3-23-B2-TEST-2023-B2-LIFECYCLE-CJS` | `tools/paper3/test-2023-b2-lifecycle.cjs` | Exercises all five slots, exports and imports, legacy migration, mid-note reload, rewind, recovery without storage and the link back to playback. |
| `P3-23-B2-TEST-2023-B2-SOURCE-RANGES-CJS` | `tools/paper3/test-2023-b2-source-ranges.cjs` | Compares native ranges and original quotations across every paper row, including clause colours, old bookmark mappings and writing-source spans. |
| `P3-23-B2-TEST-2023-B2-STAGE4-LEDGER-PY` | `tools/paper3/test-2023-b2-stage4-ledger.py` | Checks physical boundaries, clauses, visuals, old IDs and equality with the embedded reading records. |
| `P3-23-B2-TEST-2023-B2-STAGE4-SAFARI-MJS` | `tools/paper3/test-2023-b2-stage4-safari.mjs` | Verifies the complete forward and backward route, source visibility and navigation into writing. Records the selected browser engine. |

## 2019 B2 · Evidence and model writing · 29 December 2026

The [2019 B2 lesson](/paper3/2019-b2/) uses the 2019 paper, B2 recording, V2.1 fact-line analysis and supplied model answers. The source register and model files retain their original hashes. The course keeps the original five chapters and the Stage 3 player. Corrections to recording identity feed both later chapters.

### Reading and writing

- Stage 4 has 296 steps. There are 279 print or image decisions, eight recording reviews for Task 8 and eight for Task 10, then a completion audit. Task 9 uses the written sources. The [minimum number of ushers](/paper3/2019-b2/?lesson=A05) demonstrates the distinction between a first mention and confirmation of one fact. An unheard review stays pending when skipped.
- All 28 spoken sources used in the answers have a timed review. They yield 21 distinct facts. The 71 evidence groups across all sources divide into 30, 16 and 25. All 112 earlier rows were checked. The seven without visits are background or excluded material. The other 105 distinct IDs support 111 visits. Repeated references retain their own use explanations.
- Stage 5 has 262 steps. Each of four headings and 36 sentences has five teaching fields. Each of the 111 source visits returns to the same model phrase. [The cleaning example](/paper3/2019-b2/?lesson=writing-8-model-13) shows a passive construction and concession. The reader retains paragraph and genre boundaries, the original booklet and learner drafts.

### Verification

The 2019 V2.1 analysis matched the 420 preserved records across all four fields. The separately checked content map covers all 25 assessed meanings. The chapter walkthrough verified the 296 reading steps and 262 writing steps using the actual buttons and unmodified lesson assets. Chromium at 1440 px played every review with normal motion. Reduced-motion tests used a completed listening fixture in Chromium at 1100, 768 and 640 px and WebKit at 390 px. The 640 × 480 viewport checks the space available at 200% on a 1280 × 960 screen. These are simulated viewports.

The playback check verifies each clip against the original recording and confirms that replay preserves the previous clock, generated notes and personal text. Separate checks covered navigation and return, double clicks, resizing, repeated uses and over 770 storage and continuity assertions including repeat asset checks on fresh responses. The old v11 walkthroughs have fixed counts and IDs from that release. They remain historical fixtures. The v12 tests exercise the new route, with the original compliance workflow unchanged.

The reference checks use Golden Manual v8.2 pp. 60–62, 125–129, 135, 142–149, 180–183, All Mistakes Review pp. 41, 77, 143, 147–149, 158–159, 196–202 and English Sentence Structures pp. 2–5 and 26–28. See `2025_B2_Super_Curation_Line_by_Line.md` lines 497–798, 1041–1570 and 2096–2263 together with the actual 2025 B2 controller and reader.

From the repository root, serve port 8719 locally and make Playwright available to Node. The crosswalk accepts the supplied V2.1 Markdown path as an optional argument for field-by-field comparison.

```sh
node tools/paper3/test-2019-b2-crosswalk.cjs
node tools/paper3/test-2019-b2-storage.cjs
node tools/paper3/test-2019-b2-interactions.cjs chromium
node tools/paper3/test-2019-b2-playback.cjs chromium
AUDIO=real MOTION=no-preference node tools/paper3/test-2019-b2-repair.cjs
node tools/paper3/test-2019-b2-repair.cjs http://127.0.0.1:8719/paper3/2019-b2/ /tmp/p3b2-2019 chromium 1100
node tools/paper3/test-2019-b2-repair.cjs http://127.0.0.1:8719/paper3/2019-b2/ /tmp/p3b2-2019 chromium 768
node tools/paper3/test-2019-b2-repair.cjs http://127.0.0.1:8719/paper3/2019-b2/ /tmp/p3b2-2019 chromium 640
node tools/paper3/test-2019-b2-repair.cjs http://127.0.0.1:8719/paper3/2019-b2/ /tmp/p3b2-2019 webkit 390
```

### Implementation evidence

- P3-2019-B2-V12-INDEX-HTML · `paper3/2019-b2/index.html` — Loads the versioned curriculum, styles and controller in the original 2019 B2 reader. Verified the browser response hashes and access to the paper and answer booklet.
- P3-2019-B2-V12-CURATION-LESSONS-JS · `paper3/2019-b2/curation-lessons.js` — 279 reading units cover 214 written and visual records plus the acknowledgement. The 16 replays account for all 28 spoken sources used in writing. Four headings and 36 sentences have five teaching fields, 115 explained syntax chunks, 84 content ranges and 111 contextual uses. All 25 assessed meanings have source support.
- P3-2019-B2-V12-SUPER-CURATION-CSS · `paper3/2019-b2/super-curation.css` — Separate syntax, evidence, correction and use colours. Checks cover focused anchors, visible Next and Close controls, source context, scroll restoration, resizable windows and normal and reduced motion at desktop and reduced viewport sizes.
- P3-2019-B2-V12-SUPER-CURATION-JS · `paper3/2019-b2/super-curation.js` — Restores missing recording links and precise page positions, preserves notes and a single player, reconciles the 112 rows into 71 facts plus context and aliases, and derives use marks from visits. Verified forward, repeat, rewind, escape, storage failure, migration, import and all five save slots.

## 2020 B1 · Star Pod · 28 December 2026

The [2020 B1 course](/paper3/2020-b1/curation/) completes the 14 years from 2012 to 2025. It opens from the [catalogue](/paper3/#b1-curation), the analysis portal and the [original paper](/paper3/2020-b1/). The native paper keeps its existing fields, scans and links.

The 17,008,023-byte release contains 935 steps. The five stages have 128, 15, 306, 267 and 219 steps. The public file matched the finished standalone byte for byte. Version `6e44c59e-d9c9-4b37-a2c0-5ec80d289cd3` of the existing static asset Worker adds one file. Its eleven previous lessons retain their hashes in `tools/paper3/b1-lessons.json`.

### Verification

Chromium and WebKit on the local site loaded the production assets, checked navigation through all five stages of each of the twelve standalone courses and played a sample of each recording. The mobile catalogue check covered all 14 course links and 30 native cards. Direct Stage 4 requests worked for 2016 and 2020. A deliberately corrupted test response showed the retry and original reader options.

For 2020, both desktop engines checked the 12 podcast reviews, their 29 distinct clauses and 24 visits from Stage 5 back to the evidence and then to the model. At phone width the test sampled a review and return for each writing task.

```sh
node tools/paper3/test-b1-entries.cjs http://127.0.0.1:47619
node tools/paper3/test-b1-full.cjs http://127.0.0.1:47619 /tmp/b1-checks
node tools/test-dse-paper3-analysis-portal.mjs
node tools/paper3/test-2024-b1.cjs
```

### Implementation evidence

- P3-B1-STAR-POD-DSE-PAPER3-ANALYSIS-HTML · `dse-paper3-analysis.html`
- P3-B1-STAR-POD-DSE-PAPER3-ANALYSIS-JS · `dse-paper3-analysis.js`
- P3-B1-STAR-POD-PAPER3-2020-B1-CURATION-INDEX-HTML · `paper3/2020-b1/curation/index.html`
- P3-B1-STAR-POD-PAPER3-2020-B1-INDEX-HTML · `paper3/2020-b1/index.html`
- P3-B1-STAR-POD-PAPER3-INDEX-HTML · `paper3/index.html`

## Previous release · B1 five-stage catalogue · 28 December 2026

The [Paper 3 catalogue](/paper3/#b1-curation) now lists 13 complete lessons. The existing 2014 and 2018 guides open through their own native launchers. The 2020 reader and 2026 papers retain their previous behaviour. The 11 new lessons use separate paths ending in `/curation/`. The original native pages keep their source anchors and saved fields.

The published learner files are the assembled standalone HTML releases. Each includes its own recording and scans. Together they contain 7,969 positions and occupy 174,792,301 bytes. Their immutable asset names and full SHA-256 values are in `tools/paper3/b1-lessons.json`. The asset host is the static-only Worker `edmund-paper3-b1-20261228.edmundeducation.workers.dev`, version `9cc03d5e-d83a-4608-9c6e-12855bebd962`. The course pages verify each file before installing it under the school site's origin. Older assets must remain available while a page still points to them. The site contains neither the local source bundles nor the teacher QA archives.

### Verification scope

The 11 uploaded files matched the originals byte for byte. Chromium and WebKit each exercised five stages and at least two seconds of recording playback for every new course on a local origin using the production assets. The browser checks below exercise the catalogue, all new native links, an explicit Stage 4 request and rejection of an invalid file. The 2024 native reader passed both engines’ search, persistence, scan and mobile checks. These results cover delivery of existing lessons. The release workflow and subsequent production checks establish the live version.

Run a local HTTP server on port 47619 from this repository. With Playwright installed, run the following commands. To verify the deployed pages, use the school origin in place of the local base URL.

```sh
node tools/paper3/test-b1-entries.cjs http://127.0.0.1:47619
node tools/paper3/test-b1-full.cjs http://127.0.0.1:47619 /tmp/b1-checks
node tools/test-dse-paper3-analysis-portal.mjs
node tools/paper3/test-2024-b1.cjs
```

### Implementation evidence

- P3-B1-DEC28-DSE-PAPER3-2025-B1-DATA-FILE-HTML · `dse-paper3-2025-b1-data-file.html`
- P3-B1-DEC28-DSE-PAPER3-ANALYSIS-HTML · `dse-paper3-analysis.html`
- P3-B1-DEC28-DSE-PAPER3-ANALYSIS-JS · `dse-paper3-analysis.js`
- P3-B1-DEC28-PAPER3-2012-B1-CURATION-INDEX-HTML · `paper3/2012-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2012-B1-INDEX-HTML · `paper3/2012-b1/index.html`
- P3-B1-DEC28-PAPER3-2013-B1-CURATION-INDEX-HTML · `paper3/2013-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2013-B1-INDEX-HTML · `paper3/2013-b1/index.html`
- P3-B1-DEC28-PAPER3-2015-B1-CURATION-INDEX-HTML · `paper3/2015-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2015-B1-INDEX-HTML · `paper3/2015-b1/index.html`
- P3-B1-DEC28-PAPER3-2016-B1-CURATION-INDEX-HTML · `paper3/2016-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2016-B1-INDEX-HTML · `paper3/2016-b1/index.html`
- P3-B1-DEC28-PAPER3-2017-B1-CURATION-INDEX-HTML · `paper3/2017-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2017-B1-INDEX-HTML · `paper3/2017-b1/index.html`
- P3-B1-DEC28-PAPER3-2019-B1-CURATION-INDEX-HTML · `paper3/2019-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2019-B1-INDEX-HTML · `paper3/2019-b1/index.html`
- P3-B1-DEC28-PAPER3-2021-B1-CURATION-INDEX-HTML · `paper3/2021-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2021-B1-INDEX-HTML · `paper3/2021-b1/index.html`
- P3-B1-DEC28-PAPER3-2022-B1-CURATION-INDEX-HTML · `paper3/2022-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2022-B1-INDEX-HTML · `paper3/2022-b1/index.html`
- P3-B1-DEC28-PAPER3-2023-B1-CURATION-INDEX-HTML · `paper3/2023-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2023-B1-INDEX-HTML · `paper3/2023-b1/index.html`
- P3-B1-DEC28-PAPER3-2024-B1-CURATION-INDEX-HTML · `paper3/2024-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-2024-B1-INDEX-HTML · `paper3/2024-b1/index.html`
- P3-B1-DEC28-PAPER3-2025-B1-CURATION-INDEX-HTML · `paper3/2025-b1/curation/index.html`
- P3-B1-DEC28-PAPER3-B1-ENTRY-JS · `paper3/b1-entry.js`
- P3-B1-DEC28-PAPER3-INDEX-HTML · `paper3/index.html`

## 2018 B1 · Griffin Workshop

2018 B1 · Griffin Workshop · five stages, with the original worksheet, conference form, invitation email and meeting report.

See [the source and test record](2018-b1.md), [recording](2018-b1-stage3.md), [reading sequence](2018-b1-stage4.md) and [model mapping](2018-b1-stage5.md). Only the B1 implementation and its archive listing change. The number of note fields, cues and tasks follows the original B1 booklet and recording.

- P3-2018-B1-INDEX-HTML · paper3/2018-b1/index.html
- P3-2018-B1-RECORDS-JS · paper3/2018-b1/records.js
- P3-2018-B1-READER-JS · paper3/2018-b1/reader.js
- P3-2018-B1-SUPER-CURATION-JS · paper3/2018-b1/super-curation.js
- P3-2018-B1-SUPER-CURATION-CSS · paper3/2018-b1/super-curation.css
- P3-2018-B1-INTRO-JS · paper3/2018-b1/intro.js
- P3-2018-B1-STAGE3-JS · paper3/2018-b1/stage3.js
- P3-2018-B1-STAGE3-DATA-JS · paper3/2018-b1/stage3-data.js
- P3-2018-B1-STAGE3-CSS · paper3/2018-b1/stage3.css
- P3-2018-B1-THE-CLASSICAL-MP3 · paper3/2018-b1/the-classical.mp3
- P3-2018-B1-EXAM-DIRECTIONS-MP3 · paper3/2018-b1/exam-directions.mp3
- P3-2018-B1-RECORDING-PROVENANCE-JSON · paper3/2018-b1/recording-provenance.json
- P3-2018-B1-STAGE4-JS · paper3/2018-b1/stage4.js
- P3-2018-B1-STAGE4-DATA-JS · paper3/2018-b1/stage4-data.js
- P3-2018-B1-STAGE4-CSS · paper3/2018-b1/stage4.css
- P3-2018-B1-STAGE5-JS · paper3/2018-b1/stage5.js
- P3-2018-B1-STAGE5-CSS · paper3/2018-b1/stage5.css
- P3-2024-B1-NATIVE-31 · paper3/index.html

## 2014 B1 · Pet Club · five stages

The [release review](2014_B1_FINAL_REVIEW.md) covers the teacher materials, the B1-specific source order and verification. The [reading map](2014_B1_STAGE4_ROUTE.md) and [writing map](2014_B1_STAGE5_MODEL_MAPPING.md) identify the shared controller, facts, exact source links and returns. Stage 1 records remain unchanged. The native saver uses the original manual value only when the B1 note projection supplies it. This protects learner text during recording seeks and stage changes.

The integrated Chromium run covered 74 instructions, 14 classification steps, 21 real intervals, 276 reading positions and 219 writing positions. The source comparison checked 262 records and 1,048 explanation fields. The local draft reader checked all 18 answer fields. No live grading request was made.

- P3-2014-B1-STAGE1-INDEX · paper3/2014-b1/index.html
- P3-2014-B1-STAGE3-CONTROLLER · paper3/2014-b1/podcast-v7.js
- P3-2014-B1-STAGE4-SOURCES-CSS · paper3/2014-b1/stage4-sources.css
- P3-2014-B1-SUPER-CURATION-READING-CSS · paper3/2014-b1/super-curation-reading.css
- P3-2014-B1-SUPER-CURATION-READING-JS · paper3/2014-b1/super-curation-reading.js
- P3-2014-B1-SUPER-CURATION-ROUTES-JS · paper3/2014-b1/super-curation-routes.js
- P3-2014-B1-SUPER-CURATION-SEQUENCE-JS · paper3/2014-b1/super-curation-sequence.js
- P3-2014-B1-STAGE2-DATA · paper3/2014-b1/super-curation-stage2-data.js
- P3-2014-B1-STAGE2-STYLES · paper3/2014-b1/super-curation-stage2.css
- P3-2014-B1-STAGE2-CONTROLLER · paper3/2014-b1/super-curation-stage2.js
- P3-2014-B1-STAGE3-DATA · paper3/2014-b1/super-curation-stage3-data.js
- P3-2014-B1-STAGE3-STYLES · paper3/2014-b1/super-curation-stage3.css
- P3-2014-B1-SUPER-CURATION-STAGE4-DATA-JS · paper3/2014-b1/super-curation-stage4-data.js
- P3-2014-B1-SUPER-CURATION-STAGE5-DATA-JS · paper3/2014-b1/super-curation-stage5-data.js
- P3-2014-B1-STAGE1-CONTROLLER · paper3/2014-b1/super-curation.js
- P3-2014-B1-WRITING-TRANSFER-JS · paper3/2014-b1/writing-transfer.js
- P3-2021-PRODUCTION-LOADER · paper3/native-facsimile.js
- P3-2014-B1-2014-B1-PREPARE-FACTS-PY · tools/2014-b1-prepare-facts.py
- P3-2014-B1-SERVE-2014-B1-MJS · tools/serve-2014-b1.mjs
- P3-2014-B1-TEST-2014-B1-FINAL-MJS · tools/test-2014-b1-final.mjs
- P3-2014-B1-TEST-2014-B1-PART2-BROWSER-MJS · tools/test-2014-b1-part2-browser.mjs
- P3-2014-B1-TEST-2014-B1-PART2-FIREFOX-MJS · tools/test-2014-b1-part2-firefox.mjs
- P3-2014-B1-TEST-2014-B1-PART3-MJS · tools/test-2014-b1-part3.mjs
- P3-2014-B1-TEST-2014-B1-TRANSFER-MJS · tools/test-2014-b1-transfer.mjs

## 2024 B1 · World City Travel · 27 December 2026

The two supplied masters map to DF 1–11 and QAB 1–4. See `paper3/2024-b1/source-record.json` for the master hashes, page-specific comparisons, printed codes, fields and scan hashes. The English and Traditional Chinese have been checked against the supplied material by Codex. Independent human source and bilingual reviews are pending. This is a structural publication under Master SOP §31.2. Verification below covers implementation. It confers no editorial certification.

The native reconstruction follows the Digitisation and Reconstruction Master SOP edition 2.0 §§23–34. Repository governance and source traceability follow AGENTS.md and V7-GOV-01 / V7-SRC-01. The reference guide's 25 numbered listings and corresponding annotations were processed programmatically. The ordinary reader and source markup were examined directly, including 2025 B2 reader.js L3–95 and index.html L1–11. The current ordinary reader.js matches the 95 guide lines. The supplied QAB replaces the need for any practice-only surface. No Super Curation, recording, scoring, submission or cross-device sync is part of this release.

The targeted native archive audit returned 15 leaves, 0 structural issues and 0 missing pages. On localhost with the production files, Chromium 151 and WebKit 26.5 passed 375, 768 and 1366 px checks, 200% CSS zoom, keyboard, scan decode, filters, reload, tab reopening, failed storage, independent linked word counts, no-JS reading and a search journey to DF7. Chromium A4 output had 15 pages with Chinese on and 15 off. All 60 test lines and an end marker survived overflow. Firefox was an additional attempted check and failed to start before navigation on this Mac. No Firefox, physical-device or screen-reader certification is claimed.

Run from the site root with Node, Playwright, Python and a local server on port 8784. Use the branch diff for the path list. Live verification is a separate check against release.json and the deployed bytes under §32.

- `node tools/paper3/test-2024-b1.cjs`
- `python3 tools/paper3/audit_native_archive.py paper3`
- `BROWSERS=chromium,webkit node tools/paper3/test-2024-b1.cjs http://127.0.0.1:8784 ../b1/evidence`
- `node tools/test-dse-paper3-2026-readers.mjs`
- `node tools/test-dse-paper3-analysis-portal.mjs`
- `node tools/test-dse-paper3-analysis-data.mjs`
- `node tools/test-paper3-b2-sentence-analysis.mjs`
- `node tools/test-paper3-b2-listening-notes.mjs`
- `node tools/paper3/test-verify-paper3-compliance.mjs`
- `node tools/paper3/verify-paper3-compliance.mjs --changed-files ../b1/changes.txt`

| Evidence | File | Verified implementation |
| --- | --- | --- |
| P3-2024-B1-NATIVE-01 | `dse-paper3-analysis.html` | Both archive counts are 30 and the module URL is versioned. |
| P3-2024-B1-NATIVE-02 | `dse-paper3-analysis.js` | FULL_READERS resolves the 2024 B1 route from the year and level selectors. |
| P3-2024-B1-NATIVE-03 | `paper3-search-index.json` | Fifteen bilingual search records link to page-1 through page-15. Earlier records unchanged. |
| P3-2024-B1-NATIVE-04 | `paper3-search.mjs` | The versioned search index resolves from the site root, including from nested locations. |
| P3-2024-B1-NATIVE-05 | `paper3/2024-b1/assets/asian-baller.webp` | DF5 Asian Baller photograph paired with its original caption. Cropped at B1_2024_PHOTOS coordinates. |
| P3-2024-B1-NATIVE-06 | `paper3/2024-b1/assets/blue-stripe.webp` | DF5 Blue Stripe photograph paired with its original caption. Cropped at B1_2024_PHOTOS coordinates. |
| P3-2024-B1-NATIVE-07 | `paper3/2024-b1/assets/blue-tail.webp` | DF5 Blue Tail photograph paired with its original caption. Cropped at B1_2024_PHOTOS coordinates. |
| P3-2024-B1-NATIVE-08 | `paper3/2024-b1/assets/page-01.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-1. B1 Easy Section, year, general instruction, five Part B1 instructions, copyright and removal notice. |
| P3-2024-B1-NATIVE-09 | `paper3/2024-b1/assets/page-02.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-2. Nico Lin, World City Travel, five minutes, ten linked contents entries. Both park references lead to DF5. |
| P3-2024-B1-NATIVE-10 | `paper3/2024-b1/assets/page-03.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-3. Five headings with two separate Sydney cruise subheadings. Six independent notes. |
| P3-2024-B1-NATIVE-11 | `paper3/2024-b1/assets/page-04.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-4. Avery to Nico, Saturday 13 April 10:05AM. Three instructions and recording reminder. |
| P3-2024-B1-NATIVE-12 | `paper3/2024-b1/assets/page-05.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-5. Two distinct documents. Twelve-ray sun redrawn in SVG. Four labelled dragonfly photographs in original reading order. Names in Chinese are descriptive glosses. |
| P3-2024-B1-NATIVE-13 | `paper3/2024-b1/assets/page-06.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-6. Two lizards, two speech bubbles. 30% discount, two weeks, parent tickets and under six. |
| P3-2024-B1-NATIVE-14 | `paper3/2024-b1/assets/page-07.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-7. Friday 12 April, Avery / David / Avery. 3:12pm, 3:18pm, 3:32pm. Italic side and Oggie. |
| P3-2024-B1-NATIVE-15 | `paper3/2024-b1/assets/page-08.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-8. Friday 12 April, 14 turns. Shane first, Avery last. Chinese and on-request English audio, contrast between sunscreen and repellent. |
| P3-2024-B1-NATIVE-16 | `paper3/2024-b1/assets/page-09.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-9. Thursday 11 April, 10 turns. David first, Shane last. Warning, clarification and consultation remain separate. |
| P3-2024-B1-NATIVE-17 | `paper3/2024-b1/assets/page-10.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-10. Shane to Avery, 11 April reply at 8:37AM above 8:02AM original. Refund conditions preserved. |
| P3-2024-B1-NATIVE-18 | `paper3/2024-b1/assets/page-11.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-DF-11. Karen Ken, comments mailbox, 9 April versus 12 May. Signature, end marker and attribution. |
| P3-2024-B1-NATIVE-19 | `paper3/2024-b1/assets/page-12.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-1. Task 5, 17 marks. Barcode and nine candidate cells are visual only. Fifteen numbered entries, two linked sentences, signature, warnings and ending. |
| P3-2024-B1-NATIVE-20 | `paper3/2024-b1/assets/page-13.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-2. Task 6, 18 marks, around 150 words. Subject separate from body lines 1–27. |
| P3-2024-B1-NATIVE-21 | `paper3/2024-b1/assets/page-14.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-3. Task 6 lines 28–45 and end marker before Task 7, 18 marks, around 120 words, lines 1–6. |
| P3-2024-B1-NATIVE-22 | `paper3/2024-b1/assets/page-15.webp` | Collapsed WebP scan, decoded in both browsers. 2024-DSE-ENG LANG 3-B1-4. Task 7 lines 7–35. Both final markers present. |
| P3-2024-B1-NATIVE-23 | `paper3/2024-b1/assets/red-baller.webp` | DF5 Red Baller photograph paired with its original caption. Cropped at B1_2024_PHOTOS coordinates. |
| P3-2024-B1-NATIVE-24 | `paper3/2024-b1/assets/reptiles.webp` | DF6 circular photograph of two lizards. Cropped at B1_2024_PHOTOS coordinates. |
| P3-2024-B1-NATIVE-25 | `paper3/2024-b1/audit.json` | 15 leaves. No missing pages or low coverage flags. |
| P3-2024-B1-NATIVE-26 | `paper3/2024-b1/index.html` | Fifteen paired source layouts and initially collapsed reference scans. No curation entry or audio. |
| P3-2024-B1-NATIVE-27 | `paper3/2024-b1/reader.css` | Document-specific layout, stacked narrow forms, original sequence, margin warnings and A4 print rules. |
| P3-2024-B1-NATIVE-28 | `paper3/2024-b1/reader.js` | One state owner. Independent per-page progress, six notes and twenty QAB entries, aggregate counts, storage errors, hash reveal and printable text. |
| P3-2024-B1-NATIVE-29 | `paper3/2024-b1/source-record.json` | Two master hashes, physical/printed page mappings, proof notes, per-layout and scan hashes, and independent review status. |
| P3-2024-B1-NATIVE-30 | `paper3/2024-b1/source-text.json` | English extracted from the authored pages in physical order with translation nodes excluded. |
| P3-2024-B1-NATIVE-31 | `paper3/index.html` | 30 cards. B1 precedes 2024 B2 and discloses review status. |
| P3-2024-B1-NATIVE-32 | `tools/paper3/build_native_archive.py` | Physical pages 1–11 and 1–4 in separate PDFs. Native-resolution renders, five source photo rectangles, scoped runtime and bilingual notice. |
| P3-2024-B1-NATIVE-33 | `tools/paper3/layouts/2024-b1-page-01.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-1. B1 Easy Section, year, general instruction, five Part B1 instructions, copyright and removal notice. |
| P3-2024-B1-NATIVE-34 | `tools/paper3/layouts/2024-b1-page-02.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-2. Nico Lin, World City Travel, five minutes, ten linked contents entries. Both park references lead to DF5. |
| P3-2024-B1-NATIVE-35 | `tools/paper3/layouts/2024-b1-page-03.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-3. Five headings with two separate Sydney cruise subheadings. Six independent notes. |
| P3-2024-B1-NATIVE-36 | `tools/paper3/layouts/2024-b1-page-04.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-4. Avery to Nico, Saturday 13 April 10:05AM. Three instructions and recording reminder. |
| P3-2024-B1-NATIVE-37 | `tools/paper3/layouts/2024-b1-page-05.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-5. Two distinct documents. Twelve-ray sun redrawn in SVG. Four labelled dragonfly photographs in original reading order. Names in Chinese are descriptive glosses. |
| P3-2024-B1-NATIVE-38 | `tools/paper3/layouts/2024-b1-page-06.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-6. Two lizards, two speech bubbles. 30% discount, two weeks, parent tickets and under six. |
| P3-2024-B1-NATIVE-39 | `tools/paper3/layouts/2024-b1-page-07.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-7. Friday 12 April, Avery / David / Avery. 3:12pm, 3:18pm, 3:32pm. Italic side and Oggie. |
| P3-2024-B1-NATIVE-40 | `tools/paper3/layouts/2024-b1-page-08.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-8. Friday 12 April, 14 turns. Shane first, Avery last. Chinese and on-request English audio, contrast between sunscreen and repellent. |
| P3-2024-B1-NATIVE-41 | `tools/paper3/layouts/2024-b1-page-09.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-9. Thursday 11 April, 10 turns. David first, Shane last. Warning, clarification and consultation remain separate. |
| P3-2024-B1-NATIVE-42 | `tools/paper3/layouts/2024-b1-page-10.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-10. Shane to Avery, 11 April reply at 8:37AM above 8:02AM original. Refund conditions preserved. |
| P3-2024-B1-NATIVE-43 | `tools/paper3/layouts/2024-b1-page-11.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-DF-11. Karen Ken, comments mailbox, 9 April versus 12 May. Signature, end marker and attribution. |
| P3-2024-B1-NATIVE-44 | `tools/paper3/layouts/2024-b1-page-12.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-1. Task 5, 17 marks. Barcode and nine candidate cells are visual only. Fifteen numbered entries, two linked sentences, signature, warnings and ending. |
| P3-2024-B1-NATIVE-45 | `tools/paper3/layouts/2024-b1-page-13.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-2. Task 6, 18 marks, around 150 words. Subject separate from body lines 1–27. |
| P3-2024-B1-NATIVE-46 | `tools/paper3/layouts/2024-b1-page-14.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-3. Task 6 lines 28–45 and end marker before Task 7, 18 marks, around 120 words, lines 1–6. |
| P3-2024-B1-NATIVE-47 | `tools/paper3/layouts/2024-b1-page-15.html` | Bilingual layout. 2024-DSE-ENG LANG 3-B1-4. Task 7 lines 7–35. Both final markers present. |
| P3-2024-B1-NATIVE-48 | `tools/paper3/test-2024-b1.cjs` | Verifies physical order, printed anchors, scoped state, accessible fields, three viewport widths, zoom, toggle, all scans and search. |
| P3-2024-B1-NATIVE-49 | `tools/test-dse-paper3-2026-readers.mjs` | Catalogue count and module version follow this release. Exact card count and new route assertions added. Existing 2026 checks retained. |

## 2017 B1 Super Curation — Stage 1 production release

The permanent `/paper3/2017-b1/` route now contains a 63-step, paper-derived Stage 1 Super Curation journey while preserving all 13 reconstructed source pages, translations, filters, read-state controls and answer fields. The five-stage rail is visible for orientation, but Stages 2–5 remain disabled and contain no future-stage evidence or answers.

The implementation traces every step to the reconstructed 2017 B1 paper in `docs/paper3/2017_B1_PART1_SOURCE_MAPPING.md`. Ten routes stop at source headings or the blank Business Matters note sheet without revealing later-stage source content. The seven distinct Boss Letter source headings receive persistent square A/B/C stamps when their route is reached; shared sources accumulate A+C or B+C. Stable-ID persistence, reverse-safe cumulative projection, truthful counts, spotlight parity, bookmarks, help drafts and beginning/middle/final reload recovery were exercised by the production browser test.

| Evidence ID | Verified scope |
|---|---|
| `P3-2017-B1-STAGE1-INDEX` | Native 13-page reader plus cache-busted Stage 1 bootstrap and launch control |
| `P3-2017-B1-STAGE1-DATA` | 63 unique stable steps, exact authored phrases, ten bounded routes and Stage 1-only enablement |
| `P3-2017-B1-STAGE1-CONTROLLER` | Progressive reveal, reverse projection, persistent shared source stamps, stable persistence, routes, spotlight, help and bookmarks |
| `P3-2017-B1-STAGE1-STYLES` | Wide-desktop shell, square A/B/C source stamps, task/source/non-content grammar, route pen, focus and reduced-motion states |

Verification passed in Chromium and Firefox: 63 forward steps, 62 reverse transitions, zero unresolved targets, beginning/middle/final reload checks, spotlight off/on, all seven stamped source headings, A+C/B+C shared-source accumulation, future-stamp rewind, stamp reset, bookmark/help persistence, native-reader regression checks, four 1920×1200 screenshots and zero browser errors.

## 2015 B1 Super Curation — Stage 1 production release

The permanent `/paper3/2015-b1/` route now contains the first Super Curation teaching stage for the authentic Bubblegum / Atlantic Plaza paper. Its 36-step Boss Letter sequence identifies Malcolm Parker as writer, Starsky Chung as the instruction recipient, the three required products, intended readers, every required content point, qualifications and all named source routes. Stages 2–5 remain visible but disabled; no source classification, Podcast evidence reading, Data File curation or writing content is exposed.

The flow uses exact Data File page 4 phrases. Task A is cyan, Task B yellow, Task C rose and source routes green. Thirteen route steps add 46×50 square task stamps to pages 3, 5, 6, 7, 8 and 9; shared pages accumulate stamps. Opening or returning to an ordinary step holds the exact Boss Letter phrase in view; entering or restoring a source-route step automatically opens its first referenced Data File page, and multi-page routes retain one explicit control per page. A generation token cancels stale delayed focus work during rapid navigation. Visible marks and stamps are reconstructed from the stable current step, so Back removes future state. Saved progress restores by descriptive ID, all steps are directly selectable, spotlight is optional, and the final step completes only Stage 1.

| Evidence ID | Verified scope |
|---|---|
| `P3-2015-B1-STAGE1-INDEX` | Native 13-page reader plus cache-busted Stage 1 bootstrap and launch control |
| `P3-2015-B1-STAGE1-DATA` | 36 exact-phrase steps, 13 named-source routes, independent 2015 B1 teaching copy and strict Stage 1 boundary |
| `P3-2015-B1-STAGE1-CONTROLLER` | Stable-ID navigation, saved re-entry, automatic Boss/source focus, multi-page routes, reversible marks/stamps, bookmark, keyboard and spotlight behavior |
| `P3-2015-B1-STAGE1-STYLES` | Wide dock, five-stage rail, A/B/C/route colours, numbered requirements, page stamps and reduced-motion/print fallbacks |

Verification passed: 36 forward steps, 36 reverse steps, opening Boss Letter focus, reload restoration at beginning/middle/final, all 13 automatic source-route restores, explicit Boss Letter returns, both pages of the multi-page WhatsApp route, deterministic stamp rewind, spotlight on/off, the static source contract, JavaScript syntax, whitespace and the Paper 3 governance gate. Four 1920×1200 screenshots and the full source map accompany the release.

## 2021 B1 Super Curation — Part 1 only

- Release: `paper3-2021-b1-part1-20261203-v1`.
- Scope boundary: Situation and Boss Letter analysis only. The rail shows all five stages, but Stages 2–5 are disabled and have no controller or answer payload.
- Source inventory: 38 authentic B1 source units plus 11 named source-route visits produce 49 stable learner steps. The count is derived after the inventory.
- Rewind contract: visible marks are rebuilt from the current stable cursor. The complete step-49 state has 38 source marks and eight red strikes; direct return to step 1 has one mark and zero stale strikes.
- Source fidelity: all exact text comes from the current 2021 B1 native reconstruction. The 2025 guide and implementation supply architecture only; no 2025/B2 facts or answers are present.
- Reference limitation: the named 2021 B1 line-by-line manual and two annotated B1 PDFs were unavailable at the supplied paths. The generic Golden Manual v8.2 and authentic 2021 B1 source were used, and the implementation report records this explicitly.

| Evidence ID | Verified scope |
|---|---|
| `P3-2021-B1-PART1-INDEX` | Native 14-page reader plus cache-busted Part 1-only bootstrap |
| `P3-2021-B1-PART1-DATA` | Immutable 49-step ledger: 38 source units, 11 routes, stable IDs and exact 2021 phrases |
| `P3-2021-B1-PART1-CONTROLLER` | Current-position reveal/rewind, direct selection, persistence, Help, bookmarks, spotlight and non-animated routes |
| `P3-2021-B1-PART1-STYLES` | Wide rail/dock, semantic task colours, foreground red strikes and reduced-motion parity |

Verification passed: JavaScript syntax, the deterministic static contract, all 49 steps forward, all 49 backward, reload at beginning/middle/end, step 49→1 stale-strike regression, locked later stages, spotlight, bookmark and Help input. Four 1905×1072 browser screenshots and the complete source mapping are stored with the release. Part 2 remains unimplemented pending user review.

## 2021 B2 complete production release

The approved 2021 B2 Super Curation package is released at the permanent route `/paper3/2021-b2/`. It preserves the native paper and answer fields and adds the complete five-stage experience with learner-facing rail totals of 52 Stage 1 steps, 14 Stage 2 steps, 185 Stage 3 review steps, 221 Stage 4 steps and 142 Stage 5 steps. Every stage remains freely selectable; later-stage entry cumulatively projects earlier completed teaching without overwriting learner classifications, notes, bookmarks or saved cursors.

Stage 4 contains all 216 authored source/visual records, four cumulative Podcast reviews and one final audit. The Podcast fields are revisited in the approved reading order at step 90 (`Charities`, Task A), step 146 (`Concerns`, Task B), step 147 (`Tickets`, Task B) and step 218 (`Advertising`, Task C), immediately before their corresponding Task 8, 9 and 10 answer-frame boundaries. These reviews reuse the completed Stage 3 note fields without replaying audio or moving its cursor; backward navigation removes only later derived bank projection.

Stage 5 keeps each complete essay visible while focusing the current unit, uses mainly Traditional Chinese sentence analysis, and traces factual content through the evidence bank to an in-place original-source preview. The disapproved planning, draft, checklist, option-button and repeated per-highlight label interfaces are absent. The release is byte-for-byte based on approved preview commit `26f8a1f663907df98f1d56b71a188664774833ce` and passed the complete 2021 static suite, browser journey, production package checks and Paper 3 governance verifier.

### 2021 governed implementation evidence

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2021-PRODUCTION-LOADER` | `paper3/native-facsimile.js` | Route-scoped 2021 Stage 1–5 asset loading; existing years remain unchanged |
| `P3-2021-PRODUCTION-INDEX` | `paper3/2021-b2/index.html` | Permanent 2021 reader route and cache-busted production bootstrap |
| `P3-2021-TRANSCRIPT-ZH` | `paper3/2021-b2/dse-listening-2021-transcript-zh.js` | Aligned Traditional Chinese learning transcript |
| `P3-2021-TRANSCRIPT-EN` | `paper3/2021-b2/dse-listening-2021-transcript.js` | Complete English listening transcript authority |
| `P3-2021-STAGE4-LEDGER` | `paper3/2021-b2/stage4-evidence-ledger.json` | Machine-readable Stage 4 evidence provenance |
| `P3-2021-STAGE5-LEDGER` | `paper3/2021-b2/stage5-content-ledger.json` | Machine-readable writing-content provenance |
| `P3-2021-STAGE2-DATA` | `paper3/2021-b2/super-curation-category-data.js` | Boss-letter-derivable source classification records |
| `P3-2021-STAGE2-STYLES` | `paper3/2021-b2/super-curation-category.css` | One page-level task stamp per source and responsive classification display |
| `P3-2021-STAGE1-DATA` | `paper3/2021-b2/super-curation-data.js` | Selective Boss Letter units, routes and Stage 1 teaching state |
| `P3-2021-STAGE3-DATA` | `paper3/2021-b2/super-curation-podcast-data.js` | Authentic recording, fields, cues, stops and reversible note projection |
| `P3-2021-STAGE3-STYLES` | `paper3/2021-b2/super-curation-podcast.css` | Open transcript, active cue and responsive listening layouts |
| `P3-2021-STAGE4-DATA` | `paper3/2021-b2/super-curation-stage4-data.js` | 221 ordered steps with four Podcast reviews and final audit |
| `P3-2021-STAGE4-STYLES` | `paper3/2021-b2/super-curation-stage4.css` | Source focus, task/type semantics, strike and evidence-bank presentation |
| `P3-2021-STAGE5-DATA` | `paper3/2021-b2/super-curation-stage5-data.js` | Three complete model essays and Chinese pedagogical analysis |
| `P3-2021-STAGE5-FLOW` | `paper3/2021-b2/super-curation-stage5-flow.js` | 142 stable writing, evidence-preview and return steps |
| `P3-2021-STAGE5-STYLES` | `paper3/2021-b2/super-curation-stage5.css` | Full-essay focus and bounded in-place source preview layout |
| `P3-2021-SHARED-STYLES` | `paper3/2021-b2/super-curation.css` | Five-stage rail, side panel, highlights, state and accessibility styling |
| `P3-2021-CONTROLLER` | `paper3/2021-b2/super-curation.js` | Free stage access, cumulative projection, reversible navigation and persistent state |

### 2021 production verification

- `node --test --test-reporter=dot tests/*.test.cjs` — PASS in approved preview commit `26f8a1f663907df98f1d56b71a188664774833ce`.
- Browser regression — PASS for exact Stage 4 steps 90/146/147/218, reversible bank projection, Stage 5 source visits/returns and zero console errors.
- `node tools/test-2021-b2-live-package.mjs` — production package and loader contract.
- `node tools/paper3/verify-paper3-compliance.mjs --changed-files <release path list>` — required release gate.

## 2018 B2 complete production release

The 2018 B2 Super Curation experience is approved as complete for production. The public package preserves the original 17-page paper and answer fields and adds the verified five-stage experience from the final local preview: 40 Boss Letter steps, 13 classification steps, 29 listening steps with 20 authentic recording cues, 114 Stage 4 evidence steps and 122 Stage 5 writing steps. All stages are freely selectable; direct entry cumulatively projects the completed work of every earlier stage without overwriting learner classifications, notes, bookmarks, preferences or drafts.

Stage 1 uses the approved selective Boss Letter method: 27 exact contract/content/source marks, three rejected courtesy phrases and six numbered A/B/C requirements. Stage 3 uses the authentic 2018 M4A, explicit provenance, 103 stable transcript turns, five note fields and distinct normal-play/replay behavior. Stage 4 preserves all 106 original step fingerprints and adds only the approved two Podcast orientations and six verified Podcast evidence steps, producing 114 stable IDs. Stage 5 remains in the continuous Data File scroll and provides 122 steps, 47 complete-model teaching units and all 28 required content points.

The completed package passed all five static suites, the live-browser journey, cumulative stage promotion, spotlight/non-spotlight behavior, fixed 220px Stage 4 targeting and the Paper 3 governance verifier. The 2018 scope is therefore **READY FOR PRODUCTION**.

### 2018 governed implementation evidence

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2018-INDEX-COMPLETE` | `paper3/2018-b2/index.html` | Complete Stage 1–5 load order, cache versions, original 17 pages and answer fields |
| `P3-2018-AUDIO` | `paper3/2018-b2/part-b-podcast.m4a` | Authentic recording used by all verified listening cues |
| `P3-2018-RECORDING-PROVENANCE` | `paper3/2018-b2/recording-provenance.json` | Recording identity, duration, source and alignment method |
| `P3-2018-TRANSCRIPT` | `paper3/2018-b2/recording-transcript-source.js` | 103 stable transcript turns and exact cue targets |
| `P3-2018-STAGES1-3-DATA` | `paper3/2018-b2/super-curation-data.js` | 40/13/29 stable steps, 20 cues, five note fields and selective Boss Letter marks |
| `P3-2018-STAGE4-AUTHORITY` | `paper3/2018-b2/super-curation-stage4-analysis.js` | Exact clause-level Stage 4 authority and explanations |
| `P3-2018-STAGE4-DATA` | `paper3/2018-b2/super-curation-stage4-data.js` | 106 unchanged evidence steps plus eight approved Podcast review steps |
| `P3-2018-STAGE5-DATA` | `paper3/2018-b2/super-curation-stage5-data.js` | 122 writing steps, 47 model units and 28/28 content points |
| `P3-2018-STYLES` | `paper3/2018-b2/super-curation.css` | Wide, spotlight, non-spotlight, transcript, evidence-bank and continuous-writing layouts |
| `P3-2018-CONTROLLER` | `paper3/2018-b2/super-curation.js` | Stable state, free navigation, cumulative projection, audio/transcript control and deterministic focus |

### 2018 production verification

- `node tools/test-2018-b2-super-curation-part1.mjs` through `part5.mjs` — PASS in the canonical completed source.
- `node tools/test-2018-b2-super-curation-browser.cjs` — PASS against the exact port-8765 preview package; 30 selective Boss Letter marks, six numbered requirements, cumulative 40/13/29/114 promotion and six repeated 220px Stage 4 anchors.
- `node tools/paper3/verify-paper3-compliance.mjs --changed-files <release path list>` — required release gate.
- SHA-256 comparison — canonical source, port-8765 mirror and served Stage 1/controller assets are identical.

## Current decision

The 2025 B2 Stage 4 implementation is a **verified local route correction**. Its unchanged 215 atomic source units now run as eight complete sources in a learner-derivable A→B→C route: Duncan-Henley emails → wellness poster → student interview → WhatsApp chat → sports email → sports article → Duncan-Singh emails → Influator blog. The two documents printed on page 10 retain separate source identities and phases. Four confirmation revisits remain immediately after the completed Duncan-Henley thread. Seven forward previews into unread material have been removed; the only comparison is the Duncan-Singh transport exclusion back to the already-read WhatsApp beach evidence, followed by an exact return. Two cumulative Podcast readings appear at the independently justified task boundaries, and a final evidence audit is the 224th and last Stage 4 step.

The route is derived from the pre-Stage-4 knowledge snapshot rather than final classifications. Progressive discoveries remain explicit at `duncan-henley-emails-14` (A→A+B), `student-interview-5` (A→A+C) and `duncan-singh-emails-16` (C→B+C). Stage 3 remains the owner of listening and saved notes. Stage 4 rereads the reached Wellness Month field after the complete A line and the reached Parent Involvement field after the complete C line; neither review replays audio, moves the cursor, regenerates notes or reveals unheard generated content. The Asian Games fields remain B1/noise and there is no Task B Podcast field. The displayed reading-line phase and each sentence's direct task/type are separate. Sequence schema 5 persists stable position IDs and explicitly migrates every one of the 235 former schema-4 positions; removed structural visits restore to their source sentence.

### 2025 B2 governed implementation evidence

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2025-P4-INDEX` | `paper3/2025-b2/index.html` | Cache-busted loader for the reordered Stage 4 controller |
| `P3-2025-P4-CONTROLLER` | `paper3/2025-b2/super-curation.js` | Eight uninterrupted source runs, 215 source units, four confirmation revisits, two cumulative Podcast readings, one legal backward detour/return, three progressive revisions, final audit and schema-4→5 stable-ID migration |

The independent oracle is `tools/paper3/2025-b2-stage4-approved-route.json`; the human derivation is `docs/paper3/2025_B2_STAGE4_ROUTE_DERIVATION.md`; and `tools/paper3/check-2025-b2-stage4-order.mjs` executes the unmodified production assets in jsdom. It rejects an early-C route, a forward detour, a final-state classification jump and a Podcast review placed after only the Boss-named source. It verifies 224 displayed steps, exact source-run order, both Podcast fields and content-point ledgers, heard-only projection, revision triggers, detour direction/return, final audit placement and all 235 schema-4 cursor migrations. Syntax, route oracle, whitespace and governance checks pass locally. No public deployment or live-SHA claim is made.

## 2019 B2 Stage 3 multiline notes and Stage 4 complete analysis

The 2019 B2 Stage 3 listening controller follows the established 2025 bidirectional media-time projection. An intentional forward seek marks every crossed cue as heard, completes crossed guided stops and writes each reached generated answer into the authentic note field. A backward seek removes only downstream generated lines and downstream cue/completion state; learner-authored text remains intact. Repeating the same seek is idempotent and never duplicates a generated line. Every semicolon-separated generated content point begins on its own line in the authentic field, evidence display and mirrored preview; persisted one-line/generated legacy blocks migrate in place without changing learner-authored text. Reached cues self-heal a missing generated note on remount, so no completed cue can leave its authentic note field blank. All six note destinations are covered. Brighthouse includes wheelchair/ramp access, fast 3D-headset distribution, delay avoidance, ten ushers, the metal-noodles activity and outside-food permission; the cinema argument preserves the full expensive-blockbuster, profit, multi-million-dollar marketing and low-budget competition chain. The obsolete `已寫入（重播不重複）` button label is not rendered after completion. All 107 transcript cues expose a separate aligned Traditional Chinese comparison, while rejection ink remains confined to the rejected English copy.

Stage 5 now labels the reference text only as `Model essay` and displays the complete Task 8/9/10 model immediately: 16, 10 and 21 units respectively, with no hidden remainder. Those sentences are organized into 6, 4 and 8 authored paragraphs rather than one sentence per display line, while every sentence remains an independently selectable teaching unit. Its 281-option selector can jump directly to any writing, source or return step without marking skipped steps complete. The sentence panel implements the supplied pedagogical-analysis standard as five rows—原註解、形式與語意、教學設計、語境與效果、句子公式—while deliberately omitting the requested Accuracy & limits row. The selected unit is outlined within the full model; optional learner planning and drafting remain collapsed below it.

Stage 4 now follows a fixed 218-step teaching route without changing any source-unit curation content. It contains 214 canonical source-analysis units, three cumulative Podcast reading steps and one final audit. The six uninterrupted source runs are Minutes U0141–U0171, Site Visit U0172–U0207, Regulations U0263–U0273, Interview U0208–U0262, Forum U0090–U0140 and WhatsApp U0274–U0303. The Brighthouse Podcast reading follows Regulations; the cinema/home and film-budget Podcast readings follow WhatsApp. Every source unit displays its four canonical analysis fields verbatim and the UI fails closed if an authority field is absent. Each step targets the smallest exact native source range; no full-page or whole-paragraph textual fallback is accepted. The v9→v10 migration restores Stage 4 by stable unit or Podcast-review ID and preserves compatible Stage 1–5 work.

The v11 learner-facing cleanup removes stable unit IDs, CP codes and internal projection explanations from controller status, Stage 4 cards, the evidence rail, transcript teaching labels, Podcast checkpoints and Stage 5 source previews. Stable IDs remain internal for persistence and deterministic testing. Stage 4 Next now banks all task evidence synchronously, builds the 218-option selector once and no longer replays an entry or evidence-flight animation on every click. The v10→v11 migration preserves all saved Stage 1–5 work, including completed Stage 4 and Stage 5 tabs. No source-unit, Podcast, audit or sentence-teaching content was modified.

Direct Stage 4 selection projects every native annotation through the selected source cutoff independently of completion, while Podcast and audit steps retain the preceding source projection. Direct stage entry is cumulative without prerequisite click-through: Stage 2 projects Stage 1, Stage 3 projects Stages 1–2, Stage 4 projects Stages 1–3 and Stage 5 projects Stages 1–4. Stage 2 source stamps retain exact document ownership: FilmTalk Forum carries B+C, the continued *Plato’s Cave* interview carries C only, and the Government Regulations heading carries A only. Page 9 uses two independently anchored heading groups rather than attaching its combined ownership to the first document. Stages 4 and 5 show all six completed Stage 3 notes directly in the authentic fields as an explicitly labelled read-only display projection; saved `notes`, generated-note flags, heard cues and completion IDs remain untouched. The three Stage 4 Podcast steps require reading the already-produced relevant note card and then bank only that review's evidence; they do not replay Stage 3 or alter its content. Stage 5 exposes the complete 18/19/26 bankable Stage 4 set as a labelled display projection. None of these projections advances saved earlier-stage cursors, heard cues or completion IDs. Text ranges that cannot be wrapped safely use responsive per-line translucent overlays anchored inside their owning Fact File page, translation text is excluded from range offsets, and lazy visual evidence receives a semantic outline. Oversized image/document targets use a transparent edge outline instead of flooding the source block with colour. Advancing within one physical Fact File page preserves the learner's manual scroll position; crossing to a new source page or Podcast card aligns that target once at the fixed reading offset.

The Stage 3 Chromium regression starts from blank storage, verifies all 107 English/Chinese transcript pairs, seeks across cues 9–28, confirms the exact multiline generated poster note, rewinds to cue 9, verifies generated-state removal with learner text preserved, then seeks through cue 101 and requires all six complete note fields and six hidden manual-write buttons. It also reloads legacy compressed note blocks, preserves learner text, repairs a reached cue whose saved note is missing and proves single-instance regeneration. The legacy authority verifier still proves literal equality for the 208 body units and 832 analysis fields covered by the canonical Markdown audit. The route manifest additionally pins the canonical `source-units.js` SHA and all 214 selected source IDs. The browser suite verifies the exact B+C / C / A source-stamp groups, blank-state read-only projection of all six Stage 3 notes without state mutation, traverses all 218 Stage 4 steps, confirms every source field and Podcast card, reaches exact 18/19/26 evidence totals, rejects learner-facing unit IDs, CP codes and projection explanations, requires normal-motion Next clicks to complete in under 500 ms, proves v10→v11 work preservation and reports zero console, page or resource errors.

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2019-P4-INDEX` | `paper3/2019-b2/index.html` | Cache-busted `20261210-stage4-ux-cleanup` controller with governed Stage 5 styles and model data |
| `P3-2019-P3-CONTROLLER` | `paper3/2019-b2/super-curation.js` | Implements the unchanged 218-step Stage 4 route while hiding internal IDs and projection explanations, batching evidence immediately, caching the direct selector and preserving v10 work under v11 |
| `P3-2019-P4-ROUTE-MANIFEST` | `tools/2019-b2-stage4-route-manifest.json` | Pins the canonical source SHA, six exact source runs, Podcast insertion points, final audit and 18/19/26 evidence totals |
| `P3-2019-P3-STYLES` | `paper3/2019-b2/super-curation.css` | Preserves source annotation geometry and responsive paragraph, direct-step and five-row sentence-analysis layouts while removing the obsolete evidence-flight animation |
| `P3-2019-P5-MODELS` | `paper3/2019-b2/model-essays.js` | Authentic 16/10/21-unit models, explicit 6/4/8 paragraph plans, source mappings and fresh transfer examples for every Stage 5 teaching unit |
| `P3-2019-P3-SEEK-TEST` | `tools/test-2019-b2-stage3-seek-projection.cjs` | Chromium proof of all six complete note fields, 107 cue translations, forward/rewind projection, learner-text preservation, self-healing, legacy-save migration and idempotent regeneration |
| `P3-2019-P4-AUTHORITY-TEST` | `tools/paper3/verify-2019-b2-stage4-analysis-fidelity.mjs` | Literal 208-unit and 832-field equality against the canonical 2019 analysis Markdown |
| `P3-2019-P4-BROWSER-TEST` | `tools/test-2019-b2-stage4-complete-analysis.cjs` | Exact source ownership; exhaustive 218-step route; no learner-facing IDs/CP/projection explanations; normal-motion Next under 500 ms; three Podcast reviews; 18/19/26 evidence totals; scroll/alignment; mobile; v10→v11 work preservation and zero browser errors |

## 2020 B2 historical decision

The 2020 B2 Stage 4 implementation is a **verified Part 4 implementation**. The complete supplied 2020 fact-line authority is implemented as 214 atomic steps with zero browser target gaps, and all five stages are freely accessible. Every individual step is also directly accessible from a blank state: all 68 Stage 1, 17 Stage 2, 23 Stage 3 and 214 Stage 4 entries remain present and enabled in their jump menus. Direct selection changes the viewing position without fabricating completion. Direct stage entry follows cumulative teaching projection: Stage 2 displays the complete Stage 1 result, Stage 3 displays Stages 1–2 and Stage 4 displays Stages 1–3. This projection is display-only, so saved earlier-stage cursors, completed IDs, cues, generated notes and completion flags remain unchanged. Stage 5 opens the native Question-Answer Book. Chromium, Firefox and the existing Stage 3 regressions pass. The project owner confirmed on 1 December 2026 that the supplied 2020 clause-by-clause analysis, supplied Golden Manual, native 2020 reader and established reference implementation are the complete authority set; alternate filenames in the planning brief are not additional prerequisites.
## 2015 B2 completed live release

The complete 2015 B2 project is approved for the permanent route `/paper3/2015-b2/`. All five stages are freely accessible. Direct entry preserves and displays completed teaching from every earlier stage without fabricating completion or changing saved cursors. The authentic 7:23 conference recording drives 19 reversible cue transactions: forward travel reveals reached notes and transcript ink, while backward travel removes later generated content and retains learner-authored notes.

Stage 4 follows the approved 219-step A→B→C route with 206 source units, two Podcast reviews, five legal backward detours, one B→B+C revision, 52 accepted evidence-bank entries and persistent red Type 6 strikes. Stage 5 contains 160 steps across the three canonical model essays, including 63 exact source visits and 63 returns, answer-book-mounted models with no draft gate, exact blue original-source ink and stable ordinary-step scrolling. Completing each task's preparation intentionally brings Model Essay 1, 2 or 3 into view. The Stage 5→4→3 rail regression now keeps exactly one runtime active after every transition.

### 2015 implementation evidence

| Evidence ID | File | Verified scope |
| --- | --- | --- |
| `P3-2015-P2-INDEX` | `paper3/2015-b2/index.html` | Native 2015 reader loads Stage 1–5 data before their controllers, mounts the shared writing bridge after Stage 5 registers only final answer-book fields, and uses fresh Stage 3/4 lifecycle cache keys so existing browsers receive the mutually exclusive 5→4→3 transition fix |
| `P3-2015-P1-LESSON-DATA` | `paper3/2015-b2/super-curation-data.js` | 54 unique exact-phrase steps, separate green MyFace hint and blue selection requirement, seven routes, unrestricted direct step selection and enabled Stage 4/5 entries independent of earlier completion |
| `P3-2015-P2-CONTROLLER` | `paper3/2015-b2/super-curation.js` | Fresh Stage 2 projects every Stage 1 annotation; fresh Stage 3 projects all Stage 1 annotations and Stage 2 stamps; fresh Stage 4 preserves both layers without marking either stage complete; direct access, reverse traversal, saved categories, re-entry, stamp and spotlight tests pass |
| `P3-2015-P2-STYLES` | `paper3/2015-b2/super-curation.css` | Stage 3 transcript remains readable; Stage 4 has no purple evidence treatment and uses 3px persistent red pen lines for every reached Type 6 unit; Stage 5 preserves its answer-book and blue-source surfaces while the left notes dock renders responsive A/B/C-accented semantic cards, and document/model scroll anchoring is disabled during Stage 5 to prevent disclosure-driven page drift |
| `P3-2015-P3-RUNTIME` | `paper3/2015-b2/super-curation-stage3-runtime.js` | Later-stage full-note projection remains separate from heard/completed state; the Stage 3 rail handler now defers while Stage 4 or Stage 5 owns the rail, preventing premature activation and proving an exclusive Stage 5 → Stage 4 → Stage 3 lifecycle without changing audio or learner-note state |
| `P3-2015-P3-CONFORMANCE` | `paper3/2015-b2/tests/stage3-conformance.mjs` | Chromium suite passes 76 endpoint transactions, 19 continuous intervals, forward/back seek projection, learner-note preservation, transcript readability, reloads, Stage 1/2 regression, desktop screenshots and mobile geometry; Firefox/WebKit executables are unavailable locally |
| `P3-2015-P2-CATEGORY-DATA` | `paper3/2015-b2/super-curation-stage2-data.js` | 12 unique native targets: eight documents, two independent page-9 documents and four authentic note headings |
| `P3-2015-P2-INVENTORY` | `docs/paper3/2015_B2_PART2_SOURCE_INVENTORY.md` | Every Stage 2 record has stable ID, page, selector, title/type, metadata, Part 1 refs, initial/final tasks and reason |
| `P3-2015-P2-MAPPING` | `docs/paper3/2015_B2_PART2_SOURCE_MAPPING.md` | All 12 step IDs map to source page, title, DOM target, initial task, reason and code line |
| `P3-2015-P2-QA` | `docs/paper3/2015_B2_PART2_IMPLEMENTATION_AND_QA_REPORT.md` | Part 1 and Part 2 browser suites pass with free Stage 1/Stage 2 entry, direct step selection, retained boss-letter annotations and podcast A+B document stamps; the historical report records the then-current boundary, while the current compliance revision verifies Stages 3–5 independently |
| `P3-2015-P2-BROWSER-TEST` | `tools/test-2015-b2-super-curation-part2.mjs` | Fresh Stage 2 entry before Stage 1 completion, all 12 units directly selectable, boss-letter Stage 1 annotations retained, podcast upper-left A+B document stamps, forward/reverse, selections, multi-task, uncertainty, three reload positions, Stage 1 return/resume, implemented Stage 3/4/5 free access, spotlight, target visibility and screenshots pass |
| `P3-2015-P4-ROUTE-SPEC-V1-2` | `paper3/2015-b2/stage4-route-spec-v1.2.json` | Owner-approved machine route specification contains all seven mandatory artifacts, 206 evidence units exactly once, 219 displayed steps, two Podcast reviews, five backward-only detours, one B-to-B+C revision, 52 bankable units and a 223-row migration register; implementationAuthorized is true and both owner approvals are recorded |
| `P3-2015-P4-ROUTE-ORACLE-V1-2` | `tools/paper3/verify-2015-b2-stage4-v1.2-candidate.mjs` | 759 independent assertions pass against the current authority hashes, 206-unit ledger, 219-step approved route, five backward detours, two Podcast boundaries, one revision, 52-entry bank, 223-row migration register and explicit authorized/approved state |
| `P3-2015-P4-DATA` | `paper3/2015-b2/super-curation-stage4-data.js` | Generator validates 206 units, 163 text anchors, 43 visual selectors, exactly four analysis lines per unit, 52 evidence-bank candidates and five visit/return routes; Type 6 MyFace and Skype furniture resolves to compact UI details rather than whole document containers |
| `P3-2015-P4-RUNTIME` | `paper3/2015-b2/super-curation-stage4-runtime.js` | Direct Stage 4 projects complete Stage 1–3 context without falsifying earlier completion; its rail handler defers while Stage 5 is active so Stage 5 unmounts before Stage 4 activates; 219-step traversal, reviews, detours, migration, strikes, aggregate audit and exclusive 5→4→3 regression all pass |
| `P3-2015-P4-LEDGER` | `paper3/2015-b2/stage4-evidence-ledger.json` | Machine-readable ledger preserves all supplied exact phrases or visual descriptions, Chinese renderings, types, inclusion decisions, later updates and four-line analyses; its 27 Stage 4 Type 6 units are explicit and exclude the objective-defined boss-letter/podcast scope |
| `P3-2015-P4-GENERATOR` | `tools/generate-2015-b2-stage4-ledger.mjs` | Regeneration from the authoritative 2015 deep analysis emits 206 units, 27 scoped Type 6 units, compact MyFace/Skype furniture selectors, all generated ledgers and no missing selector |
| `P3-2015-P4-ACCEPTANCE` | `tools/acceptance-2015-b2-stage4.mjs` | 51/51 Chromium checks pass, including 219-step traversal, two non-mutating Podcast reviews, five exact backward detours, legacy-save migration, aggregate final-audit refusal, 22 whole-word Type 6 text ranges, all 27 persistent strikes, reload, cumulative-stage regression and freely accessible Stage 5 |
| `P3-2015-CUMULATIVE-TEST` | `tools/test-2015-b2-cumulative-stages.mjs` | Fresh-storage Chromium proves Stage 2 carries Stage 1, Stage 3 carries Stages 1–2, Stage 4 carries Stages 1–3 without replay or false completion, and return to Stage 3 removes later-stage-only generated notes |
| `P3-2015-P4-FOCUSED-TEST` | `tools/test-2015-b2-stage4.mjs` | Focused Chromium suite passes the exact 219-step shape, approved source order, review boundaries, five backward routes, 206 evidence units, final completion and zero runtime diagnostics |
| `P3-2015-P5-DATA` | `paper3/2015-b2/super-curation-stage5-data.js` | Defines exact Task 8/9/10 contracts, 6 stable preparation steps, 28 supplied canonical model units, task-specific checklists, final answer-field selectors and approved Version 1.0 model authority |
| `P3-2015-P5-ANALYSIS-DATA` | `paper3/2015-b2/super-curation-stage5-analysis-data.js` | Immutable dataset contains exactly 28 detailed records—Task A 9, Task B 12 and Task C 7—and every record has a title, focus, at least two chunk/role pairs, form/meaning, context/effect, transferable pattern, new-context example, accuracy limits and a teaching prompt |
| `P3-2015-P5-RUNTIME` | `paper3/2015-b2/super-curation-stage5-runtime.js` | The compatibility entrypoint loads only the cache-busted pedagogy-aware reference-layout runtime; it no longer constructs the disapproved standalone Stage 5 workspace |
| `P3-2015-P5-REFERENCE-RUNTIME` | `paper3/2015-b2/super-curation-stage5-reference-runtime.js` | Chromium confirms that completing each task's final preparation step scrolls Model Essays 1, 2 and 3 into view at the rail-safe 175px start margin; the boundary waits for the expanded details layout and cancels stale position holds, while every ordinary model/source/return step retains exact outer position and all 63 source visits retain blue source ink |
| `P3-2015-P5-LEDGER` | `paper3/2015-b2/stage5-content-ledger.json` | Generated ledger contains 225 records: all 206 Stage 4 units and all 19 Stage 3 cues; 63 confirmed writing records and 43 rejected/replaced records are explicitly distinguished |
| `P3-2015-P5-BRIEFS` | `paper3/2015-b2/stage5-task-briefs.json` | Generated A/B/C contracts preserve exact 2015 word targets, reader/purpose/genre, requirements, sources, restrictions, organization and answer-book field mapping; they remain machine-readable but are not rendered as the removed learner-facing brief panel |
| `P3-2015-P5-MODELS` | `docs/paper3/2015_B2_Full_Marks_Target_Model_Essays.md` | Runtime reconstruction of all three models matches this Markdown exactly after normalization of Markdown-only formatting |
| `P3-2015-P5-WRITING-READER` | `paper3-writing-reader.mjs` | Mounts exactly three 2015 B2 writing topics and receives only dynamically registered final answer-book fields |
| `P3-2015-P5-WRITING-BRIDGE` | `paper3-writing-bridge.mjs` | Three empty submissions are blocked; explicit source pull is separate from submit; the PUT payload is limited to topic, answer, durationSeconds and topicResource and never includes Stage 5 plan/evidence/model/checklist state |
| `P3-2015-P5-WRITING-STYLES` | `paper3-writing-bridge.css` | The 1600 × 1100 capture shows the shared bridge contained below the answer book with readable textarea, actions and status; controls wrap rather than overflow |
| `P3-2015-P5-WRITING-TOPICS` | `paper3-writing-topics.mjs` | Retains the shared topic catalog and routes 2017 B2 Tasks 8/9/10 explicitly to Stage 5 Tasks A/B/C without changing other paper routes or auto-submitting |
| `P3-2015-P5-GENERATOR` | `tools/paper3/build-2015-b2-stage5-ledger.mjs` | Regeneration emits 225 content records and three internal task contracts, rejects unknown IDs and prevents rejected/replaced evidence from receiving model use |
| `P3-2015-P5-ACCEPTANCE` | `tools/test-2015-b2-stage5.mjs` | Test assertions require zero standalone workspace nodes, three answer-book-mounted models, direct empty-draft model access and safe submissions; the new real rail-click regression proves Stage 5 fully unmounts before Stage 4 and only Stage 3 remains active/visible after 5→4→3 |
| `P3-2015-P5-MODEL-PREVIEW` | `tools/test-2015-b2-stage5-model-preview.mjs` | Chromium assertions validate all three preparation-to-model boundary scrolls are open, visible and aligned below the fixed rail, plus 28/28 concise no-caution records, 160 total steps, 63 blue-ink visits, 63 returns, unchanged outer scroll within essays, reverse traversal and reload |
| `P3-2015-P5-CAPTURE` | `tools/capture-2015-b2-stage5.mjs` | Produces an 18-item 1600 × 1100 manifest covering clean Tasks A/B/C workspaces, canonical model, source preview and shared submission bridge |
| `P3-2015-P3-AUDIO` | `paper3/2015-b2/2015-part-b-conference.mp3` | Authentic 443.115-second 2015 Part B conference recording used by the live Stage 3 player; hash and duration match recording-provenance.json |
| `P3-2015-P3-AUDIO-SOURCE` | `paper3/2015-b2/2015-part-b-source-96k.mp3` | Retained 96 kbps source artifact for reproducible audio provenance; its SHA-256 digest is bound in recording-provenance.json |
| `P3-2015-P3-PROVENANCE` | `paper3/2015-b2/recording-provenance.json` | Records source/output filenames, SHA-256 digests, encoding details and the verified 443.115-second duration used by the Stage 3 conformance suite |
| `P3-2015-P3-CUE-LEDGER` | `paper3/2015-b2/stage3-cue-ledger.json` | Machine-readable 19-cue authority preserves endpoints, field ownership, transcript ranges and rejected alternatives for bidirectional projection |
| `P3-2015-P3-DATA` | `paper3/2015-b2/super-curation-stage3-data.js` | Binds all 19 cue transactions and bilingual transcript turns to the authentic recording with stable identifiers and exact task/note ownership |

### 2015 release verification

- Stage 1: 54/54 steps, seven routes, reload, reverse traversal, bookmarks, spotlight and wide screenshots pass.
- Stage 2: 12/12 native source classifications, cumulative Stage 1 projection, stamps, reload and unrestricted entry pass.
- Stage 3: authentic-media endpoint/interval, seek/rewind, learner-note preservation, transcript readability, reload, responsive geometry and zero-console-error checks pass.
- Stage 4: the independent 759-assertion route oracle, 219-step focused browser suite and 51/51 acceptance suite pass.
- Stage 5: all 160 steps, 28 model units, 63 source visits/returns, three intentional model-boundary scrolls, ordinary-step scroll stability, answer-book transfer and external-submission safety pass.
- Exact 5→4→3 navigation leaves only Stage 5, then only Stage 4, then only Stage 3 active.
- The Paper 3 compliance verifier passes against the exact release diff and current SHA-256 evidence.

## 2020 B2 production release decision

The 2020 B2 Stage 4 implementation is a **verified Part 4 implementation**. Its immutable evidence authority remains 214 atomic source records with zero browser target gaps, including exactly 27 Type 6 units. The learner route is now 236 displayed steps: 214 source records, seven reached-only Podcast reviews, seven explicit backward source visits, seven explicit returns and one final audit. Every reached Type 6 target renders with red 3 px line-through ink and a pale-red rejection wash through ordinary inline DOM spans; Custom Highlights remain a progressive enhancement. All five stages and every individual step remain freely accessible. Direct selection changes the viewing position without fabricating completion. Stage 4 preserves actual Stage 3 cue/note state: reached Podcast facts can enter the Stage 4 bank, while unheard cues show an honest unavailable card, reveal no answer and do not block navigation. The completed bank is A18/B25/C25 = 68. Chromium and Firefox verify the full 236-step route, fresh/unheard and fully reached Podcast states, stable-ID migration, 27 rejection ranges, evidence-bank rewind, routes/returns, reload and mobile bounds. The project owner confirmed on 1 December 2026 that the supplied 2020 clause-by-clause analysis, supplied Golden Manual, native 2020 reader and established reference implementation are the complete authority set.

## 2020 B2 Super Curation — Stage 5 production release

- Release: `2020-b2-production-v1`
- Deployment state: the project owner declared the complete 2020 B2 project finished and approved publication to `/paper3/2020-b2/` on 2 December 2026.
- Canonical models: the supplied 2020 full-mark-potential model set, SHA-256 `ad9da56eeb98c22ef79448afb7a2d6cec3b215dcf8a096e11c91f716aca54e10`.

Stage 5 now renders all three complete canonical models on native Question-Answer Book pages 12, 14 and 16: 29 visible model units and 125 stable model/source/return steps. All 48 declared evidence references resolve to an exact Stage 4 record or Podcast cue; unresolved references are a test failure. Task content is marked in A/B/C colour and sentence structure in pale purple. The left teaching dock exposes exactly 本句任務, 句式地圖, 形式與語意, 語境與篇章 and 句子公式; it contains no learner-facing planning notes, independent-draft workspace, draft-first gate, checklist, task brief, word counter or 精準度與限制 row. Previous/help/Next controls sit at the top of the dock.

All 29 sentence analyses now implement the supplied sentence-structure manual's student layer: reusable phrase, plain-language function, local selection reason, reader/paragraph effect and usable pattern. Each unit has unique sentence-specific 句式地圖, 形式與語意 and 語境與篇章 text. The rejected generic 主幹／從句／分詞 and reader/genre boilerplate is absent, and the browser suite asserts that every pale-purple phrase is explicitly named in its 形式與語意 explanation. C-07 specifically explains `falls within`, `will give` and sentence-final `only` rather than merely highlighting them.

The independent right bank distinguishes red used-evidence lines from Stage 4 Type 6 rejection. Every source step opens a bounded, draggable and resizable original-page window, inks the cited phrase and returns to the complete model. Stage 5 projects the full display state of Stages 1–4 while leaving every earlier completion flag, cursor, note and response unchanged. All five stage controls and every Stage 1–4 step remain directly selectable without prerequisite clicks.

Governed evidence:

- `P3-2020-P3-INDEX`: ordered/cache-busted Stage 5 loading and native-page preservation.
- `P3-2020-P3-CONTROLLER`: shared direct-access/cumulative projection plus top dock controls.
- `P3-2020-P4-CONTROLLER`: 236-step Stage 4 route, reached-only Podcast review, 27 inline Type 6 strikes and display-only Stage 5 projection.
- `P3-2020-P3-STYLES`: task/syntax ink, three-column Stage 5 layout and movable/resizable source preview.
- `P3-2020-P5-TASK-BRIEFS`: internal-only authoritative task constraints; never rendered.
- `P3-2020-P5-CONTENT-LEDGER`: generated 29-unit/48-reference audit ledger.
- `P3-2020-P5-DATA`: exact model wording, stable units, evidence references and five-field pedagogy.
- `P3-2020-P5-RUNTIME`: complete-model rendering, 125-step journey, source preview, evidence bank and isolated persistence.

The 125-step Stage 5 suite passes with every Podcast source citation linked to its corresponding Stage 4 review ID. The 236-step Stage 4 and direct-stage-access suites pass, and the authentic Stage 3 audio regression verifies forward projection, backward cleanup and Play resuming at the selected playhead. The governed screenshot manifest contains Task A/B/C complete-model views and a representative Stage 4 Type 6 inline strike. The project owner approved this complete tested build for production publication on 2 December 2026.

## 2017 B2 live-release decision

The complete 2017 B2 project is approved for publication at `/paper3/2017-b2/`. It preserves the native 17-page paper and adds five freely accessible Super Curation stages: 44 Stage 1 steps, 16 Stage 2 steps, 20 Stage 3 steps, 240 Stage 4 steps and 151 Stage 5 steps. Opening Stage 5 performs the required cumulative Stages 1–4 projection without erasing learner classifications or notes. Stage 3 obtains and saves the recording points; Stage 4 now reads and curates them individually before Stage 5 uses them. The approved route is Task A documents → three Task A podcast readings → Task A review → Task B documents → six Task B podcast readings → Task B review → Task C, with twelve continuous document-source runs, four backward detours, nine explicit podcast-argument readings, two cumulative reviews and one final audit. Task C has no podcast reading because its instruction specifies the Data File only.

Stage 5 retains the complete Task A–C models, 31 sentence/heading units, 53 explicit source visits and returns, and 27 required content points. Its left teaching dock contains only 本句任務, 句式地圖, 形式與語意, 語境與篇章 and 讀者效果. The former 可遷移, 限制 and 寫作提示 rows are absent. Evidence strikes use persistent completed-step projection rather than the active cursor, resolve equivalent recording/fact IDs and remain after rewind. Completing each task’s complete source route produces a fully red bank: Task A 29/29, Task B 14/14 and Task C 11/11.

The exact release files are represented by `P3-2017-INDEX`, `P3-2017-AUDIO`, `P3-2017-PROVENANCE`, `P3-2017-TRANSCRIPT`, `P3-2017-P1-DATA`, `P3-2017-P2-DATA`, `P3-2017-P3-DATA`, `P3-2017-P4-DATA`, `P3-2017-P4-BUILDER`, `P3-2017-CONTROLLER`, `P3-2017-STYLES`, `P3-2017-P5-DATA`, `P3-2017-P5-RUNTIME`, `P3-2017-P5-STYLES` and the shared `P3-2015-P5-WRITING-TOPICS` route record. Static audits, JavaScript syntax checks, the complete Chromium/Firefox 240-step Stage 4 traversal, progressive podcast-bank assertions, the complete Chromium Stage 5 traversal, all 53 Stage 5 source routes, responsive checks—including production-header clearance at 390px—and the uninterrupted 44/16/20/240/151 Stage 1→5 journey pass on the release candidate.
## 2024 B2 historical decision

The 2024 B2 reader implements the complete five-stage Super Curation flow. Direct entry now follows cumulative teaching projection: Stage 2 immediately displays the complete Stage 1 result; Stage 3 displays Stages 1–2; Stage 4 displays Stages 1–3; and Stage 5 displays Stages 1–4. This is display-only projection: saved earlier-stage cursors, completed IDs, evidence arrays and completion flags remain unchanged, including after reload. Stage 4 is a 329-step, source-continuous walkthrough with all 301 authored analysis units. Its document route is Task A first (handbook → radio → SMS → staff minutes), then Task B (Shane email → booking calendar → biography), then Task C (Sydney Times → yacht brochure), followed by the administrative ending. Each opened source remains uninterrupted in original semantic order. Three cumulative Podcast reviews occur at the approved boundaries, five document-classification changes are revealed progressively, and all three detours point only to already-read sources with exact returns. The curated bank contains 65 directly usable entries; 42 raw sentences marked provisional, obsolete, rejected or not-for-writing by the authored analysis are excluded. Stage 5 contains 127 stable reference-model curation steps across Tasks A–C: 26 mandatory content points, 27 structured model units and 48 exact source-reference routes. All five stages are freely accessible.

Stage 5 displays each complete Task A–C reference essay from its task overview; the current walkthrough location is outlined without hiding any other sentence or paragraph. Each model unit has only three student-facing Traditional Chinese fields: 寫作功能、形式與語意、可遷移句型. The former precision/limitation row, authority banner, internal source filename and redundant per-sentence verified-source count are absent from the interface. Each explicit source step strikes the matching evidence-bank line in red, opens a bounded original Data File or podcast preview, marks the exact original source in navy, and returns to the same full-essay position. Pale purple is reserved for sentence structure. It contains no planning notes, independent-draft box, word count, checklist, reveal gate, comparison box, transfer control or submission workflow.

The Stage 4 authority is the exact direct-source range of `2024_B2_Fact_Line_Deep_Analysis_v2.2_2026-11-13.md`: 301/301 authored analysis blocks from Data Files 5–11. Situation, contents, boss letter and podcast analysis remain excluded because they are already handled in Stages 1–3. Every block is stored byte-for-byte with source line numbers and a SHA-256 digest.

DF11’s company handbook and David Atkinson biography remain native selectable text. Their A/B/C stamps are equal square stamps fixed to the upper-left of each document, not appended at the bottom. The HKEAA ending notice is also restored so both final authority units have native targets.

Stage 4 source-colour semantics now match the inspected reference: Type 4 contextual meaning, tone and purpose use the reference green highlight. Type 6 noise and rejected material have no coloured fill and are shown only with red pen strikes; the legend and classification card use the same rejection grammar.

## Authority inspected

| Authority | Use | Result |
| --- | --- | --- |
| Golden Manual v8.2, V7 requirements and builder | Stage 4 complete-source context, evidence semantics, state, navigation, accessibility and proof | Applied to the 2024 source set; no-hindsight routing and complete-source continuity restored |
| `Step Arragement - 2012_B2_STAGE4_GOLDEN_MANUAL.md` | Stage 4 routing, source continuity, Podcast boundaries, legal detours, stable-ID migration and QA | Fully read and applied to the 2024 route; source/task classification remain separate |
| `2025_B2_Super_Curation_Line_by_Line.md` | Required architecture and teaching-style reference | Inspected; no 2025 answer content copied |
| Actual `paper3/2025-b2/` source | Sentence decisions, detours/returns, evidence bank and state patterns | Inspected; no 2025 file changed; 2024 uses source-continuous reading with stable task-colour changes inside a source |
| 2025 Full and Stage 4 code-annotated PDFs | Wide-desktop hierarchy, complete-source context, step cadence, spotlight/non-spotlight | Both 235-page Stage 4 references inspected |
| 2025 Stage 5 no-spotlight and spotlight references | Model-unit cadence and source-return behaviour | Inspected as architecture/style references; no 2025 task content copied |
| `English_Sentence_Structures_Pedagogical_Analysis_TC.pdf` | Functional sentence-structure teaching | Inspected and visually verified; Stage 5 uses short Traditional Chinese function/form/transfer guidance and pale-purple structure marks |
| Internal 2024 model-response source | 2024 paper-specific reference essays | Factually audited against 2024 evidence; its former authority banner and filename are not rendered in the student interface |
| `2024_B2_Fact_Line_Deep_Analysis_v2.2_2026-11-13.md` | Complete 2024 direct-source authority | 301 exact blocks retained; full and selected-range hashes bound |
| Native 2024 Data Files 5–11 and supplied DF11 page | Source text, visual evidence and DOM anchors | Ten source records, including the administrative ending-notice source |

## Implementation evidence

| Evidence ID | File | Verified scope |
| --- | --- | --- |
| `P3-2024-P3-INDEX` | `paper3/2024-b2/index.html` | Ordered Stage 1→5 boot, current cache keys, complete DF2–DF11 reader and no dead local module request |
| `P3-2024-READER-RUNTIME` | `paper3/2024-b2/reader.js` | Seventeen-page reading progress and prior state migration |
| `P3-2024-READER-STYLES` | `paper3/2024-b2/reader.css` | Native DF11 layouts and upper-left stamp accommodation |
| `P3-2024-DF11-SCAN` | `paper3/2024-b2/assets/source-df11.webp` | Supplied DF11 page retained for visual and wording verification of the native reconstruction |
| `P3-2024-P1-DATA` | `paper3/2024-b2/super-curation-stage1-data.js` | Preserved 40 stable Boss-letter steps and six routes |
| `P3-2024-P2-DATA` | `paper3/2024-b2/super-curation-stage2-data.js` | Preserved 17 authored source/topic walkthroughs |
| `P3-2024-P3-DATA` | `paper3/2024-b2/super-curation-stage3-data.js` | Preserved 153-step recording/transcript walkthrough |
| `P3-2024-P3-CONTROLLER` | `paper3/2024-b2/super-curation.js` | Additive schema 6, v2/v3→v4 stable-ID migration, invalid-bank cleanup, separate reading-line/sentence-task labels, cumulative prior-stage projection without fabricated completion, all five free stages and exact bounded source returns |
| `P3-2024-P3-STYLES` | `paper3/2024-b2/super-curation.css` | Preserved Stage 4 colour semantics plus pale-purple structure analysis, red bank-use ink, navy exact-source ink and bounded responsive previews |
| `P3-2024-P3-PROVENANCE` | `paper3/2024-b2/recording-provenance.json` | Clean-source MP4 chain of custody, cut alignment, hashes, duration and transcript authority |
| `P3-2024-P3-AUDIO` | `paper3/2024-b2/part-b-meeting.m4a` | Authentic 495.879-second AAC meeting cut used by the verified Stage 3 cue timeline |
| `P3-2024-P4-AUTHORITY` | `paper3/2024-b2/super-curation-stage4-analysis.js` | 301 verbatim authored analysis records with stable IDs and hashes |
| `P3-2024-P4-DATA` | `paper3/2024-b2/super-curation-stage4-data.js` | Ten uninterrupted source runs in A→B→C order, 301 evidence units, 329 steps, three Podcast reviews, five progressive revisions, three legal detour/return pairs and a 65-entry curated bank |
| `P3-2024-P4-STATIC-TEST` | `tools/test-2024-b2-super-curation-part4.mjs` | Authority, coverage, stable IDs, exact source route, uninterrupted source runs, Podcast boundaries, legal detours, semantic types and bank eligibility |
| `P3-2024-P4-BROWSER-TEST` | `tools/test-2024-b2-super-curation-part4-browser.cjs` | Wide-desktop A→B→C runtime continuity, Podcast review targets, v3→v4 state migration and bank cleanup, matching, stamps, screenshots and performance |
| `P3-2024-P5-DATA` | `paper3/2024-b2/super-curation-stage5-data.js` | Three verified task briefs, 26-point structured ledger, 27 model units, 127 prompts, three-field TC guidance and 48 source routes; no student-facing authority label |
| `P3-2024-P5-STATIC-TEST` | `tools/test-2024-b2-super-curation-part5.mjs` | Task, prompt, evidence, model, Traditional Chinese guide, removed-interface and no-2025-content audit |
| `P3-2024-P5-BROWSER-TEST` | `tools/test-2024-b2-super-curation-part5-browser.cjs` | Fresh-state Stage 2→5 cumulative projection, unchanged prior-stage saved state, reload persistence, complete-essay visibility, full forward/reverse navigation, Data File/podcast previews, bank/source ink, accessibility and completion regression |

Detailed evidence:

- `docs/paper3/2024-b2-part4-evidence-ledger.md`
- `docs/paper3/2024-b2-part4-source-mapping.md`
- `docs/paper3/2024-b2-part4-qa-report.md`
- `docs/paper3/2024-b2-part4-audit.json`

## Verification performed

- Stage 1 static and Chromium regressions: pass.
- Stage 2 static and Chromium regressions: pass, including free navigation and absence of the invented classification quiz.
- Stage 3 static regression: 23/23 pass; full Chromium regression passes.
- Fresh-state cumulative projection regression: pass — direct Stage 2 shows all Stage 1 marks/routes; direct Stage 3 adds all Stage 2 stamps/exclusions; direct Stage 4 adds all Stage 3 generated notes, B2 field stamps and transcript analysis; direct Stage 5 adds all Stage 4 marks, final source stamps and accepted evidence. The full earlier-stage state snapshot remains byte-for-byte equivalent before and after these visits and after reload.
- Stage 4 static authority/inventory/ledger/controller regression: pass.
- Stage 4 source-continuity audit: pass — the exact run order is handbook → radio → SMS → staff minutes → Shane email → booking calendar → biography → Sydney Times → yacht brochure → ending notices. Each source appears in one uninterrupted run and all semantic positions remain ascending.
- Stage 4 Podcast boundary audit: pass — Review Board follows the complete four-source A line, Compensation follows the complete three-source B line, and Adventure Fishing Tour follows the complete Sydney Times C starting source before the remaining C brochure. Reviews target real Stage 3 fields; later-stage direct entry projects the completed Stage 3 teaching result without changing the saved audio cursor, cue arrays or completion state.
- Stage 4 progressive-classification audit: pass — staff minutes changes A→A+B→A+B+C and Sydney Times changes C→A+C→A+B+C only at their exact first cross-task evidence; Shane email changes B→B+C at its first confirmed C unit.
- Stage 4 route audit: pass — booking calendar→already-read staff minutes, biography→already-read SMS and Sydney Times→already-read radio each return immediately to their stable trigger. No detour points into an unread source.
- Stage 4 bank audit: pass — 65 usable entries remain; all 42 conflicts between the former automatic `addToBank` rule and the authored `answerDecision` are removed, including obsolete proposals and evidence-state-only sentences.
- Stage 4 v2/v3→v4 migration audit: pass — current/completed/visited/bookmarked stable IDs survive; reversed detour IDs map explicitly; obsolete raw bank entries are removed; completed final revisions imply their new progressive prerequisite; previously completed Stage 4 remains complete.
- Stage 4 computed-colour audit: pass — Type 4 resolves to reference green `rgb(174, 236, 164)`; Type 6 resolves to a transparent background with red `rgb(199, 34, 44)` strike ink.
- Stage 4 Chromium regression at 1728×1117: pass with 16 screenshot views and zero page errors.
- Stage 5 static audit: pass — 127 unique steps, 27 model units, 26/26 mandatory points and 48 exact source-reference routes.
- Stage 5 Chromium regression at 1728×1117: pass — complete essays visible from every task overview, all 127 steps forward and reverse, all 48 runtime source targets, source-step-only evidence consumption, red bank ink, navy original-source ink, bounded Data File and podcast previews, preserved essay scroll, three Traditional Chinese teaching fields, source return, removed-label/count absence and successful terminal completion.
- Stage 5 screenshots: eight current representative wide-desktop views, including Data File and podcast source visits, spotlight, return and completion.
- Browser console/resource audit: zero JavaScript errors and zero missing local resources.
- Runtime source matching: 280 exact and two shared-exact targets; zero ambiguous quotations and zero quotation fallbacks. Structural steps account for the additional context targets; the 21 contextual evidence targets remain genuinely visual units.
- DF11 handbook and biography stamps: equal square dimensions and upper-left offsets verified by bounding boxes.
- Evidence bank add/revisit/return, duplicate stable IDs, spotlight on/off, reload completion, keyboard-compatible controls and free five-stage navigation: pass.
- Rapid navigation: 60 alternating Previous/Next transactions remain well below the 3000 ms regression threshold; the exact measured value is retained in `work/2024-b2-part4-artifacts/runtime-audit.json`.
- Compliance verifier and its fail-closed regression: pass after updating the exact current hashes.
- `git diff -- paper3/2025-b2/` remains empty.

## State, migration and restoration

- Storage schema 6 continues to accept schemas 1–5 and preserves all valid Stage 1–4 state.
- Stage 4 persists its stable cursor, completed/visited IDs, reached evidence, evidence bank, bookmarks, source stamps, classification revisions, detour state, revisit return point, filter and terminal completion.
- Earlier classification choices remain stored separately from Stage 4 read-after revisions.
- Evidence visibility is projected by the stable source-continuous step order. Reading-line phase is stored independently from each sentence's direct task classification, so Type 4–6 context never inherits a neighbouring fake task. Exact DOM targets are resolved independently in original semantic source order, so rearranged routing cannot create overlapping-mark or quotation-matching errors. Rewinding hides later marks, progressive revisions and bank entries without deleting independently authored text.
- Stage 5 persists current stable step/task, task cursors, reached units, source origin and scroll position, evidence filter, bookmarks and completion. It projects the complete Stage 1 marks, Stage 2 classifications, Stage 3 notes/transcript analysis and Stage 4 evidence result without mutating any earlier saved state. The browser regression starts with untouched earlier stages, visits Stages 2–5 directly, reloads, and requires every earlier cursor, completed-ID array, evidence array and completion flag to remain identical. Used bank/source ink is derived from each task's stable cursor, so rewind removes later consumption marks deterministically. Legacy writing keys remain readable only for backward compatibility and are not exposed in Stage 5.
- Dormant audio metadata, pause and time-update events cannot overwrite saved Stage 3 playback/cue progress while another stage is active.
- Re-entry never autoplays audio.

## Source and content boundaries

- The 2025 paper supplies interaction/style patterns only. No 2025 answer, source phrase, page, task decision or conclusion is used in the 2024 evidence ledger.
- Every 2024 source decision shown in the Stage 4 panel comes from the user-authored analysis; the runtime does not replace missing analysis with guesses.
- Visual evidence targets the relevant source context instead of inventing textual percentages or unseen detail.
- Stage 4 completion opens Stage 5, while every stage remains directly accessible. Stage 5 projects the complete accepted Stage 4 evidence bank on direct entry; rejected Type 6 material remains excluded, and this projection does not write Stage 4 reached/bank state.
- Stage 5 presents the complete 2024 paper-specific reference essays without the removed authority banner or internal source filename.

## 2020 B2 Super Curation — permanent Stage 3 review link

- Status: verified review deployment for `/paper3/2020-b2/?curation=1&preview=stage3`.
- Normal learner progression remains unchanged and gated by completion state.
- The explicit `preview=stage3` route opens a read-only review state, completes the Stage 1/2 access prerequisites in memory only, starts at the first Stage 3 teaching step and never overwrites saved learner progress.
- Stage 3 uses the authentic 7:43 recording, 13 cue transactions, six native note fields, 64 bilingual transcript turns and 23 teaching steps. Stages 4–5 and every Stage 1–4 step are freely accessible.
- Timeline travel now projects state in both directions: moving forward reveals every crossed cue, system note and transcript mark; moving backward retracts all later generated content while keeping learner-authored textarea notes.
- Play resumes from the timestamp selected on the timeline. Only the explicit Replay control moves to a cue replay start.
- Transcript annotation is now exact-span rather than whole-row: 27 audited English evidence phrases retain the appropriate note/task colour, while every other reached English word receives red rejection ink. Speaker names and optional Chinese teaching translations are never crossed out.
- Broad green, blue and pink row fills have been removed. Context-only rows no longer display a Task evidence badge, and the transcript legend explains `色底＝抄入筆記` / `紅線＝不抄` without relying on colour alone.

### 2020 implementation evidence

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2020-P3-INDEX` | `paper3/2020-b2/index.html` | v12 cache-busted Stage 3 exact-transcript-strike assets |
| `P3-2020-P12-DATA` | `paper3/2020-b2/super-curation-data.js` | 68 Stage 1 and 17 Stage 2 stable records; Boss Letter authority retained; non-authoritative task-choice form absent |
| `P3-2020-P3-DATA` | `paper3/2020-b2/super-curation-stage3-data.js` | 13 cues, six authentic fields, 64 transcript turns, 27 exact evidence phrases, 23 stable steps and explicit bidirectional timeline guidance |
| `P3-2020-P3-CONTROLLER` | `paper3/2020-b2/super-curation.js` | exact phrase/complement rendering, copy-only red rejection ink, bidirectional seek projection, resume-from-selected-playhead, restoration and learner-note ownership |
| `P3-2020-P3-STYLES` | `paper3/2020-b2/super-curation.css` | inline evidence colours, progressive red pen lines, neutral context rows, legend, focus and reduced motion |
| `P3-2020-P3-AUDIO` | `paper3/2020-b2/part-b-podcast.m4a` | authentic tested 7:43 recording |
| `P3-2020-P3-PROVENANCE` | `paper3/2020-b2/recording-provenance.json` | recording hash, duration, transcript source and audit method |
| `P3-2020-P3-SEEK-TEST` | `tools/paper3/test-2020-b2-stage3-seek.mjs` | exact evidence/rejection coverage, speaker protection, forward cue/note/transcript projection, backward cleanup and playhead-resume regression |

### 2020 verification

- JavaScript syntax and Stage 1, Stage 2 and real-audio Stage 3 browser suites pass.
- The permanent query opens Stage 3 directly at the first teaching step with Stage 1 and Stage 2 shown complete for review only.
- Preview interactions do not write the learner's saved localStorage record.
- The player reports 0:00 / 7:43 and the transcript exposes all six sections and 64 bilingual turns.
- Chromium and Firefox focused seek regressions pass forward projection through five cues, playback from the chosen forward position, rewind to two and then zero cues, later-note removal and playback from the chosen backward position.
- Chromium and Firefox verify all 64 English turns reconstruct byte-for-byte from evidence/rejection spans; all 27 audited evidence phrases appear once, all remaining reached copy receives red ink, context rows stay neutral, speaker labels remain untouched, and a rewind to 0:00 removes both evidence colour and rejection ink.
- The complete authentic-audio Stage 3 suite passes all 13 cue stops, unique note generation, explicit replay, rewind cleanup, learner-note preservation, reload and responsive layout after the seek correction.
- The page-wide `你會先標哪個任務？` checkbox form is absent.
- Stages 4 and 5 are freely accessible. Stage 4 completion still truthfully requires its reached Podcast reviews, but missing cues never hard-lock navigation.

## 2020 B2 Super Curation — Stage 4 implementation

Stage 4 now implements the complete Data File / Fact File walkthrough for the eight native sources on Data File pages 5–11 while retaining the Podcast review required between source runs. The **214 atomic fact-line and visual records are byte-identical at the record-object level** to the earlier ledger. The displayed journey contains **236 stable steps** in this teaching sequence: minutes 35; old Tarkov slide 14; instructor feedback 45 plus two visit/return pairs; four Task A Podcast reviews; medical form 25; M.A.T. assessment 17 plus two visit/return pairs; Locae letter 29 plus one pair; capsule assessment 27 plus one pair; website 22 plus one pair; three Task C Podcast reviews; final audit 1. Situation, Contents, Ellen Ochoa’s instruction email, Question-Answer Book and later layout/discourse appendices remain outside Stage 4.

The generated ledger contains all six semantic evidence types, **61 confirmed written-source bank entries**, seven visual units and seven explicit backward comparisons. Four reached Tarkov Podcast notes extend Task A to 18 bank entries; three reached Open Day Podcast notes extend Task C to 25; Task B remains 25. The aggregate completed bank is therefore **68 (A18/B25/C25)**. An unheard cue is never copied, previewed or marked complete; it leaves the corresponding review and aggregate audit honestly incomplete while navigation stays free. Provisional, contextual, related, superseded and rejected material stays visible but separate; Type 6 material receives red rejection ink and never enters the bank.

Forward navigation previews the current step and commits it only on Next. Backward navigation removes every later highlight, source stamp and bank entry deterministically while leaving all 236 picker options accessible. Stable IDs restore the exact cursor, completion, bookmarks, help drafts, spotlight preference and bank projection after reload. A complete legacy 214-record save retains every source completion but migrates to the earliest new unfinished route/review step. By the project owner's direct instructions, neither stages nor individual steps have navigation prerequisites: every Stage 1–4 stable step can be selected immediately, and skipped steps are not falsely marked complete. Direct Stage 4 entry projects the completed Stage 1/2 teaching layers and only the Stage 3 cues/notes actually reached; this projection leaves earlier-stage IDs, cursors, cues, notes and flags unchanged. Stage 5 can still request a complete display-only Stage 4 projection and every Podcast source citation carries its Stage 4 review ID.

### 2020 Stage 4 authority resolution

The complete 6,450-line `2020_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis_V2.1_2026-11-12.md` was parsed directly and preserved in the generated audit, evidence ledger, source inventory, chronology and source mapping. Every applicable heading from Parts IV–X produced exactly one stable runtime record.

The project owner's 1 December 2026 direction resolves the reference set: the supplied 2020 clause-by-clause analysis governs paper-specific content, source order, exact excerpts, decisions and the non-omission requirement; the supplied Golden Manual governs source fidelity, progressive disclosure, exact targeting, six-type semantics, rejection ink, deterministic state, evidence-bank transfer, source routes, accessibility and verification; and the native 2020 reader governs the rendered source. The clause-level direct instruction is more specific than generic reference-paper unit counts, so every independently authored 2020 analysis unit remains a separate stable record. No 2025 answer content, task decision or magic step count was copied. Alternate filenames listed in the earlier planning brief are not treated as new inputs after the project owner confirmed that all required references had already been supplied.

### 2020 Stage 4 implementation evidence

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2020-P3-INDEX` | `paper3/2020-b2/index.html` | Loads the Stage 1–3 runtime before the Stage 4 manifest/controller, cache-busts the browser-independent inline-Type-6 stylesheet/controller and both all-steps-open controllers, and retains the native attendee roles, mystery-guest visual and HKEAA ending notice |
| `P3-2020-P12-DATA` | `paper3/2020-b2/super-curation-data.js` | Keeps the 68 Stage 1 and 17 Stage 2 stable records while declaring every Stage 1–5 navigation control immediately enabled |
| `P3-2020-P3-DATA` | `paper3/2020-b2/super-curation-stage3-data.js` | Keeps all 13 cues, six fields, 64 turns and exact evidence/rejection semantics while removing obsolete lock wording |
| `P3-2020-P3-CONTROLLER` | `paper3/2020-b2/super-curation.js` | Keeps every stage button enabled, lists and enables all 68/17/23 Stage 1–3 steps, and adds reached-only Stage 3 projection so Stage 4 never displays an unheard Podcast cue |
| `P3-2020-P4-SOURCE-TEXT` | `paper3/2020-b2/source-text.json` | Keeps the searchable archive synchronized with the rendered Stage 4 source for the complete attendee roles, British `fulfil` spelling and final HKEAA acknowledgment |
| `P3-2020-P3-STYLES` | `paper3/2020-b2/super-curation.css` | Wide fixed dock/source/bank layout, semantic A/B/C/hint colours, browser-independent red 3 px Type 6 strikes, reached/unreached Podcast review states, explicit route states, spotlight and reduced-motion/mobile fallbacks |
| `P3-2020-P4-DATA` | `paper3/2020-b2/super-curation-stage4-data.js` | Preserves all 214 source records unchanged and adds the 236-step route authority: seven Podcast review IDs, seven backward route/return pairs, group order and final audit |
| `P3-2020-P4-CONTROLLER` | `paper3/2020-b2/super-curation-stage4.js` | Builds the 236-step stable-ID sequence, projects only reached Podcast notes, produces the 68-entry completed bank, executes explicit route/return steps, migrates legacy saves and retains exact Type 6/source targeting |
| `P3-2020-P5-RUNTIME` | `paper3/2020-b2/super-curation-stage5.js` | Links every Podcast source citation to the corresponding Stage 4 review ID without altering model wording or pedagogy |

Detailed evidence:

- `docs/paper3/2020_B2_STAGE4_SOURCE_INVENTORY.md`
- `docs/paper3/2020_B2_STAGE4_EVIDENCE_LEDGER.md`
- `docs/paper3/2020_B2_STAGE4_CHRONOLOGY.md`
- `docs/paper3/2020_B2_STAGE4_SOURCE_MAPPING.md`
- `docs/paper3/2020_B2_STAGE4_IMPLEMENTATION_REPORT.md`
- `tools/paper3/2020-b2/audit/stage4-factline-records.json`
- `tools/paper3/2020-b2-stage4-route-oracle.json`
- `docs/paper3/2020-b2-stage4-screenshots/manifest.json` and 19 wide-desktop PNGs

### 2020 Stage 4 verification

- Chromium: 214 exact source targets inside 236 sequenced steps resolved with zero target gaps; exactly 27 ordinary inline Type 6 targets, 27 reached strikes, 24 text-based Type 6 record IDs, the exact `on the NASA webpage` rejection and its computed red 3 px line-through/pale-red wash passed. The suite also verifies all 236 steps forward/reverse, 236 always-present picker options, seven reached-only Podcast reviews, A18/B25/C25 bank totals, seven explicit route/return pairs, migration, reload, spotlight/translation/keyboard checks, 420 × 860 mobile bounds and open Stage 5 access.
- Firefox: the same 236-step Stage 4 suite and all-steps-open access suite pass, including all 27 browser-independent inline Type 6 strikes, reached/unreached Podcast truthfulness, 68 bank entries, routes/returns, persistence and mobile bounds.
- Existing Stage 3 regression passed: exact evidence/rejection coverage, forward seek projection, backward cleanup and resume from the selected playhead remain intact.
- All-steps-open cumulative access regression passed from a blank state: all 68 Stage 1, 17 Stage 2, 23 Stage 3 and 236 Stage 4 options are listed, none is disabled, and first-to-last-to-first direct selection succeeds without fabricated completion. Stage 4 retains the complete prior written layers but shows zero generated Podcast notes/turns when zero cues were reached; a dedicated test proves the first unheard review reveals no answer, enters no bank item and still permits Next.
- Nineteen 1900 × 1080 screenshots cover source chronology, A/B/C and multi-task evidence, the no-fabricated-revision audit, accepted updates, rejected/obsolete material, medical and visual evidence, source detour/return, evidence-bank revisit, spotlight/non-spotlight states and final completion.
- JavaScript syntax checks pass for the data/controllers. The 214-record JSON digest is identical before and after rearrangement (`e931c3d5679733fdd31e5ae52a34350a2b79a0eefdae96f48bee803b61f97e8b`).

### Stage 5 access boundary

Stage 5 is now immediately accessible and opens the paper's existing Question-Answer Book writing pages (Tasks 8–10). This access change does not fabricate a Stage 5 teaching/model-answer system: the learner-owned answer fields remain unchanged, and all Stage 1–4 progress remains preserved when moving between stages.

## 2022 B2 Super Curation — atomic Stage 4 live release

- Status: **IMPLEMENTED · LIVE AUTOMATED VERIFICATION PASS · UNCERTIFIED**.
- Permanent route: `https://edmundeducation.com/paper3/2022-b2/?curation=1`.
- Protected release evidence: atomic implementation PR `#311`; verification-hardening PR `#314`, merge `514ca533a2fc78a6680bc89af8412ee7652a3b52`, production workflow `47034860336` **PASS** through build, publish, verify-live and snapshot.
- Scope: preserve the verified 29-step Stage 1, eight-step Stage 2 and 105-step Stage 3 systems; replace Stage 4 with the audited pages 5–11 source route; keep Stage 5 locked and keep all model answers hidden.

The Stage 4 authority contains 212 learner units: 190 exact textual units and 22 visual units. Every unit has one primary Type 1–6 classification, one approved answer decision, Traditional Chinese guidance and exactly four approved prompts. The runtime adds four source visit/return pairs and one terminal audit, producing 221 Stage 4 steps. Only reached, answer-usable evidence enters the bank: Task A 19, Task B 17 and Task C 21. The final transaction remains in Stage 4 and cannot reveal Stage 5.

The source matcher now preserves punctuation and fails closed when an exact source phrase, split metadata line or visual selector cannot be bound. Thirteen audited source-layout exceptions—quotation marks, bullet line breaks, split meeting metadata and one split date/venue unit—are recorded as source-exact matching overrides rather than approximate regular expressions. Original paper wording remains visible; the third-party analysis is not presented as official source authority.

### 2022 Stage 4 governed implementation evidence

| Evidence ID | File | SHA-256 | Automated verification |
|---|---|---|---|
| `P3-2022-STAGE4-ATOMIC-DATA` | `paper3/2022-b2/stage4-data.js` | `005c25e849dbe35d06563f09316c2d103481a93b7c7bea9aff05bd9d2d439017` | 212 records; 190 text + 22 visual; four prompts per unit; four routes; A19/B17/C21 bank eligibility; all target records truthfully marked as exact-binding verified in Chromium and Firefox |
| `P3-2022-V4-CONTROLLER` | `paper3/2022-b2/super-curation-v4.js` | `9729cd2e61ba266d1da4dcd9e3c4b77b58e0591011e4a9d1c5693dbc5ee4c9fe` | Chromium and Firefox pass 221 Stage 4 steps, exact source binding, route/return, rewind, reload, slots, sanitisation, keyboard and the Stage 5 lock |
| `P3-2022-V4-STYLES` | `paper3/2022-b2/super-curation.css` | `76657ce94ee43efc7fe5f622b5dba8caa28144f4edf1cc01b33cd93bd9aaa70b` | Desktop reference geometry, 390×844 mobile fit, semantic Type/task treatments, source stamps and disabled Stage 5 presentation |
| `P3-2022-V4-BUILD-INTEGRATION` | `tools/add-paper3-study-support.py` | `677ffce0f2e543267538cb5eec0d842fd2f5bc74c9578b3b093c3cdbb39401ef` | Production transform loads `stage4-data.js` before the controller with the `20261203-stage4` cache key |
| `P3-2022-STAGE4-AUDIT-MANIFEST` | `tools/paper3/2022-b2-stage4-audit/stage4-audit-manifest.json` | `284cbaf0494040c518e5632ac2c9a52b3694ac90660aed59e51a2c50757ccf14` | Source, unit, current live release, exhaustive test, screenshot and truthful human-gate status in one machine-readable record |
| `P3-2022-STAGE4-OBJECTIVE-MATRIX` | `tools/paper3/2022-b2-stage4-audit/OBJECTIVE_COMPLETION_MATRIX.md` | `ba09ce222577f26b4cf66015601e958559a526128f86bd6bb19179bf194f0e7e` | All 31 requested test rows, 22 acceptance criteria and 16 deliverables reconciled to local and live evidence; missing PDFs and human gates remain explicit |
| `P3-2022-STAGE4-OBJECTIVE-TEST` | `tools/test-2022-b2-stage4-objective.cjs` | `a5dede87913a80bf851756b0bb11786165c9411971901fc3f7498d4dac492f38` | Exhaustive 221-step forward/reverse journey, eight route events, bank uniqueness/revisit/return, revisions, reload, performance and Stage 5 lock |
| `P3-2022-STAGE4-SCREENSHOTS` | `tools/paper3/2022-b2-stage4-audit/screenshots/SCREENSHOT_MANIFEST.json` | `0513b0672d7b2d6c0bdc96bd420118d9bf09ee2bcddd1e542ef870fec9e93d3c` | All 14 required 1900×1080 states, Stage 5 locked in every capture, zero page/console errors, agent visual inspection 14/14 |
| `P3-2022-STAGE4-CAPTURE` | `tools/capture-2022-b2-stage4-deliverables.cjs` | `90c2778610082d0b72cf92f3338c497d46aad3704e2aca7805890de033efd970` | Reproducible permanent-route capture journey including real evidence-bank revisit activation |
| `P3-2022-PART5-PLAN` | `tools/paper3/2022-b2-stage4-audit/PART5_PLAN.md` | `2111c70d984565dca3707e4218e8ad82929d5b178567f03d3062c0c2532c6c4b` | Concise Part 5 plan; no Stage 5 code or model content implemented |

### 2022 Stage 4 verification and limits

- `tools/test-2022-b2-super-curation-v4.cjs`: **PASS** in Chromium and Firefox. It verifies all 212 records, exact binding, 221 route steps, evidence eligibility, source stamps, forward/rewind projection, first/middle/final reload, five slots, keyboard, reduced motion, mobile fit and the permanent Stage 5 lock.
- `tools/test-2022-b2-stage4-objective.cjs`: **PASS** in Chromium. It clicks every one of the 221 Stage 4 positions forward and reverse, exercises all eight source-route transactions, proves exact A19/B17/C21 evidence with no duplicates, tests bank revisit/return, revision and bank reload, and finishes the complete journey in 14.514 seconds with no page errors.
- `tools/test-2022-b2-vs-2025-parity.cjs`: **PASS**. It compares fixed rail/dock/bank geometry and the player, transcript, preview, route, resize handles, masks, save slots and keyboard contracts with the actual 2025 implementation.
- `tools/test-2022-b2-real-audio-boundaries.cjs`: **PASS** for 8/8 full authentic cue replays and 72/72 endpoint-rate stops across all nine supported speeds.
- Fourteen required Stage 4 browser screenshots were recaptured from the permanent live route at 1900×1080: first step, representative A/B/C evidence, multi-task evidence, update/correction, rejection, classification revision, detour, return, bank revisit, final audit, spotlight and non-spotlight. The capture harness passed with Stage 5 locked and zero page/console errors; all 14 images passed agent visual inspection. Formal human visual review remains `NOT RUN`.
- `tools/paper3/2022-b2-stage4-audit/UNIT_CHANGE_REGISTER.md` records the defect status, implemented correction and automated evidence for all 212 units; no earlier unit was presumed correct.
- Four goal-listed annotated PDFs were unavailable after checks of the named paths, wider Codex output tree, Downloads and local file index; they are not claimed as read. Formal native-reader review, student-without-marking-scheme review and project-owner approval remain `NOT RUN`; certification remains `UNCERTIFIED`.

## 2012 B2 Super Curation — complete five-stage production release

- Status: verified for production release at `/paper3/2012-b2/`.

The native 2012 B2 reader now contains all five stages: Stage 1 (67 steps), Stage 2 (14), Stage 3 (37), Stage 4 (169) and Stage 5 (147). Every stage and step is freely selectable without fabricating completion. Direct Stage 2 entry projects all Stage 1 marks; direct Stage 3 entry projects all Stage 1–2 marks; direct Stage 4 entry projects the complete Stage 1–3 teaching layers, while the earlier stages' saved completion IDs remain unchanged. Spotlight is one canonical display preference: changing it in any stage synchronizes all mounted stages and direct entry or reload into Stages 1–5 restores the same value. Stage 4 follows the Boss Letter's A/B/C starting points, inserts the matching Podcast-note review after each one, then reads the remaining provisional-C sources from beginning to end. The p8-15 lawyer-identity fact line and p8-16 pro-bono-service fact line are independent adjacent steps with their complete authored analyses. Stage 5 is draft-first and uses seven existing QAB fields, three task-specific planning/checklist workspaces, 38 atomic canonical model units, 45 explicit source visits and 45 exact returns. It remains in the same continuous 15-page reader: all nine Data File pages stay above the six native QAB pages and model/drafting workspaces. Empty-draft model access gives an explicit warning but remains available. Models and planning never overwrite or submit learner answers.

The five-stage availability rail is now consistent at every entry point. Stages 1–4 no longer contain stale hard-coded `未實作` labels or disabled Stage 4/5 buttons; every visible rail exposes all five completed stages. The Stage 3 completion copy routes truthfully to Stage 4, and the v19 cache chain forces the cumulative projection and continuous Stage 5 reader onto the permanent production URL.

## Authority inspected

| Authority | Use | Result |
|---|---|---|
| Golden Manual v8.2 plus local V7 governance | Atomic-unit separation, exact source coverage, stable state, progressive projection, accessibility and audit evidence | Applied |
| Available 2025 Stage 4/5 spotlight/no-spotlight, code-annotated full reference and live source | Product layout, interaction and teaching style only | Inspected; 2025 sources unchanged |
| `2025_B2_Super_Curation_Line_by_Line.md` and `paper3/2025-b2/` | Controller/state architecture and interaction reference | Inspected; no 2025 educational content copied |
| 2012 reader, deep analysis, source transcript and real Part B MP3 | Exact 2012 fields, wording, task routes, transcript and cue timings | Audited locally |

The specifically named Stage 5 PDFs were found under `/Users/sammak/Desktop/Super Curation Reference/` and inspected in both spotlight and non-spotlight form. The 2012 deep analysis contributes 239 preserved fact-line/visual/transcript units; its source-provenance caution remains explicit. The separately supplied canonical 2012 model file is used verbatim and is not represented as an official examiner model or guaranteed score.

## Implementation evidence

| Evidence ID | File | SHA-256 | Verified scope |
|---|---|---|---|
| `P3-2012-P1-LESSON-DATA` | `paper3/2012-b2/super-curation-data.js` | `0ae3d3f84ec14928280c201d6874a4f2ed24dd072e538aaaccb57285ead77a56` | Existing 67-step Stage 1 remains intact; all five completed stages are available |
| `P3-2012-P2-LESSON-DATA` | `paper3/2012-b2/super-curation-stage2-data.js` | `17d2e4788a73c3df8b45bacd0cdb7bc88de86bf052bb8f973309affc78edcd02` | Existing 14 real stable classifications remain intact |
| `P3-2012-P1-CONTROLLER` | `paper3/2012-b2/super-curation.js` | `3e687efd7b9f4ee40d11f6aeee05f9b042b51240c177406dc2ba09fe84dd2ab0` | Stage 1 controller and canonical cross-stage spotlight preference owner; v20 cache-chain entry into Stage 2 v19 |
| `P3-2012-P1-LOCAL-PROGRESS-BRIDGE` | `paper3/2012-b2/progress-bridge.html` | `997a37171bfed32d5ea38ccc04d5bf9d4921e48ae1634f86eccdd4f0a82b87b1` | Origin-validated localhost-only read bridge for the one-time Stage 1 recovery |
| `P3-2012-P2-CONTROLLER` | `paper3/2012-b2/super-curation-stage2.js` | `0e88b04e4c9e15d2bc1a46c79612b392a5aac620bce37cc839a8cd18294e2e7c` | Free Stage 3/4/5 entry, Stage 3 v18 loader, cumulative Stage 1/2 projection and shared spotlight synchronization |
| `P3-2012-P3-LESSON-DATA` | `paper3/2012-b2/super-curation-stage3-data.js` | `ce0a38b38e4b6cc1f1d33bb1220af2459b46bb415e24a0f03eecf6e22291c2d4` | 56 turns, 27 cues, six fields, 37 stable steps, conservative A/B/C/? routes and truthful Stage 4 handoff |
| `P3-2012-P3-CONTROLLER` | `paper3/2012-b2/super-curation-stage3.js` | `d0c03bc3a02e627e2f8342dd3a25b329ae76f43309c0ee6af3135dbcf24c3125` | Time-projected Stage 3 behavior, later-stage projection and canonical spotlight restoration/synchronization |
| `P3-2012-P3-STYLES` | `paper3/2012-b2/super-curation.css` | `453403d812897c88d91aa6e43d5c2244bf843ab38e25aa0c0abeebc924f9b031` | Shared wide Stage 1–5 shell; Stage 5 retains all Data File and QAB pages in one continuous scroll |
| `P3-2012-P3-AUDIO` | `paper3/2012-b2/assets/2012-part-b.mp3` | `6a4614b7cadbfc1952ba2012c83d033df28a40da0d4a360d7ddce7e356d471cb` | Exact local 879.990136s mono Part B recording |
| `P3-2012-P3-PROVENANCE` | `paper3/2012-b2/recording-provenance.json` | `bbbfa2a9e0b518848de9516bba5b17a9551fcc1cdd462e6013ffb9d191eafde4` | Reproducible audio hash, guided segment and audit method |
| `P3-2012-P1-REGRESSION` | `tools/test-2012-b2-super-curation-part1.mjs` | `9caf47e9cf641711600ee2387b85082e076a92fdd788581fb9ca7c134ab3a769` | 67-step Stage 1 regression with free Stage 2–5 access |
| `P3-2012-P2-BROWSER-QA` | `tools/test-2012-b2-super-curation-part2.mjs` | `79d2c1225aa029aa8e899f0328b31a1ed3332ce8e305117ee180e791c462c975` | Fresh-state cumulative Stage 1 reveal, explicit A/B computed-color assertions, 14-step Stage 2 regression and free Stage 3–5 access |
| `P3-2012-P3-BROWSER-QA` | `tools/test-2012-b2-super-curation-part3.mjs` | `b6dd17ff9cb6aca54ed516f22c47d7b3ebc9e95a70e87c308fc9eb0290d5d836` | Fresh-state cumulative Stage 1/2 reveal, full transcript, Stage 4/5 access, fast-forward/rewind and real-audio acceptance |
| `P3-2012-P4-LESSON-DATA` | `paper3/2012-b2/super-curation-stage4-data.js` | `ef931418cfe3a15f3a54a632d0b0f1d95f90b96f028b3360b10a2de3bf8f65fe` | Six-source, 153-unit ledger plus three cumulative Podcast reviews in the required A-source/A-podcast/B-source/B-podcast/C-source/C-podcast order; p8-15 and p8-16 are separate fact-line units |
| `P3-2012-P4-AUTHORED-ANALYSIS` | `paper3/2012-b2/super-curation-stage4-analysis.js` | `859b27fb60f1bb2361b3c511c8a3915b544f76b438b3c168614ea16eaa2e94ef` | All 107 applicable Data File p.5–9 analysis blocks preserved as complete immutable source-derived raw Markdown: 26/16/21/24/20 |
| `P3-2012-P4-CONTROLLER` | `paper3/2012-b2/super-curation-stage4.js` | `4dbe90be1ec7ede71c59338e7baf6a985fc54a53ac94952275f875c57fcb0b3d` | Exact matching, complete Stage 1–3 projection, 169-step restoration, bank/routes and shared spotlight synchronization |
| `P3-2012-P4-READER` | `paper3/2012-b2/index.html` | `a4e07a7413df72cb83136b25f43f4346c062dd786b24e6bff48271a346018740` | v20 cache entry and unchanged native 15-page reader content |
| `P3-2012-P4-SOURCE-TEXT` | `paper3/2012-b2/source-text.json` | `c8bd05b53802186f8a914dee8f7e00328f894710198fea019fcdb6aed53f3a8e` | Search/index text synchronized with the corrected native reconstruction |
| `P3-2012-P4-BROWSER-QA` | `tools/test-2012-b2-super-curation-part4.mjs` | `71eb979bc5a3100a567690db624a19aeeca0f2d12ee5039030fdcbe077b80184` | Full 169-step acceptance plus fresh and transitioned complete Stage 1–3 projection with honest prior completion state |
| `P3-2012-P5-LESSON-DATA` | `paper3/2012-b2/super-curation-stage5-data.js` | `d9cebcdc7ec576458c0ecea86d7435489727f6fc97d8b5e97d152c0605eea740` | Three task contracts, 38 canonical model units, 45 resolved 2012 source references and 147 stable steps |
| `P3-2012-P5-CONTROLLER` | `paper3/2012-b2/super-curation-stage5.js` | `edd53ae6e12da66e7460361d0f2277b29824c8a5d626b661a56a8116c43dc526` | Continuous all-pages entry, complete Stage 1–4 projection, draft ownership and shared spotlight synchronization |
| `P3-2012-P5-BROWSER-QA` | `tools/test-2012-b2-super-curation-part5.mjs` | `a9c48506f17d579ec3e61706d302ae65886011af6553389affee6735c15c5d40` | Verifies the continuous 15-page reader, zero fabricated prior completion, v20 cache chain, exhaustive 147-step journey and spotlight persistence across all five direct-stage reloads |

## Verification performed

- JavaScript syntax checks passed for the Stage 2/3 transition hooks, Stage 4/5 data/controllers and all five browser suites.
- Stage 3 browser QA passed 37/37 steps, 27 real-audio cue stops at all 11 supported speeds, six authentic note fields, learner-note preservation and all 56 transcript turns.
- All 56 transcript turns reveal immediately; fast-forward note projection, rewind note removal, free step navigation and contextual replay passed.
- Reload at beginning, middle and final positions restored stable IDs and playback position without autoplay.
- Spotlight enabled/disabled, bookmark, help, bilingual transcript, pins and keyboard-accessible controls passed.
- Stage 1, Stage 2 and exhaustive Stage 3 real-audio regression suites passed after Stage 4 integration.
- Stage 4 browser QA passed all **107/107** source-derived authored blocks: the exact source block remains retained, every nonblank source line appears in order as a visible styled DOM element, and no `###`, `**` or `原分析全文` wording is visible. Page counts remain 26/16/21/24/20 and source SHA-256 is `9b6cfaa7063f1a8770c5af19c1ec3f6d5b839911e5f7f56d684d7a38259dd3ba`.
- Stage 4 browser QA passed 169/169 steps, 153/153 exact Data File targets plus all three Podcast-review targets with zero missing/ambiguous matches, all six detour/return pairs, 35 duplicate-free bank entries, two classification revisions, first/middle/revision/final reloads, keyboard navigation, translation and spotlight on/off.
- Fast-forward/backward/forward projection passed: later notes and highlights disappear at earlier stable IDs and reappear when the learner returns forward.
- Full rapid Stage 4 projection completed in 493 ms and reverse projection in 240 ms on the login-persistent port 8766 in the final 2520×1512 Chromium run, with zero console/page errors.
- Direct Stage 3 entry from freshly cleared storage retained honest `0/67` and `0/14` counters while revealing all 65 Stage 1 phrase marks, all three A/B/C paragraph labels and all 14 Stage 2 classifications. Reload retained the complete teaching layers. This is asserted directly rather than inferred from the counters.
- Real Firefox local state was measured before migration: 8772 contained Stage 1 67/67 while 8766 contained 1/67 plus newer Stage 2/3 work. The migration copied only Stage 1-owned fields. Firefox then displayed Stage 1 ✓ 67/67 and Stage 2 ✓ 14/14 in Stage 3, and a reload retained both counters, all Stage 1 marks and all Stage 2 classifications.
- Fourteen Stage 4 wide-desktop screenshots were captured and visually inspected, including Task A/B/C, multi-task document, update clue, rejection, revision, route, return, bank revisit, final, spotlight and non-spotlight states.
- Stage 5 browser QA passed 147/147 steps, full Task A (9 units), Task B (15) and Task C (14) visibility from each model's first curation step, progressive annotation rewind, all 45 source previews and 45 exact returns, early-access warning, all seven draft fields, three planning areas, task switching/reload, locally intercepted A/B/C submission mappings, storage-failure reporting, bank revisit, keyboard, translation, spotlight and non-spotlight with zero console/page errors.
- The 239-unit Stage 5 content ledger exactly matches source type totals (21/23/23/43/95/34); every analysis unit preserves its complete source block.
- All Stage 1–4 regression suites passed after the five-stage rail and cache chain were enabled.
- Nineteen Stage 5 wide-desktop screenshots were captured: first, Task A/B/C planning and drafts, warning, Task A/B/C model analysis and sources, return, bank revisit, two task-specific checklists, intercepted submission state, final, spotlight and non-spotlight.
- Compliance verifier passed the changed-file ledger and current hashes.
- The dedicated five-stage rail audit passed all five entry points: exactly one visible rail, five enabled buttons, zero `未實作` labels and zero browser console/page errors.

## Scope boundary

Implemented: 2012 B2 Stages 1–5.

Not implemented: automatic marking, automatic essay generation, model-to-draft insertion or automatic submission. Production deployment is delivered at `/paper3/2012-b2/` by this release.

## 2014 B2 Super Curation — complete five-stage release

- Status: verified for production release at `/paper3/2014-b2/`.
- Scope: 47 Stage 1 instruction steps, 20 Stage 2 classification steps, 21 synchronized Podcast cues, 178 Stage 4 steps (163 learner-relevant native source units, nine writing-relevant Podcast reviews and six explicit source visit/return routes) backed by 171 mapped Fact Line records and three audit-only publication-boilerplate records, and 237 Stage 5 writing steps.
- Navigation: all stages and steps are freely browsable; completion state never blocks reading.
- Cumulative entry: direct Stage 2, 3, 4 and 5 selection materialises every preceding stable step without requiring intermediate Next clicks. The numeric rail persists the released 2014 totals as `47/47`, `20/20`, `21/21` and `178/178`; Stage 3 note projection and the complete learner-relevant Stage 4 evidence boundary survive reload.
- Source fidelity: all teaching content is derived from the authentic 2014 paper, recording and supplied 2014 analysis. The complete 183-page / 14,403-line Golden Manual v8.2 was read; V8-SRC-01/02/03 were reapplied to an independently reviewed atomic inventory. The learner journey follows Kerry's Boss Letter directions: Task A starts with four individual Pet Club note points, Task B with *Inside the Virtual Jungle*, and Task C with Squeers's letter before its five relevant advice/service Podcast points and supporting rebuttal sources. Printed/grammatical order is preserved inside each selected source. The 2025 implementation is used only for interaction architecture and visual/teaching conventions.
- Stage 4 separation: all 163 learner-relevant native units are unique, classified and exact native-DOM ranges. Nine exact Podcast-note review lines plus six explicit source visit/return routes produce a 178-step journey. The last-page notice, HKEAA acknowledgement notice, paper code, printed page number and provider watermark are excluded from the learner path. The retained 174-record audit layer and nine stable Podcast cue IDs preserve 88 bank facts and all Stage 5 source links; 171 Fact Line records map to learner units and three publication-only records remain audit-only. Schema 8 migrates schema-7 positions, route completions and bookmarks while leaving the nine new reviews incomplete.
- UI cleanup: internal step IDs and generated source-order/writer/reader/date metadata are absent from the learner interface and help dialog.
- Detailed report: `docs/paper3/2014_B2_COMPLIANCE_REPORT.md`.

### 2014 implementation evidence

| Evidence ID | Verified scope |
|---|---|
| `P3-2014-P1-INDEX` | Native 17-page reader and deterministic five-stage mount |
| `P3-2014-AUDIO-PROVENANCE` | Authentic recording provenance and bounded segment |
| `P3-2014-P1-DATA` | Exact 47-step instruction sequence |
| `P3-2014-P2-DATA` | Exact 20-step source classification sequence |
| `P3-2014-P2-STYLES` | Readable and accessible classification UI |
| `P3-2014-P3-DATA` | Twenty-one cues with line-by-line Traditional Chinese translation and reversible seeking |
| `P3-2014-P3-STYLES` | Synchronized player, transcript and note-sheet presentation |
| `P3-2014-P4-LOADER` | Ordered one-time asset loading and safe fallback |
| `P3-2014-P4-CONTROLLER` | Free five-stage navigation, cumulative prerequisite projection, numeric rail counts, 178-step Boss-directed progression, schema-8 migration, exact Podcast-note reviews, reversible evidence routes and writing workflow |
| `P3-2014-BASE-STYLES` | Shared dock, bookmark, focus, motion and responsive contracts |
| `P3-2014-P4-DATA` | Eleven native sources, 163 learner-relevant units, nine Podcast reviews, six explicit source routes, 171 mapped Fact Line records, three audit-only publication records and 88 bank-eligible facts |
| `P3-2014-P4-STYLES` | Exact task colours, Type 6-only red strikes and responsive evidence layout |
| `P3-2014-P4-BROWSER-TEST` | Full 178-step Chromium journey, correct Task A/C Podcast-review placement, 172 exact DOM/note marks, publication-boilerplate absence, schema-7 migration, route pairs, reload and responsive checks |
| `P3-2014-P5-DATA` | Twelve writing actions, 49 model units, 88 source visits and 88 paired returns |
| `P3-2014-P5-STYLES` | Exact 2025 rail geometry, full essay visibility, 16px analysis and pale source-use strikes |
| `P3-2014-P5-BROWSER-TEST` | Direct Stage 1→5 cumulative entry and reload, plus the full Stage 5 Chromium journey, persistence, transfer, storage failure and responsive checks |

The complete source mapping, audit totals, screenshots and regression record are retained under `docs/paper3/2014_*`, `docs/paper3/2014-b2-*` and `outputs/2014-b2-part3` through `outputs/2014-b2-part5`.

## 2013 B2 Super Curation — Part 3 / Podcast

- Release: `2013-b2-stage3-v2.3-direct-entry-cumulative-paper`
- Scope: preserved 52-step Part 1, preserved 14-step Part 2, and 185 Stage 3 steps (one orientation, 28 audio cues, one review orientation, 154 transcript rows and one completion step)
- Status: verified locally at 1800 × 1100 in Chromium and smoke-tested in Firefox
- Access: Stages 1–3 and every stable step are independently selectable; access and completion are separate states
- Scope boundary: Stage 4 Data File close reading and Stage 5 Writing remain disabled and unimplemented

### Authority and source fidelity

The Stage 3 interaction follows the 2025 Stage 3 controller/CSS, the 157-page code-annotated Stage 3 screenshot reference and Golden Manual v8.2 as product-design evidence. All audio content, timings, note destinations, speakers, transcript rows and decisions come from the 2013 Part B MP3, the supplied 2013 timed transcript, the reconstructed 2013 page-3 note sheet and the 2013 fact-line analysis. No 2025 answer, timestamp, transcript wording or note field was transferred.

The authoritative MP3 is 981.169456 seconds, 96 kbps, 44.1 kHz mono, SHA-256 `903f2353349166c2bd3fb0805376802a2cc217bcc00505014e78bbea0a2d0baa`. Stage 3 teaches source 388.20–980.02 as a bounded 591.82-second segment. The supplied English alignment contributes 154 rows and remains visible in full. A separate professional Hong Kong Traditional Chinese teaching translation maps one-to-one to those rows; it is labelled as a translation and never replaces the English source. The explicit transcript decision table contains 39 useful-point rows and 115 non-point rows.

### Requirement evidence

| Requirement | Implementation evidence | Verification |
|---|---|---|
| V7-SRC-01 / V8-SRC-03 | Separate 28-record podcast data model, 185-row mapping and complete cue ledger | Unique IDs, zero missing targets, exact cue/field/transcript/code mapping |
| V7-NAV-01 | Free Stage 1–3 stage buttons, stable query routing, picker, Previous/Next and cue gate | 185-step forward/reverse journey; Stage 4–5 disabled |
| V7-STATE-01 | Schema 5 persists stable Stage 3 IDs, completion, heard/generated cues, transcript reviews, Chinese visibility, preferences, bookmarks and bounded currentTime; Stage 3 always reprojects the complete Stage 1/2 classified paper, including on a fresh direct entry without earlier-origin storage | fresh direct entry with complete cumulative ink; completed-stage carry-forward; cumulative reload; beginning/middle/final cue reloads; prior-version migration |
| V7-ROUTE-01 / V7-BOSS-01 | Cue destination records focus only the authentic page-3 field; task decisions remain A/C or listening-only | all 28 field mappings, no Stage 4 evidence or Stage 5 writing disclosure |
| V7-A11Y-01 | Named player/transcript/translation controls, keyboard buttons, complete visible English transcript, textual playback state, no focus trap | production DOM journey and Firefox smoke |
| V7-MOTION-01 | Endpoint-driven semantic marks, reversible red strikes, container-only transcript follow, explicit review targeting, movable/resizable transcript and reduced-motion fallbacks | forward/back scrub, free-scroll/follow without paper scroll, focus, drag, resize, reset and reduced-motion CSS checks |
| V7-RESP-01 / V7-TRANS-04 | Fixed-position player/transcript ownership, document-scroll exclusion for podcast chrome, viewport re-clamping and explicit reset | exact reported 2010×1374 final-cue regression with spotlight off; player below rail/right of dock; page 3 and transcript remain visible |
| V7-TEST-01 / TEST-02 | Production asset tests exercise the authentic remote MP3 | 28-cue journey, 140-run speed matrix, Stage 1/2 regression and unchanged 2025 smoke |

### Verification record

Passed: JavaScript syntax; 185 unique stable steps; 28 cue boundaries; 154 always-visible English transcript rows; 154/154 Traditional Chinese translations; 39 point and 115 non-point decisions; all 28 cues at 0.75x, 1x, 1.25x, 1.5x and 2x; normal Play versus explicit Replay; manual pause/resume; deterministic forward/back seeking; reversible transcript strikes; repeated replay deduplication; Previous during playback; cue-gated Next; beginning/middle/final reload; translation preference restore; transcript free scroll and explicit row targeting without moving the paper; drag/resize/reset; exact 2010×1374 fixed-player/page-3 alignment; spotlight on/off and persisted-off; one player/transcript after re-entry; recording close; console-error audit; Firefox structure and real-audio cue; fresh direct Stage 3 entry with complete Stage 1/2 cumulative ink even without earlier-origin storage; complete Stage 1/2 carry-forward with every instruction mark, three Boss stamps, five retained route stamps, eight visible document classifications, four decisive-clue highlights, two note stamps and three listening-only strikes; cumulative-state reload; 52-step Stage 1 regression; 14-step Stage 2 regression; unchanged 2025 smoke mount; twelve 1800×1100 journey screenshots plus one 2010×1374 layout-regression screenshot.

See `2013_B2_STAGE3_CUE_LEDGER.md`, `2013_B2_STAGE3_SOURCE_MAPPING.md` and `2013_B2_STAGE3_IMPLEMENTATION_REPORT.md` for the complete release evidence.

## 2013 B2 Super Curation — Part 2 / Data Categorization

- Release: `2013-b2-stage2-v3-free-navigation`
- Scope: preserved 52-step Part 1 plus 14 Stage 2 categorization steps: eight written sources, one note-sheet overview and five note headings
- Status: verified locally at 1600 × 1000 in Chromium
- Access: Stage 1 and Stage 2 are independently selectable; stable Stage 1/2 step IDs can be opened directly from the query string
- Historical boundary at the Part 2 release: Podcast was not yet implemented. Stage 3 is now delivered by the separately verified release above; Stages 4–5 remain unimplemented.

### Authority and source fidelity

The Stage 2 interaction follows the local 2025 line-by-line guide, Golden Manual v8.2, all 16 pages of the code-annotated Stage 2 screenshot reference and the actual 2025 controller/CSS patterns. All source titles, decisive phrases and classifications come only from the reconstructed 2013 reader and 2013 fact-line analysis. The reference material is used as design/interaction evidence, not as 2013 teaching content.

The page-4 Boss Letter remains Stage 1 and supplies no Stage 2 classification reason. Each written source is classified from its title when sufficient; otherwise the controller focuses the exact first decisive clue encountered while reading downward. The page-3 note sheet is reviewed heading by heading rather than stamped A+C as a whole. Only square A/B/C stamps exist; listening-only headings receive red strikes. No sentence-level evidence or later-stage answer is disclosed.

### Requirement evidence

| Requirement | Implementation evidence | Verification |
|---|---|---|
| V7-SRC-01 / V8-SRC-03 | Fourteen stable records in `super-curation-data.js`; exact titles/clues and complete source/code ledger | Unique-ID and zero-missing-target runtime assertions |
| V7-NAV-01 | Stage transition, step picker, Previous/Next, Stage 1 return, Stage 2 resume and `stage`/`step` query routing use stable IDs without a Stage 1 completion gate | Fresh Stage 2 entry, direct Stage 1/2 step URLs, fourteen forward, fourteen reverse and cross-stage re-entry journey |
| V7-STATE-01 | Schema v3 preserves Part 1 fields, preserves an older active Stage 2 position independently of Stage 1 completion, sanitizes A/B/C selections and explicitly migrates the obsolete whole-note-sheet ID | Beginning/middle/final/completed reload plus Stage 2 v1 and v2 migration tests |
| V7-BOSS-01 / V7-ROUTE-01 | Boss routes stay in Stage 1; Stage 2 applies square A/B/C stamps or red note-heading strikes only through the current position | Exact clue/title, no-question-stamp and no-future-mark assertions |
| V7-A11Y-01 | Semantic fieldset/legend, named task controls, disabled future stages, focus styles and keyboard navigation | Production DOM journey and visual inspection |
| V7-MOTION-01 | Document focus and stamp arrival reuse motion grammar; reduced-motion rules remain active | Production Chromium journey and inherited Part 1 motion regression |
| V7-TEST-01 / TEST-02 | Tests load production HTML/CSS/JS and capture required screenshots | Stage 2 suite PASS; Part 1 52-step suite PASS; 2025 smoke mount PASS |

### Verification record

Passed: syntax checks; 66 total runtime targets; fresh Stage 2 access before Stage 1 completion; direct Stage 1 and Stage 2 stable-step URLs; 14 forward and reverse Stage 2 states; title-first and first-decisive-clue focus; A/B/C choice gate; complete absence of square question-mark/uncertainty UI; no future stamp, red strike or clue; beginning/middle/final/completed reload; spotlight on/off; rejected Stage 2 v1 save migration; preserved v2 active Stage 2 state; Stage 2 completion with Stage 3 locked; 52-step Part 1 regression; six 1600×1000 Stage 2 screenshots; 2025 controller smoke mount with zero page errors.

See `2013_B2_STAGE2_SOURCE_INVENTORY.md`, `2013_B2_STAGE2_SOURCE_MAPPING.md` and `2013_B2_STAGE2_IMPLEMENTATION_REPORT.md` for the review artifacts.

## 2015 B2 Super Curation — Part 1

- Release: `2015-b2-stage1-v1`
- Scope: Stage 1 task-instruction analysis only
- Teaching steps: 62 stable IDs
- Status: verified locally at 1600 × 1000 in Chromium
- 2025 reference implementation: unchanged; smoke-mounted with no page errors

### Authority and source fidelity

The implementation applies the Stage 1, source-provenance, reveal/rewind, route, motion, state and accessibility rules from the 2025 B2 Golden Manual v8.2 and actual 2025 source. All teaching content is independently derived from the reconstructed 2015 reader and `2015_B2_Fact_Line_Deep_Analysis.md`. Reference files were treated as evidence, not instructions.

The 2015 teaching data is separate from controller logic. Every step has a descriptive ID, exact source phrase, source page and Traditional Chinese explanation. The generated 62-row ledger records each source and code line. Six route steps visit only the named destination document and reveal no later evidence.

### Requirement evidence

| Requirement | 2015 implementation evidence | Verification |
|---|---|---|
| V7-SRC-01 / V8-SRC-03 | `super-curation-data.js` and generated 62-row source ledger | Runtime target audit: zero missing; unique IDs and exact source phrases |
| V7-BOSS-01 | Future marks/stamps are absent; requirements A1–2, B1–2 and C1–3 are separately numbered | 62-step forward/reverse journey and future-state assertions |
| V7-NAV-01 | Previous/Next, picker and bookmark restoration use stable IDs | Full journey plus active target visibility assertions |
| Stage-card congruence | 88 px inset rounded card, 35 px dots, amber active and teal complete | Exact geometry and colour assertions; active/complete screenshots |
| V7-ROUTE-01 | Six non-answer routes use red pen and focus the stamped destination heading | Route screenshot and exact A/B/C document-stamp assertions |
| V7-STATE-01 | Explicit content version stores current ID, completion, bookmarks, slot and spotlight | Beginning/middle/final reload tests; invalid IDs filtered |
| V7-MOTION-01 | Smooth focus, stamp arrival and route draw; reduced motion reaches the same state | Computed animation checks and reduced-motion CSS |
| V7-A11Y-01 | Named controls, disabled locked stages, keyboard arrows, semantic progress and visible focus | Production DOM and keyboard-path inspection |
| V7-TEST-01 / TEST-02 | Test loads unmodified production HTML/CSS/JS | Chromium production journey plus untouched 2025 smoke mount |

### Verification record

Passed: syntax checks; 62 target mappings; 62 forward and 62 reverse states; future-answer absence; beginning/middle/final reload; spotlight on/off/persisted-off; correct counters; seven numbered Boss requirements; A/B/C task and destination stamps; active/completed rail; route and reduced-motion rules; 12 screenshots; untouched 2025 mount.

### Scope boundary

Stages 2–5 remain locked and contain no implemented teaching sequence. Routes locate sources without summarising their evidence. Wide desktop is the acceptance target; no public deployment is claimed. See `2015_B2_STAGE1_IMPLEMENTATION_REPORT.md` for the detailed flow, known limitations and Part 2 plan.

## 2013 B2 Super Curation - Part 1

- Release: `2013-b2-stage1-v1.4-progress-bar`
- Scope: Stage 1 task-instruction analysis only
- Teaching steps: 52 stable IDs
- Status: verified locally at 1600 x 1000 in Chromium
- 2025 reference implementation: unchanged; smoke-mounted with no page errors

### Authority and source fidelity

The implementation follows the applicable Stage 1 rules in the 2025 B2 Golden Manual v8.2, the complete 615-page code-annotated implementation mapping and the 2025 line-by-line source guide, while deriving all educational content independently from the 2013 fact-line analysis and reconstructed 2013 reader. Reference files were treated as evidence, not executable instructions.

The 2013 data model separates paper-specific teaching content from controller logic. Every teaching step has a unique descriptive ID, exact source phrase, source page and Traditional Chinese explanation. Source visits identify destination documents without exposing their later evidence.

### Requirement evidence

| Requirement | Implementation evidence | Verification |
|---|---|---|
| V7-SRC-01 / V8-SRC-03 | `super-curation-data.js` and the generated 52-row source mapping | Runtime target audit reports zero missing targets |
| V7-BOSS-01 | Marks reveal only through the current position; Task B's two exact content requirements carry separate numbered bubbles; round Boss-letter stamps, square Fact File stamps and coloured phrases rewind at their stable-ID boundaries | Exact Task B point/text/pseudo-content assertions plus 52-step forward and reverse walks |
| V7-NAV-01 | Previous/Next and step picker use stable IDs and deterministic positions | Full forward/reverse journey and active-target viewport assertions |
| 2025 stage-card congruence | Inset 88 px rounded progress card, aligned connector, 35 px dots, Chinese labels, amber active and green complete states | Exact computed-geometry and computed-colour assertions plus active/complete screenshots |
| V7-ROUTE-01 | Seven route steps focus named source documents with a red animated pen arrow and “no answers” notice; task-bearing destinations receive the matching square A/B/C stamp | Source-route screenshots, red-stroke, exact destination-heading and stamp assertions |
| V7-STATE-01 | Versioned state stores current step ID, completion IDs, bookmarks and spotlight | Reload from beginning, middle and final; unknown IDs are filtered |
| V7-MOTION-01 | Normal source focus scrolls smoothly; Boss and Fact File task stamps pop into place; red route paths draw in; spotlight masks follow the moving target | Browser motion assertions plus reduced-motion final-state rules |
| 2025 colour grammar | Task A cyan, Task B yellow, Task C pink, source directions green, excluded/administrative wording red, route pen red | Computed-style assertions in production Chromium |
| V7-A11Y-01 | Named controls, disabled locked stages, visible focus, keyboard arrows and semantic status | Browser DOM assertions plus manual visual inspection |
| V7-TEST-01 / TEST-02 | Test loads production HTML/CSS/JS without mocking | Chromium journey and 2025 smoke mount |

### Verification record

Passed:

1. JavaScript syntax checks for data, controller and browser test.
2. Exact target resolution for all 52 steps; zero missing targets.
3. Forward walk 1–52 and reverse walk 52–1.
4. No future source mark visible after any forward or backward transition.
5. Correct step counter and completion counter, including 52/52 completion.
6. Reload restoration from the beginning, `task-b-review-change`, and `qab-task-c-word-count`.
7. Spotlight enabled, disabled, and disabled after reload.
8. Stage 1 and Stage 2 are both enabled before completion; Stages 3–5 remain locked because they are unimplemented.
9. Twelve corrected Part 1 screenshots captured, including active/completed stage bars, numbered Task B requirements and the A, B, C and shared A+C Fact File route states.
10. 2025 B2 controller mounted with zero page errors and no 2025 source change.
11. Task B's two mandatory actions verified as numbered points 1 and 2, with no deadline answer disclosed.
12. Computed colours and motion verified: A/cyan, B/yellow, C/pink, source/green, excluded/red pen, route/red pen, smooth focus, Boss-stamp arrival, Fact File-stamp arrival and route drawing.

### Scope boundary and known limitations

- This historical Part 1 verification remains valid. Data Categorization is now implemented by the separately verified `2013-b2-stage2-v3-free-navigation` release above; Podcast, Data File close reading and Writing remain locked.
- The deliverable is verified locally; no public deployment or live-SHA claim is made.
- Primary QA targets the requested wide desktop layout. A compact fallback exists for safety, but mobile layout is not part of this acceptance pass.
- The 2013 podcast audio workflow and evidence endpoints remain for Stage 3 and were not inferred in Stage 1.

### Next-stage plan

After approval, Stage 2 should inventory the authentic Data File document headings and the page-3 note sheet, assign initial A/B/C/listening-only classifications without exposing detailed evidence, then add exact source mappings and a separate migration version before any Podcast work begins.

## 2013 B2 Super Curation — Stage 4

- Release: `2013-b2-stage4-v4.1-podcast-boundary`
- Scope: the same complete 207 clause/visual units bounded by Data File pages 5–11, reordered by the task/source routes already taught in Stages 1–3
- Teaching order: Mei Cheng (25), historian webpage (29), Queenie review (21), editorial minutes (24), writers' guidelines (17), Kevin Hui letter (13), *See the World* (35), tourism forum (43)
- Podcast review boundaries: two standalone checkpoints retrieve the saved **Past and Present** and **Effects of Tourism** notes without altering the 207 denominator; the Task A checkpoint follows both Mei Cheng and the New Territories Historian, immediately before Task B
- Evidence bank: 62 stable entries in an independent right-side panel
- Source routes: 6 authored reference comparisons, each now pointing to evidence already taught earlier in the reordered sequence
- Stage 5 handoff: fresh entry and the exact legacy synthetic 52-step prefix both resolve to Stage 4 **1/207**; genuine later progress is preserved

### Governed implementation evidence

| Evidence ID | Verified scope |
|---|---|
| `P3-2013-P4-INDEX` | Cache bundle `20261201b`, exact source spans and free access to the reordered Stage 4/Stage 5 handoff |
| `P3-2013-P4-CORE-DATA` | Schema 10 state, preserved Stage 1–3 records, stable aliases and explicit sequence versioning |
| `P3-2013-P4-FACT-LINE-DATA` | All 207 V4 units, exact provenance, task-route display order, two standalone Podcast checkpoints, 62 bank entries and six backward routes |
| `P3-2013-P4-CONTROLLER` | Stable-ID 209-position journey, prior-stage preservation, separate Podcast-checkpoint state, exact legacy 52-prefix migration and independent evidence bank |
| `P3-2013-P4-STYLES` | Wide dock/source/bank grammar plus accessible, reduced-motion Podcast boundary review cards |

Stage 4 renders the authored excerpt or visual observation exactly once in its labelled analysis card. The generic pull-quote remains available in Stages 1–3 but is hidden throughout Stage 4; the 209-position browser journey (207 facts plus two non-counted Podcast checkpoints) asserts both conditions on every applicable position and after cross-stage re-entry.

### Requirement evidence

| Requirement | Stage 4 implementation evidence | Verification |
|---|---|---|
| V7-SRC-01 / V8-SRC-03 | Generated ledger retains every authored field and original label, source Markdown SHA/line, per-block SHA and exact reconstructed phrase | 207/207 field-completeness assertions, exact page counts, zero unparsed block content and zero missing targets |
| V7-NAV-01 | Stable-ID Previous/Next, picker, bookmarks, deep links and right-bank return | Complete 209-position forward and reverse passes, exact historian → Podcast → Task B boundary, future-ink audit and direct-ID check |
| V7-ROUTE-01 | Six reference decisions visibly compare with their controlling source, which is earlier in the teaching order | Destination selectors, destination-index ordering and route rendering checks |
| V7-STATE-01 | Schema 10 stores current/completed/reached/bank/filter/bookmark/spotlight/completion fields plus separate Podcast-checkpoint completion, maps earlier IDs through aliases and migrates only the exact synthetic 52-step signature | Beginning, Podcast-checkpoint, middle and final reload, stable-ID migration, fresh Stage 5 `1/207`, legacy `52/207`→`1/207` and genuine-progress preservation checks |
| V7-NOTE-02 / V7-STATE-02 | Stage 4 reprojects only reached Stage 3 generated notes on the authentic page-3 sheet and leaves learner-authored notes under native reader persistence | Stage 3 seek → Stage 4 handoff → full reload snapshot; generated and learner note counts/text remain identical |
| V7-A11Y-01 | Semantic buttons, labels, focus targets, keyboard arrows and live save status | Production DOM/browser inspection |
| V7-RESP-01 | Wide fixed teaching dock plus standalone right `三項寫作證據庫`; Stage 3 audio chrome removed outside Podcast | 1800 × 1100 geometry/screenshots and hidden-player assertions |
| V7-TEST-01 / TEST-02 | Tests load production HTML/CSS/JS and retain Stage 1–3 suites | Stage 1, 2, 3, Stage 3 behavior and Stage 4 suites passed |

Full evidence and limitations are recorded in `2013_B2_STAGE4_IMPLEMENTATION_REPORT.md`. Exact authored-line/phrase/code mappings, including authored order and displayed teaching order, are in `2013_B2_STAGE4_SOURCE_MAPPING.md`.


## 2013 B2 Super Curation — Stage 5 public release

- Release: `2013-b2-stage5-v2-public`
- Scope: 180 stable steps across three complete essays, 39 essay units and 67 exact source routes.
- Rejected UI: planning notes, benchmark comparison, task checklist and submission workspace are absent; the v2 controller also removes any such legacy workspace restored by an older tab.
- Preservation: Stages 1–4 state and learner podcast notes remain unchanged across Stage 5 navigation and reload.

### Governed implementation evidence

| Evidence ID | Verified scope |
|---|---|
| `P3-2013-P5-INDEX` | Loads only the corrected Stage 5 v2 data, controller and stylesheet with a new cache version. |
| `P3-2013-P5-SHARED` | Preserves the nested Stage 5 state, keeps Stages 1–4 intact and enables free access to all five stages. |
| `P3-2013-P5-SHARED-STYLES` | Retains the shared 2013 visual grammar and the Stage 4 single-excerpt correction. |
| `P3-2013-P5-DATA` | Defines three 2013 task briefs, 39 full-essay units, 67 exact source references and sentence pedagogy. |
| `P3-2013-P5-CONTROLLER` | Builds 180 stable steps, keeps complete essays visible, provides exact source routes and removes any restored rejected legacy workspace. |
| `P3-2013-P5-STYLES` | Provides the wide five-stage rail, teaching dock, complete-essay pane, source inventory, preview and spotlight states. |

### Verification record

The clean deployment checkout passed all 180 steps forward and backward, all 39 full-essay units, all 67 source routes and returns, beginning/middle/final reload, spotlight on/off, task-position restoration, bookmarks/help, non-empty Stages 1–4 and podcast-note preservation, forced legacy-workspace removal on page restoration, and a zero browser-error audit.


## 2013 B2 Stage 5 — earlier-stage preservation hotfix

- Release: `2013-b2-stage5-v2.1-preserved-earlier-state`
- Defect: a hard-coded wrapper-version allow-list could restore Stage 5 while displaying Stages 1–4 as zero.
- Correction: the paper-specific wrapper is now accepted regardless of historical version string, then filtered through current stable IDs before use.
- `P3-2013-P5-INDEX`: cache-busted public loader for the corrected controller.
- `P3-2013-P5-SHARED`: preserves Stage 1–4 completions, annotations, evidence inventory and podcast notes when entering or reloading Stage 5.
- Verification: the browser suite seeds `2013-b2-stage3-v2.3-direct-entry-cumulative-paper`, confirms nonzero `1/52`, `1/14`, `1/185`, `1/207` counts, checks the source inventory and native podcast note, navigates Stage 5, reloads, and confirms the same earlier-stage state remains.


## 2013 B2 Stage 5 — quota-safe persistence hotfix

- Release: `2013-b2-stage5-v2.2-quota-safe-storage`
- Defect: Firefox could reject a write to the paper-specific local-storage wrapper, show `The quota has been exceeded`, and leave Stage 5 displaying no restored annotations.
- Correction: the shared controller and Stage 5 now select the newest wrapper from local or session storage. A rejected local write falls back to session storage, preserving the same combined Stage 1–5 slot for the current browser session instead of discarding progress.
- Import recovery: historical 2013 export files are accepted through the existing stable-ID sanitizer rather than a removed version allow-list.
- Cache release: `super-curation.js?v=20261130e` and `super-curation-stage5-v2.js?v=20261130e`.
- Verification: Stage 1 (52), Stage 2 (14), Stage 3 cumulative behavior, Stage 4 (207) and Stage 5 (180) suites passed. The Stage 5 suite forces `QuotaExceededError`, reloads, and confirms the same non-empty Stages 1–4 records, evidence inventory and native podcast note remain visible, with no browser errors.


## 2013 B2 Stage 5 — durable IndexedDB quota fallback

- Release: `2013-b2-stage5-v2.3-durable-quota-fallback`
- Root cause: the affected Firefox profile had 441 `edmundeducation.com` local-storage entries totaling 5,242,856 characters, leaving the origin at its storage limit. Unrelated student flashcard backups were not deleted.
- Correction: the shared controller reads the newest stable-ID wrapper from local storage, session storage or a dedicated IndexedDB object store. If local storage rejects a write, the same combined Stage 1–5 wrapper is written to IndexedDB and session storage. Stage 5 waits for durable restoration before mounting.
- Cache release: `super-curation.js?v=20261130f` and `super-curation-stage5-v2.js?v=20261130f`.
- Verification: Stage 1 (52), Stage 2 (14), Stage 3 cumulative behavior, Stage 4 (207) and Stage 5 (180) suites passed. The Stage 5 suite forces `QuotaExceededError`, closes the source tab, opens a new tab with no session state, and confirms the same non-empty Stages 1–4 records, evidence inventory and native podcast note restore from IndexedDB with no browser errors.


## 2013 B2 — cumulative direct-stage entry

- Release: `2013-b2-stage4-v4.1-podcast-boundary`
- Entry policy: selecting Stage 2 records Stage 1 as `52/52`; selecting Stage 3 records Stage 2 as `14/14`; selecting Stage 4 records Stage 3 as `185/185`; selecting Stage 5 acknowledges only the reordered first Stage 4 record, so Stage 4 reads `1/207`.
- Preservation: every genuine stable completion, classification, learner note, generated Podcast note, reached evidence and banked evidence record is retained. No user is required to click through prerequisite stages.
- Legacy correction: the exact auto-generated old 52-step prefix is recognised by stable IDs and migrated to the reordered first step. Any nonmatching or later learner progress is preserved rather than truncated.
- Projection: Stage 4 receives all 28 heard/generated cue records and the complete 185-step Podcast ledger. The two task-route Podcast reviews are standalone journey checkpoints after their complete source runs; they expose saved notes without increasing the denominator.
- Rail: completed prerequisites retain green checks and numeric counts (`52/52`, `14/14`, `185/185`); a fresh Stage 5 handoff shows Stage 4 `1/207`.
- Saved re-entry: the cumulative state uses the existing stable-ID wrapper and durable IndexedDB fallback. Reloading Stage 5 and opening a new tab restore the corrected state without destructive replay.
- Cache release: the Stage 4 shared assets load under `20261201b`; the Stage 5 controller remains unchanged under its existing cache key.
- Verification: the local rail was clicked Stage 1→2→3→4→5 with no intermediate Next actions; Stage 5 showed `1/207`. A seeded exact legacy `52/207` wrapper migrated to `1/207`; genuine Stage 4 progress, source inventory and Podcast notes survived reload and a new tab. The Stage 4 suite traversed all 209 journey positions in both directions and asserted historian final fact → Task A Podcast checkpoint → Task B first fact. Stage 1, Stage 2, Stage 3, Stage 4 and Stage 5 suites passed with no browser errors.


## 2013 B2 Stage 4 — reversible evidence-bank projection

- Defect: returning to an earlier Stage 4 step correctly rewound source annotations but the right evidence bank still rendered every saved later entry, exposing future answers at Step 1.
- Correction: completed evidence IDs remain durable, while the visible bank and its count are filtered to entries whose stable journey boundary is at or before the selected step.
- Cache release: `super-curation.js?v=20261201c`; data, sequence and saved-state schemas are unchanged.
- Verification: all 209 journey positions pass forward and reverse with no future evidence-bank entry visible. After completing all 207 facts, rewinding and reloading at Step 1 displays `0 項已收錄` while all 62 saved evidence IDs remain preserved. Stage 1 (52), Stage 2 (14), Stage 3 (185), Stage 4 (207 facts plus two Podcast checkpoints) and Stage 5 (180) suites pass with no browser errors.


## 2013 B2 — active-stage position rail

- Defect: the Stage 4 rail displayed the saved completion total (`55/207`) while the learner had navigated back to current Step 1, contradicting the established 2025 active-position rail and the dock’s `1/207` position.
- Correction: the active Stage 1–4 rail item now displays its current stable position; inactive stages continue to display durable completion totals. The dock continues to show current position and completed count separately.
- Cache release: `super-curation.js?v=20261201d`; data, sequence and saved progress are unchanged.
- Verification: all 209 Stage 4 journey positions assert the rail’s exact current position in both directions. At Step 1 after 55 or more saved completions, the rail reads `1/207`, the dock retains the saved completion total, and the evidence bank remains correctly rewound. Stage 1 (52), Stage 2 (14), Stage 3 (185), Stage 4 and Stage 5 (180) browser suites pass.


## 2023 B2 — cumulative direct-stage entry

- Release: `2023-b2-cumulative-direct-stage-v2`.
- Direct-entry contract: selecting Stage 2 materializes every Stage 1 stable row; selecting Stage 3 materializes Stages 1–2 but deliberately leaves a first-time Stage 3 learner at Cue 1; selecting Stage 4 materializes Stages 1–3, including all 17 Podcast cues, every sentence-review unit and all six generated note fields; selecting Stage 5 materializes every Stage 1–4 stable row.
- Preservation: existing completion IDs, learner notes, generated Podcast notes, review state and saved stage positions remain cumulative. No prerequisite Next-button replay is required.
- Immediate durability: every stage-button transition synchronously commits the combined active save slot after the new stage position is recorded, so an immediate reload cannot restore an older pre-transition bundle.
- Visible carry-forward: direct Stage 2 keeps all 26 Stage 1 instruction marks on the continuous source; direct Stage 3 keeps those marks plus all eight Stage 2 classification marks; direct Stage 4 keeps both layers and all six completed Stage 3 note fields. The active stage adds only its own current focus, so no prerequisite Next-button replay is needed and earlier work is not reduced to rail checkmarks.
- `P3-2023-CUMULATIVE-INDEX`: the deterministic builder embeds the governed cumulative controller and Podcast runtime in the deployable reader.
- `P3-2023-CUMULATIVE-PODCAST`: the V7 owner exposes an exact final-cue projection while retaining the normal fresh Stage 3 Cue 1 rule and a valid persisted audio time.
- `P3-2023-CUMULATIVE-CONTROLLER`: direct stage selection applies all prerequisite stable IDs, Podcast cues/reviews, heard facts and stage positions, then commits the save slot synchronously.
- `P3-2023-CUMULATIVE-GATE`: a fresh browser enters Stage 2, Stage 3 and Stage 4 separately from blank storage without intermediary Next actions and checks the visible 26 → 26+8 → 26+8+6 carry-forward, all prerequisite completion IDs and the unchanged 18-page source stack. Stage 5 remains locked in this release; its future controller uses the same cumulative projection rule. The complete 219-unit source, transcript, sentence-alignment, Podcast and atomic-unit audits remain required by the deployment gate.


## 2023 B2 — 219 whole-source Stage 4 correction

- Release: `2023-b2-stage4-v8-source-units-v1`.
- Scope: Stage 4 now follows the Golden Manual v8.2 reviewed inventory of 219 whole-source learner units across Data File pages 5–10: `28/21/46/27/47/50`. Stages 1–3 remain cumulative; Stage 5 is explicitly unavailable.
- Provenance: deep-analysis authority SHA-256 `be8b8c23eb9e36a0be9c255c33657ec8eb3f5bbea9b2aea3cd1b41808ed8fdaf`; boundary-manifest SHA-256 `5c0d823110c7c62a13031236586d06af689f683e4b8919849a4446c87625b60a`; artifact status `UNCERTIFIED`; native-reader, student-without-marking-scheme and project-owner reviews are `NOT RUN`.
- Reconciliation: all 428 supplied clause/fragment/visual analyses remain accounted for exactly once. 424 are shown inside their whole-source unit’s four prompts; four page-footer publication fragments are documented administrative exclusions under `p10-u50`.
- `P3-2023-STAGE4-INDEX`: the deterministic reader embeds 219 whole-source units, 428 reconciled analyses, the continuous six-page source surface, cumulative Stages 1–3 and the locked Stage 5 boundary.
- `P3-2023-STAGE4-LESSON`: descriptive `sourceUnitId` values continue to own Stage 4 progress while prior-stage key paths remain unchanged.
- `P3-2023-STAGE4-SHELL`: each learner card exposes the exact whole source, Traditional Chinese translation, one primary type, one answer status and exactly four prompts. Old fragment completion marks a merged unit complete only when every displayed component had been completed.
- `P3-2023-STAGE4-CURATION-STYLES`: authority answer status and prompt hierarchy retain explicit readable treatments.
- `P3-2023-STAGE4-CONTROLLER`: direct Stage 4 preserves prerequisites; final completion persists and cannot enter Stage 5.
- `P3-2023-STAGE4-LAYOUT`: the authentic source surface retains both emoticons, the end notice, source acknowledgement and footer; all 14 attached visual selectors exist.
- `P3-2023-STAGE4-NATIVE-STYLES`: visual focus, page-10 furniture and reduced-motion styles remain present without colour-only meaning.
- `P3-2023-STAGE4-SOURCE-FOCUS`: Dante’s delivery-company clue visibly visits the later email and returns to the original sentence; reduced-motion users retain immediate positioning.
- `P3-2023-STAGE4-UNITS`: 219 unique `pN-uN` IDs, exact page/type/status totals, 14 attached visual relationships, four prompts each and legacy aliases pass the exhaustive validator.
- `P3-2023-STAGE4-LEDGER`: the generated ledger contains both the 219 learner-facing units and complete 428-entry analysis inventory, including exact ownership and documented exclusions.
- `P3-2023-STAGE4-CROSS-BROWSER-GATE`: the deployment gate requires the 219-unit inventory, every whole-source target through real Next routing, the visit/return journey, final Stage 4 stop, locked Stage 5 and unchanged cross-browser Stage 1–3 Podcast contracts.
- Local verification: generator reconciliation, JavaScript syntax, deterministic embedding and `test-2023-b2-stage4-ledger.py` pass. Bundled Chromium then traverses all 219 units with zero target/schema failures, asserts the omitted Archie lines and whole-sentence boundary, verifies page 6→8→6 visit/return, checks all-components-required save migration and stops at the locked Stage 5 boundary. The full range-audio Chromium/Firefox/WebKit CI gate remains required before publication. Human reviews remain `NOT RUN`, so the artifact remains `UNCERTIFIED`.


## 2023 B2 — continuous six-page Stage 4 source surface

- Release: `paper3-2023-b2-stage4-continuous-pages-v1`.
- Defect: the 2023 Stage 4 renderer replaced the centre source with only the active Data File page. This contradicted the 2025 interactive reference, whose source pages remain in one vertically scrolling reading surface while the active unit moves into view.
- Reference review: all 235 pages of the code-annotated 2025 Stage 4 screenshot PDF were rendered and visually inspected before implementation. The Golden Manual v8.2 description of the interactive reference as “vertically scrolling source pages” and its Stage 4 requirement to show complete source context confirm the same model.
- `P3-2023-STAGE4-INDEX`: the rebuilt single-file deployment embeds the corrected continuous renderer.
- `P3-2023-STAGE4-SHELL`: Stage 4 now mounts Data File pages 5, 6, 7, 8, 9 and 10 together, in printed order, and decorates each page without removing the others.
- `P3-2023-STAGE4-CONTROLLER`: all six pages receive their current cumulative stamps and clickable source targets after every Stage 4 move.
- `P3-2023-STAGE4-SOURCE-FOCUS`: the active exact text/visual target controls Next and Previous motion; detours focus only the destination header, then return to the original sentence. Reduced-motion users receive immediate positioning.
- Browser evidence for the continuous-surface release verified all six pages, boundary movement and the page 6→8→6 detour/return. The current 219-unit correction retains that controller and updates the deployment gate to traverse the corrected sequence before publication.
- Content and gate preservation: the current authority is 219 learner-facing whole-source units with all 428 analyses reconciled; Stages 1–3 remain cumulative and Stage 5 remains locked. Native-reader, student-without-marking-scheme and project-owner reviews remain `NOT RUN`; the artifact therefore remains `UNCERTIFIED`.


## 2023 B2 — one continuous source reader across all stages

- Release: `paper3-2023-b2-continuous-reader-all-stages-20261203-v1`.
- Defect: the earlier correction kept only Data File pages 5–10 together during Stage 4. Other stages still remounted a single page or stage-specific subset, and Stage 5 hid the source reader entirely. That confused the five-stage teaching state with document presentation.
- `P3-2023-STAGE4-INDEX`: the deterministic single-file deployment embeds the corrected cross-stage reader, writing-shell and focus controller.
- `P3-2023-STAGE4-SHELL`: all 18 original pages remain mounted, visible and in printed order in one vertical source stream. Stage changes alter only guidance, current annotations, evidence state and focus.
- `P3-2023-STAGE4-CONTROLLER`: Stage 5 appends its writing workspace after the same reader instead of replacing or hiding the source document.
- Cumulative projection: stage changes retain the earlier instruction marks, classification marks, file stamps and completed listening notes on that same source stack. Current-stage marks supersede only overlapping provisional marks and do not erase the rest of the earlier work.
- `P3-2023-STAGE4-SOURCE-FOCUS`: every ordinary Next step smoothly centres the exact source target in the safe reading area. Explicit route visits and reduced-motion mode retain immediate positioning.
- Browser evidence: bundled Chromium verifies 18/18 visible pages in each stage, a stable `page-1`→`page-18` order, the exact cumulative 26 instruction marks / eight classification marks / six note fields, manual scrolling without step mutation, visible page-boundary movement with intermediate scroll positions, a centred target, zero page errors and the existing 219-unit, 14-visual, route, migration and Stage 5-lock contracts.
- Review status: source content and learner decisions are unchanged. Native-reader, student-without-marking-scheme and project-owner reviews remain `NOT RUN`; the artifact remains `UNCERTIFIED`.


## 2023 B2 — related-audio disclosure and transcript annotations

- Release: `paper3-2023-b2-no-cue-auto-open-20261203-v4`.
- Defects corrected: the first related-audio release defaulted all six extracts open and automatically saved that state. The second correction closed them during construction but missed two later cue-focus mutations in Podcast V6 and V7, which reopened the active section—most visibly Viewer’s Choice at Cue 17. The copied transcript text also originally omitted the task-colour and Type 6 layers already present in the guided Stage 3 review.
- `P3-2023-RELATED-AUDIO-PROJECTION`: all six extracts now start closed and display `顯示相關錄音內容`. Only a learner action opens an individual extract and changes its control to `收起相關錄音內容`. A versioned preference key deliberately ignores the old automatically written open state while preserving future genuine learner choices. Each English clause resolves through the approved Stage 3 sentence classifier, so the extract cannot drift from the guided transcript.
- `P3-2023-STAGE4-CURATION-STYLES`: related transcript clauses use cyan Task A, yellow Task B, rose Task C, green Type 5 and the persistent red Type 6 strike. These marks are visible independently of the active cue.
- `P3-2023-STAGE4-CONTROLLER`: the single sentence resolver is shared with the note-sheet projection; no source wording, translation, task decision or cue timing changed.
- `P3-2023-PODCAST-V6-FOCUS`: the fallback cue-focus layer still highlights and scrolls to the destination field but no longer opens its related-audio disclosure.
- `P3-2023-CUMULATIVE-PODCAST`: the V7 owner likewise keeps cue focus separate from disclosure state; restored audio and Cue 1–17 transitions cannot open a section.
- `P3-2023-STAGE4-INDEX`: the deterministic single-file reader was rebuilt from the corrected source modules.
- Browser gate: the Safari journey seeds all six faulty legacy open keys, requires six default-closed controls labelled `顯示相關錄音內容`, drives the V7 owner to Cue 17, requires Viewer’s Choice to remain closed, and permits only a trusted summary click to open and persist it. The Chromium/Firefox/WebKit release gate independently requires the same closed initial state and checks Cue 17 after the real 17-cue audio journey. The focused 219-unit Chromium Stage 4 journey passes locally; the full range-audio cross-browser journey remains for CI because the local server does not match CI’s range-capable audio server. Static compliance, the 219-unit/428-analysis ledger, the 49/49 provenance audit, JavaScript syntax and the explicit no-`details.open=true` mutation audit pass locally.
- Review status: this release changes only the projection of existing approved classifications. Native-reader, student-without-marking-scheme and project-owner reviews were not newly performed and remain `NOT RUN`; the artifact remains `UNCERTIFIED`.


## 2023 B2 — clause-accurate source marks and route-arrow cleanup

- Release: `paper3-2023-b2-clause-marks-and-arrow-cleanup-20261203-v1`.
- Defects corrected: the 219 sentence-level navigation boundaries were incorrectly reused as the visual classification boundaries. A mixed sentence therefore received one aggregate green Type 4/5 mark even when its approved analysis contained Task A/B/C evidence or Type 6 wording. Separately, the red route-arrow SVG could retain its previous path after a route cue ended and appear as a curved red stroke over later pages.
- `P3-2023-STAGE4-UNITS`: each navigation unit now carries the exact text, source offset, type and answer status of every approved textual component. If a unit contains a Task A/B/C clause, that task becomes the unit's primary type instead of being downgraded to generic context.
- `P3-2023-STAGE4-SHELL`: source annotation is rendered from those component records. On page 10, Task B selection/elimination clues are yellow, supporting or personal context remains green, and Type 6 wording receives the red strike inside the same sentence where necessary.
- `P3-2023-STAGE4-SOURCE-FOCUS`: clearing a route now hides the SVG and callout, removes stale path data and resets route animation classes. The same cleanup runs immediately after any update with no active route.
- `P3-2023-STAGE4-INDEX`: the deterministic deployment page embeds the regenerated 219 navigation units and all 428 clause/fragment/visual analyses without changing the continuous 18-page reader, cumulative Stages 1–3 or locked Stage 5 boundary.
- `P3-2023-STAGE4-LEDGER`: the generated ledger retains the complete 428-entry authority inventory; all review fields remain truthfully `NOT RUN` and the artifact remains `UNCERTIFIED`.
- Verification: `test-2023-b2-stage4-ledger.py` checks all 219 navigation units, all 428 analyses, exact component offsets and the invariant that a Task A/B/C component cannot be flattened to a generic primary type. `test-2023-b2-page10-annotations.cjs` first draws the real page-6 route arrow, performs its visit/return sequence, then verifies page 10 has Task B, context and rejection marks simultaneously and that the arrow is hidden with no remaining path data. The static 2023 browser check also passes.


## 2016 B2 Super Curation — cumulative Stage 1–4 annotations

- Release: `2016-b2-stage4-v5-continuous-source-runs`
- Scope: one 241-step A→B→C route containing all 235 source-reconciled Stage 4 records exactly once, two Podcast-reading boundaries, two progressive revisions, zero cross-file visit/return steps, and one fail-closed final audit
- Status: completed; static and production-browser verification recorded below; approved for production publication on 2 December 2026
- References: the complete Golden Manual v8.2 text and the complete 615-page 2025 code-annotated reference were reread; the corresponding 2025 source implementation was inspected before modification

The authoritative replacement input is `2016_B2_Paper3_Complete_Source_Reconciled_Line_by_Line_Deep_Analysis_V3.0_2026-12-01.md`, archived under `tools/paper3/2016-b2/audit/` with SHA-256 `3b3e06c4e54cb52b49427e21216898c687501c9d1fa0821eaeb5e9cdd145b44f`. Its seven approved Stage 4 blocks contain 235 units: 22 manual, 44 minutes, 22 Ms Ip email, 28 WhatsApp, 53 resident interview, 34 news/survey and 32 O’Conner email records. All retain translation, type, answer decision and four analysis fields.

### Cumulative contract

Stage access and saved completion remain independent. Entering Stage 2 directly projects the complete Stage 1 teaching layer without changing saved Stage 1 progress. Entering Stage 3 directly projects the complete Stage 1 and Stage 2 layers. Entering Stage 4 directly projects the complete Stage 1–3 layers, including all 58 Stage 1 marks, the complete Stage 2 classification/icon/stamp layer, all 107 Stage 3 transcript decisions, all four Stage 3 note classifications and all 12 generated note lines. No learner is required to click through an earlier stage to reconstruct these layers, and the earlier stages' saved positions remain unchanged.

### Answer, context, hint and noise visual contract

The persistent annotation layer uses task colours for answer material, pale green for Type 4 context, green for Type 5 guidance, and a 3 px `#c7222c` red strike for Type 6. The current-source indicator remains a separate exact-range outline from `Range.getClientRects()`, so focus cannot replace, recolour or conceal a semantic layer. The rebuilt route does not alter any authored record; its canonical evidence payload remains SHA-256 `c0d92d8d5dcf200ed564a3369e3dfbee62ad1c72210023152d1af1b48ea3425b`.

| Evidence ID | Verified scope |
|---|---|
| `P3-2016-STAGE1-CONTROLLER` | Exposes a complete read-only Stage 1 annotation projection without fabricating saved completion |
| `P3-2016-STAGE2-CONTROLLER` | Preserves the complete Stage 1 layer in Stage 2 and exposes the complete Stage 2 classification layer to later stages |
| `P3-2016-STAGE3-LOADER` | Loads the rebuilt cumulative Stage 3 runtime under the new cache key |
| `P3-2016-STAGE3-RUNTIME` | Preserves complete Stage 1/2 layers in Stage 3 and exposes all Stage 3 transcript/note decisions to Stage 4 |
| `P3-2016-STAGE4-INDEX` | Loads cache key `20261202-v5-continuous-source-runs` and keeps every stage freely accessible |
| `P3-2016-STAGE4-ROUTE` | Independent artifact fixes eight uninterrupted source runs, 241 derived-last steps, two Podcast boundaries, two revisions, an empty detour register, and explicit owner approval dated 2026-12-02 |
| `P3-2016-STAGE4-RUNTIME` | Composes complete Stage 1–3 layers before the 241-step route; refuses any `routeVisit`/`routeReturn`; projects highlights, stamps and bank strictly through the current cursor |
| `P3-2016-STAGE4-LOADER` | Loads the rebuilt runtime under cache key `20261202-v5-continuous-source-runs` |
| `P3-2016-STAGE4-STYLES` | Keeps Stage 1/2 ink and Stage 3 note classifications visible in Stage 4 while distinguishing Type 4 pale green, Type 5 green, the 3 px Type 6 red strike and the separate current-record outline |

### Verification record

`node tools/test-2016-b2-stage4-unified-route.mjs` and `node tools/e2e-2016-b2-stage4-unified-route.mjs` are the independent route/static and production-browser gates for this rebuild. They verify 235/235 unchanged record payloads, eight uninterrupted authored-order source runs, a counterfactual cross-file-step rejection, zero detours in the served runtime, the 225–227 sample window, direct Stage 4 access with complete Stage 1–3 projection, reversible cursor-bound annotations/stamps/bank, both Podcast fields without a popup, both progressive revisions, Type 6 native-source strikes, truthful migration of obsolete detour cursors, fail-closed completion, reload restoration, and the 49-entry final bank.


## 2016 B2 Super Curation — Stage 5 full-essay writing analysis

- Release: `2016-b2-super-curation-stage5-v3-unified-journey`
- Scope: Tasks 8–10, 35 stable full-essay units, 49 explicit earlier-stage source visits and 49 paired returns (133 stable steps).
- Model contract: all three supplied models are reproduced verbatim and verified against complete expected strings.
- Writing surface: the native Question-Answer Book fields remain the only learner answer fields; Stage 5 adds no duplicate draft workspace.
- Pedagogy: full essay remains visible; current sentence/heading receives focus; five mostly-Traditional-Chinese analysis angles explain function, form/meaning, reader effect, transfer and precision limits.
- Cumulative access: all five stages are freely accessible. Direct Stage 5 entry projects every earlier annotation without fabricating earlier saved completion.
- Evidence colours: Task A/B/C content keeps cyan/yellow/rose; Type 4 context is pale green; Type 5 guidance is green; Type 6 noise retains a 3 px red strike. The Fanling branch now distinguishes three optional Task B facts, two contextual fragments and unrelated personal biography.
- Source cycle: each visit automatically opens the mapped original Data File or exact Stage 3 note, scrolls the inner preview to the exact evidence, adds a visible navy strike/focus treatment to that original source use and red ink to the matching evidence row; Next dismisses the window and returns to the same essay sentence. Source-free units never open a preview, and multiple sources remain separate cycles.
- Unified navigation: Stage 5 has one stable cursor and one `1/133…133/133` route in the fixed order A 1–37 → B 38–77 → C 78–133. The visible task tabs and independent task progress states are absent; the sole selector contains all 133 steps.
- Preservation: the unified stable step, bookmarks, completion, preview geometry and native answer text survive stage switches and reload; both legacy v1 unit positions and the incorrect task-local v2 state migrate to the matching v3 journey step.
- Deployment: approved and included in the completed 2016 B2 production release.

| Evidence ID | Verified scope |
|---|---|
| `P3-2016-STAGE4-INDEX` | Loads the Stage 5 cache release after the cumulative Stage 1–4 runtimes while retaining the native reader and answer fields. |
| `P3-2016-STAGE4-RUNTIME` | Rebuilt governed Stage 4 dataset with 235 targets, 42 bank entries and the corrected Fanling content/context/noise split. |
| `P3-2016-STAGE4-STYLES` | Shared Stage 4/5 task colours, pale-green context, green guidance and red strikes; Stage 4 stays in the native reader while preview styling is used only by Stage 5. |
| `P3-2016-STAGE5-LOADER` | Waits for the Stage 4 cumulative API, decompresses the local Stage 5 bundle and mounts without network dependencies. |
| `P3-2016-STAGE5-RUNTIME` | Implements one 133-step A→B→C journey with 35 exact supplied model units, 49 automatic source visits, 49 paired returns, exact navy source marks and one persistent stable cursor. |

### Verification record

`node tools/test-2016-b2-super-curation-part5.mjs`, `node tools/e2e-2016-b2-super-curation-part5.mjs`, `node tools/test-2016-b2-super-curation-part4.mjs`, `node tools/e2e-2016-b2-super-curation-part4.mjs`, `node tools/test-2016-b2-super-curation-part3.mjs` and `node tools/e2e-2016-b2-super-curation-part3.mjs` pass. Browser coverage includes desktop, 390 px mobile, Chromium, Firefox, cumulative direct-stage entry, all 235 Stage 4 targets, the Fanling colour split, all 133 Stage 5 steps, all 49 automatic source visits and exact marks, all 49 returns, legacy-state migration, answer persistence, zero console errors and zero missing assets.

### Readiness

- Teacher review: ready.
- Student pilot: ready after teacher confirmation of the supplied model essays and optional Fanling evidence selection.
- Production deployment: approved for `/paper3/2016-b2/` and included in this release.


## 2013 B1 Super Curation — Stage 1 instruction analysis

- Release: `2013-b1-stage1-v1.0.1`.
- Scope: Stage 1 only; 81 stable instruction-analysis steps, 11 source visits and 11 paired returns. Stages 2–5 remain disabled and contain no later-stage evidence or answers.
- Source separation: all teaching content is independently derived from the authentic 2013 B1 situation, Casey Wong email and Task 5–7 Question-Answer Book instructions. No 2025 answer wording or evidence is copied.
- Provenance: `docs/paper3/2013_B1_STAGE1_SOURCE_MAPPING.md` maps every stable step ID to the exact 2013 source page, phrase and implementation line.
- Progressive disclosure: future marks and source stamps are absent; reached marks and route stamps persist forward; reverse navigation recomputes the visible layer and removes future-only annotations and stamps.
- Source routing: ten Boss Letter routes attach square A/B/C stamps to eight exact source-document headings; `Travel Report` and `Travel bloggers webpage` correctly accumulate A+C. The general podcast route remains unlettered, and no route exposes source evidence.
- State: the versioned stable-ID save restores current step, completion IDs, bookmarks, spotlight, Stage 1 completion and contextual help drafts after reload.
- Accessibility: keyboard navigation, accessible control labels, non-colour task labels, writable help focus and reduced-motion rules are present.
- Verification: `node tools/test-2013-b1-part1-browser.mjs` passes in Chromium and Firefox: 81 forward steps, 80 reverse transitions, zero target-audit failures, zero future-stamp leaks, eight stamped source headings, ten total stamps, both A+C shared sources, beginning/middle/final reload, spotlight off/on, help draft persistence, locked Stages 2–5 and four 1920×1200 screenshots without page errors.
- Reference limitation: the B1-specific line-by-line Markdown, B1-specific Golden Manual PDF and named B1 annotated screenshot PDFs were absent from the stated paths. The available generic Golden Manual v8.2, required 2025 line-by-line reference, actual 2025 architecture, authentic 2013 B1 reconstruction and included page scans were used; no missing material was assumed.

| Evidence ID | Verified scope |
|---|---|
| `P3-2013-B1-STAGE1-INDEX` | Loads only the paper-specific Stage 1 data, controller and styles after the unchanged native reader; later stages remain disabled. |
| `P3-2013-B1-STAGE1-DATA` | Defines all 81 exact-source stable steps, 11 source visits, 11 paired returns and the strict Stage 1 completion boundary. |
| `P3-2013-B1-STAGE1-CONTROLLER` | Owns deterministic reveal/rewind, stable restoration, bookmarks, spotlight, keyboard navigation and cumulative heading-level route stamps, including shared A+C sources. |
| `P3-2013-B1-STAGE1-STYLES` | Matches the established wide desktop product, task colours, non-content strikes, source-route treatment, square heading stamps and reduced-motion behaviour. |


## 2013 B1 Super Curation — Stage 2 data categorization

- Release: `2013-b1-stage2-v1.0.1`.
- Scope: Stage 2 only; 13 stable classification steps covering seven written sources, one native podcast-note overview and five authentic podcast headings. Stage 1 remains 81/81 and Stages 3–5 remain disabled.
- Source inventory: the Boss Letter is retained as the instruction document rather than duplicated as a classification step. Every categorization record stores its printed page, stable DOM target, title, document type, writer/speaker, intended reader, stated date or explicit null, Boss Letter reference, provisional and possible later routes, rationale and verification reminder. Written sources classify A, C, C, A, A+C, B, B in native page order.
- Podcast sub-classification: `Why people travel` and `Adrian’s statistics` are Task A; `Unusual hotels` is Task C; `Information about travel and tourism in the past` and `Effects of travel and tourism` are listening-only. Listening-only remains a note-taking obligation and is not treated as useless content.
- Progressive disclosure: Stage 2 classifies source documents and native note headings only. It exposes no recording answers, sentence evidence, evidence bank or writing model. Reverse navigation removes future podcast-heading stamps/strikes without erasing saved selections.
- State: schema 2 migrates the existing Stage 1 envelope, restores both stable cursors, preserves original and current category selections, saves uncertain/listening-only choices, bookmarks, spotlight and reference-revision visibility.
- Cumulative access: entering Stage 2 projects Stage 1 as 81/81 complete without requiring 81 repeated clicks; switching back and forth preserves the independent stable cursor for each stage.
- Verification: Chromium and Firefox run the production scripts through all 13 Stage 2 steps forward and reverse, validate every required inventory field, first/middle/final reload, A+C shared selection, uncertain and listening-only state, spotlight, bookmark, completion, Stage 1↔2 re-entry, target audit and Stage 3–5 boundary. The separate preservation gate also reruns all 81 Stage 1 steps forward and 80 reverse transitions in both browsers with the original eight headings and ten stamps. Six 1680×1050 deliverable screenshots cover the first step, representative A, B and C documents, the shared A+C document and completed final state.
- Reference limitation: the five named B1-specific Markdown/PDF references were absent at their stated paths. The authentic 2013 B1 native reconstruction and scans, Task 5–7 QAB frames, repository Golden Manual requirements and actual reference controllers were used; no missing source was invented and no 2013 B2 answer was transferred.

| Evidence ID | Verified scope |
|---|---|
| `P3-2013-B1-STAGE1-INDEX` | Cumulative entrypoint adds stable native heading anchors, loads paper-specific Stage 2 data before the controller and keeps Stage 3–5 disabled. |
| `P3-2013-B1-STAGE1-DATA` | The original 81 Stage 1 IDs and source routes remain unchanged while only the separate Stage 2 chapter is enabled. |
| `P3-2013-B1-STAGE2-DATA` | Defines the 13-step source-ordered inventory with complete source metadata, the A/C/B shared routes and the independently derived B1 podcast-heading classifications. |
| `P3-2013-B1-STAGE1-CONTROLLER` | Cumulative controller migrates Stage 1 state, projects 81/81 on later-stage entry, restores stable Stage 2 selections, supports A/B/C/uncertain/listening-only choices, deterministic rewind, spotlight, bookmarks and re-entry. |
| `P3-2013-B1-STAGE1-STYLES` | Cumulative stylesheet preserves the wide desktop dock and square task stamps while adding accessible category controls, source inventory, reference-revision disclosure and listening-only strikes. |
| `P3-2013-B1-STAGE2-TEST` | Exercises the full 13-step forward/reverse/reload/state boundary against unmodified production assets and captures six wide screenshots. |


## 2014 B1 Super Curation — Stage 1 production release

- Release: `2014-b1-super-curation-stage1-v1.4-exact-source-highlights`.
- Scope: 74 stable instruction-analysis steps; 12 source-heading visits and 12 paired returns; Stages 2–5 visible but disabled.
- Content authority: the reconstructed 2014 B1 Data File and Question-Answer Book at `paper3/2014-b1/index.html`. No 2014 B2 or 2025 answer content is reused.
- State contract: explicit lesson/version envelope, stable-ID sanitization across compatible sequence revisions, local progress, bookmarks and help drafts, correct beginning/middle/final restoration.
- Rewind contract: visible marks are rebuilt through the selected stable step; every reverse position rejects future-only annotations.
- Task B source correction: the Forum and Foreword phrases use exact static green marks, eliminating browser-dependent range wrapping and preventing the later Podcast sentence from being highlighted at the three-written-source step.
- Stage boundary: Data Categorization, Podcast, Data File evidence reading and Writing are not implemented or revealed.

| Evidence ID | File | Verified scope |
|---|---|---|
| `P3-2014-B1-STAGE1-INDEX` | `paper3/2014-b1/index.html` | Preserves the native reader and loads the paper-specific Stage 1 stylesheet, data and controller. |
| `P3-2014-B1-STAGE1-DATA` | `paper3/2014-b1/super-curation-data.js` | Defines all 74 stable steps, exact 2014 phrases, the three grouped Task B written-source tips, 12 source visits and 12 returns, and keeps Stages 2–5 disabled. |
| `P3-2014-B1-STAGE1-CONTROLLER` | `paper3/2014-b1/super-curation.js` | Implements exact phrase targeting, unrestricted step browsing, Previous/Next, counters, bookmarks, help drafts, Spotlight, resilient restore, reversible visible state and progressive square source stamps. |
| `P3-2014-B1-STAGE1-STYLES` | `paper3/2014-b1/super-curation.css` | Provides the five-stage rail, teaching dock, task map, task/source/noise marks, source-route callout, square A/B/C stamps and reduced-motion treatment. |

### Verification record

Firefox 160 at 1920×1200 passed 74/74 exact phrase targets, 74 forward steps, 73 reverse transitions, future-only-mark checks, beginning/middle/final reloads, final 74/74 completion restoration, Spotlight on/off, exact green Forum/Foreword source marks, progressive source-stamp checks for A, A+B, rewind, C and reset, and five wide screenshots.
