# 2014 B1 · 資料分類 | Inventory and step map

DF 2 lists nine documents, including the Stage 1 email. I checked printed DF 1–10 against reader pages 1–10 and the original scans. The cover (1), situation/index (2) and Kerry Lam’s instructions to Joey Wong (4, 12 April 2014) establish context. QAB 30–33 (reader 11–14) constrain the tasks. None needs another classification step. Menus, footers, individual posts and interview turns are not documents.

The 2025 B2 screenshots show written documents, the native sheet, then each printed field. Here that gives **14 steps**. The seven written sources include two on DF 8. DF 3 contributes an overview and six fields. The complaint is Kerry’s starting point for B. A is the Task 5 introductory FAQ, B the Task 6 reply to Mrs Cheung and C the Task 7 report for Kerry. A + B denotes separate possible uses.

| # · stable ID | DF / reader · document · type | Writer or speaker → reader · date | Kerry’s DF 4 route | Initial → possible later · basis and check |
|---|---|---|---|---|
| 1 · 2014-category-complaint | 5 · Complaint letter from Mrs. Cheung to Kerry Lam · letter | Eunice Cheung → Kerry Lam · 3 April 2014 | B · start here | B → B · Sender becomes reply reader. Distinguish the earlier request from Kerry’s later instructions. |
| 2 · 2014-category-association | 6 · Webpage from the Hong Kong Sugar Glider Association · association site | Association with Fanny Lo, Kim Tse and Daniel Blay → prospective owners · undated | B · named webpage | B → B, possibly A if an FAQ fits · Subject matches the complaint. Check the scope of individual experiences. |
| 3 · 2014-category-forum | 7 · HK Exotic Pets Forum webpage · discussion | Kidpaul, Spidergirl, Snakeman, Blackstar, Python121 and Cobra10 → forum readers · 18–27 March 2014 | A + B · forum named twice | A + B → either or both · Check each voice against the FAQ or reply. The latest post has no special authority. |
| 4 · 2014-category-foreword | 8 · Foreword from the Exotic Pet Owner’s Guide · book foreword | Scott ‘Rats’ Fink → guide readers · 2012 | A + B · foreword named twice | A + B → either or both · Check background against one family’s needs. The preface predates the complaint. |
| 5 · 2014-category-statistics | 8 · Statistics from Online Today magazine · chart | Online Today, author unnamed → magazine readers · 2009–2013 coverage, issue date unknown | C · “any available statistics” | C → C · Type requested, publication inferred from heading. Check period, population and units independently of the foreword. |
| 6 · 2014-category-interview | 9 · Extract from an interview with Vicky Wong and Kit Poon · interview | Unnamed interviewer, Vicky Wong and Kit Poon → unspecified interview audience · undated | C · both names given | C → C · Check whose perspective each reply represents. |
| 7 · 2014-category-newsletter | 10 · Page from the Cincinnati Pet Owners’ Newsletter · feature | Unnamed reporter and featured voices → newsletter readers · undated | C · named publication | C → C · Feature heading narrows the topic. Check representativeness. |
| 8 · 2014-category-pet-club | 3 · Listening note-taking sheet for the Pet Club podcast · worksheet | Sheet author unstated → candidate. DF 2 names Neelay Shah and Wendy Yee as interviewees · undated | General and A + B · named podcast notes | A + B route → decide by field · A shared source does not assign every field to two tasks. |

Fields below inherit step 8’s document, writer, reader, date and DF 4 route. No field is named individually there. Printed QAB 30 supplies the three FAQ prompts.

