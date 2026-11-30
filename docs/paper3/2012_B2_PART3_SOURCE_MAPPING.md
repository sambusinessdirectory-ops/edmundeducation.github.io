# 2012 B2 Super Curation — Stage 3 Source Mapping

Revision: `2012-b2-stage3-v1`
Step count: **37**
Canonical data: `paper3/2012-b2/super-curation-stage3-data.js`

The page reference is Data File p.3 for the six original note fields. Recording references use seconds in the untrimmed 2012 Part B MP3. Exact transcript text and Traditional Chinese teaching translations are stored as 56 immutable turns at data-file lines 8–64. Cue derivation and stable IDs are at lines 67–120; the step sequence is at lines 122–136.

| # | Stable step ID | 2012 source | Exact source phrase / taught focus | Implementation |
|---:|---|---|---|---|
| 1 | `p3-orientation-note-sheet` | Data File p.3 | “Listening note-taking sheet for podcast programme Bookmark” | data line 123; controller render lines 401–468 |
| 2 | `p3-orientation-player-controls` | Recording 400.92–858.45s | Continuous play, audited pause, contextual replay | data line 124; controller player lines 558–629 |
| 3 | `p3-cue-fun-day-place-date` | 436.15–439.79s | “Kowloon Park on the 15th of April” | data line 68 |
| 4 | `p3-cue-fun-day-sunday` | 453.90–456.16s | “The 15th’s a Sunday” | data line 69 |
| 5 | `p3-cue-fun-day-lucky-draw` | 460.49–464.15s | “activities, like a lucky draw” | data line 70 |
| 6 | `p3-cue-fun-day-cultures-meet` | 473.67–477.95s | “a great chance for people from different cultures to meet each other” | data line 71 |
| 7 | `p3-cue-fun-day-body-talk` | 488.61–494.49s | “I’m giving a talk about body language” | data line 72 |
| 8 | `p3-cue-body-awareness` | 502.63–508.01s | “We communicate using our bodies … be more aware of” | data line 73 |
| 9 | `p3-cue-body-eye-varies` | 511.25–523.17s | “Eye contact … varies most from country to country” | data line 74 |
| 10 | `p3-cue-body-long-eye-multiple` | 524.92–538.04s | “for a long time … at least three different things depending on the country” | data line 75 |
| 11 | `p3-cue-body-fight` | 541.33–545.65s | “in some countries, it means you want to fight” | data line 76 |
| 12 | `p3-cue-body-interest` | 550.87–562.63s | “showing that you are really interested in what the person is saying” | data line 77 |
| 13 | `p3-cue-body-romantic` | 565.39–575.45s | “the third possible meaning … romantic” | data line 78 |
| 14 | `p3-cue-body-adapt` | 590.34–597.91s | “become aware of what you do yourself and adapt to the situation” | data line 79 |
| 15 | `p3-cue-lionel-singapore` | 619.01–625.29s | “born in Singapore, but came here as a young man” | data line 80 |
| 16 | `p3-cue-lionel-social-worker` | 626.17–644.23s | “a job as a social worker” / “for about 10 years” | data line 81 |
| 17 | `p3-cue-barriers-list` | 666.53–679.13s | “not sure if these are unique to Hong Kong … noise, time, and people not listening” | data line 82 |
| 18 | `p3-cue-barrier-definition` | 687.89–703.31s | “A barrier stops something from happening” | data line 83 |
| 19 | `p3-cue-noise-anger` | 724.32–734.78s | “so noisy that we just can’t communicate” / “I just get angry” | data line 84 |
| 20 | `p3-cue-noise-stress` | 735.28–753.08s | “research points towards noise … adding significantly to people’s stress levels” | data line 85 |
| 21 | `p3-cue-newcomers-worldwide` | 764.50–777.78s | “from everywhere … come to Hong Kong to start new lives” | data line 86 |
| 22 | `p3-cue-newcomers-need-help` | 778.60–781.68s | “Some people need help to deal with the practical difficulties” | data line 87 |
| 23 | `p3-cue-school-finding` | 785.90–788.38s | “finding schools for their children” | data line 88 |
| 24 | `p3-cue-school-two-difficulties` | 789.08–796.68s | “Firstly, to find a school, and secondly, to fill in the school application form” | data line 89 |
| 25 | `p3-cue-school-written-skills` | 797.52–804.48s | “Some newcomers don’t really have the written skills in English or Chinese” | data line 90 |
| 26 | `p3-cue-book-title` | 824.83–827.07s | “It’s called An Immigrant’s Song” | data line 91 |
| 27 | `p3-cue-book-bookstores` | 829.63–833.31s | “available in all major bookstores in Hong Kong” | data line 92 |
| 28 | `p3-cue-book-fun-day` | 837.63–843.19s | “at the fun day at Kowloon Park on April 15th” | data line 93 |
| 29 | `p3-cue-recording-close` | 843.33–858.45s | Recommendation, farewell and thanks; no generated answer | data line 94 |
| 30 | `p3-review-fun-day` | Data File p.3, field 3-1 | “Fun Day details” — no task assignment in the Data File | data line 127 |
| 31 | `p3-review-body-language` | Data File p.3, field 3-2 | “Body language” — Task B | data line 128 |
| 32 | `p3-review-lionel` | Data File p.3, field 3-3 | “Lionel Chan” — no task assignment in the Data File | data line 129 |
| 33 | `p3-review-barriers` | Data File p.3, field 3-4 | “Communication barriers” — Task A | data line 130 |
| 34 | `p3-review-practical` | Data File p.3, field 3-5 | “Practical difficulties newcomers to Hong Kong face” — Task C | data line 131 |
| 35 | `p3-review-book` | Data File p.3, field 3-6 | “Lionel Chan’s book ‘An Immigrant’s Song’” — no task assignment | data line 132 |
| 36 | `p3-verify-six-fields` | Data File p.3 | Six authentic note fields; learner text preserved | data line 134 |
| 37 | `p3-stage-complete` | Recording + Data File p.3 | 26 answer cues + 1 recording-close cue + six reviews + verification | data line 135 |

## Task-routing rule

Only source-explicit routes are coloured: Body language → B; Communication barriers → A; Practical difficulties → C. Fun Day details, Lionel Chan and the book remain `? · 未指定任務`. In particular, the Data File does not assign Lionel Chan’s book to A, B or C.

## Source boundary

The 2025 materials were used only for product architecture, interaction and teaching style. No 2025 answer, wording, page reference, evidence or cue timing appears in this mapping.
