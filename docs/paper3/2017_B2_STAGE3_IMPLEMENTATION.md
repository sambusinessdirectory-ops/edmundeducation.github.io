# 2017 B2 Stage 3 implementation and acceptance record

## Teaching flow and exact scope

Stage 3 contains **20 stable steps**: two orientation/control steps, **16 guided audio cues**, one four-field verification step and one completion step. The 92 transcript rows remain in the floating transcript as a bilingual reference and are deliberately **not** separate guided steps. It uses the four authentic page-3 note fields. It does not extract Data File evidence or begin writing.

Normal Play resumes the current position. Cue Replay starts at the cue-specific replay margin and stops at the audited endpoint. Reaching an endpoint focuses the authentic field, projects the generated note without overwriting learner text, explains the decision in Traditional Chinese and preserves the English transcript target. Completion requires all 20 guided steps; it stops at Stage 3.

## Recording and transcript provenance

- Local recording: `paper3/2017-b2/part-b-recording.mp3`
- Full MP3: **908.927710 s**, mono, 44.1 kHz, approximately 96 kbps
- Guided programme: **413.21–878.57 s** (**465.36 s / 7:45.36**)
- Audio SHA-256: `3ff30f329e83b04488bab941d485be6c6387446ed11867fba861f6e7f105d213`
- Existing English transcript: `recording-transcript-source.js`, SHA-256 `7b00b1424639e1f4d0bfccec9635514d5beb8e38b1bf6ac0e230d89cc456dda9`
- Timing method: existing website Part B segment alignment was checked against the supplied MP3; each automatic stop uses the aligned answer-segment endpoint with event-drift tolerance.
- All **92 aligned English rows** now have a contextual Traditional Chinese learner translation. It is an instructional translation authored on 2026-11-22, not an official HKEAA transcript; the timestamped English source remains authoritative.

## Authentic note-sheet fields

- `3-1` — **Facts about the Jade Islands** (listening-only) — `#notes-2017-jade-facts`
- `3-2` — **Problems with the Jade Islands** (listening-only) — `#notes-2017-jade-problems`
- `3-3` — **Golden Flower Adventure Mall** (Task A) — `#notes-2017-mall`
- `3-4` — **Issues concerning Golden Flower Island** (Task B) — `#notes-2017-island`

Task C has no recording cue. Jade Islands facts/problems remain listening-only notes.

## Complete cue ledger

All times below are absolute seconds in the original MP3. `playbackStart` intervals are continuous; `replayStart` may overlap the previous interval to provide listening context.