| # · stable ID | DF 3 heading | Initial → possible later · basis and check |
|---|---|---|
| 9 · 2014-category-definition | Exotic pets — Definition: | A → A · FAQ 1 requests a definition. Check scope. |
| 10 · 2014-category-reasons | Reasons to have an exotic pet: | A → A · FAQ 3 asks why. Distinguish motive from suitability. |
| 11 · 2014-category-examples | Examples of exotic pets in Hong Kong: | A → A, possibly B · FAQ 2 asks about local kinds. B also sets a safety condition. |
| 12 · 2014-category-email-one | Email 1 | Pending → A, B or notes only · The number gives no subject. Check speaker and purpose. |
| 13 · 2014-category-email-two | Email 2 | Pending → A, B or notes only · Check whether the speaker and subject differ. |
| 14 · 2014-category-advice | Advice for exotic pet owners | Notes only for now → reconsider B if directly relevant · No general advice field in the FAQ. Check the specific family’s circumstances. |

Only B1 supplies lesson content. The 2025 B2 references inform presentation and interaction. No answer, recording content or B2 classification was imported.

## DOM and implementation locations

Each row below joins the inventory above on stable ID. Data lines refer to `paper3/2014-b1/super-curation-stage2-data.js`. Field selectors are constructed from the printed field number at the end of that module. The companion controller validates every heading and Stage 1 source ID on startup, projects the visible prefix in `project()` (L281), and renders the current teaching card in `render()` (L389).

| Step ID | DF | Native target | Data | Part 1 route IDs |
|---|---|---|---|---|
| 1 · `2014-category-complaint` | 5 | `#page-5 .source-letter > h2` | [L7](../../paper3/2014-b1/super-curation-stage2-data.js#L7) | `route-task-b-complaint-letter-visit` |
| 2 · `2014-category-association` | 6 | `#page-6 .glider-web > h2` | [L17](../../paper3/2014-b1/super-curation-stage2-data.js#L17) | `route-task-b-sugar-glider-visit` |
| 3 · `2014-category-forum` | 7 | `#page-7 .forum-document > h2` | [L27](../../paper3/2014-b1/super-curation-stage2-data.js#L27) | `route-task-a-forum-visit`, `route-task-b-forum-visit` |
| 4 · `2014-category-foreword` | 8 | `#page-8 .exotic-guide > h2:first-of-type` | [L37](../../paper3/2014-b1/super-curation-stage2-data.js#L37) | `route-task-a-foreword-visit`, `route-task-b-foreword-visit` |
| 5 · `2014-category-statistics` | 8 | `#page-8 .exotic-guide > h2:nth-of-type(2)` | [L47](../../paper3/2014-b1/super-curation-stage2-data.js#L47) | `route-task-c-statistics-visit` |
| 6 · `2014-category-interview` | 9 | `#page-9 .interview-page > h2` | [L57](../../paper3/2014-b1/super-curation-stage2-data.js#L57) | `route-task-c-interview-visit` |
| 7 · `2014-category-newsletter` | 10 | `#page-10 .pet-newsletter > h2` | [L67](../../paper3/2014-b1/super-curation-stage2-data.js#L67) | `route-task-c-newsletter-visit` |
| 8 · `2014-category-pet-club` | 3 | `#page-3 .conference-notes > h2` | [L77](../../paper3/2014-b1/super-curation-stage2-data.js#L77) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 9 · `2014-category-definition` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(1)` | [L89](../../paper3/2014-b1/super-curation-stage2-data.js#L89) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 10 · `2014-category-reasons` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(2)` | [L96](../../paper3/2014-b1/super-curation-stage2-data.js#L96) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 11 · `2014-category-examples` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(3)` | [L103](../../paper3/2014-b1/super-curation-stage2-data.js#L103) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 12 · `2014-category-email-one` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(4)` | [L110](../../paper3/2014-b1/super-curation-stage2-data.js#L110) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 13 · `2014-category-email-two` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(5)` | [L117](../../paper3/2014-b1/super-curation-stage2-data.js#L117) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
| 14 · `2014-category-advice` | 3 | `#page-3 .notes-form-body > h3:nth-of-type(6)` | [L124](../../paper3/2014-b1/super-curation-stage2-data.js#L124) | `route-general-podcast-notes-visit`, `route-task-a-podcast-visit`, `route-task-b-podcast-visit` |
