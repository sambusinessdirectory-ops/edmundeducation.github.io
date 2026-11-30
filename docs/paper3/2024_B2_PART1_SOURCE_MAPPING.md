# 2024 B2 Super Curation Part 1 source mapping

Scope: Stage 1 only. Source pages are the printed Data File page numbers. All teaching decisions come from the 2024 instruction material; the 2025 implementation is used only for architecture and interaction style.

Primary implementation: `paper3/2024-b2/super-curation-stage1-data.js` (stable step data), `paper3/2024-b2/super-curation.js` (reusable Part 1 controller), and `paper3/2024-b2/index.html` (stable source targets).

| Step ID | Source page | Exact source phrase / route | Implementation location |
| --- | ---: | --- | --- |
| `p1-writer-name` | 2 | “You are Nico Lin.” | `super-curation-stage1-data.js:6`; target `#p1-situation-identity` |
| `p1-writer-employer` | 2 | “You work for World City Travel” | `super-curation-stage1-data.js:12`; target `#p1-situation-identity` |
| `p1-writer-role-secretary` | 2 | “You are a secretary to the manager at World City Travel, Ms Avery Goh.” | `super-curation-stage1-data.js:18`; target `#p1-situation-identity` |
| `p1-instruction-authority` | 2 | “Ms Goh has asked you to do some tasks.” | `super-curation-stage1-data.js:24`; target `#p1-situation-identity` |
| `p1-global-source-authority` | 2 | “You will find all the information you need in the Question-Answer Book, the Data File and on the recording.” | `super-curation-stage1-data.js:30`; target `#p1-situation-source-authority` |
| `p1-letter-recipient` | 4 | “To: Nico Lin” | `super-curation-stage1-data.js:36`; target `#p1-letter-to` |
| `p1-letter-writer` | 4 | “From: Avery Goh” | `super-curation-stage1-data.js:42`; target `#p1-letter-from` |
| `p1-letter-date` | 4 | “Sent: Saturday 13th April 10:05AM” | `super-curation-stage1-data.js:48`; target `#p1-letter-sent` |
| `p1-letter-subject` | 4 | “Subject: Tasks for our Sydney tours” | `super-curation-stage1-data.js:54`; target `#p1-letter-subject` |
| `p1-greeting-not-content` | 4 | “Hi Nico,” | `super-curation-stage1-data.js:60`; target `#p1-letter-greeting` |
| `p1-context-two-activities` | 4 | “we run two main activities in Sydney, Australia that follow the big marine migration seasons: the Sydney Whale Watching Cruise held on a catamaran, and the Adventure Fishing Tour held on a luxury yacht.” | `super-curation-stage1-data.js:66`; target `#p1-letter-context` |
| `p1-context-vague-evaluation` | 4 | “Things have not been great there recently” | `super-curation-stage1-data.js:72`; target `#p1-letter-context` |
| `p1-context-accident-topic` | 4 | “due to the accident the World City Travel catamaran was involved in.” | `super-curation-stage1-data.js:78`; target `#p1-letter-context` |
| `p1-three-task-assignment` | 4 | “I need you to work on a number of tasks for me” | `super-curation-stage1-data.js:84`; target `#p1-letter-context` |
| `p1-internal-purpose-qualification` | 4 | “as we try to fix the fallout and move on.” | `super-curation-stage1-data.js:90`; target `#p1-letter-context` |
| `p1-task-a-contract` | 4 | “complete the internal incident report for the catamaran accident.” | `super-curation-stage1-data.js:96`; target `#p1-letter-task-a` |
| `p1-task-a-handbook-route-cue` | 4 | “the guidelines from the company handbook for what we include in incident reports” | `super-curation-stage1-data.js:103`; target `#p1-letter-task-a` |
| `p1-route-task-a-handbook-missing` | 11 | “Company handbook guidelines → Data File page 11” | `super-curation-stage1-data.js:109`; target `#p1-source-handbook` |
| `p1-task-a-reading-order` | 4 | “so start there.” | `super-curation-stage1-data.js:115`; target `#p1-letter-task-a` |
| `p1-task-a-other-documents-route-cue` | 4 | “all the other documents related to the accident.” | `super-curation-stage1-data.js:121`; target `#p1-letter-task-a` |
| `p1-route-task-a-accident-documents` | 5 | “Accident documents → Data File pages 5–7 and 10” | `super-curation-stage1-data.js:127`; target `#p1-source-accident-documents` |
| `p1-task-b-contract` | 4 | “write a follow-up email to the participants of the cancelled Sydney Whale Watching Cruise.” | `super-curation-stage1-data.js:133`; target `#p1-letter-task-b` |
| `p1-task-b-latest-decisions` | 4 | “We’ve recently made quite a few decisions on what this should include” | `super-curation-stage1-data.js:140`; target `#p1-letter-task-b` |
| `p1-task-b-shane-route-cue` | 4 | “start by looking at Shane Lee’s email to me.” | `super-curation-stage1-data.js:147`; target `#p1-letter-task-b` |
| `p1-route-task-b-shane-email` | 8 | “Shane Lee’s email → Data File page 8” | `super-curation-stage1-data.js:153`; target `#p1-source-shane-email` |
| `p1-task-c-contract` | 4 | “draft a script for a YouTube advertisement promoting the Adventure Fishing Tour.” | `super-curation-stage1-data.js:159`; target `#p1-letter-task-c` |
| `p1-task-c-tone` | 4 | “Make sure it sounds fun and exciting!” | `super-curation-stage1-data.js:166`; target `#p1-letter-task-c` |
| `p1-task-c-spending-not-content` | 4 | “We have spent a lot of money” | `super-curation-stage1-data.js:173`; target `#p1-letter-task-c` |
| `p1-task-c-yacht-content` | 4 | “a new luxury yacht for the tour” | `super-curation-stage1-data.js:179`; target `#p1-letter-task-c` |
| `p1-task-c-customer-experience` | 4 | “explain how this will enhance the customer experience.” | `super-curation-stage1-data.js:186`; target `#p1-letter-task-c` |
| `p1-task-c-sydney-times-route-cue` | 4 | “The Sydney Times article mentioned the tour as well.” | `super-curation-stage1-data.js:193`; target `#p1-letter-task-c` |
| `p1-route-task-c-sydney-times` | 6 | “Sydney Times article → Data File page 6” | `super-curation-stage1-data.js:199`; target `#p1-source-sydney-times` |
| `p1-cross-zoom-route-cue` | 4 | “refer to the recording of the Zoom meeting between me, Shane Lee and Dr David Atkinson” | `super-curation-stage1-data.js:205`; target `#p1-letter-cross-sources` |
| `p1-cross-zoom-scope` | 4 | “we discussed all of the above.” | `super-curation-stage1-data.js:211`; target `#p1-letter-cross-sources` |
| `p1-route-cross-zoom` | 3 | “Zoom meeting recording → Data File page 3 note-taking sheet” | `super-curation-stage1-data.js:217`; target `#p1-source-zoom` |
| `p1-cross-sms-route-cue` | 4 | “Dr Atkinson sent me his SMS messages with Captain Moby” | `super-curation-stage1-data.js:223`; target `#p1-letter-cross-sources` |
| `p1-cross-sms-scope` | 4 | “which should be useful for all of these tasks as well.” | `super-curation-stage1-data.js:229`; target `#p1-letter-cross-sources` |
| `p1-route-cross-sms` | 7 | “SMS messages → Data File page 7” | `super-curation-stage1-data.js:235`; target `#p1-source-sms` |
| `p1-signoff-not-content` | 4 | “Thanks, / Avery Goh / World City Travel Manager” | `super-curation-stage1-data.js:241`; target `#p1-letter-signoff` |
| `p1-stage-complete` | 4 | “Stage 1 task contract complete” (terminal teaching state; no invented source quotation) | `super-curation-stage1-data.js:247`; target `#df4 .page-head` |

## Confirmed source status and limitations

- Data File page 11 has now been restored from the user-supplied original page. The Stage 1 route targets the digitized company-handbook section, while the original scan remains available for visual comparison.
- The official Question-Answer Book and official recording transcript remain absent from the supplied reader package. Stage 1 may identify those sources but does not reveal or reconstruct their answers.
- The locally reconstructed Question-Answer Book practice headings are not treated as official task wording.

## Stage boundary

This mapping stops after `p1-stage-complete`. Data categorization, Podcast, sentence-by-sentence Data File analysis, and Writing remain unimplemented and locked pending review.
