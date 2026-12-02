(() => {
  'use strict';

  const documents = [
    {
      id:'2021-category-volunteer-opportunity-notice', order:1, page:5, sourcePage:22,
      target:'volunteer-notice', title:'Volunteer opportunities notice sent to Hong Kong charities',
      documentType:'慈善機構義工招募通告', writer:'Events Horizon', intendedReader:'香港慈善機構',
      date:'截止日期：25 April 2021', sourceReference:'Part 1 明確指向 charity notice',
      initialTasks:['A'], possibleFinalTasks:['A'], excluded:false,
      initialExplanation:'Boss Letter 明確叫 Nico 先看這份通告，所以先暫定歸入 Task A。此刻只確認來源路線，不抽取工作要求。',
      verificationReminder:'稍後逐句閱讀時，才核對通告列出的要求與申請者資料；現在不要把標題當成答案。',
      revisionGuidance:'若後續文件更新條件，以較新而且已確認的決定為準；通告仍保留作早期要求的來源。',
      risk:'通告說明招募條件，但不會單獨告訴你最終遴選結果。'
    },
    {
      id:'2021-category-charity-google-forms', order:2, page:5, sourcePage:22,
      target:'charity-forms', title:'Hong Kong Charity Google Forms',
      documentType:'兩間慈善機構提交的 Google Form', writer:'Refugee Sanctuary／Changing Young Lives', intendedReader:'Events Horizon',
      date:'於 25 April 2021 截止前提交', sourceReference:'未被 Boss Letter 直接點名；與招募通告相連',
      initialTasks:['A'], possibleFinalTasks:['A'], excluded:false,
      initialExplanation:'文件類型是招募申請表，並緊接 Task A 的義工通告；因此先標 Task A。',
      verificationReminder:'稍後要把兩份申請資料與正式要求逐項核對，不能只憑機構名稱或描述判斷。',
      revisionGuidance:'保留兩份申請的原始分類；後續只修正「哪些欄位真正可用」，不改寫申請者提供的資料。',
      risk:'同頁有兩份申請，容易把一間機構的資料錯配到另一間。'
    },
    {
      id:'2021-category-geeta-singh-letter', order:3, page:7, sourcePage:24,
      target:'singh-letter', title:'Letter to the Editor of the Hong Kong Press & Journal from Ms. Geeta Singh',
      documentType:'報章讀者來函', writer:'Geeta Singh', intendedReader:'報章編輯及公眾讀者',
      date:'24 April 2021', sourceReference:'Part 1 明確指向 Ms Singh 的 letter to the editor',
      initialTasks:['B'], possibleFinalTasks:['B'], excluded:false,
      initialExplanation:'Boss Letter 要 Nico 回應 Ms Singh 的投訴，標題亦完全吻合，所以先標 Task B。',
      verificationReminder:'稍後才逐項找出投訴；現在只確認這是「問題來源」，不是主辦方回應。',
      revisionGuidance:'近讀時把每項投訴與較新的正式回應配對；不要把投訴本身寫成已確認事實。',
      risk:'讀者來函反映投訴者觀點，與 Events Horizon 的最後決定並不相同。'
    },
    {
      id:'2021-category-phone-transcript', order:4, page:8, sourcePage:25,
      target:'phone-transcript', title:'Transcript of phone conversation between Sana Javed and Leon Barnes',
      documentType:'電話對話逐字稿', writer:'Sana Javed（記錄）', intendedReader:'Events Horizon 同事',
      date:'12 April 2021', sourceReference:'Part 1 明確提示 Sana 與 Mr Barnes 的 transcript',
      initialTasks:['B'], possibleFinalTasks:['B'], excluded:false,
      initialExplanation:'Boss Letter 把這份 transcript 列為 Task B 的補充來源，所以先標 Task B。',
      verificationReminder:'這是較早的外部做法與建議；稍後要核對 Victoria Cup 委員會是否正式採用。',
      revisionGuidance:'以 26 April 的委員會紀錄判斷哪些做法已獲接受；保留逐字稿作方案來源。',
      risk:'其他賽事的做法不能自動當成 Victoria Cup 的最後決定。'
    },
    {
      id:'2021-category-bon-accord-news', order:5, page:9, sourcePage:26,
      target:'bon-accord-news', title:'Bon Accord News article · 22 April 2021',
      documentType:'新聞報道、網上投票與讀者留言', writer:'Bon Accord News 記者／受訪者／留言者', intendedReader:'公眾讀者',
      date:'22 April 2021', sourceReference:'Part 1 明確指向 Bon Accord News article',
      initialTasks:['C'], possibleFinalTasks:['C'], excluded:false,
      initialExplanation:'Boss Letter 指定這篇報道為海報問題的閱讀起點，先標 Task C。',
      verificationReminder:'稍後要分清新聞事實、贊助商說法、投票結果及留言意見；此刻不摘錄批評內容。',
      revisionGuidance:'近讀時按來源身分保存不同觀點，再與其他 C 類來源交叉核對。',
      risk:'同一頁混合多種聲音，不能把每句留言都當成可靠或同等重要的證據。'
    },
    {
      id:'2021-category-summer-li-interview', order:6, page:10, sourcePage:27,
      target:'summer-li-interview', title:'Interview with singer Summer Li from Sonic Attack online magazine',
      documentType:'網上雜誌訪問逐字稿', writer:'Sonic Attack Reporter／Summer Li', intendedReader:'Sonic Attack 讀者',
      date:'日期未列明', sourceReference:'由 Bon Accord News 留言間接引向，Boss Letter 未直接點名',
      initialTasks:['C'], possibleFinalTasks:['C'], excluded:false,
      initialExplanation:'標題本身未寫 Task C，但上一份新聞來源把讀者引向這篇訪問；先作間接的 Task C 分類。',
      verificationReminder:'稍後才核對訪問是否真的談及同一張 Victoria Cup 海報，以及哪些說法可支援重設理由。',
      revisionGuidance:'若近讀後發現只屬一般評論，可縮小使用範圍；原始「間接 C」分類仍保留。',
      risk:'名人意見不是主辦方決定，也不是所有句子都與任務有關。'
    },
    {
      id:'2021-category-committee-minutes', order:7, page:6, sourcePage:23,
      target:'committee-minutes', title:'Minutes of the Victoria Cup Committee meeting',
      documentType:'正式委員會會議紀錄', writer:'Victoria Cup Committee 記錄者', intendedReader:'委員會及 Events Horizon 內部人員',
      date:'26 April 2021, 2.00 pm', sourceReference:'Boss Letter 未直接點名；由議程標題發現',
      initialTasks:['A','B'], possibleFinalTasks:['A','B'], excluded:false,
      initialExplanation:'頁面同時出現慈善／義務球童及門票／Fanzone 議程，因此先作 Task A + Task B 多任務分類。',
      verificationReminder:'稍後要按議程分開閱讀，並辨認提議、反對意見與正式通過的決定。',
      revisionGuidance:'保留 A+B 頁面分類；近讀時把每段只送到相關任務，不可整頁複製到兩篇文章。',
      risk:'同一文件支援多個任務，亦同時包含建議和最後決定，最容易交叉污染。'
    },
    {
      id:'2021-category-listening-concerns-arrangements', order:8, page:3, sourcePage:20,
      target:'listening-concerns-arrangements', title:'Concerns about Tournament and Special Arrangements',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 的 Task B 要回應 Ms Singh「complaining about various issues」及主辦方回應；此欄標題範圍較廣',
      initialTasks:['B'], possibleFinalTasks:['B'], excluded:false,
      initialExplanation:'只看 Boss Letter，Task B 要整理 Ms Singh 對賽事的各項投訴並交代主辦方回應；「Concerns … and Special Arrangements」與這組要求最接近，所以先在本分欄蓋 B。',
      verificationReminder:'Stage 3 才核對欄內哪些錄音分支真正回應 Task B；其他賽事疑慮仍要排除。',
      revisionGuidance:'聆聽後只保留符合 Task B 合約的分支；不要把整個大欄目視為可用證據。',
      risk:'欄名過闊，相關分欄內仍可能混有與三篇寫作無關的內容。'
    },
    {
      id:'2021-category-listening-tickets', order:9, page:3, sourcePage:20,
      target:'listening-tickets', title:'Tickets',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 沒有提及 tickets；此刻不可借用 Ms Singh 來函或其他文件的內容',
      initialTasks:[], possibleFinalTasks:[], excluded:true,
      initialExplanation:'只看 Boss Letter，三項工作都沒有寫出門票要求；因此不能預先把「Tickets」判給 Task B，這個分欄加問號並用紅線劃去。',
      verificationReminder:'Stage 2 的判斷只能來自 Boss Letter；不可因稍後文件或錄音可能談及門票而倒推這一步。',
      revisionGuidance:'保留這個按 Boss Letter 作出的初始不採用判斷；後續階段如發現新證據，另行記錄，不可改寫 Stage 2 的依據。',
      risk:'最容易把 Ms Singh 來函、委員會紀錄或錄音中的後見資訊偷渡回 Stage 2。'
    },
    {
      id:'2021-category-listening-activity-day', order:10, page:3, sourcePage:20,
      target:'listening-activity-day', title:'Activity Day',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 的 A、B、C 任務合約均沒有要求介紹 Activity Day',
      initialTasks:[], possibleFinalTasks:[], excluded:true,
      initialExplanation:'只看 Boss Letter，三項寫作都沒有要求介紹 Activity Day；因此只在這個分欄加問號並用紅線劃去。',
      verificationReminder:'聆聽時仍可做筆記，但不可因它出現在筆記表便搬進 A、B 或 C。',
      revisionGuidance:'除非後續任務指示明確改變，這個分欄維持不採用。',
      risk:'它可能提及 Lara 或活動安排，但人物相同不代表回答了三項寫作。'
    },
    {
      id:'2021-category-listening-charities', order:11, page:3, sourcePage:20,
      target:'listening-charities', title:'Charities',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 的 Task A 明確要求解釋慈善機構遴選及後續支援',
      initialTasks:['A'], possibleFinalTasks:['A'], excluded:false,
      initialExplanation:'只看 Boss Letter，Task A 已明確要求寫給 Refugee Sanctuary，解釋落選原因及如何支援其慈善工作；所以「Charities」分欄蓋 A。',
      verificationReminder:'Stage 3 才確認欄內哪些錄音資料回答 Task A 的指定內容。',
      revisionGuidance:'聆聽後按 Task A 的內容清單分流，不把一般慈善背景當作完成答案。',
      risk:'同一欄可能提到多間機構或不同安排，稍後要避免對象錯配。'
    },
    {
      id:'2021-category-listening-advertising', order:12, page:3, sourcePage:20,
      target:'listening-advertising', title:'Advertising',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 的 Task C 明確要求解釋 Victoria Cup 宣傳海報為何必須重設',
      initialTasks:['C'], possibleFinalTasks:['C'], excluded:false,
      initialExplanation:'只看 Boss Letter，Task C 已明確指出 promotional poster 受到批評並要求解釋重設原因；所以「Advertising」分欄蓋 C。',
      verificationReminder:'現在不揭示錄音答案；Stage 3 才確認哪些資料是重設海報的理由。',
      revisionGuidance:'聆聽後只保留與指定海報及重設原因直接相關的內容。',
      risk:'一般宣傳意見未必回答 Alfred 需要知道的確切原因。'
    },
    {
      id:'2021-category-listening-contact-details', order:13, page:3, sourcePage:20,
      target:'listening-contact-details', title:'Contact Details',
      documentType:'錄音筆記表分欄', writer:'卷面預設欄目', intendedReader:'Nico 個人筆記',
      date:'日期未列明', sourceReference:'Boss Letter 已指定三項成品的收件人，亦沒有要求補充任何聯絡資料',
      initialTasks:[], possibleFinalTasks:[], excluded:true,
      initialExplanation:'只看 Boss Letter，三項寫作都不要求補充聯絡資料；因此只在這個分欄加問號並用紅線劃去。',
      verificationReminder:'聯絡資料可供行政跟進，但不屬 A、B、C 的寫作內容。',
      revisionGuidance:'除非後續任務指示明確要求聯絡方法，這個分欄維持不採用。',
      risk:'電話或聯絡方法看似具體，卻不能回答遴選、投訴或海報問題。'
    }
  ];

  window.EDMUND_2021_B2_SUPER_CURATION_PART2 = Object.freeze({
    version:'2021-b2-stage2-v3',
    documents:Object.freeze(documents.map(item => Object.freeze(item)))
  });
})();
