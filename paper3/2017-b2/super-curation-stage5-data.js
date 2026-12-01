(() => {
  'use strict';

  const unit = (id,text,guide,evidence=[],paragraph=1,kind='sentence') => Object.freeze({
    id,text,paragraph,kind,evidence:Object.freeze(evidence),guide:Object.freeze(guide)
  });
  const content = (id,purpose,evidence,modelUnit,options={}) => Object.freeze({
    id,purpose,evidence:Object.freeze(evidence),modelUnit,
    mandatory:options.mandatory !== false,
    location:options.location || '',
    risk:options.risk || '',
    doNotCopy:options.doNotCopy || '',
    confirmed:options.confirmed !== false,
    replacesEarlier:options.replacesEarlier === true,
    paraphrase:options.paraphrase !== false
  });
  const teach = (purpose,pattern,formMeaning,context,effect) => Object.freeze({
    purpose,pattern,formMeaning,context,effect
  });

  const tasks = {
    A:Object.freeze({
      task:'A',taskNumber:8,title:'Summary of Opinions on the Initial Concept Plan',shortTitle:'Concept-plan summary',
      writer:'Gehry Zhang',role:'Dragon Peak Properties employee reporting to Norman Kwok',
      reader:'Norman Kwok, for the follow-up meeting with Manu Architects',
      purpose:'Summarise which proposed features staff want to keep or remove and how the retained features should be developed.',
      genre:'Internal meeting summary',tone:'Concise, neutral and professionally evaluative',length:'around 220 words',
      exactTask:'Write a summary of the opinions on the initial concept plan for the Golden Flower Adventure Mall using information from the B2 Data File and your notes. Write around 220 words.',
      sourceRequirements:'B2 Data File pp. 5–9 and the verified Golden Flower Adventure Mall listening notes',
      evidenceCategories:Object.freeze(['keep/remove decisions','development proposals','engineering feasibility','risk and final correction']),
      structure:'Decision overview → lake/pool/ziplines → ship/abseiling → corrected waterfall height and risk',
      openingRequirements:'Begin directly with the principal keep/remove decisions; no email greeting.',
      closingRequirements:'Finish with the final engineering correction and its reason; no sign-off.',
      formattingRequirements:'A clear summary title and coherent paragraphs; no salutation, subject line or signature.',
      prohibitedContent:Object.freeze(['Jade Islands information','Golden Flower Island conservation measures','the rejected castle','40 metres as the final waterfall height','unsupported claims that every suggestion has already been approved']),
      commonErrors:Object.freeze(['listing emails instead of synthesising opinions','omitting how features should be developed','keeping shops on the ship','placing abseiling in falling water','using the UK 45-metre height as the recommendation']),
      submissionTarget:'2017 Paper 3 B2 Task 8 / writing topic paper3-2017-b2-task-8',
      nativeFields:Object.freeze(['2017-b2-12-response','2017-b2-13-continuation']),
      model:Object.freeze({
        authority:'teacher-created-draft',title:'Summary of Opinions on the Initial Concept Plan',wordCount:211,
        units:Object.freeze([
          unit('A-P1',"The waterfall, lake and sailing ship should be retained as the mall's key attractions. The castle, however, should be removed because it conflicts with the jungle theme. Based on its previous experience, the engineering team has confirmed that all the proposed features and staff suggestions are practical.",{
            purpose:'先交代整體取捨，讓會議讀者立即掌握保留、刪除及可行性。',taskRelation:'直接回應 keep / not keep，並把工程團隊的可行性判斷放在總覽。',position:'開首總覽段。',tone:'用 should be retained / removed 表達建議，不假稱建築已完成。',paraphrase:'把 Mari、Ripple 及 Alison 的意見綜合成一段，沒有逐封電郵照抄。',language:'The castle, however, should be removed：however 在同一段內標示正反取捨；被動語態把焦點放在設施決定。',transfer:'X should be retained; Y, however, should be removed because…',limits:'should 表示建議；不能改成 has been removed。',mistake:'避免只列正面設施而漏掉城堡及刪除理由。',alternative:'可先寫城堡，再列保留項目；只要邏輯清楚亦合理。'},[
            '2017-fact-088-the-waterfall-the-ship-and-the-lake-yes-all-great-ideas-an','2017-fact-089-tell-them-to-drop-the-castle','2017-fact-101-since-when-are-there-castles-in-a-jungle','2017-fact-126-from-our-team-s-perspective-all-the-features-proposed-in-m'
          ]),
          unit('A-P2',"The lake should be converted into an aquarium, with a swimming pool beside it. Glass walls should separate the two so that swimmers can enjoy seeing the sea creatures next to them. The pool should also extend beneath the waterfall to maximise excitement. Installing ziplines above it would make fuller use of the mall's central area while reinforcing the jungle-adventure theme.",{
            purpose:'把互相依賴的湖、水族館、泳池、瀑布及滑索安排組成一個發展方案。',taskRelation:'回應 how to develop the features，而非只列設施名稱。',position:'第一個發展細節段。',tone:'should / would 保留建議狀態，適合內部會議摘要。',paraphrase:'把 Skype 對話、Mari 電郵和原概念圖合併為清楚空間關係。',language:'with a swimming pool beside it 交代位置；so that 表目的；while reinforcing… 表同時產生的設計效果。',transfer:'X should be…, with Y beside it, so that…',limits:'Glass walls 來自 Ripple 的推測；寫作時宜視為建議安排，不可說已落實。',mistake:'不要把泳池與水族館寫成同一池，也不要省略滑索與主題／中央空間的理由。',alternative:'可把滑索獨立成一句，避免句子過長。'},[
            '2017-fact-102-personally-i-d-go-for-making-the-lake-an-aquarium','2017-fact-090-suggest-including-a-swimming-pool-in-the-mall-design','2017-fact-144-well-they-didn-t-only-have-a-swimming-pool-in-this-mall-th','2017-fact-147-so-swimmers-can-swim-next-to-the-sea-animals-in-the-aquari','2017-fact-150-i-presume-they-were-separated-by-glass-walls','2017-fact-159-and-i-was-thinking-put-the-swimming-pool-under-the-waterfa','2017-fact-162-it-would-certainly-maximize-the-excitement-factor','2017-fact-091-including-ziplines-over-the-swimming-pool','2017-fact-244-to-maximize-the-potential-activities-within-the-central-ar','2017-fact-092-in-keeping-with-the-overall-jungle-adventure-theme'
          ]),
          unit('A-P3',"The sailing ship should contain restaurants but no shops, as it cannot accommodate both. Beside the waterfall, visitors could be offered abseiling along its sides, rather than in the falling water itself.",{
            purpose:'用兩句完成帆船取捨及瀑布游繩的安全位置。',taskRelation:'同時交代 remove shops、保留 restaurants，以及 abseiling 的可行修改。',position:'第二個發展細節段。',tone:'could be offered 保留建議語氣；rather than 清楚排除不安全版本。',paraphrase:'把口語問句及感嘆號改成簡潔專業陳述。',language:'as 引出空間限制；rather than 對照可行與不可行位置。',transfer:'X should contain A but no B, as… / …along…, rather than…',limits:'資料只說不能同時容納 shops 和 restaurants；不要另作容量數字。',mistake:'不要寫成取消帆船，亦不要說在瀑布水流中游繩。',alternative:'可把 ship 和 abseiling 分成兩個短段。'},[
            '2017-fact-103-plus-the-sailing-ship-can-t-really-fit-both-restaurants-an','2017-fact-104-so-i-d-say-take-out-the-shops','2017-fact-109-obviously-we-could-never-have-the-general-public-abseiling','2017-fact-110-it-would-have-to-be-on-the-sides'
          ]),
          unit('A-P4',"Finally, the proposed waterfall should be reduced from 40 metres to 30 metres. At a similar centre in the UK, a 45-metre waterfall created indoor clouds, which interfered with the electricity supply and caused a power failure. After it was lowered to 30 metres, clouds no longer formed and no similar problems occurred. Adopting the same height here should therefore prevent this risk while preserving the waterfall as a major attraction.",{
            purpose:'以最新工程證據修正原方案，完整解釋高度、風險、修正及結果。',taskRelation:'保留瀑布，但把 40 米原方案改成有先例支持的 30 米。',position:'結尾風險控制段。',tone:'should therefore 把建議建立在證據上，不作絕對保證。',paraphrase:'整合錄音因果鏈與 Alison 較新的工程回覆。',language:'After it was lowered… 表時間及被動改動；which… 串連雲霧與供電；therefore 標示推論。',transfer:'After X was changed to Y, Z no longer occurred; therefore…',limits:'英國原瀑布是 45 米；本港原方案是 40 米。兩個數字不可混淆。',mistake:'不要把「汲取教訓」當成具體工程方法，也不要保留 40 米作最終建議。',alternative:'可先寫英國先例，再在段尾提出 30 米建議。'},[
            '2017-fact-074-40-metres-beside-the-waterfall','2017-cue-mall-uk-clouds-power-failure','2017-fact-123-substantial-reconstruction-work-was-carried-out-reducing-t','2017-fact-124-at-that-height-the-clouds-did-not-form-as-they-had-previou','2017-fact-125-since-the-reopening-of-the-centre-no-similar-problems-have'
          ])
        ])
      }),
      content:Object.freeze([
        content('2017-A-KEEP','保留 waterfall、lake、sailing ship',['2017-fact-088-the-waterfall-the-ship-and-the-lake-yes-all-great-ideas-an'],'A-P1',{location:'opening overview'}),
        content('2017-A-CASTLE','刪除 castle，因與 jungle theme 不合',['2017-fact-089-tell-them-to-drop-the-castle','2017-fact-101-since-when-are-there-castles-in-a-jungle'],'A-P1',{location:'opening overview',replacesEarlier:true}),
        content('2017-A-PRACTICAL','工程團隊確認方案及建議可行',['2017-fact-126-from-our-team-s-perspective-all-the-features-proposed-in-m'],'A-P1',{location:'opening overview',risk:'不要改寫成全部已批准'}),
        content('2017-A-LAKE','湖改作水族館',['2017-fact-102-personally-i-d-go-for-making-the-lake-an-aquarium'],'A-P2',{location:'development section'}),
        content('2017-A-POOL','水族館旁設泳池，以玻璃分隔',['2017-fact-090-suggest-including-a-swimming-pool-in-the-mall-design','2017-fact-144-well-they-didn-t-only-have-a-swimming-pool-in-this-mall-th','2017-fact-147-so-swimmers-can-swim-next-to-the-sea-animals-in-the-aquari','2017-fact-150-i-presume-they-were-separated-by-glass-walls'],'A-P2',{location:'development section',risk:'glass walls 原文帶推測語氣'}),
        content('2017-A-POOL-WATERFALL','泳池延伸至瀑布下方以增加刺激感',['2017-fact-159-and-i-was-thinking-put-the-swimming-pool-under-the-waterfa','2017-fact-162-it-would-certainly-maximize-the-excitement-factor'],'A-P2',{location:'development section'}),
        content('2017-A-ZIPLINES','泳池上方設滑索，善用中央位置並配合主題',['2017-fact-091-including-ziplines-over-the-swimming-pool','2017-fact-244-to-maximize-the-potential-activities-within-the-central-ar','2017-fact-092-in-keeping-with-the-overall-jungle-adventure-theme'],'A-P2',{location:'development section'}),
        content('2017-A-SHIP','帆船保留餐廳、取消商店',['2017-fact-103-plus-the-sailing-ship-can-t-really-fit-both-restaurants-an','2017-fact-104-so-i-d-say-take-out-the-shops'],'A-P3',{location:'development section',replacesEarlier:true}),
        content('2017-A-ABSEILING','只在瀑布兩旁游繩，不在水流中',['2017-fact-109-obviously-we-could-never-have-the-general-public-abseiling','2017-fact-110-it-would-have-to-be-on-the-sides'],'A-P3',{location:'development section'}),
        content('2017-A-WATERFALL-RISK','英國 45 米瀑布造成雲霧、干擾供電及停電',['2017-cue-mall-uk-clouds-power-failure'],'A-P4',{location:'final risk section'}),
        content('2017-A-WATERFALL-FINAL','本港原 40 米方案改為 30 米；英國降至 30 米後問題沒有重現',['2017-fact-074-40-metres-beside-the-waterfall','2017-fact-123-substantial-reconstruction-work-was-carried-out-reducing-t','2017-fact-124-at-that-height-the-clouds-did-not-form-as-they-had-previou','2017-fact-125-since-the-reopening-of-the-centre-no-similar-problems-have'],'A-P4',{location:'final recommendation',replacesEarlier:true,risk:'切勿混淆本港 40 米與英國 45 米'})
      ]),
      checks:Object.freeze({
        content:Object.freeze(['三項保留設施及城堡刪除均有交代','湖／水族館／泳池／滑索的發展關係清楚','帆船只留餐廳；游繩只在瀑布兩旁','最後建議是 30 米，並準確解釋英國先例']),
        genre:Object.freeze(['以摘要直接開首，沒有電郵稱呼或署名','語氣專業而中立，整合意見而非逐封重述','建議與已發生事實的時態／情態分明','篇幅接近 220 字，段落按決定與發展組織'])
      })
    }),

    B:Object.freeze({
      task:'B',taskNumber:9,title:"Dragon Peak's Commitment to the Environment in Hong Kong",shortTitle:'Website overview',
      writer:'Gehry Zhang writing on behalf of DPP',role:'DPP employee preparing public company copy',
      reader:'General visitors to DPP’s public webpage',purpose:'Reassure the public with accurate evidence of DPP’s Hong Kong environmental achievements and Golden Flower Island conservation measures.',
      genre:'Public website overview',tone:'Positive, informative and evidence-led without overclaiming',length:'around 150 words',
      exactTask:'Write an overview of what DPP has done in Hong Kong to protect the environment using information from the B2 Data File and your notes. Write around 150 words.',
      sourceRequirements:'B2 Data File pp. 4 and 10 plus the verified Golden Flower Island listening notes',
      evidenceCategories:Object.freeze(['recent achievements','species significance','final conservation commitments']),
      structure:'Hong Kong achievements → why the species matter → final island-protection measures',
      openingRequirements:'Open with measurable Hong Kong achievements under the supplied webpage heading.',
      closingRequirements:'End with the final measures and their protective purpose; no sign-off.',
      formattingRequirements:'Use the supplied webpage section title and short public-facing paragraphs.',
      prohibitedContent:Object.freeze(['Jade Islands facts or problems','the superseded 50% proposal','vegetable wall','underground roads','Australian donation as a Hong Kong achievement','unsupported claims that all development is prohibited']),
      commonErrors:Object.freeze(['using 50% instead of the final 70%','describing vegetation as vegetables','omitting the wall location or purpose','confusing walking paths with underground transport','turning a company commitment into an already-completed result']),
      submissionTarget:'2017 Paper 3 B2 Task 9 / writing topic paper3-2017-b2-task-9',
      nativeFields:Object.freeze(['2017-b2-14-response','2017-b2-15-continuation']),
      model:Object.freeze({
        authority:'teacher-created-draft',title:"Dragon Peak's Commitment to the Environment in Hong Kong",wordCount:145,
        units:Object.freeze([
          unit('B-P1',"DPP has substantially increased its spending on green construction since 2000. By 2015, it was the largest spender among Hong Kong's three biggest developers shown. Our Forest of Dreams Estate also won first prize in the 2016 Greenest Housing Development Awards.",{
            purpose:'先用可量度趨勢及獎項建立「recent achievements」。',taskRelation:'直接完成網站概述的第一項指定內容。',position:'開首成就段。',tone:'substantially / largest / first prize 均有圖表或獎項支持，不只自我標榜。',paraphrase:'把圖表趨勢和獎項框合併為三句公共資訊。',language:'By 2015 建立截止時間；also 加入第二類成就。',transfer:'Since + year / By + year 可用來準確概括趨勢。',limits:'圖表只比較所示三間大型發展商；不可擴大成全港所有公司。',mistake:'不要把澳洲捐款當成香港成就。',alternative:'可先寫獎項，再寫長期開支趨勢。'},[
            '2017-fact-178-dragon-peak-s-spending-increased-sharply-since-2000','2017-fact-177-dragon-peak-is-the-highest-spender-by-2015','2017-fact-171-greenest-housing-development-awards-2016','2017-fact-172-1st-prize-forest-of-dreams-estate-dragon-peak-properties'
          ]),
          unit('B-P2',"Golden Flower Island is now the only home of the rare Splash of Gold Orchid. It also supports one of the few South China populations of the Golden Dragon Tail Butterfly, the only species known to pollinate the orchid in South China.",{
            purpose:'解釋保育措施所保護的物種及兩者關係。',taskRelation:'為 orchids and butterflies 的保育需要建立事實背景。',position:'成就與措施之間的物種段。',tone:'用 only / one of the few 精確區分唯一棲息地與華南少數分布。',paraphrase:'把參考書的多句背景壓縮為兩句，不搬入媒體憂慮。',language:'the only species known to… 是同位／後置說明，準確限定蝴蝶的授粉角色。',transfer:'X is the only…; Y is one of the few…, and is the only…to…',limits:'資料只說在華南已知唯一授粉物種，不可說全球唯一。',mistake:'不要把「亞洲常見」寫成島上不需保護。',alternative:'可先介紹蝴蝶，再說蘭花唯一棲息地。'},[
            '2017-fact-059-this-rare-and-beautiful-plant-can-now-only-be-found-on-gol','2017-fact-057-but-exists-in-only-a-very-few-areas-of-south-china','2017-fact-058-the-only-known-species-in-south-china-that-pollinates-the-'
          ]),
          unit('B-P3',"Following advice from environmental consultants, we have committed to preserving 70% of the island as a nature park of special scientific interest. There will be walking paths but no roads or vehicles. A natural wall of trees and other plants will also be built between the mall and the park, blocking noise and light pollution so that the butterflies are not disturbed.",{
            purpose:'集中交代三項最後保育承諾及其作用。',taskRelation:'完成 what we are doing to protect the orchids and butterflies。',position:'結尾措施段。',tone:'have committed / will be built 表達已作承諾但工程仍屬將來。',paraphrase:'把錄音中的更正、笑話和問答移除，只保留最終決定。',language:'Following advice… 交代依據；but 對照步行徑與車路；so that 明示保護目的。',transfer:'Following advice from…, we have committed to… / …so that…',limits:'50% 已被 70% 取代；area of special scientific interest 來自書摘背景，不能寫成 DPP 已重新劃定法定地位。',mistake:'不要寫 vegetable wall，也不要寫地下道路。',alternative:'可把自然公園、交通及植被牆分成三句或三個短段。'},[
            '2017-fact-391-employed-a-firm-of-environmental-consultants','2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park','2017-fact-420-just-beautiful-paths-to-walk-on','2017-fact-419-no-buses-no-cars-no-trains','2017-fact-403-put-up-a-wall-of-vegetation','2017-fact-412-between-the-shopping-mall-and-the-nature-park','2017-fact-408-keep-out-noise-and-light-pollution','2017-fact-413-so-that-the-butterflies-are-not-disturbed'
          ])
        ])
      }),
      content:Object.freeze([
        content('2017-B-SPENDING','2000 年後綠色建築開支持續上升；2015 年在圖示三間公司中最高',['2017-fact-178-dragon-peak-s-spending-increased-sharply-since-2000','2017-fact-177-dragon-peak-is-the-highest-spender-by-2015'],'B-P1',{location:'achievements',risk:'只限圖表所示三間發展商'}),
        content('2017-B-AWARD','Forest of Dreams Estate 獲 2016 Greenest Housing Development Awards 第一名',['2017-fact-171-greenest-housing-development-awards-2016','2017-fact-172-1st-prize-forest-of-dreams-estate-dragon-peak-properties'],'B-P1',{location:'achievements'}),
        content('2017-B-ORCHID','Splash of Gold Orchid 現只見於 Golden Flower Island',['2017-fact-059-this-rare-and-beautiful-plant-can-now-only-be-found-on-gol'],'B-P2',{location:'species significance'}),
        content('2017-B-BUTTERFLY','Golden Dragon Tail Butterfly 在華南分布極少，且是已知唯一替該蘭花授粉的華南物種',['2017-fact-057-but-exists-in-only-a-very-few-areas-of-south-china','2017-fact-058-the-only-known-species-in-south-china-that-pollinates-the-'],'B-P2',{location:'species significance',risk:'不是全球唯一授粉物種'}),
        content('2017-B-CONSULTANTS','聘請環境顧問並跟從建議',['2017-fact-391-employed-a-firm-of-environmental-consultants'],'B-P3',{location:'measures'}),
        content('2017-B-SEVENTY','最後承諾保留 70% 作自然公園；50% 已被取代',['2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park'],'B-P3',{location:'measures',replacesEarlier:true}),
        content('2017-B-PATHS','不設車輛或道路，只設步行徑',['2017-fact-419-no-buses-no-cars-no-trains','2017-fact-420-just-beautiful-paths-to-walk-on'],'B-P3',{location:'measures'}),
        content('2017-B-WALL','商場與自然公園之間設植被牆，阻隔噪音和光污染，避免滋擾蝴蝶',['2017-fact-403-put-up-a-wall-of-vegetation','2017-fact-412-between-the-shopping-mall-and-the-nature-park','2017-fact-408-keep-out-noise-and-light-pollution','2017-fact-413-so-that-the-butterflies-are-not-disturbed'],'B-P3',{location:'measures'})
      ]),
      checks:Object.freeze({
        content:Object.freeze(['近期成就同時包括開支趨勢及 2016 獎項','蘭花唯一棲息地與蝴蝶授粉關係準確','使用最後 70% 決定，沒有保留 50%','步行徑、無車路及植被牆的位置／作用完整']),
        genre:Object.freeze(['使用指定網頁標題，沒有電郵稱呼或署名','語氣正面但每項聲稱都有證據','承諾與已完成成就的時態分明','篇幅接近 150 字，段落由成就到措施'])
      })
    }),

    C:Object.freeze({
      task:'C',taskNumber:10,title:'Invitation to Ms Mariana Tse',shortTitle:'Invitation letter',
      writer:'Gehry Zhang on behalf of Dragon Peak Properties',role:'DPP employee assigned to send the invitation',
      reader:'Ms Mariana Tse',purpose:'Invite her to be guest of honour, explain the ceremonial role and persuade her with relevant interests, beliefs and an approved donation arrangement.',
      genre:'Formal invitation letter',tone:'Respectful, warm and persuasive without assuming acceptance',length:'around 100 words',
      exactTask:'Write a letter to invite the guest of honour for the Opening Ceremony for the Golden Flower Adventure Mall using information from the B2 Data File. You do not need to write an address. Write around 100 words.',
      sourceRequirements:'B2 Data File pp. 5, 10 and 11; listening notes are not required by this task',
      evidenceCategories:Object.freeze(['confirmed ceremony details','guest role','personal persuasion','approved fee/donation arrangement']),
      structure:'Salutation and invitation → role/action → personalised persuasion and donation → response request and sign-off',
      openingRequirements:'Address Ms Tse and state the invitation, event, date and guest-of-honour role immediately.',
      closingRequirements:'Request a response and use a suitable formal sign-off with Gehry’s identity.',
      formattingRequirements:'No address is required; include salutation, paragraphs, formal close and signature.',
      prohibitedContent:Object.freeze(['1 January 2019 or Lunar New Year as the final date','horse and carriage','claims that Ms Tse has accepted','claims that she will take the fee personally','unsupported ceremony details','listening-only Jade Islands information']),
      commonErrors:Object.freeze(['omitting 24 December 2018','not explaining the first-swimmer role','using generic flattery unrelated to her profile','forgetting the donation option','writing as Norman or Ms Tse','using Yours faithfully after naming Ms Tse']),
      submissionTarget:'2017 Paper 3 B2 Task 10 / writing topic paper3-2017-b2-task-10',
      nativeFields:Object.freeze(['2017-b2-16-response','2017-b2-17-continuation']),
      model:Object.freeze({
        authority:'teacher-created-draft',title:'Invitation to Ms Mariana Tse',wordCount:111,
        units:Object.freeze([
          unit('C-P1',"Dear Ms Tse,\n\nDPP is delighted to invite you to be guest of honour at the Golden Flower Adventure Mall opening ceremony on 24 December 2018. As a keen swimmer, would you also be the first to swim in our new pool and thereby declare it open?",{
            purpose:'稱呼後立即交代邀請、角色、活動、日期及具體儀式。',taskRelation:'直接完成 role 及 what we would like her to do。',position:'信件開首。',tone:'is delighted to invite 禮貌而正式；would you… 不假設她已接受。',paraphrase:'把會議紀錄的最後決定轉成對受邀人的直接邀請。',language:'would you also…? 是禮貌請求；thereby 表示以游泳動作宣告泳池開幕的結果。',transfer:'We are delighted to invite you to… on… Would you also…?',limits:'24 December 是最後決定；30 November 是預計完工日，不是開幕日。',mistake:'不要寫她已同意，也不要漏掉 first to swim / declare it open。',alternative:'可把嘉賓身分和游泳請求拆成兩段。'},[
            '2017-fact-187-finally-it-was-decided-that-24-december-would-be-best','2017-fact-200-from-these-it-was-decided-to-approach-ms-mariana-tse','2017-fact-082-mariana-is-a-keen-swimmer','2017-fact-197-if-the-guest-of-honour-swam-then-he-or-she-could-be-the-fi','2017-fact-198-as-a-way-of-declaring-it-open'
          ]),
          unit('C-P2',"Your love of snorkelling, diving and marine life closely matches DPP's support for preserving the Great Barrier Reef for future generations. If you wish, we would be pleased to donate the approved HK$100,000 guest fee to a charity of your choice, perhaps Save Hong Kong Coral Communities.",{
            purpose:'只選與活動及公司行動真正吻合的個人興趣／信念，並提出已批准的捐款安排。',taskRelation:'回應 persuade her to accept 及 align with what we are doing。',position:'中段游說。',tone:'If you wish 保留選擇權；would be pleased 語氣尊重。',paraphrase:'把人物資料、澳洲珊瑚保育及會議預算／捐款決定合併。',language:'If you wish 建立由收件人決定的條件；perhaps 只提出與她現有慈善角色相關的合理例子。',transfer:'Your interest in… closely matches our… / If you wish, we would be pleased to…',limits:'資料支持 DPP 捐款及保育承諾；不可說 Ms Tse 已指定該慈善機構。',mistake:'不要把 HK$100,000 寫成她必須收取，也不要說捐款已完成。',alternative:'可先提捐款，再解釋為何 Save Hong Kong Coral Communities 與她相關。'},[
            '2017-fact-084-she-also-loves-snorkelling-and-diving-in-the-sea','2017-fact-085-she-just-loves-being-up-close-and-personal-with-all-the-ma','2017-fact-180-donated-a-substantial-sum-of-money-to-save-the-great-barri','2017-fact-181-will-do-all-we-can-to-preserve-the-coral-in-australia','2017-fact-194-guest-of-honour-fees-hk-100-000-approved','2017-fact-204-using-the-fees-budget-to-make-a-donation-to-the-charity-of','2017-fact-080-she-works-for-save-hong-kong-coral-communities-as-their-sp'
          ]),
          unit('C-P3',"We hope you will accept our invitation. Please let us know whether you are able to join us.",{
            purpose:'清楚表達期望並要求回覆。',taskRelation:'把邀請停在未獲接受的正確狀態。',position:'結尾正文。',tone:'hope / whether 保持禮貌及不確定性。',paraphrase:'屬文類所需的教師擬寫結尾，沒有新增活動事實。',language:'Please let us know whether… 是明確而不施壓的回覆要求。',transfer:'We hope you will… Please let us know whether…',limits:'不可改成 We look forward to seeing you，因為她尚未接受。',mistake:'不要在沒有回覆時把出席寫成確定。',alternative:'可寫 We would be grateful if you could confirm…'},[]),
          unit('C-P4',"Yours sincerely,\nGehry Zhang\nDragon Peak Properties",{
            purpose:'以已知姓名的正式結語及正確寫作者身分完成信件。',taskRelation:'符合 no address required，但仍需結語與署名。',position:'信末。',tone:'Yours sincerely 與 Dear Ms Tse 對應。',paraphrase:'署名由 Situation 的角色資料而來。',language:'結語、姓名、機構各自獨立一行，便於辨認。',transfer:'Dear + name 通常配 Yours sincerely。',limits:'若改成 Dear Sir/Madam 才使用 Yours faithfully。',mistake:'不要以 Norman、Mariana 或公司部門代替 Gehry 署名。',alternative:'可在姓名下加職銜，但原卷沒有提供 Gehry 的職銜，不應虛構。'},[])
        ])
      }),
      content:Object.freeze([
        content('2017-C-INVITEE','邀請 Mariana Tse 擔任主禮嘉賓',['2017-fact-200-from-these-it-was-decided-to-approach-ms-mariana-tse'],'C-P1',{location:'opening'}),
        content('2017-C-DATE','開幕禮日期為 24 December 2018',['2017-fact-187-finally-it-was-decided-that-24-december-would-be-best'],'C-P1',{location:'opening',replacesEarlier:true}),
        content('2017-C-SWIM','邀請她成為首位泳客並宣布泳池開幕',['2017-fact-082-mariana-is-a-keen-swimmer','2017-fact-197-if-the-guest-of-honour-swam-then-he-or-she-could-be-the-fi','2017-fact-198-as-a-way-of-declaring-it-open'],'C-P1',{location:'opening role'}),
        content('2017-C-INTERESTS','游泳、浮潛、潛水及海洋生物興趣與活動相配',['2017-fact-082-mariana-is-a-keen-swimmer','2017-fact-084-she-also-loves-snorkelling-and-diving-in-the-sea','2017-fact-085-she-just-loves-being-up-close-and-personal-with-all-the-ma'],'C-P2',{location:'persuasion'}),
        content('2017-C-CORAL','DPP 曾捐助 Great Barrier Reef 保育並承諾保護珊瑚',['2017-fact-180-donated-a-substantial-sum-of-money-to-save-the-great-barri','2017-fact-181-will-do-all-we-can-to-preserve-the-coral-in-australia'],'C-P2',{location:'persuasion',risk:'屬澳洲行動，只用作與她信念的配合，不是 Task B 香港成就'}),
        content('2017-C-FEE','HK$100,000 主禮嘉賓費已獲批准',['2017-fact-194-guest-of-honour-fees-hk-100-000-approved'],'C-P2',{location:'persuasion'}),
        content('2017-C-DONATION','可把費用捐給 Ms Tse 選擇的慈善機構',['2017-fact-204-using-the-fees-budget-to-make-a-donation-to-the-charity-of'],'C-P2',{location:'persuasion'}),
        content('2017-C-CHARITY','Save Hong Kong Coral Communities 是她擔任發言人的機構，只可作建議例子',['2017-fact-080-she-works-for-save-hong-kong-coral-communities-as-their-sp'],'C-P2',{location:'persuasion',risk:'不可說她已選定該機構'})
      ]),
      checks:Object.freeze({
        content:Object.freeze(['收件人、主禮嘉賓角色及 24 December 2018 正確','首位泳客及宣布泳池開幕的任務完整','游說內容只選與她海洋興趣／信念相關的資料','HK$100,000 捐款安排保持為她可選擇的方案']),
        genre:Object.freeze(['Dear Ms Tse 與 Yours sincerely 配對','以 Gehry Zhang／DPP 身分署名，沒有虛構職銜','語氣邀請而非假設已接受，並清楚要求回覆','沒有地址，篇幅接近 100 字，段落清楚'])
      })
    })
  };

  const sentenceBlueprints = {
    A:[
      ['A-H1','heading',0,'Summary of Opinions on the Initial Concept Plan',[],teach('讓讀者一眼知道文件是概括意見，而不是電郵或完整建議書。','Summary of + 意見／結果 + on + 主題','整體是名詞片語；of 引出要概括的內容，on 界定討論主題，不需要主語或限定動詞。','放在內部摘要最上方，先建立文件用途，再進入保留、刪除及發展決定。','Norman 可立即辨認這是供會議使用的概念方案摘要。','標題只寫文件焦點；不要加入稱呼、主旨列或句號。')],
      ['A-S1','sentence',1,"The waterfall, lake and sailing ship should be retained as the mall's key attractions.",['2017-fact-088-the-waterfall-the-ship-and-the-lake-yes-all-great-ideas-an'],teach('用一句總領三項保留決定。','A, B and C + should be retained + as + 身分／作用','三項並列主語共用 should be retained；情態被動表示建議保留，as 補充它們在商場中的定位。','摘要開首先交代共同決定，下一句才轉到唯一需要刪除的城堡。','讀者不用逐封追查意見，便能先掌握主要取捨。','並列項目要屬同一決定；should be retained 不等於已經保留。')],
      ['A-S2','sentence',1,'The castle, however, should be removed because it conflicts with the jungle theme.',['2017-fact-089-tell-them-to-drop-the-castle','2017-fact-101-since-when-are-there-castles-in-a-jungle'],teach('在保留決定後清楚交代相反的刪除決定及理由。','X, however, should be removed because + 原因子句','however 以逗號插入主句，標示與上一句相反；should be removed 是情態被動；because 明示原因。','緊接保留項目，形成「保留／刪除」完整總覽。','對比詞先提醒讀者方向改變，理由子句則令刪除不是無根據的清單。','however 放在句中要用逗號隔開；because 後寫真正支持決定的原因。')],
      ['A-S3','sentence',1,'Based on its previous experience, the engineering team has confirmed that all the proposed features and staff suggestions are practical.',['2017-fact-126-from-our-team-s-perspective-all-the-features-proposed-in-m'],teach('以工程經驗支持方案可行性的判斷。','Based on + 依據, + 判斷者 + has confirmed that + 內容子句','Based on its previous experience 修飾 engineering team；現在完成式 has confirmed 連結較早經驗與現時判斷；that 子句承載結論。','放在總覽段尾，為後面逐項發展方案建立可行性基礎。','讀者知道判斷來自具經驗的工程團隊，而不是摘要作者自行保證。','practical 表示可行，不表示所有設計已批准或已建成。')],
      ['A-S4','sentence',2,'The lake should be converted into an aquarium, with a swimming pool beside it.',['2017-fact-102-personally-i-d-go-for-making-the-lake-an-aquarium','2017-fact-090-suggest-including-a-swimming-pool-in-the-mall-design','2017-fact-144-well-they-didn-t-only-have-a-swimming-pool-in-this-mall-th'],teach('把湖的改造與泳池位置合成一個清楚空間方案。','X should be converted into Y, with Z + 位置','should be converted 是情態被動，聚焦改造結果；逗號後 with 名詞短語補充伴隨設施及位置，it 回指 aquarium。','由總覽轉入第一組發展細節，先建立水族館與泳池的基本佈局。','讀者能在一句內形成兩個設施相鄰的空間圖像。','it 的指涉必須清楚；若前文有多個可能對象，直接重寫 aquarium。')],
      ['A-S5','sentence',2,'Glass walls should separate the two so that swimmers can enjoy seeing the sea creatures next to them.',['2017-fact-147-so-swimmers-can-swim-next-to-the-sea-animals-in-the-aquari','2017-fact-150-i-presume-they-were-separated-by-glass-walls'],teach('說明兩個設施如何分隔，以及這樣安排的目的。','X should separate A and B + so that + 使用者 + can + 動詞','the two 回指水族館與泳池；so that 引出設計目的，can enjoy 描述使用者可獲得的體驗。','接續上一句的相鄰佈局，把「位置」進一步寫成「分隔方法＋目的」。','讀者不只知道設計是甚麼，還明白玻璃分隔如何支援觀賞體驗。','原資料對 glass walls 帶推測語氣，所以保留 should，不寫成已存在的 walls separate。')],
      ['A-S6','sentence',2,'The pool should also extend beneath the waterfall to maximise excitement.',['2017-fact-159-and-i-was-thinking-put-the-swimming-pool-under-the-waterfa','2017-fact-162-it-would-certainly-maximize-the-excitement-factor'],teach('加入泳池伸延位置及其設計目的。','S + should also + V + 位置 + to + 動詞','also 把新安排接到同一方案；should extend 保持建議狀態；to maximise 是目的不定式。','放在水族館與泳池分隔之後，繼續發展泳池與瀑布的關係。','短句令讀者清楚看見新增安排與預期體驗，不被其他設施細節淹沒。','to maximise 表策劃目的；若效果未經驗證，不要改成必然結果。')],
      ['A-S7','sentence',2,"Installing ziplines above it would make fuller use of the mall's central area while reinforcing the jungle-adventure theme.",['2017-fact-091-including-ziplines-over-the-swimming-pool','2017-fact-244-to-maximize-the-potential-activities-within-the-central-ar','2017-fact-092-in-keeping-with-the-overall-jungle-adventure-theme'],teach('把滑索安排同時連到空間運用與主題一致性。','-ing 行動作主語 + would + 結果 + while + -ing','Installing ziplines 是動名詞短語主語；would 表建議落實後的預期；while reinforcing 補充同時產生的第二項作用。','完成湖、泳池、瀑布及滑索這組互相依賴的發展方案。','兩項理由共用一個安排，令推薦更緊湊，也讓決策者看見方案的雙重價值。','while 此處表示兩項效果並行；其邏輯主語仍是 installing ziplines。')],
      ['A-S8','sentence',3,'The sailing ship should contain restaurants but no shops, as it cannot accommodate both.',['2017-fact-103-plus-the-sailing-ship-can-t-really-fit-both-restaurants-an','2017-fact-104-so-i-d-say-take-out-the-shops'],teach('用容量理由完成帆船內部的取捨。','S should contain A but no B, as + 原因','but no shops 與 restaurants 形成簡潔對照；as 引出原因，it 回指 sailing ship，both 回指兩類設施。','新段轉到帆船，先寫最後選擇，再立即解釋為何不能兩者並存。','決定與原因相鄰，讀者毋須自行推斷取消商店的理據。','both 必須有兩個清楚先行項；若 as 容易被誤讀為時間，可改用 because。')],
      ['A-S9','sentence',3,'Beside the waterfall, visitors could be offered abseiling along its sides, rather than in the falling water itself.',['2017-fact-109-obviously-we-could-never-have-the-general-public-abseiling','2017-fact-110-it-would-have-to-be-on-the-sides'],teach('修正游繩位置，保留活動概念但排除不可行版本。','位置前置, + 人 + could be offered + 活動 + rather than + 錯誤位置','Beside the waterfall 先定場景；could be offered 是保守的情態被動；rather than 對照可行位置與被排除的位置。','跟在帆船取捨後，完成第二組發展及安全修正。','讀者先看可採用方案，再清楚看見哪個版本被排除。','along its sides 要明確回指 waterfall；rather than 兩邊應比較同類的位置表達。')],
      ['A-S10','sentence',4,'Finally, the proposed waterfall should be reduced from 40 metres to 30 metres.',['2017-fact-074-40-metres-beside-the-waterfall','2017-fact-123-substantial-reconstruction-work-was-carried-out-reducing-t'],teach('先明確提出瀑布高度的最終修正。','Finally, + S + should be reduced from X to Y','Finally 標示最後一項決定；情態被動聚焦方案；from…to… 精確表示原數值與新數值。','結尾風險段先給建議，後兩句再提供英國先例。','決策者可立即辨認改動方向和幅度，然後閱讀證據。','數字順序不可倒置：本港方案由 40 米改為 30 米。')],
      ['A-S11','sentence',4,'At a similar centre in the UK, a 45-metre waterfall created indoor clouds, which interfered with the electricity supply and caused a power failure.',['2017-cue-mall-uk-clouds-power-failure'],teach('用英國先例交代風險的完整因果鏈。','地點前置, + 原因事件 + created + 結果, which + V1 and V2','which 回指 indoor clouds；interfered 與 caused 共用 which，依次交代供電受干擾及停電。','置於 30 米建議之後，作為修正高度的工程證據。','具體先例令讀者看到風險不是籠統擔憂，而是有可理解的後果。','45 米屬英國先例，不是本港原方案；which 的先行項要保持清楚。')],
      ['A-S12','sentence',4,'After it was lowered to 30 metres, clouds no longer formed and no similar problems occurred.',['2017-fact-123-substantial-reconstruction-work-was-carried-out-reducing-t','2017-fact-124-at-that-height-the-clouds-did-not-form-as-they-had-previou','2017-fact-125-since-the-reopening-of-the-centre-no-similar-problems-have'],teach('交代修正後的觀察結果，完成前後對照。','After + 被動時間子句, + no longer + V + and + no similar + N + V','it 回指英國瀑布；was lowered 表已完成改動；no longer 與 no similar 形成兩項否定結果。','緊接風險句，呈現「問題—修正—結果」的證據次序。','讀者能比較改動前後，而不是只接受沒有結果支持的建議。','no longer formed 只報告雲霧不再形成；不要擴大成所有工程風險永久消失。')],
      ['A-S13','sentence',4,'Adopting the same height here should therefore prevent this risk while preserving the waterfall as a major attraction.',['2017-fact-124-at-that-height-the-clouds-did-not-form-as-they-had-previou','2017-fact-125-since-the-reopening-of-the-centre-no-similar-problems-have'],teach('由先例推導本地建議，並平衡安全與景點價值。','-ing 行動作主語 + should therefore + 結論 + while + -ing','Adopting… 是主語；therefore 標示基於前文的推論；should 保留建議程度；while preserving 加入同時保留的價值。','作摘要最後一句，把英國證據轉回本港決策。','讀者清楚知道建議如何由證據得出，也看到修正並非取消瀑布。','should prevent 是有依據的建議，不是絕對保證；this risk 要清楚回指雲霧及供電問題。')]
    ],
    B:[
      ['B-H1','heading',0,"Dragon Peak's Commitment to the Environment in Hong Kong",[],teach('直接界定公司、主題及香港範圍。','機構所有格 + Commitment to + 主題 + in + 地區','Dragon Peak’s 是所有格；Commitment to the Environment 是名詞核心；in Hong Kong 限定地理範圍。','放在公共網站概述上方，統領成就、物種及保育措施。','網站讀者立即知道內容是香港環保行動，不會混入澳洲項目。','標題要維持 Hong Kong 範圍；不要把它寫成完整宣傳句。')],
      ['B-S1','sentence',1,'DPP has substantially increased its spending on green construction since 2000.',['2017-fact-178-dragon-peak-s-spending-increased-sharply-since-2000'],teach('用長期開支趨勢建立第一項環保成就。','S + has + 過去分詞 + 受詞 + since + 起點','現在完成式 has increased 連結 2000 年至後來的變化；substantially 表增幅明顯；since 引出起點。','網站開首先用可量度趨勢，而不是抽象聲稱公司重視環保。','讀者先獲得一條可核對的長期證據，提升公信力。','since 2000 配現在完成式；不要只因看到年份便改成一般過去式。')],
      ['B-S2','sentence',1,"By 2015, it was the largest spender among Hong Kong's three biggest developers shown.",['2017-fact-177-dragon-peak-is-the-highest-spender-by-2015'],teach('把趨勢落到 2015 年的比較位置。','By + 截止時間, + S + was the + 最高級 + among + 有限群組','By 2015 設定截止點；一般過去式 was 配合該時間；among…shown 將最高級限制在圖表所示三間公司。','跟在長期增長之後，補充同一圖表的比較結論。','讀者知道「最大」的比較範圍，不會把圖表結果誤解成全港所有公司。','保留 shown 或等效限定語；largest spender 只涵蓋指定比較組。')],
      ['B-S3','sentence',1,'Our Forest of Dreams Estate also won first prize in the 2016 Greenest Housing Development Awards.',['2017-fact-171-greenest-housing-development-awards-2016','2017-fact-172-1st-prize-forest-of-dreams-estate-dragon-peak-properties'],teach('加入具名獎項，提供另一類成就證據。','S + also + 過去式動詞 + 獎項 + in + 比賽／年份','also 把獎項接到開支表現；won 是已發生事件的一般過去式；in 引出獎項活動。','完成開首成就段，由趨勢和比較轉到具體認可。','不同證據類型互相補充，網站內容不會只依賴公司自述。','獎項名稱、名次及年份要完整一致；不要把 also 當成新因果關係。')],
      ['B-S4','sentence',2,'Golden Flower Island is now the only home of the rare Splash of Gold Orchid.',['2017-fact-059-this-rare-and-beautiful-plant-can-now-only-be-found-on-gol'],teach('說明蘭花的唯一棲息地，建立保育必要性。','地點 + is now the only home of + 物種','連繫動詞 is 把島嶼與唯一棲息地身分相連；now 標示現況；only 限定 home，而 rare 描述物種。','由公司成就轉入受保護對象，先介紹蘭花。','讀者先理解島嶼為何重要，再閱讀後面的具體承諾。','the only home 指蘭花現存棲息地；不要改寫成全球只有一株蘭花。')],
      ['B-S5','sentence',2,'It also supports one of the few South China populations of the Golden Dragon Tail Butterfly, the only species known to pollinate the orchid in South China.',['2017-fact-057-but-exists-in-only-a-very-few-areas-of-south-china','2017-fact-058-the-only-known-species-in-south-china-that-pollinates-the-'],teach('補充蝴蝶的稀有分布及其授粉關係。','S supports one of the few + 複數名詞, + 同位語說明','It 回指島嶼；one of the few 後接複數 populations；逗號後同位語補充蝴蝶是已知授粉物種。','接續蘭花，說明兩個物種為何要一併保護。','讀者看見物種之間的生態關係，而不是兩項互不相干的名稱。','兩個 South China 都界定資料範圍；不要擴大成全球唯一授粉者。')],
      ['B-S6','sentence',3,'Following advice from environmental consultants, we have committed to preserving 70% of the island as a nature park of special scientific interest.',['2017-fact-391-employed-a-firm-of-environmental-consultants','2017-fact-399-let-s-commit-to-keeping-70-of-the-island-as-a-nature-park'],teach('交代專業依據及最後 70% 保育承諾。','Following advice from + 來源, + S + have committed to + -ing','Following… 是句首依據短語；現在完成式 have committed 表示承諾已作出；commit to 後接 preserving。','保育措施段先寫最重要的面積承諾，再補交通及植被牆。','公共讀者既看見決策依據，也能分辨承諾狀態與工程完成狀態。','to 在 committed to 中是介詞，所以後接 -ing；70% 是最後決定，不用較早的 50%。')],
      ['B-S7','sentence',3,'There will be walking paths but no roads or vehicles.',['2017-fact-420-just-beautiful-paths-to-walk-on','2017-fact-419-no-buses-no-cars-no-trains'],teach('簡潔對照園內容許與排除的交通設施。','There will be + A + but no + B or C','There will be 引出未來設施；but no 形成正反對照；roads 與 vehicles 在同一否定範圍。','接在自然公園承諾後，具體說明低干擾通行安排。','一個短句便讓公眾看見可以步行，但不會有道路或車輛。','or 連接否定範圍內的兩項；不要把 no roads 誤寫成地下道路。')],
      ['B-S8','sentence',3,'A natural wall of trees and other plants will also be built between the mall and the park, blocking noise and light pollution so that the butterflies are not disturbed.',['2017-fact-403-put-up-a-wall-of-vegetation','2017-fact-412-between-the-shopping-mall-and-the-nature-park','2017-fact-408-keep-out-noise-and-light-pollution','2017-fact-413-so-that-the-butterflies-are-not-disturbed'],teach('把植被牆的材料、位置、作用及保護目的連成一條清楚邏輯鏈。','S + will be built + 位置, blocking + 干擾 + so that + 保護結果','will be built 是未來被動；between…交代位置；blocking 分詞補充作用；so that 引出保護蝴蝶的目的。','作網站概述結尾，以具體工程措施收束保育承諾。','讀者能依次理解「建甚麼—建在哪裏—阻隔甚麼—保護誰」。','blocking 的邏輯主語是 wall；so that 表目的，不保證所有干擾完全消失。')]
    ],
    C:[
      ['C-H1','heading',0,'Dear Ms Tse,',[],teach('以具名正式稱呼建立直接收信人。','Dear + 稱謂 + 姓氏,','Dear Ms Tse 是稱呼語，不是正文句；Ms 配姓氏，末尾逗號屬書信格式。','放在邀請信正文之前，與信末 Yours sincerely 配對。','收件人立即知道信件是專門寫給她，而非一般公告。','姓名與稱謂要跟題目一致；不要在正文另加地址。')],
      ['C-S1','sentence',1,'DPP is delighted to invite you to be guest of honour at the Golden Flower Adventure Mall opening ceremony on 24 December 2018.',['2017-fact-187-finally-it-was-decided-that-24-december-would-be-best','2017-fact-200-from-these-it-was-decided-to-approach-ms-mariana-tse'],teach('首句一次交代邀請者、角色、活動及日期。','S + is delighted to invite + 人 + to be + 角色 + at + 活動 + on + 日期','is delighted 表現正式而溫暖的態度；invite you to be 指明受邀身分；at 與 on 分別引出活動和日期。','具名稱呼後立即完成邀請信最重要的交際任務。','收件人毋須讀到中段才知道邀請內容及時間。','on 用於具體日期；guest of honour 前不必加 the，並保留邀請而非已接受的狀態。')],
      ['C-S2','sentence',1,'As a keen swimmer, would you also be the first to swim in our new pool and thereby declare it open?',['2017-fact-082-mariana-is-a-keen-swimmer','2017-fact-197-if-the-guest-of-honour-swam-then-he-or-she-could-be-the-fi','2017-fact-198-as-a-way-of-declaring-it-open'],teach('把 Mariana 的游泳興趣連到具體開幕儀式。','As + 身分／特質, + would you + V1 + and thereby + V2?','As 短語說明提出請求的相關理由；would you 是禮貌問句；thereby 表第二個動作由第一個動作達成。','跟在主禮嘉賓邀請後，補充希望她執行的特色儀式。','個人化理由令請求不顯得隨意，問句亦保留她的選擇。','As 短語的理解主語必須是 you；thereby 要連接真正的結果，而非另一項無關活動。')],
      ['C-S3','sentence',2,"Your love of snorkelling, diving and marine life closely matches DPP's support for preserving the Great Barrier Reef for future generations.",['2017-fact-084-she-also-loves-snorkelling-and-diving-in-the-sea','2017-fact-085-she-just-loves-being-up-close-and-personal-with-all-the-ma','2017-fact-180-donated-a-substantial-sum-of-money-to-save-the-great-barri','2017-fact-181-will-do-all-we-can-to-preserve-the-coral-in-australia'],teach('以收件人的興趣與公司行動建立有根據的個人化連繫。','Your interest in A, B and C + matches + our support for + -ing','三個名詞／-ing 項目受 Your love of 統領；matches 連接兩方價值；for preserving 說明支持的方向。','邀請理由段先建立共同關注，再提出捐款安排。','收件人看見邀請與她已知興趣相關，而不是套用給任何名人的泛泛稱讚。','並列項目要保持同一概念層級；Great Barrier Reef 是澳洲行動，不當作香港環保成就。')],
      ['C-S4','sentence',2,'If you wish, we would be pleased to donate the approved HK$100,000 guest fee to a charity of your choice, perhaps Save Hong Kong Coral Communities.',['2017-fact-194-guest-of-honour-fees-hk-100-000-approved','2017-fact-204-using-the-fees-budget-to-make-a-donation-to-the-charity-of','2017-fact-080-she-works-for-save-hong-kong-coral-communities-as-their-sp'],teach('提出已批准費用的可選捐款安排，同時保留 Mariana 的決定權。','If you wish, + we would be pleased to + V + to + 選擇, perhaps + 例子','If you wish 設定由收件人選擇的條件；would be pleased 表禮貌意願；of your choice 交代選擇權；perhaps 只引出例子。','在共同海洋保育關注之後，提出具體但不施壓的安排。','讀者清楚知道金額已批准，但是否捐出及捐給誰仍由她決定。','perhaps 不能改成已選定；approved 修飾 guest fee，不表示捐款已完成。')],
      ['C-S5','sentence',3,'We hope you will accept our invitation.',[],teach('以正面期望開始收束正文，但不假設對方已答允。','We hope + S + will + V','hope 後接完整 that 子句（that 可省略）；will accept 表期待的未來回應。','放在游說段後，轉入結尾及回覆要求。','語氣溫暖直接，同時尊重收件人仍可決定是否接受。','hope 不是確認；尚未收到回覆時，不寫成 We look forward to seeing you。')],
      ['C-S6','sentence',3,'Please let us know whether you are able to join us.',[],teach('給收件人一個清楚而有禮的回覆行動。','Please let us know + whether + 陳述語序子句','Please 軟化祈使；whether 引入「能否出席」的嵌入選擇，子句用 you are 而不是 are you。','緊接期望句，完成邀請信的實際下一步。','收件人知道需要確認甚麼，結尾不會只停在客套說話。','嵌入子句維持陳述語序；不要加問號把它誤寫成直接問句。')],
      ['C-H2','heading',4,'Yours sincerely,\nGehry Zhang\nDragon Peak Properties',[],teach('以匹配稱呼的敬辭及正確寫作者身分完成信件。','Yours sincerely, + 姓名 + 機構（分行）','Yours sincerely 是具名正式信件的敬辭；姓名與機構都是名詞性格式單位，不需要動詞。','正文後分三行呈現，與 Dear Ms Tse 的具名稱呼呼應。','收件人清楚知道誰代表哪個機構發信，也能辨認正式信件已完結。','具名收件人配 Yours sincerely；只寫題目提供的姓名及機構，不虛構職銜。')]
    ]
  };

  const sentenceTasks = Object.fromEntries(Object.entries(tasks).map(([task,spec])=>{
    const units=sentenceBlueprints[task].map(([id,kind,paragraph,text,evidence,guide])=>
      unit(id,text,guide,evidence,paragraph,kind)
    );
    const contentUnitMap={
      '2017-A-KEEP':'A-S1','2017-A-CASTLE':'A-S2','2017-A-PRACTICAL':'A-S3','2017-A-LAKE':'A-S4','2017-A-POOL':'A-S5','2017-A-POOL-WATERFALL':'A-S6','2017-A-ZIPLINES':'A-S7','2017-A-SHIP':'A-S8','2017-A-ABSEILING':'A-S9','2017-A-WATERFALL-RISK':'A-S11','2017-A-WATERFALL-FINAL':'A-S12',
      '2017-B-SPENDING':'B-S2','2017-B-AWARD':'B-S3','2017-B-ORCHID':'B-S4','2017-B-BUTTERFLY':'B-S5','2017-B-CONSULTANTS':'B-S6','2017-B-SEVENTY':'B-S6','2017-B-PATHS':'B-S7','2017-B-WALL':'B-S8',
      '2017-C-INVITEE':'C-S1','2017-C-DATE':'C-S1','2017-C-SWIM':'C-S2','2017-C-INTERESTS':'C-S3','2017-C-CORAL':'C-S3','2017-C-FEE':'C-S4','2017-C-DONATION':'C-S4','2017-C-CHARITY':'C-S4'
    };
    return [task,Object.freeze({...spec,model:Object.freeze({...spec.model,units:Object.freeze(units)}),content:Object.freeze(spec.content.map(item=>Object.freeze({...item,modelUnit:contentUnitMap[item.id]||item.modelUnit})))})];
  }));

  const steps = [{id:'2017-writing-introduction',type:'introduction',title:'Stage 5 · 三項寫作'}];
  for (const task of ['A','B','C']) {
    const slug=task.toLowerCase();
    steps.push({id:`2017-writing-${slug}-draft`,task,type:'draft',title:`Task ${task} · 獨立初稿`});
    steps.push({id:`2017-writing-${slug}-model-reveal`,task,type:'model-reveal',title:`Task ${task} · 完整範文`});
    for (const modelUnit of sentenceTasks[task].model.units) {
      steps.push({
        id:`2017-writing-${slug}-model-${modelUnit.id.toLowerCase()}`,task,type:'model',unitId:modelUnit.id,
        title:`Task ${task} · ${modelUnit.kind==='heading'?'標題／格式':'範文句子'} ${modelUnit.id.split('-').at(-1).replace(/[SH]/,'')}`
      });
      modelUnit.evidence.forEach((evidenceId,sourceIndex)=>{
        const sourceNumber=sourceIndex+1,totalSources=modelUnit.evidence.length;
        steps.push({
          id:`2017-writing-${slug}-source-${modelUnit.id.toLowerCase()}-${sourceNumber}`,task,type:'model-source',unitId:modelUnit.id,evidenceId,sourceIndex,totalSources,
          title:`Task ${task} · 核對原文 ${modelUnit.id} · ${sourceNumber}/${totalSources}`
        });
        steps.push({
          id:`2017-writing-${slug}-return-${modelUnit.id.toLowerCase()}-${sourceNumber}`,task,type:'model-return',unitId:modelUnit.id,evidenceId,sourceIndex,totalSources,
          title:`Task ${task} · 回到範文 ${modelUnit.id}`
        });
      });
    }
    steps.push({id:`2017-writing-${slug}-revise`,task,type:'revise',title:`Task ${task} · 對照修訂`});
    steps.push({id:`2017-writing-${slug}-submit`,task,type:'submit',title:`Task ${task} · 檢查答案及交文`});
  }
  steps.push({id:'2017-writing-stage-complete',type:'complete',title:'Stage 5 完成 · Super Curation 全部完成'});

  window.EDMUND_2017_B2_STAGE5 = Object.freeze({
    version:'2017-b2-stage5-v10',stateSchema:4,
    authority:Object.freeze({
      models:'2017_B2_Full_Marks_Target_Model_Essays.md — examination-ready practice models; not official HKEAA answers',
      evidence:'2017_B2_Paper3_Complete_Clause_by_Clause_Fact_Line_Analysis.md + Stage 4 verified evidence ledger',
      pedagogy:'English_Sentence_Structures_Pedagogical_Analysis_TC.pdf — sentence-teaching method; Paper_3_Super_Curation_Golden_Manual_2025_B2_v8.2_2026-11-05.pdf — governing Stage 5 standard'
    }),
    tasks:Object.freeze(sentenceTasks),steps:Object.freeze(steps.map((step,index)=>Object.freeze({...step,index,total:steps.length})))
  });
})();
