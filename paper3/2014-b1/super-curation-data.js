(() => {
  'use strict';

  const situation = '#page-2 .situation-box';
  const letter = '#page-4 .email-window';
  const page = number => `#page-${number} .recreated-page`;
  const s = (id, sourcePage, selector, phrase, title, kind, translation, explanation, extra = {}) => ({
    id, sourcePage, selector, phrase, title, kind, translation, explanation, ...extra
  });
  const visit = (id, sourcePage, selector, phrase, title, routeLabel, routeFrom, task) => s(
    id, sourcePage, selector, phrase, title, 'hint',
    `已找到${routeLabel}。`,
    '只確認指定文件的位置和標題；Stage 1 不會抽取、標示或預先解釋文件內的證據。',
    {task, sourceJump: true, routeLabel, routeFrom, quote: `${routeLabel} → ${sourcePage}`, persistent: true}
  );
  const back = (id, sourcePage, selector, phrase, title, task) => s(
    id, sourcePage, selector, phrase, title, 'hint',
    '返回 Kerry 的工作指示。',
    '來源位置已確認。沿原來的電郵次序繼續閱讀，不把尚未分析的來源內容帶回 Stage 1。',
    {task, routeReturn: true}
  );

  const steps = [
    s('situation-writer-joey-wong', 'Data File p.2', situation, 'Joey Wong', '先確認寫作者身分', 'hint', '你是 Joey Wong。', '三項成品都由 Joey 撰寫。這項身分控制第一人稱、立場和署名，但不是可直接搬進正文的資料點。', {quote:'You are Joey Wong.', persistent:true}),
    s('situation-role-hospital-assistant', 'Data File p.2', situation, 'an assistant at the Kowloon Exotic Pets Hospital', '確定職位與機構', 'hint', '你是九龍珍奇寵物醫院的助理。', 'Joey 代表醫院處理工作，但職級只是 assistant。這項背景控制專業語氣，不表示每篇成品都要自我介紹。', {persistent:true}),
    s('situation-hospital-function', 'Data File p.2', situation, 'takes care of people’s unusual pets', '辨認醫院職能', 'hint', '醫院照顧人們飼養的非一般寵物。', '關係子句補充機構背景，幫助理解三項工作為何都與特殊寵物有關；它本身不是指定內容點。'),
    s('situation-boss-kerry-lam', 'Data File p.2', situation, 'Your boss, Kerry Lam', '確認工作指示者', 'hint', '你的上司是 Kerry Lam。', 'Kerry 有權交辦工作。她是 Task C 報告的讀者，但不是三項成品共同的讀者。', {persistent:true}),
    s('situation-work-scope', 'Data File p.2', situation, 'development of the Hospital’s website and other tasks', '建立工作範圍', 'hint', '工作包括發展醫院網站和其他任務。', '這只是總引；具體文類、讀者、內容和來源要到第 4 頁電郵逐項確認。'),
    s('situation-podcast-recording', 'Data File p.2', situation, 'a recording of a podcast', '辨認聲音來源', 'hint', '你將聆聽一段 podcast 錄音。', '錄音是正式來源之一。Stage 1 只建立來源路線，不展示或推斷錄音答案。', {persistent:true}),
    s('situation-podcast-speakers', 'Data File p.2', situation, 'Neelay Shah and Wendy Yee', '辨認受訪者', 'hint', 'Podcast 會播放 Neelay Shah 和 Wendy Yee 的訪問。', '姓名協助辨認聲音來源；它們不是任何成品必須列出的內容。'),
    s('situation-five-minute-preview', 'Data File p.2', situation, 'Before the recording is played, you will have five minutes to study the Question-Answer Book and the Data File for Part B1 and the Question-Answer Book and the Data File for Part B2.', '五分鐘是考試程序', 'noise', '錄音播放前有五分鐘閱讀 B1、B2 的問答冊和資料檔。', '這句管理考試流程，並不提供 Task A、B 或 C 的正文內容。', {persistent:true}),
    s('situation-choose-one-part', 'Data File p.2', situation, 'choose to do the tasks in either Part B1 or Part B2', '分卷選擇不是作文內容', 'noise', '必須選擇完成 B1 或 B2 的任務。', '這是選卷規則。選定 B1 後遵守即可，不應寫入任何一篇成品。', {persistent:true}),
    s('situation-do-not-attempt-both', 'Data File p.2', situation, 'Do NOT attempt both Parts B1 and B2.', '禁止同時作答兩部', 'noise', '不要同時作答 B1 和 B2。', '大寫 NOT 加強考試限制，但沒有新增任何寫作內容。', {persistent:true}),
    s('situation-follow-qab-and-recording', 'Data File p.2', situation, 'following the instructions in the Question-Answer Book that you choose and on the recording', '兩處正式指示都要遵守', 'hint', '按所選問答冊及錄音中的指示完成任務。', 'Question-Answer Book 和錄音共同控制作答；單看 Kerry 的電郵並不足夠。', {persistent:true}),
    s('situation-closed-source-set', 'Data File p.2', situation, 'all the information you need in the Question-Answer Book and Data File that you choose and on the recording', '建立封閉的來源範圍', 'hint', '所需資料都在所選問答冊、資料檔和錄音之中。', '三類來源構成封閉證據範圍；不能以卷外常識補寫卷內沒有的資料。', {persistent:true}),
    s('situation-note-sheet-page-three', 'Data File p.2', situation, 'page 3 of the Data File', '找到錄音筆記頁', 'hint', '聆聽時可在資料檔第 3 頁記筆記。', '這是一條來源路線，只確認筆記頁位置；Stage 1 不填入任何錄音答案。', {quote:'As you listen you can make notes on page 3 of the Data File.', persistent:true}),
    visit('route-general-podcast-notes-visit', 'Data File p.3', page(3), 'Listening note-taking sheet for the Pet Club podcast', '來源路線 · Pet Club 錄音筆記頁', '《Pet Club》錄音筆記頁', 'situation-note-sheet-page-three'),
    back('route-general-podcast-notes-return', 'Data File p.2', situation, 'As you listen you can make notes on page 3 of the Data File.', '返回情境文件'),
    s('situation-five-minute-start', 'Data File p.2', situation, 'You now have five minutes to familiarize yourself with the Part B Question-Answer Book and the Data File.', '重複程序仍不是內容', 'noise', '現在有五分鐘熟習 Part B 問答冊和資料檔。', '這句再次標示考試流程，不屬任何成品的內容要求。', {persistent:true}),

    s('letter-heading-kerry-to-joey', 'Data File p.4', page(4), 'Email from Kerry Lam to Joey Wong', '定位 Kerry 的工作電郵', 'hint', 'Kerry Lam 寄給 Joey Wong 的電郵。', '這是三項工作要求的主文件。標題確認文件關係，不是可直接搬進成品的內容。', {persistent:true}),
    s('letter-to-joey', 'Data File p.4', letter, 'To: Joey Wong', '確認工作電郵收件人', 'hint', '收件人：Joey Wong。', 'Joey 是工作執行者；這個 To 欄不是三項成品的共同最終讀者。'),
    s('letter-from-kerry', 'Data File p.4', letter, 'From: Kerry Lam', '再次確認指示者', 'hint', '寄件人：Kerry Lam。', 'Kerry 的話界定必須完成甚麼，但不會自動成為可寫入正文的事實。'),
    s('letter-sent-date', 'Data File p.4', letter, 'Sent: 12 April, 2014', '寄件日期只供定位', 'noise', '寄件日期：2014 年 4 月 12 日。', '日期協助辨認文件，但三項成品都沒有要求重述這個日期。', {persistent:true}),
    s('letter-subject-work-to-be-done', 'Data File p.4', letter, 'Subject: Work to be done', '主旨提示多項工作', 'hint', '主旨：要完成的工作。', '內部主旨只提醒下文有多項工作，不能直接沿用作 Task A 網頁標題。'),
    s('letter-greeting-dear-joey', 'Data File p.4', letter, 'Dear Joey,', '內部稱呼不沿用', 'noise', 'Joey：', '這是 Kerry 對 Joey 的內部稱呼。三項成品有各自讀者，不能照抄。', {persistent:true}),
    s('letter-help-few-things', 'Data File p.4', letter, 'I’d like your help with a few things.', '建立三項工作分支', 'hint', '我有幾件事想請你幫忙。', '這是三項工作的過渡語。以下依次對應 Task A（原題 Task 5）、Task B（Task 6）和 Task C（Task 7）。'),

    s('task-a-website-update-context', 'Data File p.4', letter, 'We’re updating our website.', 'Task A · 平台背景', 'A', '醫院正在更新網站。', '這句確立發布平台，但沒有提供網頁正文內容。', {task:'A'}),
    s('task-a-complete-introductory-page', 'Data File p.4', letter, 'complete the introductory page', 'Task A · 文類、平台與讀者範圍', 'A', '完成介紹網頁。', '成品是 Hospital website 上的 introductory page；讀者範圍是使用醫院網站、查找珍奇寵物入門資料的人。Kerry 沒有指定更窄的年齡或身分，不可自行加上。complete 表示問答冊已有頁面框架，不可改寫成信件或報告。', {task:'A', persistent:true}),
    s('task-a-topic-keeping-exotic-pet', 'Data File p.4', letter, 'on keeping an exotic pet', 'Task A · 主題', 'A', '主題是飼養珍奇寵物。', 'on 引出網頁主題。具體定義、種類和原因要到指定來源及問答冊欄目核實，Stage 1 不先填答案。', {task:'A', persistent:true}),
    s('task-a-source-forum', 'Data File p.4', letter, 'HK Exotic Pets Forum webpage', 'Task A · 指向 HK Exotic Pets Forum', 'hint', '可查閱 HK Exotic Pets Forum 網頁。', 'You can check 表示資料來源建議，不是可抄入網頁的內容。', {task:'A', persistent:true}),
    visit('route-task-a-forum-visit', 'Data File p.7', page(7), 'HK Exotic Pets Forum webpage', '來源路線 · Task A 論壇', ' HK Exotic Pets Forum 網頁', 'task-a-source-forum', 'A'),
    back('route-task-a-forum-return', 'Data File p.4', letter, 'HK Exotic Pets Forum webpage', '返回 Task A · 論壇提示', 'A'),
    s('task-a-source-foreword', 'Data File p.4', letter, 'Foreword from the Exotic Pet Owner’s Guide', 'Task A · 指向指南序言', 'hint', '可查閱《Exotic Pet Owner’s Guide》的序言。', 'and 連接第二份指定來源；來源名稱不是網頁要寫的內容。', {task:'A', persistent:true}),
    visit('route-task-a-foreword-visit', 'Data File p.8', page(8), 'Foreword from the Exotic Pet Owner’s Guide', '來源路線 · Task A 指南序言', '《Exotic Pet Owner’s Guide》序言', 'task-a-source-foreword', 'A'),
    back('route-task-a-foreword-return', 'Data File p.4', letter, 'Foreword from the Exotic Pet Owner’s Guide', '返回 Task A · 指南序言提示', 'A'),
    s('task-a-source-podcast-notes', 'Data File p.4', letter, 'remember to check your notes from the Pet Club podcast', 'Task A · 必須記得查閱 Podcast 筆記', 'hint', '記得查閱 Pet Club podcast 筆記。', 'remember to check 比一般建議更強，提醒學生不能漏掉錄音來源；它仍是取材路線，不是正文內容。', {task:'A', persistent:true}),
    visit('route-task-a-podcast-visit', 'Data File p.3', page(3), 'Listening note-taking sheet for the Pet Club podcast', '來源路線 · Task A Podcast 筆記', '《Pet Club》錄音筆記頁', 'task-a-source-podcast-notes', 'A'),
    back('route-task-a-podcast-return', 'Data File p.4', letter, 'remember to check your notes from the Pet Club podcast', '返回 Task A · Podcast 提示', 'A'),

    s('task-b-complaint-context', 'Data File p.4', letter, 'a complaint letter from Mrs. Cheung', 'Task B · 投訴背景與回信對象', 'B', '醫院收到 Mrs. Cheung 的投訴信。', 'Mrs. Cheung 是回信的直接讀者；complaint 定下需要修補關係和回應問題的語氣。', {task:'B', persistent:true}),
    s('task-b-advice-to-son-context', 'Data File p.4', letter, 'about the advice we gave to her son', 'Task B · 確認投訴所指事件', 'B', '投訴關於醫院給她兒子的建議。', '這是回信必須對準的情境，但具體投訴內容仍要先讀 Mrs. Cheung 的信。', {task:'B'}),
    s('task-b-write-reply-letter', 'Data File p.4', letter, 'write a reply letter', 'Task B · 文類', 'B', '撰寫回信。', '成品是給 Mrs. Cheung 的 reply letter，不是一般說明文或內部備忘錄。', {task:'B', persistent:true}),
    s('task-b-apologise', 'Data File p.4', letter, 'apologise', 'Task B · 必寫內容 1：道歉', 'B', '向 Mrs. Cheung 道歉。', '這是第一項明確內容要求；道歉應回應她對醫院服務的投訴。', {task:'B', point:'1', persistent:true}),
    s('task-b-explain-sugar-glider-disadvantages', 'Data File p.4', letter, 'explain the disadvantages of sugar gliders', 'Task B · 必寫內容 2：蜜袋鼯缺點', 'B', '解釋飼養蜜袋鼯的缺點。', 'explain 要求有原因和說明，不能只寫「不適合」。具體缺點留待來源閱讀。', {task:'B', point:'2', persistent:true}),
    s('task-b-suggest-snake', 'Data File p.4', letter, 'suggest that she consider a snake instead', 'Task B · 必寫內容 3：替代建議', 'B', '建議她考慮改養蛇。', '這是第三項內容要求；建議要與前面的缺點說明形成合理替代。', {task:'B', point:'3', persistent:true}),
    s('task-b-non-poisonous-qualification', 'Data File p.4', letter, 'non-poisonous, of course!', 'Task B · 重要限制：必須無毒', 'B', '當然必須是無毒蛇。', '括號不是閒話；non-poisonous 限定可建議的蛇種，不能省略或改成任何蛇。', {task:'B', persistent:true}),
    s('task-b-start-mrs-cheung-letter', 'Data File p.4', letter, 'start by looking at Mrs. Cheung’s letter', 'Task B · 第一個閱讀步驟', 'hint', '應先閱讀 Mrs. Cheung 的信。', 'start by 明確指定第一步：先掌握投訴，再讀其他資料。這是來源順序，不是正文內容。', {task:'B', persistent:true}),
    visit('route-task-b-complaint-letter-visit', 'Data File p.5', page(5), 'Complaint letter from Mrs. Cheung to Kerry Lam', '來源路線 · Task B 投訴信', ' Mrs. Cheung 的投訴信', 'task-b-start-mrs-cheung-letter', 'B'),
    back('route-task-b-complaint-letter-return', 'Data File p.4', letter, 'start by looking at Mrs. Cheung’s letter', '返回 Task B · 第一來源', 'B'),
    s('task-b-source-sugar-glider-association', 'Data File p.4', letter, 'webpage from the Hong Kong Sugar Glider Association', 'Task B · 三份補充書面來源', 'hint', '亦可查閱 Hong Kong Sugar Glider Association 網頁、HK Exotic Pets Forum 網頁及《Exotic Pet Owner’s Guide》的序言。', 'might also want 表示補充來源建議；逗號和 and 把三份書面來源列成同一組。三份來源都支援 Task B，但不令必寫的 disadvantages 變成可選。', {task:'B', persistent:true, secondaryPhrases:['the HK Exotic Pets Forum webpage', 'the Foreword from the Exotic Pet Owner’s Guide']}),
    visit('route-task-b-sugar-glider-visit', 'Data File p.6', page(6), 'Webpage from the Hong Kong Sugar Glider Association', '來源路線 · Task B 蜜袋鼯協會', ' Hong Kong Sugar Glider Association 網頁', 'task-b-source-sugar-glider-association', 'B'),
    back('route-task-b-sugar-glider-return', 'Data File p.4', letter, 'webpage from the Hong Kong Sugar Glider Association', '返回 Task B · 蜜袋鼯協會提示', 'B'),
    s('task-b-source-forum', 'Data File p.4', letter, 'the HK Exotic Pets Forum webpage', 'Task B · 指向 HK Exotic Pets Forum', 'hint', '亦可查閱 HK Exotic Pets Forum 網頁。', '同一份論壇可支援不同任務，但 Stage 1 只標示來源關係，不抽取重用內容。', {task:'B', persistent:true}),
    visit('route-task-b-forum-visit', 'Data File p.7', page(7), 'HK Exotic Pets Forum webpage', '來源路線 · Task B 論壇', ' HK Exotic Pets Forum 網頁', 'task-b-source-forum', 'B'),
    back('route-task-b-forum-return', 'Data File p.4', letter, 'the HK Exotic Pets Forum webpage', '返回 Task B · 論壇提示', 'B'),
    s('task-b-source-foreword', 'Data File p.4', letter, 'the Foreword from the Exotic Pet Owner’s Guide', 'Task B · 指向指南序言', 'hint', '亦可查閱《Exotic Pet Owner’s Guide》的序言。', '序言是建議蛇種的來源路線；此時仍不展示書中證據。', {task:'B', persistent:true}),
    visit('route-task-b-foreword-visit', 'Data File p.8', page(8), 'Foreword from the Exotic Pet Owner’s Guide', '來源路線 · Task B 指南序言', '《Exotic Pet Owner’s Guide》序言', 'task-b-source-foreword', 'B'),
    back('route-task-b-foreword-return', 'Data File p.4', letter, 'the Foreword from the Exotic Pet Owner’s Guide', '返回 Task B · 指南序言提示', 'B'),
    s('task-b-source-podcast-notes', 'Data File p.4', letter, 'Remember to use your notes from the Pet Club podcast too.', 'Task B · Podcast 筆記也要使用', 'hint', '也要記得使用 Pet Club podcast 筆記。', 'Remember to use 強調錄音筆記不能漏掉；too 表示它是前面書面來源之外的另一來源。', {task:'B', persistent:true}),
    visit('route-task-b-podcast-visit', 'Data File p.3', page(3), 'Listening note-taking sheet for the Pet Club podcast', '來源路線 · Task B Podcast 筆記', '《Pet Club》錄音筆記頁', 'task-b-source-podcast-notes', 'B'),
    back('route-task-b-podcast-return', 'Data File p.4', letter, 'Remember to use your notes from the Pet Club podcast too.', '返回 Task B · Podcast 提示', 'B'),

    s('task-c-kids-virtual-pet-page-context', 'Data File p.4', letter, 'a page on our website where kids can keep a virtual pet', 'Task C · 研究背景與目標使用者', 'C', '醫院正考慮加入讓兒童飼養虛擬寵物的網站頁面。', 'considering 表示仍在研究，不可寫成已推出。kids 是擬議頁面的使用者，不一定是報告的直接讀者。', {task:'C', persistent:true}),
    s('task-c-research-and-report', 'Data File p.4', letter, 'do some research into this and send me a report', 'Task C · 工作、文類與讀者', 'C', '研究這個構想，並把報告交給 Kerry。', '成品是交給 Kerry 的內部 report；this 回指虛擬寵物頁面構想。', {task:'C', persistent:true}),
    s('task-c-background-information', 'Data File p.4', letter, 'background information about virtual pets', 'Task C · 必寫內容 1：背景', 'C', '交代虛擬寵物的背景資料。', '這是報告第一部分。具體定義、歷史或趨勢須由指定來源核實。', {task:'C', point:'1', persistent:true}),
    s('task-c-what-owners-do', 'Data File p.4', letter, 'what virtual pet owners do with their virtual pets', 'Task C · 必寫內容 2：主人會做甚麼', 'C', '描述主人會和虛擬寵物做甚麼。', 'describe 要求具體活動，不可只說「互動」。例子留待來源閱讀。', {task:'C', point:'2', persistent:true}),
    s('task-c-advantages', 'Data File p.4', letter, 'the advantages of keeping a virtual pet', 'Task C · 必寫內容 3：好處', 'C', '描述飼養虛擬寵物的好處。', '這是第三項內容要求；advantages 必須由卷內資料支持，不能靠常識補寫。', {task:'C', point:'3', persistent:true}),
    s('task-c-source-interview', 'Data File p.4', letter, 'extract from the interview with Vicky Wong and Kit Poon', 'Task C · 指向訪問節錄', 'hint', '可查閱 Vicky Wong 和 Kit Poon 的訪問節錄。', 'might want to look at 是資料來源建議，不表示三項必寫內容可選。', {task:'C', persistent:true}),
    visit('route-task-c-interview-visit', 'Data File p.9', page(9), 'Extract from an interview with Vicky Wong and Kit Poon', '來源路線 · Task C 訪問', ' Vicky Wong 和 Kit Poon 的訪問節錄', 'task-c-source-interview', 'C'),
    back('route-task-c-interview-return', 'Data File p.4', letter, 'extract from the interview with Vicky Wong and Kit Poon', '返回 Task C · 訪問提示', 'C'),
    s('task-c-source-statistics', 'Data File p.4', letter, 'any available statistics', 'Task C · 指向可用統計', 'hint', '查閱任何可用的統計資料。', 'any available statistics 指卷內可找到的相關統計，不授權加入卷外數字。', {task:'C', persistent:true}),
    visit('route-task-c-statistics-visit', 'Data File p.8', page(8), 'Statistics from Online Today magazine', '來源路線 · Task C 統計', '《Online Today》統計資料', 'task-c-source-statistics', 'C'),
    back('route-task-c-statistics-return', 'Data File p.4', letter, 'any available statistics', '返回 Task C · 統計提示', 'C'),
    s('task-c-source-newsletter', 'Data File p.4', letter, 'page from the Cincinnati Pet Owners’ Newsletter', 'Task C · 指向通訊頁', 'hint', '可查閱 Cincinnati Pet Owners’ Newsletter 的頁面。', '這是第三份明確來源；來源名稱本身不是報告內容。', {task:'C', persistent:true}),
    visit('route-task-c-newsletter-visit', 'Data File p.10', page(10), 'Page from the Cincinnati Pet Owners’ Newsletter', '來源路線 · Task C 通訊', ' Cincinnati Pet Owners’ Newsletter 頁面', 'task-c-source-newsletter', 'C'),
    back('route-task-c-newsletter-return', 'Data File p.4', letter, 'page from the Cincinnati Pet Owners’ Newsletter', '返回 Task C · 通訊提示', 'C'),

    s('letter-thanks-for-help', 'Data File p.4', letter, 'Thanks for your help.', '禮貌結語不取材', 'noise', '謝謝你的幫忙。', '這句維持 Kerry 與 Joey 的工作關係，但沒有新增文類、讀者、內容或來源要求。', {persistent:true}),
    s('letter-signature-kerry', 'Data File p.4', '#page-4 .email-content > p', 'Kerry', '署名確認指示者', 'noise', 'Kerry。', '署名確認工作電郵由 Kerry 發出；它不是三項成品可以照抄的署名。', {persistent:true}),
    s('stage-1-complete', 'Stage 1 review', letter, '', 'Stage 1 完成 · 三項任務合約已建立', 'hint', '已完成 2014 B1 指示文件分析。', '已確認 Joey 的身分、三項成品的文類與讀者、必寫內容、重要限制，以及所有指定來源路線。Stage 2–5 仍然鎖定，未展示分類、錄音答案、資料檔證據或寫作答案。', {final:true, quote:'Stage 1 complete · Kerry’s task contract reviewed', points:['Task A：完成醫院網站的珍奇寵物介紹頁','Task B：回覆 Mrs. Cheung，處理投訴並提出無毒蛇建議','Task C：向 Kerry 提交虛擬寵物研究報告']})
  ];

  window.EDMUND_2014_B1_CURATION = Object.freeze({
    lessonId: 'paper3-2014-b1-stage1',
    version: '2014-b1-super-curation-stage1-v1.4-exact-source-highlights',
    storageKey: 'edmund-paper3-2014-b1-curation-stage1-v1',
    stages: Object.freeze([
      {id:'instruction', label:'1 · 任務指示', enabled:true},
      {id:'categorize', label:'2 · 資料分類', enabled:false},
      {id:'podcast', label:'3 · Podcast', enabled:false},
      {id:'data', label:'4 · Data File', enabled:false},
      {id:'writing', label:'5 · Writing', enabled:false}
    ]),
    steps: Object.freeze(steps.map(step => Object.freeze(step)))
  });
})();
