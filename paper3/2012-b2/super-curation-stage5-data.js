(() => {
  'use strict';

  const data = (evidenceId, label) => Object.freeze({
    kind:'data', id:`data:${evidenceId}`, evidenceId, label
  });
  const dataStep = (stepId, label) => Object.freeze({
    kind:'data-step', id:`data-step:${stepId}`, stepId, label
  });
  const podcast = (cueId, label) => Object.freeze({
    kind:'podcast', id:`podcast:${cueId}`, cueId, label
  });

  const taskBriefs = Object.freeze({
    A:Object.freeze({
      task:'A',taskNumber:8,genre:'Introduction for an online survey',audience:'Cultural Commons survey respondents',
      writer:'Nicky Leung · Cultural Commons',wordGuide:'around 150 words',printedPages:Object.freeze([1,2]),readerPages:Object.freeze([10,11]),readerPage:10,
      pageLabel:'Question-Answer Book p.1–2',draftFieldIds:Object.freeze(['2012-b2-10-response','2012-b2-11-continuation']),
      planningPrompt:'先用三欄整理：barrier／Hong Kong example／effect or feeling。只選 noise、lack of time、poor listening；完全排除 body language。',
      checklist:Object.freeze([
        '開頭清楚指出這是香港溝通障礙網上問卷。','準確定義 barrier，並解釋 communication barrier。',
        '只處理 noise、lack of time、poor listening。','每項障礙都有香港情境及 effect／feeling。',
        '沒有把 eye contact、arms 或 standing 寫進 Task 8。','資料經過轉述，沒有整段抄錄訪問或 podcast。',
        '語氣客觀、適合問卷引言，篇幅約 150 字。'
      ])
    }),
    B:Object.freeze({
      task:'B',taskNumber:9,genre:'Advice page for the Cultural Commons website',audience:'Cultural Commons website readers',
      writer:'Nicky Leung · Cultural Commons',wordGuide:'around 200 words',printedPages:Object.freeze([3,4]),readerPages:Object.freeze([12,13]),readerPage:12,
      pageLabel:'Question-Answer Book p.3–4',draftFieldIds:Object.freeze(['2012-b2-12-eyes','2012-b2-12-arms','2012-b2-13-standing']),
      planningPrompt:'按原卷三個固定欄目整理：Eye contact、Arms、Standing。每欄先寫 problem／possible meaning，再給可執行 advice。',
      checklist:Object.freeze([
        '保留原卷固定的 Eye contact、Arms、Standing 三個欄目。','每一欄都同時解釋 problem 並提出 advice。',
        'Eye contact 保留跨文化、may／at least 等限定。','Arms 的 43／40／17 百分比方向正確。',
        'Standing 清楚區分 hands on hips 的問題與 relaxed arms 的建議。','沒有把 body language 誤放到 Task 8。',
        '語氣直接但不武斷，篇幅約 200 字。'
      ])
    }),
    C:Object.freeze({
      task:'C',taskNumber:10,genre:'Newsletter article',audience:'Fairfax Secondary School newsletter readers during Multi-Cultural Awareness Week',
      writer:'Nicky Leung · Cultural Commons',wordGuide:'around 200 words',printedPages:Object.freeze([5,6]),readerPages:Object.freeze([14,15]),readerPage:14,
      pageLabel:'Question-Answer Book p.5–6',draftFieldIds:Object.freeze(['2012-b2-14-response','2012-b2-15-continuation']),
      planningPrompt:'只選統計中「大多數人認為有問題」的五項，逐項配對已確認的香港社區援助：住屋、入學、免費醫療、免費法律意見、兒童交友。',
      checklist:Object.freeze([
        '文章面向 Fairfax Secondary School newsletter 讀者，配合多元文化週。','五項困難都符合 majority rule，百分比方向正確。',
        '每項 problem 都配對一項已確認 help。','沒有把 MTR、觀光、本地食物或家鄉食物當作多數困難。',
        '沒有把仍在接洽的合作伙伴寫成已提供服務。','語氣關懷而具資訊性，資料經過轉述。',
        '篇幅約 200 字，沒有加入未提供的地址、日期或服務。'
      ])
    })
  });

  const models = Object.freeze({
    A:Object.freeze({
      authority:'Canonical full-marks-target model · 2012_B2_Full_Marks_Target_Model_Essays.md v1.0',
      title:'Task 8 · Introduction for an online survey',verifiedWordCount:145,
      paragraphs:Object.freeze([
        'This online survey explores barriers to communication in Hong Kong. A barrier stops something from happening; therefore, a communication barrier prevents people from exchanging or understanding messages effectively.',
        'The survey focuses on three barriers newcomers often mention: noise, lack of time and poor listening. On busy, noisy roads, phone callers may not understand each other and can miss important information. Such failures can make people angry, while research links noise-related communication problems to significantly higher stress.',
        "Hong Kong's fast pace may also leave people too little time to talk. When a shop assistant does not take time to answer questions, customers become frustrated, go elsewhere and the business loses custom. Finally, asking someone a question but interrupting and predicting the answer shows poor listening and may make the speaker feel unimportant or disrespected.",
        'Your responses will help us understand how these barriers affect everyday communication.'
      ])
    }),
    B:Object.freeze({
      authority:'Canonical full-marks-target model · 2012_B2_Full_Marks_Target_Model_Essays.md v1.0',
      title:'Task 9 · Advice page for the Cultural Commons website',verifiedWordCount:197,
      paragraphs:Object.freeze([
        'Body language can affect how others perceive us, but its effects change across contexts and cultures. Eye contact, in particular, carries different meanings across cultures. Prolonged eye contact can be read as a challenge or invitation to fight, genuine interest in what someone is saying, or even romantic interest. Because it has at least these three possible meanings, be aware of your own eye contact and adapt it to the culture and situation.',
        'Folding your arms can send conflicting messages. In a survey of over 1,000 people, 43% thought it showed listening or agreement, 40% read it as rejection or disagreement, and 17% were unsure. Since positive and negative readings were almost equally common, folded arms can easily confuse the person speaking. To avoid confusion, use a neutral position with your hands loosely clasped in front.',
        'How you stand during a presentation can significantly affect the impression you create; some candidates have even failed job interviews because of their posture. This makes posture important in both presentations and interviews. Avoid placing your hands on your hips, which can make you look over-confident or arrogant. Instead, relax your arms and let them hang naturally by your sides.'
      ]),
      headings:Object.freeze(['Eye contact','Arms','Standing'])
    }),
    C:Object.freeze({
      authority:'Canonical full-marks-target model · 2012_B2_Full_Marks_Target_Model_Essays.md v1.0',
      title:'Helping Newcomers Settle in Hong Kong',verifiedWordCount:189,
      paragraphs:Object.freeze([
        'Newcomers can face serious practical problems during their first week here, but the community offers useful support.',
        'Housing is one concern: 88% did not find it easy to secure a home. A commission-free estate-agent service can help newcomers find somewhere to live.',
        'Education is another: 83% found it difficult to locate a school. Parents may also struggle with long application forms because they lack written English or Chinese. Cultural Commons can help them complete Education Bureau forms.',
        'Finding free medical care was difficult for 90%. Four clinics near Mong Kok offer free sessions once a week.',
        'Free legal advice was also hard to find for 82%, and many cannot afford it. Two local lawyers therefore provide newcomers with pro-bono support through a community-based legal advice scheme.',
        'Finally, 87% said their children lacked opportunities to make friends. Cultural Commons runs an inclusive youth club for all children in Sham Shui Po, including those from other countries, and can introduce newcomers to local sports teams.',
        'These services show how local organisations and professionals can help newcomers settle in Hong Kong and connect with the community.'
      ])
    })
  });

  const units = [];
  const add = (task, id, kind, text, why, structure, keywords = [], structurePhrases = [], sources = [], paragraph = 0) => {
    units.push(Object.freeze({task,id,kind,text,why,structure,keywords:Object.freeze(keywords),
      structurePhrases:Object.freeze(structurePhrases),sources:Object.freeze(sources),paragraph,order:units.length}));
  };

  add('A','2012-writing-a-model-survey-purpose','sentence','This online survey explores barriers to communication in Hong Kong.',
    '首句直接交代問卷、主題和香港範圍，讓讀者立即知道作答目的。','This online survey explores… 是簡潔的目的句。',
    ['online survey','barriers to communication','Hong Kong'],['This online survey explores']);
  add('A','2012-writing-a-model-barrier-definition','sentence','A barrier stops something from happening; therefore, a communication barrier prevents people from exchanging or understanding messages effectively.',
    '先使用錄音提供的一般定義，再準確推演到 communication barrier；第二部分是受來源約束的解釋，不是另一項外來事實。','分號連接定義與應用；therefore 清楚標示推論。',
    ['A barrier stops something from happening','communication barrier prevents'],['therefore'],[
      podcast('p3-cue-barrier-definition','A barrier prevents communication; it stops something happening')
    ]);
  add('A','2012-writing-a-model-three-barriers','sentence','The survey focuses on three barriers newcomers often mention: noise, lack of time and poor listening.',
    '用總領句列出錄音確認的三項障礙，並以 newcomers often mention 避免宣稱它們只在香港出現。','冒號引出完整三項清單。',
    ['noise','lack of time','poor listening'],['focuses on three barriers'],[
      podcast('p3-cue-barriers-list','Not necessarily unique to Hong Kong: noise, time, people not listening')
    ],1);
  add('A','2012-writing-a-model-noise-call','sentence','On busy, noisy roads, phone callers may not understand each other and can miss important information.',
    '把 Nathan Road 個案概括成香港繁忙道路情境，保留 may，並把「聽不清楚」及重要來電兩條證據合併。','On… 前置情境；may not… and can… 並列兩個可能後果。',
    ['busy, noisy roads','may not understand','miss important information'],['On busy, noisy roads'],[
      data('2012-evidence-p7-newsletter-busy-road-call','Busy-road phone call could not be understood'),
      data('2012-evidence-p7-newsletter-interview-call-missed','Important job-interview call could not be caught')
    ],1);
  add('A','2012-writing-a-model-noise-effects','sentence','Such failures can make people angry, while research links noise-related communication problems to significantly higher stress.',
    '同時交代個人感受及研究支持的壓力影響；links 避免把研究誇大成對每個人的必然因果。','Such failures 回指前句；while 並列個人例子和研究層面的影響。',
    ['angry','research links','significantly higher stress'],['Such failures','while'],[
      podcast('p3-cue-noise-anger','Hong Kong can be noisy; inability to communicate can cause anger'),
      podcast('p3-cue-noise-stress','Research: noise significantly increases stress levels')
    ],1);
  add('A','2012-writing-a-model-time-barrier','sentence',"Hong Kong's fast pace may also leave people too little time to talk.",
    '用 newsletter 的 fast pace 概括第二項障礙，may 保留證據強度。','also 平順轉入第二項；may leave… 表達可能後果。',
    ["Hong Kong's fast pace",'too little time to talk'],['may also'],[
      data('2012-evidence-p7-newsletter-fast-pace-hurry','Hong Kong’s fast pace leaves people little time to talk')
    ],2);
  add('A','2012-writing-a-model-time-example','sentence','When a shop assistant does not take time to answer questions, customers become frustrated, go elsewhere and the business loses custom.',
    '將訪問中的店員例子壓縮成完整因果鏈：不回答 → 顧客沮喪 → 轉店 → 商戶失客。','When 引出條件；三個並列動詞呈現後果次序。',
    ['shop assistant','frustrated','go elsewhere','loses custom'],['When'],[
      data('2012-evidence-p7-newsletter-shop-assistant-no-time','Shop assistant would not take time to answer'),
      data('2012-evidence-p7-newsletter-frustrating','Customer felt frustrated'),
      data('2012-evidence-p7-newsletter-business-loses-custom','Business can lose custom')
    ],2);
  add('A','2012-writing-a-model-poor-listening','sentence','Finally, asking someone a question but interrupting and predicting the answer shows poor listening and may make the speaker feel unimportant or disrespected.',
    '第三項以 blog 行為和感受配對；disrespected 是對「what I had to say wasn’t important」的合理轉述，不是新的事件。','Finally 標示最後一項；but 對照問問題與不聆聽；may 限制影響強度。',
    ['interrupting','predicting the answer','poor listening','feel unimportant'],['Finally','but','may make'],[
      data('2012-evidence-p5-blog-interrupted-assumption','Listener interrupted and assumed the answer'),
      data('2012-evidence-p5-blog-felt-unimportant','Speaker felt their words were unimportant')
    ],2);
  add('A','2012-writing-a-model-response-purpose','sentence','Your responses will help us understand how these barriers affect everyday communication.',
    '結尾回到問卷讀者及回應用途，形成自然參與邀請，而不新增來源事實。','Your responses will help us… 是問卷引言常用的讀者導向收結。',
    ['Your responses','everyday communication'],['will help us understand'],[],3);

  add('B','2012-writing-b-model-eye-heading','heading','Eye contact','保留原卷固定欄目；不可把三部分合成沒有標題的一段。','名詞短語作 advice-page 小標題。',[],[]);
  add('B','2012-writing-b-model-body-language-context','sentence','Body language can affect how others perceive us, but its effects change across contexts and cultures.',
    '以研究總原則開首，同時保留 context 和 culture 的變化，避免把單一動作說成固定意思。','can 限制強度；but 引出重要限定。',
    ['affect how others perceive us','contexts and cultures'],['can affect','but'],[
      data('2012-evidence-p6-research-positive-negative-effects','Body language can have positive and negative effects across contexts and cultures')
    ],0);
  add('B','2012-writing-b-model-eye-culture','sentence','Eye contact, in particular, carries different meanings across cultures.',
    '把總原則收窄至 eye contact，回應錄音指出的跨國差異。','in particular 從 body language 聚焦一項。',
    ['Eye contact','different meanings across cultures'],['in particular'],[
      podcast('p3-cue-body-eye-varies','Eye contact varies most from country to country')
    ],0);
  add('B','2012-writing-b-model-eye-meanings','sentence','Prolonged eye contact can be read as a challenge or invitation to fight, genuine interest in what someone is saying, or even romantic interest.',
    '以中性語氣列出三種可能意思；can be read as 保留跨文化的不確定性。','三項並列；or even 引出差異最大的第三種意思。',
    ['challenge or invitation to fight','genuine interest','romantic interest'],['can be read as','or even'],[
      podcast('p3-cue-body-fight','In some countries, long eye contact may mean wanting to fight'),
      podcast('p3-cue-body-interest','Long eye contact may show genuine interest'),
      podcast('p3-cue-body-romantic','Long eye contact may show romantic interest')
    ],0);
  add('B','2012-writing-b-model-eye-advice','sentence','Because it has at least these three possible meanings, be aware of your own eye contact and adapt it to the culture and situation.',
    '由 problem 推到 advice；保留 at least、possible，並把 adapt to the situation 寫成可執行建議。','Because 引出理由；祈使句 be aware… and adapt… 給直接建議。',
    ['at least three possible meanings','be aware','adapt'],['Because','be aware','and adapt'],[
      podcast('p3-cue-body-long-eye-multiple','Long eye contact can have at least three meanings'),
      podcast('p3-cue-body-adapt','Be aware of your behaviour and adapt to the situation')
    ],0);
  add('B','2012-writing-b-model-arms-heading','heading','Arms','保留原卷第二個固定欄目。','單一名詞作清楚的小標題。',[],[],[],1);
  add('B','2012-writing-b-model-arms-conflict','sentence','Folding your arms can send conflicting messages.',
    '先概括圖表顯示的核心問題：同一姿勢有正、負及不確定解讀。','can send 避免把某一意思寫成必然。',
    ['Folding your arms','conflicting messages'],['can send'],[],1);
  add('B','2012-writing-b-model-arms-percentages','sentence','In a survey of over 1,000 people, 43% thought it showed listening or agreement, 40% read it as rejection or disagreement, and 17% were unsure.',
    '完整呈現樣本規模及三個百分比，並準確配對每一種解讀。','In a survey… 交代來源；三項平行列舉。',
    ['over 1,000 people','43%','40%','17%'],['In a survey','and'],[
      data('2012-evidence-p6-research-listening-agreeing-43','43%: listening and agreeing'),
      data('2012-evidence-p6-research-rejecting-disagreeing-40','40%: rejecting and disagreeing'),
      data('2012-evidence-p6-research-not-sure-17','17%: not sure')
    ],1);
  add('B','2012-writing-b-model-arms-confusion','sentence','Since positive and negative readings were almost equally common, folded arms can easily confuse the person speaking.',
    '43% 與 40% 接近，因而可作「容易混淆」的明示推論；不是聲稱所有人都誤解。','Since 引出以數據為基礎的原因；can 保留可能性。',
    ['positive and negative readings','almost equally common','confuse'],['Since','can'],[
      data('2012-evidence-p6-research-listening-agreeing-43','43% positive reading'),
      data('2012-evidence-p6-research-rejecting-disagreeing-40','40% negative reading')
    ],1);
  add('B','2012-writing-b-model-arms-advice','sentence','To avoid confusion, use a neutral position with your hands loosely clasped in front.',
    '把研究文章的明確 advice 寫成可執行動作，直接回應上一句的 confusion。','To avoid… 表目的；祈使句 use… 給出做法。',
    ['neutral position','hands loosely clasped in front'],['To avoid','use'],[
      data('2012-evidence-p6-research-neutral-position-advice','Use a neutral position with hands loosely clasped in front')
    ],1);
  add('B','2012-writing-b-model-standing-heading','heading','Standing','保留原卷第三個固定欄目。','動名詞作欄目標題，與原卷一致。',[],[],[],2);
  add('B','2012-writing-b-model-standing-impact','sentence','How you stand during a presentation can significantly affect the impression you create; some candidates have even failed job interviews because of their posture.',
    '把研究的一般影響及嚴重例子合併，說明 standing 為何值得注意。','How you stand 作名詞子句；分號連接一般影響和具體後果。',
    ['significantly affect','failed job interviews','posture'],['How you stand','can significantly','because of'],[
      data('2012-evidence-p6-research-standing-perception','Standing affects listeners’ perceptions'),
      data('2012-evidence-p6-research-standing-interview-failure','Candidates failed interviews because of standing posture')
    ],2);
  add('B','2012-writing-b-model-standing-importance','sentence','This makes posture important in both presentations and interviews.',
    '一句收束上一句兩個情境，不引入新事實。','This makes… 回指前句因果；both…and… 並列情境。',
    ['presentations and interviews'],['This makes','both'],[],2);
  add('B','2012-writing-b-model-standing-hands-hips','sentence','Avoid placing your hands on your hips, which can make you look over-confident or arrogant.',
    '以 blog 的 practice-run advice 指出具體問題姿勢及可能印象。','Avoid + -ing 給負面建議；which 引出後果。',
    ['hands on your hips','over-confident','arrogant'],['Avoid placing','which can'],[
      data('2012-evidence-p5-blog-hands-on-hips','Hands on hips can look over-confident or arrogant')
    ],2);
  add('B','2012-writing-b-model-standing-relax-arms','sentence','Instead, relax your arms and let them hang naturally by your sides.',
    '緊接錯誤姿勢給替代動作，保留原 blog 建議。','Instead 標示替代；兩個祈使動詞 relax／let 並列。',
    ['relax your arms','hang naturally by your sides'],['Instead','relax','and let'],[
      data('2012-evidence-p5-blog-relax-arms','Relax the arms and let them hang by the sides')
    ],2);

  add('C','2012-writing-c-model-title','heading','Helping Newcomers Settle in Hong Kong',
    '標題同時點出對象、支援目的和香港情境，適合學校 newsletter 的資訊文章。','Helping… 使用 -ing 形式呈現主題。',[],[]);
  add('C','2012-writing-c-model-introduction','sentence','Newcomers can face serious practical problems during their first week here, but the community offers useful support.',
    '引入同時交代 problem 與 help 的文章結構；first week 來自統計時間範圍，can 避免把困難套用到所有人。','but 建立 problem–help 對照。',
    ['practical problems','first week','community offers useful support'],['can face','but'],[
      podcast('p3-cue-newcomers-need-help','Some newcomers need help with practical difficulties'),
      dataStep('2012-data-p8-statistics-after-one-week','Newcomer responses after one week in Hong Kong')
    ],0);
  add('C','2012-writing-c-model-housing-problem','sentence','Housing is one concern: 88% did not find it easy to secure a home.',
    '把正面表述 Easy to find… 的 88% disagree 準確改寫成住房困難。','冒號引出數據證明。',
    ['Housing','88%','secure a home'],['one concern'],[
      data('2012-evidence-p8-statistics-housing-12-88','88% disagreed it was easy to find housing')
    ],1);
  add('C','2012-writing-c-model-housing-help','sentence','A commission-free estate-agent service can help newcomers find somewhere to live.',
    '用已確認的免佣地產代理服務配對住房困難；commission-free 不等於免費房屋。','can help… 表服務能力，不保證結果。',
    ['commission-free','estate-agent service','find somewhere to live'],['can help'],[
      data('2012-evidence-p8-news-commission-free-housing','Commission-free estate-agent housing service')
    ],1);
  add('C','2012-writing-c-model-school-problem','sentence','Education is another: 83% found it difficult to locate a school.',
    '第二組以統計選入找學校問題，準確轉換 83% disagree。','another 建立平行段落；冒號引出數據。',
    ['Education','83%','locate a school'],['is another'],[
      data('2012-evidence-p8-statistics-school-17-83','83% disagreed it was easy to find a school')
    ],2);
  add('C','2012-writing-c-model-school-forms','sentence','Parents may also struggle with long application forms because they lack written English or Chinese.',
    '錄音明確把入學拆成找校和填表兩個困難，並只說 some newcomers 缺乏中英文書寫能力；may 保留此限制。','may also 加第二個困難；because 給明示原因。',
    ['long application forms','written English or Chinese'],['may also','because'],[
      podcast('p3-cue-school-two-difficulties','Find a school and fill in the school application form'),
      podcast('p3-cue-school-written-skills','Some lack written English or Chinese for long forms')
    ],2);
  add('C','2012-writing-c-model-school-help','sentence','Cultural Commons can help them complete Education Bureau forms.',
    '以機構網頁的 form-filling service 精確配對申請表困難；不把服務擴寫成保證入學。','can help them complete… 表達具體但有限的支援。',
    ['Cultural Commons','Education Bureau forms'],['can help'],[
      data('2012-evidence-p9-web-form-filling','Cultural Commons Education Bureau form-filling service')
    ],2);
  add('C','2012-writing-c-model-medical-problem','sentence','Finding free medical care was difficult for 90%.',
    '保留 90% 的免費醫療困難，不把它誤寫成所有醫療服務都不存在。','Finding… 作主語；was difficult for… 準確轉述比例。',
    ['free medical care','90%'],['Finding'],[
      data('2012-evidence-p8-statistics-medical-10-90','90% disagreed it was easy to find free medical care')
    ],3);
  add('C','2012-writing-c-model-medical-help','sentence','Four clinics near Mong Kok offer free sessions once a week.',
    '配對 newsletter 的具體支援，保留 four、near Mong Kok、once a week 三個限制。','簡單現在式陳述已存在的服務。',
    ['Four clinics','Mong Kok','free sessions once a week'],[],[
      data('2012-evidence-p7-newsletter-four-free-clinics','Four clinics offer free care once a week')
    ],3);
  add('C','2012-writing-c-model-legal-problem','sentence','Free legal advice was also hard to find for 82%, and many cannot afford it.',
    '把統計問題與新聞明示的費用原因合併；many 不是 all。','also 承接下一組；and 連接難找與負擔不起。',
    ['Free legal advice','82%','cannot afford'],['also','and'],[
      data('2012-evidence-p8-statistics-legal-18-82','82% disagreed it was easy to find free legal advice'),
      data('2012-evidence-p8-news-cannot-afford-advice','Newcomers often cannot afford legal advice')
    ],4);
  add('C','2012-writing-c-model-legal-help','sentence','Two local lawyers therefore provide newcomers with pro-bono support through a community-based legal advice scheme.',
    '用已決定提供的 pro-bono scheme 配對法律困難；不加入仍在接洽但未確認的其他商界朋友。','therefore 清楚連接 problem 與 help。',
    ['Two local lawyers','pro-bono support','community-based legal advice scheme'],['therefore'],[
      data('2012-evidence-p8-news-lawyers-pro-bono','Local lawyers provide pro-bono help through a community scheme')
    ],4);
  add('C','2012-writing-c-model-friends-problem','sentence','Finally, 87% said their children lacked opportunities to make friends.',
    '最後一組保留兒童交友的 87% majority problem，沒有擴寫成所有 newcomer 都孤立。','Finally 標示最後一組；lacked opportunities 準確轉述否定方向。',
    ['87%','children','make friends'],['Finally'],[
      data('2012-evidence-p8-statistics-friends-13-87','87% disagreed children had opportunities to make friends')
    ],5);
  add('C','2012-writing-c-model-friends-help','sentence','Cultural Commons runs an inclusive youth club for all children in Sham Shui Po, including those from other countries, and can introduce newcomers to local sports teams.',
    '用兩項已確認服務配對交友問題：包容不同國家兒童的青年會，以及本地運動隊介紹。','including… 補充包容範圍；and 並列兩條支援途徑。',
    ['inclusive youth club','Sham Shui Po','other countries','local sports teams'],['including','and can'],[
      data('2012-evidence-p5-blog-youth-club','Cultural Commons youth club for children in Sham Shui Po'),
      data('2012-evidence-p9-web-sports-teams','Introductions to local sports teams')
    ],5);
  add('C','2012-writing-c-model-conclusion','sentence','These services show how local organisations and professionals can help newcomers settle in Hong Kong and connect with the community.',
    '結尾概括已列服務的共同作用，不再加入新機構或承諾。','These services 回指全文；help…settle…and connect… 平行收結。',
    ['local organisations and professionals','settle in Hong Kong','connect with the community'],['These services show how','and'],[],6);

  const preparation = Object.freeze(Object.fromEntries(Object.entries(taskBriefs).map(([task,brief]) => [task,Object.freeze([
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-contract`,task,kind:'preparation',title:`Task ${task} · 拆解任務合約`,quote:`${brief.writer} → ${brief.audience} · ${brief.genre} · ${brief.wordGuide}`,explanation:'先確認寫作者、讀者、文類、內容範圍和篇幅；這一步只重組已在 Stage 1 確認的要求。'}),
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-inventory`,task,kind:'inventory',title:`Task ${task} · 核對可用證據`,quote:'只使用已到達、已確認而且屬於本任務的證據。',explanation:'右側證據庫把 Stage 3 筆記和 Stage 4 可用內容分開列出；沒有到達的證據不會提前出現。'}),
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-plan`,task,kind:'planning',title:`Task ${task} · 建立內容骨架`,quote:brief.planningPrompt,explanation:'在原卷答題區上方的 planning notes 整理段落功能和 evidence ID；planning 不會自動當成最後答案。'}),
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-draft`,task,kind:'drafting',title:`Task ${task} · 先寫自己的初稿`,quote:'Independent draft first · model remains hidden',explanation:'先在原生 Question-Answer Book 答題欄寫作。系統會保存你的文字，但不會用範文覆寫或自動提交。'}),
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-checklist`,task,kind:'checklist',title:`Task ${task} · 用任務清單校對`,quote:brief.checklist.join(' · '),explanation:'逐項檢查內容、證據強度、語氣、格式和篇幅。清單只協助校對，不改動草稿。'}),
    Object.freeze({id:`2012-writing-${task.toLowerCase()}-model-gate`,task,kind:'model-gate',title:`Task ${task} · 準備開啟基準範文`,quote:'Compare only after drafting · early reveal needs an explicit warning',explanation:'範文是 2012 canonical full-marks-target model，不是官方唯一答案。若草稿仍空白，系統會先警告，再由你明確選擇是否提早查看。'})
  ])])));

  const ids = new Set();
  for (const unit of units) {
    if (ids.has(unit.id)) throw new Error(`Duplicate 2012 Stage 5 model unit ID: ${unit.id}`);
    ids.add(unit.id);
  }

  window.EDMUND_2012_B2_STAGE5 = Object.freeze({
    version:'2012-b2-part5-v1',sequenceVersion:1,storageKey:'edmund-paper3-2012-b2-super-curation-v1',
    modelSource:Object.freeze({
      path:'/Users/sammak/Desktop/Paper 3 Factline Analysis - final list (V1)/2012_B2_Full_Marks_Target_Model_Essays.md',
      version:'1.0',date:'13 November 2026',status:'Canonical models for deterministic congruence audit',
      qualification:'Full-marks-target describes the design objective; it is not a guarantee of an examiner’s holistic score.'
    }),
    taskBriefs,models,preparation,units:Object.freeze(units),
    finalStep:Object.freeze({
      id:'2012-writing-stage5-complete',kind:'complete',task:null,title:'完成 Stage 5 寫作審核',
      quote:'Three independent drafts · three canonical models · sentence-level source tracing complete',
      explanation:'Stage 5 已完成。系統不會自動提交任何文字；只可由學生明確按下提交控制，把自己的答題欄內容送到 Writing Submission。'
    })
  });
})();
