# 2015 B2 Super Curation — Stage 3 source mapping

Implementation version: `2015-b2-stage3-v2`  
Primary implementation: `super-curation-stage3-data.js` (`cues`, `transcript`) and `super-curation-stage3-runtime.js` (`completeCue`, `catchBoundary`, `projectNotes`, `updateTranscript`).  
Audio: `2015-part-b-conference.mp3`, 443.115102 seconds, SHA-256 `3546c604c4d838e576047aaedfaa24bda48743081a8b22847dc61418513dd0fa`.

`replayStart` is the previous cue endpoint. This makes the 19 listening intervals continuous; `sourceStart` isolates the answer phrase and `sourceEnd` is the verified automatic-pause boundary.

All 54 transcript rows were realigned to word-level timestamps from the 44.1 kHz replacement recording. Manual seeks and restored playheads now derive the active cue, transcript row, note field and step selector from the same audio time. A one-time audio-revision migration reopens an existing learner at the selected cue's `replayStart` instead of retaining a stale playhead from an older media file.

| # | Cue ID | replayStart → sourceStart → endpoint | Exact audible quote | Field / task | Transcript target | Implementation record |
|---:|---|---|---|---|---|---|
| 1 | `video-song` | 0.00 → 35.33 → 43.27 | “Around the World with You” | video / B | `tr-008` | `cues[0]` |
| 2 | `performance-date` | 43.27 → 71.09 → 77.53 | “the 18th of May” | performance | `tr-012` | `cues[1]` |
| 3 | `performance-time` | 77.53 → 100.59 → 103.49 | “the performance is at 2:30 pm” | performance | `tr-015` | `cues[2]` |
| 4 | `performance-practice` | 103.49 → 104.05 → 110.13 | “practise from 10 am until lunch time” | performance | `tr-015` | `cues[3]` |
| 5 | `performance-song` | 110.13 → 124.51 → 135.21 | “Look at Me” | performance | `tr-017` | `cues[4]` |
| 6 | `video-concept` | 135.21 → 157.97 → 163.65 | “famous landmarks around the world” | video / B | `tr-021` | `cues[5]` |
| 7 | `video-location` | 163.65 → 183.91 → 187.99 | “The Peak Sky Deck” | video / B | `tr-025` | `cues[6]` |
| 8 | `video-quiet` | 187.99 → 212.83 → 221.37 | “only use a small CD player” | video / B | `tr-029` | `cues[7]` |
| 9 | `interview-approved` | 221.37 → 241.75 → 244.71 | “I’ve agreed to it” | interviews | `tr-033` | `cues[8]` |
| 10 | `interview-love-lives` | 244.71 → 263.49 → 270.17 | “strictly no questions about the love lives” | interviews | `tr-035` | `cues[9]` |
| 11 | `interview-hotel` | 270.17 → 272.03 → 282.25 | “all interviews must take place in the hotel” | interviews | `tr-035` | `cues[10]` |
| 12 | `merchandise-quantity` | 282.25 → 303.63 → 312.91 | “at least 20,000 of each item” | merchandise / A | `tr-037` | `cues[11]` |
| 13 | `merchandise-deadline` | 312.91 → 312.91 → 317.89 | “ready by the beginning of May” | merchandise / A | `tr-037` | `cues[12]` |
| 14 | `merchandise-shirts` | 317.89 → 342.79 → 349.07 | “just go for T-shirts” | merchandise / A | `tr-041` | `cues[13]` |
| 15 | `merchandise-tattoos` | 349.07 → 395.13 → 401.13 | “we can go with them” | merchandise / A | `tr-046` | `cues[14]` |
| 16 | `merchandise-flags` | 401.13 → 401.71 → 403.57 | “souvenir flags” | merchandise / A | `tr-047` | `cues[15]` |
| 17 | `merchandise-flag-design` | 403.57 → 407.63 → 418.07 | “Bubblegum name on a Hong Kong flag” | merchandise / A | `tr-050` | `cues[16]` |
| 18 | `merchandise-myface` | 418.07 → 419.39 → 426.21 | “suggestions fans made on the MyFace page” | merchandise / A | `tr-050` | `cues[17]` |
| 19 | `end` | 426.21 → 441.51 → 442.17 | “See you later Malcolm” | completion check | `tr-054` | `cues[18]` |

## Cue-to-field result

- Performance: cues 2–5.
- Music video (Task B): cues 1 and 6–8.
- Interview rules: cues 9–11.
- Merchandise (Task A): cues 12–18.
- Cue 19 confirms the end of the recording and unlocks the explicit transcript-review action; it writes no note.

## Corrections and superseded information

| Topic | Rejected or provisional information | Final usable information |
|---|---|---|
| Dates | 19 May treated as the performance date | Atlantic Plaza is Monday 18 May; 19 May is the video shoot |
| Performance time | 10 am treated as the performance time | Performance 2:30 pm; practice 10 am until lunch |
| Song order | Earlier song-list state | “Look at Me” is sixth and final after Malcolm changes his mind |
| Clothing | Caps, T-shirts and hoodies | T-shirts only; caps and hoodies are rejected |
| Temporary tattoos | Malcolm’s initial blanket rejection based on allergy reports | Allowed only from trusted Ultimatum Products after the illegal-copy cause is corrected |
| Flags | Interesting but provisional suggestion | Hong Kong flags carrying the Bubblegum name are approved |
| Merchandise source route | General fan preference alone | Check the Bubblegum MyFace suggestions as an explicit source route |

Noise and rejected transcript rows use a red strike through the English utterance only. Speaker labels and Chinese translations are never struck.
