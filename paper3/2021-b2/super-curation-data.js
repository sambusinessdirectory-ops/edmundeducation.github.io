(() => {
  'use strict';

  // Part 1 is deliberately paper-specific. Every source unit below is taken
  // from the 2021 instruction email (printed Data File page 21). Route steps
  // point to a document heading only and never disclose that document's facts.
  const steps = [
    {
      id:'p1-letter-recipient-nico', page:4, sourcePage:21, target:'letter-to', phrase:'To: Nico Lin',
      title:'刪除原指示信收件欄', kind:'noise', typeLabel:'不採用',
      explanation:['「To: Nico Lin」只屬 Boss letter 的郵件標頭，對三項成品的內容、文類及讀者沒有作用，必須劃去。'],
      help:'不要把原指示信的收件人搬進任何一篇答案。'
    },
    {
      id:'p1-letter-writer-anthony', page:4, sourcePage:21, target:'letter-from', phrase:'From: Anthony Au',
      title:'刪除原指示信寄件欄', kind:'noise', typeLabel:'不採用',
      explanation:['「From: Anthony Au」只是原指示信的郵件標頭，不能提供三項成品所需內容，必須劃去。'],
      help:'真正要保留的是每項任務內指定的文類、讀者、目的和內容要求。'
    },
    {
      id:'p1-letter-subject-scope', page:4, sourcePage:21, target:'letter-subject', phrase:'Subject: The Victoria Cup – Things to do',
      title:'刪除原指示信主旨欄', kind:'noise', typeLabel:'不採用',
      explanation:['「Subject: The Victoria Cup – Things to do」只是籠統郵件主旨，不能回答任何一項寫作要求，必須整行劃去。'],
      help:'直接從正文拆出 Tasks A–C；不要把原郵件主旨當作答案資料。'
    },
    {
      id:'p1-letter-date-metadata', page:4, sourcePage:21, target:'letter-sent', phrase:'Sent: April 28 2021 10:18 AM',
      title:'日期是來源中繼資料', kind:'hint', typeLabel:'時間提示',
      explanation:['這是工作電郵的發送時間，可在後續整合來源時幫助判斷先後；日期本身不是三篇成品要直接抄寫的內容。'],
      help:'把日期放在來源時間線，不要誤當賽事日期或任務內容。'
    },
    {
      id:'p1-letter-greeting-not-content', page:4, sourcePage:21, target:'letter-greeting', phrase:'Dear Nico,',
      title:'原信稱呼不可搬入答案', kind:'noise', typeLabel:'不寫入答案',
      explanation:['「Dear Nico」只完成 Anthony 寫給 Nico 的工作電郵格式。三篇成品的讀者都不是 Nico，不能照抄這個稱呼。'],
      help:'稱呼有文類功能，但不是可用內容；每篇要按自己的讀者重新選擇稱呼。'
    },
    {
      id:'p1-three-task-overview', page:4, sourcePage:21, target:'three-things', phrase:'These are the three things that I’d like you to do in preparation for the Victoria Cup.',
      title:'先建立三條獨立任務線', kind:'hint', typeLabel:'任務數量與背景',
      explanation:['Nico 要完成三份不同文字，全部為 Victoria Cup 的籌備工作。這句要求你把資料分成 Task A、B、C，不能把慈善、門票投訴和海報內容混在一起。'],
      help:'在草稿畫三欄：Task A、Task B、Task C；共同背景只記一次。'
    },
    {
      id:'p1-task-a-heading', page:4, sourcePage:21, target:'task-a-heading', phrase:'Volunteer Ball Kids',
      title:'Task A · 義務球童', kind:'A', task:'A', typeLabel:'Task A 標題',
      contract:['主題：Volunteer Ball Kids'],
      explanation:['第一項工作處理義務球童遴選。標題是找資料的路牌，不是可以當作完整內容句的答案。'],
      help:'先鎖定主題；落選原因、支援方式和 Lara 的安排要逐項核對。'
    },
    {
      id:'p1-task-a-decision-context', page:4, sourcePage:21, target:'task-a-instruction', phrase:'We have decided to choose Changing Young Lives to provide the volunteer ball kids for the Victoria Cup.',
      title:'Task A · 分清已確認決定', kind:'A', task:'A', typeLabel:'已確認情境',
      contract:['狀態：遴選已完成'],
      explanation:['主辦方已作出選擇；這不是仍在考慮的方案。Task A 的電郵要以已完成的決定為背景，但 Part 1 不提前解釋落選證據。'],
      help:'留意 decided：寫作時不可把結果寫成可能、建議或等待補交資料。'
    },
    {
      id:'p1-task-a-genre-reader', page:4, sourcePage:21, target:'task-a-instruction', phrase:'You need to write an email to Gilbert at Refugee Sanctuary explaining:', badge:true,
      title:'Task A · 文類與讀者', kind:'A', task:'A', typeLabel:'Task A 任務合約',
      contract:['文類：email','讀者：Gilbert（Refugee Sanctuary）','目的：解釋遴選結果與後續安排'],
      explanation:['成品是寄給 Gilbert 的電郵；Gilbert 代表落選的 Refugee Sanctuary。語氣要清楚、尊重，並直接回應對方關心的結果。'],
      help:'這是寫作合約，不是內容證據；先記 email、Gilbert、Refugee Sanctuary。'
    },
    {
      id:'p1-task-a-required-content', page:4, sourcePage:21, target:'task-a-requirements', phrase:'Why we didn’t choose them i.e. which job requirements they don’t meet; ways that we can contribute to their charity and what Lara has offered to do.',
      title:'Task A · 三組必須內容', kind:'A', task:'A', typeLabel:'Task A 必須內容',
      points:['解釋為何沒有選擇 Refugee Sanctuary，並指出未符合哪些 job requirements','說明 Events Horizon 可怎樣支持該慈善機構','說明 Lara 願意做甚麼'],
      contract:['內容 1：落選原因＋未符合的工作要求','內容 2：主辦方可提供的支援','內容 3：Lara 的具體安排'],
      explanation:['分號和 and 把一句分成三組不可遺漏的內容。這句只列要回答的問題，沒有提供答案；具體資料必須留待正式來源核實。'],
      help:'用三格 checklist 校對。只寫「不符合要求」而沒有指出哪些要求，仍未完成第一格。'
    },
    {
      id:'p1-task-a-notice-route-cue', page:4, sourcePage:21, target:'task-a-route', phrase:'You may want to start by looking at the notice we sent to the charities.',
      title:'Task A · 辨認建議路線', kind:'hint', task:'A', typeLabel:'來源提示',
      contract:['首要書面來源：charity notice'],
      explanation:['「may want to start」表示建議的閱讀起點，不是可以寫進給 Gilbert 的內容。notice 是指定來源路線；它也不代表其他正式來源可以忽略。'],
      help:'下一步只定位通告，不抽取任何工作要求或落選原因。'
    },
    {
      id:'p1-route-task-a-charity-notice', page:5, sourcePage:22, target:'source-charity-notice', phrase:'Volunteer opportunities notice sent to Hong Kong charities',
      quote:'Volunteer opportunities notice sent to Hong Kong charities', title:'來源路線 · Task A charity notice', kind:'route', task:'A', sourceJump:true,
      sourceLabel:'Data File page 22 · charity notice', sourceFrom:'p1-task-a-notice-route-cue',
      explanation:['已找到工作電郵指定的 charity notice。Part 1 只標記它屬 Task A；通告內容、申請資料及會議更新留待後續階段。'],
      help:'按下一步會自動回到 Boss letter，繼續 Task B。'
    },
    {
      id:'p1-task-b-heading', page:4, sourcePage:21, target:'task-b-heading', phrase:'Letter to the Editor from Ms. Singh',
      title:'Task B · 回應讀者來函', kind:'B', task:'B', typeLabel:'Task B 標題',
      contract:['主題：回應 Ms Singh 的投訴'],
      explanation:['第二項工作源於 Ms Singh 的讀者來函。標題只指出問題來源，尚未列出投訴或主辦方回應。'],
      help:'先把「投訴」和「回應」預留成成對欄目。'
    },
    {
      id:'p1-task-b-complaint-context', page:4, sourcePage:21, target:'task-b-instruction', phrase:'You may have seen the letter to the editor in the Hong Kong Press & Journal from a Ms. Geeta Singh complaining about various issues.',
      title:'Task B · 找出投訴來源', kind:'B', task:'B', typeLabel:'問題來源',
      contract:['首要書面來源：Ms Geeta Singh 的 letter to the editor'],
      explanation:['Ms Singh 的信包含多項投訴；「various issues」不是內容摘要，也不能代替逐點處理。這句同時建立通往原投訴信的路線。'],
      help:'下一步只確認原信的位置，不提前列出任何投訴。'
    },
    {
      id:'p1-route-task-b-singh-letter', page:7, sourcePage:24, target:'source-singh-letter', phrase:'Letter to the Editor of the Hong Kong Press & Journal from Ms. Geeta Singh',
      quote:'Letter to the Editor of the Hong Kong Press & Journal from Ms. Geeta Singh', title:'來源路線 · Task B Ms Singh letter', kind:'route', task:'B', sourceJump:true,
      sourceLabel:'Data File page 24 · Ms Singh letter', sourceFrom:'p1-task-b-complaint-context',
      explanation:['已找到 Ms Singh 的原投訴信。Part 1 只確認它是 Task B 的問題來源；投訴內容與回應措施仍未揭示。'],
      help:'按下一步返回 Boss letter，拆解 Task B 的文類和內容要求。'
    },
    {
      id:'p1-task-b-genre-reader-content', page:4, sourcePage:21, target:'task-b-instruction', phrase:'Please write a letter to the editor in response to Ms Singh’s letter reminding the readers of Ms Singh’s complaints and stating our responses to them.', badge:true,
      title:'Task B · 文類、讀者與兩組內容', kind:'B', task:'B', typeLabel:'Task B 任務合約',
      points:['提醒報章讀者 Ms Singh 投訴了甚麼','說明 Events Horizon 對各項投訴的回應'],
      contract:['文類：letter to the editor','讀者：報章編輯及公眾讀者','內容 1：重述投訴','內容 2：逐點說明主辦方回應'],
      explanation:['這不是寫給 Ms Singh 的私人回覆，而是致編輯、供報章讀者閱讀的公開信。內容要採用「投訴—回應」配對，兩部分缺一不可。'],
      help:'please 是禮貌形式，不會降低 requirement 的強制性。'
    },
    {
      id:'p1-task-b-transcript-route-cue', page:4, sourcePage:21, target:'task-b-instruction', phrase:'You may have to look at the transcript that Sana made of her conversation with Mr Barnes.',
      title:'Task B · 對話稿是補充來源', kind:'hint', task:'B', typeLabel:'來源提示與資格',
      contract:['補充書面來源：Sana 與 Mr Barnes 的 conversation transcript'],
      explanation:['「may have to look」提示 Nico 可能需要用對話稿補足回應。它是查找來源的指示，不是寫進公開信的內容；說話者資料亦只用來判斷來源狀態。'],
      help:'下一步只定位 transcript；Part 1 不讀出其中的做法。'
    },
    {
      id:'p1-route-task-b-phone-transcript', page:8, sourcePage:25, target:'source-phone-transcript', phrase:'Transcript of phone conversation between Sana Javed and Leon Barnes',
      quote:'Transcript of phone conversation between Sana Javed and Leon Barnes', title:'來源路線 · Task B phone transcript', kind:'route', task:'B', sourceJump:true,
      sourceLabel:'Data File page 25 · phone transcript', sourceFrom:'p1-task-b-transcript-route-cue',
      explanation:['已找到 Sana 與 Leon Barnes 的電話對話稿。Part 1 只保留 Task B 路線，不把外部做法提前寫成 Victoria Cup 的已確認措施。'],
      help:'按下一步返回 Boss letter，繼續 Task C。'
    },
    {
      id:'p1-task-c-heading', page:4, sourcePage:21, target:'task-c-heading', phrase:'Email to PR Department about Promotional Poster',
      title:'Task C · 宣傳海報內部電郵', kind:'C', task:'C', typeLabel:'Task C 文類與讀者提示',
      contract:['主題：promotional poster','讀者關係：公司 PR 部門同事'],
      explanation:['第三項工作是寄給 PR 部門的內部電郵，目的處理宣傳海報。標題未說明海報哪裏有問題。'],
      help:'先建立同事式、合作式語氣；具體讀者在下一個要求句確認。'
    },
    {
      id:'p1-task-c-criticism-context', page:4, sourcePage:21, target:'task-c-context', phrase:'Our promotional poster for the Victoria Cup has received criticism.',
      title:'Task C · 批評是問題總述', kind:'C', task:'C', typeLabel:'已確認問題背景',
      contract:['狀態：現有海報受到批評'],
      explanation:['海報確實受到批評，但這句仍很概括，沒有交代原因或修改方法。後續只能採用卷內核實的具體原因。'],
      help:'不要把 vague statement 當作完成任務；繼續找「why」。'
    },
    {
      id:'p1-task-c-genre-reader-purpose', page:4, sourcePage:21, target:'task-c-instruction', phrase:'Please send an email to Alfred Roi at the PR department making sure that he understands exactly why the poster has to be redesigned.', badge:true,
      title:'Task C · 文類、讀者與核心目的', kind:'C', task:'C', typeLabel:'Task C 任務合約',
      contract:['文類：email','讀者：Alfred Roi（PR department）','核心內容：海報必須重新設計的確切原因'],
      explanation:['Alfred 是負責宣傳物料的同事；電郵要讓他準確理解「為甚麼」必須重設。exactly 是重要限制：空泛說海報被批評並不足夠。'],
      help:'把每個已核實問題與相應修改方向配對；Part 1 不提前列出那些問題。'
    },
    {
      id:'p1-task-c-news-route-cue', page:4, sourcePage:21, target:'task-c-route', phrase:'You can start by looking at the Bon Accord News article.',
      title:'Task C · 新聞文章是閱讀起點', kind:'hint', task:'C', typeLabel:'來源提示',
      contract:['首要書面來源：Bon Accord News article'],
      explanation:['「can start」給出建議起點，不表示新聞文章是唯一來源，也不是要在給 Alfred 的電郵中描述閱讀過程。'],
      help:'下一步只定位文章標題，不揭示批評或海報資料。'
    },
    {
      id:'p1-route-task-c-bon-accord', page:9, sourcePage:26, target:'source-bon-accord', phrase:'Bon Accord News article · 22 April 2021',
      quote:'Bon Accord News article · 22 April 2021', title:'來源路線 · Task C Bon Accord News', kind:'route', task:'C', sourceJump:true,
      sourceLabel:'Data File page 26 · Bon Accord News', sourceFrom:'p1-task-c-news-route-cue',
      explanation:['已找到 Bon Accord News 文章。Part 1 只確認它是 Task C 的起點；文章、訪問和錄音的具體證據留待後續階段。'],
      help:'按下一步返回 Boss letter，完成最後的內容篩選。'
    },
    {
      id:'p1-letter-thanks-not-content', page:4, sourcePage:21, target:'letter-thanks', phrase:'Thanks again for your help.',
      title:'主管致謝不是任務內容', kind:'noise', typeLabel:'不寫入答案',
      explanation:['這句只維持 Anthony 與 Nico 的禮貌關係。三篇成品可以按各自文類另寫合適結語，但不能把這句當作慈善、投訴或海報內容。'],
      help:'禮貌語要配合新的讀者和目的，不要機械複製原 Boss letter。'
    },
    {
      id:'p1-letter-signature-stage-complete', page:4, sourcePage:21, target:'letter-signature', phrase:'Anthony Au, Project Leader, Events Horizon',
      title:'Stage 1 完成 · 任務合約已建立', kind:'complete', typeLabel:'Part 1 最後核對', final:true,
      contract:['指示權限：Anthony Au · Project Leader · Events Horizon'],
      explanation:['署名確認 Anthony 的職位與公司，證明三項工作來自有權分派任務的主管；它不是 Nico 三篇成品的署名。你已辨認寫作者、讀者、三種文類、Tasks A–C 的必須內容、重要資格、四條文件路線，以及不可當作答案的語句。'],
      help:'按「完成 Part 1」鎖定 25 / 25。Stages 2–5 仍保持未開放，等待審閱。'
    }
  ];

  // Stage 1 annotations follow the Golden Manual's three-layer contract:
  // exact keyword spans, task-local numbered requirements, and green source
  // directions. `phrase` above remains the source-unit/focus locator; these
  // smaller spans are the only text that receives highlighter colour.
  const annotations = {
    'p1-letter-recipient-nico':[
      {phrase:'To: Nico Lin',kind:'noise'}
    ],
    'p1-letter-writer-anthony':[
      {phrase:'From: Anthony Au',kind:'noise'}
    ],
    'p1-letter-subject-scope':[
      {phrase:'Subject: The Victoria Cup – Things to do',kind:'noise'}
    ],
    'p1-letter-date-metadata':[
      {phrase:'April 28 2021',kind:'hint'}
    ],
    'p1-letter-greeting-not-content':[
      {phrase:'Dear Nico,',kind:'noise'}
    ],
    'p1-three-task-overview':[
      {phrase:'three things',kind:'hint'},
      {phrase:'preparation for the Victoria Cup',kind:'hint'}
    ],
    'p1-task-a-heading':[
      {phrase:'Volunteer Ball Kids',kind:'A'}
    ],
    'p1-task-a-decision-context':[
      {phrase:'decided to choose Changing Young Lives',kind:'A'},
      {phrase:'provide the volunteer ball kids',kind:'A'}
    ],
    'p1-task-a-genre-reader':[
      {phrase:'an email',kind:'A'},
      {phrase:'Gilbert at Refugee Sanctuary',kind:'A'}
    ],
    'p1-task-a-required-content':[
      {phrase:'Why we didn’t choose them',kind:'A',point:'1'},
      {phrase:'which job requirements they don’t meet',kind:'A'},
      {phrase:'ways that we can contribute to their charity',kind:'A',point:'2'},
      {phrase:'what Lara has offered to do',kind:'A',point:'3'}
    ],
    'p1-task-a-notice-route-cue':[
      {phrase:'the notice we sent to the charities',kind:'hint'}
    ],
    'p1-task-b-heading':[
      {phrase:'Letter to the Editor',kind:'B'},
      {phrase:'Ms. Singh',kind:'B'}
    ],
    'p1-task-b-complaint-context':[
      {phrase:'the letter to the editor in the Hong Kong Press & Journal from a Ms. Geeta Singh',kind:'hint'},
      {phrase:'complaining about various issues',kind:'B'}
    ],
    'p1-task-b-genre-reader-content':[
      {phrase:'a letter to the editor',kind:'B'},
      {phrase:'in response to Ms Singh’s letter',kind:'B'},
      {phrase:'reminding the readers of Ms Singh’s complaints',kind:'B',point:'1'},
      {phrase:'stating our responses to them',kind:'B',point:'2'}
    ],
    'p1-task-b-transcript-route-cue':[
      {phrase:'the transcript that Sana made of her conversation with Mr Barnes',kind:'hint'}
    ],
    'p1-task-c-heading':[
      {phrase:'Email',kind:'C'},
      {phrase:'PR Department',kind:'C'},
      {phrase:'Promotional Poster',kind:'C'}
    ],
    'p1-task-c-criticism-context':[
      {phrase:'promotional poster for the Victoria Cup',kind:'C'},
      {phrase:'received criticism',kind:'C'}
    ],
    'p1-task-c-genre-reader-purpose':[
      {phrase:'an email',kind:'C'},
      {phrase:'Alfred Roi at the PR department',kind:'C'},
      {phrase:'understands exactly why the poster has to be redesigned',kind:'C',point:'1'}
    ],
    'p1-task-c-news-route-cue':[
      {phrase:'the Bon Accord News article',kind:'hint'}
    ],
    'p1-letter-thanks-not-content':[
      {phrase:'Thanks again for your help.',kind:'noise'}
    ],
    'p1-letter-signature-stage-complete':[
      {phrase:'Anthony Au',kind:'complete'},
      {phrase:'Project Leader',kind:'complete'}
    ]
  };
  for (const step of steps) step.marks = annotations[step.id] || [];

  window.EDMUND_2021_B2_SUPER_CURATION_PART1 = Object.freeze({
    version:'2021-b2-stage2-v1',
    storageSchema:1,
    sourceVersion:'2021_B2_Paper3_Fact_Line_Line_by_Line_Deep_Analysis_V2.1_2026-11-12',
    stages:[
      {id:'instruction',label:'任務指示',enabled:true},
      {id:'categorize',label:'資料分類',enabled:true},
      {id:'podcast',label:'聆聽錄音',enabled:false},
      {id:'data',label:'逐句取證',enabled:false},
      {id:'writing',label:'三篇寫作',enabled:false}
    ],
    steps
  });
})();
