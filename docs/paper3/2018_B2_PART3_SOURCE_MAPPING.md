# 2018 B2 Part 3 source mapping

Revision: `2018-b2-part3-2025-fidelity-v5`

This map connects every Stage 3 step to its 2018 source and implementation. The 2025 materials were used only for interaction, architecture and teaching-style reference. No 2025 answer, timestamp, transcript wording or decision is used here.

## Recording and transcript authority

- Original recording: `/Volumes/(Pro-G) Sam's Data/Downloads SSD/DSE/2018/18 lis.mp4`, SHA-256 `81ad6d966a5f3bdd3287d238623d8117b87bd7aef36458002ad77f74a28971b4`, duration 3096.055873 seconds.
- Podcast lesson cut: source 2680.055873–3069.655873, saved as `paper3/2018-b2/part-b-podcast.m4a`, duration 389.600 seconds, SHA-256 `113b9f9dd1100c86e0fc2a21e8e3bf368db0c571984a2b275bceb3c3aeded4a7`.
- Transcript source copy: `paper3/2018-b2/recording-transcript-source.js`, SHA-256 `6a449db4b5f177c7eb6d9bcd1fb010b4a2be3d1eacbc2e5457240f54c02577bb`.
- Alignment: the supplied Part B timestamp transcript was aligned to the actual 2018 source, converted to podcast-relative time and checked against the cut. All 20 endpoints are marked high confidence.
- No official Chinese transcript was supplied or found. The interface now includes a turn-aligned Traditional Chinese instructional translation, recorded in provenance as non-official and subordinate to the verified English source.

## Cue steps 3–22

All cue records are defined in `paper3/2018-b2/super-curation-data.js:414`; the controller resolves cue playback, pause, note and transcript transactions in `paper3/2018-b2/super-curation.js:452`–`535`.

