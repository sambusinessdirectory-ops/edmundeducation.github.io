# 2017 DSE Paper 3 B1 — Part 1 implementation and QA report

Date: 2026-12-10
Release scope: **Super Curation Stage 1 only, including persistent Boss Letter source stamps**

## Outcome

The existing 13-page 2017 B1 native reader now has a complete Stage 1 task-instruction journey at `/paper3/2017-b1/?curation=1`. The release contains **63 stable steps**. It identifies Gehry Zhang’s role, Norman Kwok’s authority, the three output contracts, every expressly required content item, the prescribed sources, format and word-count qualifications, and administrative wording that must not be used as answer content.

The five-stage rail is present for orientation. Only Stage 1 is enabled in this release; Stages 2–5 are explicitly marked `未開放` and contain no classification, recording answers, evidence extraction or model writing.

## Implemented behavior

- Existing reconstructed paper pages, translations, page filters, read-state checkboxes and answer fields remain in place.
- A wide-desktop Stage 1 shell adds the fixed five-stage rail, left teaching dock, right three-task map, previous/next navigation, a 63-step direct picker, truthful current/completed counters, bookmarks, local help drafts and spotlight control.
- Exact source phrases are progressively revealed in authored order. Task A uses cyan, Task B amber and Task C pink; source directions are green; administrative/non-content wording receives a red strike.
- Ten source-route checkpoints navigate only to a source heading or the blank Business Matters note sheet. They do not disclose the later-stage evidence stored in those sources.
- Every Boss Letter source route now applies a persistent square task stamp to that source heading. Pages shared by two tasks accumulate both stamps: the Business Matters note sheet and residents’ email show A+C, while WhatsApp shows B+C. Rewinding removes only stamps introduced by future route steps; reset removes every stamp.
- State is stored under `edmund.paper3.2017-b1.super-curation.stage1.v1` using stable step IDs. Beginning, middle and final positions restore after reload.
- Reverse navigation rebuilds the cumulative view only through the selected step, so future-only marks are removed.

## Source mapping

The full phrase-to-code ledger is in `docs/paper3/2017_B1_PART1_SOURCE_MAPPING.md`. It records all 63 stable IDs, printed source pages, exact phrases or route targets, teaching roles, Traditional Chinese purposes and current implementation line numbers.

The separately named 2017 B1 line-by-line file, two annotated screenshot PDFs and year-specific Golden Manual were not present in the accessible workspace. The user explicitly instructed the work to proceed. The release therefore uses the exact reconstructed 2017 B1 paper, the established 2017 B2 product shell, the repository V7 governance requirements, the inspected 2025 B2 reference architecture and the user’s stated Stage 1 scope. The missing artifacts are documented as provenance gaps; they are not falsely cited as reviewed.

## Verification

Command:

```text
node tools/test-2017-b1-part1-browser.mjs
```

Result:

```text
ok: true
browser: chromium and firefox
stepCount: 63
targetAudit: 0
forwardSteps: 63
reverseSteps: 62
reloadChecks: beginning, middle, final
spotlightChecks: off, on
sourceStampChecks: persistent, shared, rewind, reset, all-seven-sources
bookmark: true
helpDraft: true
screenshots: 4
```

The test loads the production HTML and scripts, clears storage, verifies all 13 native pages, both page filters, the Chinese comparison toggle and a native answer-field word count, checks all five rail entries and the Stage 2–5 lock, verifies unique stable IDs and exact target resolution, walks every step forward, walks every transition backward while rejecting future-mark and future-stamp leakage, tests beginning/middle/final reloads, toggles spotlight, verifies all seven stamped source headings plus A+C/B+C shared-source accumulation, rewinds before Task C, resets all stamps, saves a bookmark and help draft, and rejects browser console/page errors. The complete journey passes in Chromium and Firefox.

Visual evidence:

- `docs/paper3/screenshots/2017-b1-part1/01-first-step.png`
- `docs/paper3/screenshots/2017-b1-part1/02-middle-task-b.png`
- `docs/paper3/screenshots/2017-b1-part1/03-source-route.png`
- `docs/paper3/screenshots/2017-b1-part1/04-final-step.png`

## Changed implementation files

- `paper3/2017-b1/index.html`
- `paper3/2017-b1/super-curation-data.js`
- `paper3/2017-b1/super-curation.js`
- `paper3/2017-b1/super-curation.css`

Supporting QA and provenance files:

- `tools/test-2017-b1-part1-browser.mjs`
- `tools/paper3/build-2017-b1-stage1-mapping.mjs`
- `docs/paper3/2017_B1_PART1_SOURCE_MAPPING.md`
- `docs/paper3/2017_B1_PART1_IMPLEMENTATION_AND_QA_REPORT.md`

## Known boundary and Part 2 plan

There is no implemented Stage 2–5 behavior in this release. Part 2 should begin only after the user reviews and approves this Stage 1 journey. The next approved increment should create a new Stage 2 source-classification inventory from the 2017 B1 paper, preserve these 63 stable IDs and saved state, and add its own source ledger, browser journey and compliance evidence without silently altering Stage 1.
