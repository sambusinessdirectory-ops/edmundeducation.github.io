(() => {
  'use strict';

  const authority = window.EDMUND_2024_B2_STAGE4_ANALYSIS;
  if (!authority || authority.recordCount !== 301) throw new Error('The complete 301-record 2024 Stage 4 authority must load first.');

  const sources = [
    {id:'2024-source-radio-transcript',key:'radio',page:5,selector:'#df5 .transcript-doc',title:'Captain Moby 與控制中心無線電通訊',documentType:'無線電通訊謄本',writer:'Captain Moby、control centre',audience:'事故調查／World City Travel 內部讀者',date:'27 March',tasks:['A'],categoryId:'p2-doc-radio-transcript'},
    {id:'2024-source-sydney-times',key:'sydney-times',page:6,selector:'#df6 .newspaper',title:'The Sydney Times · Catamaran Caught by the Weather',documentType:'報章新聞',writer:'The Sydney Times、World City Travel spokesperson',audience:'公眾讀者',date:'29 March',tasks:['A','B','C'],provisional:['C'],categoryId:'p2-doc-sydney-times'},
    {id:'2024-source-sms',key:'sms',page:7,selector:'#df7 .sms-doc',title:'David Atkinson 與 Captain Moby 短訊',documentType:'短訊對話',writer:'Dr David Atkinson、Captain Moby',audience:'彼此；其後轉交 Avery Goh',date:'31 March',tasks:['A','B','C'],categoryId:'p2-doc-sms'},
    {id:'2024-source-shane-email',key:'shane-email',page:8,selector:'#df8 .email-doc',title:'Shane Lee 給 Avery Goh 的電郵',documentType:'內部電郵',writer:'Shane Lee',audience:'Avery Goh',date:'2 April, 09:32AM',tasks:['B','C'],provisional:['B'],categoryId:'p2-doc-shane-email'},
    {id:'2024-source-booking-calendar',key:'booking-calendar',page:8,selector:'#df8 .calendar',title:'World City Travel cruise booking calendar',documentType:'預訂日曆／圖表',writer:'World City Travel',audience:'公司內部職員',date:'未列明',tasks:['B'],categoryId:'p2-doc-booking-calendar'},
    {id:'2024-source-yacht-brochure',key:'yacht-brochure',page:9,selector:'#df9 .brochure',title:'Luxury Yachts sales brochure',documentType:'產品銷售冊節錄',writer:'Luxury Yachts',audience:'潛在遊艇買家',date:'2023–2026 models',tasks:['C'],categoryId:'p2-doc-yacht-brochure'},
    {id:'2024-source-staff-minutes',key:'staff-minutes',page:10,selector:'#df10 .minutes-doc',title:'World City Travel Staff Meeting minutes',documentType:'正式會議紀錄',writer:'Nico Lin（secretary）；Shane Lee、Avery Goh、Captain Moby（發言）',audience:'World City Travel 內部職員',date:'10 April, 10:00AM',tasks:['A','B','C'],provisional:['A'],categoryId:'p2-doc-staff-minutes'},
    {id:'2024-source-company-handbook',key:'company-handbook',page:11,selector:'#p1-source-handbook',title:'World City Travel company handbook',documentType:'公司手冊／事故報告指引',writer:'World City Travel',audience:'公司僱員',date:'未列明',tasks:['A'],categoryId:'p2-doc-company-handbook'},
    {id:'2024-source-david-biography',key:'david-biography',page:11,selector:'#p2-source-biography',title:'David Atkinson 網站人物傳記',documentType:'公司網站人物傳記',writer:'World City Travel',audience:'網站訪客／潛在顧客',date:'未列明',tasks:['B','C'],categoryId:'p2-doc-david-biography'},
    {id:'2024-source-data-file-ending',key:'data-file-ending',page:11,selector:'#df11 .data-file-ending-notices',title:'Data File ending notices',documentType:'題本行政及出版通知',writer:'HKEAA',audience:'考生／試卷讀者',date:'未列明',tasks:[],categoryId:null}
  ];
  const sourceById = new Map(sources.map(source => [source.id,source]));
  const taskForType = type => ({1:'A',2:'B',3:'C'})[type] || null;
  const taskNumberToLetter = Object.freeze({8:'A',9:'B',10:'C'});
  const tasksIn = record => [...new Set([...record.originalType.matchAll(/Task\s*(8|9|10)/gi)].map(match => taskNumberToLetter[match[1]]))];
  const taskMentionsIn = record => [...new Set([...record.rawMarkdown.matchAll(/Task\s*(8|9|10)/gi)].map(match => taskNumberToLetter[match[1]]))];
  const cleanExcerpt = value => String(value || '').trim().replace(/^[“"]|[”"]$/g,'').trim();
  const answerIsBankable = record => /^[1-3]\b/.test(record.originalType) && !/只用來判斷證據狀態|不寫入|完全省略|只作指路|只供理解|只控制語氣|不要寫入|排除/.test(record.answerDecision);
  const targetOverrides = new Map([
    ['2024-analysis-radio-date-27th-march',{selector:'#df5 .transcript-doc h4:nth-of-type(1)',phrase:'27th March'}],
    ['2024-analysis-radio-time-4-37pm',{selector:'#df5 .transcript-doc h4:nth-of-type(1)',phrase:'4:37pm'}],
    ['2024-analysis-radio-control-centre-to-captain-moby',{selector:'#df5 .transcript-doc > p:nth-of-type(1)',phrase:'Control centre to Captain Moby.'}],
    ['2024-analysis-radio-date-27th-march-2',{selector:'#df5 .transcript-doc h4:nth-of-type(2)',phrase:'27th March'}],
    ['2024-analysis-radio-time-5-00pm',{selector:'#df5 .transcript-doc h4:nth-of-type(2)',phrase:'5:00pm'}],
    ['2024-analysis-radio-captain-moby-to-control',{selector:'#df5 .transcript-doc > p:nth-of-type(5)',phrase:'Captain Moby to control…'}],
    ['2024-analysis-radio-date-27th-march-3',{selector:'#df5 .transcript-doc h4:nth-of-type(3)',phrase:'27th March'}],
    ['2024-analysis-radio-time-5-50pm',{selector:'#df5 .transcript-doc h4:nth-of-type(3)',phrase:'5:50pm'}],
    ['2024-analysis-sydney-times-news-article-from-the-sydney-times',{selector:'#df6 .newspaper .dateline',phrase:'The Sydney Times'}],
    ['2024-analysis-sms-sms-messages-between-david-atkinson-and-captain-moby',{selector:'#df7 .page-head h2',phrase:'SMS messages'}],
    ['2024-analysis-sms-david-atkinson',{selector:'#df7 .message:nth-of-type(1) > b',phrase:'David Atkinson'}],
    ['2024-analysis-sms-captain-moby',{selector:'#df7 .message:nth-of-type(2) > b',phrase:'Captain Moby'}],
    ['2024-analysis-sms-david-atkinson-2',{selector:'#df7 .message:nth-of-type(3) > b',phrase:'David Atkinson'}],
    ['2024-analysis-sms-captain-moby-2',{selector:'#df7 .message:nth-of-type(4) > b',phrase:'Captain Moby'}],
    ['2024-analysis-sms-captain-moby-3',{selector:'#df7 .message:nth-of-type(5) > b',phrase:'Captain Moby'}],
    ['2024-analysis-sms-david-atkinson-3',{selector:'#df7 .message:nth-of-type(6) > b',phrase:'David Atkinson'}],
    ['2024-analysis-shane-email-email-from-shane-lee-to-avery-goh',{selector:'#p2-source-shane-email',phrase:'Shane Lee'}],
    ['2024-analysis-shane-email-from-shane-lee',{selector:'#p2-source-shane-email p:nth-of-type(3) b',phrase:'From'}],
    ['2024-analysis-shane-email-its-particularly-bad-timing-as-were-trying-hard-on-promoting-the-new-adv',{selector:'#df8 .email-doc > p:nth-of-type(3)',phrase:'It’s particularly bad timing as we’re trying to push hard on promoting the new Adventure Fishing Tour.'}],
    ['2024-analysis-booking-calendar-world-city-travel-cruise-booking-calendar',{selector:'#p2-source-booking-calendar',phrase:'World City Travel cruise booking calendar'}],
    ['2024-analysis-booking-calendar-key',{selector:'#df8 .calendar-key .available',phrase:'Available'}],
    ['2024-analysis-yacht-brochure-extract-from-luxury-yachts-sales-brochure',{selector:'#df9 .page-head h2',phrase:'Luxury Yachts sales brochure'}],
    ['2024-analysis-yacht-brochure-d69x',{selector:'#df9 .brochure section:nth-of-type(1) h3',phrase:'D69X'}],
    ['2024-analysis-yacht-brochure-d79x',{selector:'#df9 .brochure section:nth-of-type(2) h3',phrase:'D79X'}],
    ['2024-analysis-staff-minutes-minutes-of-world-city-travel-staff-meeting',{selector:'#df10 .page-head h2',phrase:'Staff meeting minutes'}],
    ['2024-analysis-staff-minutes-date-and-time-wednesday-10th-april-10am',{selector:'#df10 .minutes-doc dl div:nth-child(1) dd',phrase:'Wednesday 10th April, 10am'}],
    ['2024-analysis-staff-minutes-venue-main-office-conference-room',{selector:'#df10 .minutes-doc dl div:nth-child(2) dd',phrase:'Main Office Conference Room'}],
    ['2024-analysis-staff-minutes-chairperson-shane-lee-ceo',{selector:'#df10 .minutes-doc dl div:nth-child(3) dd',phrase:'Shane Lee, CEO'}],
    ['2024-analysis-staff-minutes-members-avery-goh-manager',{selector:'#df10 .minutes-doc dl div:nth-child(4) dd',phrase:'Avery Goh, Manager'}],
    ['2024-analysis-staff-minutes-members-captain-moby',{selector:'#df10 .minutes-doc dl div:nth-child(4) dd',phrase:'Captain Moby'}],
    ['2024-analysis-staff-minutes-secretary-nico-lin',{selector:'#df10 .minutes-doc dl div:nth-child(5) dd',phrase:'Nico Lin'}]
  ]);

  const evidenceDrafts = authority.records.map((record,index) => {
    const type = Number(record.originalType.match(/^([1-6])\b/)?.[1] || 0);
    const source = sourceById.get(record.sourceId);
    if (!source) throw new Error(`Unknown Stage 4 source ${record.sourceId}`);
    const explicitTasks = tasksIn(record);
    const task = taskForType(type) || (explicitTasks.length === 1 ? explicitTasks[0] : null);
    const target=targetOverrides.get(record.id)||{selector:source.selector,phrase:record.mode === 'quotation' ? cleanExcerpt(record.excerpt) : ''};
    return {
      id:record.evidenceId,
      analysisId:record.id,
      sourceId:record.sourceId,
      page:source.page,
      selector:target.selector,
      phrase:target.phrase,
      quote:record.excerpt || record.visualObservation,
      visual:record.mode === 'visual',
      type,
      task,
      tasks:explicitTasks.length ? explicitTasks : task ? [task] : [],
      title:record.heading,
      originalType:record.originalType,
      answerDecision:record.answerDecision,
      addToBank:answerIsBankable(record),
      bankText:record.answerHandling,
      distraction:type === 6,
      semantic:index + 1,
      taskMentions:taskMentionsIn(record)
    };
  });
  for (const item of evidenceDrafts) item.groupTask=item.task||null;
  const evidence = evidenceDrafts.map(item=>Object.freeze(item));

  const revisionsByEvidence = new Map([
    ['2024-evidence-sydney-times-a-catamaran-owned-by-world-city-travel',{id:'2024-reclassify-sydney-times-c-to-ac',categoryId:'p2-doc-sydney-times',from:['C'],to:['A','C'],explanation:'Stage 2 暫定 Task C；讀到第一項事故事實時才追加 Task A，保留原來的 C 分類歷史。'}],
    ['2024-evidence-sydney-times-a-spokesperson-for-world-city-travel-stated-that-due-to-the-accident',{id:'2024-reclassify-sydney-times-c-to-abc',categoryId:'p2-doc-sydney-times',from:['A','C'],to:['A','B','C'],explanation:'讀到取消與退款安排時才追加 Task B；文件關係由 A + C 逐步修訂為 A + B + C。'}],
    ['2024-evidence-shane-email-lets-try-to-make-it-an-even-better-deal',{id:'2024-reclassify-shane-email-b-to-bc',categoryId:'p2-doc-shane-email',from:['B'],to:['B','C'],explanation:'電郵前段支援 Task B；到達第一個確實的 Fishing Tour 內容時才追加 Task C，保留原 B stamp。'}],
    ['2024-evidence-staff-minutes-which-led-to-the-cancellation-of-the-sydney-whale-watching-cruise',{id:'2024-reclassify-staff-minutes-a-to-ab',categoryId:'p2-doc-staff-minutes',from:['A'],to:['A','B'],explanation:'會議先交代事故調查；讀到取消航程時才追加 Task B。'}],
    ['2024-evidence-staff-minutes-chez-poisson-could-no-longer-provide-the-buffet-for-the-adventure-fishin',{id:'2024-reclassify-staff-minutes-a-to-abc',categoryId:'p2-doc-staff-minutes',from:['A','B'],to:['A','B','C'],explanation:'讀到第一項 Adventure Fishing Tour 更新時才追加 Task C；文件關係由 A + B 逐步修訂為 A + B + C。'}]
  ]);
  const routeTrigger = item => {
    const text = `${item.quote} ${item.title}`;
    if (item.sourceId === '2024-source-david-biography' && /stands as his most famous work/i.test(text)) return '2024-source-sms';
    if (item.id === '2024-evidence-booking-calendar-may-week-1-checked') return '2024-source-staff-minutes';
    if (item.id === '2024-evidence-sydney-times-the-accident-was-likely-to-have-been-caused-by-bad-weather') return '2024-source-radio-transcript';
    return null;
  };

  const sourceRoute = [
    {phase:'A',sourceId:'2024-source-company-handbook',entry:'Task A 指定起點',reason:'Boss letter 明確要求先讀公司手冊，找出內部事故報告必須涵蓋的資料。'},
    {phase:'A',sourceId:'2024-source-radio-transcript',entry:'Task A 已確認來源',reason:'Stage 2 已確認這是 Task A 事故文件；必須在 Task A 邊界前完整讀完。'},
    {phase:'A',sourceId:'2024-source-sms',entry:'Tasks A + B + C 共用來源 · 最早適用 A',reason:'Boss letter 已指出短訊支援全部任務；按當下已知分類，在最早適用的 Task A 閱讀線完整讀一次。'},
    {phase:'A',sourceId:'2024-source-staff-minutes',entry:'暫定 Task A 來源',reason:'Stage 2 暫定 A；後來發現的 B、C 關係只在相應原句到達時逐步追加。'},
    {phase:'B',sourceId:'2024-source-shane-email',entry:'Task B 指定起點',reason:'Boss letter 明確要求先讀 Shane Lee 的電郵，建立跟進電郵的目的、語氣和補償脈絡。'},
    {phase:'B',sourceId:'2024-source-booking-calendar',entry:'Task B 已確認來源',reason:'Stage 2 已確認 Task B；完整讀完後才進入下一份 B 來源。'},
    {phase:'B',sourceId:'2024-source-david-biography',entry:'Tasks B + C 來源 · 最早適用 B',reason:'Stage 2 已決定 B + C；免費 Aqua Vita 相片首先支援 Task B，因此在 B 閱讀線完整讀一次。'},
    {phase:'C',sourceId:'2024-source-sydney-times',entry:'Task C 指定起點',reason:'Boss letter 指定 Sydney Times 作 Task C 入口；A、B 關係只在讀到相應句子時逐步追加。'},
    {phase:'C',sourceId:'2024-source-yacht-brochure',entry:'Task C 已確認來源',reason:'完成 C 起點及 Podcast 複習後，完整閱讀產品資料，判斷哪些規格可準確轉化成廣告內容。'},
    {phase:'final',sourceId:'2024-source-data-file-ending',entry:'行政通知 · 最後核對',reason:'只在全部實質來源完成後核對行政及出版通知，確認它們不是三篇作文的內容證據。'}
  ];

  const podcastReviews = new Map([
    ['2024-source-staff-minutes',{id:'2024-data-podcast-review-task-a',kind:'podcastReview',sourceId:'2024-podcast-review-board',page:3,selector:'[data-note="review-findings"]',title:'Task A 邊界複習 · Review Board 筆記',type:5,task:'A',groupTask:'A',routePhase:'A',quote:'Findings of Review Board',podcastField:'review-findings',explanation:'完成 handbook、radio、SMS 及 staff minutes 後，回看 Stage 3 已保存或已播放到的 Review Board 筆記；不重播、不新增尚未聽到的答案。'}],
    ['2024-source-david-biography',{id:'2024-data-podcast-review-task-b',kind:'podcastReview',sourceId:'2024-podcast-compensation',page:3,selector:'[data-note="compensation"]',title:'Task B 邊界複習 · Compensation 筆記',type:5,task:'B',groupTask:'B',routePhase:'B',quote:'Compensation',podcastField:'compensation',explanation:'完成 Shane email、booking calendar 及 biography 後，回看 Stage 3 已保存或已播放到的 Compensation 筆記；不改動播放位置。'}],
    ['2024-source-sydney-times',{id:'2024-data-podcast-review-task-c',kind:'podcastReview',sourceId:'2024-podcast-fishing-tour',page:3,selector:'[data-note="fishing-tour"]',title:'Task C 起點後複習 · Adventure Fishing Tour 筆記',type:5,task:'C',groupTask:'C',routePhase:'C',quote:'Adventure Fishing Tour',podcastField:'fishing-tour',explanation:'完整讀完 Task C 指定起點 Sydney Times 後，回看已到達的 Adventure Fishing Tour 筆記，再處理其餘 C 來源。'}]
  ]);

  const steps = [
    {id:'2024-data-orientation-source-order',kind:'orientation',sourceId:'2024-source-company-handbook',page:11,selector:'#p1-source-handbook',title:'Stage 4 · 一次完整讀完一份來源',type:5,task:null,groupTask:null,quote:'完整 Task A 閱讀線 → A 複習 → 完整 Task B 閱讀線 → B 複習 → Task C 起點 → C 複習 → 其餘 C',explanation:'先完成當下已知的 Task A 來源，再完成 Task B，最後進入 Task C。一旦打開來源，就按原文順序完成全部分析單位；句子任務顏色不會把文件拆開或改寫閱讀線。'},
    {id:'2024-data-orientation-evidence-types',kind:'orientation',sourceId:'2024-source-company-handbook',page:11,selector:'#p1-source-handbook',title:'先分清六種證據類型',type:5,task:null,quote:'Type 1–6',explanation:'Type 1／2／3 是 Tasks A／B／C 可用內容；Type 4 是語義、語氣或目的；Type 5 是提示、更新或更正；Type 6 是背景噪音、淘汰或不採用，會以紅色刪除線顯示。'}
  ];
  const introduced = new Set();
  const appendEvidenceStep = item => {
    const source = sourceById.get(item.sourceId);
    const routeEntry=sourceRoute.find(entry=>entry.sourceId===source.id);
    if (!introduced.has(source.id)) {
      introduced.add(source.id);
      steps.push({id:`2024-data-source-introduction-${source.key}`,kind:'sourceIntroduction',sourceId:source.id,page:source.page,selector:source.selector,title:`${routeEntry.entry} · ${source.title}`,type:5,task:source.tasks.length === 1 ? source.tasks[0] : null,groupTask:null,routePhase:routeEntry.phase,quote:source.title,sourceRunStart:true,explanation:`${source.documentType}；寫作者／說話者：${source.writer}；預期讀者：${source.audience}；日期：${source.date}。${routeEntry.reason}`});
    }
    steps.push({id:`2024-data-${item.id.replace(/^2024-evidence-/,'')}`,kind:'evidence',evidenceId:item.id,analysisId:item.analysisId,sourceId:item.sourceId,page:item.page,selector:item.selector,phrase:item.phrase,title:item.title,task:item.task,tasks:item.tasks,groupTask:item.groupTask,routePhase:routeEntry.phase,semantic:item.semantic,type:item.type,quote:item.quote,addToBank:item.addToBank});
    const revision = revisionsByEvidence.get(item.id);
    if (revision) {
      steps.push({id:revision.id,kind:'classificationRevision',sourceId:source.id,page:source.page,selector:source.selector,title:`逐步修訂 Part 2 分類 · ${source.title}`,type:5,task:null,groupTask:item.groupTask,routePhase:routeEntry.phase,semantic:item.semantic,quote:`${revision.from.join(' + ')} → ${revision.to.join(' + ')}`,classificationRevision:revision,explanation:revision.explanation});
    }
    const destinationId = routeTrigger(item);
    if (destinationId) {
      const destination = sourceById.get(destinationId);
      steps.push({id:`2024-route-${item.id.replace(/^2024-evidence-/,'')}-to-${destination.key}`,kind:'routeVisit',sourceId:destination.id,page:destination.page,selector:destination.selector,title:`來源 detour · 前往 ${destination.title}`,type:5,task:item.task,groupTask:item.groupTask,routePhase:routeEntry.phase,semantic:item.semantic,quote:destination.title,routeFrom:item.id,routeTo:destination.id,returnTo:item.id,explanation:'保留原來閱讀位置，只回看已完成的來源作比較；這一步不會把 destination 全文直接收入證據庫。'});
      steps.push({id:`2024-return-${destination.key}-to-${item.id.replace(/^2024-evidence-/,'')}`,kind:'routeReturn',sourceId:item.sourceId,page:item.page,selector:item.selector,phrase:item.phrase,title:'返回原句 · 繼續原有閱讀位置',type:5,task:item.task,groupTask:item.groupTask,routePhase:routeEntry.phase,semantic:item.semantic,quote:item.quote,routeFrom:item.id,routeTo:destination.id,returnTo:item.id,explanation:'核對完成，精確返回觸發線索；已到達標記與 evidence bank 保持不重複。'});
    }
  };
  for (const routeEntry of sourceRoute) {
    const sourceEvidence=evidence.filter(item=>item.sourceId===routeEntry.sourceId).sort((a,b)=>a.semantic-b.semantic);
    for (const item of sourceEvidence) appendEvidenceStep(item);
    const review=podcastReviews.get(routeEntry.sourceId);
    if(review)steps.push(review);
  }
  steps.push(
    {id:'2024-data-final-evidence-audit',kind:'audit',sourceId:'2024-source-data-file-ending',page:11,selector:'#df11 .data-file-ending-notices',title:'最終證據審核 · A／B／C',type:5,task:null,quote:'Evidence audit',explanation:'逐項檢查 evidence bank：只保留已確認、可追溯、真正滿足 task contract 的內容；Type 6 與已被後來決定取代的資料不可冒充最後答案。'},
    {id:'2024-data-stage-complete',kind:'complete',sourceId:'2024-source-data-file-ending',page:11,selector:'#df11 .data-file-ending-notices',title:'Stage 4 完成 · 逐句取證已核實',type:5,task:null,quote:'THIS IS THE LAST PAGE OF THE PART B2 DATA FILE',explanation:'Data Files 5–11 的 301 個分析單位、分類修訂、detour 與 evidence bank 均已核對。下一步進入 Stage 5，以已到達證據規劃、獨立起稿、核對 teacher-created draft model，並安全轉移自己的答案。'}
  );

  window.EDMUND_2024_B2_STAGE4 = Object.freeze({
    version:'2024-b2-stage4-v4-task-lines',
    migratesFrom:Object.freeze(['2024-b2-stage4-v2-task-first','2024-b2-stage4-v3-source-continuous']),
    migrationIds:Object.freeze({
      '2024-route-sms-i-also-think-there-should-be-a-little-reminder-about-what-im-most-famous-to-david-biography':'2024-route-david-biography-stands-as-his-most-famous-work-to-sms',
      '2024-return-david-biography-to-sms-i-also-think-there-should-be-a-little-reminder-about-what-im-most-famous':'2024-return-sms-to-david-biography-stands-as-his-most-famous-work',
      '2024-route-radio-seems-like-some-clouds-are-rolling-in-to-sydney-times':'2024-route-sydney-times-the-accident-was-likely-to-have-been-caused-by-bad-weather-to-radio',
      '2024-return-sydney-times-to-radio-seems-like-some-clouds-are-rolling-in':'2024-return-radio-to-sydney-times-the-accident-was-likely-to-have-been-caused-by-bad-weather',
      '2024-route-staff-minutes-he-suggested-that-the-booking-calendar-be-consulted-first-before-contact-to-booking-calendar':'2024-route-booking-calendar-may-week-1-checked-to-staff-minutes',
      '2024-return-booking-calendar-to-staff-minutes-he-suggested-that-the-booking-calendar-be-consulted-first-before-contact':'2024-return-staff-minutes-to-booking-calendar-may-week-1-checked'
    }),
    sourceRoute:Object.freeze(sourceRoute.map(item=>Object.freeze(item))),
    authority,
    labels:Object.freeze({1:'Task A · 可用內容',2:'Task B · 可用內容',3:'Task C · 可用內容',4:'語義／語氣／目的',5:'提示／更新／更正',6:'噪音／淘汰／不採用'}),
    sources:Object.freeze(sources.map(item => Object.freeze(item))),
    evidence:Object.freeze(evidence),
    steps:Object.freeze(steps.map(item => Object.freeze(item)))
  });
})();