| Step | Stable step ID | Cue ID | Replay → endpoint | Exact distinguishing quotation | Note field | Transcript target | Data location |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 3 | `2018-audio-company-company-members-final` | `2018-cue-company-members-final` | 14.10 → 49.31 | “We recently employed a new person, Sammy Tsang.” | `company` | `2018-transcript-037` | data line 415 |
| 4 | `2018-audio-company-company-hong-kong-local` | `2018-cue-company-hong-kong-local` | 48.90 → 54.21 | “Hong Kong born and bred.” | `company` | `2018-transcript-041` | data line 416 |
| 5 | `2018-audio-company-company-formed-2016` | `2018-cue-company-formed-2016` | 56.60 → 61.49 | “Two years ago, in 2016.” | `company` | `2018-transcript-044` | data line 417 |
| 6 | `2018-audio-funding-funding-production-cost` | `2018-cue-funding-production-cost` | 74.30 → 98.22 | “because producing the game can be quite expensive.” | `funding` | `2018-transcript-056` | data line 418 |
| 7 | `2018-audio-funding-funding-gamezstart-known` | `2018-cue-funding-gamezstart-known` | 98.20 → 111.94 | “Gamezstart is the most well-known funding website for board game companies.” | `funding` | `2018-transcript-059` | data line 419 |
| 8 | `2018-audio-funding-funding-gamezstart-global` | `2018-cue-funding-gamezstart-global` | 111.80 → 130.82 | “you can get money from investors from, well, basically anywhere in the world.” | `funding` | `2018-transcript-063` | data line 420 |
| 9 | `2018-audio-funding-funding-acorn-local-award` | `2018-cue-funding-acorn-local-award` | 132.50 → 159.78 | “In Hong Kong, one of the best-known of these is the Acorn Grant.” | `funding` | `2018-transcript-069` | data line 421 |
| 10 | `2018-audio-funding-funding-acorn-control-risk` | `2018-cue-funding-acorn-control-risk` | 158.60 → 179.60 | “The Acorn Grant has the reputation for being one of those.” | `funding` | `2018-transcript-074` | data line 422 |
| 11 | `2018-audio-funding-funding-independence-fit` | `2018-cue-funding-independence-fit` | 179.40 → 197.76 | “a grant like the Acorn Grant maybe isn’t your best option.” | `funding` | `2018-transcript-079` | data line 423 |
| 12 | `2018-audio-first-game-first-game-name` | `2018-cue-first-game-name` | 212.20 → 218.38 | “Our first game was called Death Kick.” | `first-game` | `2018-transcript-084` | data line 424 |
| 13 | `2018-audio-first-game-first-game-kung-fu-card` | `2018-cue-first-game-kung-fu-card` | 218.10 → 232.45 | “It’s a Kung Fu card game.” | `first-game` | `2018-transcript-088` | data line 425 |
| 14 | `2018-audio-first-game-first-game-eric-review` | `2018-cue-first-game-eric-review` | 234.50 → 239.09 | “I’ve played Death Kick, and I thought it was really good.” | `first-game` | `2018-transcript-090` | data line 426 |
| 15 | `2018-audio-latest-game-latest-game-name-zombie` | `2018-cue-latest-game-name-zombie` | 240.20 → 251.81 | “Our latest game is called Escape to Hong Kong Island, and it’s a zombie game.” | `latest-game` | `2018-transcript-093` | data line 427 |
| 16 | `2018-audio-latest-game-latest-game-hong-kong-setting` | `2018-cue-latest-game-hong-kong-setting` | 251.50 → 258.85 | “Set in Hong Kong.” | `latest-game` | `2018-transcript-095` | data line 428 |
| 17 | `2018-audio-latest-game-latest-game-route` | `2018-cue-latest-game-route` | 257.80 → 269.87 | “the players have to reach Hong Kong Island.” | `latest-game` | `2018-transcript-099` | data line 429 |
| 18 | `2018-audio-latest-game-latest-game-team-win` | `2018-cue-latest-game-team-win` | 269.30 → 291.19 | “If all your team members manage to get to Hong Kong Island, that’s it. You’ve won.” | `latest-game` | `2018-transcript-103` | data line 430 |
| 19 | `2018-audio-latest-advice-advice-target-audience` | `2018-cue-advice-target-audience` | 299.50 → 326.06 | “Young teenagers is often the trickiest age group to sell a game to.” | `latest-advice` | `2018-transcript-109` | data line 431 |
| 20 | `2018-audio-latest-advice-advice-parents-final-say` | `2018-cue-advice-parents-final-say` | 329.00 → 339.85 | “parents usually have the final say in whether the game gets bought or not.” | `latest-advice` | `2018-transcript-113` | data line 432 |
| 21 | `2018-audio-latest-advice-advice-parent-purchase-check` | `2018-cue-advice-parent-purchase-check` | 340.30 → 351.17 | “they’ll demand to see what their son or daughter has bought.” | `latest-advice` | `2018-transcript-116` | data line 433 |
| 22 | `2018-audio-latest-advice-advice-graphic-violence` | `2018-cue-advice-graphic-violence` | 351.60 → 379.88 | “Parents won’t buy, or won’t let their kids buy it.” | `latest-advice` | `2018-transcript-124` | data line 434 |

## Non-cue steps

| Step | Stable step ID | Source / target | Implementation location |
| ---: | --- | --- | --- |
| 1 | `2018-audio-note-sheet-orientation` | Data File p.3, five authentic note fields | data line 582; controller render from line 712 |
| 2 | `2018-audio-controls-introduction` | Actual 2018 audio and verified replay boundaries | data line 583; player line 238; play/replay lines 689–704 |
| 23 | `2018-transcript-review-company` | cues 1–3 / company transcript turns | data line 585; transcript targeting line 515 |
| 24 | `2018-transcript-review-funding` | cues 4–9 / funding transcript turns | data line 585; transcript targeting line 515 |
| 25 | `2018-transcript-review-first-game` | cues 10–12 / first-game transcript turns | data line 585; transcript targeting line 515 |
| 26 | `2018-transcript-review-latest-game` | cues 13–16 / latest-game transcript turns | data line 585; transcript targeting line 515 |
| 27 | `2018-transcript-review-latest-advice` | cues 17–20 / advice transcript turns | data line 585; transcript targeting line 515 |
| 28 | `2018-audio-final-note-sheet-verification` | all five note fields and 20 generated notes | data line 586; generated-note projection line 602 |
| 29 | `2018-audio-stage-complete` | Stage 3 completion only; Stage 4/5 remain locked | data line 587; stage gating line 806 |

