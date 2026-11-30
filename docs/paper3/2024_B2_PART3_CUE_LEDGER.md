# 2024 B2 Part 3 cue ledger

## Recording authority

- Clean source: user-supplied `2024 Just Podcast.mp4`, SHA-256 `40d071456e73756b80b95e5ddd12c3ffe1560a29d731b646355b83200f474bb9`; 8:21.975; AAC 127,998 bps, 44.1 kHz stereo.
- The clean source speech leads the previously verified cue timeline by 0.420 seconds. Five 60-second alignment windows from the beginning through the end produced the same −0.420-second offset with envelope correlations of 0.990–0.992, showing no measurable drift.
- Output alignment: prepend 0.420 seconds, then trim at 8:15.879 so the verified cue and transcript timeline remains unchanged.
- Meeting cut: 8:15.879 (495.879 seconds), AAC about 162 kbps, 44.1 kHz stereo.
- Meeting-cut SHA-256: `30437846bf80b6b8c18c923cb8b47dd688ea75505753ddc5d177f22fc48d7378`.
- Original timing authority retained for audit: full Paper 3 MP3 SHA-256 `1804f1a7e496f5e91878bf5e003e03a10422ee90686bee05691e41d47a745820`, with the meeting starting at source time `48:54.99175`.
- English transcript authority: the 2024 tapescript published by DSE Treasure, aligned to the real recording. No official Chinese transcript was supplied; the interface now carries a separately labelled, professionally reviewed Traditional Chinese teaching translation for each of the 53 turns.
- Timing method: local `faster-whisper` word alignment followed by repeated playback checks against the actual cut. Each replay begins at the previous verified endpoint, providing natural lead-in context. Cue endpoints have high confidence; automatically split sentence spans within a speaker turn are review-navigation aids and have medium confidence.

## Complete answer-cue ledger

All note fields are on Data File page 3. “B1 only” means the information belongs on the listening note sheet but is not evidence for 2024 B2 Tasks A–C.

