(() => {
  'use strict';

  const situation = '#page-2 .situation-box';
  const letter = '#page-4 .commons-email .email-window';
  const letterBody = `${letter} .email-content`;
  const source = (id, page, selector, phrase, title, translation, explanation, help, extras = {}) => ({
    id, page, sourcePage: page, selector, phrase, title, translation, explanation, help,
    kind: 'hint', type: 5, ...extras
  });
  const noise = (id, page, selector, phrase, title, translation, explanation, help, extras = {}) => ({
    id, page, sourcePage: page, selector, phrase, title, translation, explanation, help,
    kind: 'noise', type: 6, ...extras
  });
  const task = (id, page, selector, phrase, taskId, title, translation, explanation, help, extras = {}) => ({
    id, page, sourcePage: page, selector, phrase, task: taskId, title, translation, explanation, help,
    kind: taskId, type: {A: 1, B: 2, C: 3}[taskId], ...extras
  });
  const route = (id, page, selector, phrase, taskId, title, routeLabel, translation, explanation, help) => ({
    id, page, sourcePage: page, selector, phrase, task: taskId || undefined, title, routeLabel,
    quote: `${routeLabel} → ${page}`, translation, explanation, help,
    sourceJump: true, kind: 'hint', type: 5
  });

  // Stage 1 follows the 2012 situation, Manjula's email, and the three QAB
  // contracts. Route steps stop at document headings and never expose evidence.
  const steps = [
    source('p1-situation-writer-nicky-leung', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'You are Nicky Leung.', '先確認寫作者身分', '你是 Nicky Leung。', 'Task A、B、C 都由 Nicky 執行。這句控制人稱、工作立場和署名，不是可直接搬入成品的內容。', '先把角色姓名寫在任務地圖頂部，再分別確認三項成品的讀者。'),
    source('p1-situation-employer-cultural-commons', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'You work for Cultural Commons', '補上機構身分', '你在 Cultural Commons 工作。', 'Nicky 代表 Cultural Commons 工作；三項文字都要保持機構人員的專業立場。', '機構身分控制語氣，但不代表每篇都要先介紹機構。'),
    noise('p1-situation-ngo-definition-context', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'which is a non-governmental organisation, an NGO, in Hong Kong.', 'NGO 定義只是背景', 'Cultural Commons 是香港的非政府機構。', '這句幫助你理解工作環境，但三項任務都沒有要求解釋 NGO 的定義。', '判斷是否取材，要看它有沒有回應明確任務要求。'),
    source('p1-situation-mission-newcomers', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'Cultural Commons helps people from different countries who come to live in Hong Kong.', '理解機構服務對象', 'Cultural Commons 幫助由不同國家來港定居的人。', '這句建立 Nicky 的工作立場，並解釋為何任務圍繞跨文化溝通和來港人士。', '它是共同情境；具體必寫內容仍以後面的指令為準。'),
    noise('p1-situation-fun-day-context', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'Your organisation is planning a Fun Day for a local community.', 'Fun Day 是錄音情境', '機構正為本地社區籌備 Fun Day。', 'Fun Day 解釋錄音的部分內容，但三項書面成品沒有要求介紹 Fun Day。', '要分清「錄音中要記下」與「會寫入 B2 成品」。'),
    source('p1-situation-boss-manjula-pillai', 'Data File p.2', `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, 'Your boss, Manjula Pillai, has asked you to do some tasks.', '辨認指示者與上下級關係', '你的上司 Manjula Pillai 請你完成幾項任務。', 'Manjula 是第 4 頁工作電郵的寄件人；下文是正式工作要求。', '「下達指示的人」與「成品的最終讀者」不是同一角色。'),
    source('p1-situation-recording-bookmark', 'Data File p.2', `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, 'You will listen to a recording of the weekly podcast programme Bookmark.', '錄音是正式來源', '你將收聽每週 podcast 節目《Bookmark》的錄音。', '這句確認錄音形式與節目名稱；真正可用內容要到 Podcast 階段逐點核實。', '本階段只建立來源，不猜錄音答案。'),
    source('p1-situation-interview-lionel-chan', 'Data File p.2', `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, 'In the podcast you will hear an interview with author Lionel Chan.', '確認錄音嘉賓', '錄音會播放作家 Lionel Chan 的訪問。', 'Lionel Chan 是受訪者，他的說法可能支援任務；但作家身分本身不是成品內容。', '先記誰說話，後續再核對他的具體資料。'),
    noise('p1-situation-five-minute-procedure', 'Data File p.2', `${situation} .bilingual:nth-of-type(3) p[lang="en"]`, 'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File for Part B1 and the Question-Answer Book and the Data File for Part B2.', '五分鐘是考試程序', '錄音前有五分鐘閱讀 B1 與 B2 的問答冊和資料檔。', '這是作答程序，不是 Task A、B 或 C 的寫作內容。', '程序要遵守，但不要把 five minutes 寫入成品。'),
    source('p1-situation-choose-one-part', 'Data File p.2', `${situation} .bilingual:nth-of-type(3) p[lang="en"]`, 'Remember you must choose to do the tasks in either Part B1 or Part B2.', '先選定 B1 或 B2', '你必須在 Part B1 和 Part B2 之間選一部作答。', '本課只分析 B2 的 Tasks 8–10。這是作答範圍限制，不是三篇成品的內容。', '選定 B2 後，所有任務地圖都只追蹤 Tasks 8–10。'),
    source('p1-situation-do-not-attempt-both', 'Data File p.2', `${situation} .bilingual:nth-of-type(3) p[lang="en"]`, 'Do NOT attempt both Parts B1 and B2.', '重要限制 · 不可兩部都做', '不要同時作答 Part B1 和 Part B2。', '這是明確禁止，不是建議。它控制考試行動，但不可寫入成品。', '遇到 Do NOT，要標成必須遵守的限制。'),
    source('p1-situation-follow-qab-recording', 'Data File p.2', `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, 'Complete the tasks by following the instructions in the Question-Answer Book that you choose and on the recording.', '兩處正式指示都要遵守', '按所選問答冊和錄音中的指示完成任務。', 'Question-Answer Book 確認文類、來源與字數；錄音可補充資料。只看其中一處可能漏掉要求。', '把「任務規格」和「可用證據」分開記錄。'),
    source('p1-situation-source-inventory', 'Data File p.2', `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, 'You will find all the information you need in the Question-Answer Book and Data File that you choose and on the recording.', '建立三類來源清單', '所需資料分布在所選問答冊、資料檔和錄音。', '完整答案必須以卷內這三類來源為準，不可憑常識補寫卷內沒有的資料。', '日後每個內容點都應能回指卷內來源。'),
    source('p1-situation-note-sheet-page-3', 'Data File p.2', `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, 'As you listen you can make notes on page 3 of the Data File.', '找到錄音筆記頁', '聽錄音時可在 Data File 第 3 頁記筆記。', '這是一條來源路線；Stage 1 只確認位置，不填入或揭示錄音答案。', '下一步只到第 3 頁確認筆記表。'),
    route('p1-route-global-bookmark-note-sheet', 'Data File p.3', '#page-3 .conference-notes h2', 'Listening note-taking sheet for podcast programme Bookmark', null, '來源路線 · Bookmark 筆記表', 'Bookmark 錄音筆記表', '已找到 Bookmark podcast 筆記表。', 'Stage 1 只建立路線；六個筆記欄和錄音答案留待 Podcast 階段。', '按下一步返回指示，不需在此填答案。'),
    noise('p1-situation-five-minute-repeat', 'Data File p.2', `${situation} .bilingual:nth-of-type(5) p[lang="en"]`, 'You will have five minutes to familiarize yourself with the Part B Question-Answer Book and the Data File.', '重複程序仍不是內容', '你有五分鐘熟悉 Part B 問答冊和資料檔。', '這句再次提醒閱讀程序，不屬任何一項寫作內容。', '可標為「遵守但不取材」。'),

    source('p1-letter-title-manjula-to-nicky', 'Data File p.4', '#page-4 .commons-email > h2', 'Email from Manjula Pillai to Nicky Leung', '定位三項工作指示電郵', 'Manjula Pillai 寄給 Nicky Leung 的電郵。', '這是三項任務的主指示文件，要與後面的資料文件分開。', '文件標題用來定位來源，不要抄進任何成品。'),
    source('p1-letter-recipient-nicky', 'Data File p.4', `${letter} .email-headers > div:nth-child(1)`, 'Nicky Leung', 'Boss letter 的收件人', '收件人是 Nicky Leung。', '這封指示電郵寫給你扮演的角色。Nicky 是執行者，不是三項成品的共同讀者。', '把工作電郵的收件人與每項成品的最終讀者分開。', {quote: 'To: Nicky Leung'}),
    source('p1-letter-writer-manjula', 'Data File p.4', `${letter} .email-headers > div:nth-child(2)`, 'Manjula Pillai', 'Boss letter 的寫作者', '寄件人是上司 Manjula Pillai。', '後面每個要求都由 Manjula 發出；它們屬正式工作指示。', '寄件人欄和結尾署名會互相確認寫作者。', {quote: 'From: Manjula Pillai'}),
    noise('p1-letter-date-chronology', 'Data File p.4', `${letter} .email-headers > div:nth-child(3)`, '30 March 2012', '日期只控制資料先後', '發送日期：2012 年 3 月 30 日。', '日期有助判斷資料時序，但三項成品都沒有要求交代這個發送日期。', '行政欄位可用來判斷關係，不等於正文內容。', {quote: 'Sent: 30 March 2012'}),
    source('p1-letter-subject-things-to-do', 'Data File p.4', `${letter} .email-headers > div:nth-child(4)`, 'Things to do', '主旨提示工作清單', '主旨：要處理的事情。', '下文依次分派 Task A、B、C；主旨本身沒有可直接作答的資料。', '先數清三項成果，避免把要求混成一篇。', {quote: 'Subject: Things to do'}),
    noise('p1-letter-greeting-not-content', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(1) p[lang="en"]`, 'Dear Nicky', '稱呼辨認關係，但不取材', '親愛的 Nicky。', '這是 Boss letter 的稱呼，只確認電郵關係，不是三項成品的內容。', '保留稱呼的文類功能，但不要把它收入內容筆記。'),
    source('p1-letter-three-things', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(2) p[lang="en"]`, "I've got three things for you to do.", '確認要交三項成品', '有三件事要你做。', '這句建立三份成品的結構。下文三個區塊分別對應 Task A、B、C。', '每讀一塊，都分開記「文類、讀者、必寫內容、來源、限制」。'),

    task('p1-task-a-survey-topic', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(3) p[lang="en"]`, "We're going to carry out an online survey about barriers to communication in Hong Kong.", 'A', 'Task A · 確認問卷主題', '機構將進行有關香港溝通障礙的網上問卷。', '這是 Task A 成品的使用情境：文字會放在一份網上問卷之前。', '它不是要你撰寫整份問卷。'),
    task('p1-task-a-genre-introduction', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(3) p[lang="en"]`, 'Please write an introductory paragraph', 'A', 'Task A · 文類是引言段落', '請撰寫一段引言。', '你要寫的是 introductory paragraph，不是電郵、報告或整份問卷。', '先確認文類，下一步再確認這段引言服務哪一個文件。'),
    task('p1-task-a-reader-survey-respondents', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(3) p[lang="en"]`, 'for the survey.', 'A', 'Task A · 用途與預期讀者', '這段引言會放在問卷之前。', '預期讀者是填寫這份網上問卷的人，不是 Manjula 或 Cultural Commons 同事。', '開頭要讓受訪者明白主題，再自然引出三項指定內容。'),
    source('p1-task-a-include-cue', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(3) p[lang="en"]`, 'Include:', 'Task A · Include 後面都是必寫', '「包括」代表後面的項目全都是要求。', 'Include 是要求訊號，不是可抄入引言的實質內容。', '看到 Include 後，要把每個項目分開列入檢查清單。', {task: 'A'}),
    task('p1-task-a-required-definition', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(4) p[lang="en"]`, 'what a barrier is', 'A', 'Task A · 定義 barrier', '解釋甚麼是 barrier。', '這是第一個必寫內容點。定義要由卷內來源找出，Stage 1 不預先揭示。', '先在 Task A 清單建立「barrier 定義」欄。', {point: '1'}),
    task('p1-task-a-required-hk-life-barriers', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(4) p[lang="en"]`, 'barriers related to the Hong Kong way of life', 'A', 'Task A · 香港生活方式障礙', '介紹與香港生活方式相關的障礙。', '只選擇能回應 Hong Kong way of life 的障礙，不要把所有溝通問題混在一起。', '來源要再用資料檔和錄音核實。', {point: '2'}),
    task('p1-task-a-required-effects-feelings', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(4) p[lang="en"]`, 'the effects of each barrier or how people feel as a result', 'A', 'Task A · 每項障礙的後果', '說明每項障礙的影響，或當事人因此的感受。', '不能只列障礙名稱；每項都要連接 effect 或 feeling。', '可用「障礙 → 影響／感受」雙欄格整理。', {point: '3'}),
    task('p1-task-a-restriction-no-body-language', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(5) p[lang="en"]`, "Don't mention barriers related to body language", 'A', 'Task A · 不可寫 body language', '不要提及與身體語言相關的障礙。', '這是 Task A 的明確排除條件。即使 body language 在卷內很顯眼，也不可放入這段 survey introduction。', '先建立禁用篩選條件，後續讀資料時就不會誤收。'),
    noise('p1-task-a-rationale-other-survey', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(5) p[lang="en"]`, 'as we did that in another survey.', '理由不是可用內容', '因為另一份問卷已經處理過身體語言。', '這句只解釋為何排除 body language，不是 Task A 需要向受訪者交代的內容。', '保留限制，但不把內部工作理由寫入成品。', {task: 'A'}),
    source('p1-task-a-source-living-newsletter', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(5) p[lang="en"]`, "Have a look at that 'Living in Hong Kong' newsletter article as a starting point.", 'Task A · 指定 newsletter 來源', '以《Living in Hong Kong》newsletter 文章作為起點。', '這是來源提示，不代表整篇文章都可直接使用。後續要再按內容要求和禁用條件篩選。', '下一步只定位這篇 newsletter。', {task: 'A'}),
    route('p1-route-a-living-newsletter', 'Data File p.7', '#page-7 .commons-newsletter > h2', 'Article from Living in Hong Kong newsletter', 'A', '來源路線 · Task A newsletter', 'Living in Hong Kong newsletter', '已找到《Living in Hong Kong》newsletter 文章。', 'Stage 1 只確認文件位置和 Task A 關係，不揭示當中的障礙或後果。', '真正內容留待 Data File 階段逐句核實。'),
    task('p1-task-a-qab-genre-topic', 'Question-Answer Book p.1', '#page-10 .commons-answer .bilingual p[lang="en"]', 'Write an introduction for the survey on barriers to communication', 'A', 'Task A · 問答冊確認成品', '為溝通障礙問卷撰寫引言。', '正式題面再次確認文類和主題，與 Manjula 的電郵一致。', '題面是任務合約，不是可逐字抄入引言的內容。'),
    task('p1-task-a-qab-sources', 'Question-Answer Book p.1', '#page-10 .commons-answer .bilingual p[lang="en"]', 'using information from the B2 Data File and your notes.', 'A', 'Task A · 必須結合兩類資料', '使用 B2 Data File 和你的筆記中的資料。', 'Task A 不能只靠其中一類來源。notes 指聽錄音時寫下的筆記。', '每個內容點都要有卷內根據。'),
    task('p1-task-a-qab-word-limit', 'Question-Answer Book p.1', '#page-10 .commons-answer .bilingual p[lang="en"]', 'You should write around 150 words.', 'A', 'Task A · 約 150 字', '應撰寫約 150 字。', '字數限制要你完成定義、合適障礙和後果，同時刪除不必要背景。', '字數本身不寫進成品。'),

    task('p1-task-b-genre-reader', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(6) p[lang="en"]`, 'We want to start a new advice page on our website', 'B', 'Task B · 文類與讀者', '機構想在自己的網站開設新的 advice page。', '成品是 Cultural Commons 網站的建議頁，預期讀者是查看網站並需要溝通建議的公眾。', '不要寫成電郵或學校 newsletter。'),
    noise('p1-task-b-monthly-series-context', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(6) p[lang="en"]`, 'focusing on a different area of communication each month.', '每月主題是網頁背景', '網頁每月會聚焦不同的溝通範疇。', '這句解釋網頁系列的設計，不是本月必須寫入的建議內容。', '「每月更換主題」不等於本月的具體作答要求。', {task: 'B'}),
    task('p1-task-b-focus-body-language', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(6) p[lang="en"]`, "This month's focus will be on body language.", 'B', 'Task B · 本月主題', '本月聚焦身體語言。', '這是 Task B 的主題範圍。它不可與 Task A 「不寫 body language」的限制互換。', '同一資料可能對 Task B 有用、對 Task A 卻禁用。'),
    source('p1-task-b-use-website-template', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(6) p[lang="en"]`, 'Use the website template to:', 'Task B · 必須用指定範本', '使用網站範本完成下列內容。', '這是格式與組織要求。問答冊的 BODY LANGUAGE 版面就是要填寫的範本。', '下一步只定位範本，不預先填入建議。', {task: 'B'}),
    route('p1-route-b-website-template', 'Question-Answer Book p.3', '#page-12 .advice-sheet > h3', 'BODY LANGUAGE', 'B', '來源路線 · Task B 網站範本', 'BODY LANGUAGE website template', '已找到 BODY LANGUAGE 網站範本。', 'Stage 1 只確認 Eye contact、Arms 和續頁 Standing 的結構，不填入答案。', '範本是成品表面；實質內容要等後續取證。'),
    task('p1-task-b-required-problems', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(7) p[lang="en"]`, 'explain the problems associated with each aspect of body language shown', 'B', 'Task B · 解釋每項問題', '解釋圖中每一種身體語言所帶來的問題。', '每個 aspect 都要有 problem；不能只給通用建議。', '按範本的三個部分分開整理。', {point: '1'}),
    task('p1-task-b-required-advice', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(7) p[lang="en"]`, 'give advice about body language related to each', 'B', 'Task B · 每項都要給建議', '就每一種身體語言分別提出建議。', '這與上一要求成對：problem 之後要接 advice。', '可用「問題 → 建議」配對檢查，確保三個 aspect 都完整。', {point: '2'}),
    source('p1-task-b-source-isobel-article', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(8) p[lang="en"]`, "Take a look at the extract from Isobel Tait's article 'A Review of Research into Body Language' as a starting point.", 'Task B · 指定 Isobel Tait 文章', '以 Isobel Tait 的《A Review of Research into Body Language》節錄作為起點。', '這是來源路線，as a starting point 不代表只可使用這一頁。錄音筆記也是正式來源。', '下一步只定位研究文章標題。', {task: 'B'}),
    route('p1-route-b-isobel-article', 'Data File p.6', '#page-6 .commons-research > h2', 'Extract from Isobel Tait’s article ‘A Review of Research into Body Language’', 'B', '來源路線 · Task B 研究文章', 'Isobel Tait body-language article', '已找到 Isobel Tait 的研究文章節錄。', 'Stage 1 只確認文件位置，不揭示圖表數值、問題或建議。', '後續要逐句判斷哪些資料對應 Eye contact、Arms 和 Standing。'),
    task('p1-task-b-qab-genre-reader', 'Question-Answer Book p.3', '#page-12 .commons-answer > .bilingual p[lang="en"]', 'Complete the advice page for the Cultural Commons website', 'B', 'Task B · 問答冊確認文類與讀者', '完成 Cultural Commons 網站的 advice page。', '正式題面確認成品屬於 Cultural Commons website，不是給 Manjula 的回信。', '使用直接、清楚、對公眾有幫助的 advice-page 語氣。'),
    task('p1-task-b-qab-sources', 'Question-Answer Book p.3', '#page-12 .commons-answer > .bilingual p[lang="en"]', 'using information from the B2 Data File and your notes.', 'B', 'Task B · 必須結合 Data File 與筆記', '使用 B2 Data File 和你的筆記中的資料。', '文章節錄不是唯一來源；錄音筆記也要納入核對。', '本階段只確認來源合約，不揭示筆記答案。'),
    task('p1-task-b-qab-word-limit', 'Question-Answer Book p.3', '#page-12 .commons-answer > .bilingual p[lang="en"]', 'Write around 200 words.', 'B', 'Task B · 約 200 字', '撰寫約 200 字。', '你要在有限篇幅內完成三組 problem-and-advice 配對。', '先確保每組都完整，再刪去重複解釋。'),

    task('p1-task-c-genre-short-article', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(9) p[lang="en"]`, 'Fairfax Secondary School has asked us to write a short article', 'C', 'Task C · 文類是短文', 'Fairfax Secondary School 請我們撰寫一篇短文。', '成品是 short article，作者立場仍是代表 Cultural Commons 的 Nicky。', '不要寫成給學校的私人電郵。'),
    task('p1-task-c-reader-school-newsletter', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(9) p[lang="en"]`, 'for their school newsletter.', 'C', 'Task C · 發佈平台與讀者', '文章會刊登在 Fairfax Secondary School 的學校 newsletter。', '預期讀者是學校 newsletter 的校內讀者，不是 Manjula 或研究專家。', '語氣應清楚、友善，讓學校社群易於理解。'),
    task('p1-task-c-special-edition-qualification', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(9) p[lang="en"]`, "It's a special edition for their Multi-Cultural Awareness Week.", 'C', 'Task C · 特刊情境', '這是 Multi-Cultural Awareness Week 的特別版。', '這個情境控制文章焦點和語氣：要對跨文化理解有幫助。', '這不等於要你介紹整個 Awareness Week 的活動。'),
    task('p1-task-c-required-practical-difficulties', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(9) p[lang="en"]`, 'the practical difficulties faced by people from different countries who come to live in Hong Kong', 'C', 'Task C · 來港人士的實際困難', '介紹由不同國家來港定居的人所面對的實際困難。', 'practical difficulties 是第一個主要內容組，具體項目要由統計、其他文件和錄音核實。', '本階段只建立欄位，不先填入困難清單。', {point: '1'}),
    task('p1-task-c-required-community-help', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(9) p[lang="en"]`, 'the help available from the community in Hong Kong.', 'C', 'Task C · 香港社區可提供的幫助', '介紹香港社區可向他們提供的幫助。', '每個難點應配對有卷內證據的幫助，不可自行發明服務。', '可用「困難 → 對應幫助」結構整理。', {point: '2'}),
    source('p1-task-c-command-write-article', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(10) p[lang="en"]`, 'Please write the article.', 'Task C · 正式行動指示', '請撰寫這篇文章。', '這句確認需要交出完整文章，但本身沒有新的可用內容。', '行動詞訊號要遵守，不要抄成文章句子。', {task: 'C'}),
    source('p1-task-c-source-lionel-statistics', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(10) p[lang="en"]`, "I found some statistics in one of Lionel Chan's research articles.", 'Task C · 指定統計來源', 'Manjula 在 Lionel Chan 其中一篇研究文章找到一些統計。', '這句指定統計的來源和可靠性，但尚未說明應採用哪些項目。', '下一步再跟「starting point」定位統計附錄。', {task: 'C'}),
    source('p1-task-c-source-statistics-starting-point', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(10) p[lang="en"]`, 'Use that as your starting point.', 'Task C · 以統計為起點', '以這些統計作為起點。', 'starting point 代表必須參考，但不代表只可用統計或可以不加篩選地使用全部項目。', '路線只帶你到文件標題，後續才研究篩選規則。', {task: 'C'}),
    route('p1-route-c-lionel-statistics', 'Data File p.8', '#page-8 .commons-stat-news > h2:first-of-type', 'Appendix of statistics from Lionel Chan’s research article Tracking Hong Kong Newcomers', 'C', '來源路線 · Task C 統計附錄', 'Lionel Chan research statistics', '已找到 Lionel Chan 研究文章的統計附錄。', 'Stage 1 只確認這份來源屬於 Task C，不揭示數值、多數規則或選擇結果。', '按下一步返回 Manjula 的指示。'),
    task('p1-task-c-space-200-words', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(10) p[lang="en"]`, "We've only been given space for 200 words", 'C', 'Task C · 版面只有 200 字空間', '只獲分配約 200 字的空間。', '這是外在篇幅限制，要你篩選有支持的主要困難和幫助。', '不要把 200 words 寫成文章內容。'),
    task('p1-task-c-make-about-that-length', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(10) p[lang="en"]`, "so make sure it's about that length.", 'C', 'Task C · 字數是必須遵守的資格', '所以要確保篇幅約為這個長度。', 'make sure 表示這不是隨意建議，而是完成成品時要檢查的要求。', '完稿後要做字數檢查，並保留兩個必寫內容組。'),
    source('p1-all-tasks-bookmark-notes', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(11) p[lang="en"]`, 'Remember that your notes from the Bookmark podcast will be useful for all of these.', '三項任務都要參考 Bookmark 筆記', '《Bookmark》podcast 筆記對三項任務都有用。', '這是跨任務的來源要求。它不表示每一個筆記欄都同時屬於 A、B、C。', '後續要按任務要求把錄音筆記分類。', {tagTasks: ['A', 'B', 'C']}),
    route('p1-route-all-bookmark-note-sheet', 'Data File p.3', '#page-3 .conference-notes h2', 'Listening note-taking sheet for podcast programme Bookmark', null, '來源路線 · 三項任務共用錄音', 'Bookmark notes for Tasks A, B and C', '已回到 Bookmark podcast 筆記表。', 'Stage 1 只確認這條共用來源路線；不顯示任何錄音答案或分類結果。', '真正的筆記填寫和分類留待後續階段。'),
    task('p1-task-c-qab-genre-reader', 'Question-Answer Book p.5', '#page-14 .commons-answer .bilingual p[lang="en"]', 'Write an article for Fairfax Secondary School’s newsletter', 'C', 'Task C · 問答冊確認成品與讀者', '為 Fairfax Secondary School 的 newsletter 撰寫文章。', '正式題面同時確認 article 文類、Fairfax newsletter 發佈平台和校內讀者。', '題面與 Manjula 電郵互相核對，不是額外一篇文字。'),
    task('p1-task-c-qab-sources', 'Question-Answer Book p.5', '#page-14 .commons-answer .bilingual p[lang="en"]', 'using information from the B2 Data File and your notes.', 'C', 'Task C · 必須結合 Data File 與錄音筆記', '使用 B2 Data File 和你的筆記中的資料。', '統計只是起點；Task C 還要結合 Data File 其他來源和 Bookmark 筆記。', '後續取證時，每個困難和幫助都要可回指來源。'),
    task('p1-task-c-qab-word-limit', 'Question-Answer Book p.5', '#page-14 .commons-answer .bilingual p[lang="en"]', 'Write around 200 words.', 'C', 'Task C · 問答冊再確認約 200 字', '撰寫約 200 字。', '題面與 Boss letter 的空間限制一致，因此約 200 字是已確認的正式要求。', '不要將「約」理解為可無限超出。'),
    noise('p1-letter-signoff-not-content', 'Data File p.4', `${letterBody} .bilingual:nth-of-type(12) p[lang="en"]`, 'Thanks for your help. Best Manjula', '禮貌結語與署名不取材', '「謝謝你的幫忙。Best，Manjula」', '這句確認電郵寫作者和上下級關係，但不是 Task A、B 或 C 的可用內容。', '把指示電郵的結語與三項成品各自需要的結語分開。'),
    {
      id: 'p1-stage-complete', page: 4, sourcePage: 'Stage 1 completion',
      selector: '#page-4 .commons-email > h2', phrase: 'Email from Manjula Pillai to Nicky Leung',
      title: 'Stage 1 完成 · 三項任務合約已建立', kind: 'complete', type: 5, final: true,
      translation: '已確認寫作者、讀者、文類、必須內容、指定來源、限制及不可誤用的語句。',
      explanation: '下一階段才會分類 Data File。現在不會顯示或實作 Data Categorization、Podcast、Data File 閱讀或 Writing。',
      help: '完成後可用步驟或書籤回看；返回較早步驟時，較後標記會隱藏。'
    }
  ];

  const ids = new Set();
  for (const step of steps) {
    if (!step.id || ids.has(step.id)) throw new Error(`Invalid or duplicate 2012 Stage 1 step ID: ${step.id}`);
    ids.add(step.id);
  }

  window.EDMUND_2012_B2_CURATION = Object.freeze({
    version: '2012-b2-part1-v2',
    storageKey: 'edmund-paper3-2012-b2-super-curation-v1',
    stages: Object.freeze([
      {id: 'instruction', label: '任務指示', enabled: true},
      {id: 'categorize', label: '資料分類', enabled: true},
      {id: 'podcast', label: '聽錄音', enabled: false, status: '未實作'},
      {id: 'data', label: '逐句取證', enabled: false, status: '未實作'},
      {id: 'writing', label: '三篇寫作', enabled: false, status: '未實作'}
    ]),
    steps: Object.freeze(steps.map(step => Object.freeze(step)))
  });
})();
