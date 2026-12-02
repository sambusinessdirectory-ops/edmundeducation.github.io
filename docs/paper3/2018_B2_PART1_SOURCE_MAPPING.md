# 2018 B2 Super Curation Part 1 source mapping

Scope: Stage 1 (`任務指示`) only. Reader pages are the native 2018 Data File page numbers; source pages are the corresponding PDF pages. Exact phrases come from the 2018 source. Each implementation location points to the stable step record whose selector binds that phrase to the native HTML.

## Selective Boss Letter annotation audit

The 2025 reference does not colour a whole instruction sentence merely because the sentence belongs to a task. It marks only the writing contract, required content and named source cues. The 2018 implementation now follows that rule:

- **30 visible marks only:** 27 selective contract/content/source marks plus 3 rejected courtesy marks.
- **6 numbered requirements:** A1 advantages; A2 disadvantages; B1 latest decisions; B2 what the café is needed to do; C1 successful artwork features; C2 required changes.
- **Unmarked administrative/context wording:** To/From/Subject headers, the generic “three things” sentence, command verbs such as *Write*, *Summarize*, *Start by*, *Please*, *Have a look at* and *Remember*, and non-essential connective/background wording.
- **Green source cues only:** The Classical podcast, MelakaBank homepage, Angel–Tommy email exchange, questionnaire results, staff comments and the Podcast reference.
- **Rejected with a visible strike:** “Dear Sammy”, “Thanks” and the closing signature “Angel”.

| Stable step ID | Visible selective phrase(s) | Teaching role |
| --- | --- | --- |
| `p1-task-a-options-context` | two funding options for Escape to Hong Kong Island: Gamezstart and the Acorn Grant | Task A topic/comparison set |
| `p1-task-a-purpose-next-meeting` | report back at the next meeting | Task A purpose |
| `p1-task-a-genre-and-reader` | a funding report; company meeting next week | Task A genre and reader context |
| `p1-task-a-required-content-comparison` | ① advantages; ② disadvantages; each funding option | Numbered Task A requirements |
| `p1-task-a-source-instruction` | The Classical podcast; MelakaBank homepage | Task A source cues |
| `p1-task-b-event-purpose` | a competition for Escape to Hong Kong Island; Crossroads Game Café; so that people can try out the game | Task B topic, reader and purpose |
| `p1-task-b-genre-reader-content` | the café; an email; ① what we’ve decided; ② what we need | Task B genre, reader and numbered requirements |
| `p1-task-b-source-instruction` | my email exchange with Tommy | Task B source cue |
| `p1-task-c-genre-reader-purpose` | email Ryan Au, the artist; give him some feedback; the samples he sent us for Escape to Hong Kong Island | Task C genre, reader, purpose and topic |
| `p1-task-c-source-questionnaire-staff` | results of the questionnaire; our staff’s various comments | Task C source cues |
| `p1-task-c-required-content` | ① what is successful; ② what needs to be changed in the final artwork | Numbered Task C requirements |
| `p1-task-c-source-podcast` | Eric Park; the podcast | Task C source cue |
| `p1-task-c-tone-qualification` | try not to upset the artist | Task C tone constraint |

