# 2014 DSE Paper 3 B1 · Stage 2 review

**Local review build.** [Open Stage 2](http://127.0.0.1:8914/paper3/2014-b1/?curation=1&stage=2) while the preview runs. Restart from this checkout with `node tools/test-2014-b1-part2-browser.mjs --serve`. The preview binds to loopback and serves only the B1 paper and shared reader assets. No production release was made.

## Teaching sequence

The [inventory and source map](2014_B1_STAGE2_SOURCE_MAPPING.md) covers every source, field, author, intended audience, date, route, risk, heading selector and data line. Kerry’s letter is the planning authority. The 2025 B2 Stage 2 no-spotlight annotated PDF supplies the visual sequence and the v8.2 reference manual supplies the interaction model. B1-specific references with the alternate filenames listed in the brief were absent from the supplied directories. The B2 fact-line analysis is for a different task set. The lesson uses the actual 2014 B1 paper, its printed scans and the approved 74-step route list.

| Step | Source | Provisional use |
|---|---|---|
| 1–2 | Mrs Cheung’s complaint, association webpage | B |
| 3–4 | Forum, guide foreword | A + B separately on each heading |
| 5–7 | Online Today chart, interview, newsletter | C |
| 8 | Pet Club worksheet overview | A + B route. The worksheet starts without a blanket field stamp. |
| 9–11 | Definition, reasons, examples in Hong Kong | A. The middle two FAQ prompts occur in the opposite order. |
| 12–13 | Email 1, Email 2 | Pending. Numbers alone do not identify a subject. |
| 14 | Advice for exotic pet owners | Notes only provisionally. Revisit B if the advice fits this particular reply. |

The header of each source and short guide explain the decision. A learner can accept the initial choice, check multiple tasks, defer a decision or change it. On the native worksheet, a red line means “not currently selected for writing”. It never rules out listening or crosses a learner’s note. The overview is orientation, as in the reference. The individual fields have editable labels. Revision guidance asks what to verify without exposing later content. Task counters in the evidence bank remain at zero.

## Navigation and state

- Stage 1 still completes on its existing final action. Its former lock notice and disabled end button now point to 資料分類. A subsequent click enters Stage 2. The rail also supports direct entry. The complete Stage 1 instruction layer and 74/74 appear in Stage 2. If the learner jumped ahead, returning restores their actual earlier cursor and completion history.
- Previous is disabled on the first step. Next accepts the current provisional choice, including uncertainty. The step picker and bookmarks remain unrestricted. If steps were skipped, the final action returns to the first unfinished item. Completion requires 14 distinct IDs. The final card stays open. Stages 3–5 are disabled.
- The first chapter’s immutable teaching module, CSS, 74 stable IDs and schema-1 storage key are unchanged. The controller adds a chapter handoff, a shared rail, stage-aware focus and corrected lock messaging. Stage 2 temporarily swaps the dock and right panel contents and restores the original nodes and listeners on return. Its default spotlight is off, independent of Stage 1.
- The companion key `edmund-paper3-2014-b1-categories` stores chapter and slot. Five `:slot:N` records have schema 1 and sequence version 1. They hold stable position, visited and completed IDs, drafts, bookmarks, spotlight, dialogue mode, selections, first accepted choices and a separate reserved revisions map. A former sequence-0 shape with currentStepId and categories migrates by ID. No Stage 1 record is converted. Unknown step IDs are discarded, incompatible input is rejected, and only the active Stage 2 slot is imported/exported. First-chapter progress and the native reader’s own notes remain independent.
- The screenshot set shows a previously completed reference run. Here the rail shows real completion, gold for an unfinished active stage and teal ticks on completion. The B1 toolbar retains its real filters. No recording or downstream lesson is added.

## Browser checks

| Check | Result |
|---|---|
| Firefox, original unchanged Part 1 browser test | Passed 74 forward, 73 reverse, 0 target failures, three restores, Spotlight, grouped green Task B sources and A / A + B / reverse / C / reset stamps. |
| Chromium and installed Firefox, production source files served locally | Passed Stage 1 handoff, 14 forward and 13 reverse, first/middle/last reload, final completion reload, manual labels, bookmark, source focus, Spotlight on/off, later-stage boundary and return. |
| Chromium extended checks | Passed 14 positions at 1920×1200, 1405×865 and 1280×800, independent page 8 choices, three save slots, export, valid import, rejection of another paper, note preservation, help draft, dialogue, search, skipped steps, malformed state, ID migration, direct entry and 0 console/page/network errors. |
| Firefox fallback | Bundled Nightly timed out on launch. The installed Firefox was driven through WebDriver BiDi in an isolated browser context. It also tested the 1405×865 reference viewport. |

Run Chromium with `BROWSERS=chromium node tools/test-2014-b1-part2-browser.mjs` with Playwright available on NODE_PATH. For this checkout, start the loopback preview as above, then point `BIDI_URL` at a headless Firefox WebDriver BiDi session and run `node tools/test-2014-b1-part2-firefox.mjs`. The default test port is 9238. Run the original test with `PAGE_URL=http://127.0.0.1:8914/paper3/2014-b1/?curation=1` quoted and its working directory outside the checkout to keep its earlier screenshot baselines intact.

## Wide-desktop captures

| View | Chromium | Firefox |
|---|---|---|
| First · complaint | [Open](screenshots/2014-b1-part2/chromium/01-first.png) | [Open](screenshots/2014-b1-part2/firefox/01-first.png) |
| B · association | [Open](screenshots/2014-b1-part2/chromium/02-task-b.png) | [Open](screenshots/2014-b1-part2/firefox/02-task-b.png) |
| A + B · forum | [Open](screenshots/2014-b1-part2/chromium/03-multi-task.png) | [Open](screenshots/2014-b1-part2/firefox/03-multi-task.png) |
| C · statistics | [Open](screenshots/2014-b1-part2/chromium/04-task-c.png) | [Open](screenshots/2014-b1-part2/firefox/04-task-c.png) |
| Sheet overview | [Open](screenshots/2014-b1-part2/chromium/05-sheet.png) | [Open](screenshots/2014-b1-part2/firefox/05-sheet.png) |
| A · definition | [Open](screenshots/2014-b1-part2/chromium/06-task-a.png) | [Open](screenshots/2014-b1-part2/firefox/06-task-a.png) |
| Pending · Email 1 | [Open](screenshots/2014-b1-part2/chromium/07-uncertain.png) | [Open](screenshots/2014-b1-part2/firefox/07-uncertain.png) |
| Final · 14/14 | [Open](screenshots/2014-b1-part2/chromium/08-final.png) | [Open](screenshots/2014-b1-part2/firefox/08-final.png) |
| Spotlight | [Open](screenshots/2014-b1-part2/chromium/spotlight.png) | [Open](screenshots/2014-b1-part2/firefox/spotlight.png) |
| Reference viewport | [Open](screenshots/2014-b1-part2/chromium/reference-size.png) | [Open](screenshots/2014-b1-part2/firefox/reference-size.png) |

## Files and next review

Changed `paper3/2014-b1/index.html`, `paper3/2014-b1/super-curation.js`, `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json`. Added the three paper-local files `super-curation-stage2-data.js`, `super-curation-stage2.js`, `super-curation-stage2.css`, the two Part 2 tests above, this review, the inventory and 20 screenshots under `docs/paper3/screenshots/2014-b1-part2/`.

**Part 3, after approval only.** Verify the B1 recording, transcript and boundaries against the six native fields. Reconcile provisional labels with the audio while preserving original choices and typed notes. Test normal playback, forward seeking, rewind and re-entry before using those notes elsewhere. No listening sequence has been implemented.
