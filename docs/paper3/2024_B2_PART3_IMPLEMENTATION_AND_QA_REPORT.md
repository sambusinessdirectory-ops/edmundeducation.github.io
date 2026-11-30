# 2024 B2 Part 3 implementation and QA report

## Decision

Stage 3 is implemented and stops before Stage 4. It contains **153 stable steps**: two orientation/control steps, 17 cue transactions, 132 sentence-review steps derived from 53 authentic speaker turns, one final verification step, and one completion step. Stage 2 no longer contains the invented A/B/C classification quiz, and neither Stage 2 nor an unheard Stage 3 cue blocks Next.

## Teaching flow

1. Read the six real note-sheet fields and distinguish B1 listening notes from B2 Tasks A–C.
2. Learn the difference between normal Play and explicit Cue Replay.
3. Hear 17 continuous transactions. Sixteen stop at answer endpoints and generate a concise note; the seventeenth verifies the meeting end.
4. See why `main entrance`, `7:30am`, and `outlying islands` are rejected, and why the $500 prize is accepted only after confirmation.
5. Review 132 sentence-level transcript steps with stable turn/sentence IDs.
6. Verify all six note fields and complete Stage 3 without opening Stages 4–5.

## Implemented interface and behavior

- Five-stage rail; Stages 1–3 can be entered directly, Stages 4–5 remain unavailable.
- Fixed left dock with free Previous/Next, searchable step picker, bookmarks, counters, help, and per-stage spotlight preference.
- One floating player with Play/Pause, cue replay, progress slider, endpoint pins, current time/duration, and 0.75×/1×/1.25×/1.5×/2× speed.
- Draggable, resizable bilingual transcript with free scrolling, optional follow mode, stable English sentence targets, and 53 separately rendered professional Traditional Chinese turn translations behind a persistent `中文對照` control.
- Six generated-note surfaces placed after, not inside, the learner’s editable textareas.
- Automatic endpoint pause records a heard cue, creates only the mapped note, focuses its note field, reveals the matching transcript evidence, and preserves learner text.
- Seeking projects the crossed timeline in both directions: forward seek materialises every crossed note, task colour and rejection stroke exactly once; backward seek removes all later generated/revealed state while preserving learner text.
- Normal Play resolves the earliest unheard endpoint from media time, independent of the teaching card on screen. The cue matrix therefore leaves each just-completed card open while testing the next stop.
- Playback position, speed, pins, transcript follow, cue state, bookmarks, current step, completion, and per-stage spotlight preference persist. Re-entry never autoplays.
- Completing the final step keeps Stage 3 active, sets a consistent 153/153 completion count, and leaves Stages 4–5 closed.

## Recording provenance

The original full Paper 3 recording remains the timing authority: 57:38.403, with the Part B meeting beginning at 48:54.992. The delivered player asset now comes from the cleaner user-supplied `2024 Just Podcast.mp4` (44.1 kHz stereo, 128 kbps source). Cross-correlation showed that this source leads the verified timeline by a constant 0.420 seconds with no measurable drift, so the export adds a 0.420-second alignment pad and trims at 8:15.879. The result is 44.1 kHz stereo at about 162 kbps while all cue endpoints remain unchanged. Hashes and processing are recorded in `paper3/2024-b2/recording-provenance.json` and the cue ledger.

## Files created

- `paper3/2024-b2/part-b-meeting.m4a`
- `paper3/2024-b2/recording-provenance.json`
- `paper3/2024-b2/super-curation-stage3-data.js`
- `tools/test-2024-b2-super-curation-part3.mjs`
- `tools/test-2024-b2-super-curation-part3-browser.cjs`
- `docs/paper3/2024_B2_PART3_CUE_LEDGER.md`
- `docs/paper3/2024_B2_PART3_SOURCE_MAPPING.md`
- `docs/paper3/2024_B2_PART3_IMPLEMENTATION_AND_QA_REPORT.md`
- `work/2024-b2-part3-artifacts/*.png`

## Files modified

- `paper3/2024-b2/index.html`: Stage 3 data/controller boot order and cache version.
- `paper3/2024-b2/super-curation.js`: additive schema 4 state, player, transcript, cue transactions, restoration, free navigation, and Stage 3 completion.
- `paper3/2024-b2/super-curation.css`: wide Stage 3 player/transcript/note/stamp layout, spotlight/non-spotlight, responsive, print, and reduced-motion styles.
- `tools/test-2024-b2-super-curation-browser.cjs`: Part 1 regression recognizes separately authorized Stage 3.
- `tools/test-2024-b2-super-curation-part2.mjs` and `tools/test-2024-b2-super-curation-part2-browser.cjs`: Part 2 regression verifies free navigation and the Stage 3 handoff.
- `docs/paper3/PAPER3_COMPLIANCE_REPORT.md` and `tools/paper3/paper3-compliance.json`: release evidence and current hashes.

## Twenty required test cases

