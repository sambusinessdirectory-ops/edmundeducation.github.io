(() => {
  'use strict';

  // 2013 B1 Stage 2 source map. Classifications come from the authentic
  // Casey Wong instruction email (Data File p.4), the Task 5/6/7 answer
  // frames (QAB pp.1-3), and the five native Travel Report note headings.
  const podcastSourceMeta = Object.freeze({
    documentType:'Podcast note-taking worksheet',
    writerOrSpeaker:'Adrian Lim and Kelly Johnson (speakers); worksheet author not stated',
    intendedReader:'B1 candidate working in the role of Marty Poon',
    date:null,
    sourceReference:'notes from the ‘Travel Report’ podcast / notes from the ‘Travel Report’ podcast too'
  });

  const documents = [
    {
      id:'2013-b1-category-wto-statistics', order:0, kind:'document', page:5,
      selector:'#source-2013-b1-wto', sourceTitle:'Travel statistics from the World Travel Organisation',
      documentType:'Statistical bar chart', writerOrSpeaker:'World Travel Organisation',
      intendedReader:'General readers; selected by Marty Poon for the magazine fact file', date:'2012 data',
      sourceReference:'statistics from the World Travel Organisation', possibleFinalTasks:['A'],
      verificationReminder:'Verify the chart values and the matching Task A answer fields during close reading.',
      title:'WTO 旅遊統計', initialTasks:['A'], expectedTasks:['A'], choiceRequired:true,
      decision:'標題已足夠',
      explanation:'Boss Letter 已把 World Travel Organisation 統計列入 Task A 的 Fun Holiday Fact File 來源。先按明示路線暫標 A；Stage 2 不讀取圖表數值。',
      revision:'參考分類：Task A。真正可填入哪一格、圖表數值如何讀取，留待後續逐句取證。'
    },
    {
      id:'2013-b1-category-holiday-adverts', order:1, kind:'document', page:5,
      selector:'#source-2013-b1-holiday-adverts', sourceTitle:'Advertisements from holiday companies',
      documentType:'Two commercial travel advertisements', writerOrSpeaker:'The Holiday Company and Happy Holiday Company',
      intendedReader:'Prospective holiday customers', date:null,
      sourceReference:'some travel adverts which might help', possibleFinalTasks:['C'],
      verificationReminder:'Verify which advertised hotel details are genuinely useful for Task C; “might help” is qualified.',
      title:'假期公司廣告', initialTasks:['C'], expectedTasks:['C'], choiceRequired:true,
      decision:'Boss Letter 明示來源',
      explanation:'Boss Letter 說 Task C 可參考 travel adverts which might help，所以先標 C。might help 是保留語：分類為 C 不等於每句都必須使用。',
      revision:'參考分類：Task C。廣告內哪些酒店類型、地點或吸引力可用，要到後續閱讀才核實。'
    },
    {
      id:'2013-b1-category-beacon-hotel', order:2, kind:'document', page:6,
      selector:'#source-2013-b1-beacon', sourceTitle:'Webpage for the Beacon Hotel',
      documentType:'Hotel webpage with guest-book comments', writerOrSpeaker:'Beacon Hotel; Gary and Doreen Sparks, Horace McDonald and Peggy Andover',
      intendedReader:'Prospective hotel guests', date:null,
      sourceReference:'webpage for the Beacon Hotel', possibleFinalTasks:['C'],
      verificationReminder:'Verify the hotel type, location and stated reasons guests like it during close reading.',
      title:'Beacon Hotel 網頁', initialTasks:['C'], expectedTasks:['C'], choiceRequired:true,
      decision:'Boss Letter 明示來源',
      explanation:'Boss Letter 直接把 Beacon Hotel webpage 指向 Task C 的特色酒店文章，因此先標 C；現在只建立來源分類，不摘錄酒店資料。',
      revision:'參考分類：Task C。酒店類型、所在地和住客喜歡的原因仍要在後續逐句核對。'
    },
    {
      id:'2013-b1-category-airport-committee', order:3, kind:'document', page:7,
      selector:'#source-2013-b1-airport-committee', sourceTitle:'Press conference excerpt from the International Airport Committee',
      documentType:'Press-conference transcript excerpt', writerOrSpeaker:'Unnamed International Airport Committee representative',
      intendedReader:'Press-conference audience and the public', date:'2012 award results; precise announcement date not stated',
      sourceReference:'press conference excerpt from the International Airport Committee', possibleFinalTasks:['A'],
      verificationReminder:'Verify the three airport rankings and the Task A destination fields during close reading.',
      title:'機場委員會記者會節錄', initialTasks:['A'], expectedTasks:['A'], choiceRequired:true,
      decision:'Boss Letter 明示來源',
      explanation:'Boss Letter 把 International Airport Committee 記者會節錄列入 Task A 來源，所以先標 A；Stage 2 不提前揭示機場排名。',
      revision:'參考分類：Task A。它對應 Fact File 哪個欄目和三個城市的次序，留待後續取證。'
    },
    {
      id:'2013-b1-category-travel-bloggers', order:4, kind:'document', page:7,
      selector:'#source-2013-b1-travel-bloggers', sourceTitle:'Travel bloggers webpage',
      documentType:'Travel-blog webpage with reader posts', writerOrSpeaker:'Site editor plus Ice Queen, Roberto, Klara and Ferby',
      intendedReader:'Travel-blog visitors', date:null,
      sourceReference:'Travel Bloggers webpage / travel bloggers webpage', possibleFinalTasks:['A','C'],
      verificationReminder:'Verify which individual posts support Task A and which support Task C during close reading.',
      title:'旅遊網誌', initialTasks:['A','C'], expectedTasks:['A','C'], choiceRequired:true,
      decision:'同一來源支援兩項任務',
      explanation:'Boss Letter 在 Task A 和 Task C 都明示 Travel Bloggers webpage。這是多任務來源，必須同時保留 A 與 C，不能只取第一個路線。',
      revision:'參考分類：Task A + Task C。Stage 2 只確認共享來源；不同段落各自支援哪一項任務，留待後續閱讀。'
    },
    {
      id:'2013-b1-category-sales-minutes', order:5, kind:'document', page:8,
      selector:'#source-2013-b1-sales-minutes', sourceTitle:'Minutes from sales meeting at Asia Life magazine',
      documentType:'Internal meeting minutes', writerOrSpeaker:'Recorder not stated; Asia Life sales-meeting participants are named',
      intendedReader:'Asia Life internal sales and editorial staff', date:'3 April 2013',
      sourceReference:'minutes from the last sales meeting', possibleFinalTasks:['B'],
      verificationReminder:'Verify which recorded decisions Kim Ross must be told during close reading.',
      title:'Asia Life 銷售會議紀錄', initialTasks:['B'], expectedTasks:['B'], choiceRequired:true,
      decision:'Boss Letter 明示來源',
      explanation:'Boss Letter 要 Task B 查閱上次 sales meeting minutes，這個標題可直接對上，所以先標 B；會議中的日期和規格現在仍不揭示。',
      revision:'參考分類：Task B。哪些會議決定要寫進電郵，留待後續逐句判斷。'
    },
    {
      id:'2013-b1-category-plaza-advert', order:6, kind:'document', page:9,
      selector:'#source-2013-b1-plaza-advert', sourceTitle:'Advertisement for the next issue from the Plaza Hotel',
      documentType:'Hotel advertisement with editorial annotations', writerOrSpeaker:'Plaza Hotel; annotations by the Asia Life sales team',
      intendedReader:'Asia Life readers, with annotations for internal editorial review', date:'Document date not stated; advert mentions June 2013',
      sourceReference:'copy of the advertisement — the sales team has made some notes on it', possibleFinalTasks:['B'],
      verificationReminder:'Verify every required correction, deadline and payment reminder during close reading.',
      title:'Plaza Hotel 廣告及批註', initialTasks:['B'], expectedTasks:['B'], choiceRequired:true,
      decision:'Boss Letter 明示來源',
      explanation:'Boss Letter 要 Task B 查閱 Plaza Hotel 廣告副本及 sales-team notes，因此先標 B。現在只辨認文件用途，不展開任何修改答案。',
      revision:'參考分類：Task B。廣告哪些地方需要更改、補充或刪減，留待後續閱讀。'
    }
  ];

  const podcast = [
    {
      id:'2013-b1-category-podcast-overview', order:7, kind:'note-overview', page:3,
      selector:'#source-2013-b1-travel-report-notes', sourceTitle:'Listening note-taking sheet for podcast of Travel Report show',
      ...podcastSourceMeta, possibleFinalTasks:['A','C'],
      verificationReminder:'Classify the five native headings separately; do not stamp the whole sheet as one answer.',
      title:'Travel Report 聆聽筆記表總覽', initialTasks:[], expectedTasks:[], choiceRequired:false,
      decision:'先分欄，不把整張表當一個答案',
      explanation:'Boss Letter 同時把 Travel Report 筆記指向 Task A 與 Task C，但整張表包含五個不同欄目。下一步按原卷順序逐欄分類；Stage 2 不填錄音答案。',
      revision:'總覽不另作 Task 分類。真正的 A／C 標記放在相關筆記欄目上。'
    },
    {
      id:'2013-b1-category-note-why-people-travel', order:8, kind:'note', page:3,
      selector:'#source-2013-b1-note-why', sourceTitle:'Why people travel',
      ...podcastSourceMeta, documentType:'Podcast note-sheet heading', possibleFinalTasks:['A'],
      verificationReminder:'Obtain and verify the six reasons from the recording in Stage 3.',
      title:'Podcast 欄目 · Why people travel', initialTasks:['A'], expectedTasks:['A'], choiceRequired:true,
      decision:'QAB 欄目名稱直接對上',
      explanation:'Task 5 Fact File 明確要求 People travel for these six reasons，因此這個錄音筆記欄先標 Task A；現在不填六個原因。',
      revision:'參考分類：Task A。答案只可在 Stage 3 聽錄音後形成。'
    },
    {
      id:'2013-b1-category-note-tourism-past', order:9, kind:'note', page:3,
      selector:'#source-2013-b1-note-past', sourceTitle:'Information about travel and tourism in the past',
      ...podcastSourceMeta, documentType:'Podcast note-sheet heading', possibleFinalTasks:[],
      verificationReminder:'Listen and record the required notes in Stage 3, but do not treat the heading as a route to Tasks A–C.',
      title:'Podcast 欄目 · Tourism in the past', initialTasks:[], expectedTasks:[], initialDisposition:'listening', expectedDisposition:'listening', choiceRequired:true,
      decision:'要聽、要記，但三項 B1 成品未要求',
      explanation:'這是真實錄音筆記欄，考生仍要聆聽和記錄；但 Task 5、6、7 的成品要求沒有索取昔日旅遊資料，所以不標 A／B／C。',
      revision:'參考分類：只供聆聽。這不代表可跳過錄音，只代表不把它當作三項寫作的取材路線。'
    },
    {
      id:'2013-b1-category-note-adrian-statistics', order:10, kind:'note', page:3,
      selector:'#source-2013-b1-note-adrian', sourceTitle:'Adrian’s statistics',
      ...podcastSourceMeta, documentType:'Podcast note-sheet heading with table', possibleFinalTasks:['A'],
      verificationReminder:'Obtain and verify the missing countries and visitor figures from the recording in Stage 3.',
      title:'Podcast 欄目 · Adrian’s statistics', initialTasks:['A'], expectedTasks:['A'], choiceRequired:true,
      decision:'QAB 的四個目的地欄需要這組統計',
      explanation:'Task 5 要填去年全球最熱門的四個旅遊目的地；這個原生筆記欄已列出 Country／Number of visitors 表格，所以先標 Task A。',
      revision:'參考分類：Task A。國家和數字必須由 Stage 3 錄音取得，Stage 2 不預填。'
    },
    {
      id:'2013-b1-category-note-unusual-hotels', order:11, kind:'note', page:3,
      selector:'#source-2013-b1-note-hotels', sourceTitle:'Unusual hotels',
      ...podcastSourceMeta, documentType:'Podcast note-sheet heading', possibleFinalTasks:['C'],
      verificationReminder:'Obtain and verify the hotel types, locations and reasons from the recording in Stage 3.',
      title:'Podcast 欄目 · Unusual hotels', initialTasks:['C'], expectedTasks:['C'], choiceRequired:true,
      decision:'Task C 主題直接對上',
      explanation:'Task 7 是特色酒店短篇專題文章，Boss Letter 又提醒查看 Travel Report 筆記；Unusual hotels 欄目因此先標 Task C。',
      revision:'參考分類：Task C。酒店類型、地點和受歡迎原因仍須在 Stage 3 聽取。'
    },
    {
      id:'2013-b1-category-note-effects', order:12, kind:'note', page:3,
      selector:'#source-2013-b1-note-effects', sourceTitle:'Effects of travel and tourism',
      ...podcastSourceMeta, documentType:'Podcast note-sheet heading', possibleFinalTasks:[],
      verificationReminder:'Listen and record the required notes in Stage 3; do not import the 2013 B2 Task C route into B1.',
      title:'Podcast 欄目 · Effects of travel and tourism', initialTasks:[], expectedTasks:[], initialDisposition:'listening', expectedDisposition:'listening', choiceRequired:true,
      decision:'要聽、要記，但不符合 B1 三項成品',
      explanation:'這個欄目仍屬完整 Travel Report 筆記；但 B1 的 Fact File、Plaza Hotel 電郵和特色酒店文章都沒有要求旅遊業影響，所以不標 A／B／C。',
      revision:'參考分類：只供聆聽。不要把同年份 B2 的 Task C 結論移到 B1。'
    }
  ];

  const sourceInventory = [
    {id:'inventory-podcast', page:3, title:'Travel Report 聆聽筆記表', role:'五個欄目分開分類', tasks:['A','C']},
    {id:'inventory-boss-letter', page:4, title:'Casey Wong 給 Marty Poon 的電郵', role:'任務指示文件', tasks:[]},
    {id:'inventory-wto', page:5, title:'WTO 旅遊統計', role:'來源文件', tasks:['A']},
    {id:'inventory-adverts', page:5, title:'假期公司廣告', role:'來源文件', tasks:['C']},
    {id:'inventory-beacon', page:6, title:'Beacon Hotel 網頁', role:'來源文件', tasks:['C']},
    {id:'inventory-airport', page:7, title:'機場委員會記者會', role:'來源文件', tasks:['A']},
    {id:'inventory-bloggers', page:7, title:'旅遊網誌', role:'共享來源文件', tasks:['A','C']},
    {id:'inventory-minutes', page:8, title:'銷售會議紀錄', role:'來源文件', tasks:['B']},
    {id:'inventory-plaza', page:9, title:'Plaza Hotel 廣告', role:'來源文件', tasks:['B']}
  ];

  window.EDMUND_2013_B1_CURATION_STAGE2 = Object.freeze({
    version:'2013-b1-stage2-v1.0.1',
    steps:Object.freeze([...documents, ...podcast].map(item => Object.freeze({...item}))),
    sourceInventory:Object.freeze(sourceInventory.map(item => Object.freeze({...item})))
  });
})();
