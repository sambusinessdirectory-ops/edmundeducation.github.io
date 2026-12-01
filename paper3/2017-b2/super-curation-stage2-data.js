(() => {
  'use strict';

  const categories = [
    {
      id:'2017-category-flora-fauna-extract', page:4, sourcePage:26,
      selector:'#p1-source-flora', title:'華南動植物書籍節錄',
      documentTitle:'Extract from Flora and Fauna of South China',
      documentType:'自然歷史書籍節錄', writer:'J. R. Hartley', intendedReader:'一般讀者／自然生態讀者', date:'未列明',
      sourceReference:'p1-route-task-b-flora', initialTasks:['B'], possibleFinalTasks:['B'],
      initialExplanation:'標題直接提到 Golden Flower Island 的蝴蝶與蘭花，先歸入 Task B 的背景來源。',
      verificationReminder:'稍後要分清「物種背景」與「DPP 已採取的保育行動」；相關不等於每句都可作答案。',
      revisionGuidance:'近讀時核對哪些內容只描述生態關係，哪些內容真正能支援公司的香港環保概述。',
      risk:'書中評論及舊發展憂慮未必代表 DPP 的最後決定。', order:1
    },
    {
      id:'2017-category-norman-concept-plan-email', page:5, sourcePage:27,
      selector:'#page-5 .email-window', title:'Norman 的概念方案電郵',
      documentTitle:'Email from Norman Kwok to Activities and Engineering Teams, 2 March',
      documentType:'內部電郵', writer:'Norman Kwok', intendedReader:'Mari Nakamura、Ripple Wu、Alison Lo；副本給 Gehry Zhang', date:'2 March 2017',
      sourceReference:'p1-task-a-staff-comments-cue', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'電郵要求同事就 initial concept plan 提交意見，和 Task A 的內部摘要直接相連。',
      verificationReminder:'先把它當作任務路線和時間線，不要把要求同事回覆的行政句當成 staff opinion。',
      revisionGuidance:'近讀時分開「原方案有哪些元素」和「哪位員工主張保留、刪除或改造」。',
      risk:'寄件人的安排說明不是員工對各設施的最終意見。', order:2
    },
    {
      id:'2017-category-initial-concept-plan', page:5, sourcePage:27,
      selector:'#page-5 .mall-concept', title:'Golden Flower Adventure Mall 初步概念圖',
      documentTitle:'Golden Flower Adventure Mall · Initial Concept Plan',
      documentType:'概念圖／標註視覺資料', writer:'Manu Architects（方案提供者）', intendedReader:'DPP 項目團隊', date:'2 March 2017 電郵所附方案',
      sourceReference:'p1-task-a-reader-purpose', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'Task A 要整理對「初步概念方案」的意見；概念圖先建立需要評議的設施清單。',
      verificationReminder:'圖中標籤只顯示原方案，不表示 DPP 已決定保留、刪除或改造。',
      revisionGuidance:'稍後把每個圖中元素和各員工的電郵、對話及錄音意見逐一對照。',
      risk:'把原方案誤寫成最後方案，會混淆 proposed 與 confirmed。', order:3
    },
    {
      id:'2017-category-mariana-tse-profile', page:5, sourcePage:27,
      selector:'#p1-source-plinypedia', title:'Mariana Tse 的 PlinyPedia 資料',
      documentTitle:'PlinyPedia entry for Mariana Tse',
      documentType:'網上人物資料條目', writer:'PlinyPedia 編輯／貢獻者', intendedReader:'公眾讀者', date:'未列明',
      sourceReference:'p1-route-task-c-profile', initialTasks:['C'], possibleFinalTasks:['C'],
      initialExplanation:'Boss letter 明確叫 Gehry 查看 Ms Tse 的 PlinyPedia 條目，先歸入 Task C。',
      verificationReminder:'稍後只選與開幕安排真正吻合的興趣或信念；人物簡介不等於邀請內容全部可用。',
      revisionGuidance:'近讀時把個人資料、興趣和價值觀分開，再核對它們如何連到正式邀請。',
      risk:'職業、年齡等資料看似有用，但未必能說服她接受邀請。', order:4
    },
    {
      id:'2017-category-mari-nakamura-email', page:6, sourcePage:28,
      selector:'#p1-source-staff-comments', title:'Mari Nakamura 的概念方案意見',
      documentTitle:'Email from Mari Nakamura to Gehry Zhang, 28 March',
      documentType:'員工意見電郵', writer:'Mari Nakamura', intendedReader:'Gehry Zhang', date:'28 March 2017',
      sourceReference:'p1-route-task-a-staff-comments', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'寄件人是 DPP 員工，主旨是 Initial Concept Plan，正好回應 Task A 的 staff comments。',
      verificationReminder:'稍後要把「保留／刪除」和「如何發展」分開整理，不可只看整體態度。',
      revisionGuidance:'近讀時按設施建立暫定表，再和較後日期的來源核對有沒有更新。',
      risk:'附圖只是示意；不要把照片本身當成已批准的設計。', order:5
    },
    {
      id:'2017-category-ripple-wu-email', page:7, sourcePage:29,
      selector:'#page-7 .recreated-page > h2', title:'Ripple Wu 的概念方案意見',
      documentTitle:'Email from Ripple Wu to Gehry Zhang, 29 March',
      documentType:'員工意見電郵', writer:'Ripple Wu', intendedReader:'Gehry Zhang', date:'29 March 2017',
      sourceReference:'p1-task-a-staff-comments-cue', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'標題、寄件人和日期顯示這是另一封 staff comment，先歸入 Task A。',
      verificationReminder:'要分辨她同意別人的部分、自己的新建議，以及只用來舉例的舊項目。',
      revisionGuidance:'近讀時按日期接在 Mari 電郵後，檢查是否補充或修改先前構想。',
      risk:'海外項目例子不一定適合直接寫成 Golden Flower Mall 的最後方案。', order:6
    },
    {
      id:'2017-category-alison-forwarded-thread', page:8, sourcePage:30,
      selector:'#page-8 .recreated-page > h2', title:'Alison Lo 的轉寄工程電郵串',
      documentTitle:'Email from Norman Kwok to Gehry Zhang, 6 April · FW: Re: Highland Adventure Centre',
      documentType:'轉寄內部電郵串', writer:'Norman Kwok、Alison Lo', intendedReader:'Gehry Zhang（內含 Norman 與 Alison 的往來）', date:'5-6 April 2017',
      sourceReference:'p1-task-a-staff-comments-cue', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'Norman 明說這串電郵和交給 Manu Architects 的文件有關，先標 Task A。',
      verificationReminder:'讀信時要按最早至最新的順序，分清舊事故、工程判斷和現在的建議。',
      revisionGuidance:'稍後核對哪些句子只交代海外背景，哪些句子會改變對原方案設施的評價。',
      risk:'Highland Adventure Centre 並非香港的 Golden Flower Mall；不可把舊事故當作本地現況。', order:7
    },
    {
      id:'2017-category-ripple-gehry-skype', page:9, sourcePage:31,
      selector:'#page-9 .recreated-page > h2', title:'Ripple 與 Gehry 的 Skype 對話',
      documentTitle:'Skype chat between Ripple Wu and Gehry Zhang, 6 April',
      documentType:'即時通訊對話', writer:'Ripple Wu、Gehry Zhang', intendedReader:'對話雙方', date:'6 April 2017',
      sourceReference:'p1-task-a-staff-comments-cue', initialTasks:['A'], possibleFinalTasks:['A'],
      initialExplanation:'對話一開始便提到 Gehry 為 Norman 準備的 mall summary，先歸入 Task A。',
      verificationReminder:'對話含玩笑和反應句；稍後只記錄真正的設施建議及其狀態。',
      revisionGuidance:'近讀時辨認誰提出建議、Gehry 是否接受，以及建議是否取代較早版本。',
      risk:'輕鬆語氣和誇張說法不能全部轉成正式會議摘要。', order:8
    },
    {
      id:'2017-category-real-estate-monthly-article', page:10, sourcePage:32,
      selector:'#p1-source-achievements', title:'地產月刊環保文章、獎項與圖表',
      documentTitle:'Article from Hong Kong Real Estate Monthly · Dragon Peak Makes Developers Green - With Envy',
      documentType:'雜誌文章連獎項表及統計圖', writer:'Hong Kong Real Estate Monthly 記者／編輯', intendedReader:'地產業及公眾讀者', date:'未列明（文中提到本月及 2016 獎項）',
      sourceReference:'p1-route-task-b-achievements', initialTasks:['B'], possibleFinalTasks:['B'],
      initialExplanation:'Boss letter 要 recent achievements；Part 1 已把這篇文章指向 Task B。',
      verificationReminder:'稍後要分清香港成就、海外行動和圖表所顯示的趨勢，不能只見環保字眼便全抄。',
      revisionGuidance:'近讀時核對地點、時間、獎項和圖表主語，再決定哪些資料符合 overview 範圍。',
      risk:'文章同時談香港和海外；Task B 的地域限制容易被忽略。', order:9
    },
    {
      id:'2017-category-opening-ceremony-minutes', page:11, sourcePage:33,
      selector:'#p1-source-team-meeting', title:'商場開幕典禮會議紀錄',
      documentTitle:'Minutes from Golden Flower Adventure Mall team meeting',
      documentType:'正式會議紀錄', writer:'Gehry Zhang（會議秘書）', intendedReader:'DPP 項目團隊／內部紀錄使用者', date:'7 April 2017',
      sourceReference:'p1-route-task-c-meeting', initialTasks:['C'], possibleFinalTasks:['C'],
      initialExplanation:'Boss letter 說邀請信是 yesterday’s team meeting 的跟進工作，先歸入 Task C。',
      verificationReminder:'稍後要區分會議中曾提出的選項與最後同意的安排；舊建議不是 final decision。',
      revisionGuidance:'近讀時沿「suggested → decided／agreed」的時間線整理角色、行動和游說方向。',
      risk:'同一段可能同時包含被否決方案、獲批預算和最後決定，不能只看關鍵字。', order:10
    },
    {
      id:'2017-category-business-matters-note-sheet', page:3, sourcePage:25,
      selector:'#p1-source-recording', title:'Business Matters 聆聽筆記表',
      documentTitle:'Listening note-taking sheet for the radio panel show Business Matters',
      documentType:'聆聽筆記表', writer:'考生按錄音填寫', intendedReader:'考生本人', date:'錄音情境當日（未在表上列明）',
      sourceReference:'p1-route-task-a-recording', initialTasks:['A','B'], possibleFinalTasks:['A','B'],
      initialExplanation:'Task A 和 Task B 的 QAB 都指向 notes；先把筆記表視為跨任務來源。',
      verificationReminder:'四個欄目不會全部變成作文證據；先看標題，之後要等錄音核對。',
      revisionGuidance:'稍後按每個欄目的主題和實際錄音內容修訂分類，不要預先填入答案。',
      risk:'「錄音要記」不等於「三篇寫作都可用」；note-taking 與 task evidence 是兩回事。', order:11
    },
    {
      id:'2017-category-note-jade-islands-facts', page:3, sourcePage:25,
      selector:'#page-3 .conference-notes h3:nth-of-type(1)', title:'筆記欄目 · Facts about the Jade Islands',
      documentTitle:'Facts about the Jade Islands',
      documentType:'聆聽筆記欄目', writer:'考生按錄音填寫', intendedReader:'考生本人', date:'未列明',
      sourceReference:'p1-global-source-authority', initialTasks:[], possibleFinalTasks:['B'], uncertain:true,
      initialExplanation:'Jade Islands 是 DPP 在香港的項目，可能和 Task B 有關，但只看標題仍未能確認。',
      verificationReminder:'等錄音說明這些 facts 是否屬於 Task B 要求的 recent achievements 或只是情境背景。',
      revisionGuidance:'聽完後才決定是否加入 Task B；即使要填筆記，也可能不進入寫作。',
      risk:'看到公司項目名稱便直接標 Task B，會把一般背景誤當成環保證據。', order:12
    },
    {
      id:'2017-category-note-jade-islands-problems', page:3, sourcePage:25,
      selector:'#page-3 .conference-notes h3:nth-of-type(2)', title:'筆記欄目 · Problems with the Jade Islands',
      documentTitle:'Problems with the Jade Islands',
      documentType:'聆聽筆記欄目', writer:'考生按錄音填寫', intendedReader:'考生本人', date:'未列明',
      sourceReference:'p1-global-source-authority', initialTasks:[], possibleFinalTasks:['B'], uncertain:true,
      initialExplanation:'「Problems」似乎涉及環境，但 Task B 要寫 DPP 的行動；目前先標「未確認」。',
      verificationReminder:'稍後要問：這些問題是否直接支援指定 overview，還是只供理解節目爭論。',
      revisionGuidance:'錄音後按任務要求修訂，不要因為負面資料有環保字眼便自動收入 Task B。',
      risk:'主題相關不代表證據可用；問題描述也不等於公司已採取措施。', order:13
    },
    {
      id:'2017-category-note-adventure-mall', page:3, sourcePage:25,
      selector:'#page-3 .conference-notes h3:nth-of-type(3)', title:'筆記欄目 · Golden Flower Adventure Mall',
      documentTitle:'Golden Flower Adventure Mall',
      documentType:'聆聽筆記欄目', writer:'考生按錄音填寫', intendedReader:'考生本人', date:'未列明',
      sourceReference:'p1-route-task-a-recording', initialTasks:['A','C'], possibleFinalTasks:['A','C'],
      initialExplanation:'商場名稱同時出現在 Task A 概念方案和 Task C 開幕邀請，先作多任務暫定分類。',
      verificationReminder:'稍後要聽清楚錄音談的是設計意見、開幕安排，還是其他背景，再分拆任務。',
      revisionGuidance:'若錄音只支援其中一項任務，保留原始 A+C 選擇並在後續修訂紀錄中更新。',
      risk:'同一個地點名稱可能出現在不同任務；不能把整個欄目一次過複製到兩篇答案。', order:14
    },
    {
      id:'2017-category-note-golden-flower-island', page:3, sourcePage:25,
      selector:'#page-3 .conference-notes h3:nth-of-type(4)', title:'筆記欄目 · Issues concerning Golden Flower Island',
      documentTitle:'Issues concerning Golden Flower Island',
      documentType:'聆聽筆記欄目', writer:'考生按錄音填寫', intendedReader:'考生本人', date:'未列明',
      sourceReference:'p1-task-b-species', initialTasks:['B'], possibleFinalTasks:['B'],
      initialExplanation:'Task B 明確要求 Golden Flower Island 的蘭花與蝴蝶保育，先標 Task B。',
      verificationReminder:'「issues」只提示主題；具體措施、決定狀態和可用證據仍要等錄音確認。',
      revisionGuidance:'聽錄音時保留提議、更新和最後決定的次序，後續分類才可確認。',
      risk:'把早期建議當成最後政策，會令 overview 出現過時資料。', order:15
    },
    {
      id:'2017-category-complete', page:3, sourcePage:25, final:true,
      selector:'#p1-source-recording', title:'Stage 2 完成 · 暫定資料地圖已保存',
      documentTitle:'2017 B2 source-planning checkpoint', documentType:'完成檢查',
      writer:'Super Curation', intendedReader:'學習者', date:'完成 Stage 2 時',
      sourceReference:'p1-stage-complete', initialTasks:[], possibleFinalTasks:[],
      initialExplanation:'15 項暫定分類已完成。它們是閱讀計劃，不是句子證據或最後答案。',
      verificationReminder:'Stage 3 尚未開放；先保留分類，等聆聽和近讀後才作修訂。',
      revisionGuidance:'未來階段應保存 originalTasks，再另寫 revisedTasks，不覆蓋這次的原始選擇。',
      risk:'完成分類不代表已完成取證。', order:16
    }
  ];

  window.EDMUND_2017_B2_SUPER_CURATION_PART2 = Object.freeze({
    version:'2017-b2-part2-v1',
    steps:Object.freeze(categories.map(step => Object.freeze({...step})))
  });
})();
