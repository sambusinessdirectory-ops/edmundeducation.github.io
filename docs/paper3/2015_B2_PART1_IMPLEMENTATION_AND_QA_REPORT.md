# 2015 DSE Paper 3 B2 — Part 1 implementation and QA report

## Delivered scope

This release implements Stage 1 task-instruction analysis only. It provides 54 stable teaching steps over the native 2015 paper, covering the writer and working identity, readers, genres, Task A/B/C requirements, required sources, word limits, restrictions, seven source routes, and instruction language that must not be treated as answer content.

The five-stage journey remains visible for orientation. Only `instruction` is enabled; `categorize`, `podcast`, `data`, and `writing` are disabled and contain no implemented future-stage teaching flow.

## 2015 source contract

- All source phrases are exact 2015 Data File or Question-Answer Book text.
- Task A is an email to Ultimatum Products, about 120 words, using the B2 Data File and notes.
- Task B is an email to the manager at The Peak Sky Deck, about 180 words, using the B2 Data File and notes.
- Task C is a short article for the Hong Kong fans’ website, about 200 words, using the B2 Data File; it must summarise the incident, respond to Gossip Week’s claims, describe similar celebrity incidents, avoid direct quotation, and remain factual.
- The seven source routes stop at a document title or note-sheet heading. No product choices, venue answers, incident findings, recording answers, or model writing are revealed.
- The complete stable-ID, exact-phrase, source-page, type, and code-line ledger is `docs/paper3/2015_B2_PART1_SOURCE_MAPPING.md`.

## Interaction and state contract

- Fixed wide-desktop five-stage rail and teaching dock.
- Task A/B/C colours and handwritten-style A/B/C stamps on completed source routes, source/hint colour, and red strike-through for language not to use as content.
- Exact phrase outline remains visible when spotlight is off.
- Previous and direct navigation recompute the visible projection so later marks disappear.
- Progress, stable current step ID, bookmarks, spotlight preference, completion, and local help drafts persist in versioned browser storage.
- Help is a writable local draft form and explicitly states that nothing is sent.
- Reload was tested at the beginning, middle, and completed endpoint.
- No future stage becomes enabled after Stage 1 completion.

## Files created or modified

- `paper3/2015-b2/index.html` — loads the isolated Stage 1 stylesheet, lesson data, and controller.
- `paper3/2015-b2/super-curation-data.js` — 2015-specific 54-step teaching manifest.
- `paper3/2015-b2/super-curation.js` — reusable Stage 1 interaction and persistence controller.
- `paper3/2015-b2/super-curation.css` — Stage 1-only product styling.
- `docs/paper3/2015_B2_PART1_SOURCE_MAPPING.md` — complete stable-ID/source/code ledger.
- `docs/paper3/2015_B2_PART1_IMPLEMENTATION_AND_QA_REPORT.md` — this scope and QA record.
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json` — release evidence and digest ledger.
- `tools/test-2015-b2-super-curation-part1.mjs` — exhaustive browser journey test.
- `tools/generate-2015-b2-part1-source-mapping.mjs` — deterministic mapping generator.

## Automated verification

Command:

```text
NODE_PATH=/Users/sammak/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules CURATION_BASE_URL=http://127.0.0.1:8766 node tools/test-2015-b2-super-curation-part1.mjs
```

Result: PASS.

The test verifies 54 unique stable IDs, 54 exact phrase targets, the source mapping, one enabled and four disabled stages, zero future reveals, spotlight on/off, persistent bookmark, writable help draft, the green MyFace source clause and separate blue popularity/comments requirement, seven-route infrastructure, three visible A route stamps, one B route stamp, the current C route stamp, the Task C page-9 route, completion at 54/54, beginning/middle/end reload, full reverse navigation, and zero browser console errors.

Syntax checks passed for the lesson data, controller, test, and mapping generator. A recursive comparison confirmed that the bundled `paper3/2025-b2/` reference copy is byte-for-byte unchanged from the inspected 2025 source directory.

## Manual and visual QA

The local page returned HTTP 200 and was inspected in the visible in-app browser. Manual checks confirmed:

- first-step dock, stage rail, exact phrase outline, and spotlight;
- forward navigation into a Type 6 step with the expected red strike-through;
- two-step reverse navigation, leaving exactly one revealed mark and one active target;
- readable Traditional Chinese teaching copy and distinct A/B/C labels.

Six 2520 × 1512 screenshots were visually reviewed:

1. `2015-b2-stage1-01-first-step-wide.png` — first step and Stage 1-only rail;
2. `2015-b2-stage1-02-middle-step-wide.png` — Task B requirement with accumulated A/B evidence;
3. `2015-b2-stage1-03-source-route-wide.png` — routed Task C source title on Data File page 9;
4. `2015-b2-stage1-04-final-step-wide.png` — terminal 54/54 state with stages 2–5 still locked.
5. `2015-b2-stage1-myface-hint-green.png` — the MyFace source clause independently highlighted green.
6. `2015-b2-stage1-myface-requirement-blue.png` — the popularity/comments requirement independently highlighted blue.

## Release boundary

Implemented: 2015 B2 Part 1 / Stage 1 only.

Not implemented: Data Categorization, Podcast, Data File evidence extraction, Writing, model answers, automatic grading, or changes to the 2025 lesson.
