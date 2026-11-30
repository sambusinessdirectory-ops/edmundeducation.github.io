(() => {
  'use strict';

  const data = (stepId, label, contentId, options = {}) => Object.freeze({
    kind:'data', id:`data:${stepId}`, stepId, label, contentId,
    confirmed:true, replacesEarlier:false, mustParaphrase:true, mandatory:true,
    risk:'避免把來源限定擴大成普遍或必然事實。', copyWarning:'不可整句照抄原始資料；保留事實後改寫。',
    ...options
  });
  const podcast = (cueId, label, contentId, options = {}) => Object.freeze({
    kind:'podcast', id:`podcast:${cueId}`, cueId, label, contentId,
    confirmed:true, replacesEarlier:false, mustParaphrase:true, mandatory:true,
    risk:'保留錄音中的限定、因果與例子邊界。', copyWarning:'把錄音筆記轉成完整句，不要逐字搬錄音稿。',
    ...options
  });
  const instruction = (stepId, label, contentId, options = {}) => Object.freeze({
    kind:'instruction', id:`instruction:${stepId}`, stepId, label, contentId,
    confirmed:true, replacesEarlier:false, mustParaphrase:false, mandatory:true,
    risk:'任務合約不可被資料檔例子取代。', copyWarning:'這是格式或身份依據，不是可直接貼入正文的內容。',
    ...options
  });

  const taskBriefs = Object.freeze({
    A:Object.freeze({
      task:'A', taskNumber:8, title:'Hong Kong Tourism: The Way It Was',
      writer:'Marty Poon', role:'Assistant to Casey Wong, editor in charge of Asia Life',
      reader:'Asia Life magazine readers', purpose:'以具體例子介紹 1920 年代香港的旅遊與旅客經歷。',
      genre:'Short feature article', tone:'資訊清楚、具歷史畫面感、適合雜誌讀者；不可寫成私人電郵。',
      wordGuide:'around 150 words', readerPages:Object.freeze([12,13])
    }),
    B:Object.freeze({
      task:'B', taskNumber:9, title:'Email to Queenie Lau',
      writer:'Marty Poon', role:'Assistant to Casey Wong, editor in charge of Asia Life',
      reader:'Queenie Lau, contributing writer', purpose:'告知文章必須修改的事項並提醒正式截止日期。',
      genre:'Professional email', tone:'禮貌、直接、專業而具體；清楚區分必須修改與一般禮貌語。',
      wordGuide:'around 120 words', readerPages:Object.freeze([14,15])
    }),
    C:Object.freeze({
      task:'C', taskNumber:10, title:'Editorial: positive effects of tourism',
      writer:'Marty Poon', role:'Assistant to Casey Wong writing for Asia Life',
      reader:'Asia Life magazine readers', purpose:'以社論反駁 Kevin Hui，把重點放在旅遊對當地人的正面影響。',
      genre:'Magazine editorial', tone:'正式、具說服力、立場清楚但承認合理顧慮；避免把反駁寫成人身攻擊。',
      wordGuide:'around 200 words', readerPages:Object.freeze([16,17])
    })
  });

  const models = Object.freeze({
    A:Object.freeze({authority:'Teacher-authored reference essay · not an official HKEAA answer', verifiedWordCount:150, title:'Hong Kong Tourism: The Way It Was', paragraphs:Object.freeze([
      'Travel to Hong Kong in the 1920s was slow, costly and largely reserved for the wealthy. International visitors arrived by ship or train; a voyage from London could take six weeks. Once here, guests could hire horses and carriages from hotel stables, while rickshaws were also common and popular with tourists.',
      'Affluent visitors travelled in style. Many brought servants, for whom hotels provided extra rooms, as well as large quantities of luggage and special dinner outfits. Accommodation was expensive too: in today’s money, a room at the Dragon Hotel cost about $10,300 in 1928, compared with $4,200 in 2013.',
      'Entertainment was equally distinctive. Elegantly dressed guests danced after dinner, while some North American tourists came to the New Territories to hunt tigers. In 1923, an American visitor even shot one near Fanling. Hong Kong tourism then was certainly a world away from today.'
    ])}),
    B:Object.freeze({authority:'Teacher-authored reference essay · not an official HKEAA answer', verifiedWordCount:128, title:'Revisions to your article on plastic-surgery holidays', to:'Queenie Lau', subject:'Revisions to your article on plastic-surgery holidays', salutation:'Dear Ms Lau,', paragraphs:Object.freeze([
      'Thank you for submitting your article. The editorial team would be pleased to consider it for publication once the following changes have been made.',
      'Please add a title of no more than 80 characters and reduce the article from 1,200 words to our 900-word limit. Check the spelling of all Thai place names and confirm that every factual detail is accurate.',
      'Please also send 15–20 high-resolution JPEG images electronically. Identify the source of each image and ensure that copyright is not breached; our team will select five for publication.',
      'Please return the revised article by 30 April. Thank you for your cooperation. I look forward to receiving it.'
    ]), closing:'Yours sincerely,\nMarty Poon'}),
    C:Object.freeze({authority:'Teacher-authored reference essay · not an official HKEAA answer', verifiedWordCount:192, title:'Tourism: A Force for Progress and Preservation', paragraphs:Object.freeze([
      'Kevin Hui argues that tourism is increasingly harmful and supports keeping isolated tribes beyond tourists’ reach so that their traditions remain free from outside influence. His concern deserves respect, but it overlooks what responsible tourism can achieve.',
      'First, visitors bring money into communities. Tourism creates jobs, helps families pay for their children’s education, and gives governments revenue for projects such as clean-water supplies, roads and hospitals. These benefits improve residents’ daily lives, not just tourists’ holidays.',
      'Contact with visitors can also bring knowledge. Local people can practise languages and exchange practical ideas. In Kenya’s Sauri village, one visitor helped residents create a webpage, allowing people elsewhere to learn about the community. A visiting writer also recorded and published local stories for new audiences.',
      'Most importantly, respectful tourism can preserve culture. Thailand’s traditional Nora Dance had almost disappeared by the 1980s. Hotels then began staging it for tourists; today, festivals and competitions are held across the country.',
      'Poorly managed tourism can cause harm, but isolation is not the only answer. When communities are respected and benefits are shared, tourism can improve lives while keeping traditions alive.'
    ])})
  });

  const units = [];
  const add = (task, id, kind, text, paragraph, purpose, structure, sources = [], options = {}) => {
    const brief = taskBriefs[task];
    const position = options.position || (kind === 'heading' ? '標題／格式單位' : `第 ${paragraph + 1} 段`);
    const tone = options.tone || brief.tone;
    const commonMistake = options.commonMistake || '不要把來源句式逐字搬入；保留功能與事實後重新組織。';
    units.push(Object.freeze({
      task,id,kind,text,paragraph,order:units.length,keywords:Object.freeze(options.keywords || []),structurePhrases:Object.freeze(options.structurePhrases || []),sources:Object.freeze(sources),
      guide:Object.freeze({communicativePurpose:purpose,taskRelationship:options.taskRelationship || `支援 Task ${task} 的 ${brief.purpose}`,position,tone,evidence:sources.map(source => source.label),paraphrase:options.paraphrase || (sources.length ? '綜合或轉述來源；沒有把原句當成答案。' : '屬結構／語篇功能，不新增外部事實。'),languageFeature:structure,commonMistake,alternative:options.alternative || '可用其他準確而功能相同的表達；不必複製這一句。'}),
      analysis:Object.freeze({
        originalNote:sources.length ? sources.map(source => source.label).join('；') : '本單位沒有新增來源事實；作用在組織、立場或文類。',
        formMeaning:structure,
        pedagogicalMove:`先辨認這句的功能：${purpose}；再觀察形式如何服務意思。`,
        contextEffect:`放在${position}，對讀者的作用是：${options.readerEffect || purpose}`,
        transfer:options.transfer || `可把同一功能移到新題目：先保留句式功能，再更換為另一組已核實證據。`,
        limits:commonMistake
      })
    }));
  };

  // Task A · supplied title plus nine sentence units.
  add('A','2013-writing-a-model-title','heading',models.A.title,0,'保留原卷指定標題，明確設定歷史旅遊主題。','名詞短語加冒號後的對照式副題；標題不是完整句。',[],{position:'提供的標題',commonMistake:'不可改成泛指現代香港旅遊，也不可另加沒有要求的副題。'});
  add('A','2013-writing-a-model-overview','sentence','Travel to Hong Kong in the 1920s was slow, costly and largely reserved for the wealthy.',0,'以三個受證據支持的特徵建立全文主線。','was + 三個平行補語；largely 避免絕對化。',[
    podcast('past-longer-journeys-and-holidays','journeys took longer, so holidays were longer','A-journey-slow'),
    podcast('past-only-rich-could-afford','travel was expensive; only the very rich could afford it','A-cost-wealth')
  ],{keywords:['1920s','slow','costly','wealthy'],structurePhrases:['largely reserved for'],commonMistake:'slow 是旅程需時，不是說所有交通工具性能都慢；largely 不能刪成絕對 all。'});
  add('A','2013-writing-a-model-arrival','sentence','International visitors arrived by ship or train; a voyage from London could take six weeks.',0,'用交通工具和量化例子具體化 slow。','分號連接一般交通方式與具體例子；could 保留可能性。',[
    podcast('past-transport-ship-or-train','international travel meant ship or train','A-transport-mode'),
    podcast('past-six-week-voyage','London to Hong Kong by ship: six weeks','A-six-week-voyage')
  ],{keywords:['ship or train','six weeks'],structurePhrases:[';','could take'],commonMistake:'不要寫成每一名旅客或每一段旅程必然需時六星期。'});
  add('A','2013-writing-a-model-local-transport','sentence','Once here, guests could hire horses and carriages from hotel stables, while rickshaws were also common and popular with tourists.',0,'交代抵港後的地面交通，將馬車配套與人力車例子合併。','Once here 前置時間；while 並列兩種交通；could 表可用選擇。',[
    data('data-analysis-p10-dh-had-stables-for-horses-like-other-hotels','hotels had stables','A-hotel-stables'),
    data('data-analysis-p10-people-used-to-hire-horse-carriage','people hired horse and carriage','A-horse-carriage'),
    data('data-analysis-p11-visual-hong-kong-rickshaw-licence-comparison-1928-and-2013','3,243 rickshaw licences in 1928','A-rickshaw-common'),
    data('data-analysis-p11-rickshaws-were-always-popular-with-the-tourists','rickshaws popular with tourists','A-rickshaw-popular')
  ],{keywords:['horses and carriages','hotel stables','rickshaws'],structurePhrases:['Once here','while'],commonMistake:'common 來自 1928 牌照數；popular 來自原文評語，兩者不可互換或誇大成唯一交通。'});
  add('A','2013-writing-a-model-affluent-style','sentence','Affluent visitors travelled in style.',1,'用短總領句引入富裕旅客的生活方式。','簡單過去式；Affluent 是 richer 的準確轉述。',[
    data('data-analysis-p10-interntn-l-tourists-then-richer-more-glamorous','international tourists were richer and more glamorous','A-affluent-visitors')
  ],{keywords:['Affluent visitors'],structurePhrases:['travelled in style'],commonMistake:'不要把 richer 誇大成所有旅客都是富豪；本句是段落總領。'});
  add('A','2013-writing-a-model-servants-luggage','sentence','Many brought servants, for whom hotels provided extra rooms, as well as large quantities of luggage and special dinner outfits.',1,'把 servants、extra rooms、luggage 和 dinner outfits 組成同一生活方式證據鏈。','for whom 關係結構連接 servants 與 rooms；as well as 補充並列細節。',[
    data('data-analysis-p10-when-she-was-a-girl-always-saw-tourists-travel-with-servants','tourists travelled with servants','A-servants'),
    data('data-analysis-p10-dh-had-extra-rooms-for-servants','hotel extra rooms for servants','A-servant-rooms'),
    data('data-analysis-p10-tourists-used-to-have-so-much-luggage','tourists had much luggage','A-luggage'),
    data('data-analysis-p10-before-had-different-outfits-for-dinner-etc','different outfits for dinner','A-dinner-outfits')
  ],{keywords:['servants','extra rooms','luggage','dinner outfits'],structurePhrases:['for whom','as well as'],commonMistake:'Many 是有根據的概括；不可改成 every tourist，也不可把僕人房寫成旅客免費房。'});
  add('A','2013-writing-a-model-room-price','sentence','Accommodation was expensive too: in today’s money, a room at the Dragon Hotel cost about $10,300 in 1928, compared with $4,200 in 2013.',1,'用精確今昔價格比較支持住宿昂貴。','冒號引出證據；in today’s money 限定換算；compared with 建立比較。',[
    data('data-analysis-p11-visual-dragon-hotel-room-price-comparison-1928-and-2013','Dragon Hotel room: about $10,300 in 1928 versus $4,200 in 2013','A-room-price')
  ],{keywords:['$10,300','1928','$4,200','2013'],structurePhrases:['in today’s money','compared with'],commonMistake:'$10,300 是以今日幣值換算的 1928 房價；不可顛倒年份或當作當年名義價格。'});
  add('A','2013-writing-a-model-entertainment','sentence','Entertainment was equally distinctive.',2,'以總領句轉入娛樂與獵虎例子。','equally 把娛樂特徵與前段旅客生活平行。',[],{structurePhrases:['equally distinctive'],commonMistake:'此句只組織段落，不可單獨當作證據。'});
  add('A','2013-writing-a-model-dance-hunting','sentence','Elegantly dressed guests danced after dinner, while some North American tourists came to the New Territories to hunt tigers.',2,'並列酒店娛樂和新界獵虎兩種具體活動。','while 並列而非因果；some 保留證據強度。',[
    data('data-analysis-p10-mei-liked-watching-people-dance-after-dinner','guests danced after dinner','A-dance'),
    data('data-analysis-p11-lots-of-tourists-from-north-america-used-to-come-to-hong-kong-in','North American tourists came in the 1920s','A-north-american-tourists'),
    data('data-analysis-p11-to-go-tiger-hunting-in-the-new-territories','tiger hunting in the New Territories','A-tiger-hunting')
  ],{keywords:['danced after dinner','North American tourists','hunt tigers'],structurePhrases:['while some'],commonMistake:'不要把 dancing 與 tiger hunting 寫成同一批人或因果；some 不可改成 all。'});
  add('A','2013-writing-a-model-derby','sentence','In 1923, an American visitor even shot one near Fanling.',2,'以時間、身份、行動和地點組成可核對的歷史例子。','In 1923 前置時間；one 回指 tiger；even 突出例子。',[
    data('data-analysis-p11-this-photo-is-of-an-american-tourist-mr-edgar-derby','American tourist Mr Edgar Derby','A-derby-identity'),
    data('data-analysis-p11-who-shot-this-tiger','shot this tiger','A-derby-shot'),
    data('data-analysis-p11-in-lung-yeuk-tau-near-fanling','Lung Yeuk Tau, near Fanling','A-derby-place'),
    data('data-analysis-p11-in-1923','in 1923','A-derby-year')
  ],{keywords:['1923','American visitor','near Fanling'],structurePhrases:['In 1923','even'],commonMistake:'不要省略年份或把 Fanling 寫成國家；one 必須有清楚前文指涉。'});
  add('A','2013-writing-a-model-conclusion','sentence','Hong Kong tourism then was certainly a world away from today.',2,'以簡短今昔對照收結，不再加入新證據。','then 與 today 對照；a world away 是概括差異的比喻。',[],{structurePhrases:['then','a world away from today'],commonMistake:'這是修辭性總結，不應被當作可量化事實，也不應再加未核實資料。'});

  // Task B · email fields, salutation, sentence units and closing.
  add('B','2013-writing-b-model-to','heading','To: Queenie Lau',0,'確認指定收件人。','固定電郵欄位 To + 人名。',[instruction('task-b-heading-email-queenie','Queenie Lau is the intended reader','B-reader')],{position:'To 欄',commonMistake:'不可把 Casey Wong 或 editorial team 寫成收件人。'});
  add('B','2013-writing-b-model-subject','heading','Subject: Revisions to your article on plastic-surgery holidays',0,'讓收件人即時知道電郵目的與文章主題。','Subject 使用名詞短語，具體但簡潔。',[data('data-analysis-p07-title-is-missing','Queenie’s article requires revisions','B-subject-context',{mandatory:false})],{position:'Subject 欄',commonMistake:'Subject 不應空白，也不要寫成雜誌 feature title。'});
  add('B','2013-writing-b-model-salutation','heading','Dear Ms Lau,',0,'使用適合專業電郵的稱呼。','Dear + title + surname。',[],{position:'稱呼',commonMistake:'不要寫 Dear Queenie Lau Sir/Madam；已知姓氏與性別稱謂。'});
  add('B','2013-writing-b-model-thanks','sentence','Thank you for submitting your article.',0,'以禮貌確認收稿建立合作語氣。','Thank you for + -ing。',[],{commonMistake:'禮貌框架不可取代後面的具體修改要求。'});
  add('B','2013-writing-b-model-status','sentence','The editorial team would be pleased to consider it for publication once the following changes have been made.',0,'準確表達「有修改才考慮刊登」，避免聲稱已接納。','would be pleased 緩和語氣；once 引出先決條件。',[
    data('data-analysis-p07-visual-publish-yes-with-changes-is-checked','publish: yes, with changes','B-publication-status')
  ],{keywords:['consider it for publication','once'],structurePhrases:['would be pleased to','once'],commonMistake:'Yes with changes 不等於 unconditional acceptance；不可寫 will publish。'});
  add('B','2013-writing-b-model-title-word-limit','sentence','Please add a title of no more than 80 characters and reduce the article from 1,200 words to our 900-word limit.',1,'把標題及字數兩項必須修訂合併成清楚行動。','Please + 兩個平行動詞 add／reduce；from…to… 明示方向。',[
    data('data-analysis-p07-title-is-missing','title is missing','B-title-missing'),
    data('data-analysis-p06-titles-must-not-be-more-than-80-characters-long','title maximum 80 characters','B-title-limit'),
    data('data-analysis-p07-visual-no-of-words-1200','submitted article has 1,200 words','B-current-word-count'),
    data('data-analysis-p05-vs-reported-that-the-word-limit-for-articles-in-the-next-issue-would','next issue word limit is 900 words','B-final-word-limit')
  ],{keywords:['80 characters','1,200','900-word limit'],structurePhrases:['Please add','reduce the article from','to'],commonMistake:'不可把 80 當作 words，也不可把 900 → 1,200 的修訂方向倒轉。'});
  add('B','2013-writing-b-model-spelling-accuracy','sentence','Check the spelling of all Thai place names and confirm that every factual detail is accurate.',1,'把編輯評註中的兩項校核要求轉成可執行指示。','兩個平行祈使動詞 Check／confirm。',[
    data('data-analysis-p07-also-the-spelling-of-thai-place-names-she-needs-to-check-these-carefully','check spelling of Thai place names','B-thai-spelling'),
    data('data-analysis-p07-and-ask-her-if-all-the-details-in-the-article-are-accurate','confirm all article details are accurate','B-fact-accuracy')
  ],{keywords:['Thai place names','factual detail'],structurePhrases:['Check','and confirm'],commonMistake:'不要聲稱現有資料一定有錯；任務是要求 Queenie 核對。'});
  add('B','2013-writing-b-model-images','sentence','Please also send 15–20 high-resolution JPEG images electronically.',2,'完整呈現圖片數量、解像度、格式和提交方式。','Please also 承接另一組要求；複合修飾語限定 images。',[
    data('data-analysis-p05-cw-reminded-everyone-that-writers-should-be-encouraged-to-submit-15-20-images','submit 15–20 images','B-image-count'),
    data('data-analysis-p06-high-resolution','high resolution','B-image-resolution'),
    data('data-analysis-p06-jpeg-file-format','JPEG file format','B-image-format'),
    data('data-analysis-p06-images-for-articles-soft-copy','images in soft copy','B-image-electronic')
  ],{keywords:['15–20','high-resolution','JPEG','electronically'],structurePhrases:['Please also send'],commonMistake:'15–20 是提交供選擇的數量，不是最終刊登數；soft copy 應轉述為 electronically。'});
  add('B','2013-writing-b-model-source-copyright-selection','sentence','Identify the source of each image and ensure that copyright is not breached; our team will select five for publication.',2,'把來源、版權及最終選圖數量整理成完整流程。','兩個祈使句後用分號連接編輯組後續行動。',[
    data('data-analysis-p06-writers-should-state-the-source-of-images','state image sources','B-image-source'),
    data('data-analysis-p06-copyright-any-materials-used-e-g-photographs-must-not-breach-copyright','materials must not breach copyright','B-image-copyright'),
    data('data-analysis-p05-and-that-the-editorial-team-would-choose-5-for-each-article-accepted-for','editorial team chooses five images','B-image-selection')
  ],{keywords:['source','copyright','select five'],structurePhrases:['ensure that',';'],commonMistake:'不可把 five 寫成 Queenie 只需提交五張；來源與版權是兩項相關但不同要求。'});
  add('B','2013-writing-b-model-deadline','sentence','Please return the revised article by 30 April.',3,'在收結前清楚提醒正式限期。','Please + 動詞；by + 日期表示最遲期限。',[
    data('data-analysis-p05-all-agreed-to-set-the-deadline-for-30th-april','deadline: 30 April','B-deadline')
  ],{keywords:['30 April'],structurePhrases:['by 30 April'],commonMistake:'by 表示最遲，不是會議日期；不要寫 30th April meeting。'});
  add('B','2013-writing-b-model-cooperation','sentence','Thank you for your cooperation.',3,'以專業禮貌語收束要求。','Thank you for + 名詞。',[],{commonMistake:'不要把禮貌句當成已完成修改的事實。'});
  add('B','2013-writing-b-model-forward','sentence','I look forward to receiving it.',3,'表示期待收到修訂稿並自然引向 closing。','look forward to + -ing；it 回指 revised article。',[],{commonMistake:'to 後用 receiving，不用 receive；it 的指涉要清楚。'});
  add('B','2013-writing-b-model-closing','heading','Yours sincerely,\nMarty Poon',4,'以已知收件人適用的 closing 和正確寫作者署名。','Yours sincerely + 署名。',[instruction('context-writer-name','Marty Poon is the writer','B-writer')],{position:'電郵收結',commonMistake:'不要署名 Casey Wong，也不要把範文署名提交成其他學生身份。'});

  // Task C · editorial title plus thirteen sentence units.
  add('C','2013-writing-c-model-title','heading',models.C.title,0,'以 progress 與 preservation 預告經濟／社會及文化兩條反論。','冒號後用平行名詞短語概括立場。',[],{position:'自擬社論標題',commonMistake:'標題不可只寫 Tourism，也不可冒充來源中的文章標題。'});
  add('C','2013-writing-c-model-kevin-summary','sentence','Kevin Hui argues that tourism is increasingly harmful and supports keeping isolated tribes beyond tourists’ reach so that their traditions remain free from outside influence.',0,'在一句內公平概述 Kevin 的負面判斷、政策取向及理由。','argues that + 主張；supports + -ing；so that 表目的。',[
    data('data-analysis-p10-and-i-have-observed-that-the-effects-of-tourism-are-increasingly-negative','tourism effects increasingly negative','C-kevin-negative'),
    data('data-analysis-p10-instead-of-using-the-tribe-to-generate-more-tourism-they-have-decided-to','leave tribes uncontacted','C-kevin-uncontacted'),
    data('data-analysis-p10-the-government-even-has-guards-to-stop-everyone-especially-tourists-going-into-those','guards keep tourists away','C-kevin-guards',{mandatory:false}),
    data('data-analysis-p10-now-these-tribal-groups-can-live-immersed-in-their-own-traditions','tribes live in their traditions','C-kevin-traditions'),
    data('data-analysis-p10-and-without-being-negatively-influenced-by-anyone-from-outside-their-own-community-or','free from outside influence','C-kevin-influence')
  ],{keywords:['Kevin Hui','increasingly harmful','isolated tribes','outside influence'],structurePhrases:['argues that','supports keeping','so that'],commonMistake:'summary 只能概述 Kevin，不能把其立場寫成社論結論，也不要超過題目要求的一至兩句。'});
  add('C','2013-writing-c-model-counter-position','sentence','His concern deserves respect, but it overlooks what responsible tourism can achieve.',0,'承認顧慮後明確提出反論，使語氣有說服力而非攻擊性。','but 建立 concession–counterclaim；what-clause 概括後文。',[],{structurePhrases:['deserves respect, but','what responsible tourism can achieve'],commonMistake:'responsible 是必要限定；不可改成 all tourism is always good。'});
  add('C','2013-writing-c-model-money','sentence','First, visitors bring money into communities.',1,'用 signpost 引出第一項經濟效益。','First 標示論點次序；簡單現在式陳述一般機制。',[
    podcast('effects-tourism-revenue','tourism brings revenue from visitors','C-tourism-revenue'),
    data('data-analysis-p09-at-least-they-have-some-money-because-tourists-go-to-their-countries','tourists bring money','C-money-local')
  ],{keywords:['money into communities'],structurePhrases:['First'],commonMistake:'不要聲稱收入平均分配給每個人；本句只建立收入來源。'});
  add('C','2013-writing-c-model-jobs-services','sentence','Tourism creates jobs, helps families pay for their children’s education, and gives governments revenue for projects such as clean-water supplies, roads and hospitals.',1,'把個人／家庭和公共層面的經濟效益組成平行論證。','三個平行動詞 creates／helps／gives；such as 引出例子。',[
    data('data-analysis-p09-more-tourism-more-jobs','more tourism means more jobs','C-jobs'),
    data('data-analysis-p09-they-can-buy-things-they-really-need-say-like-education-for-their-kids','money can support children’s education','C-education'),
    data('data-analysis-p09-governments-can-use-the-money-from-us-tourists-to-help-the-people','government can use tourist money to help people','C-government-revenue'),
    data('data-analysis-p09-like-when-i-was-in-africa-i-saw-lots-of-government-projects-to','clean-water projects','C-clean-water'),
    podcast('effects-infrastructure-roads-hospitals','revenue develops roads and hospitals','C-roads-hospitals')
  ],{keywords:['jobs','education','clean-water','roads and hospitals'],structurePhrases:['creates','helps','and gives','such as'],commonMistake:'來源支持的是可能用途和例子；不可保證所有政府收入都用在這些項目。'});
  add('C','2013-writing-c-model-daily-lives','sentence','These benefits improve residents’ daily lives, not just tourists’ holidays.',1,'明確回扣題目要求的 local people。','These benefits 回指前句；not just 對比受益者。',[],{structurePhrases:['These benefits','not just'],commonMistake:'此句是綜合判斷，必須緊接已列的居民效益，不可獨立空泛使用。'});
  add('C','2013-writing-c-model-knowledge','sentence','Contact with visitors can also bring knowledge.',2,'轉入非金錢效益並以 can 保留可能性。','can 限制強度；also 接續第二條論證。',[
    data('data-analysis-p09-the-local-people-learn-some-things-from-tourists-like-language','local people learn from tourists','C-learn-from-tourists')
  ],{structurePhrases:['can also'],commonMistake:'不要改成 visitors always educate locals；knowledge 是後文總領。'});
  add('C','2013-writing-c-model-language-ideas','sentence','Local people can practise languages and exchange practical ideas.',2,'把語言練習與實用想法交流並列為具體形式。','can + 兩個平行動詞 practise／exchange。',[
    data('data-analysis-p09-the-local-people-learn-some-things-from-tourists-like-language','learn language through tourists','C-language'),
    data('data-analysis-p09-that-comes-from-speaking-to-tourists','language learning comes from speaking to tourists','C-language-contact'),
    data('data-analysis-p08-in-sauri-people-are-starting-to-share-ideas-with-tourists','Sauri people share ideas with tourists','C-share-ideas')
  ],{keywords:['practise languages','practical ideas'],structurePhrases:['can','and'],commonMistake:'practise／exchange 是合理轉述；不可聲稱正式課程或技術培訓。'});
  add('C','2013-writing-c-model-sauri-webpage','sentence','In Kenya’s Sauri village, one visitor helped residents create a webpage, allowing people elsewhere to learn about the community.',2,'以地點、行動和讀者效益組成具體技術交流例子。','前置地點；helped + object + verb；allowing 分詞補充結果。',[
    data('data-analysis-p08-i-m-in-kenya-and-i-m-going-to-a-small-village-called','Sauri is a village in Kenya','C-sauri-location'),
    data('data-analysis-p08-and-helped-us-create-a-village-webpage','visitor helped create village webpage','C-sauri-webpage'),
    data('data-analysis-p08-it-s-got-a-lot-of-information-about-the-village-that-visitors-can','webpage gives visitors village information','C-sauri-information')
  ],{keywords:['Kenya’s Sauri village','create a webpage','learn about the community'],structurePhrases:['helped residents create','allowing'],commonMistake:'來源是一名訪客協助，不是遊客替村民完全建立或管理網站。'});
  add('C','2013-writing-c-model-stories','sentence','A visiting writer also recorded and published local stories for new audiences.',2,'以第二個 Sauri 例子說明知識交流同時保存文化。','also 連接同段例子；recorded and published 平行動詞。',[
    data('data-analysis-p08-and-together-with-the-local-people-mrs-glasser-wrote-down-some-of-the','writer recorded stories with local people','C-stories-recorded'),
    data('data-analysis-p08-and-helped-us-to-get-those-published','stories were published','C-stories-published'),
    data('data-analysis-p08-so-that-anybody-who-reads-the-book-learns-about-our-traditions','readers learn local traditions','C-stories-audience')
  ],{keywords:['visiting writer','recorded and published','local stories'],structurePhrases:['also','and'],commonMistake:'with local people 的合作不可扭曲成外來作者單方面佔有故事；new audiences 是出版結果的概括。'});
  add('C','2013-writing-c-model-preserve-culture','sentence','Most importantly, respectful tourism can preserve culture.',3,'以最強 signpost 引出文化保存論點，並以 respectful／can 限定。','Most importantly 標示論證層次；can 避免絕對化。',[
    podcast('effects-maintain-traditions','visitor interest helps maintain traditions','C-maintain-traditions'),
    data('data-analysis-p08-tourism-is-helping-you-keep-your-culture-alive-in-a-real-way','tourism helps keep culture alive','C-culture-alive')
  ],{keywords:['respectful tourism','preserve culture'],structurePhrases:['Most importantly','can'],commonMistake:'必須保留 respectful／can；不可寫 tourism automatically preserves every culture。'});
  add('C','2013-writing-c-model-nora-decline','sentence','Thailand’s traditional Nora Dance had almost disappeared by the 1980s.',3,'建立文化復興例子的問題起點。','past perfect had disappeared 表示復興前狀態；almost 保留程度。',[
    podcast('effects-nora-dance-decline','Nora Dance almost disappeared by the 1980s','C-nora-decline')
  ],{keywords:['Nora Dance','almost disappeared','1980s'],structurePhrases:['had almost disappeared by'],commonMistake:'不可刪掉 almost，也不可把 1980s 寫成表演復興年份。'});
  add('C','2013-writing-c-model-nora-revival','sentence','Hotels then began staging it for tourists; today, festivals and competitions are held across the country.',3,'用「酒店表演 → 今日節慶比賽」呈現旅遊介入與文化復興結果。','then／today 建立時間鏈；分號連接行動與結果。',[
    podcast('effects-nora-dance-hotel-revival','hotels staged Nora Dance for tourists','C-nora-hotels'),
    podcast('effects-nora-dance-festivals','Nora Dance festivals and competitions across Thailand','C-nora-festivals')
  ],{keywords:['Hotels','tourists','festivals and competitions'],structurePhrases:['then','; today'],commonMistake:'不要省略 hotels／tourists 的中間機制，也不可聲稱所有節慶由酒店直接舉辦。'});
  add('C','2013-writing-c-model-qualified-counter','sentence','Poorly managed tourism can cause harm, but isolation is not the only answer.',4,'承認風險並重申反對全面隔離，使結論具限定而非絕對。','can 承認可能；but 建立 concession–position。',[
    data('data-analysis-p10-and-i-have-observed-that-the-effects-of-tourism-are-increasingly-negative','Kevin reports negative effects','C-risk-acknowledgement',{mandatory:false})
  ],{structurePhrases:['can cause harm, but','not the only answer'],commonMistake:'poorly managed 是社論的限定推論，不是 Kevin 原句；不可當作來源直接引語。'});
  add('C','2013-writing-c-model-final-position','sentence','When communities are respected and benefits are shared, tourism can improve lives while keeping traditions alive.',4,'以條件句總結 responsible tourism 的經濟／社會與文化雙重立場。','When 引出條件；can 限制結論；while 連接兩項結果。',[],{structurePhrases:['When','can','while'],commonMistake:'條件不可刪除成 tourism always improves lives；本句是全文綜合，不新增事實。'});

  const ids = new Set();
  for (const unit of units) {
    if (ids.has(unit.id)) throw new Error(`Duplicate 2013 Stage 5 model unit ID: ${unit.id}`);
    ids.add(unit.id);
  }

  window.EDMUND_2013_B2_STAGE5 = Object.freeze({
    version:'2013-b2-stage5-v2', sequenceVersion:2, storageSchema:2,
    storageKey:'edmund-paper3-2013-b2-super-curation-stage1-v1',
    modelSource:Object.freeze({
      path:'/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2013_B2_Full_Marks_Target_Model_Essays.md',
      status:'Teacher-authored reference essay · not an official HKEAA answer',
      qualification:'“Full-marks-target” describes the design objective; it is not an official HKEAA model or a guaranteed examiner score.'
    }),
    pedagogy:Object.freeze({
      source:'English_Sentence_Structures_Pedagogical_Analysis_TC.pdf',
      dimensions:Object.freeze(['Original note','Form & meaning','Pedagogical move','Context & effect','Transfer','Accuracy & limits']),
      principle:'功能、語境、可遷移；準確先於複雜，不因句子看似進階而稱讚。'
    }),
    sourceTitles:Object.freeze({
      'doc-2013-editorial-minutes':'Minutes from editorial meeting at Asia Life magazine',
      'doc-2013-writers-guidelines':'2013 Writers’ Guidelines for Publication',
      'doc-2013-queenie-notes':'Notes from the editorial team on Queenie Lau’s article',
      'doc-2013-see-the-world':'Transcript excerpt of TV travel show See the World',
      'doc-2013-tourism-forum':'Travel forum thread: tourism and local people',
      'doc-2013-mei-interview':'Interview notes from interview with Mei Cheng',
      'doc-2013-kevin-letter':'Letter printed from Kevin Hui in Asia Life magazine March issue',
      'doc-2013-historian-blog':'New Territories Historian blog page'
    }),
    taskBriefs, models, units:Object.freeze(units),
    finalStep:Object.freeze({
      id:'2013-writing-stage5-complete',kind:'complete',task:null,title:'完成 2013 Super Curation',
      mainInstruction:'三篇完整參考範文的逐單位教學與來源路線均已完成。',
      additionalGuidance:'Stages 1–4 的分類、錄音筆記及逐句取證狀態保持不變。',
      quote:'Stage 1–5 complete · all three full essays reviewed',completionRule:'所有 Stage 5 教學步驟完成，且 Stages 1–4 狀態仍保留。'
    })
  });
})();
