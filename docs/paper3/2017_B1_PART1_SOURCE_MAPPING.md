# 2017 DSE Paper 3 B1 — Part 1 paper-derived source mapping

Status: **implemented and browser-verified for the Stage 1-only release.**

Scope: Stage 1 task-instruction analysis only. This ledger is derived from the reconstructed 2017 B1 Data File and Question-Answer Book already published at `paper3/2017-b1/`. It does not contain Stage 2 classification, Stage 3 answers, Stage 4 evidence decisions or Stage 5 writing. Route rows identify only a source heading or blank note sheet and must not reveal evidence from that source.

The sequence and step boundaries below are implemented from the reconstructed 2017 B1 paper. The separately named reference bundle was not present in the repository; the user explicitly directed implementation to proceed from the available paper and same-year product shell. The following requested reference filenames remain recorded as provenance gaps:

- `2017_B1_Super_Curation_Line_by_Line.md`;
- `2017 DSE Paper 3 B1 Super Curation- Full - No Spotlight.pdf`;
- `2017 DSE Paper 3 B1 Super Curation - Full - No Spotlight - Code Annotated.pdf`;
- `Paper_3_Super_Curation_Golden_Manual_2017_B1_v8.2_2026-11-05.pdf`.

## Paper-derived teaching sequence

