# 2014 B1 Super Curation — Stage 1 implementation and QA report

Status: **candidate for owner review; not published and Stage 2 has not started**.

## Implemented teaching flow

Stage 1 contains 74 stable steps derived from the reconstructed 2014 B1 source:

- 16 situation and exam-contract steps: Joey's identity and role, Kerry's authority, the Podcast source, procedural language, the closed source set, and the page-3 note-sheet route.
- 7 instruction-email framing steps: document relationship, headers, subject, greeting, and the three-work transition.
- 12 Task A steps: website context, introductory-page genre, topic, and separate routes to the Forum, Foreword, and Pet Club notes.
- 22 Task B steps: complaint context, reader and reply-letter genre, three required content points, the `non-poisonous` qualification, and the exact source order beginning with Mrs. Cheung's letter.
- 14 Task C steps: proposed-page context, internal report and reader, three required content areas, and routes to the interview, statistics, and newsletter.
- 3 closing steps: non-content courtesy, signature, and the Stage 1 completion audit.

There are 12 source visits and 12 paired returns: one general note-sheet route plus all 11 sources named by Kerry across Tasks A–C. A route focuses only the destination heading. It does not annotate or explain evidence inside that document.

Task B now treats the Association webpage, HK Exotic Pets Forum webpage and Guide Foreword as the three written source tips in Kerry's single `might also want` list; the following Podcast-notes sentence remains a fourth, separately sequenced source direction.

## Interaction and state

- Only Stage 1 is active in the five-stage rail. Stages 2–5 are visible but disabled and marked `未開放`.
- The left dock provides Previous, Next, unrestricted step selection, bookmarks, a local help-question draft, counters, and Spotlight.
- Stable descriptive IDs own current position, completion, bookmarks, and help drafts. Restore sanitizes saved IDs against the current sequence, so a compatible sequence revision retains known records.
- Current annotations are rebuilt from the selected stable step. Reverse navigation removes future-only marks while preserving earlier reached requirements and source indicators.
- Exact requirement phrases receive Task A/B/C colours. Source directions use green. Administrative, courtesy, and other non-content phrases use selective red strike-through; whole paragraphs are not indiscriminately highlighted.
- Source jumps temporarily force normal scroll positioning so the requested destination is actually visible before the route arrow is drawn.
- Every task-specific source visit adds a square A, B or C stamp beside that exact document heading. Shared sources accumulate stamps (for example, Forum and Foreword show A + B); moving backward removes stamps from routes not yet reached, and reset removes all of them.

## Files created or modified

- `paper3/2014-b1/index.html`
- `paper3/2014-b1/super-curation-data.js`
- `paper3/2014-b1/super-curation.js`
- `paper3/2014-b1/super-curation.css`
- `tools/test-2014-b1-part1-browser.mjs`
- `docs/paper3/2014_B1_STAGE1_SOURCE_MAPPING.md`
- `docs/paper3/screenshots/2014-b1-part1/01-first-step.png`
- `docs/paper3/screenshots/2014-b1-part1/02-middle-task-b.png`
- `docs/paper3/screenshots/2014-b1-part1/02b-task-b-source-tips.png`
- `docs/paper3/screenshots/2014-b1-part1/03-source-route.png`
- `docs/paper3/screenshots/2014-b1-part1/04-final-step.png`
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md`
- `tools/paper3/paper3-compliance.json`

The repository's `paper3/2014-B1/` and `paper3/2014-b1/` names resolve to the same tracked files on this case-insensitive checkout; the production asset URLs remain relative to the requested route.

## Verification

`node tools/test-2014-b1-part1-browser.mjs` passed in Firefox 160 at 1920×1200 against the localhost production files:

- 74/74 exact phrase targets resolved; target audit: 0 failures.
- 74 steps traversed forward and 73 transitions traversed in reverse.
- Every reverse position rejected future-only visible annotations.
- Beginning, middle, and final stable-step reloads restored correctly.
- Stage completion restored with all 74 completed stable IDs.
- Spotlight enabled and disabled states both passed.
- The three written Task B source tips were visibly grouped at the deciding step.
- The Forum and Foreword phrases each passed dedicated strong-green class and non-transparent computed-background checks.
- The final v1.4 build places exact static marks around those two Task B phrases, eliminating browser-dependent Range wrapping and preventing the later Podcast sentence from being highlighted at the three-written-source step.
- Square source stamps passed A, shared A+B, backward-removal, C and reset checks.
- Five required wide-desktop screenshots were captured from the same test run.

JavaScript syntax and `git diff --check` passed. The V7 traceability validator passed 41/41 mapped requirements, and the focused Paper 3 changed-file compliance gate passed all 4 governed implementation files.

## Known limitations and unavailable references

The following objective-named files were not present at their stated paths or elsewhere found locally, so this report does **not** claim they were reviewed:

- `2014_B1_Super_Curation_Line_by_Line.md`
- `2014 DSE Paper 3 B1 Super Curation- Full - No Spotlight.pdf`
- `2014 DSE Paper 3 B1 Super Curation - Full - No Spotlight - Code Annotated.pdf`
- `2014 DSE Paper 3 B1 Super Curation - Stage 2 - No Spotlight - Code Annotated.pdf`
- `Paper_3_Super_Curation_Golden_Manual_2014_B1_v8.2_2026-11-05.pdf`

The pre-existing B1 route contained the reconstructed paper and answer book but no B1 Super Curation scripts. The implementation therefore uses the digitized 2014 B1 paper as its content authority and uses the repository's required 2025 guide plus the existing 2014 B2 Stage 1 only as architecture and interaction references. No B2 or 2025 answer content was transferred.

Codex's integrated browser could not initialize because a registered writable workspace root contains a symlink component. The independent Firefox BiDi run replaced that check and produced the recorded browser results. This candidate has not been published to the live site.

## Part 2 plan — approval required before work begins

After owner approval of Stage 1, Part 2 should inventory the authentic B1 source documents and note-sheet headings, derive initial task classifications only from Kerry's directions, preserve the complete Stage 1 annotation layer on direct entry, and add a separate stable-ID Stage 2 data file/controller. Stage 2 must not extract Podcast answers, perform full Data File evidence reading, or expose writing content. Its annotated reference PDF remains unavailable and must be supplied or explicitly waived before visual-congruence claims are made.
