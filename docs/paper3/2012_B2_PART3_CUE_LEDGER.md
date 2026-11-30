# 2012 B2 Stage 3 Cue Ledger

All timings are seconds in `paper3/2012-b2/assets/2012-part-b.mp3`. Each cue has high confidence after local waveform and real-playback audit. `U` means unassigned (`?`), not “all tasks”. Playback begins at the previous cue endpoint so ordinary play remains continuous; replay begins no more than 1.1 seconds before the source phrase while never crossing the current interval start.

| # | Cue ID | Playback interval | Source phrase interval | Field | Route | Generated note |
|---:|---|---:|---:|---|:---:|---|
| 1 | `p3-cue-fun-day-place-date` | 400.92–439.79 | 436.15–439.79 | 3-1 | ? | Kowloon Park · 15 April |
| 2 | `p3-cue-fun-day-sunday` | 439.79–456.16 | 453.90–456.16 | 3-1 | ? | Sunday (not Saturday) |
| 3 | `p3-cue-fun-day-lucky-draw` | 456.16–464.15 | 460.49–464.15 | 3-1 | ? | Lucky draw |
| 4 | `p3-cue-fun-day-cultures-meet` | 464.15–477.95 | 473.67–477.95 | 3-1 | ? | Chance for people from different cultures to meet |
| 5 | `p3-cue-fun-day-body-talk` | 477.95–494.49 | 488.61–494.49 | 3-1 | B | Lionel gives a talk about body language |
| 6 | `p3-cue-body-awareness` | 494.49–508.01 | 502.63–508.01 | 3-2 | B | Communicate with our bodies; become more aware |
| 7 | `p3-cue-body-eye-varies` | 508.01–523.17 | 511.25–523.17 | 3-2 | B | Eye contact varies most from country to country |
| 8 | `p3-cue-body-long-eye-multiple` | 523.17–538.04 | 524.92–538.04 | 3-2 | B | Long eye contact can have at least three meanings |
| 9 | `p3-cue-body-fight` | 538.04–545.65 | 541.33–545.65 | 3-2 | B | In some countries: may mean wanting to fight |
| 10 | `p3-cue-body-interest` | 545.65–562.63 | 550.87–562.63 | 3-2 | B | May show genuine interest in what the person says |
| 11 | `p3-cue-body-romantic` | 562.63–575.45 | 565.39–575.45 | 3-2 | B | May show romantic interest |
| 12 | `p3-cue-body-adapt` | 575.45–597.91 | 590.34–597.91 | 3-2 | B | Be aware and adapt to the situation |
| 13 | `p3-cue-lionel-singapore` | 597.91–625.29 | 619.01–625.29 | 3-3 | ? | Born in Singapore; came to Hong Kong young |
| 14 | `p3-cue-lionel-social-worker` | 625.29–644.23 | 626.17–644.23 | 3-3 | ? | Social worker in Hong Kong for about 10 years |
| 15 | `p3-cue-barriers-list` | 644.23–679.13 | 666.53–679.13 | 3-4 | A | Not necessarily unique: noise, time, people not listening |
| 16 | `p3-cue-barrier-definition` | 679.13–703.31 | 687.89–703.31 | 3-4 | A | A barrier prevents communication |
| 17 | `p3-cue-noise-anger` | 703.31–734.78 | 724.32–734.78 | 3-4 | A | Inability to communicate can cause anger |
| 18 | `p3-cue-noise-stress` | 734.78–753.08 | 735.28–753.08 | 3-4 | A | Research: noise significantly increases stress |
| 19 | `p3-cue-newcomers-worldwide` | 753.08–777.78 | 764.50–777.78 | 3-5 | C | Many regions; start new lives in Hong Kong |
| 20 | `p3-cue-newcomers-need-help` | 777.78–781.68 | 778.60–781.68 | 3-5 | C | Some need help with practical difficulties |
| 21 | `p3-cue-school-finding` | 781.68–788.38 | 785.90–788.38 | 3-5 | C | Finding schools for their children |
| 22 | `p3-cue-school-two-difficulties` | 788.38–796.68 | 789.08–796.68 | 3-5 | C | Find a school; fill in the application form |
| 23 | `p3-cue-school-written-skills` | 796.68–804.48 | 797.52–804.48 | 3-5 | C | Some lack written English or Chinese for long forms |
| 24 | `p3-cue-book-title` | 804.48–827.07 | 824.83–827.07 | 3-6 | ? | Title: An Immigrant’s Song |
| 25 | `p3-cue-book-bookstores` | 827.07–833.31 | 829.63–833.31 | 3-6 | ? | All major Hong Kong bookstores |
| 26 | `p3-cue-book-fun-day` | 833.31–843.19 | 837.63–843.19 | 3-6 | ? | Also at the Fun Day, Kowloon Park, 15 April |
| 27 | `p3-cue-recording-close` | 843.19–858.45 | 843.33–858.45 | — | ? | No note; complete recommendation and sign-off |

## Corrections and rejected overclaims

| Tempting but wrong / incomplete reading | Audited result |
|---|---|
| Saturday or Sunday | Sunday |
| Lionel is from Hong Kong | Born in Singapore; came to Hong Kong as a young man |
| The three barriers are unique to Hong Kong | Lionel says he is not sure they are unique |
| All newcomers need help | Some newcomers need help |
| Eye contact always means one thing | Long eye contact has at least three possible meanings depending on country |
| All bookstores | All **major** bookstores in Hong Kong |
| Book information belongs to A, B and C | Unassigned `?`; the Data File provides no A/B/C route |
| Sign-off is an answer | It is listened to for recording coverage but creates no note |

The executable cue objects, including replay starts, turn IDs, exact quotes and confidence, are generated at `super-curation-stage3-data.js` lines 97–120.
