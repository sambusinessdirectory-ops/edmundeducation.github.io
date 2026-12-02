(() => {
  'use strict';

  const steps = [
    {
      id:'p1-writer-name', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'You are Gehry Zhang',
      title:'先確認寫作者身分', kind:'hint', typeLabel:'角色提示',
      explanation:['三項成品都由 Gehry Zhang 撰寫。這是寫作者身分，不是可直接搬進成品的內容。'],
      help:'看到「You are ...」時，先記下角色姓名，避免人稱或署名錯誤。'
    },
    {
      id:'p1-writer-employer', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'you work for a property developer called Dragon Peak Properties (DPP)',
      title:'確認代表哪個機構', kind:'hint', typeLabel:'角色與立場',
      explanation:['Gehry 是 Dragon Peak Properties（DPP）的員工。Task B 及 Task C 都要維持公司代表的立場。'],
      help:'機構身分控制觀點；除非文類需要，不必逐字自我介紹。'
    },
    {
      id:'p1-writer-boss', page:2, sourcePage:2, selector:'#p1-situation-identity', phrase:'Your boss is Norman Kwok, a publicity and marketing manager.',
      title:'確認上司與指示權限', kind:'hint', typeLabel:'指示來源',
      explanation:['Norman Kwok 是 Gehry 的上司，並負責宣傳及市場推廣。第 4 頁的工作電郵因此屬正式指示。'],
      help:'把「誰下指示」和「最後成品寫給誰」分開；兩者未必相同。'
    },
    {
      id:'p1-global-source-authority', page:2, sourcePage:2, selector:'#p1-situation-source-authority', phrase:'You will find all the information you need in the Question-Answer Book, the Data File and on the recording.',
      title:'建立三類正式來源', kind:'hint', typeLabel:'總體來源規則',
      explanation:['所需資料必須來自 Question-Answer Book、Data File 和錄音。不能用常識補寫卷內沒有的事實。'],
      help:'Part 1 只建立來源路線；Data File 和錄音答案留待後續階段。'
    },
    {
      id:'p1-letter-recipient', page:4, sourcePage:4, selector:'#p1-letter-to', phrase:'Gehry Zhang', quote:'To: Gehry Zhang',
      title:'工作電郵的收件人', kind:'hint', typeLabel:'收件人提示',
      explanation:['電郵直接寄給 Gehry，也就是考生扮演的角色。它確認後面的三項命令都由你執行。'],
      help:'收件人欄確認執行者，不等於三篇成品各自的讀者。'
    },
    {
      id:'p1-letter-writer', page:4, sourcePage:4, selector:'#p1-letter-from', phrase:'Norman Kwok', quote:'From: Norman Kwok',
      title:'工作電郵的寫作者', kind:'hint', typeLabel:'指示來源',
      explanation:['電郵由上司 Norman Kwok 發出。後面的要求不是一般建議。'],
      help:'記住 Norman 是任務指示者；Task C 的最終讀者卻是 Ms Tse。'
    },
    {
      id:'p1-letter-date', page:4, sourcePage:4, selector:'#p1-letter-sent', phrase:'Sat 8 April 9:05AM', quote:'Sent: Sat 8 April 9:05AM',
      title:'日期建立來源時間線', kind:'hint', typeLabel:'時間提示',
      explanation:['工作指示在 4 月 8 日發出。日期有助稍後判斷資料先後，但本身不是三篇成品的內容點。'],
      help:'不要把電郵日期誤當開幕日期或其他活動日期。'
    },
    {
      id:'p1-letter-subject', page:4, sourcePage:4, selector:'#p1-letter-subject', phrase:'Things for you to do', quote:'Subject: Things for you to do',
      title:'主旨宣告多項工作', kind:'hint', typeLabel:'任務範圍',
      explanation:['主旨只告訴你這是工作清單；真正的文類、讀者和內容要從 First、Second、Third 逐項拆解。'],
      help:'主旨是導航，不是任何成品可直接使用的句子。'
    },
    {
      id:'p1-greeting-not-content', page:4, sourcePage:4, selector:'#p1-letter-greeting', phrase:'Hi Gehry',
      title:'稱呼不是可用內容', kind:'noise', typeLabel:'不寫入答案',
      explanation:['「Hi Gehry」只屬 Norman 原電郵的稱呼，不能照抄進摘要、網站概述或給 Ms Tse 的邀請信。'],
      help:'保留稱呼的文類功能，但不要把它收入內容筆記。'
    },
    {
      id:'p1-three-task-assignment', page:4, sourcePage:4, selector:'#p1-letter-assignment', phrase:'I need you to write the following for me.',
      title:'先分開三項成果', kind:'hint', typeLabel:'正式分派',
      explanation:['need 表示正式要求；下方 First、Second、Third 依次對應 Tasks A、B、C。不要把三項要求混成一篇文字。'],
      help:'先建立三欄任務合約，再逐項填入文類、讀者、內容和來源。'
    },
    {
      id:'p1-task-a-reader-purpose', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'I have a follow up meeting with Manu Architects on Monday to provide them with feedback on their initial concept plan for Golden Flower Adventure Mall.',
      title:'Task A · 讀者與用途', kind:'A', task:'A', typeLabel:'Task A 任務背景',
      contract:['讀者／用途：供 Norman 與 Manu Architects 的跟進會議使用','主題：Golden Flower Adventure Mall initial concept plan'],
      explanation:['文件先交給 Norman，供他在與 Manu Architects 的跟進會議中提供意見。這控制摘要的內部、專業語氣。'],
      help:'Monday 是會議時序提示，不是要抄入摘要的設計內容。'
    },
    {
      id:'p1-task-a-staff-comments-cue', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'I asked our staff to send their comments to you, so you should have received these already.',
      title:'Task A · 員工意見是指定來源', kind:'hint', task:'A', typeLabel:'來源提示',
      explanation:['Task A 必須整合員工已寄給 Gehry 的 comments。這是一條來源路線，不是設計答案。'],
      help:'下一步只定位員工意見文件群，不提前揭示任何取捨。'
    },
    {
      id:'p1-route-task-a-staff-comments', page:6, sourcePage:6, selector:'#p1-source-staff-comments',
      quote:'Staff comments → Data File pages 6–9', title:'來源路線 · 員工意見文件群', kind:'route', task:'A', sourceJump:true, sourceLabel:'DF 6–9 · Staff comments',
      explanation:['已找到員工意見文件群的起點：第 6 頁 Mari 的電郵；其餘意見延續至第 9 頁。Part 1 只建立路線，不抽取設計證據。'],
      help:'按下一步返回指示信，繼續拆解 Task A 的內容要求。'
    },
    {
      id:'p1-task-a-keep', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'which features our staff say to keep', point:'1',
      title:'Task A · 必須列出保留項目', kind:'A', task:'A', typeLabel:'Task A 必須內容',
      contract:['內容 1：哪些 features 應保留'],
      explanation:['摘要要清楚指出員工認為哪些概念圖元素應保留。這是內容類別，現在還未知道答案。'],
      help:'後續閱讀時，把每個 feature 的 keep 決定和理由分開記錄。'
    },
    {
      id:'p1-task-a-remove', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'which not to keep from the initial concept plan', point:'2',
      title:'Task A · 必須列出不保留項目', kind:'A', task:'A', typeLabel:'Task A 必須內容',
      contract:['內容 2：哪些 features 不應保留'],
      explanation:['摘要也要交代員工認為哪些元素不應保留。不能只寫正面建議。'],
      help:'not to keep 是決定狀態；不要把尚未確認的疑問當成刪除決定。'
    },
    {
      id:'p1-task-a-develop', page:4, sourcePage:4, selector:'#p1-letter-task-a', phrase:'how they would like to develop the features', point:'3',
      title:'Task A · 必須整理發展建議', kind:'A', task:'A', typeLabel:'Task A 必須內容',
      contract:['內容 3：features 應如何發展'],
      explanation:['除了保留或刪除，摘要還要整合員工希望如何發展各項 features。'],
      help:'把「是否保留」與「如何發展」分成兩種筆記，避免漏項。'
    },
    {
      id:'p1-task-a-qab-genre', page:12, sourcePage:12, selector:'#p1-qab-task-a', phrase:'Write a summary of the opinions on the initial concept plan for the Golden Flower Adventure Mall',
      title:'Task A · QAB 確認文類', kind:'A', task:'A', typeLabel:'Task A 任務合約',
      contract:['文類：summary','目的：整理對 initial concept plan 的 opinions'],
      explanation:['Question-Answer Book 把 Norman 所說的 document 具體定為 summary。應按設施及意見整理，不寫成逐封電郵重述。'],
      help:'QAB 的正式文類比 boss email 的泛稱 document 更具體。'
    },
    {
      id:'p1-task-a-qab-sources', page:12, sourcePage:12, selector:'#p1-qab-task-a', phrase:'using information from the B2 Data File and your notes',
      title:'Task A · Data File 與聆聽筆記都要用', kind:'hint', task:'A', typeLabel:'來源限制',
      contract:['來源：B2 Data File + listening notes'],
      explanation:['Task A 不能只讀印刷文件；還要使用錄音期間寫下的 notes。這句只指定來源，不可抄入摘要。'],
      help:'Part 3 才處理錄音；此刻只記下它是必須來源。'
    },
    {
      id:'p1-route-task-a-recording', page:3, sourcePage:3, selector:'#p1-source-recording',
      quote:'Listening notes → Data File page 3', title:'來源路線 · Task A 聆聽筆記', kind:'route', task:'A', sourceJump:true, sourceLabel:'DF 3 · Business Matters notes',
      explanation:['已找到第 3 頁聆聽筆記表。Part 1 不播放錄音，也不填入任何答案。'],
      help:'按下一步前往 Task A 的篇幅要求。'
    },
    {
      id:'p1-task-a-word-limit', page:12, sourcePage:12, selector:'#p1-qab-task-a', phrase:'Write around 220 words.',
      title:'Task A · 約 220 字', kind:'A', task:'A', typeLabel:'篇幅限制',
      contract:['篇幅：約 220 字'],
      explanation:['220 words 要求你合併重複意見，保留每項 feature 的決定和主要發展建議。字數本身不寫入摘要。'],
      help:'around 表示建議篇幅；仍應以完整處理三類內容為先。'
    },
    {
      id:'p1-task-b-contract', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'write up an overview of what DPP has done in Hong Kong to protect the environment.',
      title:'Task B · 文類、範圍與立場', kind:'B', task:'B', typeLabel:'Task B 任務合約',
      contract:['文類：overview','立場：代表 DPP','範圍：DPP 在香港的環境保護工作'],
      explanation:['Task B 是公司網站 overview，範圍限於 DPP 在香港的環保工作。不能把其他地區的資料當作主線。'],
      help:'what DPP has done 要以可核實行動或成果為主，不寫空泛口號。'
    },
    {
      id:'p1-task-b-achievements', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'Mention our recent achievements', point:'1',
      title:'Task B · 最近成果', kind:'B', task:'B', typeLabel:'Task B 必須內容',
      contract:['內容 1：recent achievements'],
      explanation:['網站概述必須提及 DPP 最近的環保成果。這句沒有列出成果本身，要到指定資料核實。'],
      help:'achievement 必須是有來源支持的成果，不要把計劃或願望改寫成已完成。'
    },
    {
      id:'p1-route-task-b-achievements', page:10, sourcePage:10, selector:'#p1-source-achievements',
      quote:'Recent achievements → Data File page 10', title:'來源路線 · 環保成果', kind:'route', task:'B', sourceJump:true, sourceLabel:'DF 10 · Real Estate Monthly',
      explanation:['已找到第 10 頁地產月刊文章及圖表。Part 1 只標記 Task B 路線，不讀出獎項或數據答案。'],
      help:'按下一步返回指示信，繼續物種保育要求。'
    },
    {
      id:'p1-task-b-species', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'what we are doing to protect the orchids and the butterflies on Golden Flower Island', point:'2',
      title:'Task B · 島上物種保育', kind:'B', task:'B', typeLabel:'Task B 必須內容',
      contract:['內容 2：Golden Flower Island 的 orchids 與 butterflies 保育措施'],
      explanation:['第二類必須內容是 DPP 正在採取的物種保育措施；要同時處理 orchids 和 butterflies。'],
      help:'what we are doing 表示措施；不要只介紹物種背景。'
    },
    {
      id:'p1-route-task-b-flora', page:4, sourcePage:4, selector:'#p1-source-flora',
      quote:'Orchids and butterflies → Data File page 4', title:'來源路線 · 動植物書摘', kind:'route', task:'B', sourceJump:true, sourceLabel:'DF 4 · Flora and Fauna extract',
      explanation:['指示信下方就是動植物書摘，可用來建立物種背景。Part 1 只確認路線，不揭示物種關係或保育答案。'],
      help:'後續要把背景資料和公司措施分開核對。'
    },
    {
      id:'p1-task-b-audience-title', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'This will be placed on our webpage in the section “Dragon Peak’s Commitment to the Environment in Hong Kong”.',
      title:'Task B · 網頁讀者與指定標題', kind:'B', task:'B', typeLabel:'讀者與格式',
      contract:['讀者：公司網頁的一般公眾','指定 section title：Dragon Peak’s Commitment to the Environment in Hong Kong'],
      explanation:['overview 會放在公司網頁，讀者是一般公眾。指定 section title 再次收窄為香港環保承諾。'],
      help:'面向公眾可以正面，但仍要準確，不能誇大。'
    },
    {
      id:'p1-task-b-tone', page:4, sourcePage:4, selector:'#p1-letter-task-b', phrase:'We want to reassure people that we are an environmentally friendly company.',
      title:'Task B · 說服目的不是事實', kind:'hint', task:'B', typeLabel:'語氣與目的',
      contract:['目的／語氣：以準確證據令公眾安心'],
      explanation:['reassure people 控制正面語氣，但「environmentally friendly」不能單獨當作證據。成品要用具體成果及措施支持。'],
      help:'把內部宣傳目的轉化成有證據的網站文字，不要只重複自我標榜。'
    },
    {
      id:'p1-task-b-qab-sources', page:14, sourcePage:14, selector:'#p1-qab-task-b', phrase:'using information from the B2 Data File and your notes',
      title:'Task B · Data File 與聆聽筆記都要用', kind:'hint', task:'B', typeLabel:'來源限制',
      contract:['來源：B2 Data File + listening notes'],
      explanation:['Task B 也必須結合印刷資料和錄音筆記。這句只作指路，不可寫入網站正文。'],
      help:'不要因為 boss email 只提網站而忽略錄音來源。'
    },
    {
      id:'p1-task-b-word-limit', page:14, sourcePage:14, selector:'#p1-qab-task-b', phrase:'Write around 150 words.',
      title:'Task B · 約 150 字', kind:'B', task:'B', typeLabel:'篇幅限制',
      contract:['篇幅：約 150 字'],
      explanation:['150 words 要求簡潔整合 recent achievements 和 island protection，避免把背景資料全部抄入。'],
      help:'保留任務要求的兩大內容群，再壓縮重複細節。'
    },
    {
      id:'p1-task-c-contract', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'write the invitation to Ms. Tse',
      title:'Task C · 文類與讀者', kind:'C', task:'C', typeLabel:'Task C 任務合約',
      contract:['文類：invitation letter','讀者：Ms Mariana Tse','目的：邀請她擔任 Opening Ceremony guest of honour'],
      explanation:['Task C 是給 Ms Tse 的邀請信，不是內部會議紀錄。語氣要正式、禮貌而具說服力。'],
      help:'不能假設她已接受；應使用邀請和請求回覆的語氣。'
    },
    {
      id:'p1-task-c-meeting-cue', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'as a follow up to yesterday’s team meeting',
      title:'Task C · team meeting 是指定來源', kind:'hint', task:'C', typeLabel:'來源提示',
      explanation:['邀請安排來自前一天的 team meeting。這是一條來源路線，不是邀請信內容。'],
      help:'下一步只定位會議紀錄，不提前揭示日期、費用或活動安排。'
    },
    {
      id:'p1-route-task-c-meeting', page:11, sourcePage:11, selector:'#p1-source-team-meeting',
      quote:'Yesterday’s team meeting → Data File page 11', title:'來源路線 · 開幕禮會議紀錄', kind:'route', task:'C', sourceJump:true, sourceLabel:'DF 11 · Opening Ceremony minutes',
      explanation:['已找到第 11 頁 team meeting minutes。Part 1 只建立 Task C 路線，不讀出任何邀請安排。'],
      help:'按下一步返回指示信，拆解信內兩項直接要求。'
    },
    {
      id:'p1-task-c-role', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'explaining what her role will be', point:'1',
      title:'Task C · 說明受邀角色', kind:'C', task:'C', typeLabel:'Task C 必須內容',
      contract:['內容 1：說明 Ms Tse 的 role'],
      explanation:['邀請信要清楚說明 Ms Tse 受邀擔任的角色；不能只寫一個泛泛邀請。'],
      help:'角色的具體內容要由 team meeting minutes 核實。'
    },
    {
      id:'p1-task-c-action', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'what we would like her to do at the Opening Ceremony', point:'2',
      title:'Task C · 說明開幕禮工作', kind:'C', task:'C', typeLabel:'Task C 必須內容',
      contract:['內容 2：說明希望她在 Opening Ceremony 做甚麼'],
      explanation:['除了角色，信中還要具體說明希望她在開幕禮採取甚麼行動。'],
      help:'不要把角色名稱和實際工作合併成一個模糊句子。'
    },
    {
      id:'p1-task-c-persuasion', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'you need to mention things that might persuade her to accept', point:'3',
      title:'Task C · 必須加入個人化游說', kind:'C', task:'C', typeLabel:'Task C 必須內容',
      contract:['內容 3：加入可能令她接受的游說理由'],
      explanation:['她經常拒絕同類邀請，因此信件必須用有來源支持、與她相關的理由游說；不能假定她會接受。'],
      help:'might persuade 表示策略，不表示任何理由一定有效。'
    },
    {
      id:'p1-task-c-profile-cue', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'Have a look at her PlinyPedia entry',
      title:'Task C · PlinyPedia 是游說來源', kind:'hint', task:'C', typeLabel:'來源提示',
      explanation:['Norman 指定查看 Mariana 的 PlinyPedia profile。來源名稱本身不能寫入邀請信。'],
      help:'下一步只定位 profile，不提前揭示她的興趣或信念。'
    },
    {
      id:'p1-task-c-alignment', page:4, sourcePage:4, selector:'#p1-letter-task-c', phrase:'if any of her interests or beliefs specifically align with what we are doing', point:'4',
      title:'Task C · 理由要與項目對齊', kind:'C', task:'C', typeLabel:'重要資格',
      contract:['內容 4：把她的 interests／beliefs 與 DPP 的工作具體連結'],
      explanation:['不是把人物簡介全部抄入，而是只選與 DPP 項目真正對齊的興趣或信念。'],
      help:'specifically align 是篩選條件；沒有關係的履歷資料不要使用。'
    },
    {
      id:'p1-route-task-c-profile', page:5, sourcePage:5, selector:'#p1-source-plinypedia',
      quote:'Mariana Tse’s PlinyPedia entry → Data File page 5', title:'來源路線 · Mariana Tse profile', kind:'route', task:'C', sourceJump:true, sourceLabel:'DF 5 · PlinyPedia profile',
      explanation:['已找到第 5 頁 Mariana Tse 的 PlinyPedia entry。Part 1 只標記游說來源，不抽取任何個人資料答案。'],
      help:'按下一步前往 Question-Answer Book 的格式限制。'
    },
    {
      id:'p1-task-c-qab-source-only', page:16, sourcePage:16, selector:'#p1-qab-task-c', phrase:'using information from the B2 Data File.',
      title:'Task C · 只指定 Data File', kind:'hint', task:'C', typeLabel:'來源限制',
      contract:['來源：B2 Data File（QAB 沒有要求 notes）'],
      explanation:['Task C 的 QAB 只指定 B2 Data File，沒有寫 your notes。不要把 Tasks A、B 的錄音要求自動搬過來。'],
      help:'精確比較三題措辭；來源範圍不同就是重要限制。'
    },
    {
      id:'p1-task-c-no-address', page:16, sourcePage:16, selector:'#p1-qab-task-c', phrase:'You do not need to write an address.',
      title:'Task C · 不用寫地址', kind:'C', task:'C', typeLabel:'格式豁免',
      contract:['格式：不用寫 address'],
      explanation:['這是格式豁免，不是邀請信內容。可直接由合適稱呼開始，把篇幅留給邀請和游說。'],
      help:'「不用」不是「不可」；在考試成品中通常省略地址最有效率。'
    },
    {
      id:'p1-task-c-word-limit', page:16, sourcePage:16, selector:'#p1-qab-task-c', phrase:'Write around 100 words.',
      title:'Task C · 約 100 字', kind:'C', task:'C', typeLabel:'篇幅限制',
      contract:['篇幅：約 100 字'],
      explanation:['100 words 要求高度壓縮角色、開幕禮工作和個人化游說理由，避免抄寫完整人物履歷或內部討論。'],
      help:'每句都應服務邀請目的；保留禮貌稱呼和得體結語。'
    },
    {
      id:'p1-thanks-not-content', page:4, sourcePage:4, selector:'#p1-letter-thanks', phrase:'Thank you for all your hard work.',
      title:'感謝語不是可用內容', kind:'noise', typeLabel:'不寫入答案',
      explanation:['這是 Norman 對 Gehry 的禮貌感謝，不屬三項成品的內容點。'],
      help:'原指示信的禮貌句只顯示關係，不能照抄到不相同的讀者和文類。'
    },
    {
      id:'p1-signoff-not-content', page:4, sourcePage:4, selector:'#p1-letter-signoff', phrase:'Regards', quote:'Regards / Norman',
      title:'原電郵結語不可照抄', kind:'noise', typeLabel:'不寫入答案',
      explanation:['Regards 和 Norman 的署名只完成原工作電郵格式。三項成品由 Gehry 撰寫，不能照抄 Norman 的署名。'],
      help:'需要署名時，應按各成品的文類和 Gehry 的公司身分處理。'
    },
    {
      id:'p1-stage-complete', page:4, sourcePage:4, selector:'#p1-letter-section > h2', quote:'Stage 1 task contracts complete',
      title:'Stage 1 完成 · 三項任務合約已建立', kind:'complete', final:true, typeLabel:'Part 1 完成',
      explanation:['你已辨認 Gehry 的身分、三類讀者、summary／overview／invitation letter 三種文類、Tasks A–C 的九項內容要求、來源限制、篇幅、格式豁免、五條來源路線，以及不可直接使用的禮貌語。Stage 2–5 仍未開始。'],
      help:'先檢查右側任務合約；獲老師批准後才進入 Data Categorization。'
    }
  ];

  window.EDMUND_2017_B2_SUPER_CURATION_PART1 = {
    version:'2017-b2-part1-v1',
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
