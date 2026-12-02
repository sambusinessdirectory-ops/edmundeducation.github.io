(() => {
  'use strict';

  const authority = window.EDMUND_2018_B2_STAGE4_ANALYSIS;
  if (!authority || authority.recordCount !== 87) throw new Error('The complete 87-record Stage 4 authority must load before Stage 4 data.');
  const authorityByEvidenceId = new Map();
  for (const record of authority.records) {
    for (const evidenceId of record.evidenceIds) {
      if (authorityByEvidenceId.has(evidenceId)) throw new Error(`Duplicate Stage 4 authority mapping for ${evidenceId}`);
      authorityByEvidenceId.set(evidenceId, record);
    }
  }

  const sources = [
    {id:'2018-source-gamezstart-blog',page:5,printedPage:35,selector:'#page-5 .game-blog',title:'Anita Chumak’s Personal Blog · Gamezstart',documentType:'個人網誌及讀者留言',writer:'Anita Chumak、Elliot、Fidel、Bling 47',audience:'一般桌遊讀者／網誌訪客',date:'2018-03-06；留言 2018-03-08、2018-03-12',position:1,tasks:['A'],provisional:['A'],revised:['A'],chronology:false,obsolete:true,languageTarget:'#page-5 .game-blog p[lang="en"]',translationTarget:'#page-5 .game-blog .translation'},
    {id:'2018-source-acorn-homepage',page:6,pages:[6,7],printedPage:36,printedPages:[36,37],selector:'#page-6 .game-bank',continuationSelector:'#page-7 .game-bank',title:'MelakaBank Acorn Grant Homepage',documentType:'銀行資助計劃網頁（跨兩頁）',writer:'MelakaBank',audience:'有意申請 Acorn Grant 的香港年輕創業者',date:'未列明；內容提及 2018 計劃及 2017 申請數字',position:2,tasks:['A'],provisional:['A'],revised:['A'],chronology:false,obsolete:false,languageTarget:'#page-6 .game-bank p[lang="en"],#page-7 .game-bank p[lang="en"]',translationTarget:'#page-6 .game-bank .translation,#page-7 .game-bank .translation'},
    {id:'2018-source-questionnaire',page:8,printedPage:38,selector:'#page-8 .game-questionnaire',title:'Questionnaire results from people who tested Escape to Hong Kong Island',documentType:'試玩問卷圖表',writer:'Griffin Workshop／問卷整理者',audience:'Griffin Workshop 內部團隊',date:'未列明',position:3,tasks:['C'],provisional:['C'],revised:['C'],chronology:false,obsolete:false,languageTarget:'#page-8 .game-questionnaire',translationTarget:'#page-8 .game-questionnaire .translation'},
    {id:'2018-source-crossroads-thread',page:9,printedPage:39,selector:'#page-9 .game-email-thread',title:'Crossroads Game Café email thread',documentType:'三封電郵串',writer:'Jacky Shin、Tommy Chen、Angel Fu',audience:'Crossroads Game Café 與 Griffin Workshop 相關人員',date:'2018-04-12 2:31PM → 2018-04-12 9:14PM → 2018-04-13 3:34PM',position:4,tasks:['B'],provisional:['B'],revised:['B'],chronology:true,obsolete:true,languageTarget:'#page-9 .game-email-thread p[lang="en"]',translationTarget:'#page-9 .game-email-thread .translation'},
    {id:'2018-source-skype-chat',page:10,printedPage:40,selector:'#page-10 .game-skype',title:'Staff Skype chat',documentType:'四人即時通訊紀錄',writer:'Angel Fu、Tommy Chen、Mabel Lau、Sammy Tsang',audience:'Griffin Workshop 內部員工',date:'2018-04-13 7:43PM',position:5,tasks:['B','C'],provisional:['C'],revised:['B','C'],chronology:true,obsolete:true,languageTarget:'#page-10 .game-skype p[lang="en"]',translationTarget:'#page-10 .game-skype .translation'},
    {id:'2018-source-artwork-thread',page:11,printedPage:41,selector:'#page-11 .game-email-thread',title:'Mabel Lau and Angel Fu artwork email thread',documentType:'兩封電郵串及卡牌圖像',writer:'Angel Fu、Mabel Lau',audience:'Griffin Workshop 內部員工',date:'2018-04-13 9:07AM → 2018-04-13 8:46PM',position:6,tasks:['C'],provisional:['C'],revised:['C'],chronology:true,obsolete:false,languageTarget:'#page-11 .game-email-thread p[lang="en"]',translationTarget:'#page-11 .game-email-thread .translation'},
    {id:'2018-source-podcast-transcript',page:3,printedPage:33,selector:'#page-3 .game-notes',title:'The Classical podcast transcript and verified listening notes',documentType:'錄音、英語逐句稿及教學中文對照',writer:'David、Angel Fu、Eric Park',audience:'考生／Griffin Workshop 情境',date:'未列明',position:0,tasks:['A','C'],provisional:['A','C'],revised:['A','C'],chronology:true,obsolete:true,indirect:true,languageTarget:'#page-3 .game-notes',translationTarget:'#curation-transcript-window .translation'}
  ];

  const evidence = [];
  const add = (id, sourceId, page, selector, phrase, task, type, title, explanation, options = {}) => {
    const evidenceId = `2018-evidence-${id}`;
    const analysis = authorityByEvidenceId.get(evidenceId);
    if (!analysis) throw new Error(`Missing user-authored Stage 4 analysis for ${evidenceId}`);
    evidence.push(Object.freeze({
      id:evidenceId, sourceId, page, printedPage:page + 30, selector, phrase,
      normalizedPhrase:phrase, sentenceId:`2018-${sourceId.replace(/^2018-source-/,'')}-${id}`,
      task, type, title, explanation, analysisId:analysis.id, provisional:false, confirmed:true, addToBank:false,
      distraction:type===6, paraphrase:type===4||type===6, support:type<=3?'content':type===4?'tone-purpose':'update',
      ...options
    }));
  };

  // Page 5: Gamezstart blog. The blog is deliberately read as argument + comments.
  add('gamezstart-title-tone','2018-source-gamezstart-blog',5,'#page-5 .game-blog h3','Why I say Gamezstart ‘stinks’','A',4,'先辨認主觀立場','標題是情緒化個人意見；正式報告要抽取可核實優缺點，不可照搬「stinks」。',{paraphrase:true});
  add('gamezstart-topic-route','2018-source-gamezstart-blog',5,'#page-5 .game-blog','getting funds for your board game','A',5,'確認與 Task A 的關係','這句只負責導航：網誌談桌遊融資，仍要逐句判斷內容是否可用。');
  add('gamezstart-production-cash-context','2018-source-gamezstart-blog',5,'#page-5 .game-blog','probably don’t have the cash to pay for a factory to produce it','A',4,'融資需要是背景','作者用 probably 推測一般開發者的現金問題；不可把它改寫成 Griffin 已證實缺錢。');
  add('gamezstart-advertise-attract','2018-source-gamezstart-blog',5,'#page-5 .game-blog','advertise your game on their website. This attracts investors','A',1,'網上宣傳帶來投資者','宣傳是機制，吸引投資者是結果；兩部分合併才是完整優點。',{addToBank:true,bankText:'可在 Gamezstart 網站宣傳遊戲，從而吸引投資者。'});
  add('gamezstart-target-flexibility','2018-source-gamezstart-blog',5,'#page-5 .game-blog','you set the target amount of money you need to produce the game','A',1,'自行設定集資目標','公司可按實際生產需要自行設定目標；這才是 flexibility 的具體內容。',{addToBank:true,bankText:'可按生產需要自行設定集資目標。'});
  add('gamezstart-ultimate-flexibility-hype','2018-source-gamezstart-blog',5,'#page-5 .game-blog','ultimate flexibility','A',6,'刪去誇張總結','ultimate 是無證據的廣告式評價；保留「可自訂目標」即可。');
  add('gamezstart-investment-development','2018-source-gamezstart-blog',5,'#page-5 .game-blog','People invest and you get the money to continue developing your game','A',1,'資金用途補充','投資讓開發繼續，但不要和「自訂目標」重複計算成兩個完全不同的優點。');
  add('gamezstart-copy-obligation','2018-source-gamezstart-blog',5,'#page-5 .game-blog','send one copy of the game to each investor','A',5,'先記下寄送義務','每位投資者都要收到一份遊戲；稍後留言才說明它如何造成昂貴運費。',{provisional:true,confirmed:false,updates:'2018-evidence-gamezstart-shipping-cost'});
  add('gamezstart-win-win-reversal','2018-source-gamezstart-blog',5,'#page-5 .game-blog','win-win situation, right? Wrong!','A',6,'修辭轉折不是內容點','這句只引出缺點；正式報告用 however，不抄問答式語氣。');
  add('gamezstart-big-company-competition','2018-source-gamezstart-blog',5,'#page-5 .game-blog','Big companies who are already well-known','A',5,'辨認競爭來源','大公司已有名氣；下一句才交代小項目可能被忽略的後果。',{provisional:true,confirmed:false,updates:'2018-evidence-gamezstart-ignored-risk'});
  add('gamezstart-ignored-risk','2018-source-gamezstart-blog',5,'#page-5 .game-blog','your project is very likely gonna be ignored by investors','A',1,'同期競爭可能令項目被忽略','要保留 may／likely 的條件語氣，不能寫成一定失敗。',{addToBank:true,bankText:'若同期有知名大公司項目，小公司項目可能被投資者忽略。'});
  add('gamezstart-shark-metaphor','2018-source-gamezstart-blog',5,'#page-5 .game-blog','tiny fish competing with a great big shark','A',6,'比喻只重述競爭風險','正式報告不用 tiny fish／shark；改寫為小公司可能被知名企業蓋過。');
  add('gamezstart-stinks-conclusion','2018-source-gamezstart-blog',5,'#page-5 .game-blog','Gamezstart ‘stinks’ for non-professionals','A',6,'不要搬用作者結論','這是 Anita 的主觀結論，不是平台官方承認的缺點。');
  add('gamezstart-laz-failure','2018-source-gamezstart-blog',5,'#page-5 .game-blog','didn’t get anywhere near his target and had to abandon the project','A',1,'未達目標可能被迫放棄','例子支持一般風險；成品不必寫 Laz 姓名或 hearsay 細節。',{addToBank:true,bankText:'若未達集資目標，項目可能被迫放棄。'});
  add('gamezstart-time-effort','2018-source-gamezstart-blog',5,'#page-5 .game-blog','All that time and effort for nothing','A',4,'把情緒改成後果','可轉述為浪費前期時間和心力，但不是另一個獨立方案條款。');
  add('gamezstart-fidel-success-limit','2018-source-gamezstart-blog',5,'#page-5 .game-blog','Much more money and a lot more investors than I’d expected','A',4,'成功個案限制過度概括','Fidel 證明平台並非必然失敗；也不能由單一個案推論所有項目都成功。');
  add('gamezstart-shipping-cost','2018-source-gamezstart-blog',5,'#page-5 .game-blog','spending most of the money on shipping the games to investors','A',1,'寄送回報會侵蝕資金','把這句和每位投資者一份遊戲、國際運費及桌遊重量合併。',{addToBank:true,bankText:'須寄遊戲給每名投資者；桌遊較重，國際運費可侵蝕大部分集資。',replaces:'2018-evidence-gamezstart-copy-obligation'});
  add('gamezstart-international-question','2018-source-gamezstart-blog',5,'#page-5 .game-blog','Is international shipping that expensive?','A',5,'問句只定位問題','問句本身未證明運費昂貴；必須等 Fidel 回答。',{provisional:true,confirmed:false,updates:'2018-evidence-gamezstart-heavy-games'});
  add('gamezstart-heavy-games','2018-source-gamezstart-blog',5,'#page-5 .game-blog','They’re actually quite heavy','A',1,'重量解釋國際運費','桌遊重量令國際寄送尤其昂貴；與前面的寄送義務及實際花費合併。');
  add('gamezstart-blog-metadata-visual','2018-source-gamezstart-blog',5,'#page-5 .game-blog','', 'A',6,'網誌日期、作者相片、網址及留言時間','只用來確認來源、先後及網誌形式；不把介面裝飾寫成融資內容。',{visual:true});

  // Pages 6–7: Acorn Grant homepage.
  add('acorn-present-2018-grant','2018-source-acorn-homepage',6,'#page-6 .game-bank','MelakaBank is proud to present the 2018 Acorn Grant','A',1,'先確認 2018 Acorn Grant','保留方案名稱及推出者；proud to present 只屬宣傳語。');
  add('acorn-sponsor','2018-source-acorn-homepage',6,'#page-6 .game-bank','The Acorn Grant is exclusively sponsored by MelakaBank','A',1,'確認資助者','這是客觀基本資料；刪去 proud 和品牌口號。',{addToBank:true,bankText:'Acorn Grant 由 MelakaBank 獨家贊助。'});
  add('acorn-friendly-slogan','2018-source-acorn-homepage',6,'#page-6 .game-bank','smiles better than any of our competitors','A',6,'銀行口號不是條款','自稱最友善及勝過競爭者沒有比較證據，不能放進內部融資報告。');
  add('acorn-helping-hand','2018-source-acorn-homepage',6,'#page-6 .game-bank','A helping hand for young entrepreneurs and their companies in Hong Kong','A',4,'目標群體不等於保證資格','宣傳語說明方向，但不能推斷 Griffin 一定合資格或一定成功。');
  add('acorn-metaphor','2018-source-acorn-homepage',6,'#page-6 .game-bank','from a tiny acorn the mighty oak tree grows','A',6,'名稱寓意不改變條款','橡子比喻只營造品牌形象，不提供資助額、服務或限制。');
  add('acorn-since-2010','2018-source-acorn-homepage',6,'#page-6 .game-bank','Since 2010','A',4,'計劃歷史屬背景','可說計劃已有歷史，但 220 字應優先保留真正比較點。');
  add('acorn-competition','2018-source-acorn-homepage',6,'#page-6 .game-bank','in 2017 we had 287 applications. There’s only one winner','A',1,'287 份申請只有一名得主','兩個數字要一起保留，才能證明競爭激烈。',{addToBank:true,bankText:'競爭激烈：2017 年 287 份申請只有一名得主。'});
  add('acorn-have-to-be-good','2018-source-acorn-homepage',6,'#page-6 .game-bank','You have to be good','A',6,'含糊口語不及數字','用 287 對 1 的證據，不抄「要夠好」這種含糊總結。');
  add('acorn-award','2018-source-acorn-homepage',6,'#page-6 .game-bank','HK$250,000. A one-time award','A',1,'一次性 HK$250,000','金額和 one-time 性質都是主要優點。',{addToBank:true,bankText:'得主獲一次性 HK$250,000 資助。'});
  add('acorn-no-strings-nuance','2018-source-acorn-homepage',6,'#page-6 .game-bank','No strings attached','A',5,'廣告說法要與錄音交叉核對','它只聲稱款項本身沒有附帶條件，不能推翻 Eric 對顧問控制風險的警告。',{updates:'2018-evidence-podcast-acorn-control'});
  add('acorn-advice','2018-source-acorn-homepage',6,'#page-6 .game-bank','Sound financial advice; Advertising wizardry','A',1,'財務及廣告支援','wizardry 是宣傳詞；正式報告寫 financial and advertising advice。',{addToBank:true,bankText:'MelakaBank 提供財務及廣告意見。'});
  add('acorn-one-year','2018-source-acorn-homepage',7,'#page-7 .game-bank','for one year after you win the award','A',1,'支援為期一年','把期限與上一頁的財務、廣告服務合併。',{addToBank:true,bankText:'得獎後一年內獲財務及廣告支援。'});
  add('acorn-not-abandon','2018-source-acorn-homepage',7,'#page-7 .game-bank','We will not abandon you','A',6,'強烈宣傳語不另計','真正可核實的是下一句的一年支援期限。');
  add('acorn-application-process','2018-source-acorn-homepage',7,'#page-7 .game-bank','send us your completed application','A',4,'申請程序不是比較重點','Task A 要優缺點，不需用篇幅寫提交申請及到分行查詢。');
  add('acorn-visual-branding','2018-source-acorn-homepage',6,'#page-6 .game-bank','', 'A',6,'Acorn／樹木、顧問相片及銀行標誌','圖像只營造成長、支援及品牌可信感；不可由照片推斷額外資助條款。',{visual:true});

  // Page 8: questionnaire visuals. Exact targets are the chart figures, not invented percentages.
  add('questionnaire-scope','2018-source-questionnaire',8,'#page-8 .game-questionnaire h2','Questionnaire results from people who tested','C',4,'限制調查結論範圍','只可說受訪／試玩者的多數反應，不可概括成全港家長及青少年。');
  add('questionnaire-groups-units','2018-source-questionnaire',8,'#page-8 .game-chart:nth-of-type(1)','', 'C',4,'先讀圖例與單位','淺灰是家長，深灰是 12–15 歲青少年；橫軸是比例，不是人數。',{visual:true});
  add('questionnaire-map-positive','2018-source-questionnaire',8,'#page-8 .game-chart:nth-of-type(1)','', 'C',3,'地圖圖稿整體成功','兩組最大的反應都是 Love it；加上 OK 後，明顯多數屬正面。',{visual:true,addToBank:true,bankText:'多數家長和 12–15 歲青少年對地圖圖稿反應正面。'});
  add('questionnaire-cards-teenagers','2018-source-questionnaire',8,'#page-8 .game-chart:nth-of-type(2)','', 'C',3,'青少年喜歡卡牌圖稿','青少年 Love it 的 bar 明顯最大；這是肯定 Ryan 的證據。',{visual:true,addToBank:true,bankText:'大多數 12–15 歲青少年喜歡卡牌圖稿。'});
  add('questionnaire-cards-parents','2018-source-questionnaire',8,'#page-8 .game-chart:nth-of-type(2)','', 'C',3,'家長多數不喜歡卡牌圖稿','家長 Hate it 的 bar 明顯最大；要與 Mabel 的血量意見及錄音的購買權連起來。',{visual:true,addToBank:true,bankText:'大多數家長不喜歡卡牌圖稿。'});
  add('questionnaire-map-text','2018-source-questionnaire',8,'#page-8 .game-chart:nth-of-type(3)','', 'C',3,'兩組都認為地圖文字難讀','家長及青少年的 Not really 都明顯最大，支持修改文字顏色。',{visual:true,addToBank:true,bankText:'多數家長和青少年都認為地圖文字不易閱讀。'});
  add('questionnaire-no-false-precision','2018-source-questionnaire',8,'#page-8 .game-questionnaire .chart-note','', 'C',6,'不要虛構精確百分比','bar 沒有印出數值，只可可靠寫 most／majority 及相對差異。',{visual:true});

  // Page 9: read oldest Jacky -> Tommy -> newest Angel, not the visual top-to-bottom order.
  add('crossroads-reply-context','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','Thanks for contacting Crossroads Game Café about running your competition','B',4,'這是回覆關係','Café 已知比賽背景；成品可簡短致謝，不需重述整個情境。',{chronologyOrder:1});
  add('crossroads-eight-tables-weekday','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','book all 8 tables in our café but not at the weekend','B',2,'全包八枱必須選平日','週末全包不可行；較後 Angel 因此選平日晚間。',{addToBank:true,bankText:'可在平日預訂全部八張枱。',chronologyOrder:2});
  add('crossroads-regulars-reason','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','that’s when most of our regular customers come','B',4,'週末限制原因只供理解','最新安排已選平日，寫給 café 不必重講它自己的營運理由。',{chronologyOrder:3});
  add('crossroads-capacity-32','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','4 chairs for each table so you can have up to 32 players','B',2,'八枱可容納 32 人','保留 32 participants 的結論，毋須展示乘法。',{addToBank:true,bankText:'八張枱、每枱四椅，可容納最多 32 名玩家。',chronologyOrder:4});
  add('crossroads-weekend-two-tables','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','at the weekend then we can only let you book up to 2 tables','B',6,'週末兩枱是被放棄選項','Angel 已改選平日晚間；不可把 two tables 混入最新安排。',{chronologyOrder:5});
  add('crossroads-mailing-offer','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','email our regular customers for you and ask them if they want to take part','B',5,'Café 的宣傳提議仍待批准','此刻只是 Jacky 的 offer；到 Skype 的 Go for it 才變成正式要求。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-mailing-approved',chronologyOrder:6});
  add('crossroads-rates','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','HK$40 per hour on Monday – Friday and HK$60 per hour on Saturday and Sunday','B',4,'原價只解釋議價背景','成品直接有禮要求 50% 折扣，不必重算或列出兩套收費。',{chronologyOrder:7});
  add('crossroads-payer-question','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','who will pay the fee: will it be your company or the gamers','B',5,'待回覆問題','後文 Angel 決定公司付款；成品寫答案，不重述問題。',{provisional:true,confirmed:false,updates:'2018-evidence-angel-company-pays',chronologyOrder:8});
  add('tommy-weekend-old-plan','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','we wanted a big competition at the weekend','B',6,'舊週末計劃已被替代','較後決定是 Wednesday evening；保留舊計劃會造成矛盾。',{chronologyOrder:9});
  add('tommy-weekend-whole-cafe-conflict','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','we can’t get the whole café on Saturday or Sunday','B',5,'限制促成新決定','這句解釋為何要改平日，但對外成品只需確認新安排。',{chronologyOrder:10});
  add('angel-weekday-evening','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','Let’s go for one evening during the week','B',2,'最後選平日晚間','與 2 May 及 6–9pm 合併成完整時間。',{addToBank:true,bankText:'比賽改在平日晚間舉行。',chronologyOrder:11});
  add('angel-date-may2','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','Wednesday 2nd May','B',2,'日期定為 5 月 2 日星期三','Café 必須知道準確日期才能確認預訂。',{addToBank:true,bankText:'日期：Wednesday 2 May。',chronologyOrder:12});
  add('angel-advertise-32-reason','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','enough time to advertise the competition and get 32 people','B',4,'選日理據不必全寫','保留 32 人和宣傳要求；刪去內部的 enough time 推理。',{chronologyOrder:13});
  add('angel-company-pays','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','offer to pay for the customers','B',2,'公司為參賽者付款','這直接回答 Jacky 的 payer question。',{addToBank:true,bankText:'Griffin Workshop 為參賽者支付費用。',replaces:'2018-evidence-crossroads-payer-question',chronologyOrder:14});
  add('angel-three-hours','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','book the café for 3 hours. How about 6 till 9','B',2,'預訂三小時：6 至 9 時','列起止時間比只寫 three hours 更實用。',{addToBank:true,bankText:'時間：6 p.m.–9 p.m.，共三小時。',chronologyOrder:15});
  add('angel-price-reduction','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','ask them for a price reduction since we’ll be booking the whole place','B',5,'先有折扣理由，幅度待更新','此處沒有百分比；Skype 才把要求定為 50%。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-discount-50',chronologyOrder:16});
  add('angel-skype-route','2018-source-crossroads-thread',9,'#page-9 .game-email-thread','do a Skype chat with her and Sammy this evening','B',5,'跟線索到較後 Skype 決定','Skype 晚於三封電郵，會確認嘉賓、宣傳與折扣；假期地點本身無用。',{routeTo:'2018-source-skype-chat',returnTo:'2018-evidence-angel-skype-route',chronologyOrder:17});

  // Page 10: later competition decisions, then artwork discussion.
  add('skype-competition-confirmed','2018-source-skype-chat',10,'#page-10 .game-skype','go ahead with the competition at Crossroads Game Café next month','B',2,'活動已落實','這不是初步查詢；成品用確定而有禮的 booking 語氣，日期仍以 2 May 為準。',{addToBank:true,bankText:'公司已決定在 Crossroads 舉行比賽。'});
  add('skype-eric-availability-question','2018-source-skype-chat',10,'#page-10 .game-skype','Will he still be in Hong Kong','B',5,'此刻嘉賓尚未確認','問句不可寫成事實；要等 Eric 的回覆。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-eric-yes'});
  add('skype-invite-eric','2018-source-skype-chat',10,'#page-10 .game-skype','Invite him as a special guest','B',5,'特別嘉賓仍是提議','Tommy 定義角色，但單靠建議不足以對外宣布。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-eric-yes'});
  add('skype-people-definitely','2018-source-skype-chat',10,'#page-10 .game-skype','People will definitely come to see him','B',6,'未驗證預測不可承諾','只告知 Eric 出席，不聲稱必定吸引人群。');
  add('skype-angel-asks-eric','2018-source-skype-chat',10,'#page-10 .game-skype','I’ll text him and ask if he can do it','B',5,'已批准邀請但仍待答覆','texting 過程不寫；等待最終 yes。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-eric-yes'});
  add('skype-no-prizes','2018-source-skype-chat',10,'#page-10 .game-skype','Let’s not. Just keep it simple','B',6,'獎品討論不屬必要內容','Angel 沒有正式確認，café 也無須處理 prizes。');
  add('skype-eric-yes','2018-source-skype-chat',10,'#page-10 .game-skype','Eric just got back to me and says yes','B',2,'Eric 已確認出席','此句把 earlier proposal 更新成 confirmed special guest。',{addToBank:true,bankText:'Eric Park 已確認以特別嘉賓身分出席。',replaces:['2018-evidence-skype-eric-availability-question','2018-evidence-skype-invite-eric','2018-evidence-skype-angel-asks-eric']});
  add('skype-tell-cafe-eric','2018-source-skype-chat',10,'#page-10 .game-skype','we’d better tell them about Eric Park','B',5,'明示 Task B 必寫嘉賓','成品直接提供 Eric 的 confirmation，不寫「我們應告訴你」。');
  add('skype-mailing-question','2018-source-skype-chat',10,'#page-10 .game-skype','Should we ask him to do it','B',5,'宣傳支援等待權威批准','下一句 Angel 才作最後決定。',{provisional:true,confirmed:false,updates:'2018-evidence-skype-mailing-approved'});
  add('skype-mailing-approved','2018-source-skype-chat',10,'#page-10 .game-chat > .chat-row:nth-of-type(14) p[lang="en"]','Go for it','B',2,'正式接受 café mailing offer','提議、權威批准及收件人完整，現在才收入證據庫。',{addToBank:true,bankText:'請 café 電郵常客並邀請他們參加。',replaces:['2018-evidence-crossroads-mailing-offer','2018-evidence-skype-mailing-question']});
  add('skype-crazy-money','2018-source-skype-chat',10,'#page-10 .game-skype','That’s crazy money','B',6,'情緒化批評不對外','對合作方說 crazy money 不禮貌；只以全場平日預訂作議價理由。');
  add('skype-discount-50','2018-source-skype-chat',10,'#page-10 .game-skype','ask for a 50% discount','B',2,'首輪要求 50% 折扣','較後 Angel 說 Just ask them，故這是正式首輪要求，不是已獲批准。',{addToBank:true,bankText:'以平日全場預訂為理由，有禮要求 50% 折扣。',replaces:'2018-evidence-angel-price-reduction'});
  add('skype-full-house-reason','2018-source-skype-chat',10,'#page-10 .game-skype','A full house? Midweek? Sure','B',4,'把口語改成正式議價理由','保留 weekday full-house booking，刪去省略式反問。');
  add('skype-of-course','2018-source-skype-chat',10,'#page-10 .game-skype','Of course they will','B',6,'不可把請求當成已接受','Café 尚未回覆；必須保持 request 語氣。');
  add('skype-discount-40-fallback','2018-source-skype-chat',10,'#page-10 .game-skype','If they say no, we’ll ask them for a 40% discount','B',6,'40% 是尚未觸發的備用方案','首封電郵只要求 50%；提前透露 40% 底線會削弱議價。');
  add('skype-interface-chronology','2018-source-skype-chat',10,'#page-10 .game-skype','', 'B',6,'Skype 介面、日期、表情符號及選單','日期用來確認這是較後的內部聊天；介面圖示本身不提供安排。',{visual:true});
  add('skype-artwork-mixed','2018-source-skype-chat',10,'#page-10 .game-skype','questionnaire results about the artwork','C',4,'文件由 Task B 轉到 Task C','同一 Skype source 是跨任務文件；「pretty mixed」只提示要分開看具體圖表。',{classificationRevision:{categoryId:'2018-category-staff-skype-chat',from:['C'],to:['B','C'],level:'document'}});
  add('skype-red-text-issue','2018-source-skype-chat',10,'#page-10 .game-skype','the colour of the text is an issue definitely','C',3,'紅色文字造成閱讀問題','把問卷的難讀結論定位到 red text colour。',{addToBank:true,bankText:'地圖的紅色文字難讀，需要修改。'});
  add('skype-darker-text','2018-source-skype-chat',10,'#page-10 .game-skype','definitely better if it’s darker','C',3,'改用較深色文字','這是對 readability problem 的具體修改方法。',{addToBank:true,bankText:'把地圖文字改成較深色。'});
  add('skype-deadline-april27','2018-source-skype-chat',10,'#page-10 .game-skype','get it done by the 27th of this month','C',3,'限期是 4 月 27 日','chat 日期為 13 April，this month 即 April。',{addToBank:true,bankText:'修訂圖稿須於 27 April 前完成。'});
  add('skype-late-two-weeks','2018-source-skype-chat',10,'#page-10 .game-skype','He was late by 2 weeks last time','C',6,'舊遲交紀錄不應對外','它只解釋為何要提醒限期；寫給 Ryan 會違反不要 upset artist。');
  add('skype-gentle-reminder','2018-source-skype-chat',10,'#page-10 .game-skype','Will gently remind','C',4,'限期要溫和提醒','這是 tone decision，不是另一個 artwork fact。',{addToBank:true,bankText:'以溫和語氣提醒 27 April 限期。'});
  add('skype-artwork-email-route','2018-source-skype-chat',10,'#page-10 .game-skype','sent you an email asking for your comments on the artwork on the cards','C',5,'跟線索到 Mabel 的較後回覆','這句只建立 detour；早餐約會和 I’ll have a look 不提供內容。',{routeTo:'2018-source-artwork-thread',returnTo:'2018-evidence-skype-artwork-email-route'});

  // Page 11: oldest Angel email first, then Mabel's evening reply.
  add('artwork-breakfast-noise','2018-source-artwork-thread',11,'#page-11 .game-email-thread','Toronto’s best breakfast','C',6,'私人寒暄不屬回饋','餐廳、Toronto 和早餐只供時間線，不能寫入 artist feedback。',{chronologyOrder:1});
  add('artwork-sample-cards','2018-source-artwork-thread',11,'#page-11 .game-email-thread','Here’s a sample of Ryan’s artwork for the cards','C',5,'先確認樣本屬 cards','避免把 blood criticism 錯配到 map artwork。',{chronologyOrder:2});
  add('artwork-card-visual','2018-source-artwork-thread',11,'#page-11 .card-artwork','', 'C',3,'圖像只支持 graphic／violent 感覺','灰階小圖不能自行量化血量；Too much blood 必須由 Mabel 文字確認。',{visual:true,chronologyOrder:3});
  add('artwork-awful','2018-source-artwork-thread',11,'#page-11 .game-email-thread','The artwork’s awful','C',6,'強烈評語沒有改善方向','完全省略 awful；改用正面肯定加具體修改要求。',{chronologyOrder:4});
  add('artwork-too-much-blood','2018-source-artwork-thread',11,'#page-11 .game-email-thread','Too much blood','C',3,'卡牌圖稿血量太多','保留具體意思，但要改成有禮 request。',{addToBank:true,bankText:'要求減少卡牌圖稿中的血液元素。',chronologyOrder:5});
  add('artwork-podcast-link','2018-source-artwork-thread',11,'#page-11 .game-email-thread','Exactly what Eric Park was going on about on the podcast','C',5,'回到 podcast 核對商業理由','這句不是要在成品列 Eric 名字，而是連到家長購買權及 graphic／violent 風險。',{routeTo:'2018-source-podcast-transcript',returnTo:'2018-evidence-artwork-podcast-link',chronologyOrder:6});
  add('artwork-closing-noise','2018-source-artwork-thread',11,'#page-11 .game-email-thread','Breakfast has arrived! Have to go','C',6,'告別不提供 artwork evidence','文件收結和工具列都不影響 Task C。',{chronologyOrder:7});

  // Stage 3 evidence imported only after the corresponding cue was legitimately heard.
  const importedEvidence = [
    {id:'2018-evidence-podcast-gamezstart-known',cueId:'2018-cue-funding-gamezstart-known',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'A',type:1,title:'Podcast · Gamezstart 知名度',phrase:'Gamezstart is the most well-known funding website for board game companies.',bankText:'Gamezstart 是桌遊公司最知名的融資網站。',originatingStepId:'2018-audio-funding-funding-gamezstart-known',noteField:'funding',transcriptTarget:'2018-transcript-059',explanation:'可用的是平台在桌遊行業的知名度；「best way」只是 Eric 的個人意見，不是 Griffin Workshop 的最後決定。',rejectedAlternatives:['best way to get funds（Eric 的個人意見）']},
    {id:'2018-evidence-podcast-gamezstart-global',cueId:'2018-cue-funding-gamezstart-global',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'A',type:1,title:'Podcast · 全球投資者',phrase:'you can get money from investors from, well, basically anywhere in the world.',bankText:'Gamezstart 網上及全球化，可接觸世界各地投資者。',originatingStepId:'2018-audio-funding-funding-gamezstart-global',noteField:'funding',transcriptTarget:'2018-transcript-063',explanation:'online 是機制，global reach 是結果；相關句子要合併成一個完整優點。',rejectedAlternatives:[]},
    {id:'2018-evidence-podcast-acorn-control',cueId:'2018-cue-funding-acorn-control-risk',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'A',type:5,title:'Podcast · Acorn 控制風險',phrase:'The Acorn Grant has the reputation for being one of those.',bankText:'Acorn 有提供協助但控制得主的名聲；須以 reputation／may 表達。',originatingStepId:'2018-audio-funding-funding-acorn-control-risk',noteField:'funding',transcriptTarget:'2018-transcript-074',explanation:'關鍵是 reputation，不可寫成銀行一定控制每間公司；「lots of help」在此被 Eric 反轉成控制風險。',rejectedAlternatives:['lots of help 作為無條件優點']},
    {id:'2018-evidence-podcast-independence',cueId:'2018-cue-funding-independence-fit',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'A',type:1,title:'Podcast · 獨立性不合',phrase:'a grant like the Acorn Grant maybe isn’t your best option.',bankText:'Griffin 重視獨立；Acorn 可能不合適。',originatingStepId:'2018-audio-funding-funding-independence-fit',noteField:'funding',transcriptTarget:'2018-transcript-079',explanation:'Angel 明確重視獨立，Eric 才作條件性結論。這不是公司已選定 Gamezstart，而是 Acorn 的重大不利因素。',rejectedAlternatives:['Acorn 自動成為最佳選項']},
    {id:'2018-evidence-podcast-parents-final-say',cueId:'2018-cue-advice-parents-final-say',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'C',type:3,title:'Podcast · 家長有最後購買權',phrase:'parents usually have the final say in whether the game gets bought or not.',bankText:'家長通常對是否購買遊戲有最後決定權。',originatingStepId:'2018-audio-latest-advice-advice-parents-final-say',noteField:'latest-advice',transcriptTarget:'2018-transcript-113',explanation:'這是 Task C 的核心商業理由：青少年喜歡不代表家長會批准購買。',rejectedAlternatives:[]},
    {id:'2018-evidence-podcast-graphic-violence',cueId:'2018-cue-advice-graphic-violence',sourceId:'2018-source-podcast-transcript',page:3,printedPage:33,task:'C',type:3,title:'Podcast · graphic／adult／violent 風險',phrase:'Parents won’t buy, or won’t let their kids buy it.',bankText:'圖稿可吸引青少年，但過分 graphic／adult／violent 會令家長拒絕購買。',originatingStepId:'2018-audio-latest-advice-advice-graphic-violence',noteField:'latest-advice',transcriptTarget:'2018-transcript-124',explanation:'要保留兩面：圖像可吸引青少年，但若太 graphic／adult／violent，家長可能不買或不准子女買。這正是 Task C 修改 artwork 的理由。',rejectedAlternatives:['漂亮圖稿必然成功','只要吸引青少年便足夠']}
  ].map(item=>Object.freeze({...item,addToBank:true,imported:true,paraphrase:true,support:'content'}));

  const podcastReviewSteps = [
    {id:'2018-data-podcast-funding-section',kind:'podcastSection',sourceId:'2018-source-podcast-transcript',page:3,selector:'#page-3 .note-block:nth-of-type(2)',title:'Podcast 分段回顧 · How to fund your game',type:5,task:'A',quote:'How to fund your game',explanation:'先回到 Stage 3 已聽完的 funding 分段，只取可支援 Task A 的融資比較內容；不重播、不改寫錄音答案，也不把 Eric 的個人偏好當作公司決定。'},
    ...importedEvidence.filter(item=>item.task==='A').map(item=>({
      id:`2018-data-${item.id.replace(/^2018-evidence-/,'')}`,kind:'podcastEvidence',evidenceId:item.id,sourceId:item.sourceId,page:item.page,
      selector:'#page-3 .note-block:nth-of-type(2)',title:item.title,task:item.task,type:item.type,quote:item.phrase,explanation:item.explanation,
      addToBank:item.addToBank,cueId:item.cueId,transcriptTarget:item.transcriptTarget,rejectedAlternatives:item.rejectedAlternatives
    })),
    {id:'2018-data-podcast-advice-section',kind:'podcastSection',sourceId:'2018-source-podcast-transcript',page:3,selector:'#page-3 .note-block:nth-of-type(5)',title:'Podcast 分段回顧 · Advice regarding latest game',type:5,task:'C',quote:'Advice regarding latest game',explanation:'在進入 artwork 電郵前，回到 Stage 3 已聽完的 advice 分段，先確定家長購買權及 graphic／adult／violent 的商業風險。'},
    ...importedEvidence.filter(item=>item.task==='C').map(item=>({
      id:`2018-data-${item.id.replace(/^2018-evidence-/,'')}`,kind:'podcastEvidence',evidenceId:item.id,sourceId:item.sourceId,page:item.page,
      selector:'#page-3 .note-block:nth-of-type(5)',title:item.title,task:item.task,type:item.type,quote:item.phrase,explanation:item.explanation,
      addToBank:item.addToBank,cueId:item.cueId,transcriptTarget:item.transcriptTarget,rejectedAlternatives:item.rejectedAlternatives
    }))
  ];

  const steps = [
    {id:'2018-data-orientation-source-order',kind:'orientation',sourceId:'2018-source-gamezstart-blog',page:5,selector:'#page-5 .game-blog h2',title:'Stage 4 · 先按來源次序閱讀',type:5,task:null,quote:'Data File pages 5–11',explanation:'本階段按實際文件順序取證；只有 page 9 與 page 11 的電郵串改用最舊至最新的時間順序。'},
    {id:'2018-data-orientation-evidence-types',kind:'orientation',sourceId:'2018-source-gamezstart-blog',page:5,selector:'#page-5 .game-blog h2',title:'先分清六種證據類型',type:5,task:null,quote:'Type 1–6',explanation:'Type 1／2／3 分別是 Task A／B／C 可用內容；Type 4 是語義、語氣或目的；Type 5 是提示、更新或更正；Type 6 是噪音、淘汰或不採用。'},
    ...evidence.map(item=>({id:`2018-data-${item.id.replace(/^2018-evidence-/,'')}`,kind:'evidence',evidenceId:item.id,analysisId:item.analysisId,sourceId:item.sourceId,page:item.page,selector:item.selector,phrase:item.phrase,title:item.title,task:item.task,type:item.type,quote:item.phrase,explanation:item.explanation,addToBank:item.addToBank,routeTo:item.routeTo,returnTo:item.returnTo,classificationRevision:item.classificationRevision})),
    {id:'2018-data-final-evidence-audit',kind:'audit',sourceId:'2018-source-artwork-thread',page:11,selector:'#page-11 .game-email-thread',title:'最終證據審核 · A／B／C',type:5,task:null,quote:'Evidence audit',explanation:'按 Task A、B、C 檢查 evidence bank：只保留已確認、可追溯且真正支援任務的內容；provisional、obsolete 和 Type 6 不可混入。'},
    {id:'2018-data-stage-complete',kind:'complete',sourceId:'2018-source-artwork-thread',page:11,selector:'#page-11 .source-end',title:'Stage 4 完成 · 逐句取證已核實',type:5,task:null,quote:'THIS IS THE LAST PAGE OF THE PART B2 DATA FILE',explanation:'所有相關 Data File、跨來源更新及淘汰資料已核對。Stage 5 仍鎖定；不會顯示範文、草稿指導或最終答案。'}
  ];

  // Expand the compact evidence ledger into the pedagogical sequence. Each source
  // receives an explicit introduction; cross-source clues receive a visit and an
  // exact return step; document-level reclassification is never hidden inside a
  // sentence step.
  const sourceById = new Map(sources.map(source => [source.id, source]));
  const expandedSteps = [];
  const introduced = new Set();
  for (const step of steps) {
    const source = sourceById.get(step.sourceId);
    if (step.kind === 'evidence' && source && !introduced.has(source.id)) {
      introduced.add(source.id);
      expandedSteps.push({
        id:`2018-data-source-introduction-${source.id.replace(/^2018-source-/,'')}`,
        kind:'sourceIntroduction',sourceId:source.id,page:source.page,selector:source.selector,
        title:`來源導讀 · ${source.title}`,type:5,task:source.tasks.length===1?source.tasks[0]:null,
        quote:source.title,
        explanation:`${source.documentType}；寫作者／說話者：${source.writer}；預期讀者：${source.audience}。${source.chronology?'此來源的時間次序會改變證據狀態。':'按原文件次序閱讀。'}`
      });
    }
    const {classificationRevision, ...plainStep} = step;
    expandedSteps.push(classificationRevision ? plainStep : step);
    if (classificationRevision) {
      expandedSteps.push({
        id:'2018-reclassify-skype-task-b-c',kind:'classificationRevision',sourceId:step.sourceId,page:step.page,
        selector:source?.selector || step.selector,title:'修訂 Part 2 分類 · Skype 改為 Task B + C',type:5,task:null,
        quote:'Staff Skype chat → Task B + Task C',classificationRevision,
        explanation:'Part 2 的原始 provisional choice 保留為 Task C；讀到前半段的比賽決定後，文件層級另記為 Task B + C。句子仍各自標 B 或 C，不因文件多任務而重複分類。'
      });
    }
    if (step.routeTo) {
      const destination = sourceById.get(step.routeTo);
      expandedSteps.push({
        id:`2018-route-${step.id.replace(/^2018-data-/,'')}-to-${destination.id.replace(/^2018-source-/,'')}`,
        kind:'routeVisit',sourceId:destination.id,page:destination.page,selector:destination.selector,
        title:`來源 detour · 前往 ${destination.title}`,type:5,task:step.task,quote:destination.title,
        routeFrom:step.id,routeTo:destination.id,returnTo:step.id,
        explanation:'保留原來的閱讀位置，前往較後或間接來源核對更新；此步不會重複加入 evidence bank。'
      });
      expandedSteps.push({
        id:`2018-return-${destination.id.replace(/^2018-source-/,'')}-to-${step.id.replace(/^2018-data-/,'')}`,
        kind:'routeReturn',sourceId:step.sourceId,page:step.page,selector:step.selector,phrase:step.phrase,
        title:'返回原句 · 繼續原有閱讀位置',type:5,task:step.task,quote:step.quote,
        routeFrom:step.id,routeTo:destination.id,returnTo:step.id,
        explanation:'已完成 detour；現在回到觸發線索的精確句子，而不是只回到鄰近頁面。已到達的標記及 evidence bank 保持不重複。'
      });
    }
  }
  expandedSteps.push(...podcastReviewSteps);

  // Approved 2018 Stage 4 route. The original 106 objects remain unchanged;
  // eight explicit Podcast review objects make the already-verified Part 3
  // evidence visible at its Task A / Task C reading boundaries.
  const approvedStepOrder = Object.freeze([
    '2018-data-orientation-source-order',
    '2018-data-orientation-evidence-types',

    '2018-data-podcast-funding-section',
    '2018-data-podcast-gamezstart-known',
    '2018-data-podcast-gamezstart-global',
    '2018-data-podcast-acorn-control',
    '2018-data-podcast-independence',

    '2018-data-source-introduction-acorn-homepage',
    '2018-data-acorn-present-2018-grant',
    '2018-data-acorn-sponsor',
    '2018-data-acorn-friendly-slogan',
    '2018-data-acorn-helping-hand',
    '2018-data-acorn-metaphor',
    '2018-data-acorn-since-2010',
    '2018-data-acorn-competition',
    '2018-data-acorn-have-to-be-good',
    '2018-data-acorn-award',
    '2018-data-acorn-no-strings-nuance',
    '2018-data-acorn-advice',
    '2018-data-acorn-one-year',
    '2018-data-acorn-not-abandon',
    '2018-data-acorn-application-process',
    '2018-data-acorn-visual-branding',

    '2018-data-source-introduction-gamezstart-blog',
    '2018-data-gamezstart-title-tone',
    '2018-data-gamezstart-topic-route',
    '2018-data-gamezstart-production-cash-context',
    '2018-data-gamezstart-advertise-attract',
    '2018-data-gamezstart-target-flexibility',
    '2018-data-gamezstart-ultimate-flexibility-hype',
    '2018-data-gamezstart-investment-development',
    '2018-data-gamezstart-copy-obligation',
    '2018-data-gamezstart-win-win-reversal',
    '2018-data-gamezstart-big-company-competition',
    '2018-data-gamezstart-ignored-risk',
    '2018-data-gamezstart-shark-metaphor',
    '2018-data-gamezstart-stinks-conclusion',
    '2018-data-gamezstart-laz-failure',
    '2018-data-gamezstart-time-effort',
    '2018-data-gamezstart-fidel-success-limit',
    '2018-data-gamezstart-shipping-cost',
    '2018-data-gamezstart-international-question',
    '2018-data-gamezstart-heavy-games',
    '2018-data-gamezstart-blog-metadata-visual',

    '2018-data-source-introduction-crossroads-thread',
    '2018-data-crossroads-reply-context',
    '2018-data-crossroads-eight-tables-weekday',
    '2018-data-crossroads-regulars-reason',
    '2018-data-crossroads-capacity-32',
    '2018-data-crossroads-weekend-two-tables',
    '2018-data-crossroads-mailing-offer',
    '2018-data-crossroads-rates',
    '2018-data-crossroads-payer-question',
    '2018-data-tommy-weekend-old-plan',
    '2018-data-tommy-weekend-whole-cafe-conflict',
    '2018-data-angel-weekday-evening',
    '2018-data-angel-date-may2',
    '2018-data-angel-advertise-32-reason',
    '2018-data-angel-company-pays',
    '2018-data-angel-three-hours',
    '2018-data-angel-price-reduction',
    '2018-data-angel-skype-route',

    '2018-data-source-introduction-skype-chat',
    '2018-data-skype-competition-confirmed',
    '2018-reclassify-skype-task-b-c',
    '2018-data-skype-eric-availability-question',
    '2018-data-skype-invite-eric',
    '2018-data-skype-people-definitely',
    '2018-data-skype-angel-asks-eric',
    '2018-data-skype-no-prizes',
    '2018-data-skype-eric-yes',
    '2018-data-skype-tell-cafe-eric',
    '2018-data-skype-mailing-question',
    '2018-data-skype-mailing-approved',
    '2018-data-skype-crazy-money',
    '2018-data-skype-discount-50',
    '2018-data-skype-full-house-reason',
    '2018-data-skype-of-course',
    '2018-data-skype-discount-40-fallback',
    '2018-data-skype-interface-chronology',
    '2018-data-skype-artwork-mixed',
    '2018-data-skype-red-text-issue',
    '2018-data-skype-darker-text',
    '2018-data-skype-deadline-april27',
    '2018-data-skype-late-two-weeks',
    '2018-data-skype-gentle-reminder',
    '2018-data-skype-artwork-email-route',

    '2018-route-angel-skype-route-to-skype-chat',
    '2018-return-skype-chat-to-angel-skype-route',

    '2018-data-source-introduction-questionnaire',
    '2018-data-questionnaire-scope',
    '2018-data-questionnaire-groups-units',
    '2018-data-questionnaire-map-positive',
    '2018-data-questionnaire-cards-teenagers',
    '2018-data-questionnaire-cards-parents',
    '2018-data-questionnaire-map-text',
    '2018-data-questionnaire-no-false-precision',

    '2018-data-podcast-advice-section',
    '2018-data-podcast-parents-final-say',
    '2018-data-podcast-graphic-violence',

    '2018-data-source-introduction-artwork-thread',
    '2018-data-artwork-breakfast-noise',
    '2018-data-artwork-sample-cards',
    '2018-data-artwork-card-visual',
    '2018-data-artwork-awful',
    '2018-data-artwork-too-much-blood',
    '2018-data-artwork-podcast-link',
    '2018-data-artwork-closing-noise',

    '2018-route-skype-artwork-email-route-to-artwork-thread',
    '2018-return-artwork-thread-to-skype-artwork-email-route',
    '2018-route-artwork-podcast-link-to-podcast-transcript',
    '2018-return-podcast-transcript-to-artwork-podcast-link',

    '2018-data-final-evidence-audit',
    '2018-data-stage-complete'
  ]);
  const generatedStepById = new Map(expandedSteps.map(step => [step.id, step]));
  if (generatedStepById.size !== expandedSteps.length) throw new Error('Generated Stage 4 step IDs must be unique before reordering.');
  if (approvedStepOrder.length !== expandedSteps.length || new Set(approvedStepOrder).size !== approvedStepOrder.length) {
    throw new Error('Approved Stage 4 order must contain every generated step ID exactly once.');
  }
  const approvedSteps = approvedStepOrder.map(id => {
    const step = generatedStepById.get(id);
    if (!step) throw new Error(`Approved Stage 4 order references unknown step ${id}.`);
    return step;
  });
  if (approvedSteps.some(step => !generatedStepById.has(step.id)) || approvedSteps.length !== generatedStepById.size) {
    throw new Error('Approved Stage 4 order does not match the generated step set.');
  }

  window.EDMUND_2018_B2_STAGE4 = Object.freeze({
    version:'2018-b2-stage4-v4-podcast-review',
    authority,
    labels:Object.freeze({1:'Task A · 可用內容',2:'Task B · 可用內容',3:'Task C · 可用內容',4:'語義／語氣／目的',5:'提示／更新／更正',6:'噪音／淘汰／不採用'}),
    sources:Object.freeze(sources.map(item=>Object.freeze(item))),
    evidence:Object.freeze(evidence),
    importedEvidence:Object.freeze(importedEvidence),
    steps:Object.freeze(approvedSteps.map(item=>Object.freeze(item)))
  });
})();
