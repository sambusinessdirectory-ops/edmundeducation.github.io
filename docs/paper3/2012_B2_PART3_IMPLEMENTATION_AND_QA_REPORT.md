# 2012 B2 Super Curation — Stage 3 Implementation and QA

Revision: `2012-b2-stage3-v2`
Implemented: **Stage 3 only in this revision**
Sequence: **37 freely selectable steps**
Recording: **56 bilingual turns, 26 answer cues and 1 recording-close cue**

## Teaching flow

Students first inspect the six authentic Data File p.3 note fields and learn the player. The exact local 2012 Part B recording then plays continuously and pauses at audited answer boundaries. Each pause reveals one adjacent generated note without overwriting learner-entered text. Six field-level transcript reviews follow, then a preservation/qualification check and an honest Stage 3 completion step.

Task routing is deliberately conservative: Body language = B, Communication barriers = A, Practical difficulties = C. Fun Day details, Lionel Chan and the book remain `? · 未指定任務`. This fixes the earlier incorrect implication that Lionel Chan’s book was A/B/C content.

## Architecture

- `super-curation-stage3-data.js` owns all 2012-specific turns, cues, notes, translations, field routes and stable step IDs.
- `super-curation-stage3.js` owns one player, one transcript, one cue scheduler and one saved-state projection (`2012-stage3-continuous-single-owner`).
- The pre-existing six `textarea` elements remain the only learner-editable note fields. Generated notes are separate DOM siblings.
- Stages 1, 2 and 3 and every step within them are freely selectable. Stages 4–5 remain unimplemented and disabled.
- Stage 3 closes only the earlier teaching shells. All Stage 1 phrase marks and A/B/C paragraph labels are projected onto their original source text, and all 14 Stage 2 heading classifications are shown using a saved learner revision where present or the paper-derived initial classification otherwise. The completion counters remain honest and independent from this reveal-all teaching layer.
- The permanent 8766 runtime performs a one-time, origin-validated recovery of a strictly more complete Stage 1 slot from the former 8772 local origin. It copies only Stage 1-owned progress/marks, unions bookmarks and preserves all newer Stage 2/3 state.
- All 56 transcript turns are readable immediately. Generated notes follow the audio timeline rather than the teaching-step selector: fast-forwarding reveals every passed cue, while rewinding removes notes after the new position and preserves learner text.
- The transcript contains 28 independently sourced 2012 content marks. Exact A phrases use cyan, B phrases yellow, C phrases pink and unassigned listening information green. All remaining English text stays readable and gains an animated red pen strike only after playback reaches it.
- The audio player is fixed directly below the five-stage rail (8px offset), between the teaching dock and transcript. The untouched transcript window begins 10px below the player.
- Reload restores the stable step ID, heard cues, reviews, transcript state, playback rate and current time; it never autoplays.
- Spotlight on/off, bookmark, help draft, keyboard operation and reduced motion are retained.
- The MP3 is loaded lazily only after Stage 3 is opened, then played from a local Blob URL for deterministic random access.

## Verification results

Automated browser coverage passed for:

- all 37 steps forward and in reverse;
- all 27 cue pauses using the real MP3 at 11 speeds (0.5× through 3×);
- six authentic note fields and preservation of learner text;
- 56 speaker-labelled English/Traditional Chinese transcript turns;
- complete transcript reveal, fast-forward note projection and rewind note removal;
- 28 exact content marks, 47 non-content strike ranges, forward annotation projection and backward removal;
- audio-player top placement and default transcript clearance;
- reload at beginning, middle and final states without autoplay;
- spotlight enabled and disabled;
- free selection of Stages 1–3 and correct disabling of Stages 4–5;
- all 14 confirmed Stage 2 labels retained in Stage 3, restored after reload, hidden in Stage 1 and restored on Stage 3 re-entry;
- fresh direct Stage 3 entry with `0/67` and `0/14` retained honest counters while showing all 65 Stage 1 phrase marks, all three A/B/C paragraph labels and all 14 Stage 2 heading classifications; reload preserved the complete teaching layers;
- real-profile migration from 8772 Stage 1 67/67 into 8766 while preserving Stage 2 14/14 and current Stage 3 work; Firefox reload retained both earlier-stage counters and their cumulative source annotations;
- Stage 1 and Stage 2 regression suites after Stage 3 integration.

Syntax checks passed for the Stage 2 loader, Stage 3 data and Stage 3 controller. The Paper 3 compliance verifier is run against the changed-file ledger before handoff.

## Screenshots

Wide desktop captures are stored in the task `outputs` directory:

- `2012-b2-stage3-01-first-step-wide.png`
- `2012-b2-stage3-02-first-cue-wide.png`
- `2012-b2-stage3-03-body-language-middle-wide.png`
- `2012-b2-stage3-04-task-a-route-wide.png`
- `2012-b2-stage3-05-book-question-mark-wide.png`
- `2012-b2-stage3-06-final-wide.png`
- `2012-b2-stage3-07-phrase-highlights-and-strikes-wide.png`
- `2012-b2-stage3-08-task-c-highlights-and-strikes-wide.png`
- `2012-b2-stage3-09-stage2-labels-preserved-wide.png`

## Reference audit

The exact 157-page `2025 DSE Paper 3 B2 Super Curation - Stage 3 - No Spotlight - Code Annotated.pdf` was located under `Desktop/Super Curation Reference`, rendered in full, and checked against the implementation. Its interaction rules—full transcript visibility, progressive phrase annotations, reversible red pen strokes, and the player below the stage rail—were reproduced as reusable behavior only. Every phrase classification and timestamp remains independently derived from the 2012 recording.

## Known limitation

The six screenshots are wide-desktop reduced-motion acceptance captures, so they show the completed visual state of a pen stroke rather than the live 0.85-second drawing motion. The normal-motion browser check verified that the red line progresses from 0% to 100%; reduced-motion correctly skips the transition.

## Stage 4 plan — not implemented

After approval, Stage 4 should read the original Data File sources in source order, preserve the same A/B/C/? routing contract, connect each recording-derived note only when the source explicitly supports it, and avoid revealing any writing-stage synthesis. It should extend the existing versioned state without changing the Stage 3 sequence IDs.