## Architecture map

| Concern | File and location |
| --- | --- |
| Recording/transcript/cue provenance | `paper3/2018-b2/recording-provenance.json` |
| Five note fields | `paper3/2018-b2/super-curation-data.js:406` |
| Twenty auditable cues | `paper3/2018-b2/super-curation-data.js:414` |
| 103 transcript turns with stable IDs | `paper3/2018-b2/super-curation-data.js:561`–`579` |
| 103 Traditional Chinese turns | `paper3/2018-b2/super-curation-data.js:450`–`554` |
| Task A / Task C / listening / Type 6 classification | `paper3/2018-b2/super-curation-data.js:555`–`577` |
| 29 stable Stage 3 steps | `paper3/2018-b2/super-curation-data.js:581` |
| Schema-4 migration, translation preference and restoration | `paper3/2018-b2/super-curation.js:9`–`119` |
| Floating audio controls | `paper3/2018-b2/super-curation.js:238` |
| Playhead-to-cue projection and deterministic rewind | `paper3/2018-b2/super-curation.js:555`–`600` |
| Generated-note visibility | `paper3/2018-b2/super-curation.js:602`–`614` |
| Transcript reveal/active targeting | `paper3/2018-b2/super-curation.js:616`–`651` |
| Atomic cue completion | `paper3/2018-b2/super-curation.js:661`–`677` |
| Bilingual toggle and persistent display preference | `paper3/2018-b2/super-curation.js:297`–`307` |
| Task patches and Type 6 section strikes | `paper3/2018-b2/super-curation.js:249`–`291`; field decoration at lines 361–377 |
| Progressive turn reveal and red-strike state | `paper3/2018-b2/super-curation.js:616`–`651` |
| Drift-tolerant every-endpoint automatic pause | `paper3/2018-b2/super-curation.js:661`–`687` |
| Normal play versus explicit replay | `paper3/2018-b2/super-curation.js:685`–`704` |
| Previous-step playback rewind | `paper3/2018-b2/super-curation.js:859`; keyboard equivalent at line 999 |
| Seek, playback speed and audio events | `paper3/2018-b2/super-curation.js:954`–`967` |
| Stage 3 styles/non-spotlight/reduced motion | `paper3/2018-b2/super-curation.css` |

## 2025 artistic-style translation

The code-annotated 2025 reference was visually audited across its Stage 3 screenshot run (PDF pages 41–120). The 2018 interface adopts the composition and teaching grammar while keeping all 2018 evidence separate:

| 2025 visual requirement observed | 2018 implementation |
| --- | --- |
| Stable three-surface desktop studio | 448 px dark-green dock, centred authentic paper and independent right transcript; CSS visual-fidelity layer from `super-curation.css:390` |
| Compact mint recording strip | Player title, play, explicit replay, cue-marker disclosure, time, seek and speed controls at `super-curation.js:238` |
| Paper-like transcript divided by listening fields | Five stable sections built from the authentic 2018 transcript at `super-curation.js:249`–`290` |
| Legible future context, progressive answer emphasis and noise rejection | Neutral future rows; cyan Task A, rose Task C and green listening-only states; animated Type 6 red strikes at `super-curation.js:616`–`651` and `super-curation.css:421`–`460` |
| Movable and resizable transcript | Header drag, four resize handles, viewport clamping and 300×180 minimum at `super-curation.js:310`–`350` |
| Generated note belongs to the answer field | Attached note cards and task-colour variants at `super-curation.css:439`–`444` |
| Non-spotlight view remains readable | Desktop paper reservation prevents transcript overlap; no dark overlay is introduced |

No visual choice changes the 29 stable step IDs, the 20 cue IDs, their timings, the five note fields, the 103 transcript turns or the saved-state schema.

The seek projection follows Golden Manual requirements `V7-NAV-02` and `V7-TRANS-02`: fast-forwarding adds every cue whose endpoint is at or before the playhead, while rewinding hides every downstream generated note, cue pin and transcript answer mark without deleting the stable heard-cue history.
