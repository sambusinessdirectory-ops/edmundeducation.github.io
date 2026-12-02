(() => {
  'use strict';

  const unit = (id, text, task, structure, formula, evidence = []) => ({
    id, text, task,
    function: task,
    structure,
    formMeaning:`句子把「${task}」放在主幹，其他資料用從句、分詞或介詞片語補充，避免把每一點拆成零碎短句。`,
    contextEffect:'配合本段的讀者、文類和語氣；資料經過篩選及改寫，不照抄來源。',
    formula,
    evidence
  });
  const d = phrase => ({kind:'data', phrase});
  const p = phrase => ({kind:'podcast', phrase});

  const tasks = {
    A:{number:8,label:'Introductory Video Script',page:12,answerFields:['2020-b2-12-response','2020-b2-13-continuation'],layout:[[0,1,2],[3,4,5],[6,7,8],[9]],units:[
      unit('A-01','Welcome, young explorers!','以直接稱呼建立兒童向影片語氣','祈使／稱呼語開場，以短句製造活力','Welcome, + audience!',[]),
      unit('A-02','Imagine this: your spaceship has crashed on Planet Tarkov in spring.','用冒號把想像提示接到核心情境','祈使句 + 冒號 + 完整情境句','Imagine this: + situation.',[d('crashed on Tarkov'),d('arrive on Tarkov in spring')]),
      unit('A-03','For now, the weather is pleasant—around 25°C, like Hong Kong in November—giving you time to prepare before the seasons become far more extreme than anything on Earth.','以插入語補溫度比較，再用分詞交代結果','主句 + 破折號插入語 + V-ing 結果 + before 從句','For now, X is …—detail—, giving you time to … before …',[d('You arrive in spring on Tarkov'),p('25 degrees Celsius')]),
      unit('A-04','Your mission is to survive for one full year until rescue arrives.','一句明確說清活動目標及終點','主系表 + 不定式 + until 時間從句','Your mission is to + action + until + endpoint.',[d('needed to survive for a year'),d('until they were rescued')]),
      unit('A-05','In summer, temperatures soar so high that the oceans boil, producing huge clouds of steam that could kill you instantly.','用 so…that 連接極端程度和後果','時間狀語 + so + 形容詞 + that 結果；分詞補充','In X, Y is so … that …, producing …',[p('oceans boil'),p('steam would kill you')]),
      unit('A-06','In winter, temperatures plunge so low that those oceans freeze solid.','用平行句式對照冬季危險','In + season + 主句 + so…that…','In X, Y falls so low that …',[p('oceans would freeze')]),
      unit('A-07','Spring and autumn are pleasant, but the extreme summer and winter will test every team.','以 but 對照宜人季節與真正難題','並列主語 + but 對比句','X is pleasant, but Y will …',[p('spring and autumn'),d('extreme summer and winter')]),
      unit('A-08','You will work in groups of five.','直接交代最終小組人數','主語 + will + 動詞 + 數量片語','You will work in groups of + number.',[d("I’d say to 5"),d('group size and time')]),
      unit('A-09','First, you will have one hour to solve the survival problem. A further hour will then be set aside for each group to present its ideas to the others.','用順序副詞和平行時段交代兩階段安排','First + 主動句；A further + time + 被動句','First, you will have X to … . A further Y will be set aside to …',[d('one hour to solve the problem'),d('one hour for the groups to present')]),
      unit('A-10','Are you ready to face Tarkov, outthink its deadly weather and make it to rescue? Let the challenge begin!','以三項平行動詞及問句收束影片','問句 + 平行動詞；Let + 名詞 + 動詞','Are you ready to A, B and C? Let … begin!',[])
    ]},
    B:{number:9,label:'Incident Report',page:14,answerFields:['2020-b2-14-response','2020-b2-15-continuation'],layout:[[0],[1],[2,3],[4,5],[6,7,8]],units:[
      unit('B-01','Report on the M.A.T. Incident','提供客觀、可掃讀的報告標題','名詞片語標題','Report on + incident',[d('M.A.T. incident')]),
      unit('B-02','Introduction\nThis report records the incident, its cause and the agreed preventive measures.','用一個三項並列句界定報告範圍','This report + 動詞 + A, B and C','This report records A, B and C.',[]),
      unit('B-03','Incident and Medical Follow-up\nAt 9:45 a.m. on 26 March 2020, eleven-year-old Rey Liu became trapped upside down in the Multi-Axis Trainer (M.A.T.) for about 30 seconds.','把時間、人物、事故和時長放入同一句','時間前置 + 複合形容詞 + 被動／連繫結構 + 時長','At + time, + age-year-old + person + became + condition + for + duration.',[d('9:45 am'),d("Patient’s Name: Ms Rey Liu"),d('Age: 11'),d('upside down'),d('about thirty seconds')]),
      unit('B-04','She subsequently complained of a severe headache. As a precaution, the doctor called her parents and took her to Waglan Memorial Hospital, where no health problems were observed.','先寫症狀，再以 where 從句交代檢查結果','時間副詞；As a precaution 前置；where 關係副詞從句','X subsequently complained of … . As a precaution, Y …, where …',[d('severe headache'),d('called her parents'),d('Waglan Memorial Hospital'),d('no issues regarding her health')]),
      unit('B-05','Cause\nThe engineering assessment identified motor failure as the immediate fault.','用 identified…as… 清楚標示直接故障','主語 + identified + 名詞 + as + 結論','The assessment identified X as Y.',[d('motor failure')]),
      unit('B-06','Tiny droplets of water had entered through micro cracks in the roof. Those cracks had been caused by branches falling during a storm.','用過去完成式倒推事故前的因果鏈','had + 過去分詞；被動過去完成式；分詞片語','X had entered through Y. Y had been caused by Z-ing …',[d('tiny droplets of water'),d('micro cracks in roof'),d('Cause of roof cracks: Falling branches'),d('Cause of falling branches: Storm')]),
      unit('B-07','Recommendations\nThe roof cracks should be sealed with a silicon sealant to stop further water ingress.','用 should 被動式提出正式修復建議','should be + 過去分詞 + with + 物料 + to + 目的','X should be repaired with Y to prevent Z.',[d('silicon sealant')]),
      unit('B-08','The branches of the trees above the M.A.T. building should also be cut back.','以 also 把第二項措施接到第一項','主語 + should also be + 過去分詞','X should also be + past participle.',[d('cut back the branches')]),
      unit('B-09','Together, these measures address both the water-entry point and the source of the roof damage.','用 both…and…總結兩項措施的完整性','Together 前置 + both A and B','Together, these measures address both A and B.',[])
    ]},
    C:{number:10,label:'Formal Email Reply',page:16,subject:'Your request and an invitation to Star Pod Open Day',answerFields:['2020-b2-16-response','2020-b2-17-continuation','2020-b2-18-continuation'],layout:[[0],[1],[2],[3],[4,5],[6,7,8],[9]],units:[
      unit('C-01','Subject: Your request and an invitation to Star Pod Open Day','用中性主旨同時涵蓋回覆及替代安排','Subject: 名詞片語 + and + 名詞片語','Subject: X and Y',[]),
      unit('C-02','Dear Ms Leung,','回覆具名來信者的正式稱呼','Dear + title + surname','Dear Ms + surname,',[]),
      unit('C-03','Thank you for asking to borrow our replica Space Capsule. We greatly admire Locae Foundation’s long-standing work helping underprivileged children enjoy life-building experiences, and we are delighted that the capsule impressed you.','先確認要求及價值，建立尊重語氣','Thank you for + V-ing；and 並列正面評價','Thank you for … . We admire …, and we are delighted that …',[d('request to borrow the capsule'),d('underprivileged children'),d('life-building experiences')]),
      unit('C-04','Regrettably, we cannot lend or transport it. It is fragile, with indications of stress fractures on its lower section.','先用立場副詞正式拒絕，再以 with 片語給第一個理由','Regrettably 前置；主句 + with + 證據','Regrettably, we cannot … . It is …, with indications of …',[d('Fragile'),d('stress fractures')]),
      unit('C-05','It is also extremely rare; if damaged, it would be difficult or impossible to replace.','用分號連接特性與條件後果','主句；if 過去分詞縮略條件句 + would','X is rare; if damaged, it would be …',[d('extremely rare'),d('difficult / impossible to replace')]),
      unit('C-06','However, as your programme focuses on space exploration, we would be delighted to welcome your children as VIP guests at Star Pod’s Open Day on 25 April.','用 However 轉向正面替代；as 從句連接需要與安排','However + as 原因從句 + would be delighted to','However, as X focuses on Y, we would be delighted to …',[d('space exploration'),p('25th of April'),d('VIPs')]),
      unit('C-07','This falls within the 23–27 April period you requested. The VIP arrangement will give them exclusive access to the Space Capsule only.','核對日期並以 only 限定承諾範圍','This falls within + range；will give + access + only','This falls within … . The arrangement will give … access to X only.',[d('borrow the capsule from 23rd to 27th of April'),d('Space Capsule only')]),
      unit('C-08','They will also meet and have lunch with our special guest, Captain Trillion Choi.','把兩項活動用平行動詞合併','will also + V1 and V2 + with','They will also A and B with …',[d('meet the special guest'),d('Our VIP guests will have lunch with the mystery special guest.')]),
      unit('C-09','She was the sixth female Asian astronaut to go into space and is also an Olympic gold medallist in gymnastics.','以 and is also 合併嘉賓兩項可信資歷','was + 名詞補語 + and is also + 名詞補語','She was X and is also Y.',[p('sixth female Asian astronaut'),p('gold medalist')]),
      unit('C-10','We hope this alternative will give your children a valuable and memorable space experience. We very much look forward to welcoming them.\nYours sincerely,\nNico Lin','以 hope 及 look forward to 溫和收束並使用正確結語','hope + will；look forward to + V-ing；正式結語','We hope … will … . We look forward to V-ing … . Yours sincerely, …',[])
    ]}
  };

  // Model-page ink is deliberately machine-readable: task content uses the
  // task colour, while sentence structure uses the Stage 5 syntax colour.
  // These are presentation annotations only; they never alter the canonical
  // model wording above.
  const annotations = {
    'A-01':{content:['young explorers'],syntax:['Welcome']},
    'A-02':{content:['spaceship has crashed on Planet Tarkov in spring'],syntax:['Imagine this:']},
    'A-03':{content:['around 25°C','extreme than anything on Earth'],syntax:['For now','giving you time to prepare','before']},
    'A-04':{content:['survive for one full year','rescue arrives'],syntax:['Your mission is to','until']},
    'A-05':{content:['oceans boil','clouds of steam','kill you instantly'],syntax:['so high that','producing']},
    'A-06':{content:['oceans freeze solid'],syntax:['so low that']},
    'A-07':{content:['Spring and autumn are pleasant','extreme summer and winter'],syntax:['but']},
    'A-08':{content:['groups of five'],syntax:['will work']},
    'A-09':{content:['one hour to solve','A further hour','present its ideas'],syntax:['First','will then be set aside']},
    'A-10':{content:['face Tarkov','deadly weather','make it to rescue'],syntax:['Are you ready to','Let the challenge begin']},
    'B-01':{content:['M.A.T. Incident'],syntax:['Report on']},
    'B-02':{content:['incident','cause','preventive measures'],syntax:['This report records']},
    'B-03':{content:['9:45 a.m. on 26 March 2020','eleven-year-old Rey Liu','upside down','about 30 seconds'],syntax:['became trapped']},
    'B-04':{content:['severe headache','called her parents','Waglan Memorial Hospital','no health problems'],syntax:['subsequently','As a precaution','where']},
    'B-05':{content:['motor failure','immediate fault'],syntax:['identified','as']},
    'B-06':{content:['Tiny droplets of water','micro cracks in the roof','branches falling during a storm'],syntax:['had entered','had been caused']},
    'B-07':{content:['silicon sealant','water ingress'],syntax:['should be sealed','to stop']},
    'B-08':{content:['branches of the trees above the M.A.T. building'],syntax:['should also be cut back']},
    'B-09':{content:['water-entry point','source of the roof damage'],syntax:['Together','both','and']},
    'C-01':{content:['Your request','invitation to Star Pod Open Day'],syntax:['Subject:']},
    'C-02':{content:['Ms Leung'],syntax:['Dear']},
    'C-03':{content:['replica Space Capsule','underprivileged children','life-building experiences'],syntax:['Thank you for asking','and we are delighted that']},
    'C-04':{content:['fragile','stress fractures on its lower section'],syntax:['Regrettably','with indications of']},
    'C-05':{content:['extremely rare','difficult or impossible to replace'],syntax:['if damaged','would be']},
    'C-06':{content:['space exploration','VIP guests','Open Day on 25 April'],syntax:['However','as','would be delighted to']},
    'C-07':{content:['23–27 April','exclusive access to the Space Capsule'],syntax:['falls within','will give','only']},
    'C-08':{content:['meet and have lunch','Captain Trillion Choi'],syntax:['will also']},
    'C-09':{content:['sixth female Asian astronaut','Olympic gold medallist in gymnastics'],syntax:['was','and is also']},
    'C-10':{content:['valuable and memorable space experience'],syntax:['We hope','look forward to welcoming','Yours sincerely']}
  };
  const pedagogy = {
    'A-01':{
      structure:'Welcome + 逗號 + 讀者稱呼',
      formMeaning:'Welcome 直接向觀眾打招呼；後面的 young explorers 指明影片正在對孩子說話。這不是資料點，而是開場語氣。',
      contextEffect:'影片一開始先建立友善、冒險的氣氛，孩子會知道自己是被直接邀請參與的人。'
    },
    'A-02':{
      structure:'Imagine this: + 一個完整情境',
      formMeaning:'Imagine this: 叫觀眾先在腦中建立畫面；冒號後才放入真正情境。冒號後要能獨立讀成完整一句。',
      contextEffect:'先把孩子帶進「飛船墜落」的故事，再解釋任務，比直接列出活動資料更像影片旁白。'
    },
    'A-03':{
      structure:'For now + 現況；破折號補充數字；giving… 說明帶來的時間；before… 指出之後的變化',
      formMeaning:'For now 表示「目前如此，但之後會變」；giving you time to prepare 說明宜人天氣帶來甚麼機會；before 把準備時間和之後的極端季節連起來。',
      contextEffect:'先讓孩子知道現在安全，再預告危險將至；25°C 的比較令陌生星球溫度變得容易想像。'
    },
    'A-04':{
      structure:'Your mission is to + 行動；until + 終點',
      formMeaning:'Your mission is to 把活動目標說成一項任務；until 指明任務要持續到哪一刻，不是只「生存一段時間」。',
      contextEffect:'在介紹天氣前先說清勝利條件，孩子會知道所有季節資料都和「捱到救援」有關。'
    },
    'A-05':{
      structure:'so high that + 後果；producing + 再下一步後果',
      formMeaning:'so high that 把「溫度很高」和「海洋沸騰」連成因果；producing 再接上海洋沸騰所產生的蒸氣。兩層後果不能倒轉。',
      contextEffect:'一句按「高溫 → 海洋沸騰 → 蒸氣致命」排列，孩子可順着因果理解夏季危險。'
    },
    'A-06':{
      structure:'so low that + 後果',
      formMeaning:'so low that 表示低溫達到某程度，結果海洋完全結冰；that 後面放的是結果，不是另一個無關資料點。',
      contextEffect:'沿用夏季句子的 so…that 節奏，令冬夏危險形成清楚對照。'
    },
    'A-07':{
      structure:'較溫和的季節 + but + 真正考驗',
      formMeaning:'but 把兩面資料放在一起：春秋宜人，並不代表全年安全；重點在 but 後面的冬夏考驗。',
      contextEffect:'這句把四季資料收束成活動難度，避免觀眾誤以為 Tarkov 一直都很危險或一直都很舒適。'
    },
    'A-08':{
      structure:'You + will work + in groups of + 數字',
      formMeaning:'will work 說明已安排的活動方式；in groups of five 表示每組五人，不是總共有五人。',
      contextEffect:'在說明時間安排前先交代組別大小，孩子才能理解下一句的 each group 指誰。'
    },
    'A-09':{
      structure:'First + 第一時段；A further hour + will then be set aside + 第二用途',
      formMeaning:'First 標示第一步；will then be set aside 表示第二個一小時已預留作匯報。A further hour 是「另外一小時」，不是同一小時。',
      contextEffect:'把兩小時拆成「解難」和「匯報」兩段，觀眾可立即知道活動次序和每段用途。'
    },
    'A-10':{
      structure:'Are you ready to + 三個行動？Let the challenge begin!',
      formMeaning:'Are you ready to 用問題直接邀請觀眾投入；三個動詞共用 to。Let the challenge begin 是宣布開始，不是要求觀眾回答。',
      contextEffect:'用提問和短句結束介紹，語氣由解說轉成行動，適合兒童影片收尾。'
    },
    'B-01':{
      structure:'Report on + 事故名稱',
      formMeaning:'Report on 表示「關於某事故的報告」；on 後面放主題，不放完整句子。',
      contextEffect:'標題讓管理層一眼知道文件處理哪宗事故，毋須從第一段猜測。'
    },
    'B-02':{
      structure:'This report records + 三項報告範圍',
      formMeaning:'This report records 先說明文件會記錄甚麼；incident、cause 和 preventive measures 是同一層次的三項內容。',
      contextEffect:'開首先列出報告範圍，讀者可預期後文會依次交代事故、原因和預防措施。'
    },
    'B-03':{
      structure:'時間 + 人物 + became trapped + 位置／狀態 + 持續時間',
      formMeaning:'became trapped 表示 Rey 進入「受困」狀態；後面的 upside down 和 for about 30 seconds 分別回答怎樣受困、多久。',
      contextEffect:'報告先固定時間、人物、事故和時長，讓管理層可以核對紀錄，避免以情緒化敘述開場。'
    },
    'B-04':{
      structure:'subsequently + 後續症狀；As a precaution + 措施；where + 醫院結果',
      formMeaning:'subsequently 表示其後發生；As a precaution 說明送院是預防措施，不等於已證實重傷；where 把「沒有健康問題」接回醫院檢查。',
      contextEffect:'按「症狀 → 措施 → 檢查結果」排列，既不淡化事故，也不誇大醫療結果。'
    },
    'B-05':{
      structure:'評估 + identified + 故障 + as + 直接原因',
      formMeaning:'identified X as Y 表示評估把 X 判定為 Y；這裏把 motor failure 判定為 immediate fault。as 後面不是另一個故障。',
      contextEffect:'用工程評估作主語，把結論歸於資料來源，而不是由報告作者自行猜測。'
    },
    'B-06':{
      structure:'had entered + 較早發生的入水；had been caused + 更早的裂縫成因',
      formMeaning:'had entered 表示水滴在事故前已進入；had been caused 表示裂縫在入水前已由樹枝造成。兩個 had 幫助讀者倒推原因次序。',
      contextEffect:'由馬達故障向前追查至入水、裂縫、樹枝和暴風，形成可採取維修行動的原因鏈。'
    },
    'B-07':{
      structure:'問題 + should be sealed + 材料 + to stop + 目的',
      formMeaning:'should be sealed 提出應採取的修復；with a silicon sealant 說明用甚麼材料；to stop 說明修復目的。',
      contextEffect:'把建議、做法和預防目的一次交代，管理層可直接看出措施如何對應入水問題。'
    },
    'B-08':{
      structure:'第二個問題 + should also be cut back',
      formMeaning:'should also be cut back 表示這是另一項同樣需要執行的措施；also 把它接到封裂縫的第一項建議。',
      contextEffect:'第二項措施處理造成裂縫的樹枝，避免報告只修屋頂卻不處理源頭。'
    },
    'B-09':{
      structure:'Together + 總結；both + 問題一 + and + 問題二',
      formMeaning:'Together 表示要把兩項措施合起來看；both A and B 明確指出兩個問題都被處理，both 必須和 and 配對。',
      contextEffect:'報告最後把建議重新連回「入水位置」和「屋頂受損源頭」，讓結論完整而不重複整段資料。'
    },
    'C-01':{
      structure:'Subject: + 回覆事項 + and + 替代安排',
      formMeaning:'Subject: 後面用短語概括郵件；and 把「回覆借用要求」和「Open Day 邀請」兩件事並列。',
      contextEffect:'收件人在開信前已知道郵件不只拒絕要求，還提供另一個安排。'
    },
    'C-02':{
      structure:'Dear + 稱謂 + 姓氏',
      formMeaning:'Dear 是正式而自然的稱呼開頭；已知對方姓氏時用 Ms Leung，不需要寫全名或職位。',
      contextEffect:'具名稱呼表明這是針對 Ms Leung 來信的正式回覆，而不是一般公告。'
    },
    'C-03':{
      structure:'Thank you for asking + 要求；and we are delighted that + 正面回應',
      formMeaning:'Thank you for asking 先確認對方提出的要求；and we are delighted that 把對方的正面感受接到機構工作的肯定。兩者都不等於答應借出。',
      contextEffect:'先表示尊重和理解，再進入拒絕理由，可減少回覆顯得冷淡或只顧 Star Pod 的利益。'
    },
    'C-04':{
      structure:'Regrettably + 拒絕；with indications of + 可見證據',
      formMeaning:'Regrettably 表示遺憾，但拒絕仍然清楚；with indications of 引出脆弱的具體證據，即下方已有受壓裂紋跡象。',
      contextEffect:'先給決定，再給可核對的物件狀況；收件人知道拒絕不是隨意或針對慈善機構。'
    },
    'C-05':{
      structure:'物件特性；if damaged + 條件，would be + 後果',
      formMeaning:'if damaged 等於「如果它受損」；would be 表示在這個假設下會出現的替換困難，不是說太空艙已經損壞。',
      contextEffect:'第二個理由把「極罕有」和「難以替換」連起來，令拒絕理由更完整但不拖長。'
    },
    'C-06':{
      structure:'However + 轉向；as + 對方需要；would be delighted to + 正面邀請',
      formMeaning:'However 由拒絕轉到可行替代；as 在這裏表示「因為你們的計劃重視太空探索」；would be delighted to 用禮貌語氣提出真實邀請。',
      contextEffect:'拒絕後立即提供與對方目標相符的 VIP Open Day，讀者會把它看成有用的替代，而不是敷衍補償。'
    },
    'C-07':{
      structure:'This (= 25 April) + falls within + 日期範圍；安排 + will give + 對象 + access；only + 限定範圍',
      formMeaning:'falls within 表示「落在某個範圍之內」：25 April 在對方要求的 23–27 April 之內。will give 表示安排會提供甚麼；句尾 only 把承諾限於 Space Capsule，不包括其他設施。',
      contextEffect:'第一句證明替代日期配合原計劃；第二句清楚劃出 VIP 權益邊界，避免收件人以為可進入所有設施。'
    },
    'C-08':{
      structure:'They + will also + 行動一 + and + 行動二 + with + 嘉賓',
      formMeaning:'will also 表示在太空艙專享安排之外再加一項好處；meet and have lunch 是同一批孩子會做的兩個行動。',
      contextEffect:'把「見面」和「午膳」合成一句，突出 VIP 邀請的具體吸引力而不重複嘉賓姓名。'
    },
    'C-09':{
      structure:'She + was + 過去成就 + and is also + 現有身分',
      formMeaning:'was 引出她成為第六位亞洲女性太空人的已完成成就；and is also 加上她現在仍擁有的奧運金牌得主身分。',
      contextEffect:'兩項已核實資歷解釋為何與她見面值得期待，讓邀請的價值來自事實而非空泛稱讚。'
    },
    'C-10':{
      structure:'We hope + 預期好處；look forward to welcoming + 期待行動；Yours sincerely + 具名結語',
      formMeaning:'We hope 表示期望，不保證每個孩子一定有同樣感受；look forward to welcoming 中 to 後接 welcoming，不接 welcome；Yours sincerely 用於已知收件人姓名的正式結語。',
      contextEffect:'先以孩子可得到的體驗收束替代方案，再禮貌期待對方接受；結語和署名完成正式回覆格式。'
    }
  };
  for (const task of Object.values(tasks)) for (const modelUnit of task.units) {
    const ink = annotations[modelUnit.id] || {};
    const lesson = pedagogy[modelUnit.id];
    if (!lesson) throw new Error(`Missing Stage 5 pedagogy for ${modelUnit.id}`);
    modelUnit.structure = lesson.structure;
    modelUnit.formMeaning = lesson.formMeaning;
    modelUnit.contextEffect = lesson.contextEffect;
    modelUnit.contentPhrases = Object.freeze(ink.content || []);
    modelUnit.syntaxPhrases = Object.freeze(ink.syntax || []);
  }
  for (const task of Object.values(tasks)) task.canonicalText = task.layout
    .map(paragraph => paragraph.map(index => task.units[index].text).join(' '))
    .join('\n\n');

  window.EDMUND_2020_B2_STAGE5 = Object.freeze({
    version:'2020-b2-stage5-v1', stateSchema:1,
    storageKey:'edmund-paper3-2020-b2-stage5-v1',
    authority:Object.freeze({label:'2020 Full-Mark-Potential canonical set',source:'2020_B2_Length_Controlled_Full_Mark_Model_Essays_Congruence_Safe_2026-11-12.md',sha256:'ad9da56eeb98c22ef79448afb7a2d6cec3b215dcf8a096e11c91f716aca54e10'}),
    tasks:Object.freeze(tasks)
  });
})();