| # | Stable step ID | Reader / source page | Exact source phrase | Implementation |
| ---: | --- | --- | --- | --- |
| 1 | `p1-writer-identity-name` | DF 2 / PDF 32 | You are Sammy Tsang. | `super-curation-data.js:6` |
| 2 | `p1-writer-identity-employer` | DF 2 / PDF 32 | You work for a board game company called Griffin Workshop in Hong Kong. | `super-curation-data.js:13` |
| 3 | `p1-context-small-company-not-content` | DF 2 / PDF 32 | It is a small company set up by some friends. | `super-curation-data.js:20` |
| 4 | `p1-context-current-project` | DF 2 / PDF 32 | It is now working on its latest board game Escape to Hong Kong Island. | `super-curation-data.js:27` |
| 5 | `p1-instruction-owner-boss` | DF 2 / PDF 32 | Your boss, Angel Fu, has asked you to do some tasks. | `super-curation-data.js:34` |
| 6 | `p1-global-source-podcast` | DF 2 / PDF 32 | You will listen to a recording of the weekly podcast programme The Classical. | `super-curation-data.js:41` |
| 7 | `p1-global-source-speakers` | DF 2 / PDF 32 | In the podcast you will hear an interview with Angel Fu and Eric Park, a well-known board game designer. | `super-curation-data.js:48` |
| 8 | `p1-global-note-taking-action` | DF 2 / PDF 32 | Take notes under the appropriate headings. | `super-curation-data.js:55` |
| 9 | `p1-preparation-five-minutes` | DF 2 / PDF 32 | Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks. | `super-curation-data.js:62` |
| 10 | `p1-global-authority-qab-recording` | DF 2 / PDF 32 | Complete the tasks by following the instructions in the Question-Answer Book and on the recording. | `super-curation-data.js:69` |
| 11 | `p1-global-source-inventory` | DF 2 / PDF 32 | You will find all the information you need in the Question-Answer Book, the Data File and on the recording. | `super-curation-data.js:76` |
| 12 | `p1-global-note-sheet-location` | DF 2 / PDF 32 | As you listen, you can make notes on page 3 of the Data File. | `super-curation-data.js:83` |
| 13 | `p1-preparation-repeat-not-content` | DF 2 / PDF 32 | You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File. | `super-curation-data.js:90` |
| 14 | `p1-letter-intended-recipient-sammy` | DF 4 / PDF 34 | To: Sammy Tsang | `super-curation-data.js:97` |
| 15 | `p1-letter-writer-angel-fu` | DF 4 / PDF 34 | From: Angel Fu | `super-curation-data.js:105` |
| 16 | `p1-letter-subject-project-scope` | DF 4 / PDF 34 | Subject: Things to do for Escape to Hong Kong Island | `super-curation-data.js:113` |
| 17 | `p1-letter-greeting-not-content` | DF 4 / PDF 34 | Dear Sammy | `super-curation-data.js:121` |
| 18 | `p1-letter-three-deliverables` | DF 4 / PDF 34 | Could you please do the following three things for me? | `super-curation-data.js:128` |
| 19 | `p1-task-a-options-context` | DF 4 / PDF 34 | In our last company meeting in March we discussed two funding options for Escape to Hong Kong Island: Gamezstart and the Acorn Grant. | `super-curation-data.js:136` |
| 20 | `p1-task-a-purpose-next-meeting` | DF 4 / PDF 34 | We decided to look into these further and report back at the next meeting. | `super-curation-data.js:145` |
| 21 | `p1-task-a-genre-and-reader` | DF 4 / PDF 34 | Write a funding report for the company meeting next week. | `super-curation-data.js:154` |
| 22 | `p1-task-a-required-content-comparison` | DF 4 / PDF 34 | Summarize the advantages and disadvantages of each funding option. | `super-curation-data.js:163` |
| 23 | `p1-task-a-source-instruction` | DF 4 / PDF 34 | Start by listening to the The Classical podcast and by having a look at the MelakaBank homepage. | `super-curation-data.js:172` |
| 24 | `p1-route-a-podcast-note-sheet` | DF 3 / PDF 33 | Listening note-taking sheet for the podcast The Classical | `super-curation-data.js:181` |
| 25 | `p1-route-a-melakabank-homepage` | DF 6 / PDF 36 | MelakaBank Acorn Grant Homepage | `super-curation-data.js:188` |
| 26 | `p1-task-b-event-purpose` | DF 4 / PDF 34 | We are running a competition for Escape to Hong Kong Island at Crossroads Game Café, a local gaming café, so that people can try out the game. | `super-curation-data.js:195` |
| 27 | `p1-task-b-genre-reader-content` | DF 4 / PDF 34 | Send the café an email to bring them up to date on what we’ve decided and what we need. | `super-curation-data.js:204` |
| 28 | `p1-task-b-source-instruction` | DF 4 / PDF 34 | Start by looking at my email exchange with Tommy about this. | `super-curation-data.js:213` |
| 29 | `p1-route-b-angel-tommy-email` | DF 9 / PDF 39 | Email from Angel Fu to Tommy Chen | `super-curation-data.js:222` |
| 30 | `p1-task-c-genre-reader-purpose` | DF 4 / PDF 34 | Please email Ryan Au, the artist, and give him some feedback on the samples he sent us for Escape to Hong Kong Island. | `super-curation-data.js:229` |
| 31 | `p1-task-c-source-questionnaire-staff` | DF 4 / PDF 34 | Have a look at the results of the questionnaire and our staff’s various comments. | `super-curation-data.js:238` |
| 32 | `p1-route-c-questionnaire-results` | DF 8 / PDF 38 | Questionnaire results from people who tested Escape to Hong Kong Island | `super-curation-data.js:247` |
| 33 | `p1-route-c-staff-comments` | DF 10–11 / PDF 40–41 | Skype chat between Angel Fu, Tommy Chen, Mabel Lau and Sammy Tsang | `super-curation-data.js:254` |
| 34 | `p1-task-c-required-content` | DF 4 / PDF 34 | Summarize what is successful and what needs to be changed in the final artwork. | `super-curation-data.js:261` |
| 35 | `p1-task-c-source-podcast` | DF 4 / PDF 34 | Eric Park had some interesting things to say on this as well on the podcast. | `super-curation-data.js:270` |
| 36 | `p1-route-c-podcast-note-sheet` | DF 3 / PDF 33 | Listening note-taking sheet for the podcast The Classical | `super-curation-data.js:279` |
| 37 | `p1-task-c-tone-qualification` | DF 4 / PDF 34 | Remember, try not to upset the artist. | `super-curation-data.js:286` |
| 38 | `p1-letter-closing-thanks-not-content` | DF 4 / PDF 34 | Thanks | `super-curation-data.js:294` |
| 39 | `p1-letter-signature-writer-confirmation` | DF 4 / PDF 34 | Angel | `super-curation-data.js:301` |
| 40 | `p1-stage-complete` | DF 4 / PDF 34 | Part 1 complete · Boss letter fully mapped (derived completion state; no new source claim) | `super-curation-data.js:308` |