| # | Stable step ID | Source | Exact phrase or route target | Role | Traditional Chinese teaching purpose | Implementation |
|---:|---|---|---|---|---|---|
| 1 | `p1-situation-writer-gehry-zhang` | Data File p.2 | You are Gehry Zhang | 全局／身分 | 先確認考生在三項任務中扮演 Gehry Zhang。 | `paper3/2017-b1/super-curation-data.js:22` |
| 2 | `p1-situation-employer-dpp` | Data File p.2 | you work for a property developer called Dragon Peak Properties (DPP) | 全局／身分 | 確認寫作者代表 DPP，而非以私人身分寫作。 | `paper3/2017-b1/super-curation-data.js:23` |
| 3 | `p1-situation-boss-norman-kwok` | Data File p.2 | Your boss is Norman Kwok, a publicity and marketing manager. | 全局／關係 | Norman 是上司及任務指示者；publicity and marketing 身分影響三項任務目的。 | `paper3/2017-b1/super-curation-data.js:24` |
| 4 | `p1-situation-jade-islands-completed` | Data File p.2 | the Jade Islands, which have recently been completed | 全局／限定 | B1 三項任務處理已落成的 Jade Islands；不要混入仍在規劃的 Golden Flower Island。 | `paper3/2017-b1/super-curation-data.js:25` |
| 5 | `p1-situation-recording-business-matters` | Data File p.2 | a radio panel show called Business Matters | 全局／來源 | 辨認錄音來源名稱；此步只建立來源，不披露錄音答案。 | `paper3/2017-b1/super-curation-data.js:26` |
| 6 | `p1-situation-recording-speakers` | Data File p.2 | Appearing on the show are Norman Kwok and Ann Lam from the environmental group Green Treasure. | 全局／來源 | 記錄錄音講者及其身分，方便日後判斷觀點來源。 | `paper3/2017-b1/super-curation-data.js:27` |
| 7 | `p1-situation-five-minute-preview-not-content` | Data File p.2 | Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks. | 全局／非內容 | 這是考試程序，不是可寫入三項任務的內容點。 | `paper3/2017-b1/super-curation-data.js:28` |
| 8 | `p1-situation-follow-qab-and-recording` | Data File p.2 | Complete the tasks by following the instructions in the Question-Answer Book and on the recording. | 全局／指示 | 三項任務須同時服從 QAB 及錄音指示。 | `paper3/2017-b1/super-curation-data.js:29` |
| 9 | `p1-situation-source-inventory` | Data File p.2 | You will find all the information you need in the Question-Answer Book, the Data File and on the recording. | 全局／來源 | 建立三類權威來源；不可只依賴其中一類。 | `paper3/2017-b1/super-curation-data.js:30` |
| 10 | `p1-situation-note-sheet-page-three` | Data File p.2 | As you listen, you can make notes on page 3 of the Data File. | 全局／來源路線 | 指向空白聆聽筆記表，不預先顯示錄音內容。 | `paper3/2017-b1/super-curation-data.js:31` |
| 11 | `p1-route-global-business-matters-note-sheet` | Data File p.3 | Listening note-taking sheet for the radio panel show Business Matters | 全局／來源到訪 | 到達筆記表標題後返回原指示；不得填入或透露 Stage 3 答案。 | `paper3/2017-b1/super-curation-data.js:32` |
| 12 | `p1-situation-five-minute-start-not-content` | Data File p.2 | You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File. | 全局／非內容 | 這是考試程序重述，不是寫作內容。 | `paper3/2017-b1/super-curation-data.js:33` |
| 13 | `p1-letter-heading-norman-to-gehry` | Data File p.4 | Email from Norman Kwok to Gehry Zhang, 8 April | 全局／文件 | 確認 Stage 1 的核心任務指示文件。 | `paper3/2017-b1/super-curation-data.js:35` |
| 14 | `p1-letter-recipient-gehry` | Data File p.4 | To: Gehry Zhang | 全局／讀者 | 指示電郵的讀者是考生所扮演的 Gehry。 | `paper3/2017-b1/super-curation-data.js:36` |
| 15 | `p1-letter-writer-norman` | Data File p.4 | From: Norman Kwok | 全局／作者 | 指示電郵作者是上司 Norman。 | `paper3/2017-b1/super-curation-data.js:37` |
| 16 | `p1-letter-date-2017-04-08` | Data File p.4 | Sent: Sat 8 April 9:05AM | 全局／時序 | 日期只建立指示時序；不可當成任務活動日期。 | `paper3/2017-b1/super-curation-data.js:38` |
| 17 | `p1-letter-subject-things-for-you-to-do` | Data File p.4 | Subject: Things for you to do | 全局／目的 | 主旨顯示這是工作指示電郵。 | `paper3/2017-b1/super-curation-data.js:39` |
| 18 | `p1-letter-greeting-not-content` | Data File p.4 | Hi Gehry | 全局／非內容 | 稱呼用來辨認關係，不是三篇寫作的內容點。 | `paper3/2017-b1/super-curation-data.js:40` |
| 19 | `p1-letter-three-writing-assignments` | Data File p.4 | I need you to write the following things for me. | 全局／總指示 | 預告 First、Second、Finally 三項寫作任務。 | `paper3/2017-b1/super-curation-data.js:41` |
| 20 | `p1-task-a-genre-sales-brochure` | Data File p.4 | write a new sales brochure | Task A／文類 | Task A 文類是 sales brochure，不是一般文章或電郵。 | `paper3/2017-b1/super-curation-data.js:43` |
| 21 | `p1-task-a-topic-jade-islands` | Data File p.4 | for the Jade Islands | Task A／主題 | 銷售冊只介紹 Jade Islands。 | `paper3/2017-b1/super-curation-data.js:44` |
| 22 | `p1-task-a-reader-customers` | Data File p.4 | for customers | Task A／讀者 | 讀者是潛在顧客，內容須有推廣用途。 | `paper3/2017-b1/super-curation-data.js:45` |
| 23 | `p1-task-a-section-headings-provided` | Data File p.4 | I have provided you with the headings for each section. | Task A／格式限定 | 必須跟隨 QAB 已給的小標題；不應另造結構取代它們。 | `paper3/2017-b1/super-curation-data.js:46` |
| 24 | `p1-task-a-facts-answers-write-questions` | Data File p.4 | For the Facts and Figures section, I’ve given you the answers, you write the questions. | Task A／格式限定 | Facts and Figures 要按已給答案寫問題，不能把答案再抄一次當作完成。 | `paper3/2017-b1/super-curation-data.js:47` |
| 25 | `p1-task-a-source-graphics` | Data File p.4 | Look at the graphics I sent you yesterday | Task A／來源提示 | 只建立 graphics 來源路線；Stage 1 不抽取圖中資料。 | `paper3/2017-b1/super-curation-data.js:48` |
| 26 | `p1-route-task-a-graphics-email` | Data File p.5 | Email from Norman Kwok to Gehry Zhang, 7 April | Task A／來源到訪 | 到達 graphics 電郵標題後返回指示。 | `paper3/2017-b1/super-curation-data.js:49` |
| 27 | `p1-route-task-a-graphics-continuation` | Data File p.6 | Graphics attached to Norman Kwok’s email (cont.) | Task A／來源到訪 | 標示 graphics 跨頁延續，但不揭示圖片內容。 | `paper3/2017-b1/super-curation-data.js:50` |
| 28 | `p1-task-a-source-residents-positive-comments` | Data File p.4 | the positive comments made by the residents’ concern group about living there | Task A／來源提示 | 只可找居民電郵中的正面評語；不要把投訴混入銷售冊。 | `paper3/2017-b1/super-curation-data.js:51` |
| 29 | `p1-route-task-a-residents-email` | Data File p.9 | Email from the Jade Islands Residents’ Concern Group, 3 April | Task A／來源到訪 | 同一封居民電郵稍後亦支援 Task C；此路線只標 Task A 的正面評語來源。 | `paper3/2017-b1/super-curation-data.js:52` |
| 30 | `p1-task-a-source-radio` | Data File p.4 | I talked about the Jade Islands on the radio this week so you could have a listen to that. | Task A／來源提示 | 錄音可支援 Task A，但答案須待 Stage 3 才取得。 | `paper3/2017-b1/super-curation-data.js:53` |
| 31 | `p1-route-task-a-business-matters-note-sheet` | Data File p.3 | Listening note-taking sheet for the radio panel show Business Matters | Task A／來源到訪 | 到達空白筆記表後返回指示，不預先透露錄音內容。 | `paper3/2017-b1/super-curation-data.js:54` |
| 32 | `p1-task-a-qab-contract` | Question-Answer Book p.1 | Complete the sales brochure below using information from the B1 Data File and your notes. | Task A／QAB 合約 | QAB 確認文類、現成模板及 Data File＋notes 的來源組合。 | `paper3/2017-b1/super-curation-data.js:55` |
| 33 | `p1-task-b-winners-confirmed` | Data File p.4 | we have now chosen the winners of the Jade Islands Home Viewing Day competition. | Task B／狀態限定 | 得獎者已選出；Task B 是通知，不是評選或邀請參賽。 | `paper3/2017-b1/super-curation-data.js:57` |
| 34 | `p1-task-b-genre-reader-email-winners` | Data File p.4 | Write them an email | Task B／文類與讀者 | 文類是電郵；them 回指已選出的得獎者。 | `paper3/2017-b1/super-curation-data.js:58` |
| 35 | `p1-task-b-purpose-tell-won` | Data File p.4 | telling them they’ve won. | Task B／目的 | 必須明確通知收件人已勝出。 | `paper3/2017-b1/super-curation-data.js:59` |
| 36 | `p1-task-b-required-date` | Data File p.4 | the date | Task B／內容 1 | 交代 Home Viewing Day 日期。 | `paper3/2017-b1/super-curation-data.js:60` |
| 37 | `p1-task-b-required-pickup-place` | Data File p.4 | where | Task B／內容 2 | 交代接載地點；不可只寫時間。 | `paper3/2017-b1/super-curation-data.js:61` |
| 38 | `p1-task-b-required-pickup-time` | Data File p.4 | when they will be picked up | Task B／內容 3 | 交代出發接載時間。 | `paper3/2017-b1/super-curation-data.js:62` |
| 39 | `p1-task-b-required-schedule-briefly` | Data File p.4 | Briefly tell them the schedule for the day | Task B／內容 4＋限定 | 概述當日流程；Briefly 限制篇幅及細節量。 | `paper3/2017-b1/super-curation-data.js:63` |
| 40 | `p1-task-b-required-dropoff-time` | Data File p.4 | when they’ll be dropped off. | Task B／內容 5 | 交代回程送抵時間。 | `paper3/2017-b1/super-curation-data.js:64` |
| 41 | `p1-task-b-source-whatsapp` | Data File p.4 | You can refer to our WhatsApp messages. | Task B／來源提示 | WhatsApp 是日期、餐飲、流程等資訊的來源路線；Stage 1 不取答案。 | `paper3/2017-b1/super-curation-data.js:65` |
| 42 | `p1-route-task-b-whatsapp` | Data File p.7 | WhatsApp messages between Gehry Zhang and Norman Kwok, 5 April | Task B／來源到訪 | 到達 WhatsApp 文件標題後返回指示。 | `paper3/2017-b1/super-curation-data.js:66` |
| 43 | `p1-task-b-source-bus-operator-email` | Data File p.4 | I’ve forwarded you my email exchange with the bus operator as well. | Task B／來源提示 | 巴士往來電郵是接送安排來源；不可在 Stage 1 先揭示最終時間。 | `paper3/2017-b1/super-curation-data.js:67` |
| 44 | `p1-route-task-b-bus-operator-email` | Data File p.8 | Email from Norman Kwok to Gehry Zhang, 6 April | Task B／來源到訪 | 到達轉寄的巴士電郵串標題後返回指示。 | `paper3/2017-b1/super-curation-data.js:68` |
| 45 | `p1-task-b-qab-contract` | Question-Answer Book p.2 | Write an email to the winners of the Jade Islands Home Viewing Day competition using information from the B1 Data File. | Task B／QAB 合約 | QAB 再確認文類、讀者、主題及 B1 Data File 來源。 | `paper3/2017-b1/super-curation-data.js:69` |
| 46 | `p1-task-b-word-limit` | Question-Answer Book p.2 | Write around 120 words. | Task B／篇幅限定 | 目標篇幅約 120 字。 | `paper3/2017-b1/super-curation-data.js:70` |
| 47 | `p1-task-c-genre-reader-reply-letter` | Data File p.4 | write a letter replying to the Jade Islands Residents’ Concern Group’s email. | Task C／文類與讀者 | 文類是回覆信；讀者是居民關注組。 | `paper3/2017-b1/super-curation-data.js:72` |
| 48 | `p1-route-task-c-residents-email` | Data File p.9 | Email from the Jade Islands Residents’ Concern Group, 3 April | Task C／來源到訪 | 同一文件在此作投訴及回覆對象來源，不沿用 Task A 的正面評語目的。 | `paper3/2017-b1/super-curation-data.js:73` |
| 49 | `p1-task-c-required-causes` | Data File p.4 | explain the cause of the problems | Task C／內容 1 | 必須解釋問題成因，不可只道歉或列出問題。 | `paper3/2017-b1/super-curation-data.js:74` |
| 50 | `p1-task-c-required-intended-solutions` | Data File p.4 | what DPP intends to do to solve them. | Task C／內容 2＋語氣限定 | 說明 DPP 打算採取的措施；intends to 不等於所有措施已完成。 | `paper3/2017-b1/super-curation-data.js:75` |
| 51 | `p1-task-c-source-engineering-report` | Data File p.4 | Have a look at the engineering report | Task C／來源提示 | 工程報告是鐵路問題及處理安排的來源；Stage 1 不抽取報告結論。 | `paper3/2017-b1/super-curation-data.js:76` |
| 52 | `p1-route-task-c-engineering-report` | Data File p.4 | Wright & Pei Construction Engineering Report | Task C／來源到訪 | 跳到同頁報告標題後返回 Norman 的指示。 | `paper3/2017-b1/super-curation-data.js:77` |
| 53 | `p1-task-c-source-whatsapp` | Data File p.4 | as well as our WhatsApp messages. | Task C／來源提示 | WhatsApp 在 Task C 用於問題處理，而不是 Task B 的活動安排。 | `paper3/2017-b1/super-curation-data.js:78` |
| 54 | `p1-route-task-c-whatsapp` | Data File p.7 | WhatsApp messages between Gehry Zhang and Norman Kwok, 5 April | Task C／來源到訪 | 同一文件按 Task C 目的重新建立路線，不預先揭示處理措施。 | `paper3/2017-b1/super-curation-data.js:79` |
| 55 | `p1-task-c-source-radio` | Data File p.4 | I also talked about this on the radio this week. | Task C／來源提示 | this 回指居民問題及 DPP 回應；錄音內容留待 Stage 3。 | `paper3/2017-b1/super-curation-data.js:80` |
| 56 | `p1-route-task-c-business-matters-note-sheet` | Data File p.3 | Listening note-taking sheet for the radio panel show Business Matters | Task C／來源到訪 | 到達空白筆記表後返回指示，不預先透露 Task C 錄音內容。 | `paper3/2017-b1/super-curation-data.js:81` |
| 57 | `p1-task-c-qab-contract` | Question-Answer Book p.3 | Write a letter to the Jade Islands Residents’ Concern Group using information from the B1 Data File and your notes. | Task C／QAB 合約 | QAB 確認文類、讀者及 Data File＋notes 的來源組合。 | `paper3/2017-b1/super-curation-data.js:82` |
| 58 | `p1-task-c-no-address` | Question-Answer Book p.3 | You do not need to write an address. | Task C／格式限定 | 不需地址；不要浪費篇幅自行補寫。 | `paper3/2017-b1/super-curation-data.js:83` |
| 59 | `p1-task-c-word-limit` | Question-Answer Book p.3 | Write around 120 words. | Task C／篇幅限定 | 目標篇幅約 120 字。 | `paper3/2017-b1/super-curation-data.js:84` |
| 60 | `p1-letter-thanks-not-content` | Data File p.4 | Thank you for all your hard work. | 全局／非內容 | 禮貌結語，不是三項任務的證據。 | `paper3/2017-b1/super-curation-data.js:86` |
| 61 | `p1-letter-signoff-not-content` | Data File p.4 | Regards | 全局／非內容 | 電郵結語，不是可用內容點。 | `paper3/2017-b1/super-curation-data.js:87` |
| 62 | `p1-letter-signature-norman-not-content` | Data File p.4 | Norman | 全局／非內容 | 署名確認作者，但不是三項任務內容。 | `paper3/2017-b1/super-curation-data.js:88` |
| 63 | `p1-stage-complete` | Stage 1 synthesis | Email from Norman Kwok to Gehry Zhang, 8 April | 全局／完成檢查 | 核對作者、身分、三項文類／讀者／內容、來源、限定及非內容後完成 Stage 1；不引入新事實。 | `paper3/2017-b1/super-curation-data.js:89` |

