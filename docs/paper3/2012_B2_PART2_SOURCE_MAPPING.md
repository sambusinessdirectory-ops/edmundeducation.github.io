# 2012 DSE Paper 3 B2 — Part 2 source mapping

This ledger covers Stage 2 / Data Categorization only. Each real step focuses an exact heading while the complete 2012 source document remains readable. “Possible after verification” is a learner-triggered revision route, not sentence-level evidence and not a Stage 3–5 answer.

| Stable step ID | 2012 source page | Document title / exact phrase | DOM target | Document / heading type | Initial classification | Reason for initial classification | Possible after verification | Implementation location |
|---|---|---|---|---|---|---|---|---|
| `p2-doc-bookmark-note-sheet` | Data File p.3 | Listening note-taking sheet for podcast programme Bookmark | `#page-3 .conference-notes > h2` | Listening note-taking sheet | Task A + Task B + Task C | Manjula 明確說 Bookmark 筆記對三項任務都有用，所以整份筆記表先標成多任務來源：Task A + Task B + Task C。 | Task A + Task B + Task C | `paper3/2012-b2/super-curation-stage2-data.js:15` |
| `p2-doc-boss-email` | Data File p.4 | Email from Manjula Pillai to Nicky Leung | `#page-4 .commons-email > h2` | Workplace instruction email | 只屬指示 | 這封電郵建立三項任務、指定來源和限制，是「任務合約」，不是放入 A、B、C 成品的證據。先標「只屬指示」。 | 只屬指示 | `paper3/2012-b2/super-curation-stage2-data.js:24` |
| `p2-doc-nepalese-blog` | Data File p.5 | Extract from a Nepalese teenager’s blog | `#page-5 .commons-blog > h2` | Personal blog extract | Task C | 只看標題，最明顯的是來港人士的個人經驗，因此先標 Task C。 | Task A + Task B + Task C | `paper3/2012-b2/super-curation-stage2-data.js:33` |
| `p2-doc-isobel-research` | Data File p.6 | Extract from Isobel Tait’s article ‘A Review of Research into Body Language’ | `#page-6 .commons-research > h2` | Research-review extract | Task B | 標題直接對應 body language，而且 Manjula 已把它指定為 Task B 的 starting point，所以先標 Task B。 | Task B | `paper3/2012-b2/super-curation-stage2-data.js:42` |
| `p2-doc-living-newsletter` | Data File p.7 | Article from Living in Hong Kong newsletter | `#page-7 .commons-newsletter > h2` | Newsletter interview article | Task A | Manjula 指定這篇文章作 Task A 的 starting point，所以先標 Task A。 | Task A + Task C | `paper3/2012-b2/super-curation-stage2-data.js:51` |
| `p2-doc-lionel-statistics` | Data File p.8 | Appendix of statistics from Lionel Chan’s research article Tracking Hong Kong Newcomers | `#page-8 .commons-stat-news > h2:first-of-type` | Statistical appendix | Task C | Manjula 明確指出 Lionel Chan 的 statistics 是 Task C 的 starting point，所以先標 Task C。 | Task C | `paper3/2012-b2/super-curation-stage2-data.js:60` |
| `p2-doc-kowloon-herald` | Data File p.8 | Article from the Kowloon Herald, 15th February 2012 | `#page-8 .commons-stat-news > h2:nth-of-type(2)` | Newspaper article | Task C | 標題顯示這是另一份新聞文件；它位於 newcomer 資料組內，先按 Task C 候選來源處理。 | Task C | `paper3/2012-b2/super-curation-stage2-data.js:69` |
| `p2-doc-cultural-commons-webpage` | Data File p.9 | Cultural Commons webpage | `#page-9 .commons-website > h2` | Organisation webpage | Task C | 機構與服務對象都指向來港人士，最可能支援 Task C 的「community help」，所以先標 Task C。 | Task C | `paper3/2012-b2/super-curation-stage2-data.js:78` |
| `p2-note-fun-day-details` | Data File p.3 | Fun Day details | `#page-3 .notes-form-body h3:nth-of-type(1)` | Authentic listening-note heading | 未確定 | 三項寫作合約都沒有要求介紹 Fun Day。只看欄目時不能硬分到 A、B 或 C，所以標「未確定」。 | 未確定 | `paper3/2012-b2/super-curation-stage2-data.js:87` |
| `p2-note-body-language` | Data File p.3 | Body language | `#page-3 .notes-form-body h3:nth-of-type(2)` | Authentic listening-note heading | Task B | 欄目名稱直接吻合 Task B 本月主題，先標 Task B。 | Task B | `paper3/2012-b2/super-curation-stage2-data.js:96` |
| `p2-note-lionel-chan` | Data File p.3 | Lionel Chan | `#page-3 .notes-form-body h3:nth-of-type(3)` | Authentic listening-note heading | 未確定 | 人名只確認資料來源，未說明資料屬於哪項寫作，因此先標「未確定」。 | 未確定 | `paper3/2012-b2/super-curation-stage2-data.js:105` |
| `p2-note-communication-barriers` | Data File p.3 | Communication barriers | `#page-3 .notes-form-body h3:nth-of-type(4)` | Authentic listening-note heading | Task A | 欄目名稱直接吻合 Task A 的 survey topic，先標 Task A。 | Task A | `paper3/2012-b2/super-curation-stage2-data.js:114` |
| `p2-note-practical-difficulties` | Data File p.3 | Practical difficulties newcomers to Hong Kong face | `#page-3 .notes-form-body h3:nth-of-type(5)` | Authentic listening-note heading | Task C | 欄目名稱直接吻合 Task C 第一個必寫內容組，先標 Task C。 | Task C | `paper3/2012-b2/super-curation-stage2-data.js:123` |
| `p2-note-lionel-book` | Data File p.3 | Lionel Chan’s book ‘An Immigrant’s Song’ | `#page-3 .notes-form-body h3:nth-of-type(6)` | Authentic listening-note heading | 未確定 | 三項工作合約沒有要求介紹 Lionel Chan 的書；只看書名不足以分到 A、B 或 C，所以先標「未確定」。 | 未確定 | `paper3/2012-b2/super-curation-stage2-data.js:132` |

## Scope controls

- Exact Part 2 step count: **14**.
- Category steps: **14** (eight official source documents and six authentic note-sheet headings).
- Control steps: **0**. Entry opens the first real source; the last real classification completes Stage 2.
- Stage 2 focuses the current heading without hiding source words, Chinese translations, note fields, surrounding pages or the original-scan disclosure.
- `categoryInitialSelections` retains the learner's first confirmed choice; `categorySelections` may later change without rewriting that history.
- Previous navigation reprojects only stamps at or before the visible step.
- Podcast answers, sentence-level evidence, evidence banking and writing are not implemented or revealed.
