# 2020 B2 Super Curation Part 2 source mapping

Generated from `paper3/2020-b2/super-curation-data.js`. This map covers the complete Stage 2 Data Categorization sequence: one annotated boss-letter authority review, nine source documents, six podcast note-sheet sub-headings and one completion record. The classifications are initial source-planning hypotheses; they are not sentence-level answers.

| Order | Stable step ID | Source page | Reader target / document title | Initial classification | Initial reason shown to learner | Implementation location |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `2020-category-boss-letter-authority` | Data File p.4 · Stage 1 classification authority | #page-4 .star-email → “Email from Ellen Ochoa to Nico Lin” | Task A + Task B + Task C | 先把完整的 Stage 1 標註帶入 Stage 2，重溫三項任務合約，再用這些標註分類其餘資料。這封信是分類依據，不是另一份要分類的證據文件。 | `paper3/2020-b2/super-curation-data.js:579` |
| 2 | `2020-category-listening-note-sheet` | Data File p.3 | #page-3 .conference-notes > h2 → “Listening note-taking sheet for the Star Pod podcast” | Task A + Task C · 尚待確認 | 整份筆記表同時包含 Task A、Task C 和不取材分支；先暫標 A+C 並保持「尚待確認」，接着逐一標示六個 podcast 子標題。 | `paper3/2020-b2/super-curation-data.js:592` |
| 3 | `2020-category-note-mars-oxygen` | Data File p.3 · podcast sub-heading 1/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(1) → “Dangers of Mars: Oxygen” | 不屬 Task A／B／C · 不取材 | 這是 Mars 知識分支，不是 Tarkov、M.A.T. 或 Locae 任務；明確標示「不取材」。 | `paper3/2020-b2/super-curation-data.js:604` |
| 4 | `2020-category-note-mars-temperature` | Data File p.3 · podcast sub-heading 2/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(2) → “Dangers of Mars: Temperature” | 不屬 Task A／B／C · 不取材 | Mars 的溫度與 Tarkov 的季節不是同一來源；此子標題明確標示「不取材」。 | `paper3/2020-b2/super-curation-data.js:617` |
| 5 | `2020-category-note-mars-dust-storms` | Data File p.3 · podcast sub-heading 3/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(3) → “Dangers of Mars: Dust storms” | 不屬 Task A／B／C · 不取材 | 這仍是 Mars 的另一個錄音分支，沒有對應 Task A、B 或 C；明確標示「不取材」。 | `paper3/2020-b2/super-curation-data.js:630` |
| 6 | `2020-category-note-tarkov` | Data File p.3 · podcast sub-heading 4/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(4) → “Tarkov” | Task A | 子標題與 Task A 的 Planet Tarkov 活動及指定說話者直接吻合；明確標示 Task A。 | `paper3/2020-b2/super-curation-data.js:643` |
| 7 | `2020-category-note-adventure-camp` | Data File p.3 · podcast sub-heading 5/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(5) → “Star Pod Adventure Camp” | 不屬 Task A／B／C · 不取材 | 這是一般 Adventure Camp 分支，不回答 Tarkov 活動設計、M.A.T. 事故或 Locae 回覆；明確標示「不取材」。 | `paper3/2020-b2/super-curation-data.js:656` |
| 8 | `2020-category-note-open-day` | Data File p.3 · podcast sub-heading 6/6 | #page-3 .conference-notes .notes-form-body > h3:nth-of-type(6) → “Open Day” | Task C | Open Day 子標題連到 Task C 的 VIP 替代支援及特別嘉賓路線；明確標示 Task C。 | `paper3/2020-b2/super-curation-data.js:669` |
| 9 | `2020-category-management-committee-minutes` | Data File p.5 | #page-5 .meeting-sheet > h3 → “Minutes of Management Committee meeting” | Task A + Task B + Task C | 這是最清楚的多任務文件：三個議程標題分別對應 Tarkov、M.A.T. incident 和 Locae request，先標 A+B+C。 | `paper3/2020-b2/super-curation-data.js:682` |
| 10 | `2020-category-tarkov-powerpoint-slide` | Data File p.6 · upper document | #page-6 .star-slide-med > h2:nth-of-type(1) → “Planet Tarkov Problem-Solving Activity PowerPoint slide from last year” | Task A | 標題直接對應 Task A 的 Tarkov 活動，所以先標 A；但「from last year」同時警告內容可能已過時。 | `paper3/2020-b2/super-curation-data.js:694` |
| 11 | `2020-category-standard-medical-form` | Data File p.6 · lower document | #page-6 .star-slide-med > h2:nth-of-type(2) → “Standard Medical Examination Form” | Task B | 病人、醫生和檢查結論都與 M.A.T. 事故報告直接吻合，先標 Task B。 | `paper3/2020-b2/super-curation-data.js:706` |
| 12 | `2020-category-instructor-feedback` | Data File p.7 | #page-7 .star-feedback > h2 → “Instructors’ feedback from last year’s Planet Tarkov Problem-Solving Activity” | Task A | 標題與 Task A 的 Tarkov 活動直接吻合，而 Part 1 的會議路線亦明示使用這份回饋，先標 A。 | `paper3/2020-b2/super-curation-data.js:718` |
| 13 | `2020-category-locae-foundation-letter` | Data File p.8 | #page-8 .star-letter-page > h2 → “Letter from Locae Foundation” | Task C | 寄件人、請求信文類和 Part 1 的指定來源全部與 Task C 回覆電郵吻合，先標 C。 | `paper3/2020-b2/super-curation-data.js:730` |
| 14 | `2020-category-mat-engineering-assessment` | Data File p.9 | #page-9 .star-engineering > h2 → “Multi-Axis Trainer (M.A.T.) Engineering Assessment by Scotty Wong” | Task B | 機器名稱、工程師身分和事故日期均直接對應 Task B，先標 B。 | `paper3/2020-b2/super-curation-data.js:742` |
| 15 | `2020-category-star-pod-website` | Data File p.10 | #page-10 .star-web-page > h2 → “Star Pod Website” | Task C · 尚待確認 | 網站標題本身很廣，但可見的 Open Day 標題可能連到 Task C 的替代支援；先暫標 C，同時保留「尚待確認」。 | `paper3/2020-b2/super-curation-data.js:754` |
| 16 | `2020-category-space-capsule-feasibility` | Data File p.11 | #page-11 .star-engineering > h2 → “Space Capsule Transport Feasibility Assessment by Scotty Wong” | Task C | 評估對象、工程師和會議來源都指向 Locae 的借用請求，先標 Task C。 | `paper3/2020-b2/super-curation-data.js:766` |
| 17 | `2020-category-complete` | Stage 2 completion | Stage 2 完成 · 初始資料分類已保存 | Completion | 你已完成 9 份來源文件及 6 個 podcast 子標題的初始分類，並保留多任務、舊資料、不取材和尚待確認情況。 | `paper3/2020-b2/super-curation-data.js:778` |

## Coverage and invariants

- Stage 2 records: **17**; source documents: **9**; podcast sub-headings: **6**; unique IDs: **17**.
- Initial task patterns: A-only, B-only, C-only, A+C with uncertainty, A+B+C multi-task, and four explicit podcast branches marked not for A/B/C.
- Every non-final record stores title, document type, writer/speaker, intended reader, date/time, Part 1 source reference, initial tasks, possible later tasks, a Traditional Chinese reason, a revision reminder, a misclassification risk and contextual help.
- The six podcast sub-headings are individually mapped: Mars Oxygen, Mars Temperature and Mars Dust storms → not for A/B/C; Tarkov → Task A; Star Pod Adventure Camp → not for A/B/C; Open Day → Task C.
- Page 6 is split into two records because it contains two separately titled documents.
- The instruction email is the first Stage 2 authority-review step and is not treated as an evidence-document classification; its completed Stage 1 annotations remain visible throughout Stage 2.
- The terminal record is `2020-category-complete`; Stages 3–5 remain disabled and no Podcast, sentence-level Data File analysis or Writing content is implemented.
