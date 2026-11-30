(() => {
  'use strict';

  const documents = [
    {
      id:'p2-doc-note-sheet', printedPage:3, domSection:'#df3', targetSelector:'#p1-source-zoom',
      title:'Listening note-taking sheet for the World City Travel Zoom meeting', shortTitle:'Zoom meeting 筆記表',
      documentType:'聆聽筆記表', writerSpeaker:'Avery Goh、Shane Lee、Dr David Atkinson（錄音說話者）', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom'], initialTasks:['A','B','C'], possibleRevisedTasks:['A','B','C'],
      stage1Known:'Stage 1 已明示：Zoom meeting 對三項任務都有用；這只確定整份筆記表的入口，不等於每個欄目都適用。',
      decisionPrompt:'先保留整頁 A + B + C；下一步開始逐一判斷每個錄音欄目。',
      reason:'Boss letter 說錄音討論 all of the above；筆記表欄目同時覆蓋事故、補償和 Adventure Fishing Tour，但未聆聽前不能確認每欄內容。',
      initial:'Boss letter 已確認 Zoom meeting 覆蓋三項任務，所以整份筆記表先標 Task A + B + C；這不表示每個欄目都適用。',
      revision:'完成聆聽後才按欄目分流：事故資料歸 Task A，取消航程補償歸 Task B，Adventure Fishing Tour 歸 Task C；其餘香港活動是干擾。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-guided', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-guided',
      title:'Guided Nature Walk', shortTitle:'Podcast · Guided Nature Walk',
      documentType:'錄音筆記分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom'], initialTasks:[], possibleRevisedTasks:[], possibleRevisedExcluded:true, requiresDecision:true,
      stage1Known:'Stage 1 只說整段 Zoom meeting 對三項任務有用，沒有替 Guided Nature Walk 分類。',
      decisionPrompt:'核對三份 task contract：這個活動不能直接支援事故報告、取消航程跟進或 Fishing Tour 廣告，因此本步排除。',
      reason:'這是 B1 的香港活動分支，與雙體船事故、取消航程補償及 Adventure Fishing Tour 均無關。',
      initial:'這一欄在 Stage 1 未被定義；本步才把它與三份 task contract 對照，確認不屬 Tasks A–C。',
      revision:'讀完整段後仍排除：日期、時間、長度和集合地點都不屬 Tasks A–C。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-bird', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-bird',
      title:'Bird Watching Tour', shortTitle:'Podcast · Bird Watching Tour',
      documentType:'錄音筆記分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom'], initialTasks:[], possibleRevisedTasks:[], possibleRevisedExcluded:true, requiresDecision:true,
      stage1Known:'Stage 1 沒有把 Bird Watching Tour 指向任何 B2 任務。',
      decisionPrompt:'改動時間、報名不足和投訴都不能直接滿足 A、B 或 C 的內容要求，因此本步排除。',
      reason:'觀鳥團是另一個 B1 活動；改動時間和報名不足都不屬 2024 B2 的三項工作。',
      initial:'這一欄在 Stage 1 未被定義；本步才按內容用途確認它不屬 A、B 或 C。',
      revision:'讀完整段後仍排除：7:30am、9:30am、投訴和報名資料均不屬 Tasks A–C。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-catamaran', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-catamaran',
      title:'Sydney Whale Watching Cruise — Catamaran Accident', shortTitle:'Podcast · Catamaran Accident',
      documentType:'錄音筆記總分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom'], initialTasks:[], possibleRevisedTasks:['A','B'], requiresDecision:true,
      stage1Known:'Stage 1 只建立 Zoom meeting 的整體路線，沒有替 Catamaran Accident 總分支加 A/B stamp。',
      decisionPrompt:'Review Board findings 服務 Task A，Compensation 服務 Task B；因此本步把總分支標為 A + B。',
      reason:'總分支同時容納 Task A 的 Review Board 結論和 Task B 的取消航程補償；兩者不可混寫。',
      initial:'這是新的本地決定邊界；本步按兩個子分支與 task contract 的關係建立 A + B 分類。',
      revision:'聆聽後仍維持 A + B；真正內容要分別送到事故報告和客戶跟進電郵。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-findings', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-findings',
      title:'Findings of the Review Board', shortTitle:'Podcast · Review Board findings',
      documentType:'錄音筆記子分支', writerSpeaker:'Zoom meeting speakers／Review Board findings', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom','p1-route-task-a-accident-documents'], initialTasks:[], possibleRevisedTasks:['A'], requiresDecision:true,
      stage1Known:'Stage 1 知道事故文件支援 Task A，但沒有把錄音中的 Findings 子欄逐項定義。',
      decisionPrompt:'正式 Review Board 結論直接寫進 incident report，因此本步才加 Task A stamp。',
      reason:'此子分支承載 Review Board 對 Captain Moby 的正式結論，直接支援 incident report。',
      initial:'這個錄音子欄要獨立分類；正式調查結論直接支援 incident report，所以本步標 Task A。',
      revision:'讀後仍只歸 Task A，並與會議紀錄中的保障船員安全和減少損毀交叉核對。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-compensation', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-compensation',
      title:'Compensation for participants of the cancelled cruise', shortTitle:'Podcast · Compensation',
      documentType:'錄音筆記子分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom','p1-route-task-b-shane-email'], initialTasks:[], possibleRevisedTasks:['B'], requiresDecision:true,
      stage1Known:'Stage 1 建立了 Task B 的書面來源路線，但沒有替錄音的 Compensation 子欄分類。',
      decisionPrompt:'取消航程參加者的額外補償流入客戶跟進電郵，因此本步才加 Task B stamp。',
      reason:'此子分支交代取消航程參加者的額外補償，對應 follow-up email。',
      initial:'這個錄音子欄按內容用途獨立分類；補償資料直接支援 follow-up email，所以本步標 Task B。',
      revision:'讀後仍只歸 Task B；不要把筆記標題本身抄進客戶電郵。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-exhibition', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-exhibition',
      title:'Insects and Reptiles Exhibition', shortTitle:'Podcast · Insects and Reptiles',
      documentType:'錄音筆記分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom'], initialTasks:[], possibleRevisedTasks:[], possibleRevisedExcluded:true, requiresDecision:true,
      stage1Known:'Stage 1 沒有把 Insects and Reptiles Exhibition 指向任何 B2 任務。',
      decisionPrompt:'展覽內容與事故、補償及 Fishing Tour 三份 task contract 均無直接關係，因此本步排除。',
      reason:'昆蟲及爬蟲展覽是另一項活動；蜻蜓、Blue Tail 和攝影比賽資料均不屬 Tasks A–C。',
      initial:'這一欄在 Stage 1 未被定義；本步按 task relevance 確認它不屬 Tasks A–C。',
      revision:'讀完整段後仍排除；有趣不等於符合 task contract。',
      sourceStatus:'available'
    },
    {
      id:'p2-podcast-fishing', printedPage:3, domSection:'#df3', targetSelector:'#p2-podcast-fishing',
      title:'Adventure Fishing Tour', shortTitle:'Podcast · Adventure Fishing Tour',
      documentType:'錄音筆記分支', writerSpeaker:'Zoom meeting speakers', reader:'Nico Lin／考生', date:'未列明',
      part1SourceRefs:['p1-route-cross-zoom','p1-task-c-contract'], initialTasks:[], possibleRevisedTasks:['C'], requiresDecision:true,
      stage1Known:'Stage 1 知道 Task C 要宣傳 Adventure Fishing Tour，但沒有替這個錄音欄目加 stamp。',
      decisionPrompt:'白沙灘、捕捉貝類等旅客體驗直接滿足 Task C 的宣傳內容要求，因此本步標 Task C。',
      reason:'此分支提供 Adventure Fishing Tour 的旅客體驗，直接支援 YouTube advertisement script。',
      initial:'這個錄音欄目要獨立分類；旅客體驗直接支援 YouTube advertisement script，所以本步標 Task C。',
      revision:'讀後仍只歸 Task C；宣傳時呈現旅客體驗，不交代內部會議過程。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-radio-transcript', printedPage:5, domSection:'#df5', targetSelector:'#p1-source-accident-documents',
      title:'Transcript of radio communication between Captain Moby and control centre', shortTitle:'Captain Moby 無線電通訊',
      documentType:'無線電通訊謄本', writerSpeaker:'Captain Moby、control centre', reader:'事故調查／公司內部讀者', date:'27 March',
      part1SourceRefs:['p1-route-task-a-accident-documents'], initialTasks:['A'], possibleRevisedTasks:['A'],
      stage1Known:'Stage 1 已明示：事故文件路線支援 Task A。',
      decisionPrompt:'保留 A 作暫定分類；讀完通訊後檢查是否出現其他任務用途。',
      reason:'內容只圍繞雙體船在 Sydney Harbour 的航行情況、天氣警告與撞船經過，直接支援事故報告。',
      initial:'文件標題和 Boss letter 的事故來源路線都指向 Task A；先作單一任務暫標。',
      revision:'讀完三段通訊仍只歸 Task A。訊號缺口要保留為未知，不可自行補全。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-sydney-times', printedPage:6, domSection:'#df6', targetSelector:'#p1-source-sydney-times',
      title:'Catamaran Caught by the Weather', shortTitle:'Sydney Times 新聞報道',
      documentType:'報章新聞', writerSpeaker:'The Sydney Times／World City Travel spokesperson', reader:'公眾讀者', date:'29 March',
      part1SourceRefs:['p1-route-task-a-accident-documents','p1-route-task-c-sydney-times'], initialTasks:['C'], possibleRevisedTasks:['A','B','C'],
      stage1Known:'Stage 1 明示 Sydney Times 是 Task C 的入口，亦把事故文件路線連到本頁；因此 C 只是起點，不是全文結論。',
      decisionPrompt:'讀完整篇後，分別檢查事故、取消／退款及 Fishing Tour 日期是否服務 A、B、C。',
      reason:'Boss letter 明確為 Task C 指向這篇報道；全文也交代事故原因及調查（A）、取消和退款（B），所以讀後要擴展為三任務來源。',
      initial:'依 Boss letter 的明示路線先標 Task C；這只是入手點，不代表整篇報道只服務廣告。',
      revision:'讀完後改為 Task A + B + C：事故經過／初步原因、取消及全數退款、Fishing Tour 原定日期分屬三項任務。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-sms', printedPage:7, domSection:'#df7', targetSelector:'#p1-source-sms',
      title:'SMS messages between David Atkinson and Captain Moby', shortTitle:'David 與 Moby 短訊',
      documentType:'短訊對話', writerSpeaker:'Dr David Atkinson、Captain Moby', reader:'彼此；其後轉交 Avery Goh', date:'31 March',
      part1SourceRefs:['p1-route-cross-sms'], initialTasks:['A','B','C'], possibleRevisedTasks:['A','B','C'],
      stage1Known:'Stage 1 已明示：這串 SMS 對 A、B、C 都有用。',
      decisionPrompt:'保留整串 A + B + C；真正摘錄時仍須逐句分流。',
      reason:'Boss letter 明說短訊對 all of these tasks 有用；對話分別涉及事故（A）、取消航程後續與延長安排（B）、David 的旁述與宣傳身份（C）。',
      initial:'Boss letter 已授權把這串短訊暫標為 Task A + B + C；仍須逐句判斷，不能把每句私訊都當公司決定。',
      revision:'讀後仍保留 A + B + C，但要分開摘錄；私人寒暄及未確認宣傳建議不可自動收入成品。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-shane-email', printedPage:8, domSection:'#df8', targetSelector:'#p2-source-shane-email',
      title:'Email from Shane Lee to Avery Goh', shortTitle:'Shane Lee 電郵',
      documentType:'內部電郵', writerSpeaker:'Shane Lee', reader:'Avery Goh', date:'2 April, 09:32AM',
      part1SourceRefs:['p1-route-task-b-shane-email'], initialTasks:['B'], possibleRevisedTasks:['B','C'],
      stage1Known:'Stage 1 明示先用 Shane Lee 電郵處理 Task B。',
      decisionPrompt:'讀後檢查後兩段的 Fishing Tour 餐飲、日期及音樂是否亦直接支援 Task C。',
      reason:'Boss letter 指定先用此電郵處理 Task B；後兩段同時提出 Fishing Tour 自助午餐、休團日和現場音樂，亦是 Task C 候選資料。',
      initial:'依 Boss letter 先標 Task B；先把它視為取消航程跟進電郵的入口。',
      revision:'讀後擴展為 Task B + C。Task C 的餐飲、日期及音樂仍要和較新的 10 April 會議紀錄核對。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-booking-calendar', printedPage:8, domSection:'#df8', targetSelector:'#p2-source-booking-calendar',
      title:'World City Travel cruise booking calendar', shortTitle:'賞鯨航程預訂日曆',
      documentType:'預訂日曆／圖表', writerSpeaker:'World City Travel', reader:'公司內部職員', date:'未列明',
      part1SourceRefs:['p1-route-task-b-shane-email'], initialTasks:['B'], possibleRevisedTasks:['B'],
      stage1Known:'Stage 1 的 Task B 路線同頁指向 Shane Lee 電郵及 booking calendar。',
      decisionPrompt:'把日曆視為獨立文件，檢查它是否只用來確認免費替代航程日期。',
      reason:'日曆列出本季替代賞鯨航程的可用星期，配合補償安排及跟進電郵，只支援 Task B。',
      initial:'同頁不等於同文件。這張日曆先獨立標 Task B，用來核對可供參加者選擇的航程。',
      revision:'讀後仍只歸 Task B；必須結合 10 April 會議紀錄，才能知道為何要向參加者交代可用日期。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-yacht-brochure', printedPage:9, domSection:'#df9', targetSelector:'#df9 .page-head',
      title:'Extract from Luxury Yachts sales brochure', shortTitle:'Luxury Yachts 銷售冊',
      documentType:'產品銷售冊節錄', writerSpeaker:'Luxury Yachts', reader:'潛在遊艇買家', date:'2023–2026 models',
      part1SourceRefs:['p1-task-c-yacht-content'], initialTasks:[], possibleRevisedTasks:['C'], requiresDecision:true,
      stage1Known:'Stage 1 只建立「新豪華遊艇如何提升體驗」的內容要求，沒有直接指定 Data File 第 9 頁。',
      decisionPrompt:'銷售冊的型號、速度和設施直接支援 Task C；再用其他來源核對實際使用型號。',
      reason:'Boss letter 要解釋新豪華遊艇如何提升顧客體驗；銷售冊提供型號、速度與設施候選資料，只支援 Task C。',
      initial:'這一頁未被 Stage 1 明示分類；本步按文件內容與 task contract 建立 Task C 暫定分類。',
      revision:'讀後仍歸 Task C。要再用其他來源確認實際型號；未開售的 D79XF 明顯不能直接當作現有 tour 賣點。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-staff-minutes', printedPage:10, domSection:'#df10', targetSelector:'#df10 .page-head',
      title:'Minutes of World City Travel Staff Meeting', shortTitle:'World City Travel 職員會議紀錄',
      documentType:'會議紀錄', writerSpeaker:'Nico Lin（secretary）；Shane Lee、Avery Goh、Captain Moby（發言）', reader:'World City Travel 內部職員', date:'10 April, 10:00AM',
      part1SourceRefs:['p1-route-task-a-accident-documents','p1-task-b-latest-decisions','p1-task-c-yacht-content'], initialTasks:['A'], possibleRevisedTasks:['A','B','C'],
      stage1Known:'Stage 1 的事故文件路線先把本頁指向 Task A；B、C 的用途要讀完整份會議紀錄才確定。',
      decisionPrompt:'以 A 作暫定入口，再檢查後半的補償和 Fishing Tour 更新是否改變分類。',
      reason:'事故來源路線先指向 Task A；會議後半同時確認補償與航程（B）及 Fishing Tour 餐飲、日期、音樂更新（C），而且日期較早期來源新。',
      initial:'文件開首談事故調查，先標 Task A；讀完整份紀錄前不要假定只有事故資料。',
      revision:'讀後改為 Task A + B + C。10 April 的正式決定可修正較早電郵或報道中的安排。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-company-handbook', printedPage:11, domSection:'#df11', targetSelector:'#p1-source-handbook',
      title:'Extract from World City Travel company handbook', shortTitle:'公司手冊節錄',
      documentType:'公司手冊／事故報告指引', writerSpeaker:'World City Travel', reader:'公司僱員', date:'未列明',
      part1SourceRefs:['p1-route-task-a-handbook-missing'], initialTasks:['A'], possibleRevisedTasks:['A'],
      stage1Known:'Stage 1 明示公司手冊用來建立 incident report 的內容要求，因此暫定 Task A。',
      decisionPrompt:'保留 A，並以手冊列出的背景、成因及覆核結果建立 incident report 欄目。',
      reason:'Boss letter 明確要求先看手冊；DF11 原頁確認手冊專門規定事故報告的背景資料、成因、覆核結果和責任，因此只支援 Task A。',
      initial:'依 Boss letter 先標 Task A；現在可在 DF11 原頁核對事故報告的指定內容結構。',
      revision:'讀後仍只歸 Task A；手冊提供報告欄目，不提供這宗事故的具體事實。',
      sourceStatus:'available'
    },
    {
      id:'p2-doc-david-biography', printedPage:11, domSection:'#df11', targetSelector:'#p2-source-biography',
      title:'Biography of David Atkinson on the World City Travel website', shortTitle:'David Atkinson 網站傳記',
      documentType:'公司網站人物傳記', writerSpeaker:'World City Travel', reader:'網站訪客／潛在顧客', date:'未列明',
      part1SourceRefs:['p1-cross-sms-route-cue','p1-route-cross-sms'], initialTasks:[], possibleRevisedTasks:['B','C'], requiresDecision:true,
      stage1Known:'Stage 1 只說 SMS 對三項任務有用；沒有直接把 Data File 第 11 頁的 David biography 分到 B 或 C。',
      decisionPrompt:'逐句判斷兩條用途：免費 Aqua Vita 相片支援 B；David 的專業名聲、代表作和遊艇身份支援 C。',
      reason:'DF11 原頁同時提供 Task B 的免費 Aqua Vita 相片補償，以及 Task C 的 David 名聲、2013《The Life of Whales》和遊艇身份。',
      initial:'這一頁未被 Stage 1 明示分類；本步按原頁內容與 task contract 建立 Task B + C 暫定分類。',
      revision:'讀後保留 B + C；只選相片、專業名聲、最著名作品及旅行團相關資料，排除出生和學歷等背景。',
      sourceStatus:'available'
    }
  ];

  window.EDMUND_2024_B2_SUPER_CURATION_PART2 = {
    version:'2024-b2-part2-v6',
    sourceVersion:'2024_B2_Fact_Line_Deep_Analysis_v2.2_2026-11-13',
    exactStepCount:documents.length,
    documents
  };
})();
