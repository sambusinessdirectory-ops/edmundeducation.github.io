(() => {
  'use strict';

  const steps = [
    {
      id:'p1-writer-name', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'You are Nico Lin.',
      title:'先確認寫作者身分', kind:'hint', typeLabel:'角色提示',
      explanation:['你要以 Nico Lin 的身分完成三項工作。這是寫作者身分，不是可直接搬進成品的內容。'],
      help:'看到「You are ...」時，先在草稿頂部記下角色姓名，避免署名或人稱錯誤。'
    },
    {
      id:'p1-writer-employer', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'You work for World City Travel',
      title:'確認代表哪個機構', kind:'hint', typeLabel:'角色提示',
      explanation:['Nico 代表 World City Travel 工作。三篇文字都應維持公司職員的立場。'],
      help:'機構身分控制觀點；除非文類需要，不必逐字自我介紹。'
    },
    {
      id:'p1-writer-role-secretary', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'You are a secretary to the manager at World City Travel, Ms Avery Goh.',
      title:'確認職位與上司', kind:'hint', typeLabel:'角色提示',
      explanation:['Nico 是經理 Avery Goh 的秘書。這解釋他為何接收並執行下方電郵中的工作指示。'],
      help:'把「誰下指示」和「最後文字寫給誰」分開；兩者未必相同。'
    },
    {
      id:'p1-instruction-authority', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'Ms Goh has asked you to do some tasks.',
      title:'Avery 是任務指示者', kind:'hint', typeLabel:'指示權限',
      explanation:['Avery 有權分派工作；她在電郵中使用的 need、make sure 和 refer to 都應視為正式要求。'],
      help:'指示者的身分決定句子權重，但不是成品內容。'
    },
    {
      id:'p1-global-source-authority', page:2, sourcePage:2, selector:'#p1-situation-source-authority', phrase:'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.',
      title:'建立三類正式來源', kind:'hint', typeLabel:'總體來源規則',
      explanation:['資料要來自 Question-Answer Book、Data File 和錄音。不能憑常識補寫卷內沒有的事實。'],
      help:'Part 1 只建立來源路線；Data File 和錄音的答案留待後續階段。'
    },
    {
      id:'p1-letter-recipient', page:4, sourcePage:4, selector:'#p1-letter-to', phrase:'Nico Lin', quote:'To: Nico Lin',
      title:'Boss letter 的收件人', kind:'hint', typeLabel:'收件人提示',
      explanation:['這封工作電郵直接寄給 Nico，也就是考生扮演的角色。它確認命令適用於你。'],
      help:'收件人欄確認執行者，不等於三篇成品各自的讀者。'
    },
    {
      id:'p1-letter-writer', page:4, sourcePage:4, selector:'#p1-letter-from', phrase:'Avery Goh', quote:'From: Avery Goh',
      title:'Boss letter 的寫作者', kind:'hint', typeLabel:'指示來源',
      explanation:['電郵由經理 Avery Goh 發出。後面的工作要求不是一般建議。'],
      help:'把 Avery 的指示權限和每項成品的最終讀者分開。'
    },
    {
      id:'p1-letter-date', page:4, sourcePage:4, selector:'#p1-letter-sent', phrase:'Saturday 13th April 10:05AM', quote:'Sent: Saturday 13th April 10:05AM',
      title:'日期控制資料先後', kind:'hint', typeLabel:'時間與版本提示',
      explanation:['這是 4 月 13 日發出的工作指示。它提醒你稍後整合來源時要留意較新的決定，但日期本身不是三篇成品要抄寫的內容。'],
      help:'把日期記在來源時間線，不要誤當事故日期或活動日期。'
    },
    {
      id:'p1-letter-subject', page:4, sourcePage:4, selector:'#p1-letter-subject', phrase:'Tasks for our Sydney tours', quote:'Subject: Tasks for our Sydney tours',
      title:'主旨界定工作範圍', kind:'hint', typeLabel:'工作範圍提示',
      explanation:['三項工作都圍繞 World City Travel 的悉尼活動。主旨只是總方向，不能取代每項具體要求。'],
      help:'先記範圍，再逐項拆解文類、讀者、內容和來源。'
    },
    {
      id:'p1-greeting-not-content', page:4, sourcePage:4, selector:'#p1-letter-greeting', phrase:'Hi Nico,',
      title:'稱呼不是可用內容', kind:'noise', typeLabel:'不寫入答案',
      explanation:['「Hi Nico」只屬原工作電郵的稱呼。事故報告、客戶電郵和 YouTube 廣告都不能照抄這個稱呼。'],
      help:'分析信件時保留稱呼的文類功能，但不要收入內容筆記。'
    },
    {
      id:'p1-context-two-activities', page:4, sourcePage:4, selector:'#p1-letter-context', phrase:'we run two main activities in Sydney, Australia that follow the big marine migration seasons: the Sydney Whale Watching Cruise held on a catamaran, and the Adventure Fishing Tour held on a luxury yacht.',
      title:'分清兩項活動與載具', kind:'hint', typeLabel:'情境與分流提示',
      explanation:['這句把 Sydney Whale Watching Cruise 配對 catamaran，把 Adventure Fishing Tour 配對 luxury yacht。它主要防止你把兩個任務的船隻混淆。'],
      help:'把兩項活動分成兩欄；不要把這段背景整句搬進任何成品。'
    },
    {
      id:'p1-context-vague-evaluation', page:4, sourcePage:4, selector:'#p1-letter-context', phrase:'Things have not been great there recently',
      title:'含糊評語不可當證據', kind:'noise', typeLabel:'不可直接使用',
      explanation:['「情況不太好」是內部概括，沒有提供可核實的事故、補償或宣傳資料。'],
      help:'遇到含糊評語，繼續找具體事件和要求。'
    },
    {
      id:'p1-context-accident-topic', page:4, sourcePage:4, selector:'#p1-letter-context', phrase:'due to the accident the World City Travel catamaran was involved in.',
      title:'找出 Task A 事故主題', kind:'A', task:'A', typeLabel:'Task A 情境',
      explanation:['這句確認 World City Travel 的雙體船涉及事故，但沒有交代事故細節。具體事實要在後續來源核實。'],
      help:'現在只鎖定主題，不要提前從其他文件搬入事故答案。'
    },
    {
      id:'p1-three-task-assignment', page:4, sourcePage:4, selector:'#p1-letter-context', phrase:'I need you to work on a number of tasks for me',
      title:'先辨認三項成果', kind:'hint', typeLabel:'任務分派',
      explanation:['Avery 正式分派多項工作。下方 First、Moving on、Finally 依次對應 Task A、B、C。'],
      help:'先把三項成果分開，避免把要求混成一篇文字。'
    },
    {
      id:'p1-internal-purpose-qualification', page:4, sourcePage:4, selector:'#p1-letter-context', phrase:'as we try to fix the fallout and move on.',
      title:'內部目的只控制語氣', kind:'hint', typeLabel:'限制與語氣',
      explanation:['共同目的包括記錄事故、修補客戶關係和推廣新活動。「move on」是內部說法，不宜直接告訴受影響客戶。'],
      help:'把內部目的轉化成合適語氣，不要原句照抄。'
    },
    {
      id:'p1-task-a-contract', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'complete the internal incident report for the catamaran accident.', point:'1',
      title:'Task A · 文類、讀者與主題', kind:'A', task:'A', typeLabel:'Task A 任務合約',
      contract:['文類：internal incident report','讀者：公司內部','主題：catamaran accident'],
      explanation:['文類是內部事故報告；讀者關係是公司內部；主題只限雙體船事故。語氣應客觀、精簡。'],
      help:'這是寫作合約，不是事故事實。先記文類和範圍。'
    },
    {
      id:'p1-task-a-handbook-route-cue', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'the guidelines from the company handbook for what we include in incident reports',
      title:'Task A · 指定結構來源', kind:'hint', task:'A', typeLabel:'來源提示',
      explanation:['公司手冊應列出事故報告要包括的資料類別。這是一條來源路線，不是 3 月 27 日事故的具體證據。'],
      help:'下一步只確認手冊位置和供應狀態。'
    },
    {
      id:'p1-route-task-a-handbook-missing', page:11, sourcePage:11, selector:'#p1-source-handbook',
      quote:'Company handbook guidelines → Data File page 11', title:'來源路線 · 公司手冊', kind:'route', task:'A', sourceJump:true, sourceStatus:'available', sourceLabel:'DF 11 · Company handbook',
      explanation:['已在 Data File 第 11 頁找到公司手冊的事故報告指引。這一步只確認指定結構來源；逐句內容留待 Data File 階段取證。'],
      help:'先確認手冊提供報告欄目，再回到指示句繼續。'
    },
    {
      id:'p1-task-a-reading-order', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'so start there.',
      title:'Task A · 先讀結構再找證據', kind:'hint', task:'A', typeLabel:'閱讀次序',
      explanation:['Avery 要 Nico 先用手冊確定報告欄目，再到其他文件搜集每欄的事實。'],
      help:'這是工作程序，不要寫進報告正文。'
    },
    {
      id:'p1-task-a-other-documents-route-cue', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'all the other documents related to the accident.',
      title:'Task A · 需要跨來源整合', kind:'hint', task:'A', typeLabel:'來源範圍',
      explanation:['事故資料分散在其他文件和錄音；不能只靠一份來源完成報告。'],
      help:'下一步只定位事故文件群，不讀出任何事故答案。'
    },
    {
      id:'p1-route-task-a-accident-documents', page:5, sourcePage:5, selector:'#p1-source-accident-documents',
      quote:'Accident documents → Data File pages 5–7 and 10', title:'來源路線 · 事故文件群', kind:'route', task:'A', sourceJump:true, sourceLabel:'DF 5–7, 10 · Accident sources',
      explanation:['已找到事故來源群的起點：無線電通訊；其餘相關文件在第 6、7、10 頁。Part 1 只建立路線，不揭示證據。'],
      help:'按下一步返回 Boss letter，繼續 Task B。'
    },
    {
      id:'p1-task-b-contract', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'write a follow-up email to the participants of the cancelled Sydney Whale Watching Cruise.',
      title:'Task B · 文類、讀者與目的', kind:'B', task:'B', typeLabel:'Task B 任務合約',
      contract:['文類：follow-up email','讀者：cancelled cruise participants','目的：跟進取消及補救'],
      explanation:['文類是跟進電郵；讀者是被取消 Sydney Whale Watching Cruise 的參加者；目的應以客戶為本地交代跟進。'],
      help:'讀者直接受影響，語氣要真誠清楚，不要使用內部「move on」措辭。'
    },
    {
      id:'p1-task-b-latest-decisions', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'We’ve recently made quite a few decisions on what this should include', point:'1',
      title:'Task B · 以較新決定為準', kind:'B', task:'B', typeLabel:'重要資格',
      contract:['限制：只採用最後確認的安排'],
      explanation:['電郵內容要反映管理層較新的決定，而不是自由建議或較早方案。這句提升後續來源的版本重要性。'],
      help:'看到 recently / decisions，建立時間線，稍後核對哪些安排已最後確認。'
    },
    {
      id:'p1-task-b-shane-route-cue', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'start by looking at Shane Lee’s email to me.',
      title:'Task B · 指定首要來源', kind:'hint', task:'B', typeLabel:'來源提示',
      explanation:['Avery 指定先看 Shane Lee 寄給她的電郵。來源名稱本身不是客戶電郵內容。'],
      help:'下一步只定位第 8 頁，不提前讀取補償答案。'
    },
    {
      id:'p1-route-task-b-shane-email', page:8, sourcePage:8, selector:'#p1-source-shane-email',
      quote:'Shane Lee’s email → Data File page 8', title:'來源路線 · Shane Lee 電郵', kind:'route', task:'B', sourceJump:true, sourceLabel:'DF 8 · Shane Lee email',
      explanation:['已找到第 8 頁 Shane Lee 的電郵和預訂日曆。Part 1 只標記 Task B 路線，不揭示安排。'],
      help:'按下一步返回 Boss letter，繼續 Task C。'
    },
    {
      id:'p1-task-c-contract', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'draft a script for a YouTube advertisement promoting the Adventure Fishing Tour.',
      title:'Task C · 文類、讀者與目的', kind:'C', task:'C', typeLabel:'Task C 任務合約',
      contract:['文類：YouTube advertisement script','讀者：潛在旅客／觀眾','目的：promote Adventure Fishing Tour'],
      explanation:['成品是 YouTube 廣告稿，面向潛在旅客或觀眾，唯一主題是推廣 Adventure Fishing Tour。'],
      help:'廣告稿應可朗讀、有節奏；不要混入事故報告或補償內容。'
    },
    {
      id:'p1-task-c-tone', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'Make sure it sounds fun and exciting!', point:'1',
      title:'Task C · 語氣要求', kind:'C', task:'C', typeLabel:'語氣限制',
      contract:['語氣：fun and exciting'],
      explanation:['廣告不能只是資料清單；要把已核實的特點寫成有趣、刺激而準確的顧客體驗。'],
      help:'這是寫作效果，不是一項可獨立聲稱的設施。'
    },
    {
      id:'p1-task-c-spending-not-content', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'We have spent a lot of money',
      title:'內部花費不是賣點', kind:'noise', task:'C', typeLabel:'不可直接使用',
      explanation:['公司「花了很多錢」是內部投資理由，沒有金額，也不能直接說明旅客所得。'],
      help:'刪去空泛花費說法，保留有來源支持的產品特點與顧客利益。'
    },
    {
      id:'p1-task-c-yacht-content', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'a new luxury yacht for the tour', point:'2',
      title:'Task C · 指示信直接提供的內容', kind:'C', task:'C', typeLabel:'Task C 必須內容',
      contract:['內容：new luxury yacht'],
      explanation:['Adventure Fishing Tour 會使用新的豪華遊艇。這是指示信直接確認的內容，但具體型號和設施仍要到來源核實。'],
      help:'只記下 instruction 已確認的層次，不要在 Part 1 推測型號、速度或設施。'
    },
    {
      id:'p1-task-c-customer-experience', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'explain how this will enhance the customer experience.', point:'3',
      title:'Task C · 不只列規格', kind:'C', task:'C', typeLabel:'推理要求',
      contract:['要求：把遊艇特點連到顧客體驗'],
      explanation:['廣告要解釋遊艇如何提升顧客體驗；不能只列規格，也不能空泛地說「提升體驗」。'],
      help:'後續每個規格都要回答「旅客因此得到甚麼」。'
    },
    {
      id:'p1-task-c-sydney-times-route-cue', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'The Sydney Times article mentioned the tour as well.',
      title:'Task C · 報章來源提示', kind:'hint', task:'C', typeLabel:'來源提示',
      explanation:['Sydney Times 文章提及這個旅行團。這是一條來源路線；報章內容仍要與較後決定核對。'],
      help:'下一步只定位報章頁，不揭示日期或宣傳資料。'
    },
    {
      id:'p1-route-task-c-sydney-times', page:6, sourcePage:6, selector:'#p1-source-sydney-times',
      quote:'Sydney Times article → Data File page 6', title:'來源路線 · Sydney Times', kind:'route', task:'C', sourceJump:true, sourceLabel:'DF 6 · Sydney Times article',
      explanation:['已找到第 6 頁 Sydney Times 文章。Part 1 只確認 Task C 路線，不抽取旅行團資料。'],
      help:'按下一步返回 Boss letter，繼續共同來源。'
    },
    {
      id:'p1-cross-zoom-route-cue', page:4, sourcePage:4, selector:'#p1-letter-cross-sources', phrase:'refer to the recording of the Zoom meeting between me, Shane Lee and Dr David Atkinson',
      title:'三項任務都要參考 Zoom 錄音', kind:'hint', typeLabel:'共同來源提示',
      explanation:['Zoom 會議錄音是正式來源，說話者是 Avery、Shane 和 David。Part 1 只辨認來源，不處理錄音內容。'],
      help:'下一步找到第 3 頁筆記表；Podcast 留待 Part 3。'
    },
    {
      id:'p1-cross-zoom-scope', page:4, sourcePage:4, selector:'#p1-letter-cross-sources', phrase:'we discussed all of the above.',
      title:'錄音覆蓋 Tasks A、B、C', kind:'hint', typeLabel:'共同來源範圍',
      explanation:['「all of the above」表示錄音可能補充三項任務。不能只為其中一篇聆聽。'],
      help:'這句只界定覆蓋範圍，不是任何一篇成品的內容。'
    },
    {
      id:'p1-route-cross-zoom', page:3, sourcePage:3, selector:'#p1-source-zoom',
      quote:'Zoom meeting recording → Data File page 3 note-taking sheet', title:'來源路線 · Zoom meeting', kind:'route', sourceJump:true, sourceLabel:'DF 3 · Zoom meeting note sheet',
      explanation:['已找到第 3 頁 Zoom meeting 筆記表。現有來源包沒有錄音／官方謄本，因此本階段不填答案。'],
      help:'按下一步返回 Boss letter，繼續短訊來源。'
    },
    {
      id:'p1-cross-sms-route-cue', page:4, sourcePage:4, selector:'#p1-letter-cross-sources', phrase:'Dr Atkinson sent me his SMS messages with Captain Moby',
      title:'短訊已成為可用來源', kind:'hint', typeLabel:'共同來源提示',
      explanation:['Avery 已取得 David 與 Captain Moby 的短訊，因此 Nico 可在後續階段核對其中的事實。'],
      help:'「已傳送」證明來源可用，不代表每句私人意見都是公司決定。'
    },
    {
      id:'p1-cross-sms-scope', page:4, sourcePage:4, selector:'#p1-letter-cross-sources', phrase:'which should be useful for all of these tasks as well.',
      title:'短訊也要按三項任務分流', kind:'hint', typeLabel:'共同來源範圍',
      explanation:['短訊可能分別支援 Tasks A、B、C，但「should be useful」不表示每句都必須寫入。'],
      help:'後續要按任務要求、說話者權限和時間先後逐句測試。'
    },
    {
      id:'p1-route-cross-sms', page:7, sourcePage:7, selector:'#p1-source-sms',
      quote:'SMS messages → Data File page 7', title:'來源路線 · David ↔ Captain Moby SMS', kind:'route', sourceJump:true, sourceLabel:'DF 7 · SMS messages',
      explanation:['已找到第 7 頁短訊。Part 1 只建立共同來源路線，不揭示任何短訊內容。'],
      help:'按下一步返回 Boss letter，完成最後的格式判斷。'
    },
    {
      id:'p1-signoff-not-content', page:4, sourcePage:4, selector:'#p1-letter-signoff', phrase:'Thanks,', quote:'Thanks, / Avery Goh / World City Travel Manager',
      title:'原電郵結語不可照抄', kind:'noise', typeLabel:'不寫入答案',
      explanation:['Thanks、Avery 的署名和經理職銜只完成原工作電郵格式。三篇成品均由 Nico 完成，不能照抄 Avery 的署名。'],
      help:'需要署名時使用與成品文類相符的 Nico 身分。'
    },
    {
      id:'p1-stage-complete', page:4, sourcePage:4, selector:'#df4 .page-head', quote:'Stage 1 task contract complete',
      title:'Stage 1 完成 · 三項任務合約已建立', kind:'complete', final:true, typeLabel:'Part 1 完成',
      explanation:['你已辨認寫作者、三類讀者、三種文類、Tasks A–C 的內容與語氣要求、六條來源路線，以及不可直接當答案的語句。'],
      help:'在開始資料分類前，先核對右側任務合約；Part 2 仍未開放或揭示。'
    }
  ];

  window.EDMUND_2024_B2_SUPER_CURATION_PART1 = {
    version:'2024-b2-part1-v1',
    sourceVersion:'2024_B2_Fact_Line_Deep_Analysis_v2.2_2026-11-13',
    stages:[
      {id:'instruction',label:'任務指示',enabled:true},
      {id:'categorize',label:'資料分類',enabled:false},
      {id:'podcast',label:'聆聽錄音',enabled:false},
      {id:'data',label:'逐句取證',enabled:false},
      {id:'writing',label:'三篇寫作',enabled:false}
    ],
    steps
  };
})();
