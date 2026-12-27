# 2014 Paper 3 B1 · Super Curation release review

[Instructions](https://edmundeducation.com/paper3/2014-b1/?curation=1&stage=1) · [Categories](https://edmundeducation.com/paper3/2014-b1/?curation=1&stage=2) · [Pet Club](https://edmundeducation.com/paper3/2014-b1/?curation=1&stage=3) · [Reading](https://edmundeducation.com/paper3/2014-b1/?curation=1&stage=4) · [Writing](https://edmundeducation.com/paper3/2014-b1/?curation=1&stage=5)

## Lesson flow

1. The 74 original Boss Letter steps establish the tasks. The paper-specific Stage 1 teaching records remain unchanged.
2. [Fourteen provisional decisions](2014_B1_STAGE2_SOURCE_MAPPING.md) classify the documents and the listening sheet. [Stage 2 checks](2014_B1_STAGE2_REVIEW.md) and [recording checks](2014_B1_STAGE3_REVIEW.md) describe their original milestones. This release opens all five tabs.
3. The 21 listening intervals use B1 task relevance. Seeking projects the corresponding notes in both directions. The reader keeps the learner’s own notes separate.
4. [276 reading steps](2014_B1_STAGE4_ROUTE.md) include 262 source records, four comparisons with four explicit returns, five field reviews using existing listening notes and a final audit. Follow Kerry’s source order for the FAQ, complaint reply and report. The [source ledger](2014_B1_STAGE4_SOURCE_LEDGER.md) tracks 253 text matches and nine visual observations. All 1,048 teacher explanations are present. The diagram descriptions are observations. They do not claim verbatim transcription. No second pass through the situation, Boss Letter or transcript is required.
5. [219 writing steps](2014_B1_STAGE5_MODEL_MAPPING.md) consist of 43 model units, 88 visits and 88 returns. Read [the supplied FAQ, reply and report](2014_B1_STAGE5_TASK_BRIEFS.md) in full. The selected unit has a Chinese teaching guide, sentence formula and independent example. Source links show the relevant text in a floating window. Each return keeps the model position. The [content reconciliation](2014_B1_STAGE5_CONTENT_LEDGER.md) checks 14 FAQ, nine reply and ten report entries. These counts describe teaching points, not marks.

The original booklet remains editable under 我的答案. Only a deliberate transfer can send selected answers to the writing system’s local draft reader. The [transfer map](2014_B1_STAGE5_TRANSFER.md) covers each of the 18 fields, including continuation pages. It does not submit for grading. The final design omits planning pages, separate checklists, model warnings and compulsory drafts. Those screens have no screenshot. The models are the supplied project targets. No additional grading authority is inferred.

## State and interaction

Stages 1–3 retain their own storage. Opening a later chapter projects the earlier stages as complete, including their source markings and notes, without replacing the learner’s earlier cursor. The rail position and the number of completed steps are distinct. The final control records completion. Stage 4 then offers Stage 5. Stage 5 stops.

The companion key is `edmund-paper3-2014-b1-reading:slot:N` for N from 1 to 5. Schema 1 stores a route version, stable cursors, visited and completed IDs, bookmarks, optional questions, filters, selected source, popup bounds, scroll position and presentation choices. Reachable facts, stamps, bank and used IDs are computed from the cursor. Migration keeps recognized IDs and rejects future versions. Earlier evidence and marks are recomputed when moving back. Invalid saves remain available for recovery. If storage fails the screen reports it and an in-memory session can continue. Learner answers stay outside the lesson export.

## Verification on the release candidate

| Check | Result |
|---|---|
| Source comparison against the B1 teacher package | Passed all 262 units and four explanation fields per unit. |
| Chromium instructions, categories, recording | Passed all 74 instructions, 14 category steps and 21 real playback intervals. Forward and reverse seeking and note isolation passed. |
| Continuous run | Passed from the first instruction through recording, reading and writing to completion. |
| 276 reading and 219 writing positions | Passed forward and reverse, including all 88 model visits and returns. Checked target visibility, task filters, missing or duplicate bank rows, classification changes, intact models and explanations. |
| Recovery | Passed first, middle and final reloads, source detours, bookmarks, questions, backward projection, personal answers, malformed data and blocked writes. |
| Interface | Passed spotlight on and off, translation switching, keyboard navigation, stage re-entry and layout checks at 1800, 1440, 1280, 1024 and 390 CSS pixels in Chromium. |
| Writing | The integrated control opens and cancels without changing the answer. The separate local bridge suite passed single tasks, combined transfer, blank fields, stale drafts, login and network failure handling. The tests made no grading submissions. |
| Performance | In a local Chromium sample of 22 Stage 4 jumps, synchronous selection through geometry measurement took 2–8 ms with a median of 4 ms. These timings exclude network and paint. |

The full reading and writing run is Chromium coverage. Other engines and signed-in production grading remain untested here. No learner records were used. Ready for teacher review and a monitored pilot. The production release depends on repository checks and the public smoke test. Editorial changes to the supplied texts remain a teacher decision.

## Screenshots

[Reading start](screenshots/2014-b1-final/data-001.png) · [A](screenshots/2014-b1-final/data-010.png) · [B and forum classification](screenshots/2014-b1-final/data-045.png) · [C](screenshots/2014-b1-final/data-251.png) · [Excluded line](screenshots/2014-b1-final/data-095.png) · [Update](screenshots/2014-b1-final/data-108.png) · [Compare](screenshots/2014-b1-final/data-062.png) · [Return](screenshots/2014-b1-final/data-063.png) · [Bank](screenshots/2014-b1-final/data-bank.png) · [Spotlight](screenshots/2014-b1-final/data-spotlight.png) · [Audit](screenshots/2014-b1-final/data-276.png)

[FAQ](screenshots/2014-b1-final/writing-001.png) · [Source](screenshots/2014-b1-final/writing-002.png) · [Reply](screenshots/2014-b1-final/writing-059.png) · [Report](screenshots/2014-b1-final/writing-139.png) · [Spotlight](screenshots/2014-b1-final/writing-spotlight.png) · [Bank](screenshots/2014-b1-final/writing-bank.png) · [Answer field](screenshots/2014-b1-final/personal-answer.png) · [Transfer](screenshots/2014-b1-final/transfer-preview.png) · [Last step](screenshots/2014-b1-final/writing-219.png) · [Complete](screenshots/2014-b1-final/complete.png)

## File inventory

- `docs/paper3/2014_B1_FINAL_REVIEW.md`
- `docs/paper3/2014_B1_STAGE2_REVIEW.md`
- `docs/paper3/2014_B1_STAGE2_SOURCE_MAPPING.md`
- `docs/paper3/2014_B1_STAGE3_REVIEW.md`
- `docs/paper3/2014_B1_STAGE4_ROUTE.md`
- `docs/paper3/2014_B1_STAGE4_SOURCE_LEDGER.md`
- `docs/paper3/2014_B1_STAGE5_CONTENT_LEDGER.md`
- `docs/paper3/2014_B1_STAGE5_MODEL_MAPPING.md`
- `docs/paper3/2014_B1_STAGE5_TASK_BRIEFS.md`
- `docs/paper3/2014_B1_STAGE5_TRANSFER.md`
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md`
- `docs/paper3/screenshots/2014-b1-final/complete.png`
- `docs/paper3/screenshots/2014-b1-final/data-001.png`
- `docs/paper3/screenshots/2014-b1-final/data-010.png`
- `docs/paper3/screenshots/2014-b1-final/data-025.png`
- `docs/paper3/screenshots/2014-b1-final/data-045.png`
- `docs/paper3/screenshots/2014-b1-final/data-061.png`
- `docs/paper3/screenshots/2014-b1-final/data-062.png`
- `docs/paper3/screenshots/2014-b1-final/data-063.png`
- `docs/paper3/screenshots/2014-b1-final/data-074.png`
- `docs/paper3/screenshots/2014-b1-final/data-091.png`
- `docs/paper3/screenshots/2014-b1-final/data-094.png`
- `docs/paper3/screenshots/2014-b1-final/data-095.png`
- `docs/paper3/screenshots/2014-b1-final/data-108.png`
- `docs/paper3/screenshots/2014-b1-final/data-112.png`
- `docs/paper3/screenshots/2014-b1-final/data-126.png`
- `docs/paper3/screenshots/2014-b1-final/data-131.png`
- `docs/paper3/screenshots/2014-b1-final/data-145.png`
- `docs/paper3/screenshots/2014-b1-final/data-161.png`
- `docs/paper3/screenshots/2014-b1-final/data-166.png`
- `docs/paper3/screenshots/2014-b1-final/data-192.png`
- `docs/paper3/screenshots/2014-b1-final/data-219.png`
- `docs/paper3/screenshots/2014-b1-final/data-235.png`
- `docs/paper3/screenshots/2014-b1-final/data-236.png`
- `docs/paper3/screenshots/2014-b1-final/data-251.png`
- `docs/paper3/screenshots/2014-b1-final/data-258.png`
- `docs/paper3/screenshots/2014-b1-final/data-265.png`
- `docs/paper3/screenshots/2014-b1-final/data-276.png`
- `docs/paper3/screenshots/2014-b1-final/data-bank.png`
- `docs/paper3/screenshots/2014-b1-final/data-spotlight.png`
- `docs/paper3/screenshots/2014-b1-final/data-width-1024.png`
- `docs/paper3/screenshots/2014-b1-final/data-width-1280.png`
- `docs/paper3/screenshots/2014-b1-final/data-width-1440.png`
- `docs/paper3/screenshots/2014-b1-final/data-width-390.png`
- `docs/paper3/screenshots/2014-b1-final/personal-answer.png`
- `docs/paper3/screenshots/2014-b1-final/transfer-preview.png`
- `docs/paper3/screenshots/2014-b1-final/writing-001.png`
- `docs/paper3/screenshots/2014-b1-final/writing-002.png`
- `docs/paper3/screenshots/2014-b1-final/writing-005.png`
- `docs/paper3/screenshots/2014-b1-final/writing-058.png`
- `docs/paper3/screenshots/2014-b1-final/writing-059.png`
- `docs/paper3/screenshots/2014-b1-final/writing-073.png`
- `docs/paper3/screenshots/2014-b1-final/writing-087.png`
- `docs/paper3/screenshots/2014-b1-final/writing-100.png`
- `docs/paper3/screenshots/2014-b1-final/writing-112.png`
- `docs/paper3/screenshots/2014-b1-final/writing-138.png`
- `docs/paper3/screenshots/2014-b1-final/writing-139.png`
- `docs/paper3/screenshots/2014-b1-final/writing-153.png`
- `docs/paper3/screenshots/2014-b1-final/writing-182.png`
- `docs/paper3/screenshots/2014-b1-final/writing-206.png`
- `docs/paper3/screenshots/2014-b1-final/writing-219.png`
- `docs/paper3/screenshots/2014-b1-final/writing-bank.png`
- `docs/paper3/screenshots/2014-b1-final/writing-spotlight.png`
- `docs/paper3/screenshots/2014-b1-final/writing-width-1024.png`
- `docs/paper3/screenshots/2014-b1-final/writing-width-1280.png`
- `docs/paper3/screenshots/2014-b1-final/writing-width-1440.png`
- `docs/paper3/screenshots/2014-b1-final/writing-width-390.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/01-first.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/02-task-b.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/03-multi-task.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/04-task-c.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/05-sheet.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/06-task-a.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/07-uncertain.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/08-final.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/reference-size.png`
- `docs/paper3/screenshots/2014-b1-part2/chromium/spotlight.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/01-first.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/02-task-b.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/03-multi-task.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/04-task-c.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/05-sheet.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/06-task-a.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/07-uncertain.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/08-final.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/reference-size.png`
- `docs/paper3/screenshots/2014-b1-part2/firefox/spotlight.png`
- `docs/paper3/screenshots/2014-b1-part3/01-start.png`
- `docs/paper3/screenshots/2014-b1-part3/cue-11.png`
- `docs/paper3/screenshots/2014-b1-part3/cue-15.png`
- `docs/paper3/screenshots/2014-b1-part3/cue-21.png`
- `docs/paper3/screenshots/2014-b1-part3/cue-3.png`
- `docs/paper3/screenshots/2014-b1-part3/cue-9.png`
- `docs/paper3/screenshots/2014-b1-part3/review.png`
- `docs/paper3/screenshots/2014-b1-part3/spotlight.png`
- `docs/paper3/screenshots/2014-b1-part3/stage3-definition.png`
- `docs/paper3/screenshots/2014-b1-part3/stage3-start.png`
- `docs/paper3/screenshots/2014-b1-part3/transactions.json`
- `docs/paper3/screenshots/2014-b1-part3/width-1024.png`
- `docs/paper3/screenshots/2014-b1-part3/width-1405.png`
- `docs/paper3/screenshots/2014-b1-part3/width-390.png`
- `paper3/2014-b1/index.html`
- `paper3/2014-b1/podcast-v7.js`
- `paper3/2014-b1/stage4-sources.css`
- `paper3/2014-b1/super-curation-reading.css`
- `paper3/2014-b1/super-curation-reading.js`
- `paper3/2014-b1/super-curation-routes.js`
- `paper3/2014-b1/super-curation-sequence.js`
- `paper3/2014-b1/super-curation-stage2-data.js`
- `paper3/2014-b1/super-curation-stage2.css`
- `paper3/2014-b1/super-curation-stage2.js`
- `paper3/2014-b1/super-curation-stage3-data.js`
- `paper3/2014-b1/super-curation-stage3.css`
- `paper3/2014-b1/super-curation-stage4-data.js`
- `paper3/2014-b1/super-curation-stage5-data.js`
- `paper3/2014-b1/super-curation.js`
- `paper3/2014-b1/writing-transfer.js`
- `paper3/native-facsimile.js`
- `tools/2014-b1-prepare-facts.py`
- `tools/paper3/paper3-compliance.json`
- `tools/serve-2014-b1.mjs`
- `tools/test-2014-b1-final.mjs`
- `tools/test-2014-b1-part2-browser.mjs`
- `tools/test-2014-b1-part2-firefox.mjs`
- `tools/test-2014-b1-part3.mjs`
- `tools/test-2014-b1-transfer.mjs`