## Shared implementation locations

- Native reader integration and cache keys: `paper3/2018-b2/index.html:1–3`.
- Versioned ID state, validation and local persistence: `paper3/2018-b2/super-curation.js:1–250`.
- Zero/one/multi-phrase Boss Letter wrapping and numbered content badges: `paper3/2018-b2/super-curation.js:251–326`.
- Five-stage bar and left teaching dock: `paper3/2018-b2/super-curation.js:398–492`.
- Stable stage switching and cumulative state promotion: `paper3/2018-b2/super-curation.js:679–929`.
- Progressive Stage 1 projection: `paper3/2018-b2/super-curation.js:930–941`.
- Spotlight and deterministic source focus: `paper3/2018-b2/super-curation.js:1028–1065`.
- Previous/next, help, bookmarks, spotlight and keyboard controls: `paper3/2018-b2/super-curation.js:1520–1788`.
- Safe page-show re-entry: `paper3/2018-b2/super-curation.js:1789–1795`.
- Task-colour marks, green source cues, numbered badges and courtesy strikes: `paper3/2018-b2/super-curation.css:98–105`.

## Authority used

- 2018 native reader and its audited `source-text.json` / `audit.json`.
- Supplied 2018 source text and PDF page mapping.
- 2025 line-by-line reference: “How the lesson runs”, “State and re-entry”, `super-curation.js` startup, Boss Letter annotations/return routes, and source stamps/route arrow/spotlight.
- Actual 2025 implementation in `paper3/2025-b2/`, consulted as interaction reference only; it was not modified.