## Paper-derived route contract

| Origin step | Destination source heading | Required return behavior | Stage 1 disclosure boundary |
|---|---|---|---|
| `p1-situation-note-sheet-page-three` | `p1-route-global-business-matters-note-sheet` | Return to the page-2 instruction after confirming the blank note sheet. | No note answer, recording claim or task classification. |
| `p1-task-a-source-graphics` | `p1-route-task-a-graphics-email`, then `p1-route-task-a-graphics-continuation` | Return to the Task A instruction after confirming both graphics pages. | No map label, feature or sales fact. |
| `p1-task-a-source-residents-positive-comments` | `p1-route-task-a-residents-email` | Return to the Task A instruction. | No positive comment or complaint content. |
| `p1-task-a-source-radio` | `p1-route-task-a-business-matters-note-sheet` | Return to the Task A instruction. | No recording answer. |
| `p1-task-b-source-whatsapp` | `p1-route-task-b-whatsapp` | Return to the Task B instruction. | No date, meal, schedule or beach action. |
| `p1-task-b-source-bus-operator-email` | `p1-route-task-b-bus-operator-email` | Return to the Task B instruction. | No pickup/drop-off time or bus count. |
| `p1-task-c-genre-reader-reply-letter` | `p1-route-task-c-residents-email` | Return to the Task C instruction. | No complaint detail or requested remedy. |
| `p1-task-c-source-engineering-report` | `p1-route-task-c-engineering-report` | Return to the Task C instruction on the same printed page. | No engineering finding, working-hour update or completion claim. |
| `p1-task-c-source-whatsapp` | `p1-route-task-c-whatsapp` | Return to the Task C instruction. | No beach action or contractor detail. |
| `p1-task-c-source-radio` | `p1-route-task-c-business-matters-note-sheet` | Return to the Task C instruction. | No recording answer. |

