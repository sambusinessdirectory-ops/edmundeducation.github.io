(() => {
  'use strict';

  const situation = '#page-2 .situation-box';
  const letter = '#page-4 .email-window';
  const page = number => `#page-${number} .recreated-page`;
  const s = (id, sourcePage, selector, phrase, title, kind, translation, explanation, extra = {}) => ({
    id, sourcePage, selector, phrase, title, kind, translation, explanation, ...extra
  });
  const visit = (id, sourcePage, selector, phrase, title, routeLabel, routeFrom, task) => s(
    id, sourcePage, selector, phrase, title, 'hint', `已找到${routeLabel}。`,
    '只確認文件位置和標題；Stage 1 不會抽取、標示或預先解釋文件內的證據。',
    {task, sourceJump:true, routeLabel, routeFrom, quote:`${routeLabel} → ${sourcePage}`, persistent:true}
  );
  const back = (id, sourcePage, selector, phrase, title, task) => s(
    id, sourcePage, selector, phrase, title, 'hint', '返回 Casey 的工作指示。',
    '來源位置已確認。沿原來的電郵次序繼續閱讀，不把尚未分析的來源內容帶回 Stage 1。',
    {task, routeReturn:true}
  );

  const steps = [
    s('situation-writer-marty-poon','Data File p.2',situation,'Marty Poon','先確認寫作者身分','hint','你是 Marty Poon。','三項成品都由 Marty 完成。這項身分控制語氣和署名，但不是可以直接搬入正文的資料。',{quote:'You are Marty Poon.',persistent:true}),
    s('situation-employer-asia-life','Data File p.2',situation,'You work for a magazine called Asia Life','確定工作機構','hint','你在 Asia Life 雜誌工作。','這是工作背景；各成品的真正讀者、文類和目的仍須由工作電郵及問答冊確認。',{persistent:true}),
    s('situation-role-assistant-editor','Data File p.2',situation,'assistant to Casey Wong, the editor','確定職位與上司','hint','你是編輯 Casey Wong 的助理。','Casey 有權交辦工作。assistant 只是身分背景，不是三項成品都要自我介紹的內容。',{persistent:true}),
    s('situation-podcast-title','Data File p.2',situation,'Travel Report','辨認 Podcast 名稱','hint','錄音節目名為 Travel Report。','錄音是正式來源；Stage 1 只建立來源路線，不展示或推斷錄音答案。',{persistent:true}),
    s('situation-podcast-speakers','Data File p.2',situation,'Adrian Lim and Kelly Johnson','辨認 Podcast 講者','hint','節目由 Adrian Lim 和 Kelly Johnson 對談。','姓名只協助辨認錄音來源，不等於成品必寫內容。'),
    s('situation-five-minute-preview','Data File p.2',situation,'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File for Part B1 and the Question-Answer Book and the Data File for Part B2.','五分鐘是考試程序','noise','錄音播放前有五分鐘閱讀 B1、B2 問答冊及資料檔。','這句管理考試流程，沒有提供 Task A、B 或 C 的正文內容。',{persistent:true}),
    s('situation-choose-one-part','Data File p.2',situation,'choose to do the tasks in either Part B1 or Part B2','分卷選擇不是作文內容','noise','必須選擇 B1 或 B2。','選定 B1 後遵守即可，不應把這條規則寫入成品。',{persistent:true}),
    s('situation-do-not-attempt-both','Data File p.2',situation,'Do NOT attempt both Parts B1 and B2.','禁止同時作答兩部','noise','不要同時作答 B1 和 B2。','大寫 NOT 加強限制，但沒有新增寫作內容。',{persistent:true}),
    s('situation-follow-qab-recording','Data File p.2',situation,'following the instructions in the Question-Answer Book that you choose and on the recording','兩處正式指示都要遵守','hint','須按所選問答冊及錄音中的指示完成工作。','只讀 Casey 的電郵並不足夠；問答冊和錄音也會控制作答。',{persistent:true}),
    s('situation-closed-source-set','Data File p.2',situation,'all the information you need in the Question-Answer Book and Data File that you choose and on the recording','建立封閉來源範圍','hint','所需資料都在所選問答冊、資料檔和錄音。','不能以卷外常識補寫卷內沒有的資料。',{persistent:true}),
    s('situation-note-sheet-page-three','Data File p.2',situation,'page 3 of the Data File','找到錄音筆記頁','hint','聆聽時可在資料檔第 3 頁記筆記。','這是來源路線；Stage 1 只確認位置，不填入錄音答案。',{quote:'As you listen you can make notes on page 3 of the Data File.',persistent:true}),
    visit('route-general-podcast-notes-visit','Data File p.3',page(3),'Travel Report','來源路線 · Travel Report 筆記頁','《Travel Report》錄音筆記頁','situation-note-sheet-page-three'),
    back('route-general-podcast-notes-return','Data File p.2',situation,'As you listen you can make notes on page 3 of the Data File.','返回情境文件'),
    s('situation-five-minute-start','Data File p.2',situation,'You will have five minutes to familiarize yourself with the Part B Question-Answer Book and the Data File.','重複程序仍不是內容','noise','你將有五分鐘熟習 Part B 問答冊和資料檔。','這句再次標示考試程序，不屬任何成品的內容要求。',{persistent:true}),

    s('letter-heading-casey-to-marty','Data File p.4',page(4),'Email from Casey Wong to Marty Poon','定位 Casey 的工作電郵','hint','Casey Wong 寄給 Marty Poon 的電郵。','這是三項任務要求的主文件；標題本身不是可抄入成品的內容。',{persistent:true}),
    s('letter-to-marty','Data File p.4',letter,'To: Marty Poon','確認工作電郵收件人','hint','收件人是 Marty Poon。','Marty 是執行者，不是三項成品的共同最終讀者。'),
    s('letter-from-casey','Data File p.4',letter,'From: Casey Wong','再次確認指示者','hint','寄件人是 Casey Wong。','Casey 的話界定必做工作，但不會自動成為可寫入正文的事實。'),
    s('letter-sent-date','Data File p.4',letter,'Sent: 13 April, 2013','寄件日期只供定位','noise','寄件日期是 2013 年 4 月 13 日。','日期協助辨認文件；三項成品均沒有要求重述它。',{persistent:true}),
    s('letter-subject-things-to-do','Data File p.4',letter,'Subject: Things to do','主旨提示多項工作','hint','主旨是 Things to do。','內部主旨只提示下文有三項工作，不能沿用作成品標題。'),
    s('letter-greeting-dear-marty','Data File p.4',letter,'Dear Marty,','內部稱呼不沿用','noise','親愛的 Marty：','這是 Casey 對 Marty 的內部稱呼；三項成品有各自讀者。',{persistent:true}),
    s('letter-theme-unusual-travel','Data File p.4',letter,'Unusual Travel and Tourism','建立今期主題','hint','下期雜誌其中一個題目是「非一般旅遊」。','這是三項工作的共同背景；各任務仍有不同成品和讀者。',{persistent:true}),
    s('letter-three-things','Data File p.4',letter,'There are three things I’d like you to do','建立 Task A、B、C 分支','hint','Casey 要 Marty 完成三項工作。','以下依次對應 Task A（原題 Task 5）、Task B（Task 6）和 Task C（Task 7）。',{persistent:true}),

    s('task-a-heading-fact-file','Data File p.4',letter,'Fact file','Task A · 文類','A','第一項成品是 fact file。','正式答題位置是 Task 5 的 Fun Holiday Fact File；不是電郵或文章。',{task:'A',persistent:true}),
    s('task-a-publication-position','Data File p.4',letter,'at the beginning of the next issue','Task A · 刊登位置','A','Fact file 會放在下期雜誌開首。','這是發布情境和讀者線索；讀者是 Asia Life 雜誌讀者。',{task:'A'}),
    s('task-a-complete-information','Data File p.4',letter,'finish the rest of the information in the fact file','Task A · 必做內容 1：完成缺漏資料','A','完成 fact file 餘下資料。','finish the rest 表示問答冊已有框架和部分答案；必須填補缺漏，不可另寫一篇文章。',{task:'A',point:'1',persistent:true}),
    s('task-a-source-podcast','Data File p.4',letter,'notes from the ‘Travel Report’ podcast','Task A · 指向 Podcast 筆記','hint','查閱 Travel Report podcast 筆記。','Look at 是取材路線，不是可直接抄入 fact file 的內容。',{task:'A',persistent:true}),
    visit('route-task-a-podcast-visit','Data File p.3',page(3),'Travel Report','來源路線 · Task A Podcast','《Travel Report》錄音筆記頁','task-a-source-podcast','A'),
    back('route-task-a-podcast-return','Data File p.4',letter,'notes from the ‘Travel Report’ podcast','返回 Task A · Podcast 提示','A'),
    s('task-a-source-wto','Data File p.4',letter,'statistics from the World Travel Organisation','Task A · 指向 WTO 統計','hint','查閱 World Travel Organisation 統計。','來源名稱不是答案；Stage 2–4 才會分類和讀取證據。',{task:'A',persistent:true}),
    visit('route-task-a-wto-visit','Data File p.5',page(5),'Travel statistics from the World Travel Organisation','來源路線 · Task A WTO 統計','World Travel Organisation 統計','task-a-source-wto','A'),
    back('route-task-a-wto-return','Data File p.4',letter,'statistics from the World Travel Organisation','返回 Task A · WTO 提示','A'),
    s('task-a-source-airport-committee','Data File p.4',letter,'press conference excerpt from the International Airport Committee','Task A · 指向機場委員會記者會','hint','查閱 International Airport Committee 記者會節錄。','這是機場部分的來源路線，不會在 Stage 1 展示排名。',{task:'A',persistent:true}),
    visit('route-task-a-airport-visit','Data File p.7',page(7),'International Airport Committee','來源路線 · Task A 機場委員會','International Airport Committee 記者會','task-a-source-airport-committee','A'),
    back('route-task-a-airport-return','Data File p.4',letter,'press conference excerpt from the International Airport Committee','返回 Task A · 機場委員會提示','A'),
    s('task-a-source-travel-bloggers','Data File p.4',letter,'Travel Bloggers webpage','Task A · 指向旅遊網誌','hint','查閱 Travel Bloggers 網頁。','來源提示不等於 fact file 可直接使用的內容。',{task:'A',persistent:true}),
    visit('route-task-a-bloggers-visit','Data File p.7',page(7),'Travel bloggers webpage','來源路線 · Task A 旅遊網誌','Travel Bloggers 網頁','task-a-source-travel-bloggers','A'),
    back('route-task-a-bloggers-return','Data File p.4',letter,'Travel Bloggers webpage','返回 Task A · 旅遊網誌提示','A'),
    s('task-a-suitable-headings','Data File p.4',letter,'give each section a suitable heading','Task A · 必做內容 2：每部分有標題','A','每個部分都要有合適標題。','each section 表示每一欄都要命名；不是只寫一個總標題。',{task:'A',point:'2',persistent:true}),

    s('task-b-heading-email-plaza','Data File p.4',letter,'Email to Plaza Hotel','Task B · 文類與機構','B','第二項成品是寄給 Plaza Hotel 的電郵。','不是廣告重寫或內部備忘；正式答題頁確認收件人 Kim Ross。',{task:'B',persistent:true}),
    s('task-b-reader-kim-ross','Data File p.4',letter,'Kim Ross at the Plaza Hotel','Task B · 讀者','B','直接讀者是 Plaza Hotel 的 Kim Ross。','語氣應是商務而清楚；Casey 不是這封成品電郵的收件人。',{task:'B',persistent:true}),
    s('task-b-advert-problems','Data File p.4',letter,'there are some problems with it','Task B · 問題背景','B','Kim 的廣告有一些問題。','這句只建立修訂需要；具體問題須由指定文件核實。',{task:'B'}),
    s('task-b-email-needed-changes','Data File p.4',letter,'email him and tell him what he needs to change in the advertisement','Task B · 必做內容 1：說明修改','B','電郵告訴 Kim 廣告需要修改甚麼。','tell him what he needs to change 要具體列出修訂，不能只說「有問題」。',{task:'B',point:'1',persistent:true}),
    s('task-b-source-sales-minutes','Data File p.4',letter,'minutes from the last sales meeting','Task B · 指向銷售會議紀錄','hint','先查閱上次銷售會議紀錄。','來源提供規格，但 Stage 1 不提前揭示任何數值或答案。',{task:'B',persistent:true}),
    visit('route-task-b-minutes-visit','Data File p.8',page(8),'Minutes from sales meeting','來源路線 · Task B 會議紀錄','銷售會議紀錄','task-b-source-sales-minutes','B'),
    back('route-task-b-minutes-return','Data File p.4',letter,'minutes from the last sales meeting','返回 Task B · 會議紀錄提示','B'),
    s('task-b-source-advert-notes','Data File p.4',letter,'copy of the advertisement — the sales team has made some notes on it','Task B · 指向廣告及批註','hint','查閱廣告副本和銷售組批註。','批註是另一份來源；現在只建立路線，不解讀修改答案。',{task:'B',persistent:true}),
    visit('route-task-b-advert-visit','Data File p.9',page(9),'Advertisement for the next issue from the Plaza Hotel','來源路線 · Task B 廣告批註','Plaza Hotel 廣告及銷售組批註','task-b-source-advert-notes','B'),
    back('route-task-b-advert-return','Data File p.4',letter,'copy of the advertisement — the sales team has made some notes on it','返回 Task B · 廣告批註提示','B'),
    s('task-b-remind-deadline','Data File p.4',letter,'Remind him about the submission deadline','Task B · 必做內容 2：截稿日期','B','提醒 Kim 截稿日期。','Remind 是必做要求；確實日期必須由來源核實。',{task:'B',point:'2',persistent:true}),
    s('task-b-remind-first-payment','Data File p.4',letter,'the first payment date','Task B · 必做內容 3：首次付款日期','B','提醒 Kim 首次付款日期。','first 限定要寫第一次付款，而不是籠統說明付款。實際日期留待來源閱讀。',{task:'B',point:'3',persistent:true}),

    s('task-c-heading-feature-article','Data File p.4',letter,'Short feature article','Task C · 文類','C','第三項成品是短篇 feature article。','成品刊於 Asia Life 雜誌，不是電郵、fact file 或報告。',{task:'C',persistent:true}),
    s('task-c-purpose-introduce','Data File p.4',letter,'introduce unusual hotels','Task C · 目的 1：介紹','C','文章要介紹特色酒店。','introduce 要讓雜誌讀者理解主題；不是只列名稱。',{task:'C',persistent:true}),
    s('task-c-purpose-encourage','Data File p.4',letter,'encourage people to try them','Task C · 目的 2：鼓勵','C','文章也要鼓勵讀者嘗試入住。','encourage 決定文章需要具吸引力和說服力。',{task:'C',persistent:true}),
    s('task-c-suitable-title','Data File p.4',letter,'A suitable title for the article','Task C · 必寫內容 1：合適標題','C','文章要有合適標題。','標題必須對準特色酒店及文章目的。',{task:'C',point:'1',persistent:true}),
    s('task-c-title-qualification','Data File p.4',letter,'don’t just call it ‘Unusual Hotels’','Task C · 重要限制：不能只用指定字樣','C','不能只把標題寫成 Unusual Hotels。','括號是明確限制，不是隨意建議；標題須更有吸引力。',{task:'C',persistent:true}),
    s('task-c-interesting-opening','Data File p.4',letter,'an interesting opening','Task C · 必寫內容 2：有趣開首','C','文章要有有趣的開首。','opening 是文章結構要求，不是來源內容點。',{task:'C',point:'2',persistent:true}),
    s('task-c-interesting-closing','Data File p.4',letter,'closing','Task C · 必寫內容 3：結尾','C','文章也要有有趣的結尾。','and closing 把結尾納入同一項結構要求，不能只做開首。',{task:'C',point:'3',persistent:true}),
    s('task-c-three-types','Data File p.4',letter,'three types of unusual hotels','Task C · 必寫內容 4：三類酒店','C','描述三類特色酒店。','three 是精確數量；不可只寫一兩類。',{task:'C',point:'4',persistent:true}),
    s('task-c-where','Data File p.4',letter,'where they are','Task C · 必寫內容 5：地點','C','說明它們在哪裏。','where 要為所選酒店類型交代地點。',{task:'C',point:'5',persistent:true}),
    s('task-c-why-like-staying','Data File p.4',letter,'why people like staying in them','Task C · 必寫內容 6：受歡迎原因','C','解釋人們為何喜歡入住。','why 要有原因，不能只說「很有趣」。',{task:'C',point:'6',persistent:true}),
    s('task-c-source-beacon','Data File p.4',letter,'webpage for the Beacon Hotel','Task C · 指向 Beacon Hotel 網頁','hint','查閱 Beacon Hotel 網頁。','這是文章來源路線；Stage 1 不抽取酒店細節。',{task:'C',persistent:true}),
    visit('route-task-c-beacon-visit','Data File p.6',page(6),'Beacon Hotel','來源路線 · Task C Beacon Hotel','Beacon Hotel 網頁','task-c-source-beacon','C'),
    back('route-task-c-beacon-return','Data File p.4',letter,'webpage for the Beacon Hotel','返回 Task C · Beacon Hotel 提示','C'),
    s('task-c-source-bloggers','Data File p.4',letter,'travel bloggers webpage','Task C · 指向旅遊網誌','hint','查閱 Travel Bloggers 網頁。','同一來源可支援不同任務，但此時不展示其證據。',{task:'C',persistent:true}),
    visit('route-task-c-bloggers-visit','Data File p.7',page(7),'Travel bloggers webpage','來源路線 · Task C 旅遊網誌','Travel Bloggers 網頁','task-c-source-bloggers','C'),
    back('route-task-c-bloggers-return','Data File p.4',letter,'travel bloggers webpage','返回 Task C · 旅遊網誌提示','C'),
    s('task-c-source-adverts','Data File p.4',letter,'travel adverts which might help','Task C · 指向旅遊廣告','hint','查閱可能有幫助的旅遊廣告。','might help 表示來源建議；不是保證每一則廣告都必須使用。',{task:'C',persistent:true}),
    visit('route-task-c-adverts-visit','Data File p.5',page(5),'Advertisements from holiday companies','來源路線 · Task C 旅遊廣告','旅遊廣告','task-c-source-adverts','C'),
    back('route-task-c-adverts-return','Data File p.4',letter,'travel adverts which might help','返回 Task C · 旅遊廣告提示','C'),
    s('task-c-source-podcast','Data File p.4',letter,'notes from the ‘Travel Report’ podcast too','Task C · Podcast 筆記也要查閱','hint','也要查閱 Travel Report podcast 筆記。','Remember 和 too 強調錄音筆記不能漏掉；它仍是來源路線，不是答案。',{task:'C',persistent:true}),
    visit('route-task-c-podcast-visit','Data File p.3',page(3),'Travel Report','來源路線 · Task C Podcast','《Travel Report》錄音筆記頁','task-c-source-podcast','C'),
    back('route-task-c-podcast-return','Data File p.4',letter,'notes from the ‘Travel Report’ podcast too','返回 Task C · Podcast 提示','C'),

    s('letter-closing-let-me-know','Data File p.4',letter,'Let me know when you’re done.','工作結語不取材','noise','完成後通知 Casey。','這是內部工作流程，沒有新增三項成品的內容。',{persistent:true}),
    s('letter-signature-casey','Data File p.4','#page-4 .email-content .bilingual:last-child','Casey','署名確認指示者','noise','Casey。','署名確認工作電郵由 Casey 發出；不是三項成品可照抄的署名。',{persistent:true}),

    s('qab-task-a-confirm','Question-Answer Book p.1',page(10),'Complete the Fun Holiday Fact File','問答冊核對 · Task A 成品','A','完成 Fun Holiday Fact File。','問答冊確認 Task A 的正式成品和答題框架。',{task:'A',persistent:true}),
    s('qab-task-a-sources-headings','Question-Answer Book p.1',page(10),'using information from the B1 Data File and your notes. Remember to give each section a heading.','問答冊核對 · Task A 來源與標題','A','使用 B1 資料檔和筆記；每部分要有標題。','這是正式作答限制，與 Casey 電郵互相印證。',{task:'A',persistent:true}),
    s('qab-task-b-confirm','Question-Answer Book p.2',page(11),'Write an email to Kim Ross using information from the B1 Data File.','問答冊核對 · Task B 文類、讀者與來源','B','寫電郵給 Kim Ross，使用 B1 資料檔。','問答冊排除其他收件人或文類。',{task:'B',persistent:true}),
    s('qab-task-b-word-count','Question-Answer Book p.2',page(11),'Write around 120 words.','問答冊核對 · Task B 字數','B','約 120 字。','around 表示目標長度，而不是必須剛好 120 字。',{task:'B',persistent:true}),
    s('qab-task-c-confirm','Question-Answer Book p.3',page(12),'Write a short feature article for the magazine about unusual hotels using information from the B1 Data File and your notes.','問答冊核對 · Task C 文類、讀者、主題與來源','C','為雜誌寫特色酒店短篇專題文章，使用 B1 資料檔和筆記。','問答冊確認發布對象、主題和封閉來源。',{task:'C',persistent:true}),
    s('qab-task-c-word-count','Question-Answer Book p.3',page(12),'Write around 150 words.','問答冊核對 · Task C 字數','C','約 150 字。','around 表示目標長度，不是要逐字湊成 150。',{task:'C',persistent:true}),
    s('stage-1-complete','Stage 1 review',letter,'','Stage 1 完成 · 三項任務合約已建立','hint','已完成 2013 B1 指示文件分析。','已確認 Marty 的身分、三項成品的文類與讀者、必寫內容、重要限制，以及全部指定來源路線。Stage 2–5 仍未開放，沒有展示分類、錄音答案、資料證據或寫作答案。',{final:true,quote:'Stage 1 complete · Casey’s task contract reviewed',points:['Task A：完成 Fun Holiday Fact File，並為每部分加標題','Task B：電郵 Kim Ross，說明廣告修改並提醒兩個日期','Task C：為雜誌撰寫約 150 字的特色酒店短篇專題文章']})
  ];

  window.EDMUND_2013_B1_CURATION = Object.freeze({
    lessonId:'2013-b1-super-curation-stage1',
    version:'2013-b1-stage1-v1.0.1',
    storageKey:'edmund.paper3.2013-b1.super-curation.stage1.v1',
    stages:[
      {id:'instruction',label:'任務指示',enabled:true},
      {id:'categorization',label:'資料分類',enabled:false},
      {id:'podcast',label:'聆聽錄音',enabled:false},
      {id:'data-file',label:'逐句取證',enabled:false},
      {id:'writing',label:'三篇寫作',enabled:false}
    ],
    taskMeta:{
      A:{label:'Fun Holiday Fact File',original:'Task 5'},
      B:{label:'Email to Kim Ross',original:'Task 6'},
      C:{label:'Short feature article',original:'Task 7'}
    },
    steps
  });
})();