| # | Stable cue ID | Replay start | Auto-pause | Speaker / turn | Exact distinguishing quotation | Field | Note generated | Task | Final decision / rejected information | Confidence |
| ---: | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `guided-schedule` | 0:00.000 | 0:43.600 | Avery / `t05` | “The Guided Nature Walk will be held on the 27th of April at 10am.” | Guided Nature Walk | `27 April · 10am` | B1 only | Final schedule | High |
| 2 | `guided-duration` | 0:43.600 | 0:51.600 | Avery / `t07` | “the walk will be 2 hours long” | Guided Nature Walk | `Duration: 2 hours` | B1 only | Final duration; “as usual” is context | High |
| 3 | `guided-venue` | 0:51.600 | 1:06.400 | Avery / `t09` | “The meeting venue this time will be the visitor centre.” | Guided Nature Walk | `Meeting venue: visitor centre` | B1 only | Final venue; reject `main entrance` | High |
| 4 | `bird-time` | 1:06.400 | 2:00.300 | Avery / `t15` | “changing the time … from 7:30am to 9:30am” | Bird Watching Tour | `New start time: 9:30am` | B1 only | Final time; reject `7:30am` | High |
| 5 | `bird-signups` | 2:00.300 | 2:22.500 | Avery / `t17` | “not enough people are signing up” | Bird Watching Tour | `Reason: not enough people signing up` | B1 only | Confirmed first reason | High |
| 6 | `bird-complaints` | 2:22.500 | 2:48.000 | Avery / `t19` | “complaints … that the Bird Watching Tour starts too early” | Bird Watching Tour | `Reason: complaints that tour starts too early` | B1 only | Confirmed second reason | High |
| 7 | `review-fault` | 2:48.000 | 4:00.900 | Avery / `t27` | “Captain Moby is not at fault.” | Findings of Review Board | `Captain Moby: not at fault` | A | Final Review Board conclusion | High |
| 8 | `review-professional` | 4:00.900 | 4:13.700 | Avery / `t29` | “Captain Moby was extremely professional in handling the situation.” | Findings of Review Board | `Captain Moby: extremely professional` | A | Required report wording | High |
| 9 | `comp-membership` | 4:13.700 | 5:14.600 | Shane / `t33` | “lifetime membership of World City Travel” | Compensation | `Lifetime membership of World City Travel` | B | Final additional compensation | High |
| 10 | `comp-discount` | 5:14.600 | 5:26.900 | Avery / `t35` | “a 30% discount on all tours that we provide. For life!” | Compensation | `30% discount on all tours · for life` | B | Final membership benefit | High |
| 11 | `exhibition-red-baller` | 5:26.900 | 6:15.000 | David / `t41` | “the Red Baller” | Insects and Reptiles Exhibition | `Dragonfly: Red Baller` | B1 only | Confirmed species name | High |
| 12 | `exhibition-blue-tail` | 6:15.000 | 6:20.400 | David / `t41` | “the Blue Tail” | Insects and Reptiles Exhibition | `Dragonfly: Blue Tail` | B1 only | Confirmed second species | High |
| 13 | `exhibition-competition` | 6:20.400 | 6:36.900 | David / `t43` | “a photo-taking competition” | Insects and Reptiles Exhibition | `Photo-taking competition` | B1 only | Final activity | High |
| 14 | `exhibition-prize` | 6:36.900 | 6:56.700 | David / `t45` | “the participant with the best dragonfly photo wins 500 dollars” | Insects and Reptiles Exhibition | `Best dragonfly photo: $500 prize` | B1 only | David confirms Shane’s tentative “I think” | High |
| 15 | `fishing-beaches` | 6:56.700 | 7:32.300 | Avery / `t47` | “the yacht will stop at two white sand beaches” | Adventure Fishing Tour | `Stops: two white sand beaches` | C | Final stops; reject `outlying islands` | High |
| 16 | `fishing-shellfish` | 7:32.300 | 7:47.000 | Avery / `t49` | “participants can catch shellfish at these stops” | Adventure Fishing Tour | `Participants can catch shellfish at the stops` | C | Final reason / experience benefit | High |
| 17 | `meeting-end` | 7:47.000 | 8:15.879 | David and Avery / `t53` | “Goodbye!” | — | — | — | Verified end boundary; begins transcript review | High |

## Cue-to-field and task summary

| Note field | Cue IDs | Generated facts | B2 task |
| --- | --- | ---: | --- |
| Guided Nature Walk | `guided-schedule`, `guided-duration`, `guided-venue` | 3 | B1 only |
| Bird Watching Tour | `bird-time`, `bird-signups`, `bird-complaints` | 3 | B1 only |
| Findings of Review Board | `review-fault`, `review-professional` | 2 | Task A |
| Compensation | `comp-membership`, `comp-discount` | 2 | Task B |
| Insects and Reptiles Exhibition | `exhibition-red-baller`, `exhibition-blue-tail`, `exhibition-competition`, `exhibition-prize` | 4 | B1 only |
| Adventure Fishing Tour | `fishing-beaches`, `fishing-shellfish` | 2 | Task C |

## Corrections and rejected information

| Rejected / tentative content | Final content | Cue | Teaching reason |
| --- | --- | --- | --- |
| `main entrance` | `visitor centre` | `guided-venue` | The speaker explicitly rejects the old venue because it is too busy. |
| `7:30am` | `9:30am` | `bird-time` | The recording states a change; only the later time belongs in the note. |
| `outlying islands` | `two white sand beaches` | `fishing-beaches` | “Outlying islands” is Shane’s question, not a selected stop. |
| Shane’s tentative “I think … $500” | David’s confirmed `$500` | `exhibition-prize` | The note appears only after the knowledgeable speaker confirms the amount. |

## Speaker-label audit note

Turn `t14` is attributed to David even though one public transcript layout visually groups it ambiguously. The line says “I believe that’s not the case anymore, Shane. Am I right, Avery?”, so it cannot be Shane speaking to himself; it also directly continues David’s preceding turn. This is a speaker-label correction, not invented content.
