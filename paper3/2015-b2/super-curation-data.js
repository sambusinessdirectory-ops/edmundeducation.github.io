(() => {
  'use strict';

  const situation = '#page-2 .bubble-situation .situation-box';
  const letter = '#page-4 .bubble-email .email-window';
  const letterBody = `${letter} .email-content`;
  const taskA = `${letterBody} .bilingual:nth-of-type(3) p[lang="en"]`;
  const taskB = `${letterBody} .bilingual:nth-of-type(4) p[lang="en"]`;
  const taskC = `${letterBody} .bilingual:nth-of-type(5) p[lang="en"]`;

  // Stage 1 follows the 2015 task instructions in teaching order. Source-route
  // steps stop at document titles, so later-stage facts remain undisclosed.
  const steps = [
    {
      id: 'p1-situation-writer-starsky-chung', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'You are Starsky Chung.',
      title: '先確認寫作者身分', kind: 'hint', type: 5,
      translation: '你是 Starsky Chung。',
      explanation: '三項成品都由 Starsky 撰寫。這句控制人稱、立場和署名，不是可直接搬進答案的內容。',
      help: '先把角色姓名寫在草稿頂部；之後再分開判斷每一項成品的真正讀者。'
    },
    {
      id: 'p1-situation-employer-north-star-artists', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'You work for North Star Artists',
      title: '補上機構身分', kind: 'hint', type: 5,
      translation: '你任職於 North Star Artists。',
      explanation: 'Starsky 代表藝人管理公司工作；三項文字應保持公司職員的專業立場。',
      help: '機構身分控制語氣，但不代表每篇都要先介紹公司。'
    },
    {
      id: 'p1-situation-agency-context-not-content', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'an international agency that manages a range of pop music bands and singers',
      title: '公司背景不等於任務內容', kind: 'noise', type: 6,
      translation: '這是一間管理流行樂隊和歌手的國際公司。',
      explanation: '這句幫你理解工作情境，但三項任務都沒有要求介紹公司的規模或業務。',
      help: '判斷是否取材，要看它有沒有回應明確要求，而不是它是否看來重要。'
    },
    {
      id: 'p1-situation-boss-malcolm-parker', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'Your boss is Malcolm Parker',
      title: '辨認指示者與上下級關係', kind: 'hint', type: 5,
      translation: '你的上司是 Malcolm Parker。',
      explanation: 'Malcolm 是第 4 頁工作電郵的寄件人；下文是正式工作要求，不是普通建議。',
      help: '「下達指示的人」和「成品的最終讀者」未必相同。'
    },
    {
      id: 'p1-situation-boss-london-context', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'who works in the London office of North Star Artists',
      title: '地點只補充工作關係', kind: 'noise', type: 6,
      translation: 'Malcolm 在公司的倫敦辦事處工作。',
      explanation: 'London office 說明他與香港的 Starsky 遙距合作；它不是任何一篇成品的必寫內容。',
      help: '行政背景可以幫助理解，但不要自動放進答案。'
    },
    {
      id: 'p1-situation-bubblegum-promotion-context', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'He is sending a British pop band called Bubblegum to Hong Kong to do some promotions for their next CD.',
      title: '找出三項任務的共同情境', kind: 'hint', type: 5,
      translation: '英國樂隊 Bubblegum 將來港宣傳下一張唱片。',
      explanation: '三項任務都源於這次香港宣傳活動；這是理解工作目的的共同背景。',
      help: '把 Bubblegum 和香港宣傳寫在任務地圖上，但不要把整句當成所有答案都必寫的內容。'
    },
    {
      id: 'p1-situation-role-look-after-band', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'You need to look after them while they are here.',
      title: '確認 Starsky 的本地執行角色', kind: 'hint', type: 5,
      translation: '樂隊在港期間由你負責照應。',
      explanation: 'Starsky 是本地聯絡和執行者，這解釋為何他要聯絡廠商、場地經理和香港粉絲。',
      help: '這是角色框架；每篇仍要依自己的指定讀者和文類寫。'
    },
    {
      id: 'p1-situation-recording-source-and-speakers', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(3) p[lang="en"]`, phrase: 'You will listen to a Skype conference call between Malcolm Parker, a music video director - Eduardo de Luca - and yourself.',
      title: '錄音是正式來源', kind: 'hint', type: 5,
      translation: '你將收聽 Malcolm、音樂錄影帶導演 Eduardo 和自己的 Skype 會議。',
      explanation: '這句只辨認錄音形式和說話者；真正可用內容要到聆聽階段逐點核實。',
      help: '先記誰說話，不要猜測會議內容或把職稱當成答案。'
    },
    {
      id: 'p1-situation-five-minute-procedure', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(4) p[lang="en"]`, phrase: 'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarize yourself with the situation and the tasks.',
      title: '五分鐘是考試程序', kind: 'noise', type: 6,
      translation: '錄音前有五分鐘閱讀問答冊及資料檔。',
      explanation: '這是程序要求，不是 Task A、B 或 C 的寫作內容。',
      help: '程序要遵守，但不要把 five minutes 寫進電郵或文章。'
    },
    {
      id: 'p1-situation-follow-qab-and-recording', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(5) p[lang="en"]`, phrase: 'Complete the tasks by following the instructions in the Question-Answer Book and on the recording.',
      title: '兩處正式指示都要遵守', kind: 'hint', type: 5,
      translation: '按問答冊和錄音中的指示完成任務。',
      explanation: 'Question-Answer Book 確認文類、來源和字數；錄音可補充資料。只看其中一處可能漏掉要求。',
      help: '把「任務規格」和「可用證據」分開記錄。'
    },
    {
      id: 'p1-situation-source-inventory', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(5) p[lang="en"]`, phrase: 'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.',
      title: '建立三類來源清單', kind: 'hint', type: 5,
      translation: '所需資料分布在問答冊、資料檔和錄音。',
      explanation: '完整答案要以卷內三類來源為準，不能憑常識補寫卷內沒有的資料。',
      help: '日後每個內容點都應能回指至少一個卷內來源。'
    },
    {
      id: 'p1-situation-note-sheet-page-3', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(5) p[lang="en"]`, phrase: 'As you listen you can make notes on page 3 of the Data File.',
      title: '找到錄音筆記頁', kind: 'hint', type: 5,
      translation: '聆聽時可在資料檔第 3 頁記筆記。',
      explanation: '這是一條來源路線；Stage 1 只確認位置，不填入或揭示任何錄音答案。',
      help: '下一步只到第 3 頁確認筆記表。'
    },
    {
      id: 'p1-route-global-note-sheet', page: 3, sourcePage: 'Data File p.3', sourceJump: true,
      selector: '#page-3 .conference-notes h2', phrase: 'Listening note-taking sheet for the Skype conference on April 2',
      quote: 'recording notes → Data File page 3', routeLabel: 'Skype 會議筆記表',
      title: '來源路線 · 錄音筆記表', kind: 'hint', type: 5,
      translation: '已找到 4 月 2 日 Skype 會議的筆記表。',
      explanation: 'Stage 1 只建立路線；錄音答案和筆記內容留待 Podcast 階段。',
      help: '按下一步返回指示，不需在此填答案。'
    },
    {
      id: 'p1-situation-five-minute-repeat', page: 2, sourcePage: 'Data File p.2',
      selector: `${situation} .bilingual:nth-of-type(6) p[lang="en"]`, phrase: 'You now have five minutes to familiarize yourself with the Question-Answer Book and the Data File.',
      title: '重複程序仍不是內容', kind: 'noise', type: 6,
      translation: '現在有五分鐘熟悉問答冊及資料檔。',
      explanation: '這句再次提醒閱讀程序，不屬任何一項寫作內容。',
      help: '可標為「遵守但不取材」。'
    },
    {
      id: 'p1-letter-title-task-email', page: 4, sourcePage: 'Data File p.4',
      selector: '#page-4 .bubble-email > h2:first-of-type', phrase: 'Email from Malcolm Parker to Starsky Chung',
      title: '定位三項工作指示電郵', kind: 'hint', type: 5,
      translation: 'Malcolm Parker 寄給 Starsky Chung 的電郵。',
      explanation: '這是三項工作指示的主文件，要與同頁的 Ultimatum Products 資料頁分開。',
      help: '文件標題用來定位來源，不要抄進任何成品。'
    },
    {
      id: 'p1-letter-recipient-starsky', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers > div:nth-child(1)`, phrase: 'Starsky Chung', quote: 'To: Starsky Chung',
      title: 'Boss letter 的收件人', kind: 'hint', type: 5,
      translation: '收件人是 Starsky Chung。',
      explanation: '這封指示電郵寫給你扮演的角色。Starsky 是執行者，不是三篇成品的共同讀者。',
      help: '把工作電郵的收件人和每項成品的最終讀者分開。'
    },
    {
      id: 'p1-letter-writer-malcolm', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers > div:nth-child(2)`, phrase: 'Malcolm Parker', quote: 'From: Malcolm Parker',
      title: 'Boss letter 的寫作者', kind: 'hint', type: 5,
      translation: '寄件人是上司 Malcolm Parker。',
      explanation: '後面每個要求都由 Malcolm 發出；它們屬正式工作指示。',
      help: '署名和 From 欄互相確認寫作者。'
    },
    {
      id: 'p1-letter-date-chronology', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers > div:nth-child(3)`, phrase: '14 April 2015', quote: 'Date: 14 April 2015',
      title: '日期只控制資料先後', kind: 'noise', type: 6,
      translation: '日期：2015 年 4 月 14 日。',
      explanation: '日期有助排列 Malcolm 的指示與其他電郵，但三項成品都不要求交代這個寄出日期。',
      help: '行政欄位可用來判斷時序，不等於正文內容。'
    },
    {
      id: 'p1-letter-subject-things-to-do', page: 4, sourcePage: 'Data File p.4',
      selector: `${letter} .email-headers > div:nth-child(4)`, phrase: 'Things to do', quote: 'Subject: Things to do',
      title: '主旨提示工作清單', kind: 'hint', type: 5,
      translation: '主旨：要處理的工作。',
      explanation: '下文依次分派 Task A、B、C；主旨本身沒有可直接作答的資料。',
      help: '先數清楚三項成果，避免把要求混成一篇。'
    },
    {
      id: 'p1-letter-greeting-not-content', page: 4, sourcePage: 'Data File p.4',
      selector: `${letterBody} .bilingual:nth-of-type(1) p[lang="en"]`, phrase: 'Dear Starsky',
      title: '稱呼辨認關係，但不取材', kind: 'noise', type: 6,
      translation: '親愛的 Starsky。',
      explanation: '這是 Boss letter 的稱呼，只確認文類和關係，不是三項成品的內容。',
      help: '保留稱呼的功能，但不要把它收入內容筆記。'
    },
    {
      id: 'p1-letter-overall-before-may', page: 4, sourcePage: 'Data File p.4',
      selector: `${letterBody} .bilingual:nth-of-type(2) p[lang="en"]`, phrase: 'I need you to do a few things before Bubblegum arrive in Hong Kong in May.',
      title: '確認整體時限與工作目的', kind: 'hint', type: 5,
      translation: 'Bubblegum 五月來港前，要先完成幾項工作。',
      explanation: '這句把三項成果放在樂隊來港前的準備期；具體要求由後面三段界定。',
      help: 'May 是情境時限，不是每篇都必須寫出的內容。'
    },
    {
      id: 'p1-task-a-genre-reader', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'Write an email to Ultimatum Products',
      title: 'Task A · 文類與讀者', kind: 'A', type: 1,
      translation: '寫一封電郵給 Ultimatum Products。',
      explanation: '文類是商務查詢電郵；機構讀者是 Ultimatum Products。產品資料頁稍後指定具體收件人。',
      help: '不要寫成報告或粉絲文章。'
    },
    {
      id: 'p1-task-a-required-products', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '1',
      selector: taskA, phrase: 'tell them which products we’d like made',
      title: 'Task A · 列明要製作的產品', kind: 'A', type: 1,
      translation: '告訴廠商希望製作哪些產品。',
      explanation: '這是直接內容要求；具體產品要按粉絲人氣、留言和錄音核實，現在不要猜。',
      help: '先建立「產品」欄，Stage 1 保持空白。'
    },
    {
      id: 'p1-task-a-required-quote', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '2',
      selector: taskA, phrase: 'Make sure you ask them for a quote.',
      title: 'Task A · 必須索取報價', kind: 'A', type: 1,
      translation: '務必向廠商索取報價。',
      explanation: '電郵不只描述產品，還要清楚提出 quote 的行動要求。',
      help: '可在結尾加入禮貌而明確的報價請求。'
    },
    {
      id: 'p1-task-a-source-ultimatum-page', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'I’ll send you the Ultimatum Products’ information page so you know what to include.',
      title: 'Task A · 指定廠商資料頁', kind: 'hint', type: 5,
      translation: '查看 Ultimatum Products 資料頁，確認電郵要包括甚麼。',
      explanation: '這是來源提示，不是可直接放入成品的產品內容。下一步只定位資料頁。',
      help: '看到 so you know what to include，要把來源和內容要求分開。'
    },
    {
      id: 'p1-route-a-ultimatum-page', page: 4, sourcePage: 'Data File p.4', task: 'A', sourceJump: true,
      selector: '#page-4 .bubble-email > h2:nth-of-type(2)', phrase: 'Information page for Ultimatum Products',
      quote: 'Ultimatum Products information page → Data File page 4', routeLabel: '廠商查詢要求',
      title: '來源路線 · Task A 廠商資料頁', kind: 'hint', type: 5,
      translation: '已找到 Ultimatum Products 資料頁。',
      explanation: 'Stage 1 只確認文件位置和 Task A 關係，不提前揭示收件人、數量或設計細節。',
      help: '實際資料留待 Data File 階段逐句核實。'
    },
    {
      id: 'p1-task-a-source-myface-selection', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'You could have a look at the Bubblegum MyFace page that we set up',
      title: 'Task A · MyFace 是來源提示', kind: 'hint', type: 5,
      translation: '你可以查看已建立的 Bubblegum MyFace 頁。',
      explanation: '這一小句指向資料來源，所以用綠色。could have a look 不等於整項要求可忽略；真正的選擇準則在路線返回後另行標示。',
      help: '先辨認去哪一份文件，再把來源名稱與必須執行的選擇準則分開。'
    },
    {
      id: 'p1-route-a-myface-page', page: 5, sourcePage: 'Data File p.5', task: 'A', sourceJump: true,
      selector: '#page-5 .bubble-myface > h2', phrase: 'Bubblegum MyFace Page',
      quote: 'Bubblegum MyFace page → Data File page 5', routeLabel: '粉絲投票及留言',
      title: '來源路線 · Task A MyFace', kind: 'hint', type: 5,
      translation: '已找到 Bubblegum MyFace 頁。',
      explanation: 'Stage 1 不讀取投票結果或留言內容，只標記它們是 Task A 的選擇依據。',
      help: '按下一步返回 Boss letter。'
    },
    {
      id: 'p1-task-a-required-popularity-comments', page: 4, sourcePage: 'Data File p.4', task: 'A', point: '3',
      selector: taskA, phrase: 'select the items which are popular with the fans and follow their suggestions in the comments section.',
      title: 'Task A · 按人氣與留言選擇', kind: 'A', type: 1,
      translation: '選擇受粉絲歡迎的產品，並跟從留言中的建議。',
      explanation: '這一部分才是藍色的 Task A 要求：產品選擇必須同時有粉絲人氣和 comments 建議支持。',
      help: '後續要把投票結果與留言細節配對，不能只憑產品名稱選擇。'
    },
    {
      id: 'p1-task-a-source-skype', page: 4, sourcePage: 'Data File p.4', task: 'A',
      selector: taskA, phrase: 'Don’t forget what was said in the Skype conference too.',
      title: 'Task A · 錄音亦是指定來源', kind: 'hint', type: 5,
      translation: '不要忘記 Skype 會議中提過的內容。',
      explanation: '錄音可能補充或限制產品要求；此句沒有透露答案，不能自行猜測。',
      help: '下一步只回到錄音筆記表，真正內容留待 Podcast 階段。'
    },
    {
      id: 'p1-route-a-skype-note-sheet', page: 3, sourcePage: 'Data File p.3', task: 'A', sourceJump: true,
      selector: '#page-3 .conference-notes h2', phrase: 'Listening note-taking sheet for the Skype conference on April 2',
      quote: 'Skype conference → Data File page 3 note sheet', routeLabel: 'Task A 錄音路線',
      title: '來源路線 · Task A Skype', kind: 'hint', type: 5,
      translation: '已回到 Skype 會議筆記表。',
      explanation: '這個重複路線確認 Task A 亦要用錄音；Stage 1 不會顯示任何筆記答案。',
      help: '按下一步核對 Question-Answer Book 的正式題面。'
    },
    {
      id: 'p1-task-a-qab-contract', page: 11, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-11 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write an email to Ultimatum Products using information from the B2 Data File and your notes.',
      title: 'Task A · 問答冊確認文類與來源', kind: 'A', type: 1,
      translation: '用 B2 資料檔和筆記，寫電郵給 Ultimatum Products。',
      explanation: '正式題面確認：文類是 email，讀者是 Ultimatum Products，資料必須結合 Data File 和 notes。',
      help: '題面是任務合約，不是可逐字抄入電郵的內容。'
    },
    {
      id: 'p1-task-a-qab-word-limit', page: 11, sourcePage: 'Question-Answer Book p.1', task: 'A',
      selector: '#page-11 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write around 120 words.',
      title: 'Task A · 約 120 字', kind: 'A', type: 5,
      translation: '撰寫約 120 字。',
      explanation: '篇幅要求你只保留獲支持的產品、必要設計資料和報價請求；字數本身不寫進答案。',
      help: '先完成內容核對，再壓縮重複描述。'
    },
    {
      id: 'p1-task-b-source-anca-response', page: 4, sourcePage: 'Data File p.4', task: 'B',
      selector: taskB, phrase: 'Next, I read Ms. Ma’s response to your enquiry about filming the video on 19th May at The Peak Sky Deck.',
      title: 'Task B · 先讀場地經理回覆', kind: 'hint', type: 5,
      translation: 'Malcolm 已讀過 Ma 女士對 5 月 19 日拍攝查詢的回覆。',
      explanation: '這句指定要回應的文件和拍攝情境；Stage 1 不提前列出她的疑問。',
      help: '下一步只定位 Anca Ma 的回覆。'
    },
    {
      id: 'p1-route-b-anca-response', page: 6, sourcePage: 'Data File p.6', task: 'B', sourceJump: true,
      selector: '#page-6 .bubble-email > h2:first-of-type', phrase: 'Email from Anca Ma to Starsky Chung',
      quote: 'Ms. Ma’s response → Data File page 6', routeLabel: '場地經理的問題與顧慮',
      title: '來源路線 · Task B Anca Ma 回覆', kind: 'hint', type: 5,
      translation: '已找到 Anca Ma 給 Starsky 的回覆。',
      explanation: 'Stage 1 只標記來源；她提出的具體問題和顧慮留待 Data File 階段逐句核實。',
      help: '不要在 Part 1 預先展開回覆內容。'
    },
    {
      id: 'p1-task-b-genre-reader', page: 4, sourcePage: 'Data File p.4', task: 'B',
      selector: taskB, phrase: 'Can you email her',
      title: 'Task B · 文類與讀者', kind: 'B', type: 2,
      translation: '寫一封電郵給 Ma 女士。',
      explanation: '文類是 email；讀者是 The Peak Sky Deck 經理 Anca Ma。',
      help: '她尚未批准要求，語氣要專業而具說服力。'
    },
    {
      id: 'p1-task-b-required-concerns', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '1',
      selector: taskB, phrase: 'address her questions and concerns',
      title: 'Task B · 回應所有問題與顧慮', kind: 'B', type: 2,
      translation: '回答她的問題，處理她的顧慮。',
      explanation: '答案不能只重申拍攝要求；要逐項配對對方的問題和你的回應。',
      help: '後續可用「問題／回應／證據」三欄整理。'
    },
    {
      id: 'p1-task-b-purpose-persuade', page: 4, sourcePage: 'Data File p.4', task: 'B', point: '2',
      selector: taskB, phrase: 'help persuade her to grant our request',
      title: 'Task B · 目的在爭取批准', kind: 'B', type: 2,
      translation: '說服她批准拍攝要求。',
      explanation: '這是說服性電郵，不可把未批准的安排寫成已成定局；理由必須有卷內來源支持。',
      help: '分清 request、proposal 和 approval。'
    },
    {
      id: 'p1-task-b-qab-contract', page: 13, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-13 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write an email to the manager at The Peak Sky Deck using information from the B2 Data File and your notes.',
      title: 'Task B · 問答冊確認正式合約', kind: 'B', type: 2,
      translation: '用 B2 資料檔和筆記，寫電郵給 The Peak Sky Deck 經理。',
      explanation: '正式題面確認文類、讀者和兩類來源；不能只依賴 Anca Ma 的一封電郵。',
      help: 'Data File 和 notes 都要核對，具體證據留待後續階段。'
    },
    {
      id: 'p1-task-b-qab-word-limit', page: 13, sourcePage: 'Question-Answer Book p.3', task: 'B',
      selector: '#page-13 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write around 180 words.',
      title: 'Task B · 約 180 字', kind: 'B', type: 5,
      translation: '撰寫約 180 字。',
      explanation: '篇幅要容納對問題、顧慮和說服理由的完整回應；字數本身不寫進電郵。',
      help: '按對方問題排序，比堆砌資料更清楚。'
    },
    {
      id: 'p1-task-c-publicity-context', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'We also have to deal with all the negative publicity surrounding Mark Nelson over that incident with the photographer from Gossip Week.',
      title: 'Task C · 找出公關問題', kind: 'C', type: 3,
      translation: '要處理 Mark Nelson 與 Gossip Week 攝影師事件引起的負面宣傳。',
      explanation: '這句交代寫作原因；文章必須處理爭議，而不是一般介紹樂隊。',
      help: '先記「事件／指控／回應／類似事件」四個資料槽。'
    },
    {
      id: 'p1-task-c-genre', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'write a short article',
      title: 'Task C · 文類是短篇文章', kind: 'C', type: 3,
      translation: '撰寫一篇短篇文章。',
      explanation: '這不是私人電郵；文章要有清楚標題和連貫段落。',
      help: '文類決定組織，但不替代後面三項必寫內容。'
    },
    {
      id: 'p1-task-c-reader-hong-kong-fans', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'for the Hong Kong fans’ website',
      title: 'Task C · 讀者是香港粉絲', kind: 'C', type: 3,
      translation: '文章刊登於香港粉絲網站。',
      explanation: '讀者關心 Bubblegum 和事件真相；語氣應清楚、可信，而不是內部行政口吻。',
      help: '讀者是 fans，不是 Malcolm 或 Gossip Week 編輯。'
    },
    {
      id: 'p1-task-c-required-summary', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '1',
      selector: taskC, phrase: 'Start with a brief summary of the incident',
      title: 'Task C · 先簡述事件', kind: 'C', type: 3,
      translation: '開首先簡短概述事件。',
      explanation: 'brief 表示只交代必要人物、事件和爭議，不要抄整篇報道。',
      help: '摘要先保持中性，細節要等來源核實。'
    },
    {
      id: 'p1-task-c-required-respond-claims', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '2',
      selector: taskC, phrase: 'respond to what Gossip Week claims happened',
      title: 'Task C · 回應雜誌指控', kind: 'C', type: 3,
      translation: '回應 Gossip Week 對事件的說法。',
      explanation: '先準確辨認雜誌 claims，再用其他卷內來源回應；不可把指控當作已證實事實。',
      help: '下一步只定位 Gossip Week 文章。'
    },
    {
      id: 'p1-route-c-gossip-week', page: 9, sourcePage: 'Data File p.9', task: 'C', sourceJump: true,
      selector: '#page-9 .bubble-gossip > h2:first-of-type', phrase: 'Article from Gossip Week magazine',
      quote: 'Gossip Week claims → Data File page 9', routeLabel: '涉事雜誌的指控',
      title: '來源路線 · Task C Gossip Week', kind: 'hint', type: 5,
      translation: '已找到 Gossip Week 文章。',
      explanation: 'Stage 1 只確認這是「指控」來源，不提前揭示報道細節或判斷真偽。',
      help: '後續閱讀要把 claim 與其他證據分開。'
    },
    {
      id: 'p1-task-c-required-similar-incidents', page: 4, sourcePage: 'Data File p.4', task: 'C', point: '3',
      selector: taskC, phrase: 'Finish the article by briefly describing similar incidents that have happened to other celebrities.',
      title: 'Task C · 結尾加入其他類似事件', kind: 'C', type: 3,
      translation: '結尾簡述其他名人的類似事件。',
      explanation: '這是第三項明確內容要求；similar incidents 要以卷內資料為準，不能自行搜尋或杜撰。',
      help: '下一步只定位提供其他案例的新聞節目稿。'
    },
    {
      id: 'p1-route-c-news-transcript', page: 10, sourcePage: 'Data File p.10', task: 'C', sourceJump: true,
      selector: '#page-10 .bubble-transcript > h2', phrase: 'Extract of transcript of UK news programme A Closer Look at the Week’s News',
      quote: 'similar celebrity incidents → Data File page 10', routeLabel: '其他名人事件的新聞節目稿',
      title: '來源路線 · Task C 英國新聞稿', kind: 'hint', type: 5,
      translation: '已找到英國新聞節目逐字稿。',
      explanation: 'Stage 1 不抽取任何案例，只標記它是「similar incidents」的來源路線。',
      help: '實際案例和因果關係留待 Data File 階段核實。'
    },
    {
      id: 'p1-task-c-restriction-no-direct-quotes', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'please don’t quote directly',
      title: 'Task C · 不可直接引述', kind: 'C', type: 5,
      translation: '不要直接引述原話。',
      explanation: '這是重要限制：文章要轉述資料，不可大量保留引號和口語原句。',
      help: '先理解來源意思，再用中性語句 paraphrase。'
    },
    {
      id: 'p1-task-c-restriction-factual-tone', page: 4, sourcePage: 'Data File p.4', task: 'C',
      selector: taskC, phrase: 'We want this article to be factual, not “he said, she said”.',
      title: 'Task C · 文章必須以事實為主', kind: 'C', type: 5,
      translation: '文章要 factual，不要變成各說各話。',
      explanation: '要整合可核實事件，而不是把互相衝突的說法逐句並列。指控、回應和已證實事實必須分清。',
      help: 'factual 不等於武斷；沒有證實的內容仍要標明來源或保留。'
    },
    {
      id: 'p1-task-c-qab-contract', page: 15, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-15 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write a short article about the incident involving Mark Nelson for the Hong Kong fans’ website using information from the B2 Data File.',
      title: 'Task C · 問答冊確認正式合約', kind: 'C', type: 3,
      translation: '用 B2 資料檔，為香港粉絲網站撰寫 Mark Nelson 事件短文。',
      explanation: '正式題面確認文類、主題、讀者和主要來源；Task C 沒有在題面要求使用 notes。',
      help: '來源限制不要改寫成文章正文。'
    },
    {
      id: 'p1-task-c-qab-word-limit', page: 15, sourcePage: 'Question-Answer Book p.5', task: 'C',
      selector: '#page-15 .bubble-answer .bilingual p[lang="en"]', phrase: 'Write around 200 words.',
      title: 'Task C · 約 200 字', kind: 'C', type: 5,
      translation: '撰寫約 200 字。',
      explanation: '篇幅要容納事件摘要、對 claims 的回應和其他案例，同時保持 factual 並避免直接引述。',
      help: '三個內容部分各自成段，較容易控制篇幅。'
    },
    {
      id: 'p1-letter-signature-malcolm', page: 4, sourcePage: 'Data File p.4',
      selector: `${letterBody} .bilingual:nth-of-type(6) p[lang="en"]`, phrase: 'Malcolm',
      title: '署名再次確認指示者', kind: 'noise', type: 6,
      translation: '署名：Malcolm。',
      explanation: '署名確認工作電郵由 Malcolm 發出；它不是三項成品的內容。',
      help: '不要把上司署名複製到你的答案。'
    },
    {
      id: 'p1-stage-complete', page: 4, sourcePage: 'Stage 1 completion',
      selector: '#page-4 .bubble-email > h2:first-of-type', phrase: 'Email from Malcolm Parker to Starsky Chung',
      title: 'Stage 1 完成 · 三項任務合約已建立', kind: 'complete', type: 5, final: true,
      translation: '已確認寫作者、讀者、文類、必須內容、指定來源、限制及不可誤用的語句。',
      explanation: '下一階段才會分類 Data File。現在不會顯示或實作 Data Categorization、Podcast、Data File 閱讀或 Writing。',
      help: '完成後可用步驟或書籤回看；返回較早步驟時，較後標記會隱藏。'
    }
  ];

  const ids = new Set();
  for (const step of steps) {
    if (!step.id || ids.has(step.id)) throw new Error(`Invalid or duplicate 2015 Stage 1 step ID: ${step.id}`);
    ids.add(step.id);
  }

  window.EDMUND_2015_B2_CURATION = Object.freeze({
    version: '2015-b2-part1-v3',
    storageKey: 'edmund-paper3-2015-b2-super-curation-v1',
    stages: Object.freeze([
      {id: 'instruction', label: '任務指示', enabled: true},
      {id: 'categorize', label: '資料分類', enabled: true},
      {id: 'podcast', label: '聆聽錄音', enabled: true},
      {id: 'data', label: '逐句取證', enabled: true},
      {id: 'writing', label: '三篇寫作', enabled: true}
    ]),
    steps: Object.freeze(steps.map(step => Object.freeze(step)))
  });
})();
