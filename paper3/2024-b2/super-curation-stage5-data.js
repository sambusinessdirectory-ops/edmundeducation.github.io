(() => {
  'use strict';

  const stage1 = window.EDMUND_2024_B2_SUPER_CURATION_PART1;
  const stage3 = window.EDMUND_2024_B2_SUPER_CURATION_PART3;
  const stage4 = window.EDMUND_2024_B2_STAGE4;
  if (!stage1 || !stage3 || !stage4) throw new Error('Stages 1, 3 and 4 must load before the 2024 Stage 5 writing data.');

  const evidenceById = new Map(stage4.evidence.map(item => [item.id,item]));
  const sourceById = new Map(stage4.sources.map(item => [item.id,item]));
  const cueById = new Map(stage3.cues.map(item => [item.id,item]));
  const guideTcByUnitId={
    'A-TITLE':{function:'用最短篇幅交代事故主題和文類，讓內部讀者一眼知道文件用途。',form:'名詞短語 + 冒號 + 文類名稱；標題不是完整句子。',transfer:'事件名稱：文件類型',limit:'不要改成新聞式煽情標題，也不要加入未證實的責任判斷。'},
    'A-H1':{function:'把事故時間、地點、經過和在場原因集中在同一部分。',form:'簡短名詞短語作小標題，不需要冠詞或完整動詞。',transfer:'Incident details / Event details',limit:'小標題只分類內容，不應自行提出結論。'},
    'A-S1':{function:'開首界定報告範圍：先說事故背景，再預告審查委員會結果。',form:'This report summarises + 兩個並列名詞短語；一般現在式描述文件功能。',transfer:'This report summarises + 範圍一 + and + 範圍二。',limit:'開首只交代範圍，不要提早把初步消息寫成最終結論。'},
    'A-S2':{function:'把日期、時間、事故、地點和初步成因按資訊先後濃縮成兩句。',form:'句首時間狀語 + 主句；Preliminary reports attributed A to B 保留「初步報告」的證據狀態。',transfer:'On + 日期 + at + 時間, + 事件。Preliminary reports attributed + 事件 + to + 成因。',limit:'attributed 不等於最終證實；不能把 likely 或 preliminary 改寫成確定事實。'},
    'A-S3':{function:'先排除「有乘客」的誤解，再用 Instead 交代船員真正的工作目的。',form:'There were no… as… 說明原因；Instead 引出與預期不同的已核實內容；兩個 -ing 項目平行。',transfer:'There were no + 人物, as + 原因。Instead, + 真正安排。',limit:'不要增加船員人數、訓練細節或其他資料沒有提供的目的。'},
    'A-H2':{function:'清楚分開事故背景與審查委員會的最終判斷。',form:'機構名稱 + findings；名詞短語作小標題。',transfer:'Review Board findings / Investigation findings',limit:'本節只放最終調查結果，不把報章初步推測混入。'},
    'A-S4':{function:'以明確來源交代無責、保障安全和減少損毀三項最終判斷。',form:'Following + 名詞短語作句首背景；found + 人 + not at fault；兩個 had + 過去分詞結構平行。',transfer:'Following its investigation, + 機構 + found + 人 + 判斷。It concluded that + 平行結果。',limit:'not at fault 是本案結論，不代表可以自行推斷其他營運安排。'},
    'A-S5':{function:'以審查委員會的說法作結，保留 extremely professional 這項明確評價。',form:'The Board further stated that + 完整子句；報告動詞把評價歸屬原來源。',transfer:'The + authority + further stated that + 評價。',limit:'不要把 professional 擴大成 heroic、perfect 等沒有來源支持的讚美。'},
    'B-SUBJECT':{function:'讓收件人立即知道電郵關於取消航程及補償。',form:'Subject: + 補償主題 + for + 受影響服務。',transfer:'Subject: + purpose + for + affected service',limit:'主旨應面向顧客，不照抄公司內部電郵的說法。'},
    'B-SAL':{function:'在沒有個別姓名時，以合適的群體稱呼直接面向參加者。',form:'Dear + 群體名詞 + 逗號。',transfer:'Dear Participants, / Dear Members,',limit:'稱呼、正文代詞和結語要保持同一讀者關係。'},
    'B-S1':{function:'先表達公司重視顧客，再清楚說明補償是在全數退款以外額外提供。',form:'At + 機構, we… 建立發信人立場；In addition to 表示在原有安排之上增加。',transfer:'At + organisation, we + 立場。In addition to + 原有安排, we are offering + 額外安排。',limit:'不要寫成補償取代退款，也不要把內部指示原句搬給顧客。'},
    'B-S2':{function:'把會籍、終身折扣和免費相片三項相連福利組成一個完整內容單位。',form:'This includes…；giving you… 是補充結果；together with 加入第三項福利。',transfer:'This includes + 福利一, giving you + 福利二, together with + 福利三。',limit:'必須保留 30%、all tours、for life 和一幅免費 Aqua Vita 相片；不要擴大福利。'},
    'B-S3':{function:'以 may 表示參加者可以自行選擇另一個免費航程。',form:'You may also choose…；may 表示選項，不是自動安排；free of charge 說明費用。',transfer:'You may also choose + 選項 + free of charge。',limit:'不要把選擇寫成已經替每位參加者預訂。'},
    'B-S4':{function:'先列可選月份，再另句指出只有六月及七月航程延長 50%。',form:'include + 並列時段；In addition 承接補充；比較級 50% longer than usual 說明延長幅度。',transfer:'Available options include + 時段。In addition, + 指定時段 + will be + 百分比 + longer。',limit:'五月只限首兩星期；50% 延長不適用於五月。'},
    'B-S5':{function:'給參加者清晰的查閱及選擇次序，形成可執行的下一步。',form:'Please + 動詞原形；before + -ing 表示先後；that suits you 修飾 option。',transfer:'Please visit + 地方 + to view + 資料 before choosing + 選項。',limit:'只指向已提供的網站行程資料，不要杜撰網址或未公布內容。'},
    'B-S6':{function:'感謝理解並以審慎語氣表達公司希望安排合適。',form:'Thank you for + 名詞／-ing；We hope + 子句表達希望，不等於保證。',transfer:'Thank you for + N/-ing。We hope + 安排 + meet(s) your needs。',limit:'hope 不應寫成 guarantee；不要聲稱所有顧客一定滿意。'},
    'B-S7':{function:'要求參加者回覆所選航程，同時提供安排上的協助。',form:'Once + 現在完成式表示先完成查閱；please let us know + wh 子句；will be pleased to 表達服務意願。',transfer:'Once you have considered + 選項, please let us know which + 名詞 + you would prefer。',limit:'回覆要求要清楚，但不可寫成強迫或假定對方已選定。'},
    'B-CLOSE':{function:'以自然、專業而不過度正式的結語收束顧客服務電郵。',form:'Kind regards 是結語慣例，不是完整句子。',transfer:'Kind regards,',limit:'結語要與 Dear Participants 和整體顧客服務語氣配合。'},
    'B-ID':{function:'交代指定寫作者和所代表的公司，完成電郵身份要求。',form:'姓名獨立一行；機構名稱下一行，兩者都是名詞短語。',transfer:'姓名\n機構',limit:'不可自行加入職銜、電話或其他題目沒有提供的資料。'},
    'C-S1':{function:'以直接問題把速度、豪華、野生動物和親身體驗四個賣點一次帶入。',form:'Ready to + 動詞原形…? 是省略 Are you 的廣告式問句；四個名詞平行。',transfer:'Ready to combine + 賣點一, + 賣點二 + and + 賣點三?',limit:'廣告問題可以有活力，但不能加入資料沒有支持的承諾。'},
    'C-S2':{function:'清楚交代行程日期及聖誕節休息安排，避免讀者誤解。',form:'runs from A to B；with a break on + 日期補充例外。',transfer:'The + 活動 + runs from + 日期 + to + 日期, with a break on + 日期。',limit:'日期及例外必須完全按來源；不要把休息日寫成仍有行程。'},
    'C-S3':{function:'先介紹遊艇及稱號，再以速度把設備特色轉成刺激感。',form:'known as 是縮減被動補充說明；With + 名詞短語句首前置；promises 表示廣告預期。',transfer:'Your journey takes place aboard + 船。With + 特色, it promises + 體驗。',limit:'promises 是推廣語氣，不應擴大成保證安全、最快或世界第一。'},
    'C-S4':{function:'由速度轉到放鬆體驗，讓廣告同時照顧不同旅客需要。',form:'When + 子句建立情境；兩個祈使動詞 relax 和 enjoy 平行；with 補充設施。',transfer:'When you want to + 需要, + 動詞一 + and + 動詞二。',limit:'built-in spa 是已核實設施；不要推斷未提供的服務或療效。'},
    'C-S5':{function:'把停靠地點和可進行的活動連在一起，避免分散成兩項孤立資料。',form:'where 引導關係副詞子句，修飾 two white-sand beaches；can 表示可進行活動。',transfer:'The + 交通工具 + will stop at + 地點, where you can + 活動。',limit:'two、white-sand 和 catch shellfish 都是內容點；不能改變數量或活動。'},
    'C-S6':{function:'先交代現場講解者，再用其已知作品解釋專業背景及旅客可獲的認識。',form:'Throughout 作時間範圍；such as 提例；so 連接資料與合理的旅客體驗；while 表同時。',transfer:'Throughout + 活動, + 專家 + will + 工作。He/She is known for + 例子, so + 讀者效益。',limit:'famous 的依據是已提供的紀錄片；不要杜撰獎項、學歷或保證學習成果。'},
    'C-S7':{function:'用 includes 直接加入免費午餐，再以 featuring 濃縮供應者和食物內容。',form:'includes + 名詞短語；prepared by 是過去分詞修飾 lunch；featuring 補充菜式。',transfer:'The experience also includes + 項目 + prepared by + 供應者, featuring + 內容。',limit:'必須保留 free、iSea Caterers 和三種食物；不要增加其他菜式。'},
    'C-S8':{function:'先概括兩種旅遊需要，再以祈使句形成有力而清楚的行動呼籲。',form:'Whether A or B 表示兩種情況都成立；Join / discover 是平行的廣告祈使句。',transfer:'Whether you are seeking + A or + B, + 主句。Join + 活動 + and discover + 體驗。',limit:'總結應回扣已介紹的內容，不用空泛最高級或未有證據的保證。'}
  };
  const unit = (id,kind,text,why,structure,pattern,usage,evidenceIds=[],cueIds=[],keywords=[],structurePhrases=[]) => Object.freeze({
    id,kind,text,why,structure,pattern,usage,
    guideTc:Object.freeze(guideTcByUnitId[id]),
    communicativePurpose:why,
    taskRelationship:why,
    structuralPosition:kind,
    toneRationale:usage,
    evidenceUse:Object.freeze([...evidenceIds,...cueIds]),
    transformation:evidenceIds.length||cueIds.length?'Accurate paraphrase or synthesis of the cited evidence; quoted wording is retained only where the task requires an exact decision or label.':'Genre and structure unit; no new factual claim is introduced.',
    languageFeature:structure,
    commonMistakeAvoided:usage,
    reasonableAlternative:'Another concise version is acceptable if it preserves the same function, evidence status, reader relationship and genre convention.',
    evidenceIds:Object.freeze(evidenceIds),cueIds:Object.freeze(cueIds),
    keywords:Object.freeze(keywords),structurePhrases:Object.freeze(structurePhrases)
  });

  const tasks = {
    A: {
      taskNumber:8,
      title:'Catamaran Accident: Incident Report',
      shortTitle:'內部事故報告',
      writer:'Nico Lin',
      role:'Secretary to Avery Goh, Manager at World City Travel',
      reader:'World City Travel internal readers',
      purpose:'Record the catamaran accident and the Review Board’s final findings accurately.',
      genre:'Internal incident report',
      tone:'Objective, concise, factual and professionally neutral',
      requiredContent:['27 March, 5:50 p.m., Sydney Harbour','Catamaran crashed into rocks','Sudden change in weather conditions','No passengers; crew were training new crew members','Crew were scouting whale migration routes','Captain Moby not at fault','He kept the crew safe and minimised damage','He was extremely professional'],
      sourceRequirements:['Boss letter and company handbook','Radio communication, Sydney Times, SMS messages and staff minutes','Zoom recording findings'],
      evidenceCategories:['Incident details','Reason those involved were present','Known cause','Review Board findings and evaluation'],
      structure:['Report title','Incident details','Review Board findings'],
      openingRequirements:['Identify the report topic and scope without adding unsupported blame'],
      closingRequirements:['End with the final Review Board evaluation; no letter sign-off is required'],
      formattingRequirements:['Use a clear report title','Use informative section headings','Use paragraphs rather than email fields'],
      prohibitedContent:['Avery’s greeting or sign-off','Speculation that Captain Moby caused the accident','Passengers on board','Unconfirmed weather or blame claims'],
      commonErrors:['Omitting 5:50 p.m. or Sydney Harbour','Saying passengers were on board','Treating preliminary weather reporting as a Review Board conclusion','Leaving out the explicit “extremely professional” evaluation'],
      sourcePages:'Data File pp. 3, 5–7, 10–11',
      ledger:[
        ['2024-A-8.1','Incident date, time and place','2024-evidence-radio-time-5-50pm','2024-source-radio-transcript',5,'“Time: 5:50pm”','',true,false,true,true,'Incident details','A-S2','Combine with 27 March and Sydney Harbour; do not copy radio formatting.'],
        ['2024-A-8.2','What happened','2024-evidence-sydney-times-crashed-into-rocks','2024-source-sydney-times',6,'“crashed into rocks”','',true,false,true,true,'Incident details','A-S2','Keep the factual event; remove newspaper drama.'],
        ['2024-A-8.3','Preliminary cause','2024-evidence-sydney-times-the-accident-was-likely-to-have-been-caused-by-bad-weather','2024-source-sydney-times',6,'“likely to have been caused by bad weather”','',true,false,true,true,'Incident details','A-S2','Use cautious attribution to a sudden weather change; do not state unsupported blame.'],
        ['2024-A-8.4','No passengers and training purpose','2024-evidence-sms-its-fine-no-passengers-onboard','2024-source-sms',7,'“It’s fine – no passengers onboard.”','',true,false,true,true,'Incident details','A-S3','Paraphrase private conversational wording.'],
        ['2024-A-8.5','Scouting purpose','2024-evidence-sms-that-day-we-had-also-planned-to-scout-the-whale-migration-routes','2024-source-sms',7,'“planned to scout the whale migration routes”','',true,false,true,true,'Incident details','A-S3','Report the purpose, not the speakers’ feelings.'],
        ['2024-A-8.6','Final fault decision','cue-review-fault','2024-source-recording',3,'“Captain Moby is not at fault.”','review-fault',true,true,true,true,'Review Board findings','A-S4','This recording conclusion replaces preliminary speculation.'],
        ['2024-A-8.7','Safety and damage findings','2024-evidence-staff-minutes-the-review-board-had-ruled-that-captain-mobys-actions-kept-the-crew-onbo','2024-source-staff-minutes',10,'“kept the crew onboard safe”','',true,false,true,true,'Review Board findings','A-S4','Attribute both findings to the Review Board.'],
        ['2024-A-8.8','Professional evaluation','cue-review-professional','2024-source-recording',3,'“extremely professional in handling the situation”','review-professional',true,true,true,true,'Review Board findings','A-S5','Keep the explicit evaluation and its authority.']
      ],
      checklist:{},
      units:[
        unit('A-TITLE','title','Catamaran Accident: Incident Report','The title identifies both the event and the internal document type immediately.','A compact noun-phrase title keeps the report neutral.','Event + colon + document type','Use a factual title, not a dramatic newspaper headline.',[],[],['Catamaran Accident','Incident Report'],['Incident Report']),
        unit('A-H1','heading','Incident details','This heading groups the event facts required by the handbook and marking criteria.','A short plural noun phrase labels the factual section.','Incident details','Headings should classify information rather than make claims.'),
        unit('A-S1','sentence','This formal report summarises the circumstances of the catamaran accident and the Review Board’s subsequent findings.','The opening defines the report’s scope without inventing a cause or assigning blame.','A simple present reporting verb introduces two parallel areas of coverage.','This report summarises + area A + and + area B.','Use neutral reporting language; do not announce conclusions before the evidence section.',[],[],['catamaran accident','Review Board’s subsequent findings'],['summarises','and']),
        unit('A-S2','sentence','On 27 March at 5:50 p.m., a catamaran crashed into rocks in Sydney Harbour. Preliminary reports attributed the accident to a sudden change in weather conditions.','These sentences combine the official incident particulars and keep the cause at the preliminary-report level.','A time-and-place fronted phrase is followed by a concise event clause; “attributed” preserves source status.','On + date + at + time, + event. Preliminary reports attributed + event + to + cause.','Do not turn “likely” or preliminary reporting into a final finding.',['2024-evidence-radio-date-27th-march','2024-evidence-radio-time-5-50pm','2024-evidence-radio-we-are-currently-in-sydney-harbour','2024-evidence-sydney-times-crashed-into-rocks','2024-evidence-sydney-times-a-sudden-change-in-conditions-was-recorded-in-the-area'],[],['27 March','5:50 p.m.','crashed into rocks','Sydney Harbour','sudden change in weather conditions'],['On 27 March at 5:50 p.m.','Preliminary reports attributed']),
        unit('A-S3','sentence','There were no passengers on board, as the vessel was not operating a passenger cruise. Instead, the crew were training new crew members and scouting whale migration routes.','This unit explains why the people were present and corrects any assumption that a passenger cruise was operating.','“as” gives the explanation; “Instead” replaces the expected passenger purpose with the verified crew purposes.','There were no + group +, as + explanation. Instead, + verified purposes.','Keep “mainly” and “also” evidence in mind; do not invent crew numbers.',['2024-evidence-sms-its-fine-no-passengers-onboard','2024-evidence-sms-we-were-mainly-out-there-to-train-new-crew-members','2024-evidence-sms-that-day-we-had-also-planned-to-scout-the-whale-migration-routes'],[],['no passengers','training new crew members','scouting whale migration routes'],['as','Instead','and']),
        unit('A-H2','heading','Review Board findings','The second heading clearly separates final investigation findings from incident background.','A possessive authority is not needed because “Review Board” already identifies the source.','Authority + findings','Do not mix preliminary newspaper claims into this final-findings section.'),
        unit('A-S4','sentence','Following its investigation, the Review Board found Captain Moby not at fault. It concluded that his actions had kept the crew on board safe and had been instrumental in minimising damage to the catamaran.','This unit states the final fault, safety and damage conclusions with explicit attribution.','A fronted participle phrase establishes the investigation; two parallel past-perfect verb phrases report outcomes.','Following + investigation, + authority + found + person + evaluation. It concluded that + parallel findings.','Use “not at fault”; do not infer that no operational lessons exist.', ['2024-evidence-staff-minutes-the-review-board-had-ruled-that-captain-mobys-actions-kept-the-crew-onbo','2024-evidence-staff-minutes-captain-moby-according-to-the-review-board-had-been-instrumental-in-mini'],['review-fault'],['not at fault','kept the crew on board safe','minimising damage'],['Following its investigation','and had been instrumental']),
        unit('A-S5','sentence','The Board further stated that Captain Moby had been extremely professional in handling the situation.','The final sentence includes the explicit evaluation the recording requires the report to mention.','A reporting clause keeps the praise attributed to the Board rather than presenting it as Nico’s opinion.','The authority further stated that + evaluation.','Retain “extremely professional”; avoid adding “heroic” or other unsupported praise.',[],['review-professional'],['extremely professional'],['further stated that'])
      ]
    },
    B: {
      taskNumber:9,title:'Compensation for the Cancelled Sydney Whale Watching Cruise',shortTitle:'取消船河跟進電郵',writer:'Nico Lin',role:'World City Travel employee and secretary to Avery Goh',reader:'Participants of the cancelled Sydney Whale Watching Cruise',purpose:'Explain the final compensation package and invite each participant to choose an available complimentary cruise.',genre:'Customer follow-up email',tone:'Sincere, reassuring, customer-focused and precise',
      requiredContent:['Value customers','Full refund plus compensation','Lifetime membership','30% off all tours for life','Free Aqua Vita photo print by Dr David Atkinson','Complimentary replacement cruise','First two weeks of May availability','June and July availability with 50% longer cruises','Website itineraries'],
      sourceRequirements:['Boss letter and Shane Lee email','Sydney Times, SMS, booking calendar, staff minutes and biography','Zoom recording compensation decisions'],
      evidenceCategories:['Customer reassurance','Compensation benefits','Available replacement dates','Action requested from participant'],
      structure:['Subject line','Salutation','Customer-first opening','Compensation details','Replacement-cruise options','Website and reply action','Polite closing and identity'],
      openingRequirements:['Address the affected participants respectfully and acknowledge customer value'],closingRequirements:['Ask the participant to select a cruise and offer help','Use an appropriate customer-service closing'],formattingRequirements:['Email subject','Dear Participants,','Paragraphs','Kind regards and Nico/World City Travel identity'],
      prohibitedContent:['Internal “killer compensation package” wording','Promise that customers will never choose another provider','Unavailable May weeks','Longer May cruises'],commonErrors:['Forgetting that the refund is additional to the compensation','Omitting “all tours” or “for life” from the 30% discount','Offering May weeks 3–4','Saying May cruises are 50% longer','Failing to direct readers to website itineraries'],sourcePages:'Data File pp. 3, 6–8, 10–11',
      ledger:[
        ['2024-B-9.1','Customer value','2024-evidence-shane-email-in-the-follow-up-email-tell-them-exactly-how-much-we-value-our-customers','2024-source-shane-email',8,'“tell them exactly how much we value our customers”','',true,false,true,true,'Opening','B-S1','Convert internal instruction into direct customer-focused language.'],
        ['2024-B-9.2','Refund plus additional compensation','2024-evidence-sydney-times-and-that-they-will-be-provided-with-a-full-refund','2024-source-sydney-times',6,'“provided with a full refund”','',true,false,true,true,'Compensation paragraph','B-S1','State that the package is in addition to the refund.'],
        ['2024-B-9.3','Lifetime membership','cue-comp-membership','2024-source-recording',3,'“lifetime membership of World City Travel”','comp-membership',true,true,true,true,'Compensation paragraph','B-S2','Keep lifetime and company name.'],
        ['2024-B-9.4','Lifetime discount','cue-comp-discount','2024-source-recording',3,'“30% discount on all tours ... for life”','comp-discount',true,true,true,true,'Compensation paragraph','B-S2','Retain 30%, all tours and for life.'],
        ['2024-B-9.5','Free Aqua Vita print','2024-evidence-david-biography-one-print-is-given-free-of-charge-to-all-of-those-with-lifetime-membersh','2024-source-david-biography',11,'“One print is given free of charge ... with lifetime membership”','',true,false,true,true,'Compensation paragraph','B-S2','Combine with the Aqua Vita identification; do not claim every shop item is free.'],
        ['2024-B-9.6','Complimentary replacement cruise','2024-evidence-staff-minutes-he-also-insisted-it-be-emphasised-that-the-cruise-would-be-complimentary','2024-source-staff-minutes',10,'“the cruise would be complimentary”','',true,false,true,true,'Replacement-cruise paragraph','B-S3','Present this as a participant choice, not an automatic booking.'],
        ['2024-B-9.7','First two May weeks available','2024-evidence-booking-calendar-may-week-1-checked','2024-source-booking-calendar',8,'May — Week 1 checked','',true,false,true,true,'Availability paragraph','B-S4','Combine Week 1 and Week 2; exclude crossed weeks.'],
        ['2024-B-9.8','June and July plus 50% duration','2024-evidence-sms-until-the-june-and-july-cruises-now-because-of-the-accident','2024-source-sms',7,'“until the June and July cruises”','',true,true,true,true,'Availability paragraph','B-S4','The 50% increase was postponed from May to June and July.'],
        ['2024-B-9.9','Website itineraries','2024-evidence-staff-minutes-participants-should-be-referred-to-the-company-website','2024-source-staff-minutes',10,'“referred to the company website”','',true,false,true,true,'Action paragraph','B-S5','Direct readers to itineraries before they choose.']
      ],
      checklist:{},
      units:[
        unit('B-SUBJECT','subject','Subject: Compensation for the Cancelled Sydney Whale Watching Cruise','The subject lets affected customers recognise the purpose immediately.','A noun phrase after “Subject:” names both the remedy and affected service.','Subject: + purpose + for + affected service','Do not reuse Shane’s internal subject without adapting it to customers.',[],[],['Compensation','Cancelled Sydney Whale Watching Cruise'],['Subject:']),
        unit('B-SAL','salutation','Dear Participants,','A group salutation is respectful when individual names are not supplied.','Dear + group noun + comma.','Dear + audience,','Pair an unnamed group salutation with an appropriate closing.'),
        unit('B-S1','sentence','At World City Travel, we put our customers first. In addition to the full refund for your cancelled cruise, we are offering each participant an additional compensation package.','The opening converts the internal customer-value instruction into reassuring public language and distinguishes refund from extra compensation.','A fronted company phrase establishes identity; “In addition to” preserves the additive relationship.','At + organisation, we + value statement. In addition to + existing remedy, we are offering + extra remedy.','Do not imply the refund is part of or replaced by the extra package.',['2024-evidence-shane-email-in-the-follow-up-email-tell-them-exactly-how-much-we-value-our-customers','2024-evidence-sydney-times-and-that-they-will-be-provided-with-a-full-refund','2024-evidence-shane-email-in-addition-to-what-weve-already-announced'],[],['put our customers first','full refund','additional compensation package'],['In addition to']),
        unit('B-S2','sentence','This includes lifetime membership of World City Travel, giving you a 30% discount on all our tours for life, together with a free “Aqua Vita” photo print by Dr David Atkinson.','This sentence groups three linked membership benefits without losing the discount limits.','“giving you” is a supplementary -ing clause; “together with” adds the print benefit.','This includes + benefit, giving you + result, together with + additional benefit.','Keep 30%, all tours and for life; the print is one free Aqua Vita print.', ['2024-evidence-david-biography-his-dramatic-aqua-vita-photo-prints-of-aquatic-mammals-in-the-wild','2024-evidence-david-biography-one-print-is-given-free-of-charge-to-all-of-those-with-lifetime-membersh'],['comp-membership','comp-discount'],['lifetime membership','30% discount','all our tours','for life','Aqua Vita'],['giving you','together with']),
        unit('B-S3','sentence','You may also choose another cruise free of charge during this migration season.','This unit states the approved replacement choice and avoids implying automatic booking.','“may choose” gives the participant agency; “free of charge” paraphrases complimentary.','You may also choose + option + free of charge + time limit.','Do not promise availability outside the verified season.',['2024-evidence-staff-minutes-she-suggested-that-participants-be-given-the-choice-of-another-cruise','2024-evidence-staff-minutes-in-this-migration-season','2024-evidence-staff-minutes-he-also-insisted-it-be-emphasised-that-the-cruise-would-be-complimentary'],[],['choose another cruise','free of charge','migration season'],['may also choose']),
        unit('B-S4','sentence','Available options include cruises in the first two weeks of May and throughout June and July. In addition, the June and July cruises will be 50% longer than usual.','The availability is drawn from the calendar, while the duration sentence applies the later postponement correctly.','“include” introduces verified options; “In addition” adds the updated duration benefit.','Available options include + dates. In addition, + updated benefit.','Do not include May weeks 3–4 or apply the 50% extension to May.',['2024-evidence-booking-calendar-may-week-1-checked','2024-evidence-booking-calendar-may-week-2-checked','2024-evidence-booking-calendar-june-week-1-checked','2024-evidence-booking-calendar-july-week-4-checked','2024-evidence-sms-until-the-june-and-july-cruises-now-because-of-the-accident'],[],['first two weeks of May','June and July','50% longer'],['Available options include','In addition']),
        unit('B-S5','sentence','Please visit the World City Travel website to view the available cruise itineraries before choosing the option that suits you.','The action sentence directs readers to the required source before asking them to decide.','A polite imperative is followed by a purpose infinitive and a “before” sequence.','Please visit + source + to + purpose + before + decision.','Do not invent a booking link or deadline.',['2024-evidence-staff-minutes-participants-should-be-referred-to-the-company-website','2024-evidence-staff-minutes-for-the-itineraries'],[],['World City Travel website','available cruise itineraries'],['Please visit','to view','before choosing']),
        unit('B-S6','sentence','Thank you for your understanding. We hope these arrangements meet your needs.','The closing acknowledges inconvenience without admitting unsupported liability.','Two short customer-service sentences create a sincere close.','Thank you for + noun. We hope + arrangement + meets + need.','Avoid overpromising satisfaction or claiming the accident had no impact.'),
        unit('B-S7','sentence','Once you have considered the available itineraries, please let us know which complimentary cruise you would prefer. Our team will be pleased to help you with the arrangements.','This unit gives the reader a clear next action and offers support.','“Once” sequences the action; an embedded “which” clause asks for the choice politely.','Once + prior action, please let us know which + choice.','The learner may phrase the reply request differently if it stays clear and polite.',[],[],['complimentary cruise','let us know'],['Once','please let us know which']),
        unit('B-CLOSE','closing','Kind regards,','The closing suits a courteous company follow-up email.','A conventional two-word closing precedes the sender identity.','Kind regards,','Do not use Avery Goh’s sign-off because Nico is the writer.'),
        unit('B-ID','identity','Nico Lin\nWorld City Travel','The signature identifies the assigned writer and the organisation represented.','The name and organisation appear on separate lines.','Name + newline + organisation','Do not invent a job title not required by the customer email.')
      ]
    },
    C: {
      taskNumber:10,title:'Adventure Fishing Tour — YouTube Advertisement Script',shortTitle:'YouTube 廣告稿',writer:'Nico Lin',role:'World City Travel employee writing for the company',reader:'Potential customers watching a World City Travel YouTube advertisement',purpose:'Promote the Adventure Fishing Tour by transforming verified features into accurate customer benefits.',genre:'YouTube advertisement script',tone:'Fun, exciting, energetic and audience-facing without exaggerating unsupported claims',
      requiredContent:['6 December to 27 January; Christmas Day break','D79X “supercar of the sea”','Top speed 65 knots','Oversized terrace with built-in spa','Two white-sand beach stops','Catch shellfish','Live commentary by Dr David Atkinson','2013 wildlife documentary / The Life of Whales','Free iSea buffet with tuna, scallops and lobster'],sourceRequirements:['Boss letter and Sydney Times','SMS, yacht brochure, Shane email, staff minutes and biography','Zoom recording fishing-tour decisions'],evidenceCategories:['Schedule','Yacht and customer experience','Beach activity','Expert commentary','Food'],structure:['Opening hook','Schedule','Yacht experience','Beach experience','Expert commentary','Buffet','Call to action'],openingRequirements:['Address viewers directly with an engaging but accurate hook'],closingRequirements:['Summarise the experience and end with a clear invitation'],formattingRequirements:['A speakable script with short paragraphs','No email salutation or report headings required'],prohibitedContent:['Company spending','D69X or unreleased D79XF features','70 knots','Live music by Bubblegum','Outlying-island stops','Old 15 November start date'],commonErrors:['Using 55 or 70 knots instead of inferred 65 knots','Using D69X facilities without confirming they carry to D79X','Keeping the old start date','Advertising cancelled live music','Omitting customer benefits'],sourcePages:'Data File pp. 3, 6–11',
      ledger:[
        ['2024-C-10.1','Final schedule','2024-evidence-staff-minutes-the-new-tour-schedule-would-now-start-on-6th-december-due-to-the-change','2024-source-staff-minutes',10,'“start on 6th December”','',true,true,true,true,'Opening schedule','C-S2','Replaces 15 November; retain 27 January and Christmas Day break.'],
        ['2024-C-10.2','D79X identity and nickname','2024-evidence-yacht-brochure-the-supercar-of-the-sea-is-a-nickname-that-sticks','2024-source-yacht-brochure',9,'“the ‘supercar of the sea’”','',true,false,true,true,'Yacht paragraph','C-S3','Do not confuse D79X with D69X or D79XF.'],
        ['2024-C-10.3','65-knot top speed','2024-evidence-yacht-brochure-a-whole-10-knots-faster-than-its-sister-ship','2024-source-yacht-brochure',9,'“10 knots faster than its sister ship”','',true,false,true,true,'Yacht paragraph','C-S3','65 is the supported inference from D69X 55 + D79X 10 faster.'],
        ['2024-C-10.4','Terrace and spa','2024-evidence-yacht-brochure-weve-kept-the-popular-terrace-from-the-d69x','2024-source-yacht-brochure',9,'“kept the popular terrace from the D69X”','',true,false,true,true,'Yacht paragraph','C-S4','Connect each feature to relaxation; do not import D69X jacuzzi wording.'],
        ['2024-C-10.5','Two white-sand beaches','cue-fishing-beaches','2024-source-recording',3,'“stop at two white sand beaches”','fishing-beaches',true,true,true,true,'Beach paragraph','C-S5','Outlying islands were rejected.'],
        ['2024-C-10.6','Catch shellfish','cue-fishing-shellfish','2024-source-recording',3,'“participants can catch shellfish”','fishing-shellfish',true,true,true,true,'Beach paragraph','C-S5','Present as an activity, not a guaranteed catch quantity.'],
        ['2024-C-10.7','Live commentary','2024-evidence-sms-ill-be-giving-live-commentary-on-the-adventure-fishing-tour','2024-source-sms',7,'“giving live commentary”','',true,false,true,true,'Expert paragraph','C-S6','Identify Dr Atkinson as a biologist from verified sources.'],
        ['2024-C-10.8','2013 documentary credentials','2024-evidence-david-biography-this-2013-series','2024-source-david-biography',11,'“this 2013 series”','',true,false,true,true,'Expert paragraph','C-S6','Use The Life of Whales as the named example; omit unsupported awards.'],
        ['2024-C-10.9','Free iSea buffet','2024-evidence-staff-minutes-isea-caterers-would-take-over','2024-source-staff-minutes',10,'“iSea Caterers would take over”','',true,true,true,true,'Food paragraph','C-S7','iSea replaces Chez Poisson but keeps tuna, scallops and lobster.']
      ],
      checklist:{},
      units:[
        unit('C-S1','sentence','Ready to combine speed, luxury, wildlife and hands-on adventure?','The direct question gives viewers a concise preview of the verified experience categories.','A rhetorical question uses four parallel nouns to create pace.','Ready to combine + parallel experience nouns?','Each promise must be supported later; avoid vague superlatives.',[],[],['speed','luxury','wildlife','hands-on adventure'],['Ready to combine','and']),
        unit('C-S2','sentence','World City Travel’s Adventure Fishing Tour runs from 6 December to 27 January, with a break on Christmas Day.','The schedule is stated early and uses the final start date and contractual break.','A main schedule clause is followed by a “with” supplement.','Tour + runs from + date + to + date, with + exception.','6 December replaces 15 November; the finish date remains 27 January.',['2024-evidence-staff-minutes-the-new-tour-schedule-would-now-start-on-6th-december-due-to-the-change','2024-evidence-staff-minutes-but-would-finish-on-the-same-date-announced-previously','2024-evidence-shane-email-contractually-though-we-still-have-to-mention-that-there-will-be-a-break'],[],['6 December','27 January','Christmas Day'],['runs from','to','with a break']),
        unit('C-S3','sentence','Your journey takes place aboard the D79X, known as the “supercar of the sea”. With a top speed of 65 knots, it promises an exciting ride.','This unit identifies the final yacht and transforms the supported speed calculation into a viewer benefit.','A reduced “known as” phrase adds the nickname; a fronted “with” phrase introduces the specification before its effect.','Aboard + model, known as + nickname. With + specification, it + customer benefit.','65 knots is derived from D69X 55 plus D79X 10 faster; do not use D79XF 70.',['2024-evidence-yacht-brochure-d79x','2024-evidence-yacht-brochure-the-supercar-of-the-sea-is-a-nickname-that-sticks','2024-evidence-yacht-brochure-hits-the-magical-top-speed-of-55-knots','2024-evidence-yacht-brochure-a-whole-10-knots-faster-than-its-sister-ship'],[],['D79X','supercar of the sea','65 knots','exciting ride'],['known as','With a top speed of']),
        unit('C-S4','sentence','When you want to unwind, relax on its oversized terrace with a built-in spa and enjoy your time on the water.','The sentence connects the two verified facilities to relaxation rather than listing specifications mechanically.','A “When” clause sets the customer situation; two coordinated imperatives present benefits.','When you want to + need, + verb + feature + and + benefit.','Do not import the D69X ensuite jacuzzi; only the terrace and built-in spa carry across.',['2024-evidence-yacht-brochure-weve-kept-the-popular-terrace-from-the-d69x','2024-evidence-yacht-brochure-but-with-the-added-luxury-of-a-built-in-spa'],[],['oversized terrace','built-in spa'],['When','with','and']),
        unit('C-S5','sentence','The yacht will stop at two white-sand beaches, where you can catch shellfish.','This unit links the stop locations to the hands-on reason they were chosen.','A non-defining “where” clause attaches the activity to the beaches.','The vehicle will stop at + number + places, where you can + activity.','“Can catch” describes opportunity, not a guaranteed amount.',[],['fishing-beaches','fishing-shellfish'],['two white-sand beaches','catch shellfish'],['where you can']),
        unit('C-S6','sentence','Throughout the tour, biologist Dr David Atkinson will provide live commentary. He is famous for his 2013 television wildlife documentaries, such as “The Life of Whales”, so you can discover more about marine wildlife from a recognised specialist while you travel.','The model names the commentator and uses only verified credentials to explain the audience benefit.','A time prepositional phrase introduces the service; “such as” gives an example and “so” links credentials to customer value.','Throughout + event, expert + will + service. Expert is known for + evidence, so you can + benefit.','Do not add awards, academic claims or exact audience figures not required by the task.',['2024-evidence-sms-ill-be-giving-live-commentary-on-the-adventure-fishing-tour','2024-evidence-david-biography-most-people-will-know-dr-atkinson-from-his-tv-wildlife-documentaries','2024-evidence-david-biography-who-can-forget-the-life-of-whales','2024-evidence-david-biography-this-2013-series'],[],['Dr David Atkinson','live commentary','2013','The Life of Whales'],['Throughout the tour','such as','so you can']),
        unit('C-S7','sentence','The experience also includes a free buffet lunch prepared by iSea Caterers, featuring tuna, scallops and lobster.','This sentence preserves the free buffet, final caterer and all three dishes in one customer-focused benefit.','A past-participle phrase identifies the caterer; an -ing phrase introduces the menu.','The experience includes + benefit + prepared by + provider, featuring + list.','Chez Poisson was replaced by iSea; do not keep cancelled supplier details.',['2024-evidence-shane-email-we-will-now-include-a-free-buffet-lunch-as-part-of-the-tour-package','2024-evidence-shane-email-tuna-scallops-and-lobster','2024-evidence-staff-minutes-isea-caterers-would-take-over','2024-evidence-staff-minutes-and-had-committed-to-serve-the-same-dishes'],[],['free buffet lunch','iSea Caterers','tuna','scallops','lobster'],['prepared by','featuring']),
        unit('C-S8','sentence','Whether you are seeking fast-paced adventure or time to relax at sea, this tour brings the experiences together. Join World City Travel’s Adventure Fishing Tour and discover a different way to enjoy the ocean!','The closing balances the two audience benefits and ends with a direct call to action.','A “Whether...or...” clause frames alternatives; two coordinated imperatives create the invitation.','Whether you seek + A + or + B, + summary. Join + product + and + action.','The learner may use another call to action if it stays accurate and audience-facing.',[],[],['fast-paced adventure','relax at sea','Join'],['Whether','or','Join','and'])
      ]
    }
  };

  const taskOrder=['A','B','C'];
  const steps=[];
  for(const task of taskOrder){
    steps.push(Object.freeze({id:`2024-writing-${task.toLowerCase()}-task-overview`,task,type:'overview',title:`Task ${task} · 參考範文導讀`}));
    for(const modelUnit of tasks[task].units){
      steps.push(Object.freeze({id:`2024-writing-${task.toLowerCase()}-model-unit-${modelUnit.id.toLowerCase()}`,task,type:'model',unitId:modelUnit.id,title:`Task ${task} · 導讀位置 ${modelUnit.id}`}));
      const refs=[...modelUnit.evidenceIds.map(id=>({kind:'evidence',id})),...modelUnit.cueIds.map(id=>({kind:'cue',id}))];
      refs.forEach((ref,index)=>{
        steps.push(Object.freeze({id:`2024-writing-${task.toLowerCase()}-source-reference-${modelUnit.id.toLowerCase()}-${index+1}`,task,type:'source',unitId:modelUnit.id,reference:ref,title:`Task ${task} · 原文取證 ${modelUnit.id}.${index+1}`}));
        steps.push(Object.freeze({id:`2024-writing-${task.toLowerCase()}-return-${modelUnit.id.toLowerCase()}-${index+1}`,task,type:'return',unitId:modelUnit.id,reference:ref,title:`Task ${task} · 返回完整範文 ${modelUnit.id}`}));
      });
    }
  }
  steps.push(Object.freeze({id:'2024-writing-stage-complete',type:'complete',title:'Stage 5 完成 · 三篇完整參考範文已導讀'}));

  const sourceReference = ref => {
    if(ref.kind==='cue'){
      const cue=cueById.get(ref.id);if(!cue)return null;
      const transcript=stage3.transcript.find(turn=>turn.id===cue.turn);
      return {kind:'cue',id:`cue-${cue.id}`,evidenceId:`cue-${cue.id}`,sourceId:'2024-source-recording',sourceTitle:'World City Travel Zoom meeting recording',page:3,phrase:cue.quote,stage4StepId:null,stage3StepId:`cue-${cue.id}`,selector:stage3.fields.find(field=>field.id===cue.field)?.selector||'#df3',transformation:cue.help||cue.answer};
    }
    const item=evidenceById.get(ref.id);if(!item)return null;const source=sourceById.get(item.sourceId);
    return {kind:'evidence',id:item.id,evidenceId:item.id,sourceId:item.sourceId,sourceTitle:source?.title||item.sourceId,page:item.page,phrase:item.phrase||item.quote,stage4StepId:`2024-data-${item.id.replace(/^2024-evidence-/,'')}`,stage3StepId:null,selector:item.selector,transformation:item.bankText||item.answerDecision||''};
  };

  const promptInstruction={
    overview:'先完整閱讀範文，再確認文類、讀者、目的和語氣。',
    model:'在完整範文中理解目前標示位置的寫作功能、形式與語意及可遷移句型。',
    source:'返回已核實的原文，核對本句所用內容及證據狀態。',
    return:'回到完整範文，觀察原文如何被準確改寫或整合。',
    complete:'完成三篇完整參考範文的導讀。'
  };
  const completeSteps=steps.map(step=>{
    const spec=step.task?tasks[step.task]:null,modelUnit=step.unitId?spec.units.find(item=>item.id===step.unitId):null;
    return Object.freeze({...step,
      promptTitle:step.title,
      mainInstruction:promptInstruction[step.type]||step.title,
      additionalGuidance:modelUnit?.guideTc?.limit||'只使用已核實資料，並保留原文的證據界線。',
      requiredEvidence:Object.freeze(modelUnit?[...modelUnit.evidenceIds,...modelUnit.cueIds]:spec?.ledger.map(row=>row[2])||[]),
      prohibitedEvidence:Object.freeze(spec?.prohibitedContent||[]),
      suggestedStructure:Object.freeze(spec?.structure||[]),
      relevantChecklist:Object.freeze([]),
      draftTarget:null,
      modelDependency:['model','source','return'].includes(step.type),
      sourceReferenceAction:step.type==='source'?sourceReference(step.reference):null,
      completionRule:step.type==='complete'?'到達此步即可完成 Stage 5。':'所有步驟均可自由前往；進度以固定步驟 ID 儲存。'
    });
  });

  const frozenTasks=Object.freeze(Object.fromEntries(Object.entries(tasks).map(([task,spec])=>{
    const contentLedger=spec.ledger.map(row=>{
      const evidence=evidenceById.get(row[2]),cue=cueById.get(row[2].replace(/^cue-/,'')),source=sourceById.get(row[3]),modelUnit=spec.units.find(item=>item.id===row[12]);
      return Object.freeze({contentId:row[0],task,purpose:row[1],sourceEvidenceId:row[2],sourceTitle:source?.title||(cue?'World City Travel Zoom meeting recording':row[3]),sourcePage:row[4],exactSourcePhrase:row[5],listeningCue:row[6]||cue?.id||null,confirmed:row[7]===true,replacesEarlierInformation:row[8]===true,mustBeParaphrased:row[9]===true,mandatory:row[10]===true,suggestedLocation:row[11],modelUnitId:row[12],modelText:modelUnit?.text||'',overstatementRisk:row[13],doNotCopyDirectly:row[9]===true?row[5]:null,stage4StepId:evidence?`2024-data-${evidence.id.replace(/^2024-evidence-/,'')}`:null,stage3StepId:cue?`cue-${cue.id}`:null});
    });
    return [task,Object.freeze({...spec,requiredContent:Object.freeze(spec.requiredContent),sourceRequirements:Object.freeze(spec.sourceRequirements),evidenceCategories:Object.freeze(spec.evidenceCategories),structure:Object.freeze(spec.structure),openingRequirements:Object.freeze(spec.openingRequirements),closingRequirements:Object.freeze(spec.closingRequirements),formattingRequirements:Object.freeze(spec.formattingRequirements),prohibitedContent:Object.freeze(spec.prohibitedContent),commonErrors:Object.freeze(spec.commonErrors),ledger:Object.freeze(spec.ledger.map(Object.freeze)),contentLedger:Object.freeze(contentLedger),checklist:Object.freeze({}),units:Object.freeze(spec.units)})];
  })));
  window.EDMUND_2024_B2_STAGE5=Object.freeze({
    version:'2024-b2-stage5-v3-full-essay',
    authority:'2024_B2_Full_Marks_Target_Model_Essays.md',
    tasks:frozenTasks,
    steps:Object.freeze(completeSteps),
    sourceReference
  });
})();
