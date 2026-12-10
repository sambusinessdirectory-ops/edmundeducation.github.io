(() => {
  'use strict';

  const situation = '#page-2 .situation-box';
  const letter = '#page-4 .dragon-combined > .email-window';
  const taskA = `${letter} .email-content .bilingual:nth-of-type(3) p[lang="en"]`;
  const taskB = `${letter} .email-content .bilingual:nth-of-type(4) p[lang="en"]`;
  const taskC = `${letter} .email-content .bilingual:nth-of-type(5) p[lang="en"]`;
  const page = number => `#page-${number} .recreated-page`;
  const s = (id, sourcePage, selector, phrase, title, kind, translation, explanation, extra = {}) => ({
    id, sourcePage, selector, phrase, title, kind, translation, explanation, persistent:true, ...extra
  });
  const route = (id, sourcePage, selector, phrase, title, routeLabel, task) => s(
    id, sourcePage, selector, phrase, title, 'hint', `已找到${routeLabel}。`,
    '只確認文件位置和標題；Stage 1 不會抽取、標示或預先解釋文件內的證據。',
    {task, sourceJump:true, routeLabel, quote:`${routeLabel} → ${sourcePage}`}
  );

  // Every phrase is copied from the reconstructed 2017 B1 paper. Route steps
  // stop at headings or the blank note sheet, preserving the Stage 2–5 boundary.
  const steps = [
    s('p1-situation-writer-gehry-zhang','Data File p.2',situation,'You are Gehry Zhang','先確認寫作者身分','hint','你是 Gehry Zhang。','三項成品都由 Gehry 撰寫。這是角色身分，不是可直接搬進成品的內容。'),
    s('p1-situation-employer-dpp','Data File p.2',situation,'you work for a property developer called Dragon Peak Properties (DPP)','確認代表 DPP','hint','你任職於地產發展商 Dragon Peak Properties（DPP）。','Gehry 代表 DPP 工作；這控制立場，但不代表每篇都要先介紹公司。'),
    s('p1-situation-boss-norman-kwok','Data File p.2',situation,'Your boss is Norman Kwok, a publicity and marketing manager.','辨認上司與指示權限','hint','你的上司是宣傳及市場推廣經理 Norman Kwok。','Norman 是第 4 頁工作電郵的作者；後面的要求是正式工作指示。'),
    s('p1-situation-jade-islands-completed','Data File p.2',situation,'the Jade Islands, which have recently been completed','鎖定 B1 項目範圍','hint','Jade Islands 最近已經落成。','B1 三項任務處理 Jade Islands；不要混入仍在規劃的 Golden Flower Island。'),
    s('p1-situation-recording-business-matters','Data File p.2',situation,'a radio panel show called Business Matters','辨認錄音節目','hint','錄音節目名為 Business Matters。','Stage 1 只建立錄音來源，不會展示或推斷任何錄音答案。'),
    s('p1-situation-recording-speakers','Data File p.2',situation,'Appearing on the show are Norman Kwok and Ann Lam from the environmental group Green Treasure.','辨認錄音講者','hint','節目嘉賓是 Norman Kwok 及 Green Treasure 的 Ann Lam。','先記錄講者和機構，日後才判斷各項觀點的來源。'),
    s('p1-situation-five-minute-preview-not-content','Data File p.2',situation,'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File to familiarise yourself with the situation and the tasks.','五分鐘是考試程序','noise','錄音前有五分鐘閱讀問答冊和資料檔。','這句管理考試流程，不是 Task A、B 或 C 的正文內容。'),
    s('p1-situation-follow-qab-and-recording','Data File p.2',situation,'Complete the tasks by following the instructions in the Question-Answer Book and on the recording.','兩處正式指示都要遵守','hint','按問答冊及錄音指示完成任務。','只讀 Norman 的電郵並不足夠；Question-Answer Book 和錄音也控制作答。'),
    s('p1-situation-source-inventory','Data File p.2',situation,'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.','建立封閉來源範圍','hint','所需資料分布在問答冊、資料檔及錄音。','不能用卷外常識補寫卷內沒有的事實。'),
    s('p1-situation-note-sheet-page-three','Data File p.2',situation,'As you listen, you can make notes on page 3 of the Data File.','找到錄音筆記頁','hint','聆聽時可在資料檔第 3 頁記筆記。','這是來源路線；Stage 1 只確認位置，不填入錄音答案。'),
    route('p1-route-global-business-matters-note-sheet','Data File p.3',page(3),'Listening note-taking sheet for the radio panel show Business Matters','來源路線 · Business Matters 筆記表','空白 Business Matters 筆記表'),
    s('p1-situation-five-minute-start-not-content','Data File p.2',situation,'You now have five minutes to familiarise yourself with the Question-Answer Book and the Data File.','重複程序仍不是內容','noise','現在有五分鐘熟悉問答冊與資料檔。','這句再次提醒閱讀程序，不屬任何一項寫作內容。'),

    s('p1-letter-heading-norman-to-gehry','Data File p.4',page(4),'Email from Norman Kwok to Gehry Zhang, 8 April','定位三項工作指示電郵','hint','Norman Kwok 在 4 月 8 日寄給 Gehry Zhang 的電郵。','這是 Stage 1 的核心任務指示文件；同頁工程報告是另一份來源。'),
    s('p1-letter-recipient-gehry','Data File p.4',letter,'To: Gehry Zhang','確認工作電郵收件人','hint','收件人是 Gehry Zhang。','Gehry 是執行者，不是三項成品的共同最終讀者。'),
    s('p1-letter-writer-norman','Data File p.4',letter,'From: Norman Kwok','確認工作電郵作者','hint','寄件人是 Norman Kwok。','Norman 的話界定必做工作，但不會自動成為可寫入正文的證據。'),
    s('p1-letter-date-2017-04-08','Data File p.4',letter,'Sent: Sat 8 April 9:05AM','寄件日期只供定位','noise','寄件日期是 2017 年 4 月 8 日上午 9:05。','這是指示電郵的時間，不是 Home Viewing Day 日期。'),
    s('p1-letter-subject-things-for-you-to-do','Data File p.4',letter,'Subject: Things for you to do','主旨提示多項工作','hint','主旨是 Things for you to do。','內部主旨只提示下文有三項工作，不能沿用作成品標題。'),
    s('p1-letter-greeting-not-content','Data File p.4',letter,'Hi Gehry','內部稱呼不沿用','noise','Gehry 你好。','這是 Norman 對 Gehry 的內部稱呼；三項成品各有自己的讀者。'),
    s('p1-letter-three-writing-assignments','Data File p.4',letter,'I need you to write the following things for me.','建立 Task A、B、C 分支','hint','Norman 要 Gehry 完成以下寫作工作。','First、Second、Finally 依次對應 Task A（Task 5）、Task B（Task 6）和 Task C（Task 7）。'),

    s('p1-task-a-genre-sales-brochure','Data File p.4',taskA,'write a new sales brochure','Task A · 文類','A','撰寫新的 sales brochure。','成品是銷售冊，不是一般文章、電郵或報告。',{task:'A'}),
    s('p1-task-a-topic-jade-islands','Data File p.4',taskA,'for the Jade Islands','Task A · 主題','A','銷售冊介紹 Jade Islands。','Task A 只處理 Jade Islands，不應加入 Golden Flower Island。',{task:'A'}),
    s('p1-task-a-reader-customers','Data File p.4',taskA,'for customers','Task A · 讀者','A','銷售冊讀者是 customers。','內容須清楚而具推廣作用，但所有賣點仍要有卷內來源支持。',{task:'A'}),
    s('p1-task-a-section-headings-provided','Data File p.4',taskA,'I have provided you with the headings for each section.','Task A · 使用已給小標題','A','各部分的小標題已經提供。','必須跟隨 QAB 模板，不應另造結構取代它們。',{task:'A',point:'1'}),
    s('p1-task-a-facts-answers-write-questions','Data File p.4',taskA,'For the Facts and Figures section, I’ve given you the answers, you write the questions.','Task A · 按答案寫問題','A','Facts and Figures 已給答案，要寫出對應問題。','不能只重抄 8 km²、6,000 和 4 years；格式要求是寫問題。',{task:'A',point:'2'}),
    s('p1-task-a-source-graphics','Data File p.4',taskA,'Look at the graphics I sent you yesterday','Task A · 指向 graphics','hint','查看 Norman 昨天寄出的 graphics。','這是一條來源路線，不是可直接抄入銷售冊的句子。',{task:'A'}),
    route('p1-route-task-a-graphics-email','Data File p.5',page(5),'Email from Norman Kwok to Gehry Zhang, 7 April','來源路線 · Task A graphics 電郵','graphics 電郵', 'A'),
    route('p1-route-task-a-graphics-continuation','Data File p.6',page(6),'Graphics attached to Norman Kwok’s email (cont.)','來源路線 · Task A graphics 續頁','graphics 續頁', 'A'),
    s('p1-task-a-source-residents-positive-comments','Data File p.4',taskA,'the positive comments made by the residents’ concern group about living there','Task A · 只找居民正面評語','hint','查看居民關注組對居住環境的正面評語。','同一封居民電郵也有投訴；Task A 只取正面評語，Stage 1 不先揭示內容。',{task:'A'}),
    route('p1-route-task-a-residents-email','Data File p.9',page(9),'Email from the Jade Islands Residents’ Concern Group, 3 April','來源路線 · Task A 居民電郵','居民關注組電郵', 'A'),
    s('p1-task-a-source-radio','Data File p.4',taskA,'I talked about the Jade Islands on the radio this week so you could have a listen to that.','Task A · 錄音也是來源','hint','Norman 本週在電台談過 Jade Islands。','真正的錄音內容留待 Stage 3；Stage 1 只建立路線。',{task:'A'}),
    route('p1-route-task-a-business-matters-note-sheet','Data File p.3',page(3),'Listening note-taking sheet for the radio panel show Business Matters','來源路線 · Task A 錄音筆記','Task A 錄音筆記表', 'A'),
    s('p1-task-a-qab-contract','Question-Answer Book p.1',page(10),'Complete the sales brochure below using information from the B1 Data File and your notes.','問答冊核對 · Task A 合約','A','使用 B1 Data File 及筆記，完成已給的銷售冊。','QAB 確認文類、模板及 Data File＋notes 的來源組合。',{task:'A'}),

    s('p1-task-b-winners-confirmed','Data File p.4',taskB,'we have now chosen the winners of the Jade Islands Home Viewing Day competition.','Task B · 得獎者已選出','B','Home Viewing Day 比賽得獎者已經選出。','Task B 是通知得獎者，不是評選、招募或邀請參賽。',{task:'B'}),
    s('p1-task-b-genre-reader-email-winners','Data File p.4',taskB,'Write them an email','Task B · 文類與讀者','B','寫電郵給已選出的得獎者。','them 回指 winners；Norman 不是這封成品電郵的收件人。',{task:'B'}),
    s('p1-task-b-purpose-tell-won','Data File p.4',taskB,'telling them they’ve won.','Task B · 通知勝出','B','明確告訴收件人他們已勝出。','這是電郵的首要目的，不能只列活動安排。',{task:'B',point:'1'}),
    s('p1-task-b-required-date','Data File p.4',taskB,'the date','Task B · 活動日期','B','交代 Home Viewing Day 日期。','確實日期要由後續來源核實，Stage 1 不先提供答案。',{task:'B',point:'2'}),
    s('p1-task-b-required-pickup-place','Data File p.4',taskB,'where','Task B · 接載地點','B','交代在哪裏接載。','where 是獨立要求，不能只寫時間。',{task:'B',point:'3'}),
    s('p1-task-b-required-pickup-time','Data File p.4',taskB,'when they will be picked up','Task B · 接載時間','B','交代何時接載。','出發接載時間和回程送抵時間是兩個不同要求。',{task:'B',point:'4'}),
    s('p1-task-b-required-schedule-briefly','Data File p.4',taskB,'Briefly tell them the schedule for the day','Task B · 簡述當日流程','B','簡要交代當日行程。','Briefly 限制細節量；要概述流程，不是逐分鐘寫行程表。',{task:'B',point:'5'}),
    s('p1-task-b-required-dropoff-time','Data File p.4',taskB,'when they’ll be dropped off.','Task B · 回程送抵時間','B','交代何時送抵。','不要把巴士離開 Jade Islands 的時間誤當最終送抵時間。',{task:'B',point:'6'}),
    s('p1-task-b-source-whatsapp','Data File p.4',taskB,'You can refer to our WhatsApp messages.','Task B · 指向 WhatsApp','hint','參考 Gehry 與 Norman 的 WhatsApp 訊息。','這是日期和活動安排的來源路線；Stage 1 不抽取答案。',{task:'B'}),
    route('p1-route-task-b-whatsapp','Data File p.7',page(7),'WhatsApp messages between Gehry Zhang and Norman Kwok, 5 April','來源路線 · Task B WhatsApp','Task B WhatsApp', 'B'),
    s('p1-task-b-source-bus-operator-email','Data File p.4',taskB,'I’ve forwarded you my email exchange with the bus operator as well.','Task B · 指向巴士電郵','hint','也要查看 Norman 與巴士營運商的往來電郵。','巴士電郵是接送安排來源；Stage 1 不先揭示最終時間或車數。',{task:'B'}),
    route('p1-route-task-b-bus-operator-email','Data File p.8',page(8),'Email from Norman Kwok to Gehry Zhang, 6 April','來源路線 · Task B 巴士電郵','巴士營運商電郵串', 'B'),
    s('p1-task-b-qab-contract','Question-Answer Book p.2',page(11),'Write an email to the winners of the Jade Islands Home Viewing Day competition using information from the B1 Data File.','問答冊核對 · Task B 合約','B','使用 B1 Data File，寫電郵給 Home Viewing Day 得獎者。','QAB 再次確認文類、讀者、主題和正式來源。',{task:'B'}),
    s('p1-task-b-word-limit','Question-Answer Book p.2',page(11),'Write around 120 words.','Task B · 約 120 字','B','電郵約 120 字。','around 表示目標篇幅；仍須完整處理六項內容要求。',{task:'B'}),

    s('p1-task-c-genre-reader-reply-letter','Data File p.4',taskC,'write a letter replying to the Jade Islands Residents’ Concern Group’s email.','Task C · 文類與讀者','C','寫信回覆 Jade Islands Residents’ Concern Group。','成品是正式回信；讀者是居民關注組，不是 Norman。',{task:'C'}),
    route('p1-route-task-c-residents-email','Data File p.9',page(9),'Email from the Jade Islands Residents’ Concern Group, 3 April','來源路線 · Task C 居民電郵','Task C 居民投訴電郵', 'C'),
    s('p1-task-c-required-causes','Data File p.4',taskC,'explain the cause of the problems','Task C · 解釋問題成因','C','解釋問題的成因。','不能只道歉或重述問題；必須交代 cause。',{task:'C',point:'1'}),
    s('p1-task-c-required-intended-solutions','Data File p.4',taskC,'what DPP intends to do to solve them.','Task C · 說明擬採取措施','C','說明 DPP 打算如何解決問題。','intends to 表示計劃或承諾，不可全部改寫成已完成行動。',{task:'C',point:'2'}),
    s('p1-task-c-source-engineering-report','Data File p.4',taskC,'Have a look at the engineering report','Task C · 指向工程報告','hint','查看 engineering report。','工程報告是鐵路問題的來源；Stage 1 不抽取報告結論。',{task:'C'}),
    route('p1-route-task-c-engineering-report','Data File p.4','#page-4 .dragon-report h2','Wright & Pei Construction Engineering Report','來源路線 · Task C 工程報告','Wright & Pei 工程報告', 'C'),
    s('p1-task-c-source-whatsapp','Data File p.4',taskC,'as well as our WhatsApp messages.','Task C · WhatsApp 亦是來源','hint','亦要參考 Gehry 與 Norman 的 WhatsApp 訊息。','同一文件在 Task C 用於問題處理，不是 Task B 的活動安排。',{task:'C'}),
    route('p1-route-task-c-whatsapp','Data File p.7',page(7),'WhatsApp messages between Gehry Zhang and Norman Kwok, 5 April','來源路線 · Task C WhatsApp','Task C WhatsApp', 'C'),
    s('p1-task-c-source-radio','Data File p.4',taskC,'I also talked about this on the radio this week.','Task C · 錄音也是來源','hint','Norman 本週亦在電台談過這件事。','this 回指居民問題及 DPP 回應；錄音內容留待 Stage 3。',{task:'C'}),
    route('p1-route-task-c-business-matters-note-sheet','Data File p.3',page(3),'Listening note-taking sheet for the radio panel show Business Matters','來源路線 · Task C 錄音筆記','Task C 錄音筆記表', 'C'),
    s('p1-task-c-qab-contract','Question-Answer Book p.3',page(12),'Write a letter to the Jade Islands Residents’ Concern Group using information from the B1 Data File and your notes.','問答冊核對 · Task C 合約','C','使用 B1 Data File 及筆記，寫信給居民關注組。','QAB 確認文類、讀者及 Data File＋notes 的來源組合。',{task:'C'}),
    s('p1-task-c-no-address','Question-Answer Book p.3',page(12),'You do not need to write an address.','Task C · 不需地址','C','毋須寫地址。','這是明確格式豁免；不要浪費篇幅自行補寫地址。',{task:'C'}),
    s('p1-task-c-word-limit','Question-Answer Book p.3',page(12),'Write around 120 words.','Task C · 約 120 字','C','回信約 120 字。','around 表示目標篇幅；成因與擬採取措施都必須完整。',{task:'C'}),

    s('p1-letter-thanks-not-content','Data File p.4',letter,'Thank you for all your hard work.','禮貌致謝不取材','noise','感謝你的努力。','這是 Norman 對 Gehry 的禮貌結語，沒有新增三項任務內容。'),
    s('p1-letter-signoff-not-content','Data File p.4',letter,'Regards','結語不取材','noise','此致。','這是工作電郵的結語，不是三項成品的證據。'),
    s('p1-letter-signature-norman-not-content','Data File p.4',letter,'Norman','署名確認指示者','noise','Norman。','署名確認工作電郵作者；不能照抄成三項成品的署名。'),
    s('p1-stage-complete','Stage 1 review',letter,'','Stage 1 完成 · 三項任務合約已建立','hint','已完成 2017 B1 指示文件分析。','已確認 Gehry 的身分、三項成品的文類與讀者、必寫內容、限定及全部指定來源路線。Stage 2–5 仍未實作，沒有展示分類、錄音答案、資料證據或寫作答案。',{final:true,quote:'Stage 1 complete · Norman’s three task contracts reviewed',points:['Task A：完成 Jade Islands sales brochure，使用已給小標題及問答格式','Task B：寫約 120 字電郵通知 Home Viewing Day 得獎者及完整安排','Task C：寫約 120 字回信，解釋問題成因及 DPP 擬採取措施']})
  ];

  window.EDMUND_2017_B1_CURATION = Object.freeze({
    lessonId:'2017-b1-super-curation-stage1',
    version:'2017-b1-stage1-v1.0.0',
    storageKey:'edmund.paper3.2017-b1.super-curation.stage1.v1',
    stages:[
      {id:'instruction',label:'任務指示',enabled:true},
      {id:'categorization',label:'資料分類',enabled:false},
      {id:'podcast',label:'聆聽錄音',enabled:false},
      {id:'data-file',label:'逐句取證',enabled:false},
      {id:'writing',label:'三篇寫作',enabled:false}
    ],
    taskMeta:{
      A:{label:'Jade Islands sales brochure',original:'Task 5'},
      B:{label:'Email to Home Viewing Day winners',original:'Task 6'},
      C:{label:'Reply to Residents’ Concern Group',original:'Task 7'}
    },
    steps
  });
})();