| # | Case | Result / evidence |
| ---: | --- | --- |
| 1 | Fresh Stage 3 entry after Stage 2 | Pass; direct entry also works; `01-stage3-entry.png` |
| 2 | Every cue at normal speed | Pass; all 17/17 cue endpoints exercised against the authentic audio in Chromium |
| 3 | Supported playback speeds | Pass; full 17-cue matrix at 0.75×, 1×, 1.25×, 1.5× and 2×: 85/85 endpoint stops; 2× persistence also exercised |
| 4 | Pause immediately before answer | Pass; boundary test starts 0.18 s before endpoint and stops once at 0:43.600 |
| 5 | Resume after manual pause | Pass; normal Play resumes current time and never seeks backward |
| 6 | Replay a completed cue | Pass; explicit replay alone seeks to `playbackStart` |
| 7 | Seek backward and forward | Pass; forward seek projects all crossed notes/marks; backward seek removes all later projected state; learner text remains intact |
| 8 | Repeated Play and Replay | Pass; a single RAF monitor is cancelled/replaced; one note per cue ID |
| 9 | Previous during playback | Pass; render pauses audio; Previous remains enabled |
| 10 | Next after cue completion | Pass; Next remains enabled before and after completion |
| 11 | Reload first/middle/final cue | Pass; stable cue/step IDs, time, speed, heard/generated arrays restore without autoplay |
| 12 | Transcript manual scrolling | Pass; wheel/touch disables follow rather than fighting the learner |
| 13 | Transcript automatic targeting | Pass; explicit sentence step adds one visible current target; `04-transcript-review.png` |
| 14 | English/Chinese switching | Pass; 53 aligned Traditional Chinese turn lines toggle independently, persist on reload, and remain free of English rejection ink |
| 15 | Spotlight on/off | Pass; `01b-stage3-spotlight-enabled.png` and `01-stage3-entry.png` |
| 16 | Wide desktop | Pass at 1728×1117 across all seven screenshots |
| 17 | Recording end | Pass; cue 17 ends at 495.879 and hands off to transcript review |
| 18 | Browser console/audio events | Pass; zero page errors in Part 3 Chromium regression |
| 19 | Parts 1 and 2 regression | Pass; both static suites and both full browser suites pass |
| 20 | Stages 4 and 5 remain closed | Pass before and after Stage 3 completion; `06-stage3-complete.png` |

The separate static suite reports **23/23** named source/state cases. The browser suite additionally checks the exact reported regressions: no `Not A–C` option, no classification/reveal control, unblocked Next, cue 3 stopping while cue 2 remains on screen, forward/backward projection, all 132 transcript marks, and bilingual rejection-line separation.

The dedicated cue-matrix browser suite reports **85/85** successful automatic endpoint stops (17 cues × 5 supported speeds), without pressing Next between cues, with endpoint drift below 0.12 seconds and zero page errors.

## Screenshot set

- `01-stage3-entry.png`: first step, floating player, generated-note placeholders, transcript, and non-spotlight view.
- `01b-stage3-spotlight-enabled.png`: representative spotlight mode.
- `02-first-cue-committed.png`: automatic pause, generated note, focused field, and transcript evidence.
- `03-rewind-and-free-navigation.png`: active cue before playback after deterministic rewind; learner note preserved.
- `04-transcript-review.png`: sentence-level transcript review and stable current target.
- `05-stage3-final-step.png`: final step before completion.
- `06-stage3-complete.png`: Stage 3 complete; Stages 4–5 still unavailable.

`02-first-cue-committed.png` also records the bilingual view: English annotations and red strokes stay on the English span while the Traditional Chinese line and speaker label remain clear.

## Timing uncertainties and browser limitations

- Answer endpoints are high-confidence verified boundaries on the actual audio cut.
- The 53 speaker-turn spans come from local word alignment plus manual checking. The 132 sentence-review spans are proportionally interpolated within their verified turn, so they are medium-confidence navigation targets rather than word-perfect subtitle timings.
- Headless Chromium and the in-app browser both load and seek the AAC M4A. Autoplay remains intentionally disabled; browser media policy may require the learner’s first Play click.
- The English transcript remains the source authority. The Traditional Chinese line-by-line teaching translation is explicitly non-official and is kept in a separate element so it cannot inherit English evidence colour or rejection ink.

## Verified corrections to Parts 1–2

No stable Part 1 or Part 2 step IDs were rewritten. Two verified integration corrections were necessary:

1. Storage migration now accepts schemas 1, 2, and 3 before upgrading to additive schema 4.
2. Stage 2’s invented A/B/C checkbox quiz, `Not A–C` option, reveal control, and Next gating are absent. Its authored walkthrough remains, and its final step hands off to Stage 3.

## Concise Part 4 plan (not implemented)

After approval, audit every 2024 Data File / Fact File sentence against the task contract, create a stable evidence ledger with source line, task, usable/rejected status, and chronology, then implement sentence-level evidence extraction with the same free navigation, reversible projection, source fidelity, and independent regression/compliance gates. No Part 4 code or answers are included in this change.