## Stage 1 acceptance ledger

| Requirement | Authoritative proof required before completion |
|---|---|
| Exact sequence and step count | Reconcile all 63 paper-derived candidates against the 2017 B1 line-by-line file and both annotated screenshot PDFs; record every merge, split, insertion or deletion. |
| Exact targets | Every non-synthesis step resolves to one exact authored phrase or heading in the native 2017 B1 DOM; no paragraph-wide fallback for textual phrases. |
| Progressive reveal | Fresh entry shows only the current step. Next reveals exactly the deciding annotation; Previous removes every later annotation. |
| Five-stage rail | All five stages are visible for orientation; only Stage 1 is active/implemented in this release, subject to the exact 2017 reference behavior. |
| Source routes | Each route stops at a source heading or empty note sheet, then returns to the exact origin step without exposing Stage 2–5 evidence. |
| Navigation and counts | Previous/Next, picker, current counter and completed counter use stable IDs and remain truthful after direct selection and reverse traversal. |
| Help and bookmark | Help content and bookmark/star state are step-specific, keyboard accessible and persisted without changing learner source fields. |
| Spotlight | Enabled and disabled modes focus the same exact target; disabled mode does not change progression. |
| Saved re-entry | Beginning, middle and final stable IDs restore exactly after reload; a changed sequence migrates by ID, not raw index. |
| Stage completion | Only `p1-stage-complete` can complete Stage 1; no Stage 2–5 teaching content or answer is generated. |
| Regression safety | The existing native 13-page reader, translations, filters, editable fields and study-support persistence remain functional. |
| Visual evidence | Wide-desktop screenshots cover the first step, a middle requirement, a source route and the final step in both spotlight-relevant states required by the reference. |

## Reference provenance note

The named 2017 B1 line-by-line file, two annotated screenshot PDFs and year-specific Golden Manual were not present in the accessible workspace. This release therefore records those artifacts as unavailable instead of claiming they were reviewed. The implementation was derived from the exact 2017 B1 reconstructed source text, the established 2017 B2 product shell, the repository’s V7 Paper 3 requirements and the user’s explicit instruction to proceed. All 63 DOM targets and the complete interaction flow were independently exercised by the browser test documented in `docs/paper3/2017_B1_PART1_IMPLEMENTATION_AND_QA_REPORT.md`.