| # | Stable cue ID | Playback interval start | Answer interval / endpoint | Replay start | Speaker | Distinguishing quotation | Page 3 field | Generated note | Task | Final? | Rejected/corrected | Transcript target | Confidence |
| ---: | --- | ---: | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `2017-cue-jade-completed-four-years` | 413.21 | 458.06–472.64 | 454.00 | Norman | It’s taken us only four years to finish it. | 3-1 · Facts about the Jade Islands | Completed in four years | Listening only | Yes |  | `2017-partb-segment-023` | high |
| 2 | `2017-cue-jade-population-survey` | 472.64 | 478.38–492.36 | 474.00 | Norman | There are now 6,000 people on Jade Islands … according to a recent survey. | 3-1 · Facts about the Jade Islands | 6,000 residents; recent survey says they are very happy | Listening only | Yes |  | `2017-partb-segment-026` | high |
| 3 | `2017-cue-jade-beach-litter` | 492.36 | 492.36–503.82 | 488.00 | Ann / Norman | I heard about the beaches and litter. | 3-2 · Problems with the Jade Islands | Problem: litter on the beaches | Listening only | Yes |  | `2017-partb-segment-028` | high |
| 4 | `2017-cue-jade-litter-cause` | 503.82 | 512.65–535.54 | 509.00 | Norman / Ann | When it rains, the litter washes into the sea and then later it ends up on the beaches. | 3-2 · Problems with the Jade Islands | Cause: rain washes litter into the sea, then onto beaches | Listening only | Yes |  | `2017-partb-segment-034` | high |
| 5 | `2017-cue-mall-waterfall-forty-metres` | 535.54 | 558.34–575.67 | 554.00 | Norman | this will include a 40-meter waterfall | 3-3 · Golden Flower Adventure Mall | Original plan: 40-metre waterfall | Task A | No / provisional |  | `2017-partb-segment-040` | high |
| 6 | `2017-cue-mall-uk-clouds-power-failure` | 575.67 | 604.21–619.49 | 600.00 | Ann | the waterfall caused clouds to form … interfered with the electricity supply … caused a power failure | 3-3 · Golden Flower Adventure Mall | UK precedent: waterfall caused indoor clouds, disrupted electricity and caused a power failure | Task A | Yes |  | `2017-partb-segment-047` | high |
| 7 | `2017-cue-mall-learned-prevention` | 619.49 | 647.84–663.58 | 644.00 | Norman | we learned from what happened … so that it will not happen again | 3-3 · Golden Flower Adventure Mall | DPP says it learnt from the UK project and will prevent a repeat | Task A | No / provisional |  | `2017-partb-segment-056` | high |
| 8 | `2017-cue-jade-safe-for-children` | 663.58 | 673.12–678.78 | 669.00 | Norman | It is a very safe place for children | 3-1 · Facts about the Jade Islands | Very safe place for children | Listening only | Yes |  | `2017-partb-segment-059` | high |
| 9 | `2017-cue-jade-underground-pedestrian` | 678.78 | 679.64–709.96 | 676.00 | Norman / Charlie | All road and rail links are underground … streets … for pedestrians. No traffic at all. | 3-1 · Facts about the Jade Islands | Road and rail links underground; pedestrian streets with no traffic, so children can play safely | Listening only | Yes |  | `2017-partb-segment-065` | high |
| 10 | `2017-cue-island-protect-orchids-butterflies` | 709.96 | 738.38–744.94 | 734.00 | Norman | we are going to protect the orchids and the butterflies on the island | 3-4 · Issues concerning Golden Flower Island | Protect the orchids and butterflies | Task B | Yes |  | `2017-partb-segment-074` | high |
| 11 | `2017-cue-island-environmental-consultants` | 744.94 | 751.28–757.22 | 747.00 | Norman | we employed a firm of environmental consultants … following their recommendations | 3-4 · Issues concerning Golden Flower Island | Employed environmental consultants; will follow their recommendations | Task B | Yes |  | `2017-partb-segment-077` | high |
| 12 | `2017-cue-island-nature-park-seventy-percent` | 757.22 | 764.18–790.70 | 760.00 | Norman | 50%, no, let’s commit to keeping 70% of the island as a nature park | 3-4 · Issues concerning Golden Flower Island | Final: keep 70% of the island as a nature park (not 50%) | Task B | Yes | Consultants proposed 50% as a protected area / nature park | `2017-partb-segment-083` | high |
| 13 | `2017-cue-island-vegetation-wall` | 790.70 | 797.00–813.40 | 794.00 | Norman / Charlie | a wall of vegetation … trees and other plants … keep out noise and light pollution | 3-4 · Issues concerning Golden Flower Island | Wall of vegetation (trees/plants) to block noise and light pollution | Task B | Yes | Charlie misheard “vegetation” as “vegetables” | `2017-partb-segment-089` | high |
| 14 | `2017-cue-island-wall-position-butterflies` | 813.40 | 827.03–843.61 | 823.00 | Norman / Ann | between the shopping mall and the nature park … so that the butterflies are not disturbed | 3-4 · Issues concerning Golden Flower Island | Vegetation wall between mall and nature park so butterflies are not disturbed | Task B | Yes |  | `2017-partb-segment-096` | high |
| 15 | `2017-cue-island-no-vehicles-walking-paths` | 843.61 | 844.49–859.09 | 841.00 | Norman | no vehicles and roads … no buses, no cars, no trains, just beautiful paths to walk on | 3-4 · Issues concerning Golden Flower Island | No vehicles or roads; walking paths only (no buses, cars or trains) | Task B | Yes |  | `2017-partb-segment-099` | high |
| 16 | `2017-cue-recording-complete` | 859.09 | 870.63–878.57 | 867.00 | Charlie | that’s the end of the show for today | — | — | Listening only | Yes |  | `2017-partb-segment-104` | high |

## Correction and rejected-information audit

