# 2015 B1 Super Curation — Stage 1 source mapping

Scope: the Boss Letter on Data File page 4 only. Every phrase below is copied from the reconstructed 2015 B1 source; route destinations identify where the named document lives without importing its evidence into Stage 1.

Implementation data: `super-curation-stage1-data.js`. “Line” points to the step object’s stable `id`; the controller resolves the exact phrase inside `#page-4 section[aria-label="Malcolm Parker email to Starsky Chung"]`.

| Step ID | Source page | Exact source phrase | Route | Implementation line |
| --- | --- | --- | --- | --- |
| `stage1-boss-letter-overview` | 4 | “Email from Malcolm Parker to Starsky Chung” | — | 16 |
| `stage1-intended-reader-starsky` | 4 | “Starsky Chung” (To) | — | 23 |
| `stage1-writer-malcolm` | 4 | “Malcolm Parker” (From) | — | 30 |
| `stage1-overall-context-bubblegum-visit` | 4 | “in preparation for Bubblegum’s visit to Hong Kong in May.” | — | 37 |
| `stage1-sequence-signposts` | 4 | “First,” · “also” · “Finally,” | — | 44 |
| `stage1-task-a-core-requirement` | 4 | “complete the whole-day schedule for the band’s performance at the Atlantic Plaza shopping mall” | — | 51 |
| `stage1-task-a-genre-schedule` | 4 | “whole-day schedule” | — | 60 |
| `stage1-task-a-source-skype` | 4 | “your notes from the Skype conference” | Data File p.3 | 68 |
| `stage1-task-a-source-whatsapp` | 4 | “my WhatsApp chats” | Data File pp.5–6 | 78 |
| `stage1-task-a-source-dong-email` | 4 | “the emails I got from Ms. Dong Jianzhen” | Data File p.5 | 88 |
| `stage1-task-a-source-hotel-email` | 4 | “from the Paradise Gardens Hotel” | Data File p.7 | 98 |
| `stage1-task-b-work-context` | 4 | “work on the Hong Kong Bubblegum Fan Club website” | — | 108 |
| `stage1-task-b-gap-charlie` | 4 | “except for Charlie Chiba” | — | 116 |
| `stage1-task-b-genre-biography` | 4 | “write a short biography of Charlie Chiba” | — | 124 |
| `stage1-task-b-content-early-life` | 4 | “Her early life” | — | 133 |
| `stage1-task-b-content-before-career` | 4 | “Her career before she joined Bubblegum” | — | 142 |
| `stage1-task-b-qualifier-negative` | 4 | “(you can include negative things here!)” | — | 151 |
| `stage1-task-b-content-after-career` | 4 | “Her career and achievements after she joined Bubblegum” | — | 159 |
| `stage1-task-b-source-podcast` | 4 | “the transcript of the Listen Up! podcast” | Data File p.8 | 168 |
| `stage1-task-b-source-itunes` | 4 | “iTunes” | Data File p.9 | 178 |
| `stage1-task-b-source-dredger` | 4 | “Dredger Magazine” | Data File p.9 | 188 |
| `stage1-task-b-source-buzz` | 4 | “Buzz Online” | Data File p.9 | 198 |
| `stage1-task-b-reader-teenage-fans` | 4 | “Bubblegum’s teenage fans” | — | 208 |
| `stage1-task-c-permission-context` | 4 | “I’ve agreed to allow the pupils from St. Godfrey’s Catholic School to interview Bubblegum” | — | 217 |
| `stage1-task-c-reader-pupils` | 4 | “the pupils from St. Godfrey’s Catholic School” | — | 225 |
| `stage1-task-c-genre-email` | 4 | “write them an email” | — | 233 |
| `stage1-task-c-content-answer-questions` | 4 | “answering their questions” | — | 242 |
| `stage1-task-c-rules-clear` | 4 | “Make the rules about interviews and questions clear to them.” | — | 251 |
| `stage1-task-c-forwarding-is-route-signal` | 4 | “I’ll forward you a scan of their letter and the email from the Paradise Gardens Hotel too.” | — | 260 |
| `stage1-task-c-source-pupil-letter` | 4 | “the letter the pupils sent me” | Data File p.7 | 268 |
| `stage1-task-c-source-hotel-email` | 4 | “the email from the Paradise Gardens Hotel” | Data File p.7 | 278 |
| `stage1-task-c-source-skype` | 4 | “your notes from the Skype conference” (Task C paragraph) | Data File p.3 | 288 |
| `stage1-task-c-source-whatsapp` | 4 | “my WhatsApp chats” (Task C paragraph) | Data File pp.5–6 | 298 |
| `stage1-task-c-source-podcast` | 4 | “the Listen Up! podcast” (Task C paragraph) | Data File p.8 | 308 |
| `stage1-task-boundaries-summary` | 4 | “whole-day schedule” · “write a short biography of Charlie Chiba” · “write them an email” | — | 318 |
| `stage1-complete` | 4 | “Malcolm” (sign-off) | — | 329 |

## Route stamps

- Task A: pages 3, 5, 6 and 7.
- Task B: pages 8 and 9.
- Task C: pages 3, 5, 6, 7 and 8.
- Shared pages accumulate square task stamps; later stamps do not replace earlier ones.
- Backward navigation recomputes annotations and stamps from the current step, so future routes disappear deterministically.
