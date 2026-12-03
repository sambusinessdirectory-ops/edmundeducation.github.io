# 2021 DSE Paper 3 B1 Super Curation — Part 1 implementation report

## Outcome

Part 1 is implemented on the existing 2021 B1 native reader. It analyses only the Situation and Anthony Au’s instruction email. Stages 2–5 are visible on the five-stage rail but disabled and explicitly labelled `尚未開放`.

The final sequence has 49 stable steps: 38 original source units and 11 immediate source-route visits. The number was derived after the source inventory. No later-stage answer, source classification, listening result, evidence-bank fact or model writing was copied into Part 1.

## Authority used

- The current native 2021 B1 Data File and Question-Answer Book in `paper3/2021-b1/index.html` supplied the exact 2021 wording and route destinations.
- `Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf` supplied the generic one-unit/one-step, Boss Letter reveal/rewind, stage-rail, source-route, colour, persistence and acceptance-test contracts.
- `2025_B2_Super_Curation_Line_by_Line.md` lines 7–17 and its Boss Letter section beginning at line 799 supplied the reference architecture: addressable Boss Letter units, exact phrase marks, document visits, stable IDs and current-position reconstruction.
- The actual `paper3/2025-b2/` and completed `paper3/2021-b2/` implementations were inspected for behavior only. No 2025 or B2 answer content was reused.

The exact 2021 B1 line-by-line manual and the two named 2021 B1 annotated reference PDFs were not present at the paths supplied in the objective or elsewhere in the mounted reference volume. This implementation therefore does not claim visual identity with those unavailable files. It follows the available v8.2 system authority and the authentic B1 source, and records that limitation instead of inventing missing evidence.

## Implemented behavior

- One learner step per grammatical sentence, standalone heading, bullet, required metadata unit, transition or closing unit.
- Exact-range marks are absent before their step, appear only when reached, and disappear when Back or the step picker moves before them.
- `To`, `From`, `Subject`, greeting, thanks and signature are actual red strikes through the English text, not green highlights.
- Task A/B/C content uses cyan/yellow/rose; identity, restrictions and source cues use green.
- Source cues immediately visit all 11 named destination documents without revealing their contents or animating the background across pages.
- A fixed left dock provides Back, Help, Next, direct step selection, bookmarks, progress, saved status and spotlight.
- Help is an actual input dialog. Its response is deliberately limited to the current step’s approved explanation and does not fabricate answers.
- Position, bookmarks, spotlight setting and open/closed state persist in local storage by stable step ID.
- Later stages are architecturally represented but disabled. There is no Stage 2–5 controller or data payload.

## Files

- `paper3/2021-b1/index.html` — cache-busted Part 1 bootstrap.
- `paper3/2021-b1/super-curation-data.js` — 49-step immutable source ledger.
- `paper3/2021-b1/super-curation.js` — exact-range binding, navigation, rewind, routes, help, bookmarks and persistence.
- `paper3/2021-b1/super-curation.css` — wide desktop rail/dock, marks, focus masks and reduced-motion parity.
- `tools/paper3/check-2021-b1-part1.mjs` — deterministic static contract gate.
- `docs/paper3/2021_B1_PART1_SOURCE_MAPPING.md` — complete human source/route ledger.
- `docs/paper3/screenshots/2021-b1-part1/` — four 1905 × 1072 wide-browser captures.

## Verification

Static checks:

- `node --check paper3/2021-b1/super-curation-data.js` — PASS.
- `node --check paper3/2021-b1/super-curation.js` — PASS.
- `node tools/paper3/check-2021-b1-part1.mjs` — PASS: 49 stable steps, 38 source units, 11 routes, required red-strike units, locked later stages, local persistence and non-animated routes.
- `node tools/paper3/verify-paper3-compliance.mjs --changed-files /private/tmp/2021-b1-part1-changed-files.txt` — PASS: revision `paper3-2021-b1-part1-20261203-v1`, four implementation files checked.

Real-browser checks at a 1920 × 1080 viewport:

- All 49 steps traversed forward with zero counter, reveal-boundary or route-state mismatches.
- All 49 steps traversed backward with zero mismatches.
- Step 49 showed all 38 source marks; direct return to step 1 showed one source mark and zero stale red strikes.
- Reload at step 1 restored `1 / 49` and one mark.
- Reload at step 25 restored `25 / 49` and 21 reached source marks.
- Reload at step 49 restored `49 / 49`, 38 marks and a disabled Next button.
- All later rail stages remained disabled.
- Spotlight on/off, bookmark creation and contextual Help input were exercised.
- All 38 exact source bindings mounted; the page recorded no new runtime error after the final reload.

Screenshots:

- `01-situation-identity.jpg` — first Situation step.
- `02-task-a-heading.jpg` — Task A heading, with earlier red strikes and current cyan mark.
- `03-task-a-source-route.jpg` — immediate Dickson Tse WhatsApp destination.
- `04-stage-1-complete.jpg` — step 49 with complete reached-state marks and spotlight off.

## Known limitations

- The exact 2021 B1 manual/reference PDFs named in the objective are unavailable, so a later visual reconciliation may be required if they are supplied.
- Help is local, deterministic contextual guidance; it is not a networked teacher or chat service.
- Part 1 intentionally does not classify source-document contents, play audio, build an evidence bank or provide writing support.

## Part 2 plan — not implemented

After the user reviews and approves Part 1, Part 2 should classify each document and note-sheet heading using only what the Boss Letter makes knowable at that point. It should preserve all reached Part 1 marks without fabricating Part 1 completion, use one page-level task stamp per task/document rather than repeated sentence stamps, keep unknown headings unclassified, and retain stable IDs so direct stage entry and Back can reconstruct the correct cumulative projection. No Part 2 code or content has been added in this release.
