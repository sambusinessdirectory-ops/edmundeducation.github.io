# 2014 B1 · Pet Club listening

[Open the local lesson](http://127.0.0.1:8914/paper3/2014-b1/?curation=1&stage=3)

Start at 0:00 on the original DF 3 worksheet. Play to each pause, check the marked words and note, then continue. Dragging the timeline reconstructs the notes at that time. The final interval closes the programme. Sentence review is optional and leaves the audio count at 21. Earlier saved choices and positions remain independent.

DF 4 directs the introductory webpage and reply letter to the recording. The Task 5 FAQ on printed page 30 needs the definition, examples and motives. The reply on page 31 needs the housing constraint and the alternative pet. Some snakes being legal does not establish safety or a named species. Task 7 concerns virtual pets. Nurse training and rehoming are listening material only. A red line on a heading excludes it from writing. In the transcript red crosses filler only. Green-grey marks retain worksheet points.

## Source map

The shared 2014 Part B MP3 has SHA-256 `a9250b858e1f87df4a30d2de594e0330d560a7eb8d19352ea234acef10b2b3b5`. Media seconds 404.74–849.81 span 7:25.07. The bilingual turns and timing come from the corrected 2014 B2 transcript. B1 has its own span decisions. The IDs below are in `paper3/2014-b1/super-curation-stage3-data.js`. Each field identifies a native textarea by its data-note attribute. The intervals include all intervening speech.

| Cue | Play from | Source | Stop | Turns | DF 3 | Use |
|---|---:|---:|---:|---|---|---|
| 2014-b1-cue-01-definition | 0:00.00 | 0:55.15 | 1:12.24 | 18, 19, 20 | 3-1 | A |
| 2014-b1-cue-02-unusual | 1:12.24 | 1:37.46 | 1:44.76 | 25 | 3-2 | A |
| 2014-b1-cue-03-impress | 1:44.76 | 1:45.24 | 1:53.04 | 26 | 3-2 | A |
| 2014-b1-cue-04-learn | 1:53.04 | 1:57.20 | 2:04.94 | 28 | 3-2 | A |
| 2014-b1-cue-05-wolf-spider | 2:04.94 | 2:21.48 | 2:25.92 | 31 | 3-3 | A |
| 2014-b1-cue-06-small-pigs | 2:25.92 | 2:35.83 | 2:40.61 | 34 | 3-3 | A |
| 2014-b1-cue-07-frogs-turtles | 2:40.61 | 2:41.43 | 2:45.43 | 35 | 3-3 | A |
| 2014-b1-cue-08-beautiful | 2:45.43 | 2:52.51 | 3:00.09 | 37 | 3-2 | A |
| 2014-b1-cue-09-sugar-gliders | 3:00.09 | 3:07.97 | 3:31.99 | 39, 40, 41, 42, 43 | 3-3 | A + B |
| 2014-b1-cue-10-snakes-legal | 3:31.99 | 4:02.87 | 4:11.25 | 50 | 3-4 | B |
| 2014-b1-cue-11-snake-feeding | 4:11.25 | 4:16.91 | 4:28.84 | 52 | 3-4 | B |
| 2014-b1-cue-12-like-animals | 4:28.84 | 5:04.44 | 5:15.62 | 57, 58 | 3-5 | Listening |
| 2014-b1-cue-13-communication | 5:15.62 | 5:18.36 | 5:30.56 | 60 | 3-5 | Listening |
| 2014-b1-cue-14-handle-animals | 5:30.56 | 5:36.77 | 5:41.19 | 62 | 3-5 | Listening |
| 2014-b1-cue-15-clinical-duties | 5:41.19 | 5:49.45 | 6:02.35 | 65, 66, 67 | 3-5 | Listening |
| 2014-b1-cue-16-no-release | 6:02.35 | 6:20.99 | 6:33.01 | 72, 73, 74 | 3-6 | Listening |
| 2014-b1-cue-17-return-shop | 6:33.01 | 6:37.07 | 6:44.13 | 76 | 3-6 | Listening |
| 2014-b1-cue-18-contact-hospital | 6:44.13 | 6:44.47 | 6:47.99 | 77 | 3-6 | Listening |
| 2014-b1-cue-19-orphan-programme | 6:47.99 | 6:54.35 | 6:59.67 | 79 | 3-6 | Listening |
| 2014-b1-cue-20-ten-years | 6:59.67 | 6:59.67 | 7:08.09 | 80, 81 | 3-6 | Listening |
| 2014-b1-cue-21-end | 7:08.09 | 7:08.33 | 7:25.07 | 82, 83, 84, 85 | — | Close |

## Local checks

- Run `node tools/test-2014-b1-part2-browser.mjs --serve` on port 8914. Run `node tools/test-2014-b1-part3.mjs` in another shell. PET_CLUB_MP3 can supply a local byte-identical MP3. Chromium played all 21 intervals at accelerated speed with actual audio, verifying each stop and the six fields. [Transaction log](screenshots/2014-b1-part3/transactions.json).
- `BROWSERS=chromium node tools/test-2014-b1-part2-browser.mjs` checks all 74 instruction steps and 14 classifications. The system Firefox BiDi test uses port 9238 and `node tools/test-2014-b1-part2-firefox.mjs`.
- [Opening](screenshots/2014-b1-part3/01-start.png) · [Task A](screenshots/2014-b1-part3/cue-3.png) · [Mixed use](screenshots/2014-b1-part3/cue-9.png) · [Task B](screenshots/2014-b1-part3/cue-11.png) · [Listening only](screenshots/2014-b1-part3/cue-15.png) · [Review](screenshots/2014-b1-part3/review.png).
- The local preview uses the remote recording. No publishing, public cache change or later teaching stage is included.
