# 2020 B2 Stage 3 cue ledger

This ledger is for the 2020 Star Pod podcast only. Times are relative to `paper3/2020-b2/part-b-podcast.m4a`, whose first sample corresponds to 394.24 seconds in the immutable 2020 Part B source recording. The player begins at 0:00 so the learner hears the greeting and context before the first answer. Each endpoint is an automatic pause and an atomic generated-note transaction; forward seeking never completes a transaction.

Recording provenance: `paper3/2020-b2/recording-provenance.json`. Source-content authority: the native 2020 Data File, the supplied 2020 clause-by-clause fact-line analysis, the aligned 2020 transcript, and the actual recording. The Golden Manual and 2025 implementation control interaction architecture only, not 2020 answers.

| Cue | Playback / replay | Endpoint | Native field | Route | Audited answer and source phrase | Rejected / superseded | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0:00 continuous; replay 0:57.35 | 1:15.75 | Mars — Oxygen | Note sheet only | `No oxygen → cannot breathe → die; space suit required`; “there is no oxygen … you can't breathe … you would die” | None | Medium-high |
| 2 | Continue 1:15.75; replay 1:30.20 | 1:45.49 | Mars — Temperature | Note sheet only | `Too cold for humans → without a space suit, freeze to death` | Do not move Mars space-suit facts into Tarkov | Medium-high |
| 3 | Continue 1:45.49; replay 1:58.90 | 2:21.33 | Mars — Dust storms | Note sheet only | `Dust storms → easy to get lost` | “dust storms” without the consequence is incomplete | Medium-high |
| 4 | Continue 2:21.33; replay 2:45.55 | 2:57.83 | Tarkov | Task A | `Tarkov has extremely severe seasons` | None | Medium-high |
| 5 | Continue 2:57.83; replay 2:57.20 | 3:17.99 | Tarkov | Task A | `Summer: oceans boil → huge amounts of steam → instant death` | None | Medium-high |
| 6 | Continue 3:17.99; replay 3:25.30 | 3:45.98 | Tarkov | Task A | `Winter: oceans freeze solid` | None | Medium-high |
| 7 | Continue 3:45.98; replay 3:45.45 | 4:15.07 | Tarkov | Task A | `Spring / autumn: pleasant; average about 25°C (like Hong Kong in November)` | None | Medium-high |
| 8 | Continue 4:15.07; replay 4:39.30 | 5:02.91 | Adventure Camp | Note sheet only | `Bring lots of sunscreen` | The burn story is supporting reason, not a separate item | Medium-high |
| 9 | Continue 5:02.91; replay 5:06.95 | 5:34.80 | Adventure Camp | Note sheet only | `Bring comfortable exercise clothes and sports shoes` | `school uniform and smart shoes` are the rejected counterexample | Medium-high |
| 10 | Continue 5:34.80; replay 5:34.50 | 6:06.52 | Adventure Camp | Note sheet only | `No mobile phones → helps children focus on activities` | None | Medium-high |
| 11 | Continue 6:06.52; replay 6:05.65 | 6:28.86 | Open Day | Task C | `Open Day: 25 April; mystery special guest Captain Trillion Choi` | `later this month` is superseded by the exact date | Medium-high |
| 12 | Continue 6:28.86; replay 6:37.65 | 7:13.70 | Open Day | Task C | `Trillion Choi: sixth female Asian astronaut to go into space` | Do not shorten away “to go into space” | Medium-high |
| 13 | Continue 7:13.70; replay 7:12.55 | 7:23.64 | Open Day | Task C | `Trillion Choi: Olympic gold medallist` | Gymnastics requires the later website cross-check and is not generated here | Medium-high |

The remaining 19.41 seconds contain the closing exchange and goodbye. They remain in the authentic lesson cut and transcript but do not create another answer transaction.

## Runtime invariants

- Exactly six native Data File page 3 note fields are used; no synthetic worksheet is created.
- Generated notes are visually and structurally separate from learner-authored textarea content.
- Replaying a completed cue pauses again at the same endpoint and never duplicates its note.
- A large forward seek shows no future marks, notes, or completion. Play resumes from `completedThrough`.
- A backward seek removes future generated notes, transcript reveals, cue completion and review completion while preserving learner text exactly.
- English rejection ink is applied only to transcript copy, never to speaker labels, Chinese text, or a whole row.
- Stage 3 completes only after all 13 real-audio cues and six transcript-review steps. Stages 4 and 5 remain locked.

## Part 4 continuation plan

Stage 4 should keep these six field IDs and the same A / C / note-only routes, then reconcile them sentence by sentence against the native Data File. It must add no new recording facts, must preserve the Stage 3 state tuple, and must keep Stage 5 locked until every Data File review step has been completed.