| Branch | Keep | Reject / defer | Teaching decision |
| --- | --- | --- | --- |
| Nature park | 70% final commitment | Consultants' earlier 50% proposal | Listen beyond the first number; Norman explicitly replaces it. |
| Vegetation wall | vegetation = trees/plants | Charlie's “vegetables” mishearing | Preserve the corrected technical term and its noise/light function. |
| Golden Flower transport | no vehicles or roads; walking paths only | Jade Islands' underground road/rail arrangement | Similar traffic topics belong to different developments and fields. |
| Mall waterfall | original plan: 40 metres | Any later 30-metre redesign detail | Stage 3 records the recording only; later document correction belongs to Stage 4. |
| UK precedent | clouds → electricity disruption → power failure | vague “there was a problem” | Keep the complete causal chain. |
| Prevention promise | DPP says it learnt and will avoid a repeat | invented technical fix | The recording provides no method; do not import later Data File evidence. |

## State and accessibility

- Saved-state schema 3 persists stable step ID, completed/visited work, heard cue IDs, generated and learner notes, bilingual transcript display, bookmarks, spotlight, cue pins, playback rate and audio currentTime.
- Re-entry never autoplays. Timeline, Cue Replay and cue-pin rewinds remove future heard cues and generated notes. Forward seeking immediately reconciles every passed cue and restores the corresponding authentic note-field entries.
- Pause invalidates any outstanding browser play request, so a delayed media promise/event cannot restart playback after the learner has paused.
- Play, pause, replay, Previous, Next, speed, timeline, pins, bookmarks and transcript rows are keyboard-accessible.
- Live status text announces play/pause and cue stops without relying on colour. Reduced-motion mode removes typing/scroll animation.
- Spotlight and non-spotlight modes are both usable; non-spotlight has no dark mask.

## Acceptance evidence (2026-11-22)

- Browser matrix: all 16 cue endpoints passed at **0.75×, 1×, 1.25×, 1.5×, 1.75× and 2×**. Local startup-buffer observations were repeated after `readyState=4`; every repeat stopped at the exact endpoint and produced no console warning/error.
- End-to-end: **20/20** completed, 16/16 cues heard; reload restored the final step at 878.57 s, paused.
- Reload: first (Cue 1), middle (Cue 8) and final (Cue 16) restored by stable ID with the correct endpoint and no autoplay.
- Interaction: manual pause held position across delayed media events; Normal Play resumed forward; Cue Replay and cue-pin rewind both removed downstream cue state and notes; Previous during Cue 2 rewound Cue 1 and removed its future note; Next stayed gated until the active cue was heard.
- Transcript: all 92 English rows have line-matched Traditional Chinese; the comparison toggle preserves English, speaker separation and learner-controlled scrolling. Cue highlight and rejection ink apply to English text only, never the Chinese comparison line.
- Direct navigation: Parts 1 (44 steps), 2 (16 steps) and 3 (20 steps) remain directly accessible. Parts 1 and 2 retained their positions and controls.
- Terminal boundary: Stage 3 completion remained in Stage 3; Stages 4 and 5 stayed disabled/unimplemented.
- Localhost server: permanent LaunchAgent returns `206 Partial Content` and `Accept-Ranges: bytes`, so MP3 cue seeking works.
- Static audit: `node tools/paper3/check-2017-b2-stage3.mjs` passes; controller/data syntax checks pass; compliance verifier is recorded in the compliance report.

## Screenshot evidence captured

Wide-desktop browser captures were visually inspected for: first step and floating controls; forward seek with restored notes; both persistent listening-only heading strikes; bilingual transcript view; English-only rejection ink; representative non-spotlight mode; and final 20/20 completion.

## Known limitations / timing uncertainty

- Cue confidence is **high**, based on the existing timestamped transcript plus actual MP3 playback. The alignment is segment-level rather than word-level; replay margins therefore begin several seconds before the target phrase.
- Traditional Chinese is a professionally authored contextual learning translation aligned row by row to the supplied English transcript; in any discrepancy, use the English recording and transcript as authoritative.
- A cold localhost media request may briefly buffer after an aggressive programmatic seek. The production controller waits for real media progress and does not falsely mark the cue; normal learner playback is unaffected.
- Browser progress is local to that browser profile and is not a submission or grade.

## Concise Part 4 plan (not implemented)

After user approval, Stage 4 should audit the 2017 Data File/Fact File sentence by sentence, preserve the Stage 2 classifications and Stage 3 notes, map evidence to Tasks A/B/C with stable IDs, resolve provisional recording items such as the waterfall design only from authoritative 2017 documents, add reversible saved projections and stop before model writing. No Part 4 work was started here.
