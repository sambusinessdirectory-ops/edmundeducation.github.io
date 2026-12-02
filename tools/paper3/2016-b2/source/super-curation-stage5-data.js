(() => {
  'use strict';

  /*
   * 2016 B2 Stage 5 learner data — approved for local implementation review only.
   * Baseline commit: d434c49d800bb289b031609f696e857373128648
   * Evidence:
   * - 2016 models SHA-256 b7cf09c9ab726b2e74337a13e8d3906a4757c05fe99989a83f23067d0f8218f7
   * - Stage 3 data SHA-256 67905a02fb44d2d6005bac21998891cd73976748e5d015af734ace30659c9012
   * - Stage 4 data SHA-256 bcaff4c60c64c417875766a93bc6896542f7c8c4714c7bfc1ceb2800da6ada69
   * - TC sentence guide SHA-256 6d9b1b877d26cc89552bb92fa5a450539d4a566e5eb1a14ca99a6dafa0d614dd
   * - Golden Manual SHA-256 97907daeb84c7f59667f0ba6e08dcae70f7f4a16d0f460534d06646bbba0fbc6
   * Status: human-authored Stage 5 mapping; no claim of an official HKEAA model answer.
   */

  const ref = (stage, id) => Object.freeze({stage, id});
  const unit = (id, role, text, analysis) => Object.freeze({id, role, text, ...analysis});

  const tasks = {
    A: {
      taskNumber: 8,
      title: 'Email to Ms Ip Lai Ping',
      genre: '電郵回覆',
      audience: 'Ms Ip Lai Ping · Shun Yee Tak Village Hall',
      target: '約 120 字',
      page: 11,
      answerSelectors: ['[id="2016-b2-11-response"]', '[id="2016-b2-12-continuation"]'],
      taskIds: ['p1-task-a-qab-heading','p1-task-a-qab-instruction','p1-task-a-qab-word-limit'],
      modelTitle: 'Request to Borrow the Chang Yee Tak Plough',
      blocks: [
        {kind:'meta', label:'To', text:'Ms Ip Lai Ping'},
        {kind:'meta', label:'Subject', text:'Request to borrow the Chang Yee Tak Plough'},
        {kind:'paragraph', units:[unit('a-greeting','salutation','Dear Ms Ip,',{
          function:'以指定收件人的姓氏及稱謂開始正式電郵。', form:'Dear + title + surname。', effect:'禮貌而直接。', transfer:'Dear Mr/Ms + surname,', caution:'已知姓名，不用 Dear Sir/Madam。', structures:['Dear Ms Ip']
        })]},
        {kind:'paragraph', units:[
          unit('a-purpose','sentence','We wish to borrow the Chang Yee Tak Plough for our exhibition, Farming in the New Territories.',{
            function:'首句直接提出借用要求及展覽用途。', form:'wish to + 動詞表達正式意願；for 交代用途。', effect:'收件人立即知道要決定甚麼。', transfer:'We wish to [request] for [purpose].', caution:'借用仍待批准，不要寫成已借得。', keywords:['borrow the Chang Yee Tak Plough','Farming in the New Territories'], structures:['We wish to','for our exhibition'], sources:[ref('stage3','p3-cue-plough-exhibition'),ref('stage1','p1-task-a-email-reply-ms-ip')]
          }),
          unit('a-value','sentence','It is the only undamaged eighteenth-century wood-and-iron plough and is in almost perfect condition.',{
            function:'用年代、材質、未損壞及狀況說明展品價值。', form:'It is…and is… 以平行謂語整合兩組特徵。', effect:'理由具體可核對。', transfer:'It is the only [qualified object] and is [condition].', caution:'唯一性包括 undamaged 和 eighteenth-century 兩項限制。', keywords:['only undamaged eighteenth-century wood-and-iron plough','almost perfect condition'], structures:['It is','and is'], sources:[ref('stage3','p3-cue-plough-qualified-uniqueness')]
          })
        ]},
        {kind:'paragraph', units:[
          unit('a-safety','sentence','If you approve the loan, a glass cover will protect it, and all staff will be trained to handle valuable objects.',{
            function:'在批准條件下承諾展示保護及職員訓練。', form:'If 引導真實條件；兩個 will 結構並列措施。', effect:'不預設批准，同時具體回應安全顧慮。', transfer:'If you approve [request], [measure] will…, and [people] will….', caution:'不要加入已被否決的永久保安員。', keywords:['approve the loan','glass cover','all staff','trained'], structures:['If you approve','will protect','will be trained'], sources:[ref('stage4','p4-minutes-according-to-policy-a-glass-cover-must-be-placed-over-a9a1303'),ref('stage4','p4-minutes-it-was-also-confirmed-that-all-staff-would-be-trained-c61c5f7')]
          }),
          unit('a-insurance','sentence','The museum will insure it during transport and display.',{
            function:'承諾在運送及展示兩段期間投保。', form:'will insure 表明館方責任；during 合併兩個適用階段。', effect:'精簡回應損壞責任。', transfer:'The organisation will insure it during [phase] and [phase].', caution:'不要漏掉 transport 或 display。', keywords:['insure it','transport and display'], structures:['will insure','during'], sources:[ref('stage4','p4-manual-all-borrowed-items-must-be-insured-by-the-museum-a9f9f75'),ref('stage4','p4-manual-and-display-of-the-item-3214c66')]
          }),
          unit('a-transport','sentence','We will also pay all delivery and return costs and use experienced movers trained to handle borrowed objects.',{
            function:'同句交代來回費用及合資格搬運人員。', form:'will also pay…and use… 以平行動詞列出兩項承諾。', effect:'把手冊禁令正面改寫成對外安排。', transfer:'We will also pay [costs] and use [qualified people].', caution:'trained 修飾 movers；費用包括 delivery 和 return。', keywords:['delivery and return costs','experienced movers','trained to handle borrowed objects'], structures:['will also pay','and use'], sources:[ref('stage4','p4-manual-movers-with-no-experience-37c7489'),ref('stage4','p4-manual-or-who-are-not-trained-in-handling-borrowed-items-83472bb'),ref('stage4','p4-manual-must-not-be-hired-ceb47aa'),ref('stage4','p4-manual-costs-for-the-delivery-3b8e435'),ref('stage4','p4-manual-and-return-of-the-item-will-be-paid-for-by-eaf3789')]
          })
        ]},
        {kind:'paragraph', units:[unit('a-photo','sentence','May we also have permission to photograph the plough for use on our new museum posters?',{
          function:'正式提出拍照及海報用途的額外許可要求。', form:'May we…? 是禮貌請求；for use on… 表示用途。', effect:'讓 Ms Ip 可直接回覆批准與否。', transfer:'May we also have permission to [action] for [purpose]?', caution:'必須 ask permission，不能只寫館方想拍照。', keywords:['permission','photograph the plough','new museum posters'], structures:['May we also have permission to'], sources:[ref('stage1','p1-task-a-photo-and-poster-purpose'),ref('stage1','p1-task-a-ask-permission')]
        })]},
        {kind:'paragraph', units:[unit('a-close-request','sentence','We hope these arrangements reassure you and look forward to your reply.',{
          function:'以保障措施已交代完畢作禮貌收結。', form:'hope…and look forward to… 並列館方期望。', effect:'不宣稱已獲批准，並邀請回覆。', transfer:'We hope these arrangements [effect] and look forward to [response].', caution:'look forward to 後接名詞 reply。', structures:['We hope','and look forward to'], keywords:['arrangements reassure you','your reply']
        })]},
        {kind:'paragraph', units:[unit('a-signoff','signoff','Yours sincerely,\nIndy Wong',{
          function:'以已知姓名收件人的正式結語及署名完成電郵。', form:'Yours sincerely + 姓名。', effect:'格式完整。', transfer:'Yours sincerely, + name', caution:'已用 Dear Ms Ip，不用 Yours faithfully。', structures:['Yours sincerely']
        })]}
      ]
    },
    B: {
      taskNumber: 9,
      title: 'Wang Chung Traditional Farmhouse and Village',
      genre: '博物館網站介紹',
      audience: 'Museum website visitors',
      target: '約 150 字',
      page: 13,
      answerSelectors: ['[id="2016-b2-13-response"]', '[id="2016-b2-14-continuation"]'],
      taskIds: ['p1-task-b-qab-heading','p1-task-b-qab-instruction','p1-task-b-qab-word-limit'],
      modelTitle: 'Wang Chung Traditional Farmhouse and Village',
      blocks: [
        {kind:'paragraph', units:[
          unit('b-discovery','sentence','The Wang Chung farmhouse lay at the bottom of Wang Chung Reservoir until a historic fall in the water level revealed it.',{
            function:'交代農舍原來位置及被發現的直接條件。', form:'until 把長期狀態連到轉折事件；revealed 聚焦水位下降的結果。', effect:'開首具畫面且資料密度高。', transfer:'[Object] lay [place] until [change] revealed it.', caution:'資料只說 historic fall，沒有確切水位。', keywords:['bottom of Wang Chung Reservoir','historic fall','water level revealed it'], structures:['lay at','until'], sources:[ref('stage4','p4-whatsapp-reservoir-water-levels-at-historic-low-found-farmhouse-e04bee0'),ref('stage3','p3-cue-farmhouse-reservoir')]
          }),
          unit('b-rebuild','sentence','In 2015, it was carefully moved and rebuilt brick by brick inside the museum.',{
            function:'交代農舍由水塘底到館內展出的重建過程。', form:'In 2015 前置時間；was moved and rebuilt 為並列被動；brick by brick 說明方法。', effect:'說明館內展示的是逐磚重建的農舍。', transfer:'In [year], it was [action] and [action] [method] [place].', caution:'不要把 2015 寫成村落被淹年份。', keywords:['2015','moved','rebuilt brick by brick','inside the museum'], structures:['In 2015','was carefully moved and rebuilt'], sources:[ref('stage3','p3-cue-farmhouse-rebuilt')]
          }),
          unit('b-village','sentence','Its village had disappeared beneath the reservoir when it was constructed in 1990.',{
            function:'交代村落消失的原因及年份。', form:'past perfect had disappeared 表示這是較早背景；when 引出水塘興建時間。', effect:'補足 farmhouse 所屬村落的歷史。', transfer:'Its [place] had disappeared when [event] in [year].', caution:'it 指 reservoir，不是 farmhouse。', keywords:['village','disappeared beneath the reservoir','1990'], structures:['had disappeared','when'], sources:[ref('stage3','p3-cue-village-submerged')]
          })
        ]},
        {kind:'paragraph', units:[
          unit('b-community','sentence','The farmhouse recalls a distinctive farming community.',{
            function:'由農舍發現轉入村落文化特色。', form:'簡單句以 recalls 表達展品保存集體記憶。', effect:'作為下兩句農業與節慶資料的主題句。', transfer:'The [object] recalls a [description] community.', caution:'distinctive 是概括，必須由下文具體事實支持。', keywords:['distinctive farming community'], structures:['recalls']
          }),
          unit('b-rice-fields','sentence','Wang Chung\'s S-shaped fields produced luxury pearl rice that was sold across China.',{
            function:'同時寫出稻田形狀、珍珠米價值及銷售範圍。', form:'that was sold across China 是關係子句，修飾 pearl rice。', effect:'用一個完整事實呈現村落農業特色。', transfer:'[Place]\'s [feature] produced [product] that was [result].', caution:'全村農民都有售米，不要只歸於 Mrs Wang 父親。', keywords:['S-shaped fields','luxury pearl rice','sold across China'], structures:['produced','that was sold'], sources:[ref('stage4','p4-resident-interview-my-father-would-have-buyers-for-this-rice-from-all-6475849'),ref('stage4','p4-resident-interview-all-the-farmers-in-our-village-did-this-45c3bdc'),ref('stage4','p4-resident-interview-pearl-rice-was-not-cheap-it-was-a-luxury-even-e9ad666'),ref('stage4','p4-resident-interview-yes-the-s-shaped-fields-52d7bb5')]
          }),
          unit('b-festival','sentence','During the Pineapple Festival, villagers offered pineapples to the god of farming.',{
            function:'用核心儀式說明村落節慶特色。', form:'During 前置時間；主句採主語、動詞、受詞。', effect:'簡潔呈現文化實踐。', transfer:'During the [festival], residents [custom].', caution:'不可只寫有節日而省略供奉行動。', keywords:['Pineapple Festival','offered pineapples','god of farming'], structures:['During'], sources:[ref('stage3','p3-cue-pineapple-festival')]
          })
        ]},
        {kind:'paragraph', units:[
          unit('b-cupboard-intro','sentence','Inside the farmhouse stands a cupboard with a remarkable story.',{
            function:'由村落特色轉到題目指定的廚櫃故事。', form:'地方副詞 Inside the farmhouse 前置，觸發 stands a cupboard 倒裝。', effect:'營造導賞式開場並設懸念。', transfer:'Inside [place] stands [object] with [story].', caution:'這是導入，仍須交代故事內容。', keywords:['Inside the farmhouse','cupboard','remarkable story'], structures:['Inside the farmhouse stands']
          }),
          unit('b-flood','sentence','When Typhoon Ellen caused a flash flood in 1983, two young sisters climbed onto it and floated for two days before being rescued.',{
            function:'依時間線交代颱風、突發洪水、姐妹行動、生還時間及獲救。', form:'When 引出背景；climbed…and floated 平行；before being rescued 表示終點。', effect:'以一句完成故事主幹。', transfer:'When [event], [people] [action] and [action] for [duration] before being [result].', caution:'it 指 cupboard；不要把 miraculously 當作客觀原因。', keywords:['Typhoon Ellen','flash flood','1983','two young sisters','floated for two days','rescued'], structures:['When','and','before being rescued'], sources:[ref('stage4','p4-news-survey-after-their-home-had-been-struck-by-a-flash-flood-db72ba6'),ref('stage4','p4-news-survey-when-two-young-sisters-were-miraculously-found-alive-31d7d50'),ref('stage4','p4-news-survey-they-had-survived-for-two-days-on-the-wooden-cupboard-4f70005')]
          }),
          unit('b-prayer','sentence','While waiting for rescue, the sisters carved a prayer on its left door, asking Guanyin to save them.',{
            function:'補充等待期間、刻字位置、祈禱內容及對象。', form:'While waiting… 是縮減時間子句；asking… 補充 prayer 內容。', effect:'完成故事最具辨識度的細節並更正門側。', transfer:'While waiting for [event], [people] [action], asking [person] to [purpose].', caution:'必須寫 left door；right door 是被撤回的猜測。', keywords:['waiting for rescue','prayer','left door','Guanyin'], structures:['While waiting','asking Guanyin to save them'], sources:[ref('stage4','p4-resident-interview-a-prayer-a-prayer-to-guanyin-418b784'),ref('stage4','p4-resident-interview-no-she-told-me-it-was-the-left-e94f61f'),ref('stage4','p4-resident-interview-they-carved-it-when-they-were-waiting-to-be-rescued-b501dfa')]
          }),
          unit('b-invitation','sentence','Visit this reconstructed home to discover the village, its traditions and an extraordinary story of survival.',{
            function:'以網站行動呼籲收束全文。', form:'祈使句 Visit；to discover 表示參觀目的；三項受詞平行。', effect:'把歷史資料轉回面向公眾的邀請。', transfer:'Visit [place] to discover [feature], [feature] and [story].', caution:'不要加入未提供的開放時間或票價。', keywords:['reconstructed home','village','traditions','story of survival'], structures:['Visit','to discover']
          })
        ]}
      ]
    },
    C: {
      taskNumber: 10,
      title: 'Report to the Museum Board',
      genre: '正式報告主體',
      audience: 'Museum Board',
      target: '約 200 字',
      page: 15,
      answerSelectors: ['[id="2016-b2-15-response"]', '[id="2016-b2-16-continuation"]'],
      taskIds: ['p1-task-c-qab-heading','p1-task-c-qab-instruction','p1-task-c-qab-word-limit'],
      modelTitle: 'Problems and Recommendations',
      blocks: [
        {kind:'heading', units:[unit('c-smoking-heading','heading','Smoking in the Toilets',{
          function:'用問題作小標題，方便董事會按議題查閱。', form:'名詞片語小標題，不寫成完整句。', effect:'突出第一組問題及建議。', transfer:'[Problem] in/at [place]', caution:'題目只要求 main section，不必虛構報告日期或收件欄。'
        })]},
        {kind:'paragraph', units:[
          unit('c-smoking-problem','sentence','Visitors have been smoking in the toilets.',{
            function:'以現在完成進行式概括持續出現的問題。', form:'have been smoking 表示行為在近期反覆發生。', effect:'先給董事會清晰議題，再列事故證據。', transfer:'[People] have been [problem behaviour] in [place].', caution:'這是問題概括；下句才提供數量和日期。', keywords:['Visitors','smoking in the toilets'], structures:['have been smoking'], sources:[ref('stage4','p4-minutes-mr-howard-voiced-concerns-about-recent-problems-the-museum-has-ca53c40')]
          }),
          unit('c-smoking-incident','sentence','On 4 April, thirteen visitors were found smoking there.',{
            function:'用明確日期及人數提供事故證據。', form:'On 4 April 前置時間；were found smoking 是被動感官結構。', effect:'把 yesterday 轉成可供正式記錄的日期。', transfer:'On [date], [number] people were found [action] there.', caution:'會議在 5 April，yesterday 應換算為 4 April。', keywords:['4 April','thirteen visitors','smoking there'], structures:['On 4 April','were found smoking'], sources:[ref('stage4','p4-minutes-13-visitors-were-caught-smoking-in-the-toilets-at-different-7546716'),ref('stage4','p4-minutes-yesterday-c20e97e')]
          }),
          unit('c-smoking-effect','sentence','The smoke activated the fire alarm and the museum had to be evacuated.',{
            function:'交代吸煙造成的警報及疏散後果。', form:'and 連接因果鏈中的兩個結果；had to be evacuated 表示必要的被動行動。', effect:'顯示問題嚴重性。', transfer:'[Cause] activated [system] and [place] had to be [action].', caution:'因果已由會議確認，不是猜測。', keywords:['activated the fire alarm','museum had to be evacuated'], structures:['activated','and','had to be evacuated'], sources:[ref('stage4','p4-minutes-the-evacuation-of-the-building-yesterday-afternoon-0550b8d'),ref('stage4','p4-minutes-this-certainly-had-been-the-cause-of-the-fire-alarm-4100985')]
          }),
          unit('c-smoking-recommendation','sentence','We recommend installing a recorded no-smoking announcement that plays whenever the toilet door opens.',{
            function:'提出已獲接受、直接回應問題的措施。', form:'recommend + gerund；that plays 修飾 announcement；whenever 說明觸發條件。', effect:'措施具體且可執行。', transfer:'We recommend installing [measure] that [action] whenever [trigger].', caution:'必須把 Lara 的建議與 Dr Jones 的批准合讀。', keywords:['recorded no-smoking announcement','whenever the toilet door opens'], structures:['recommend installing','that plays','whenever'],
            sources:[ref('stage4','p4-whatsapp-when-the-person-opens-the-toilet-door-play-no-smoking-c1ad568'),ref('stage4','p4-whatsapp-i-like-it-yes-eaba539')]
          })
        ]},
        {kind:'heading', units:[unit('c-groups-heading','heading','School Groups',{
          function:'第二個小標題集中處理兒童安全、參觀支援及沉悶問題。', form:'簡短名詞片語，與其他小標題保持平行。', effect:'便於掃讀正式記錄。', transfer:'[Affected group]', caution:'不要把投訴者的責備語氣直接搬進報告。'
        })]},
        {kind:'paragraph', units:[
          unit('c-groups-problem','sentence','Some schoolchildren become bored, behave unsafely and receive too little supervision because there are not enough staff to help visiting groups.',{
            function:'把沉悶、不安全行為及監督不足歸納為同一人手問題。', form:'三個並列動詞 become、behave、receive；because 引出原因。', effect:'客觀整合投訴，不照搬責備語氣。', transfer:'Some [group] [problem], [problem] and [problem] because [cause].', caution:'不要寫博物館已承諾增加人數；後文只確認分工。', keywords:['become bored','behave unsafely','too little supervision','not enough staff'], structures:['become','behave','and receive','because'], sources:[ref('stage4','p4-oconnor-email-the-exhibits-are-too-boring-for-the-average-primary-school-0e9b4ef'),ref('stage4','p4-oconnor-email-don-t-you-think-there-should-be-more-museum-staff-16ef9c2')]
          }),
          unit('c-groups-incident','sentence','In one incident, a girl fell from the plastic ox and broke her arm.',{
            function:'用具體事故佐證安全與監督問題。', form:'In one incident 前置背景；fell…and broke 為平行過去式。', effect:'保留可核對證據並避免主觀歸咎。', transfer:'In one incident, [person] [action] and [result].', caution:'原文是 large plastic ox；模型保留核心物件和傷勢。', keywords:['girl','plastic ox','broke her arm'], structures:['In one incident','fell','and broke'], sources:[ref('stage4','p4-oconnor-email-when-a-girl-from-our-school-fell-off-your-large-075dd28'),ref('stage4','p4-oconnor-email-and-broke-her-arm-85c1171')]
          }),
          unit('c-groups-fulltime','sentence','Full-time staff should therefore accompany school groups throughout their visits and help teachers supervise pupils.',{
            function:'提出全職職員全程陪同及協助監督的安排。', form:'should therefore 表示由問題推出建議；accompany…and help 平行。', effect:'把籠統的 more staff 轉成明確責任。', transfer:'[Staff] should therefore [action] and help [people] [action].', caution:'只有全職職員可全程陪同。', keywords:['Full-time staff','accompany school groups','help teachers supervise pupils'], structures:['should therefore','and help'], sources:[ref('stage4','p4-minutes-but-pointed-out-that-only-full-time-staff-would-be-65e7983'),ref('stage4','p4-minutes-as-part-time-staff-may-finish-their-shift-before-the-487f630')]
          }),
          unit('c-groups-parttime','sentence','Part-time staff should also prepare worksheets so that pupils have a structured and engaging activity during their visit.',{
            function:'提出兼職職員製作工作紙的已確認分工及目的。', form:'should also 延續建議；so that 引出預期效果。', effect:'以結構化活動回應沉悶問題。', transfer:'[Staff] should also [action] so that [group] have [benefit].', caution:'不要寫兼職職員全程陪同。', keywords:['Part-time staff','prepare worksheets','structured and engaging activity'], structures:['should also','so that'], sources:[ref('stage4','p4-minutes-ms-gau-added-that-part-time-staff-could-help-by-d92e398')]
          })
        ]},
        {kind:'heading', units:[unit('c-signs-heading','heading','Museum Signs',{
          function:'第三個小標題集中處理指示牌問題。', form:'與前兩個小標題同樣使用名詞片語。', effect:'令三組問題／建議一目了然。', transfer:'[Place/Object] + [Issue]', caution:'survey 顯示數量足夠，不把標題寫成 Lack of Signs。'
        })]},
        {kind:'paragraph', units:[
          unit('c-signs-problem','sentence','Visitors sometimes become lost because the signs are difficult to notice and read.',{
            function:'概括指示牌可見度及可讀性造成的迷路問題。', form:'because 引出原因；difficult to notice and read 為平行不定式。', effect:'準確指出設計問題，不誤寫數量不足。', transfer:'[People] sometimes [problem] because [object] is difficult to [action] and [action].', caution:'survey 顯示數量普遍足夠。', keywords:['Visitors','become lost','difficult to notice and read'], structures:['because','difficult to notice and read'], sources:[ref('stage4','p4-oconnor-email-i-have-also-been-told-by-other-members-of-the-f0709dc')]
          }),
          unit('c-signs-incident','sentence','In one incident, a school group became lost and was found in the basement when the museum was closing.',{
            function:'用閉館時在地下室尋回學校團體的事故佐證。', form:'became lost and was found 由主動狀態轉被動發現；when 引出時間。', effect:'顯示導航問題的實際後果。', transfer:'In one incident, [group] [problem] and was found [place] when [event].', caution:'不要把事故寫成整晚失蹤。', keywords:['school group','lost','basement','museum was closing'], structures:['In one incident','and was found','when'], sources:[ref('stage4','p4-oconnor-email-one-group-of-our-teachers-and-students-found-themselves-lost-518dc02'),ref('stage4','p4-oconnor-email-at-closing-time-6b4ef25')]
          }),
          unit('c-signs-quantity','sentence','The visitor survey shows that the number of signs is generally satisfactory, so additional signs are unnecessary.',{
            function:'以調查主要結論排除增加指示牌的錯誤方向。', form:'that-clause 作 shows 的受詞；so 引出推論。', effect:'顯示建議由數據篩選而來。', transfer:'The survey shows that [finding], so [action] is unnecessary.', caution:'436 是滿意人數；不必在報告逐項抄 raw counts。', keywords:['visitor survey','number of signs','generally satisfactory','additional signs are unnecessary'], structures:['shows that','so'], sources:[ref('stage4','p4-news-survey-satisfactory-436-8e51d28')]
          }),
          unit('c-signs-recommendation','sentence','Instead, the lettering should be enlarged and the signs should use brighter, more eye-catching colours.',{
            function:'提出字體及顏色兩項有數據支持的改善。', form:'Instead 轉向正確方案；兩個 should 並列。', effect:'措施直接對應 too small 與 not eye-catching。', transfer:'Instead, [feature] should be [change] and [object] should use [change].', caution:'不要建議增加 signs。', keywords:['lettering should be enlarged','brighter','eye-catching colours'], structures:['Instead','should be enlarged','and','should use'], sources:[ref('stage4','p4-news-survey-too-small-344-77cf213'),ref('stage4','p4-news-survey-not-eye-catching-401-579bf6c')]
          }),
          unit('c-signs-effect','sentence','These changes would make directions easier to notice and read.',{
            function:'以預期效果收束指示牌建議。', form:'would make + object + comparative adjective + infinitives。', effect:'清楚連接措施與原問題。', transfer:'These changes would make [object] easier to [action] and [action].', caution:'這是合理預期效果，不要聲稱已實施。', keywords:['changes','directions easier to notice and read'], structures:['would make','easier to notice and read']
          })
        ]}
      ]
    }
  };

  for (const task of Object.values(tasks)) {
    task.units = Object.freeze(task.blocks.flatMap(block => block.units || []));
    task.blocks = Object.freeze(task.blocks.map(block => Object.freeze({...block, units:Object.freeze(block.units || [])})));
    Object.freeze(task.answerSelectors); Object.freeze(task.taskIds); Object.freeze(task);
  }

  window.EDMUND_2016_B2_CURATION_STAGE5 = Object.freeze({
    version: '2016-b2-super-curation-stage5-v3-unified-journey',
    schema: 3,
    architectureVersion: 'golden-manual-2025-b2-v8.2-stage5-unified-a-to-c-journey',
    storageKey: 'edmund-2016-b2-super-curation-stage5-v1',
    sourceStatus: 'local-review',
    tasks: Object.freeze(tasks)
  });
})();
