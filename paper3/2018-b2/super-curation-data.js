(() => {
  'use strict';

  const steps = [
    {
      id: 'p1-writer-identity-name', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'You are Sammy Tsang.', title: '先確認你是誰', kind: 'hint',
      explanation: ['你要以 Sammy Tsang 的身分完成三項工作。這是寫作者身分，不是可直接搬進答案的內容。'],
      help: '看到「You are ...」時，先在草稿頂部寫下角色姓名，避免用錯人稱或署名。'
    },
    {
      id: 'p1-writer-identity-employer', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'You work for a board game company called Griffin Workshop in Hong Kong.', title: '補上工作身分', kind: 'hint',
      explanation: ['你代表 Griffin Workshop 工作。三篇文字都應保持公司內部人員的立場。'],
      help: '這句決定你的機構身分；寫作時毋須逐字自我介紹，除非文類需要。'
    },
    {
      id: 'p1-context-small-company-not-content', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'It is a small company set up by some friends.', title: '背景資料不等於任務內容', kind: 'noise',
      explanation: ['這句只交代公司背景；Boss letter 沒有要求你在三篇文字中介紹公司規模或創辦經過。'],
      help: '判斷可用內容的標準是：它是否回答某項明確要求，而不是它是否看起來有趣。'
    },
    {
      id: 'p1-context-current-project', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'It is now working on its latest board game Escape to Hong Kong Island.', title: '找出共同項目', kind: 'hint',
      explanation: ['三項任務都圍繞新桌遊 Escape to Hong Kong Island。這是共同情境，用來理解後面的指示。'],
      help: '把遊戲名稱準確抄到草稿標題旁，避免之後混淆產品名稱。'
    },
    {
      id: 'p1-instruction-owner-boss', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'Your boss, Angel Fu, has asked you to do some tasks.', title: '確認指示者與關係', kind: 'hint',
      explanation: ['Angel Fu 是你的上司，也是第 4 頁電郵的寄件人。這個關係影響你理解指示，但不是三篇答案的內容點。'],
      help: '先把「誰下達指示」和「最後文章寫給誰」分開；兩者未必相同。'
    },
    {
      id: 'p1-global-source-podcast', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(2) p[lang="en"]',
      phrase: 'You will listen to a recording of the weekly podcast programme The Classical.', title: '錄音是正式資料來源', kind: 'hint',
      explanation: ['The Classical podcast 是本卷的資料來源之一。Part 1 只辨認路線，暫不讀取或揭示錄音答案。'],
      help: '留意「will listen」是工作流程指示；真正可用內容要到 Podcast 階段逐點核實。'
    },
    {
      id: 'p1-global-source-speakers', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(2) p[lang="en"]',
      phrase: 'In the podcast you will hear an interview with Angel Fu and Eric Park, a well-known board game designer.', title: '記住錄音中的說話者', kind: 'hint',
      explanation: ['錄音訪問 Angel Fu 和 Eric Park。Eric Park 的專業身分有助判斷意見來源，但此句本身沒有提供他的具體意見。'],
      help: '不要把「well-known board game designer」誤當成某項任務要求的內容。'
    },
    {
      id: 'p1-global-note-taking-action', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(2) p[lang="en"]',
      phrase: 'Take notes under the appropriate headings.', title: '按標題記筆記', kind: 'hint',
      explanation: ['這是聆聽操作指示：答案應放在合適的筆記欄。它不是可寫進三篇文章的內容。'],
      help: 'Part 3 才會逐欄處理筆記；Part 1 只記住這項操作要求。'
    },
    {
      id: 'p1-preparation-five-minutes', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks.', title: '五分鐘是考試程序', kind: 'noise',
      explanation: ['這句說明閱讀時間和程序，不是任何一篇寫作的內容要求。'],
      help: '程序資料要遵守，但不要把「five minutes」寫進報告或電郵。'
    },
    {
      id: 'p1-global-authority-qab-recording', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'Complete the tasks by following the instructions in the Question-Answer Book and on the recording.', title: '兩處指示都要遵守', kind: 'hint',
      explanation: ['任務要求同時來自 Question-Answer Book 和錄音；只看其中一處可能漏掉限制或更新。'],
      help: '本階段先讀 Boss letter；Question-Answer Book 的字數與作答頁仍是正式限制。'
    },
    {
      id: 'p1-global-source-inventory', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.', title: '建立三類來源清單', kind: 'hint',
      explanation: ['完整資料分布在 Question-Answer Book、Data File 和錄音。不能憑常識補寫卷內沒有的資料。'],
      help: '每個內容點都應能回指至少一個卷內來源。'
    },
    {
      id: 'p1-global-note-sheet-location', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'As you listen, you can make notes on page 3 of the Data File.', title: '找到錄音筆記頁', kind: 'hint',
      explanation: ['Data File 第 3 頁是錄音筆記表。現在只記住位置，不提前填寫任何答案。'],
      help: '這是一條路線提示；可用證據要等實際聆聽後才確認。'
    },
    {
      id: 'p1-preparation-repeat-not-content', page: 2, sourcePage: 32,
      selector: '#page-2 .game-situation .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File.', title: '重複程序仍不是內容', kind: 'noise',
      explanation: ['這句再次提示五分鐘閱讀時間。它不屬 Task A、B 或 C 的寫作內容。'],
      help: '看到重複的考試程序，可在分析中標為「遵守但不取材」。'
    },
    {
      id: 'p1-letter-intended-recipient-sammy', page: 4, sourcePage: 34,
      selector: '#page-4 .email-headers > div:nth-child(1)', phrase: 'Sammy Tsang',
      marks: [],
      quote: 'To: Sammy Tsang', title: 'Boss letter 的收件人', kind: 'hint',
      explanation: ['這封任務電郵寫給 Sammy Tsang，也就是你扮演的角色。'],
      help: '收件人欄確認你是執行者；它不是三篇成品的最終讀者。'
    },
    {
      id: 'p1-letter-writer-angel-fu', page: 4, sourcePage: 34,
      selector: '#page-4 .email-headers > div:nth-child(3)', phrase: 'Angel Fu',
      marks: [],
      quote: 'From: Angel Fu', title: 'Boss letter 的寫作者', kind: 'hint',
      explanation: ['Angel Fu 是任務指示的寫作者，也是 Sammy 的上司。'],
      help: '後面每項「please」和「remember」都由 Angel 發出。'
    },
    {
      id: 'p1-letter-subject-project-scope', page: 4, sourcePage: 34,
      selector: '#page-4 .email-headers > div:nth-child(4)', phrase: 'Things to do for Escape to Hong Kong Island',
      marks: [],
      quote: 'Subject: Things to do for Escape to Hong Kong Island', title: '主旨界定任務範圍', kind: 'hint',
      explanation: ['主旨顯示這是一封工作清單，三項工作都與 Escape to Hong Kong Island 有關。'],
      help: 'Subject 是方向提示，不應取代每一點的具體要求。'
    },
    {
      id: 'p1-letter-greeting-not-content', page: 4, sourcePage: 34,
      selector: '#page-4 .email-content .bilingual:nth-of-type(1) p[lang="en"]',
      phrase: 'Dear Sammy', title: '稱呼用來辨認關係', kind: 'noise',
      explanation: ['「Dear Sammy」是 Boss letter 的稱呼，不是三項寫作可用的內容。'],
      help: '分析信件時保留稱呼的文類功能，但不要把它收入內容筆記。'
    },
    {
      id: 'p1-letter-three-deliverables', page: 4, sourcePage: 34,
      selector: '#page-4 .email-content .bilingual:nth-of-type(2) p[lang="en"]',
      phrase: 'Could you please do the following three things for me?', title: '先數清楚三項成果', kind: 'hint',
      marks: [],
      explanation: ['Angel 明確要求三件事。接下來依次把它們標為 Task A、Task B、Task C。'],
      help: '先確認成果數目，能防止把三項要求混成一篇文章。'
    },
    {
      id: 'p1-task-a-options-context', page: 4, sourcePage: 34, task: 'A',
      selector: '#page-4 .email-content .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'In our last company meeting in March we discussed two funding options for Escape to Hong Kong Island: Gamezstart and the Acorn Grant.',
      marks: [['two funding options for Escape to Hong Kong Island: Gamezstart and the Acorn Grant', 'A']],
      title: 'Task A · 比較對象', kind: 'A',
      explanation: ['比較對象只有兩個：Gamezstart 和 Acorn Grant。三月會議是背景時間。'],
      help: '先圈出兩個選項名稱；之後所有優缺點都要清楚對應其中一個。'
    },
    {
      id: 'p1-task-a-purpose-next-meeting', page: 4, sourcePage: 34, task: 'A',
      selector: '#page-4 .email-content .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'We decided to look into these further and report back at the next meeting.',
      marks: [['report back at the next meeting', 'A']],
      title: 'Task A · 寫作目的', kind: 'A',
      explanation: ['報告的目的，是進一步研究兩個方案並在下一次會議匯報。'],
      help: '「report back」提供目的和正式語氣，但未提供任何方案優缺點。'
    },
    {
      id: 'p1-task-a-genre-and-reader', page: 4, sourcePage: 34, task: 'A',
      selector: '#page-4 .email-content .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'Write a funding report for the company meeting next week.',
      marks: [['a funding report', 'A'], ['company meeting next week', 'A']],
      title: 'Task A · 文類與讀者情境', kind: 'A',
      explanation: ['文類是 funding report；使用場合是下週的 company meeting，因此讀者是公司內部會議參與者。'],
      help: '報告應有清楚標題和分項，不應寫成私人電郵。'
    },
    {
      id: 'p1-task-a-required-content-comparison', page: 4, sourcePage: 34, task: 'A',
      selector: '#page-4 .email-content .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'Summarize the advantages and disadvantages of each funding option.',
      marks: [['advantages', 'A', '1'], ['disadvantages', 'A', '2'], ['each funding option', 'A']],
      title: 'Task A · 必須內容', kind: 'A', points: ['兩個方案的 advantages', '兩個方案的 disadvantages'],
      explanation: ['每個方案都要交代優點和缺點；只寫其中一面或只寫其中一個方案都不完整。'],
      help: '在草稿畫 2 × 2 表格：兩個方案 × 優點／缺點。'
    },
    {
      id: 'p1-task-a-source-instruction', page: 4, sourcePage: 34, task: 'A',
      selector: '#page-4 .email-content .bilingual:nth-of-type(3) p[lang="en"]',
      phrase: 'Start by listening to the The Classical podcast and by having a look at the MelakaBank homepage.',
      marks: [['The Classical podcast', 'hint'], ['MelakaBank homepage', 'hint']],
      title: 'Task A · 指定起點', kind: 'hint',
      explanation: ['這句指定兩條來源路線：The Classical podcast 和 MelakaBank homepage。來源名稱本身不是可直接寫進報告的優缺點。'],
      help: '下一步只到來源頁確認位置，不會提前揭示 Part 3 或 Part 4 的證據。'
    },
    {
      id: 'p1-route-a-podcast-note-sheet', page: 3, sourcePage: 33, task: 'A', sourceJump: true,
      selector: '#page-3 .game-notes h2', phrase: 'Listening note-taking sheet for the podcast',
      quote: 'The Classical podcast → Data File page 3 note sheet', title: '來源路線 · Task A Podcast', kind: 'hint',
      explanation: ['已找到第 3 頁錄音筆記表。Part 1 只建立路線；錄音內容留待 Podcast 階段。'],
      help: '按「下一步」前往另一個指定來源；不需在此填答案。'
    },
    {
      id: 'p1-route-a-melakabank-homepage', page: 6, sourcePage: 36, task: 'A', sourceJump: true,
      selector: '#page-6 .game-bank h2', phrase: 'MelakaBank Acorn Grant Homepage',
      quote: 'MelakaBank homepage → Data File pages 6–7', title: '來源路線 · Task A MelakaBank', kind: 'hint',
      explanation: ['已找到 MelakaBank Acorn Grant Homepage。現在只確認文件位置和 Task A 關係，不讀取優缺點。'],
      help: '返回 Boss letter 後繼續 Task B。'
    },
    {
      id: 'p1-task-b-event-purpose', page: 4, sourcePage: 34, task: 'B',
      selector: '#page-4 .email-content .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'We are running a competition for Escape to Hong Kong Island at Crossroads Game Café, a local gaming café, so that people can try out the game.',
      marks: [['a competition for Escape to Hong Kong Island', 'B'], ['Crossroads Game Café', 'B'], ['so that people can try out the game', 'B']],
      title: 'Task B · 活動與目的', kind: 'B',
      explanation: ['活動是在 Crossroads Game Café 舉行的遊戲比賽，目的讓人試玩 Escape to Hong Kong Island。'],
      help: '這句交代電郵背景；細節仍要依後續來源的最後決定更新。'
    },
    {
      id: 'p1-task-b-genre-reader-content', page: 4, sourcePage: 34, task: 'B',
      selector: '#page-4 .email-content .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'Send the café an email to bring them up to date on what we’ve decided and what we need.',
      marks: [['the café', 'B'], ['an email', 'B'], ['what we’ve decided', 'B', '1'], ['what we need', 'B', '2']],
      title: 'Task B · 文類、讀者與內容', kind: 'B', points: ['已決定的事項', '我們需要咖啡店配合的事項'],
      explanation: ['文類是 email；讀者是 Crossroads Game Café。內容要分清「已決定甚麼」和「需要甚麼」。'],
      help: '「bring them up to date」表示要交代最新決定，不可抄用已被更改的舊建議。'
    },
    {
      id: 'p1-task-b-source-instruction', page: 4, sourcePage: 34, task: 'B',
      selector: '#page-4 .email-content .bilingual:nth-of-type(4) p[lang="en"]',
      phrase: 'Start by looking at my email exchange with Tommy about this.',
      marks: [['my email exchange with Tommy', 'hint']],
      title: 'Task B · 指定來源', kind: 'hint',
      explanation: ['Angel 指定先看他與 Tommy 的電郵往來。這是來源提示，不是可直接放入電郵的內容。'],
      help: '下一步只定位該文件，實際決定留待 Data File 閱讀階段核實。'
    },
    {
      id: 'p1-route-b-angel-tommy-email', page: 9, sourcePage: 39, task: 'B', sourceJump: true,
      selector: '#page-9 .game-email-thread h2', phrase: 'Email from Angel Fu to Tommy Chen',
      quote: 'Angel Fu ↔ Tommy Chen email exchange → Data File page 9', title: '來源路線 · Task B 電郵往來', kind: 'hint',
      explanation: ['已找到 Angel 與 Tommy 的電郵往來。Part 1 只標記 Task B 路線，不揭示往來中的決定。'],
      help: '按「下一步」返回 Boss letter，繼續 Task C。'
    },
    {
      id: 'p1-task-c-genre-reader-purpose', page: 4, sourcePage: 34, task: 'C',
      selector: '#page-4 .email-content .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'Please email Ryan Au, the artist, and give him some feedback on the samples he sent us for Escape to Hong Kong Island.',
      marks: [['email Ryan Au, the artist', 'C'], ['give him some feedback', 'C'], ['the samples he sent us for Escape to Hong Kong Island', 'C']],
      title: 'Task C · 文類、讀者與目的', kind: 'C',
      explanation: ['文類是 email；讀者是畫師 Ryan Au；目的回應他為遊戲提交的美術樣本。'],
      help: 'Ryan 是外部創作者，語氣要專業、具體並尊重。'
    },
    {
      id: 'p1-task-c-source-questionnaire-staff', page: 4, sourcePage: 34, task: 'C',
      selector: '#page-4 .email-content .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'Have a look at the results of the questionnaire and our staff’s various comments.',
      marks: [['results of the questionnaire', 'hint'], ['our staff’s various comments', 'hint']],
      title: 'Task C · 兩組書面來源', kind: 'hint',
      explanation: ['要查看 questionnaire results 和 staff comments。這兩個來源名稱不是回饋結論本身。'],
      help: '接下來只定位問卷與員工評論所在文件。'
    },
    {
      id: 'p1-route-c-questionnaire-results', page: 8, sourcePage: 38, task: 'C', sourceJump: true,
      selector: '#page-8 .game-questionnaire h2', phrase: 'Questionnaire results',
      quote: 'Questionnaire results → Data File page 8', title: '來源路線 · Task C 問卷結果', kind: 'hint',
      explanation: ['已找到第 8 頁問卷結果。Part 1 不解讀圖表，也不提前判定哪些設計成功。'],
      help: '圖表分析屬後續 Data File 階段。'
    },
    {
      id: 'p1-route-c-staff-comments', page: 10, sourcePage: 40, task: 'C', sourceJump: true,
      selector: '#page-10 .game-skype h2', phrase: 'Skype chat between Angel Fu, Tommy Chen, Mabel Lau and Sammy Tsang',
      quote: 'Staff comments → Data File pages 10–11', title: '來源路線 · Task C 員工評論', kind: 'hint',
      explanation: ['員工評論分布在第 10 頁 Skype 對話和第 11 頁 Mabel 的電郵。現在只建立來源路線。'],
      help: '不要在 Part 1 抄出任何具體評論；下一步返回內容要求。'
    },
    {
      id: 'p1-task-c-required-content', page: 4, sourcePage: 34, task: 'C',
      selector: '#page-4 .email-content .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'Summarize what is successful and what needs to be changed in the final artwork.',
      marks: [['what is successful', 'C', '1'], ['what needs to be changed in the final artwork', 'C', '2']],
      title: 'Task C · 必須內容', kind: 'C', points: ['成功之處', '最終美術需要修改之處'],
      explanation: ['回饋必須同時總結成功之處和需要修改之處，並把修改指向 final artwork。'],
      help: '用「保留／修改」兩欄整理資料，避免只有批評而沒有肯定。'
    },
    {
      id: 'p1-task-c-source-podcast', page: 4, sourcePage: 34, task: 'C',
      selector: '#page-4 .email-content .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'Eric Park had some interesting things to say on this as well on the podcast.',
      marks: [['Eric Park', 'hint'], ['the podcast', 'hint']],
      title: 'Task C · Podcast 亦是來源', kind: 'hint',
      explanation: ['Eric Park 在 podcast 的相關意見亦要納入來源核對；「interesting things」沒有透露具體內容。'],
      help: '不要猜測他的意見。Part 3 聽到原話後才可採用。'
    },
    {
      id: 'p1-route-c-podcast-note-sheet', page: 3, sourcePage: 33, task: 'C', sourceJump: true,
      selector: '#page-3 .game-notes h2', phrase: 'Listening note-taking sheet for the podcast',
      quote: 'Eric Park podcast comments → Data File page 3 note sheet', title: '來源路線 · Task C Podcast', kind: 'hint',
      explanation: ['已再次找到錄音筆記表，今次標記 Task C 的美術回饋路線；答案仍留待 Podcast 階段。'],
      help: '按「下一步」回到 Boss letter 的語氣限制。'
    },
    {
      id: 'p1-task-c-tone-qualification', page: 4, sourcePage: 34, task: 'C',
      selector: '#page-4 .email-content .bilingual:nth-of-type(5) p[lang="en"]',
      phrase: 'Remember, try not to upset the artist.', title: 'Task C · 重要語氣限制', kind: 'C',
      marks: [['try not to upset the artist', 'C']],
      explanation: ['回饋要誠實，但措辭不能令畫師難受。這是必須遵守的 qualification，不是額外內容點。'],
      help: '使用具體、建設性的表達，例如先肯定成功部分，再禮貌提出修改需要。'
    },
    {
      id: 'p1-letter-closing-thanks-not-content', page: 4, sourcePage: 34,
      selector: '#page-4 .email-content .bilingual:nth-of-type(6) p[lang="en"]',
      phrase: 'Thanks', title: '結語不是任務內容', kind: 'noise',
      explanation: ['「Thanks」是 Angel 的禮貌結語，不應收入任何一項內容筆記。'],
      help: '文類元素可以幫助辨認文件，但不一定是答案資料。'
    },
    {
      id: 'p1-letter-signature-writer-confirmation', page: 4, sourcePage: 34,
      selector: '#page-4 .email-content .bilingual:nth-of-type(7) p[lang="en"]',
      phrase: 'Angel', title: '署名再次確認指示者', kind: 'noise',
      explanation: ['署名確認任務由 Angel 發出；它不是三篇成品的署名，也不是可用內容。'],
      help: '三項成品均由 Sammy 執行，不要誤以 Angel 的名字署名。'
    },
    {
      id: 'p1-stage-complete', page: 4, sourcePage: 34, final: true,
      selector: '#page-4 .game-email', phrase: '', quote: 'Part 1 complete · Boss letter fully mapped',
      title: 'Stage 1 完成 · 任務地圖已建立', kind: 'hint',
      explanation: ['你已確認寫作者身分、三種文類與讀者、Task A／B／C 的必要內容、所有明示來源，以及不能誤當內容的程序與禮貌語。', 'Part 2–5 尚未開始；來源內的證據、錄音答案和寫作內容仍保持隱藏。'],
      help: '在開始 Part 2 前，先用書籤重溫仍不確定的步驟。'
    }
  ];

  const categories = [
    {
      id: '2018-category-anita-gamezstart-blog', page: 5, sourcePage: 35,
      selector: '#page-5 .game-blog h2', title: 'Anita Chumak’s Personal Blog',
      documentType: '個人網誌', writer: 'Anita Chumak', intendedReader: '一般桌遊讀者／網誌訪客', date: '2018 年 3 月 6 日（留言：3 月 8、12 日）',
      part1Reference: 'Task A 要比較 Gamezstart 與 Acorn Grant。', initialTasks: ['A'], possibleFinalTasks: ['A'],
      explanation: '標題未直接寫「funding report」，但 Gamezstart 是 Task A 指定比較的籌款方案。先按主題暫分 A。',
      revisionGuidance: '日後讀正文時，核對哪些個人經驗屬方案優點／缺點，並注意個人網誌的觀點限制。', risk: '個人經驗；不應當作中立或普遍結論。'
    },
    {
      id: '2018-category-melaka-acorn-grant', page: 6, sourcePage: 36,
      selector: '#page-6 .game-bank h2', title: 'MelakaBank Acorn Grant Homepage（第 6–7 頁）',
      documentType: '銀行計劃網頁', writer: 'MelakaBank', intendedReader: '有意申請 Acorn Grant 的創業者', date: '未列明發布日期（頁面提及 2018 grant 與 2017 統計）',
      part1Reference: 'Task A 明示查看 MelakaBank homepage。', initialTasks: ['A'], possibleFinalTasks: ['A'],
      explanation: '文件名稱與 Part 1 的 MelakaBank 指定來源完全吻合；兩頁視為同一份延續文件。',
      revisionGuidance: '日後逐段核對申請條件、好處和限制；不要把 2017 統計誤當發布日期。', risk: '跨頁文件；必須把第 6、7 頁合併閱讀。'
    },
    {
      id: '2018-category-questionnaire-results', page: 8, sourcePage: 38,
      selector: '#page-8 .game-questionnaire h2', title: 'Questionnaire results from people who tested Escape to Hong Kong Island',
      documentType: '試玩問卷圖表', writer: 'Griffin Workshop／問卷整理者', intendedReader: 'Griffin Workshop 內部團隊', date: '未列明',
      part1Reference: 'Task C 明示查看 questionnaire results。', initialTasks: ['C'], possibleFinalTasks: ['C'],
      explanation: 'Part 1 已把 questionnaire results 指向 Task C 的美術回饋，因此先分 C。',
      revisionGuidance: '日後用圖表的明顯多數／少數描述成功與需修改部分；原卷未標數值時不要虛構百分比。', risk: '圖表沒有精確百分比；只可作比例判讀。'
    },
    {
      id: '2018-category-crossroads-email-thread', page: 9, sourcePage: 39,
      selector: '#page-9 .game-email-thread h2', title: 'Angel Fu、Tommy Chen 與 Jacky Shin 的電郵往來',
      documentType: '三封內部／合作方電郵串', writer: 'Jacky Shin、Tommy Chen、Angel Fu', intendedReader: 'Crossroads Café 與 Griffin Workshop 相關人員', date: '2018 年 4 月 12–13 日',
      part1Reference: 'Task B 明示查看 Angel 與 Tommy 的 email exchange。', initialTasks: ['B'], possibleFinalTasks: ['B'],
      explanation: '文件與 Task B 的指定來源吻合；它用來更新比賽的最新決定和需要。',
      revisionGuidance: '日後按時間順序讀三封信，分清早期建議與 Angel 最後確認的決定。', risk: '舊建議可能被後來電郵更新；日期與寄件人不能忽略。'
    },
    {
      id: '2018-category-staff-skype-chat', page: 10, sourcePage: 40,
      selector: '#page-10 .game-skype h2', title: 'Staff Skype chat',
      documentType: '四人即時通訊紀錄', writer: 'Angel Fu、Tommy Chen、Mabel Lau、Sammy Tsang', intendedReader: 'Griffin Workshop 內部員工', date: '2018 年 4 月 13 日 7:43PM',
      part1Reference: 'Part 1 把 staff comments 指向 Task C；文件標題本身未限制只屬一項任務。', initialTasks: ['C'], possibleFinalTasks: ['B', 'C'], multiTask: true,
      explanation: '初看可依 Part 1 的「staff comments」先分 C；但群組對話可能同時討論活動安排，必須保留多任務修訂空間。',
      revisionGuidance: '日後逐句核對：比賽安排歸 B，美術意見歸 C；不要因初始 C 標記而漏掉 B。', risk: '多任務文件；單一初始分類可能不足。'
    },
    {
      id: '2018-category-mabel-artwork-email', page: 11, sourcePage: 41,
      selector: '#page-11 .game-email-thread h2', title: 'Mabel Lau 與 Angel Fu 的美術電郵往來',
      documentType: '兩封內部電郵串', writer: 'Mabel Lau、Angel Fu', intendedReader: 'Griffin Workshop 內部員工', date: '2018 年 4 月 13 日 9:07AM／8:46PM',
      part1Reference: 'Task C 要根據 staff comments 回應畫師 Ryan Au。', initialTasks: ['C'], possibleFinalTasks: ['C'],
      explanation: '主旨和參與者均指向美術樣本及員工意見，與 Task C 的回饋目的相符。',
      revisionGuidance: '日後同時核對 Angel 的指示與 Mabel 的回應，整理成功之處和需要修改之處。', risk: '兩封信同頁呈現；不要只讀最上方的回覆。'
    },
    {
      id: '2018-category-listening-note-sheet', page: 3, sourcePage: 33,
      selector: '#page-3 .game-notes h2', title: 'Listening note-taking sheet for The Classical',
      documentType: '聆聽筆記表', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: 'Podcast 同時是 Task A 與 Task C 的明示來源。', initialTasks: ['A', 'C'], possibleFinalTasks: ['A', 'C'], multiTask: true,
      explanation: '整張筆記表包含多個欄目；Part 1 已證明錄音同時服務 Task A 與 Task C，所以先標 A+C。',
      revisionGuidance: '下一組步驟會逐欄暫分；真正答案仍要到 Stage 3 聆聽後才確認。', risk: '整頁分類不能代替逐欄分類。'
    },
    {
      id: '2018-category-note-company-information', page: 3, sourcePage: 33,
      selector: '#page-3 .note-block:nth-of-type(1) label', title: 'Note field · Information about Griffin Workshop',
      documentType: '聆聽筆記欄目', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: 'Boss letter 沒有要求介紹公司背景。', initialTasks: [], possibleFinalTasks: [], initialUncertain: true,
      explanation: '欄目名稱只說公司資料，未直接對應 A／B／C 的必須內容；暫不分類比猜測更安全。',
      revisionGuidance: 'Stage 3 聽到內容後再判斷是否只是情境資料；若不回答任務要求，維持不採用。', risk: '可能是錄音中的干擾／背景資料。'
    },
    {
      id: '2018-category-note-funding', page: 3, sourcePage: 33,
      selector: '#page-3 .note-block:nth-of-type(2) label', title: 'Note field · How to fund your game',
      documentType: '聆聽筆記欄目', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: 'Task A 是 funding report。', initialTasks: ['A'], possibleFinalTasks: ['A'],
      explanation: '「fund your game」與 Task A 的 funding report 直接吻合，因此先分 A。',
      revisionGuidance: 'Stage 3 再把每個錄音重點對應 Gamezstart 或 Acorn Grant 的優點／缺點。', risk: '欄目分類不代表其中每句都可直接寫入。'
    },
    {
      id: '2018-category-note-first-game', page: 3, sourcePage: 33,
      selector: '#page-3 .note-block:nth-of-type(3) label', title: 'Note field · Details about Griffin Workshop’s first game',
      documentType: '聆聽筆記欄目', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: '三項任務均圍繞最新遊戲，不要求介紹 first game。', initialTasks: [], possibleFinalTasks: [], initialUncertain: true,
      explanation: '「first game」看似有趣，但 Boss letter 沒有要求；先標未確定／暫不分類。',
      revisionGuidance: 'Stage 3 只在它能證明某項明確要求時再修訂；不能因故事性強而採用。', risk: '高機率干擾資料。'
    },
    {
      id: '2018-category-note-latest-game', page: 3, sourcePage: 33,
      selector: '#page-3 .note-block:nth-of-type(4) label', title: 'Note field · Details about Griffin Workshop’s latest game',
      documentType: '聆聽筆記欄目', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: '三項任務提及最新遊戲，但不是所有產品資料都屬必須內容。', initialTasks: [], possibleFinalTasks: [], initialUncertain: true,
      explanation: '欄目與共同情境有關，卻未指明 funding、competition 或 artwork；先保持未確定。',
      revisionGuidance: 'Stage 3 依實際句意再分；若只是遊戲背景，不要硬塞進任務。', risk: '相關情境不等於可用內容。'
    },
    {
      id: '2018-category-note-advice-latest-game', page: 3, sourcePage: 33,
      selector: '#page-3 .note-block:nth-of-type(5) label', title: 'Note field · Advice regarding latest game',
      documentType: '聆聽筆記欄目', writer: '考評局題目設計者', intendedReader: '考生 Sammy Tsang', date: '未列明',
      part1Reference: 'Eric Park 的 podcast 意見是 Task C 的明示來源。', initialTasks: ['C'], possibleFinalTasks: ['C'],
      explanation: '「advice regarding latest game」配合 Part 1 的 Eric Park 美術意見路線，先分 C。',
      revisionGuidance: 'Stage 3 再核對建議是否真的談 artwork 的成功或修改；不要只靠欄目名稱推斷細節。', risk: '初始分類須由實際錄音內容驗證。'
    },
    {
      id: '2018-category-complete', page: 3, sourcePage: 33, final: true,
      selector: '#page-3 .game-notes', title: 'Stage 2 完成 · 初始資料分類已保存',
      documentType: '完成狀態', writer: '—', intendedReader: '—', date: '—',
      part1Reference: '已完成 7 份來源文件與 5 個筆記欄目的初始分類。', initialTasks: [], possibleFinalTasks: [],
      explanation: '你已為每份相關文件建立可修訂的初始分類，並保留未確定和多任務情況。完成本步後才會開啟 Stage 3；錄音答案仍未預先揭示。',
      revisionGuidance: '返回前一步仍可改分類；完成後前往 Stage 3 聆聽，Stage 4–5 仍保持鎖定。', risk: '分類是索引，不是最終取證結論。'
    }
  ];

  const listeningFields = [
    {id: 'company', selector: '[id="2018-b2-note-1"]', label: 'Information about Griffin Workshop', task: null},
    {id: 'funding', selector: '[id="2018-b2-note-2"]', label: 'How to fund your game', task: 'A'},
    {id: 'first-game', selector: '[id="2018-b2-note-3"]', label: 'Details about Griffin Workshop\u2019s first game', task: null},
    {id: 'latest-game', selector: '[id="2018-b2-note-4"]', label: 'Details about Griffin Workshop\u2019s latest game', task: null},
    {id: 'latest-advice', selector: '[id="2018-b2-note-5"]', label: 'Advice regarding latest game', task: 'C'}
  ];

  const podcastCues = [
    {id:'2018-cue-company-members-final',number:1,start:15.35,endpoint:49.31,replayStart:14.10,page:3,field:'company',speaker:'Angel Fu',quote:'We recently employed a new person, Sammy Tsang.',note:'Founded by four friends; now five members after hiring Sammy Tsang',task:null,finalDecision:true,rejectedAlternatives:['There are four of you'],explanation:'先聽到公司由四位朋友創立，主持人因此說「有四個人」；Angel 隨即更正公司現在有五名成員，因為剛聘請 Sammy。筆記要保留創辦背景及最新人數。',transcriptTarget:'2018-transcript-037',confidence:'high'},
    {id:'2018-cue-company-hong-kong-local',number:2,start:49.93,endpoint:54.21,replayStart:48.90,page:3,field:'company',speaker:'Angel Fu',quote:'Hong Kong born and bred.',note:'All members are from Hong Kong; Hong Kong born and bred',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'這是公司本地背景；只放在公司資料欄，不應誤寫進三項正式成品。',transcriptTarget:'2018-transcript-041',confidence:'high'},
    {id:'2018-cue-company-formed-2016',number:3,start:57.65,endpoint:61.49,replayStart:56.60,page:3,field:'company',speaker:'Angel Fu',quote:'Two years ago, in 2016.',note:'Formed in 2016',task:null,finalDecision:true,rejectedAlternatives:['two years ago without the calendar year'],explanation:'錄音同時給相對時間及年份；筆記以明確年份 2016 為準。',transcriptTarget:'2018-transcript-044',confidence:'high'},
    {id:'2018-cue-funding-production-cost',number:4,start:75.52,endpoint:98.22,replayStart:74.30,page:3,field:'funding',speaker:'Eric Park',quote:'because producing the game can be quite expensive.',note:'Small companies need funds because game production can be expensive',task:'A',finalDecision:true,rejectedAlternatives:[],explanation:'這是比較融資方案前的商業原因，可作 Task A 極短引言；不要把主持人的「Money」當成完整答案。',transcriptTarget:'2018-transcript-056',confidence:'high'},
    {id:'2018-cue-funding-gamezstart-known',number:5,start:99.18,endpoint:111.94,replayStart:98.20,page:3,field:'funding',speaker:'Eric Park',quote:'Gamezstart is the most well-known funding website for board game companies.',note:'Gamezstart: most well-known funding website for board-game companies',task:'A',finalDecision:true,rejectedAlternatives:['best way to get funds (Eric\u2019s personal opinion)'],explanation:'可用的是平台在桌遊行業的知名度；「best way」只是 Eric 的個人意見，不是 Griffin Workshop 的最後決定。',transcriptTarget:'2018-transcript-059',confidence:'high'},
    {id:'2018-cue-funding-gamezstart-global',number:6,start:112.92,endpoint:130.82,replayStart:111.80,page:3,field:'funding',speaker:'Eric Park',quote:'you can get money from investors from, well, basically anywhere in the world.',note:'Gamezstart: online and global; can attract investors worldwide',task:'A',finalDecision:true,rejectedAlternatives:[],explanation:'online 是機制，global reach 是結果；三句要合併成一個完整優點。',transcriptTarget:'2018-transcript-063',confidence:'high'},
    {id:'2018-cue-funding-acorn-local-award',number:7,start:133.72,endpoint:159.78,replayStart:132.50,page:3,field:'funding',speaker:'Eric Park',quote:'In Hong Kong, one of the best-known of these is the Acorn Grant.',note:'Acorn Grant: local grant awarded as money; one of Hong Kong\u2019s best known',task:'A',finalDecision:true,rejectedAlternatives:[],explanation:'錄音由 Gamezstart 轉到本地 grant；Acorn 是例子。這是方案背景，不代表公司已申請或獲批。',transcriptTarget:'2018-transcript-069',confidence:'high'},
    {id:'2018-cue-funding-acorn-control-risk',number:8,start:159.78,endpoint:179.60,replayStart:158.60,page:3,field:'funding',speaker:'Eric Park',quote:'The Acorn Grant has the reputation for being one of those.',note:'Acorn Grant: reputation for offering help but controlling recipients',task:'A',finalDecision:true,rejectedAlternatives:['lots of help as an unconditional advantage'],explanation:'關鍵是 reputation，不可寫成銀行一定控制每間公司；「lots of help」在此被 Eric 反轉成控制風險。',transcriptTarget:'2018-transcript-074',confidence:'high'},
    {id:'2018-cue-funding-independence-fit',number:9,start:180.60,endpoint:197.76,replayStart:179.40,page:3,field:'funding',speaker:'Eric Park',quote:'a grant like the Acorn Grant maybe isn\u2019t your best option.',note:'Griffin values independence; Acorn may not be a suitable option',task:'A',finalDecision:true,rejectedAlternatives:['Acorn as the automatic best option'],explanation:'Angel 明確重視獨立，Eric 才作條件性結論。這不是公司已選定 Gamezstart，而是 Acorn 的重大不利因素。',transcriptTarget:'2018-transcript-079',confidence:'high'},
    {id:'2018-cue-first-game-name',number:10,start:213.30,endpoint:218.38,replayStart:212.20,page:3,field:'first-game',speaker:'Angel Fu',quote:'Our first game was called Death Kick.',note:'First game: Death Kick',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'只記產品名稱；這段完成筆記表，但 Boss letter 沒有要求把公司產品史寫入三項成品。',transcriptTarget:'2018-transcript-084',confidence:'high'},
    {id:'2018-cue-first-game-kung-fu-card',number:11,start:219.14,endpoint:232.45,replayStart:218.10,page:3,field:'first-game',speaker:'Angel Fu',quote:'It\u2019s a Kung Fu card game.',note:'Format: Kung Fu card game',task:null,finalDecision:true,rejectedAlternatives:['fighting game as the complete description'],explanation:'主持人先猜是 fighting game；Angel 給出更精確類型：Kung Fu card game。',transcriptTarget:'2018-transcript-088',confidence:'high'},
    {id:'2018-cue-first-game-eric-review',number:12,start:235.69,endpoint:239.09,replayStart:234.50,page:3,field:'first-game',speaker:'Eric Park',quote:'I\u2019ve played Death Kick, and I thought it was really good.',note:'Eric Park has played it and thought it was very good',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'這是 Eric 的評價，不是客觀銷售數據；只放在首款遊戲筆記欄。',transcriptTarget:'2018-transcript-090',confidence:'high'},
    {id:'2018-cue-latest-game-name-zombie',number:13,start:241.35,endpoint:251.81,replayStart:240.20,page:3,field:'latest-game',speaker:'Angel Fu',quote:'Our latest game is called Escape to Hong Kong Island, and it\u2019s a zombie game.',note:'Latest game: Escape to Hong Kong Island; zombie game',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'名稱與類型屬共同情境；不要因為與任務相關就自動當成三篇成品的必寫內容。',transcriptTarget:'2018-transcript-093',confidence:'high'},
    {id:'2018-cue-latest-game-hong-kong-setting',number:14,start:252.63,endpoint:258.85,replayStart:251.50,page:3,field:'latest-game',speaker:'Angel Fu',quote:'Set in Hong Kong.',note:'Setting: Hong Kong',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'set in Hong Kong 是背景地點；下一個 cue 才交代玩家起點。',transcriptTarget:'2018-transcript-095',confidence:'high'},
    {id:'2018-cue-latest-game-route',number:15,start:258.99,endpoint:269.87,replayStart:257.80,page:3,field:'latest-game',speaker:'Angel Fu',quote:'the players have to reach Hong Kong Island.',note:'Players start in Kowloon and must reach Hong Kong Island',task:null,finalDecision:true,rejectedAlternatives:[],explanation:'把起點 Kowloon 與目的地 Hong Kong Island 放在同一條玩法筆記；不要只抄其中一個地名。',transcriptTarget:'2018-transcript-099',confidence:'high'},
    {id:'2018-cue-latest-game-team-win',number:16,start:270.53,endpoint:291.19,replayStart:269.30,page:3,field:'latest-game',speaker:'Angel Fu',quote:'If all your team members manage to get to Hong Kong Island, that\u2019s it. You\u2019ve won.',note:'Team game: all team members must reach Hong Kong Island to win',task:null,finalDecision:true,rejectedAlternatives:['the first player to reach Hong Kong Island wins'],explanation:'主持人的「第一個到達便勝出」是錯誤猜測；Angel 兩次確認全隊到達才算勝出。',transcriptTarget:'2018-transcript-103',confidence:'high'},
    {id:'2018-cue-advice-target-audience',number:17,start:300.74,endpoint:326.06,replayStart:299.50,page:3,field:'latest-advice',speaker:'Eric Park',quote:'Young teenagers is often the trickiest age group to sell a game to.',note:'Target audience: young teenagers; a difficult age group to sell to',task:'C',finalDecision:true,rejectedAlternatives:[],explanation:'先辨認 target audience，才理解青少年喜好與家長購買權之間的衝突。',transcriptTarget:'2018-transcript-109',confidence:'high'},
    {id:'2018-cue-advice-parents-final-say',number:18,start:330.21,endpoint:339.85,replayStart:329.00,page:3,field:'latest-advice',speaker:'Eric Park',quote:'parents usually have the final say in whether the game gets bought or not.',note:'Parents usually have the final say over whether the game is bought',task:'C',finalDecision:true,rejectedAlternatives:[],explanation:'這是 Task C 的核心商業理由：青少年喜歡不代表家長會批准購買。',transcriptTarget:'2018-transcript-113',confidence:'high'},
    {id:'2018-cue-advice-parent-purchase-check',number:19,start:341.51,endpoint:351.17,replayStart:340.30,page:3,field:'latest-advice',speaker:'Eric Park',quote:'they\u2019ll demand to see what their son or daughter has bought.',note:'Parents may buy the game themselves or inspect what their children buy',task:'C',finalDecision:true,rejectedAlternatives:[],explanation:'家長影響不只在付款一刻；即使子女自己買，家長仍可能檢查。',transcriptTarget:'2018-transcript-116',confidence:'high'},
    {id:'2018-cue-advice-graphic-violence',number:20,start:352.82,endpoint:379.88,replayStart:351.60,page:3,field:'latest-advice',speaker:'Eric Park',quote:'Parents won\u2019t buy, or won\u2019t let their kids buy it.',note:'Artwork may appeal to teenagers, but parents may reject graphic, adult or violent art and prevent purchase',task:'C',finalDecision:true,rejectedAlternatives:['beautiful artwork automatically succeeds','teenage appeal alone is enough'],explanation:'要保留兩面：圖像可吸引青少年，但若太 graphic／adult／violent，家長可能不買或不准子女買。這正是 Task C 修改 artwork 的理由。',transcriptTarget:'2018-transcript-124',confidence:'high'}
  ].map(cue => Object.freeze({...cue, obtainedBy:'Aligned to the actual 2018 source recording via the supplied Part B timestamp transcript; cue endpoint checked against the sample-accurate podcast cut.', marginSeconds:Number((cue.start-cue.replayStart).toFixed(2))}));

  const sourceTranscript = window.EDMUND_DSE_LISTENING_2018_TRANSCRIPT?.partB || [];
  const angelTurns = new Set([26,28,30,31,33,35,36,37,38,40,41,44,51,54,58,62,64,66,70,72,75,77,78,81,82,84,86,88,91,93,95,97,99,101,103,108,111,114,117]);
  const ericTurns = new Set([24,50,52,53,55,56,57,59,61,63,65,67,68,69,71,73,74,76,79,90,106,107,109,110,112,113,115,116,118,119,120,121,123,124]);
  const correctedTranscriptText = {
    30:'Well, we were four friends at the time.',
    37:'We recently employed a new person, Sammy Tsang.',
    57:'And I personally think that the best way to get funds is through Gamezstart.',
    58:'Oh, okay. And what is Gamezstart?',
    59:'Well, Gamezstart is the most well-known funding website for board game companies.',
    60:'Right. So, what\u2019s the main advantage of using Gamezstart as a source of funds, then?',
    61:'Well, I\u2019d say the main advantage of something like Gamezstart is it\u2019s global, so...',
    65:'Yeah. But don\u2019t forget, there are other ways besides Gamezstart to get funding.'
  };
  const traditionalChineseTranscript = Object.freeze({
    24:'嗨，David。很高興來到香港。',
    25:'Angel，我知道你創辦了自己的本地桌上遊戲公司。',
    26:'沒錯。',
    27:'公司叫甚麼名字？',
    28:'Griffin Workshop。',
    29:'你為甚麼決定創辦公司？',
    30:'當時我們是四位朋友。',
    31:'我是說，我們四個都很想製作自己的桌上遊戲。',
    32:'所以這就是你們創業的原因，因為你們想製作自己的桌上遊戲？',
    33:'是的。我們便想，何不開一間遊戲公司？',
    34:'那麼，你們共有四個人。',
    35:'沒錯。噢，等等。',
    36:'公司其實有五名成員。',
    37:'我們最近聘請了新員工 Sammy Tsang。',
    38:'Sammy，如果你正在收聽，向你打個招呼。',
    39:'你們全都來自香港？',
    40:'對，沒錯。',
    41:'土生土長的香港人。',
    42:'很高興看到一間本地公司。',
    43:'你們何時成立公司？',
    44:'兩年前，即 2016 年。',
    45:'好的，所以是一間很新的公司。',
    46:'Eric，Angel 的公司剛起步。',
    47:'他們有一個遊戲構思。',
    48:'他們想繼續發展。',
    49:'你會給她和公司甚麼建議？',
    50:'假設你已開發好一款遊戲。',
    51:'是的，我們已經開發好了。',
    52:'好，那麼下一階段顯然是……',
    53:'你要決定如何籌集資金製作遊戲。',
    54:'當然，是資金。',
    55:'對。小公司需要籌集資金來生產遊戲，',
    56:'因為生產遊戲可能相當昂貴。',
    57:'我個人認為，透過 Gamezstart 籌集資金是最好的方法。',
    58:'好，那 Gamezstart 是甚麼？',
    59:'Gamezstart 是桌上遊戲公司最知名的集資網站。',
    60:'那麼，以 Gamezstart 作為資金來源，主要優點是甚麼？',
    61:'像 Gamezstart 這類平台的主要優點是它面向全球，所以……',
    62:'因為它在網上運作。',
    63:'正是如此。因此，你基本上可從世界各地的投資者取得資金。',
    64:'好，聽來這就是應採用的方法。',
    65:'但別忘了，除了 Gamezstart，還有其他籌集資金的方法。',
    66:'例如？',
    67:'例如向本地公司申請資助。',
    68:'有些本地資助計劃會以獎金形式提供款項。',
    69:'在香港，最知名的其中一項是 Acorn Grant。你可能聽過吧？',
    70:'有。其實我們一直在研究申請 Acorn Grant。',
    71:'不錯。不過，Acorn Grant 這類資助肯定也有缺點。',
    72:'例如甚麼？',
    73:'獲得資助時，對方常說會給你很多協助，但實際上……',
    74:'他們只想控制一切。Acorn Grant 向來有這種名聲。',
    75:'真的嗎？',
    76:'對，恐怕是這樣。',
    77:'噢，我可不想這樣。我和 Griffin Workshop 的朋友只想保持獨立。',
    78:'我們真的不想受別人控制。',
    79:'如果你重視獨立性，Acorn Grant 這類資助或許並非最佳選擇。',
    80:'Angel，回到 Griffin Workshop 製作的遊戲。你們已經製作過遊戲嗎？',
    81:'有。我們製作了兩款遊戲，第一款已經出版，',
    82:'現正開發第二款。',
    83:'請介紹第一款。',
    84:'好。我們的第一款遊戲名為 Death Kick。',
    85:'Death Kick，名字真不錯。',
    86:'它是一款紙牌遊戲。',
    87:'紙牌遊戲。聽名字，我猜是一款格鬥遊戲。',
    88:'對，是一款功夫紙牌遊戲。',
    89:'功夫紙牌遊戲，太棒了。',
    90:'對。我玩過 Death Kick，覺得非常好玩。',
    91:'嘩。',
    92:'好，介紹一下你們的第二款、也就是最新遊戲吧。',
    93:'好。我們的最新遊戲名為 Escape to Hong Kong Island，是一款喪屍遊戲。',
    94:'喪屍遊戲。故事設定在香港嗎？',
    95:'對，設定在香港。',
    96:'遊戲怎樣進行？',
    97:'玩家從九龍出發，然後……',
    98:'好，他們在九龍。',
    99:'對，玩家必須抵達香港島。',
    100:'所以，第一位抵達香港島的玩家就是勝出者？',
    101:'其實不是。這是團隊遊戲，所以隊內每位成員都要抵達香港島。',
    102:'即是全隊都抵達香港島，你的隊伍便勝出？是這個意思嗎？',
    103:'對。只要所有隊員成功抵達香港島，就是這樣，你們勝出了。',
    104:'聽來不錯。Eric，你是經驗豐富的遊戲設計師，',
    105:'你會就 Escape to Hong Kong Island 給 Angel 甚麼建議？',
    106:'聽來頗有趣。我認為首先必須非常……',
    107:'清楚遊戲的目標客群。Angel，你們遊戲的目標客群是誰？',
    108:'年輕青少年。',
    109:'那麼要提醒你：年輕青少年往往是最難……',
    110:'推銷遊戲的年齡組別。你們的畫師已設計了一些美術樣本嗎？',
    111:'是的，我們有美術樣本。',
    112:'如果目標客群是年輕青少年，必須緊記一點：家長……',
    113:'通常對是否購買遊戲有最終決定權。',
    114:'明白。',
    115:'家長可能親自買給子女，例如作生日禮物，',
    116:'或會要求查看兒子或女兒買了甚麼。',
    117:'噢。',
    118:'因此，你經常要提醒畫師注意這一點。',
    119:'有時畫師會過分投入，創作出非常漂亮的作品，',
    120:'這些作品或許很吸引年輕青少年，但家長不會……',
    121:'批准，因為畫面實在太露骨。',
    122:'你說的「露骨」是指？',
    123:'太成人化；通常就是畫面過分暴力。',
    124:'家長不會購買，也不會准許子女購買。',
    125:'Angel，這些建議相當實用。',
    126:'好，時間到了。謝謝兩位今天到來與我們交談。'
  });
  const transcriptUses = Object.freeze({
    A: new Set([53,55,56,59,61,62,63,65,67,68,69,70,71,74,77,78,79]),
    C: new Set([106,107,108,109,110,111,112,113,115,116,118,119,120,121,123,124]),
    listening: new Set([30,31,33,36,37,39,40,41,43,44,81,82,84,86,88,90,93,95,97,99,101,102,103])
  });
  const rejectedTranscriptTurns = new Set([34,57,64,73,87,100]);
  const transcriptTurns = sourceTranscript.slice(24,127).map((turn, offset) => {
    const sourceIndex = offset + 24;
    const kind = rejectedTranscriptTurns.has(sourceIndex) ? 'strike'
      : transcriptUses.A.has(sourceIndex) ? 'A'
        : transcriptUses.C.has(sourceIndex) ? 'C'
          : transcriptUses.listening.has(sourceIndex) ? 'listening' : 'strike';
    return Object.freeze({
      id:`2018-transcript-${String(sourceIndex).padStart(3,'0')}`,
      sourceIndex,
      start:Number((turn.start-446.78).toFixed(2)),
      end:Number((turn.end-446.78).toFixed(2)),
      speaker:angelTurns.has(sourceIndex)?'Angel Fu':ericTurns.has(sourceIndex)?'Eric Park':'David (host)',
      text:correctedTranscriptText[sourceIndex] || turn.text,
      zh:traditionalChineseTranscript[sourceIndex],
      kind,
      task:['A','B','C'].includes(kind) ? kind : null,
      rejected:rejectedTranscriptTurns.has(sourceIndex)
    });
  });

  const podcastSteps = [
    {id:'2018-audio-note-sheet-orientation',type:'orientation',title:'先看五個筆記欄',target:'#page-3 .game-notes',explanation:'先按筆記表結構建立位置感：公司資料、融資、首款遊戲、最新遊戲、最新遊戲建議。答案必須寫入對應欄目。'},
    {id:'2018-audio-controls-introduction',type:'controls',title:'分清正常播放與重聽',target:'#page-3 .game-notes h2',explanation:'正常播放由目前位置繼續；每個 cue 的「重聽」才會回到該答案前的 replayStart，並在已核實的 endpoint 暫停。'} ,
    ...podcastCues.map(cue => ({id:`2018-audio-${cue.field}-${cue.id.replace(/^2018-cue-/,'')}`,type:'cue',title:`Cue ${cue.number} · ${cue.note}`,target:listeningFields.find(field=>field.id===cue.field)?.selector,cueId:cue.id})),
    ...listeningFields.map(field => ({id:`2018-transcript-review-${field.id}`,type:'review',title:`逐句稿核對 · ${field.label}`,target:field.selector,field:field.id})),
    {id:'2018-audio-final-note-sheet-verification',type:'verification',title:'逐欄核對完整筆記',target:'#page-3 .game-notes',explanation:'核對五欄是否各自完整，尤其是「四人」被更正為現有五人、第一位玩家勝出被更正為全隊勝出，以及 artwork 的青少年吸引力與家長否決風險。'},
    {id:'2018-audio-stage-complete',type:'complete',title:'Stage 3 完成 · 聆聽筆記已核實',target:'#page-3 .game-notes',explanation:'錄音與逐句稿已核對完成。Stage 4 已可開始；Stage 5 仍保持鎖定，不會顯示寫作答案。'}
  ];

  window.EDMUND_2018_B2_SUPER_CURATION = Object.freeze({
    version: '2018-b2-part5-v1',
    stages: Object.freeze([
      {id: 'instruction', label: '任務指示', enabled: true},
      {id: 'categorize', label: '資料分類', enabled: true},
      {id: 'podcast', label: '聆聽錄音', enabled: true},
      {id: 'data', label: '逐句取證', enabled: true},
      {id: 'writing', label: '三篇寫作', enabled: true}
    ]),
    steps: Object.freeze(steps.map(step => Object.freeze(step))),
    categories: Object.freeze(categories.map(step => Object.freeze(step))),
    podcastSteps: Object.freeze(podcastSteps.map(step => Object.freeze(step))),
    podcastCues: Object.freeze(podcastCues),
    transcriptTurns: Object.freeze(transcriptTurns),
    listeningFields: Object.freeze(listeningFields.map(field => Object.freeze(field))),
    recording: Object.freeze({
      source:'2018 original full Paper 3 recording',
      sourceFile:'18 lis.mp4',
      sourceSha256:'81ad6d966a5f3bdd3287d238623d8117b87bd7aef36458002ad77f74a28971b4',
      sourceDuration:3096.055873,
      partBStart:2233.275873,
      podcastCutStart:2680.055873,
      duration:389.6,
      output:'part-b-podcast.m4a',
      outputSha256:'113b9f9dd1100c86e0fc2a21e8e3bf368db0c571984a2b275bceb3c3aeded4a7',
      format:'AAC in M4A, 44.1 kHz, stereo, 128 kbps',
      transcriptLanguage:'en + zh-Hant',
      chineseTranscriptAvailable:true,
      chineseTranscriptStatus:'Instructional Traditional Chinese translation aligned turn-by-turn to the verified English transcript; not an official HKEAA translation.'
    })
  });
})();
