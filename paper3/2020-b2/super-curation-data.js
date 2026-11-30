(() => {
  'use strict';

  const situation = '#page-2 .situation-box';
  const letter = '#page-4 .email-window';
  const taskA = `${letter} .email-content .bilingual:nth-of-type(3) p[lang="en"]`;
  const taskB = `${letter} .email-content .bilingual:nth-of-type(4) p[lang="en"]`;
  const taskC = `${letter} .email-content .bilingual:nth-of-type(5) p[lang="en"]`;

  // Part 1 stays instruction-only. Source-jump records identify the named
  // document, but deliberately reveal no evidence or answer from that source.
  const steps = [
    {
      id: 'p1-situation-writer-nico-lin', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'You are Nico Lin.',
      title: '先確認寫作者身分', kind: 'hint', type: 5,
      translation: '你是 Nico Lin。',
      explanation: '三項成品都由 Nico 撰寫。這句控制人稱、立場和署名，不是可以直接搬進答案的內容。',
      help: '先把「我是誰」和「每篇的讀者是誰」分開記錄；兩者不一定相同。'
    },
    {
      id: 'p1-situation-employer-star-pod', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'You work for Star Pod',
      title: '確定機構立場', kind: 'hint', type: 5,
      translation: '你在 Star Pod 工作。',
      explanation: 'Nico 代表 Star Pod 處理三項工作；這個身分會影響 we、our 等機構語氣，但本句本身不是內容點。',
      help: '機構身分用來控制觀點，不代表每篇都要先介紹公司。'
    },
    {
      id: 'p1-situation-mission-space-exploration', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'an organisation that promotes space exploration',
      title: '機構使命只是情境背景', kind: 'noise', type: 6,
      translation: 'Star Pod 是推廣太空探索的機構。',
      explanation: '這句解釋整份資料的共同背景，但三項任務都沒有要求介紹 Star Pod 的使命。',
      help: '判斷方法：刪去這句後，三項成品的明確要求仍然完整，因此不要把它當成必寫內容。'
    },
    {
      id: 'p1-situation-childrens-adventure-camps', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'and runs adventure camps for children.',
      title: '辨認兒童活動背景', kind: 'hint', type: 5,
      translation: 'Star Pod 為兒童舉辦歷奇營。',
      explanation: '這個背景有助理解 Task A 為何要對兒童說話，但不等於三項答案都要介紹一般營運。',
      help: '先記下「兒童」這個受眾線索，真正的 Task A 讀者會在 Ellen 的電郵再次確認。'
    },
    {
      id: 'p1-situation-director-assistant', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'You are an assistant to the director of Star Pod, Ms Ellen Ochoa.',
      title: '確認職位與指示者', kind: 'hint', type: 5,
      translation: '你是 Star Pod 總監 Ellen Ochoa 的助理。',
      explanation: 'Ellen 是有權分派工作的總監；Nico 是執行者。這個工作關係讓稍後的電郵成為正式任務指示。',
      help: '發出工作指示的人未必是每篇成品的最終讀者。'
    },
    {
      id: 'p1-situation-ellen-assigns-tasks', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'Ms Ochoa has asked you to do some tasks.',
      title: '轉到正式工作指示', kind: 'hint', type: 5,
      translation: 'Ochoa 女士要求你完成數項工作。',
      explanation: '這句只預告稍後會有任務；真正的文類、讀者和內容要求在 Ellen 的電郵及問答冊。',
      help: '遇到「some tasks」不要自行猜；應追到具名的指示文件。'
    },
    {
      id: 'p1-situation-podcast-source', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'You will listen to a recording of a Star Pod podcast',
      title: '錄音是正式資料來源', kind: 'hint', type: 5,
      translation: '你將聆聽 Star Pod podcast 錄音。',
      explanation: 'podcast 是題目指定來源之一。Stage 1 只辨認路線，不會提前展示任何錄音答案。',
      help: '來源名稱只是路標；可用內容要到聆聽階段才核實。'
    },
    {
      id: 'p1-situation-speakers-ellen-trillion', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'Ellen Ochoa speaks to Captain Trillion Choi',
      title: '辨認第一位錄音嘉賓', kind: 'hint', type: 5,
      translation: 'Ellen Ochoa 與 Captain Trillion Choi 對話。',
      explanation: '說話者身分有助日後判斷資料歸屬；本句沒有提供任何可直接寫入的事實。',
      help: '先記「誰說」，不要把嘉賓姓名自動當成每篇都要使用的內容。'
    },
    {
      id: 'p1-situation-speaker-marvin-adams', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'and Professor Marvin Adams.',
      title: '辨認第二位錄音嘉賓', kind: 'hint', type: 5,
      translation: '另一位嘉賓是 Professor Marvin Adams。',
      explanation: 'Marvin 是另一個錄音來源；哪一項任務要用他的說話，必須依 Ellen 的指示再判斷。',
      help: 'Stage 1 只建立人物—來源關係，不抄錄他的內容。'
    },
    {
      id: 'p1-situation-notes-by-heading', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'Take notes under the appropriate headings.',
      title: '按標題分流錄音筆記', kind: 'hint', type: 5,
      translation: '在合適標題下記錄筆記。',
      explanation: '這是聆聽方法，不是答案內容；它提醒你不要把不同主題的錄音資料混在一起。',
      help: '先把這句標為「操作指示」，不要寫入任何成品。'
    },
    {
      id: 'p1-situation-study-five-minutes', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(3) p[lang="en"]`, phrase: 'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks.',
      title: '五分鐘是考試程序', kind: 'noise', type: 6,
      translation: '錄音前有五分鐘閱讀問答冊及資料檔。',
      explanation: '這是考試程序和閱讀策略，不是 Task A、B 或 C 的寫作內容。',
      help: '程序需要遵守，但不要把 five minutes 寫入影片稿、報告或回覆電郵。'
    },
    {
      id: 'p1-situation-follow-qab-recording', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, phrase: 'Complete the tasks by following the instructions in the Question-Answer Book and on the recording.',
      title: '兩處正式指示都要遵守', kind: 'hint', type: 5,
      translation: '按問答冊及錄音中的指示完成任務。',
      explanation: '問答冊控制文類、來源和字數；錄音可補充資料。只看其中一處會漏掉規格或來源。',
      help: '把「任務規格」和「可用證據」分開記錄。'
    },
    {
      id: 'p1-situation-source-inventory', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, phrase: 'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.',
      title: '建立三類來源清單', kind: 'hint', type: 5,
      translation: '所需資料分布在問答冊、資料檔和錄音。',
      explanation: '三類卷內來源共同構成題目；不要用卷外常識補造缺少的內容。',
      help: '日後每個內容點都應能回指問答冊、資料檔或錄音中的明確來源。'
    },
    {
      id: 'p1-situation-note-sheet-page-3', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, phrase: 'As you listen you can make notes on Page 3 of the Data File.',
      title: '找到錄音筆記頁', kind: 'hint', type: 5,
      translation: '聆聽時可在資料檔第 3 頁記筆記。',
      explanation: '這句建立一條來源路線；Stage 1 只定位筆記表，不會填入或顯示錄音答案。',
      help: '下一步只核對頁面標題，然後返回指示。'
    },
    {
      id: 'p1-route-listening-note-sheet', page: 3, sourcePage: 'Data File p.3', sourceJump: true,
      selector: '#page-3 .conference-notes > h2', phrase: 'Listening note-taking sheet for the Star Pod podcast',
      quote: 'Page 3 of the Data File → Listening note-taking sheet', routeLabel: 'Star Pod podcast 聆聽筆記表',
      title: '來源路線 · 聆聽筆記表', kind: 'hint', type: 5,
      translation: '已定位資料檔第 3 頁的 podcast 筆記表。',
      explanation: '只確認指定頁面和文件名稱；所有筆記欄仍保持空白，留待 Stage 3 實際聆聽。',
      help: '按下一步返回 Situation 的最後一句。'
    },
    {
      id: 'p1-situation-five-minute-repeat', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(5) p[lang="en"]`, phrase: 'You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File.',
      title: '重複程序仍不是內容', kind: 'noise', type: 6,
      translation: '現在有五分鐘熟悉問答冊及資料檔。',
      explanation: '這句再次提醒閱讀程序，不屬任何一項寫作內容。',
      help: '可標為「要遵守，但不取材」。'
    },

    {
      id: 'p1-letter-title-ellen-to-nico', page: 4, sourcePage: 'Data File p.4',
      selector: '#page-4 .star-email > h2', phrase: 'Email from Ellen Ochoa to Nico Lin',
      title: '定位三項工作的主指示文件', kind: 'hint', type: 5,
      translation: 'Ellen Ochoa 寄給 Nico Lin 的電郵。',
      explanation: '這封電郵列出三項工作；Stage 1 會逐句拆解文類、讀者、內容、來源和限制。',
      help: '文件標題只用來定位來源，不要抄進任何成品。'
    },
    {
      id: 'p1-letter-to-nico', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers`, phrase: 'To: Nico Lin',
      title: '確認工作指示的收件人', kind: 'hint', type: 5,
      translation: '收件人是 Nico Lin。',
      explanation: '這確認三項工作都交由考生角色執行；Nico 不是三篇成品的共同最終讀者。',
      help: '收件人欄控制執行者身分，不提供答案內容。'
    },
    {
      id: 'p1-letter-from-ellen', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers`, phrase: 'From: Ellen Ochoa',
      title: '確認正式指令來源', kind: 'hint', type: 5,
      translation: '寄件人是 Ellen Ochoa。',
      explanation: 'Star Pod 總監發出工作指示，所以下文是正式要求，不是普通建議。',
      help: '這個欄位證明指示權威，但不應寫進任何答案。'
    },
    {
      id: 'p1-letter-sent-time', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers`, phrase: 'Sent: Fri 3 April 2020 9:02AM',
      title: '寄出時間只供排序', kind: 'noise', type: 6,
      translation: '電郵於 2020 年 4 月 3 日上午 9:02 寄出。',
      explanation: '這個時間可協助排列資料先後，但不改變三項任務，也不是任何成品的內容。',
      help: '行政欄位可以有判讀作用，仍不等於必寫內容。'
    },
    {
      id: 'p1-letter-subject-things-to-do', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers`, phrase: 'Subject: Things to do',
      title: '主旨提示多項工作', kind: 'hint', type: 5,
      translation: '主旨：要做的事情。',
      explanation: '下文以 First、Once 和 Finally 分成三項成果；主旨本身沒有可直接使用的內容。',
      help: '先準備三張任務卡，避免把三種文類和讀者混在一起。'
    },
    {
      id: 'p1-letter-greeting-hello-nico', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-content .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'Hello Nico',
      title: '內部稱呼不屬答案內容', kind: 'noise', type: 6,
      translation: 'Ellen 向 Nico 問好。',
      explanation: '這是工作電郵的稱呼；三項成品各有自己的格式和讀者，不應複製這句。',
      help: '禮貌用語可以顯示關係，但沒有增加任務要求。'
    },
    {
      id: 'p1-letter-hero-encouragement', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-content .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'I need you to be a real hero this week',
      title: '幽默鼓勵不是工作要求', kind: 'noise', type: 6,
      translation: 'Ellen 以幽默方式說本週很需要 Nico 幫忙。',
      explanation: '這句配合太空主題和笑臉，但沒有增加文類、內容、來源或限制。',
      help: '刪去後三項工作仍完全相同，因此不要當成可用內容。'
    },

    {
      id: 'p1-task-a-script-genre', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '1',
      selector: taskA, phrase: 'write a script for an introductory video',
      title: 'Task A · 文類是介紹短片講稿', kind: 'A', type: 1,
      translation: '第一項工作是撰寫介紹短片講稿。',
      explanation: '成品要像可以直接朗讀的旁白，不是報告、電郵或 PowerPoint。這是格式要求，不是活動答案。',
      help: '先寫下「口語講稿」；具體活動內容要到指定來源核實。'
    },
    {
      id: 'p1-task-a-activity-purpose', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '2',
      selector: taskA, phrase: 'explaining the Planet Tarkov Problem-Solving Activity',
      title: 'Task A · 主題與目的', kind: 'A', type: 1,
      translation: '短片要解釋 Planet Tarkov 解難活動。',
      explanation: '講稿要讓觀眾明白這項活動；本句只界定範圍，未提供任何活動細節。',
      help: '不要把任務句改寫成開場；應等待後續來源提供真正內容。'
    },
    {
      id: 'p1-task-a-reader-children', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '3',
      selector: taskA, phrase: 'to the children',
      title: 'Task A · 讀者是參加活動的兒童', kind: 'A', type: 1,
      translation: '短片是向兒童解釋活動。',
      explanation: '讀者決定語言要清楚、直接而容易想像；不能用寫給管理層的報告語氣。',
      help: '把「children」圈起來，日後每段都問：兒童是否容易明白？'
    },
    {
      id: 'p1-task-a-latest-meeting-authority', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'as was decided in the latest Management Committee meeting.',
      title: 'Task A · 以最新會議決定為準', kind: 'hint', type: 5,
      translation: '活動安排要依照最近管理委員會的決定。',
      explanation: '這是重要資格：舊資料不一定等於最終版本，必須追到會議確認哪些安排獲採納。',
      help: '看到 decided 和 latest，先建立「最新正式決定優先」的規則。'
    },
    {
      id: 'p1-task-a-look-at-minutes', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'You can start by looking at the minutes of the meeting.',
      title: 'Task A · 第一條書面來源路線', kind: 'hint', type: 5,
      translation: '可先查看會議紀錄。',
      explanation: '這句只指定閱讀起點；下一步只定位會議文件，不會展示其中的答案。',
      help: '來源提示不等於內容點；先找文件名稱和頁面。'
    },
    {
      id: 'p1-route-a-management-minutes', page: 5, sourcePage: 'Data File p.5', task: 'A', sourceJump: true,
      selector: '#page-5 .meeting-sheet h4:nth-of-type(1)', phrase: '1. Tarkov Problem-Solving Activity',
      quote: 'minutes of the meeting → 1. Tarkov Problem-Solving Activity', routeLabel: 'Task A · 會議紀錄相關部分',
      title: '來源路線 · Task A 會議紀錄', kind: 'hint', type: 5,
      translation: '已定位會議紀錄中的 Tarkov 活動部分。',
      explanation: 'Stage 1 只確認這是 Task A 的控制來源；詳細決定留待 Data File 閱讀階段。',
      help: '按下一步返回 Ellen 的 Task A 指示。'
    },
    {
      id: 'p1-task-a-listen-marvin', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'Also listen to what Professor Marvin Adams said on the podcast.',
      title: 'Task A · 指定錄音來源', kind: 'hint', type: 5,
      translation: '也要聽 Marvin Adams 在 podcast 的說明。',
      explanation: 'Task A 明確要求結合 Marvin 的錄音資料；本句本身沒有提供可寫入的內容。',
      help: '先記下「Marvin → Task A」，不要提前填入任何錄音答案。'
    },
    {
      id: 'p1-route-a-podcast-note-sheet', page: 3, sourcePage: 'Data File p.3', task: 'A', sourceJump: true,
      selector: '#page-3 .conference-notes > h2', phrase: 'Listening note-taking sheet for the Star Pod podcast',
      quote: 'Professor Marvin Adams on the podcast → listening note-taking sheet', routeLabel: 'Task A · podcast 筆記入口',
      title: '來源路線 · Task A podcast', kind: 'hint', type: 5,
      translation: '已定位 podcast 筆記表；內容仍未揭示。',
      explanation: '這一步只把 Task A 連到錄音來源；真正的聆聽和筆記屬 Stage 3。',
      help: '按下一步回到 Ellen 的語氣要求。'
    },
    {
      id: 'p1-task-a-lively-exciting', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '4',
      selector: taskA, phrase: 'make the script lively and exciting.',
      title: 'Task A · 生動而有趣的語氣限制', kind: 'A', type: 1,
      translation: '講稿要生動有趣。',
      explanation: '這是合適程度要求：資料要準確，同時要讓兒童願意投入。它不增加任何事實內容。',
      help: '把語氣要求和內容要求分欄記錄；不要用誇張代替正確資料。'
    },
    {
      id: 'p1-task-a-qab-title', page: 12, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-12 .star-answer > h2', phrase: 'Task 8: Introductory Video Script',
      title: 'Task A · 問答冊確認文類', kind: 'A', type: 1,
      translation: 'Task 8 是介紹短片講稿。',
      explanation: '官方題目再次確認成品不是文章或報告；標題只控制格式，不提供活動內容。',
      help: '以問答冊題號核對你沒有把 Task 8、9、10 對調。'
    },
    {
      id: 'p1-task-a-qab-script-scope', page: 12, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-12 .star-answer .bilingual p[lang="en"]', phrase: 'Write a script for the Planet Tarkov Problem-Solving Activity introductory video',
      title: 'Task A · 官方題目鎖定成品與主題', kind: 'A', type: 1,
      translation: '為 Planet Tarkov 解難活動的介紹短片撰寫講稿。',
      explanation: '這句確認主題範圍，但仍沒有任何可用活動細節；不要把工作指示當作正文。',
      help: 'Task A 的內容要回答「活動是甚麼」，而不是「我被要求寫甚麼」。'
    },
    {
      id: 'p1-task-a-qab-sources', page: 12, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-12 .star-answer .bilingual p[lang="en"]', phrase: 'using information from the B2 Data File and your notes.',
      title: 'Task A · 必須結合兩類資料', kind: 'hint', type: 5,
      translation: '使用 B2 資料檔及聆聽筆記。',
      explanation: 'Task A 同時要求書面資料和錄音筆記；只用其中一類會令來源覆蓋不完整。',
      help: '先建立兩個來源欄：Data File、notes；Stage 1 不填入答案。'
    },
    {
      id: 'p1-task-a-qab-word-count', page: 12, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-12 .star-answer .bilingual p[lang="en"]', phrase: 'Write around 150 words.',
      title: 'Task A · 約 150 字', kind: 'A', type: 5,
      translation: '撰寫約 150 字。',
      explanation: '字數限制控制取捨和組織，不是可寫入正文的內容。',
      help: '日後以核心情境、要求和安排為骨架，避免塞入所有背景。'
    },

    {
      id: 'p1-task-b-report-genre', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '1',
      selector: taskB, phrase: 'write a report about the incident on the M.A.T.',
      title: 'Task B · 文類是事故報告', kind: 'B', type: 2,
      translation: '第二項工作是撰寫 M.A.T. 事故報告。',
      explanation: '成品要客觀、精簡並按事故因果組織；不能沿用 Task A 的生動兒童語氣。',
      help: '先寫下文類和主題，具體事實要從指定文件核實。'
    },
    {
      id: 'p1-task-b-reader-management-committee', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '2',
      selector: taskB, phrase: 'for me to send to the Management Committee.',
      title: 'Task B · 讀者是管理委員會', kind: 'B', type: 2,
      translation: '報告會由 Ellen 交給管理委員會。',
      explanation: '讀者是 Star Pod 管理層，因此需要專業、可核實並方便採取行動的報告。',
      help: '讀者身分控制語氣，不應在正文解釋「Ellen 要我寫」。'
    },
    {
      id: 'p1-task-b-girl-required', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '3',
      selector: taskB, phrase: 'explain what happened to the girl involved',
      title: 'Task B · 必須交代涉事女孩', kind: 'B', type: 2,
      translation: '報告要交代女孩遇到甚麼。',
      explanation: '這是必答問題，但任務句沒有提供人物或事故細節；必須追到正式來源。',
      help: '先建立「女孩／事故」欄，暫時不要猜姓名、時間或情況。'
    },
    {
      id: 'p1-task-b-doctor-conclusions', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '4',
      selector: taskB, phrase: 'the conclusions reached by the doctor',
      title: 'Task B · 必須交代醫生結論', kind: 'B', type: 2,
      translation: '報告要交代醫生的結論。',
      explanation: '這句只提出內容要求；醫療結果必須按檢查表原文核實，不能由症狀推斷。',
      help: '下一步只定位醫療表，不揭示結論內容。'
    },
    {
      id: 'p1-route-b-medical-form', page: 6, sourcePage: 'Data File p.6', task: 'B', sourceJump: true,
      selector: '#page-6 .star-slide-med > h2:nth-of-type(2)', phrase: 'Standard Medical Examination Form',
      quote: 'girl involved + doctor conclusions → Standard Medical Examination Form', routeLabel: 'Task B · 醫療來源',
      title: '來源路線 · Task B 醫療表', kind: 'hint', type: 5,
      translation: '已定位女孩情況和醫生結論的醫療表。',
      explanation: 'Stage 1 只確認文件位置；人物、症狀和結論留待 Data File 閱讀階段。',
      help: '按下一步返回 Task B 的工程要求。'
    },
    {
      id: 'p1-task-b-engineer-explanation', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '5',
      selector: taskB, phrase: 'explanations for the M.A.T.’s failure given by the engineer.',
      title: 'Task B · 必須交代工程故障解釋', kind: 'B', type: 2,
      translation: '報告要交代工程師對 M.A.T. 故障的解釋。',
      explanation: '這句要求找出工程因果，但沒有提供原因；不能用常識自行補上。',
      help: '下一步只定位工程評估文件。'
    },
    {
      id: 'p1-route-b-engineering-assessment', page: 9, sourcePage: 'Data File p.9', task: 'B', sourceJump: true,
      selector: '#page-9 .star-engineering > h2', phrase: 'Multi-Axis Trainer (M.A.T.) Engineering Assessment by Scotty Wong',
      quote: 'engineer’s explanation → M.A.T. Engineering Assessment', routeLabel: 'Task B · 工程來源',
      title: '來源路線 · Task B 工程評估', kind: 'hint', type: 5,
      translation: '已定位 M.A.T. 工程評估。',
      explanation: '只確認工程師文件；具體故障鏈和建議仍未揭示。',
      help: '按下一步返回報告的組織要求。'
    },
    {
      id: 'p1-task-b-at-end-of-report', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '6',
      selector: taskB, phrase: 'At the end of the report',
      title: 'Task B · 建議必須放在結尾', kind: 'B', type: 2,
      translation: '建議要放在報告結尾。',
      explanation: '這是明確組織要求：先交代事故和原因，最後才列改善建議。',
      help: '把最後一節預留為 Recommendations，但不要提前填入措施。'
    },
    {
      id: 'p1-task-b-agreed-recommendations', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '7',
      selector: taskB, phrase: 'present the recommendations that have been agreed on.',
      title: 'Task B · 只寫已同意的建議', kind: 'B', type: 4,
      translation: '列出已經獲得同意的建議。',
      explanation: '關鍵資格是 agreed on：個人意見或未確認措施不能寫成正式決定。',
      help: '日後核實每項建議是否有正式同意證據。'
    },
    {
      id: 'p1-task-b-look-at-minutes', page: 4, sourcePage: 'Data File p.4', task: 'B',
      selector: taskB, phrase: 'You can start by looking at the minutes of the latest Management Committee meeting.',
      title: 'Task B · 會議紀錄是最終決定來源', kind: 'hint', type: 5,
      translation: '可先查看最近的管理委員會會議紀錄。',
      explanation: '這條路線用來核實哪些建議獲同意；提示本身不是報告內容。',
      help: '下一步只定位 M.A.T. 事故的會議部分。'
    },
    {
      id: 'p1-route-b-management-minutes', page: 5, sourcePage: 'Data File p.5', task: 'B', sourceJump: true,
      selector: '#page-5 .meeting-sheet h4:nth-of-type(2)', phrase: '2. M.A.T. Incident',
      quote: 'latest Management Committee meeting → 2. M.A.T. Incident', routeLabel: 'Task B · 已同意建議的控制來源',
      title: '來源路線 · Task B 會議紀錄', kind: 'hint', type: 5,
      translation: '已定位會議紀錄中的 M.A.T. 事故部分。',
      explanation: 'Stage 1 只確認最終決定來源；具體措施留待後續資料閱讀。',
      help: '下一步轉到問答冊，核對官方文類和來源限制。'
    },
    {
      id: 'p1-task-b-qab-title', page: 14, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-14 .star-answer > h2', phrase: 'Task 9: Incident Report',
      title: 'Task B · 問答冊確認事故報告', kind: 'B', type: 2,
      translation: 'Task 9 是事故報告。',
      explanation: '官方題目再次確認客觀報告文類；標題本身沒有事故事實。',
      help: '核對 Task 9 沒有被寫成故事、電郵或影片稿。'
    },
    {
      id: 'p1-task-b-qab-report-scope', page: 14, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-14 .star-answer .bilingual p[lang="en"]', phrase: 'Write an incident report for what happened on the M.A.T.',
      title: 'Task B · 官方題目鎖定事故範圍', kind: 'B', type: 2,
      translation: '就 M.A.T. 發生的事故撰寫報告。',
      explanation: '報告範圍只包括這宗事故及其相關醫療、工程和建議資料。',
      help: '與其他太空活動無關的資料，即使有趣也不應混入。'
    },
    {
      id: 'p1-task-b-qab-data-file-only', page: 14, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-14 .star-answer .bilingual p[lang="en"]', phrase: 'using information from the B2 Data File.',
      title: 'Task B · 來源只指定 Data File', kind: 'hint', type: 5,
      translation: '使用 B2 資料檔中的資料。',
      explanation: '與 Task A、C 不同，Task B 的官方指示沒有要求使用 notes；來源限制本身很重要。',
      help: '在 Task B 來源卡只勾選 Data File，不要因其他任務需要錄音便混用。'
    },
    {
      id: 'p1-task-b-qab-word-count', page: 14, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-14 .star-answer .bilingual p[lang="en"]', phrase: 'Write around 150 words.',
      title: 'Task B · 約 150 字', kind: 'B', type: 5,
      translation: '撰寫約 150 字。',
      explanation: '篇幅要求你保留完整因果和已同意建議，同時刪去重複對話和無關背景。',
      help: '字數控制壓縮方式，不會把必答項目變成可選項。'
    },

    {
      id: 'p1-task-c-refusal-purpose', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '1',
      selector: taskC, phrase: 'write a refusal',
      title: 'Task C · 主要目的必須是拒絕', kind: 'C', type: 3,
      translation: '第三項工作要寫拒絕回覆。',
      explanation: '立場已由 Ellen 指定：不能含糊答應原請求；同時仍要維持合適關係。',
      help: '先寫下「拒絕 + 說明 + 替代支援」三段功能。'
    },
    {
      id: 'p1-task-c-reader-locae-charity', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '2',
      selector: taskC, phrase: 'to a request made by the Locae Foundation charity.',
      title: 'Task C · 讀者關係是慈善機構', kind: 'C', type: 3,
      translation: '拒絕對象是 Locae Foundation 慈善機構。',
      explanation: '對方的慈善身分影響語氣：要尊重、體諒並避免內部負面措辭。',
      help: '慈善身分不是拒絕理由；它只控制你如何表達決定。'
    },
    {
      id: 'p1-task-c-explain-why', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '3',
      selector: taskC, phrase: 'Remember to explain why.',
      title: 'Task C · 必須解釋拒絕原因', kind: 'C', type: 3,
      translation: '回覆必須解釋為何拒絕。',
      explanation: '簡單說 no 不足夠；但本句沒有提供原因，必須到指定資料尋找客觀依據。',
      help: '建立「客觀理由」欄，暫時不要自行推測。'
    },
    {
      id: 'p1-task-c-look-at-letter', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'Start by looking at the letter they sent us.',
      title: 'Task C · 先讀對方原來的請求', kind: 'hint', type: 5,
      translation: '先查看 Locae Foundation 的來信。',
      explanation: '回覆必須準確針對對方提出的請求；這句只建立來源路線。',
      help: '下一步只定位來信，不提前展示請求細節。'
    },
    {
      id: 'p1-route-c-locae-letter', page: 8, sourcePage: 'Data File p.8', task: 'C', sourceJump: true,
      selector: '#page-8 .star-letter-page > h2', phrase: 'Letter from Locae Foundation',
      quote: 'the letter they sent us → Letter from Locae Foundation', routeLabel: 'Task C · 原請求文件',
      title: '來源路線 · Task C Locae 來信', kind: 'hint', type: 5,
      translation: '已定位 Locae Foundation 的原來來信。',
      explanation: 'Stage 1 只確認回覆對象及來源文件；請求細節留待後續資料閱讀。',
      help: '按下一步回到 Ellen 的語氣要求。'
    },
    {
      id: 'p1-task-c-sensitive-tone', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '4',
      selector: taskC, phrase: 'Please show sensitivity in your response',
      title: 'Task C · 語氣要體貼', kind: 'C', type: 3,
      translation: '回覆要顧及對方感受。',
      explanation: '這是重要語氣限制：即使拒絕，也要尊重對方目的並避免冒犯。',
      help: '把 sensitivity 當作校對標準，不是可以直接抄進電郵的一句。'
    },
    {
      id: 'p1-task-c-offer-support', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '5',
      selector: taskC, phrase: 'offer what we can to support this wonderful charity.',
      title: 'Task C · 必須提出可行支援', kind: 'C', type: 3,
      translation: '要提供 Star Pod 能做到的支援。',
      explanation: '成品不能只拒絕；還要提出已確認、真正可提供的替代支援。具體內容要由來源核實。',
      help: '留意 what we can：只能承諾公司確定能做到的事情。'
    },
    {
      id: 'p1-task-c-meeting-authority', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'We made some decisions regarding this in the Management Committee meeting earlier this week.',
      title: 'Task C · 以正式會議決定為準', kind: 'hint', type: 5,
      translation: '管理委員會本週較早已就此作出決定。',
      explanation: '拒絕和替代支援不是 Nico 自行決定；會議紀錄是最終權威來源。',
      help: '下一步只定位 Task C 的會議部分，不揭示決定。'
    },
    {
      id: 'p1-route-c-management-minutes', page: 5, sourcePage: 'Data File p.5', task: 'C', sourceJump: true,
      selector: '#page-5 .meeting-sheet h4:nth-of-type(3)', phrase: '3. Request from Locae Foundation',
      quote: 'Management Committee decisions → 3. Request from Locae Foundation', routeLabel: 'Task C · 正式決定來源',
      title: '來源路線 · Task C 會議紀錄', kind: 'hint', type: 5,
      translation: '已定位會議紀錄中的 Locae Foundation 部分。',
      explanation: 'Stage 1 只確認控制來源；拒絕理由、可提供支援及資格限制留待 Data File 閱讀。',
      help: '下一步轉到問答冊核對官方文類、來源和篇幅。'
    },
    {
      id: 'p1-task-c-qab-title', page: 16, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-16 .star-answer > h2', phrase: 'Task 10: Email Reply',
      title: 'Task C · 問答冊確認回覆電郵', kind: 'C', type: 3,
      translation: 'Task 10 是回覆電郵。',
      explanation: '官方題目把 Ellen 所說的 refusal 落實為 email reply；格式和禮貌關係都要完整。',
      help: '核對 Task C 不是一般信件、報告或便條。'
    },
    {
      id: 'p1-task-c-qab-email-reader', page: 16, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-16 .star-answer .bilingual p[lang="en"]', phrase: 'Write an email replying to the Locae Foundation',
      title: 'Task C · 官方題目鎖定讀者與目的', kind: 'C', type: 3,
      translation: '撰寫電郵回覆 Locae Foundation。',
      explanation: '電郵必須回應該機構的原請求並維持良好關係；任務句本身不是回覆內容。',
      help: '先問「對方來信要求甚麼」，再安排拒絕和替代支援。'
    },
    {
      id: 'p1-task-c-qab-sources', page: 16, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-16 .star-answer .bilingual p[lang="en"]', phrase: 'using information from the B2 Data File and your notes.',
      title: 'Task C · 必須結合 Data File 與筆記', kind: 'hint', type: 5,
      translation: '使用 B2 資料檔及聆聽筆記。',
      explanation: 'Task C 需要兩類來源；只讀書面文件或只聽錄音都不足以完成整個回覆。',
      help: '建立 Data File、notes 兩欄，但在 Stage 1 保持內容空白。'
    },
    {
      id: 'p1-task-c-qab-word-count', page: 16, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-16 .star-answer .bilingual p[lang="en"]', phrase: 'Write around 200 words.',
      title: 'Task C · 約 200 字', kind: 'C', type: 5,
      translation: '撰寫約 200 字。',
      explanation: '篇幅要同時容納禮貌開場、清楚拒絕、客觀理由和正面替代支援。',
      help: '字數不是內容點；它控制各段比例和取捨。'
    },
    {
      id: 'p1-task-c-subject-field', page: 16, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-16 .email-answer-head label', phrase: 'Subject:',
      title: 'Task C · 題本要求填寫電郵主題', kind: 'C', type: 5,
      translation: '題本預留 Subject 主題欄。',
      explanation: '這是格式要求；主題應概括回覆，但空白欄本身沒有內容點。',
      help: '到寫作階段才根據最終回覆內容填寫，Stage 1 不替你作答。'
    },

    {
      id: 'p1-letter-countdown-noise', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-content .bilingual:nth-of-type(6) p[lang="en"]`, phrase: 'Your countdown for getting these done starts now! Ten, nine, eight...',
      title: '太空倒數是幽默結尾', kind: 'noise', type: 6,
      translation: 'Ellen 以倒數作幽默催促。',
      explanation: '這句沒有期限、內容、來源或正式資格；不要寫入任何一項成品。',
      help: '不要把語氣鮮明誤判為重要內容。'
    },
    {
      id: 'p1-letter-signature-ellen', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-content .bilingual:nth-of-type(7) p[lang="en"]`, phrase: 'Ellen',
      title: '署名只確認指示來源', kind: 'noise', type: 6,
      translation: '電郵由 Ellen 署名。',
      explanation: 'From 欄已提供相同資料；署名沒有新的任務要求，也不應成為答案內容。',
      help: '這是行政語，不是三項成品的署名示範。'
    },
    {
      id: 'p1-stage-complete', page: 4, sourcePage: 'Stage 1 completion', final: true,
      selector: '#page-4 .star-email > h2', phrase: 'Email from Ellen Ochoa to Nico Lin',
      title: 'Stage 1 完成 · 三項任務合約已建立', kind: 'complete', type: 5,
      quote: 'Writer ✓ Reader ✓ Genre ✓ Required content ✓ Sources ✓ Qualifications ✓ Non-content language ✓',
      translation: '已完成 2020 B2 指示文件分析。',
      explanation: '你已逐項確認 Nico 的身分、三個讀者、三種文類、所有明確要求、指定來源路線、重要資格，以及不應誤作內容的語句。Stage 2–5 仍保持鎖定。',
      help: '完成此步只代表任務分析完成；尚未分類資料、聆聽、閱讀證據或寫作。',
      points: ['Task A：兒童介紹短片講稿；資料檔 + 筆記；約 150 字。', 'Task B：給管理委員會的事故報告；只用資料檔；約 150 字。', 'Task C：給 Locae Foundation 的敏感回覆電郵；資料檔 + 筆記；約 200 字。']
    }
  ];

  // Part 2 is a document-planning layer. These records classify whole source
  // documents by heading, form, author, audience, date and the routes found in
  // Part 1. They deliberately contain no sentence-level evidence or answers.
  const categories = [
    {
      id: '2020-category-boss-letter-authority', order: 1, scope: 'classification-authority', authority: true,
      page: 4, sourcePage: 'Data File p.4 · Stage 1 classification authority',
      selector: '#page-4 .star-email', title: 'Email from Ellen Ochoa to Nico Lin',
      documentType: '內部工作指示電郵／Stage 2 分類依據', writer: 'Ellen Ochoa · Director of Star Pod',
      intendedReader: 'Nico Lin', date: '3 April 2020 · 9:02 AM',
      sourceReference: 'Stage 1 已逐句標示 Task A、Task B、Task C 的文類、讀者、內容要求、指定來源、語氣限制和不取材語句。',
      initialTasks: ['A', 'B', 'C'], possibleFinalTasks: ['A', 'B', 'C'], multiTask: true,
      initialExplanation: '先把完整的 Stage 1 標註帶入 Stage 2，重溫三項任務合約，再用這些標註分類其餘資料。這封信是分類依據，不是另一份要分類的證據文件。',
      verificationReminder: 'Stage 2 的每個 A／B／C 暫定標記都必須能回到這封信的指定主題、來源或讀者要求。',
      risk: '若分類時看不到工作指示，容易只憑關鍵字把資料錯配到任務。',
      help: '先核對右側完整標註：藍色是 Task A、黃色是 Task B、粉紅色是 Task C、綠色是來源／限制，刪除線是不取材。'
    },
    {
      id: '2020-category-listening-note-sheet', order: 2, scope: 'document', page: 3, sourcePage: 'Data File p.3',
      selector: '#page-3 .conference-notes > h2', title: 'Listening note-taking sheet for the Star Pod podcast',
      documentType: '聆聽筆記表', writer: 'Ellen Ochoa、Captain Trillion Choi、Professor Marvin Adams（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來記錄錄音', date: '未列明',
      sourceReference: 'Task A 明示 Marvin 的 podcast；Task C 的問答冊亦要求使用 notes。',
      initialTasks: ['A', 'C'], possibleFinalTasks: ['A', 'C'], initialUncertain: true, multiTask: true,
      initialExplanation: '整份筆記表同時包含 Task A、Task C 和不取材分支；先暫標 A+C 並保持「尚待確認」，接着逐一標示六個 podcast 子標題。',
      verificationReminder: 'Stage 3 要逐欄聆聽後才可確認；Mars 和一般 Adventure Camp 分支可能只是干擾或背景。',
      risk: '欄目相關不等於其中每句都可寫入答案。不要在 Stage 2 填寫任何錄音內容。',
      help: '先用欄目名稱和 Part 1 的來源合約作暫分；真正答案必須等到 Stage 3 聽到才確認。'
    },
    {
      id: '2020-category-note-mars-oxygen', order: 3, scope: 'podcast-subheading', noteSubheading: true, excluded: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 1/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(1)', title: 'Dangers of Mars: Oxygen',
      documentType: 'Podcast 筆記分支／Mars', writer: 'Captain Trillion Choi（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來分類錄音', date: '未列明',
      sourceReference: '三項正式任務均沒有要求 Mars 的氧氣危險；Task A 指向 Tarkov，Task C 指向 Open Day。',
      initialTasks: [], possibleFinalTasks: [],
      initialExplanation: '這是 Mars 知識分支，不是 Tarkov、M.A.T. 或 Locae 任務；明確標示「不取材」。',
      verificationReminder: 'Stage 3 仍要聽懂並把錄音筆記放在正確欄目，但不要把 Mars 氧氣內容搬入 Task A、B 或 C。',
      risk: 'Mars 和 Tarkov 都是星球，但不能因此把 Mars 資料類推到 Tarkov 活動。',
      help: '看清楚標題中的 Mars；Task A 指定的是 Tarkov，不是一般太空危險。'
    },
    {
      id: '2020-category-note-mars-temperature', order: 4, scope: 'podcast-subheading', noteSubheading: true, excluded: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 2/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(2)', title: 'Dangers of Mars: Temperature',
      documentType: 'Podcast 筆記分支／Mars', writer: 'Captain Trillion Choi（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來分類錄音', date: '未列明',
      sourceReference: '三項正式任務均沒有要求 Mars 的溫度；Task A 的氣候來源是 Tarkov 分支。',
      initialTasks: [], possibleFinalTasks: [],
      initialExplanation: 'Mars 的溫度與 Tarkov 的季節不是同一來源；此子標題明確標示「不取材」。',
      verificationReminder: 'Stage 3 仍要在正確欄目記錄，但不可用 Mars 冷熱資料替代 Tarkov 的春、夏、冬資料。',
      risk: '兩個分支都談溫度，最容易因主題相似而誤分。',
      help: '先看星球名稱，再決定任務；相同主題不代表相同證據。'
    },
    {
      id: '2020-category-note-mars-dust-storms', order: 5, scope: 'podcast-subheading', noteSubheading: true, excluded: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 3/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(3)', title: 'Dangers of Mars: Dust storms',
      documentType: 'Podcast 筆記分支／Mars', writer: 'Captain Trillion Choi（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來分類錄音', date: '未列明',
      sourceReference: '三項正式任務均沒有要求 Mars 沙塵暴。',
      initialTasks: [], possibleFinalTasks: [],
      initialExplanation: '這仍是 Mars 的另一個錄音分支，沒有對應 Task A、B 或 C；明確標示「不取材」。',
      verificationReminder: 'Stage 3 可完成筆記表，但 Stage 4–5 不應把這個分支收入三項寫作證據。',
      risk: '有趣或具體的錄音資料仍可能與三項寫作任務無關。',
      help: '先問指示信有沒有要求 Mars；答案是沒有。'
    },
    {
      id: '2020-category-note-tarkov', order: 6, scope: 'podcast-subheading', noteSubheading: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 4/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(4)', title: 'Tarkov',
      documentType: 'Podcast 筆記分支／Tarkov', writer: 'Professor Marvin Adams（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來記錄 Task A 錄音', date: '未列明',
      sourceReference: 'Task A 明示要聽 Professor Marvin Adams 在 podcast 所說的內容。',
      initialTasks: ['A'], possibleFinalTasks: ['A'],
      initialExplanation: '子標題與 Task A 的 Planet Tarkov 活動及指定說話者直接吻合；明確標示 Task A。',
      verificationReminder: 'Stage 3 才逐項確認 Marvin 提供的季節資料；現在只建立 Tarkov → Task A 路線。',
      risk: '空白標題只證明來源路線，未證明任何溫度或危險細節。',
      help: '以星球名稱和指定說話者交叉核對：Tarkov + Marvin → Task A。'
    },
    {
      id: '2020-category-note-adventure-camp', order: 7, scope: 'podcast-subheading', noteSubheading: true, excluded: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 5/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(5)', title: 'Star Pod Adventure Camp',
      documentType: 'Podcast 筆記分支／一般營前資訊', writer: 'Captain Trillion Choi（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來分類錄音', date: '未列明',
      sourceReference: '三項任務均沒有要求一般 Adventure Camp 的營前用品或政策。',
      initialTasks: [], possibleFinalTasks: [],
      initialExplanation: '這是一般 Adventure Camp 分支，不回答 Tarkov 活動設計、M.A.T. 事故或 Locae 回覆；明確標示「不取材」。',
      verificationReminder: 'Stage 3 仍要把聽到的資料放在正確欄目，但不要收入三篇寫作的內容點。',
      risk: 'Star Pod 背景相關不等於任務相關。',
      help: '把「機構／活動背景」和三項明確寫作要求分開。'
    },
    {
      id: '2020-category-note-open-day', order: 8, scope: 'podcast-subheading', noteSubheading: true,
      page: 3, sourcePage: 'Data File p.3 · podcast sub-heading 6/6',
      selector: '#page-3 .conference-notes .notes-form-body > h3:nth-of-type(6)', title: 'Open Day',
      documentType: 'Podcast 筆記分支／Open Day', writer: 'Ellen Ochoa、Captain Trillion Choi（錄音說話者）',
      intendedReader: 'Nico Lin／考生用來記錄 Task C 錄音', date: '未列明',
      sourceReference: 'Task C 要使用 notes；會議和網站把 Locae 的替代支援連到 Open Day。',
      initialTasks: ['C'], possibleFinalTasks: ['C'],
      initialExplanation: 'Open Day 子標題連到 Task C 的 VIP 替代支援及特別嘉賓路線；明確標示 Task C。',
      verificationReminder: 'Stage 3 才確認日期和嘉賓資料；現在只建立 Open Day → Task C 路線。',
      risk: '標題本身沒有日期、嘉賓身分或承諾內容。',
      help: '把 Open Day 與會議、網站及 Task C notes 要求交叉核對。'
    },
    {
      id: '2020-category-management-committee-minutes', order: 9, scope: 'document', page: 5, sourcePage: 'Data File p.5',
      selector: '#page-5 .meeting-sheet > h3', title: 'Minutes of Management Committee meeting',
      documentType: '內部管理委員會會議紀錄', writer: '會議紀錄者；發言者包括 Ellen Ochoa、Sunita Chawla、Scotty Wong',
      intendedReader: 'Star Pod 管理層及相關員工', date: '30 March 2020 · 3:00 PM',
      sourceReference: 'Part 1 分別把 Task A、Task B、Task C 指向三個編號議程。',
      initialTasks: ['A', 'B', 'C'], possibleFinalTasks: ['A', 'B', 'C'], multiTask: true,
      initialExplanation: '這是最清楚的多任務文件：三個議程標題分別對應 Tarkov、M.A.T. incident 和 Locae request，先標 A+B+C。',
      verificationReminder: 'Stage 4 要在每個編號議程內逐句核對，不能把某一段的資料跨任務搬用。',
      risk: '文件屬 A+B+C，不代表每一句同時屬三項任務。',
      help: '先按三個編號議程分類，而不是把整頁當成一個共同答案庫。'
    },
    {
      id: '2020-category-tarkov-powerpoint-slide', order: 10, scope: 'document', page: 6, sourcePage: 'Data File p.6 · upper document',
      selector: '#page-6 .star-slide-med > h2:nth-of-type(1)', title: 'Planet Tarkov Problem-Solving Activity PowerPoint slide from last year',
      documentType: '去年使用的 PowerPoint 投影片', writer: 'Star Pod（作者未列明）',
      intendedReader: '去年活動參加者／導師', date: '去年；確實日期未列明',
      sourceReference: 'Task A 處理 Tarkov 活動；會議紀錄說舊投影片將改為影片。',
      initialTasks: ['A'], possibleFinalTasks: ['A'],
      initialExplanation: '標題直接對應 Task A 的 Tarkov 活動，所以先標 A；但「from last year」同時警告內容可能已過時。',
      verificationReminder: '稍後要把投影片與導師回饋、Sunita 批註及最新會議決定對照，只保留仍然成立的部分。',
      risk: '舊建議和最新決定不可混為一談。',
      help: '文件可以屬 Task A，但文件內的舊細節仍可能被修改或淘汰。'
    },
    {
      id: '2020-category-standard-medical-form', order: 11, scope: 'document', page: 6, sourcePage: 'Data File p.6 · lower document',
      selector: '#page-6 .star-slide-med > h2:nth-of-type(2)', title: 'Standard Medical Examination Form',
      documentType: '醫療檢查表及診症對話', writer: 'Dr Xixi Yang；病人 Rey Liu 提供陳述',
      intendedReader: 'Star Pod 事故紀錄／管理層覆核', date: '26 March 2020',
      sourceReference: 'Task B 明示要交代女孩經歷及醫生結論。',
      initialTasks: ['B'], possibleFinalTasks: ['B'],
      initialExplanation: '病人、醫生和檢查結論都與 M.A.T. 事故報告直接吻合，先標 Task B。',
      verificationReminder: 'Stage 4 要分清女孩的敘述與醫生的專業結論；兩者作用不同。',
      risk: '同頁上方是 Task A 舊投影片；不可把兩份文件的數字或人物混合。',
      help: '先根據文件邊界和醫療文類分類，不要在這一步摘錄病情或結論。'
    },
    {
      id: '2020-category-instructor-feedback', order: 12, scope: 'document', page: 7, sourcePage: 'Data File p.7',
      selector: '#page-7 .star-feedback > h2', title: 'Instructors’ feedback from last year’s Planet Tarkov Problem-Solving Activity',
      documentType: '導師回饋與課程統籌批註表', writer: '四位導師及 Sunita Chawla',
      intendedReader: 'Star Pod 活動設計者及管理層', date: '去年；確實日期未列明',
      sourceReference: 'Task A 會議議程明示要根據 instructors’ feedback 和 Chawla’s comments 修改。',
      initialTasks: ['A'], possibleFinalTasks: ['A'],
      initialExplanation: '標題與 Task A 的 Tarkov 活動直接吻合，而 Part 1 的會議路線亦明示使用這份回饋，先標 A。',
      verificationReminder: 'Stage 4 要逐列分辨導師建議、Sunita 接受的部分和被否決的部分。',
      risk: '建議不等於最終決定；不能只讀左欄便採用。',
      help: '兩欄關係控制證據狀態：先分類文件，之後才核對哪些建議獲採納。'
    },
    {
      id: '2020-category-locae-foundation-letter', order: 13, scope: 'document', page: 8, sourcePage: 'Data File p.8',
      selector: '#page-8 .star-letter-page > h2', title: 'Letter from Locae Foundation',
      documentType: '外來慈善機構請求信', writer: 'Denise Leung · Director of Locae Foundation',
      intendedReader: 'Star Pod', date: '26 March 2020',
      sourceReference: 'Task C 明示先查看 Locae Foundation 寄來的信。',
      initialTasks: ['C'], possibleFinalTasks: ['C'],
      initialExplanation: '寄件人、請求信文類和 Part 1 的指定來源全部與 Task C 回覆電郵吻合，先標 C。',
      verificationReminder: 'Stage 4 要核對對方實際要求和日期，再與較後的 30 March 會議決定對照。',
      risk: '來信只提出要求，不代表 Star Pod 已經同意。',
      help: '先分清「對方要求」和「我方決定」是兩份不同來源。'
    },
    {
      id: '2020-category-mat-engineering-assessment', order: 14, scope: 'document', page: 9, sourcePage: 'Data File p.9',
      selector: '#page-9 .star-engineering > h2', title: 'Multi-Axis Trainer (M.A.T.) Engineering Assessment by Scotty Wong',
      documentType: '工程評估及支援圖表', writer: 'Scotty Wong · engineer',
      intendedReader: 'Star Pod 管理層／管理委員會', date: '事故：26 March 2020 · 9:45 AM',
      sourceReference: 'Task B 明示要使用 engineer 對 M.A.T. failure 的解釋。',
      initialTasks: ['B'], possibleFinalTasks: ['B'],
      initialExplanation: '機器名稱、工程師身分和事故日期均直接對應 Task B，先標 B。',
      verificationReminder: 'Stage 4 才會核對故障因果及建議，並與醫療表和會議紀錄分開處理。',
      risk: '工程原因、醫療後果和管理層建議屬三種不同證據。',
      help: '工程文件先分 Task B；本階段不要把圖示或表格內容搬入事故報告。'
    },
    {
      id: '2020-category-star-pod-website', order: 15, scope: 'document', page: 10, sourcePage: 'Data File p.10',
      selector: '#page-10 .star-web-page > h2', title: 'Star Pod Website',
      documentType: '公開網站／兩則有日期的最新消息', writer: 'Star Pod',
      intendedReader: '公眾／Space Trippers', date: '2 April 2020；18 March 2020',
      sourceReference: 'Part 1 未直接指名網站；Task C 的會議路線提到 Open Day 和 special guest。',
      initialTasks: ['C'], possibleFinalTasks: ['C'], initialUncertain: true,
      initialExplanation: '網站標題本身很廣，但可見的 Open Day 標題可能連到 Task C 的替代支援；先暫標 C，同時保留「尚待確認」。',
      verificationReminder: 'Stage 4 要分開兩則帖子，核對 2 April 的 Open Day 資料是否支援回覆；18 March 的一般 Adventure Camp 消息可能無關。',
      risk: '同一網頁含不同日期和目的的帖子；不能因同頁便全部採用。',
      help: '先看文件標題、帖子標題和日期；沒有 Part 1 直接路線時，應保留不確定標記。'
    },
    {
      id: '2020-category-space-capsule-feasibility', order: 16, scope: 'document', page: 11, sourcePage: 'Data File p.11',
      selector: '#page-11 .star-engineering > h2', title: 'Space Capsule Transport Feasibility Assessment by Scotty Wong',
      documentType: '工程可行性評估', writer: 'Scotty Wong · engineer',
      intendedReader: 'Star Pod 管理層／管理委員會', date: '未列明',
      sourceReference: 'Task C 的會議路線明示 Wong 在 Locae request 議程提交這份評估。',
      initialTasks: ['C'], possibleFinalTasks: ['C'],
      initialExplanation: '評估對象、工程師和會議來源都指向 Locae 的借用請求，先標 Task C。',
      verificationReminder: 'Stage 4 要分清「是否搬運」和「可否在 Star Pod 現場提供其他支援」是兩個問題。',
      risk: '拒絕搬運不等於拒絕一切替代支援。',
      help: '文件主題是 transport feasibility；之後仍要與會議決定及網站資料交叉核對。'
    },
    {
      id: '2020-category-complete', order: 17, scope: 'completion', page: 11, sourcePage: 'Stage 2 completion', final: true,
      selector: '#page-11 .star-engineering', title: 'Stage 2 完成 · 初始資料分類已保存',
      documentType: '完成狀態', writer: '—', intendedReader: '—', date: '—',
      sourceReference: '9 份來源文件及 podcast 筆記表 6 個子標題已按 Part 1 指示、標題、文類、作者、讀者和日期建立暫定分類。',
      initialTasks: [], possibleFinalTasks: [],
      initialExplanation: '你已完成 9 份來源文件及 6 個 podcast 子標題的初始分類，並保留多任務、舊資料、不取材和尚待確認情況。',
      verificationReminder: 'Stage 3 仍保持鎖定；下一階段才會聆聽錄音，Stage 4 才會逐句確認或修訂分類。',
      risk: '分類是來源規劃，不是答案，也不是句子可用性的最終判斷。',
      help: '返回前一步仍可修改；完成後可重入 Stage 1 或 Stage 2，但不會提前進入 Stage 3。'
    }
  ];

  window.EDMUND_2020_B2_CURATION = Object.freeze({
    version: '2020-b2-part2-v6',
    storageKey: 'edmund-paper3-2020-b2-curation-v1',
    stages: [
      {id: 'instruction', label: '分析工作指示', enabled: true},
      {id: 'categorize', label: '資料分類', enabled: true},
      {id: 'podcast', label: 'Podcast', enabled: false},
      {id: 'data', label: '閱讀 Data File', enabled: false},
      {id: 'writing', label: '寫作', enabled: false}
    ],
    steps,
    categories
  });
})();
