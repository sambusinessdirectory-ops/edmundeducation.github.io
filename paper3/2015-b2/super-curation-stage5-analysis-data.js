(() => {
  'use strict';

  const unit = (title, focus, parts, formMeaning, contextEffect, pattern, example, limits, prompt) => Object.freeze({
    title, focus,
    parts:Object.freeze(parts.map(([chunk, role]) => Object.freeze({chunk, role}))),
    formMeaning, contextEffect,
    transfer:Object.freeze({pattern, example}),
    limits, prompt
  });

  const analyses = {
    A: [
      unit('正式稱呼｜direct salutation','Dear + title + surname,',[
        ['Dear','正式書信的稱呼標記'],['Ms Wong','職銜 + 姓氏，直接指明收件人'],[',','稱呼後的格式標點']
      ],'這是稱呼語（salutation），不是完整句，因此沒有主語或限定動詞。Ms 是不標示婚姻狀況的成年女性職銜；Wong 是姓氏。','收件人姓名已知時，直接稱呼可建立專業而具體的商務關係，並預示結尾應使用 Yours sincerely。','Dear + Title + Surname,','Dear Mr Chan,','不要把 Dear Ms Wong 寫成 Dear Wong、Dear Ms 或 Dear Ms. Wong（若全文採英式無句點格式）。稱呼、結語和署名格式必須一致。','為甚麼這裏用 Ms Wong，而不是 Dear Sir or Madam？'),
      unit('機構身份、查詢目的與訂購條件｜purpose + specification','I am writing on behalf of + organisation + to enquire about + matter. We require + quantity, all ready by + deadline:',[
        ['I am writing','商務電郵慣用的現在進行式開場'],['on behalf of North Star Artists','說明代表的機構身份'],['to enquire about merchandise','to-infinitive 表達寫信目的'],['at least 20,000 of each item','最低數量 + 每一款產品'],['all ready by the beginning of May','補充狀態及最遲期限'],[':','引出其後完整貨品清單']
      ],'第一句以 I am writing 建立當下交際行動；on behalf of 說明寫作者不是以私人身份查詢；to enquire about 是目的不定式。第二句的 at least 設最低下限，each 表示每款而非合計；all ready 是補充性形容詞短語，by 表示不遲於該時間。冒號預告下文逐項列出 require 的內容。','供應商在首段已能辨認客戶、查詢目的、每款數量及交貨期限，之後閱讀清單時毋須猜測條件適用範圍。','I am writing on behalf of + 機構 + to enquire about + 事項. We require + 數量, all ready by + 期限:','I am writing on behalf of the Drama Club to enquire about costumes. We require 200 of each design, all ready by 10 June:','enquire about 後接查詢事項；at least 不能誤寫成最多；each item 不能改寫成 total；by 是截止期限，不是活動發生日期。只有其後真的有清單時才使用冒號。','若 20,000 是全部貨品的合計，句中哪一個詞必須改？'),
      unit('清單名詞短語｜item + variation','product + in + available variation(s)',[
        ['Bubblegum','品牌／樂隊名稱作前置修飾'],['T-shirts','清單項目的中心名詞'],['in different colours','介詞短語補充款式變化'],[';','分號表示清單尚未完結']
      ],'這是名詞短語清單項，不需要重複 We require。in different colours 後置修飾 T-shirts，說明同一產品要有多種顏色；整項與其他貨品維持平行的名詞短語形式。','短項目令廠商快速掃讀產品及設計規格；沿用首段 require 的管轄關係，避免每項重複完整句。','+ product + in + colour/size/design variations','school T-shirts in three house colours','different colours 必須有來源支持，不能自行指定未提供的顏色。T-shirt 作名詞時保留連字號；若清單其他項均為複數，數量形式亦要平行。','這一項為甚麼可以沒有動詞，仍然在文法上完整？'),
      unit('分詞後置修飾｜bearing','item + bearing + required wording/design',[
        ['souvenir Hong Kong flags','中心貨品名詞短語'],['bearing','現在分詞，縮減 which bear'],['the name “Bubblegum”','bearing 的受詞／必須印上的文字'],[';','與下一項保持清單連續性']
      ],'bearing 引入縮減關係結構，邏輯主語是 flags，可展開為 flags which bear the name “Bubblegum”。它把「貨品」和「貨品上要出現的文字」壓縮在同一名詞短語內。','廠商一眼可見旗幟類型與印字要求；比另寫 They should have… 更緊湊，亦保持清單格式一致。','item + bearing + name/logo/message','badges bearing the school anniversary logo','bearing 只適合表示物件帶有某標記；不要把設計主體寫得含糊。引號內的正式名稱和大小寫須按來源保留。','bearing 的邏輯主語是哪一個名詞？可如何展開成完整關係子句？'),
      unit('精簡產品項｜attributive name','brand/name + product noun',[
        ['Bubblegum','專有名稱作名詞前置修飾'],['temporary','說明非永久性的形容詞'],['tattoos','中心名詞；複數貨品類別'],[';','尚有後續清單項']
      ],'整項是由專有名稱、形容詞及中心名詞組成的名詞短語。temporary 直接限定 tattoos，Bubblegum 說明產品所屬設計／品牌；不必加入冗長關係子句。','在規格已由錄音和可信供應商背景確認後，精簡列項可突出要訂購的產品，不讓安全背景淹沒採購清單。','brand/event name + descriptive adjective + product','Reading Week reusable tote bags','精簡不等於刪去必要限制：若收件人不是已確認的可信供應商，安全條件便須另行說明。temporary tattoos 不能泛化成真正紋身。','甚麼資訊可以依上下文省略，甚麼安全限制不能憑空省略？'),
      unit('非窮盡舉例 + with 被動分詞補充｜including / with','head item, including + examples, with + object + past participle + location',[
        ['soft toys','中心貨品類別'],['including teddy bears and pandas','including 提供非窮盡例子'],['with the Bubblegum logo printed','with + 名詞 + 過去分詞，表示被印上'],['on their bellies','指定印刷位置；their 回指玩具'],['; and','標示倒數第二個清單項']
      ],'including 後的 teddy bears and pandas 是例子，不等於完整封閉清單。with the Bubblegum logo printed… 是補充性 with 結構；printed 為過去分詞，logo 是承受印刷動作的對象。on their bellies 再限定位置。','一句同時交代產品大類、具體款式、圖案及位置，讓廠商可直接轉化為製作規格；層次由大類逐步收窄。','item, including + examples, with + design + past participle + location','gift bags, including small and large sizes, with the club logo printed on the front','including 表示「包括但不限於」，若只准兩款應改用 namely 或明確列明 only。their 必須有清楚複數先行詞；printed on 與 printed with 不可混用。','如果只可生產 teddy bears 和 pandas 兩款，including 是否足夠精確？'),
      unit('插入式修正 + 分詞修飾｜A, not B / bearing','material A, not material B, + item + bearing + design',[
        ['metal, not plastic,','插入式對比，修正材質選擇'],['keychains','中心貨品名詞'],['bearing the Bubblegum logo','現在分詞後置修飾，交代圖案'],['.','清單最後一項以句號收結']
      ],'metal 與 plastic 在同一語法層級形成明確替換；逗號把 not plastic 作插入式修正。bearing 再縮減為 which bear，修飾 keychains，而不是修飾 metal。','把已更新的材質決定放在產品名稱之前，可防止廠商只看到 plastic 的舊選項；最後再補 logo 規格，資訊次序符合採購判斷。','material A, not B, + item + bearing + design','recycled-paper, not plastic, folders bearing the school crest','A 與 B 必須屬同一比較類別；not B 不能變成模糊的負面評論。若插入語太長，應拆成 The keychains should be metal, not plastic。','not plastic 修正的是哪一個決定？bearing 又修飾哪個名詞？'),
      unit('用途陳述 + 禮貌請求｜passive purpose + Could you…?','The items will be + past participle + as + use. Could you please provide + recipient + with + requested document?',[
        ['will be sold','未來被動：貨品將被出售'],['as tour souvenirs','說明出售時的用途／身分'],['Could you please…?','禮貌疑問式請求，不是詢問過去能力'],['provide us with a quotation','provide + 人 + with + 物 的搭配']
      ],'第一句用未來被動把焦點放在 items 的用途，而非誰負責售賣。第二句以 could 降低命令感；provide us with a quotation 是雙受詞式語意，但固定搭配以 with 引出所需文件。','結尾先讓廠商理解訂單用途，再給出清楚可執行的下一步，保持商務語氣有禮而不含糊。','The items will be + p.p. + as + use. Could you please provide us with + N?','The badges will be distributed as welcome gifts. Could you please provide us with a quotation?','quotation 是正式報價文件；quote 較口語。Could 不表示對方過去有能力。禮貌問句仍須有問號，亦不可把尚未落實的售賣寫成已完成。','這裏的 could 表示甚麼語氣？它和過去能力有何不同？'),
      unit('正式敬辭與角色署名｜complimentary close','Yours sincerely, + name + role + organisation',[
        ['Yours sincerely,','已知收件人姓名時的英式正式敬辭'],['Starsky Chung','發信人姓名'],['Administrative Officer','任務指定職銜'],['North Star Artists','所代表機構']
      ],'這是一組書信格式構件，不是普通完整句。Yours sincerely 與 Dear Ms Wong 配對；其後三行依次提供姓名、職位和機構，讓正文中的 I / we 有明確身份。','正式收尾確認誰代表哪個機構提出查詢，也讓供應商知道可向哪個角色回覆。','Yours sincerely,\nName\nRole\nOrganisation','Yours sincerely,\nAlex Lee\nSecretary\nDrama Club','已指名收件人通常用 Yours sincerely；未指名可用 Yours faithfully。不可自行添加題目未提供的職銜、電話或部門。','稱呼與敬辭之間有甚麼配對關係？'),
    ],
    B: [
      unit('回覆已知收件人的正式稱呼｜direct salutation','Dear + title + surname,',[
        ['Dear','正式而直接的稱呼標記'],['Ms Ma','職銜 + 姓氏；對應已往來的經理'],[',','英式商務電郵常見稱呼標點']
      ],'這是稱呼語而非完整句。Ms 不標示婚姻狀況；使用 Ma 的姓氏顯示寫作者知道具體收件人。','在回覆場地經理時，指名稱呼維持既有往來的連續性，語氣比 Dear Sir or Madam 更準確。','Dear + Title + Surname,','Dear Dr Lee,','只可使用資料提供的姓名及職銜；不要用 Dear Ma 或 Dear Ms。結尾敬辭須與指名稱呼一致。','這個稱呼如何顯示本電郵不是首次、匿名查詢？'),
      unit('承接來函並界定申請｜Further to / this concerns','Further to + previous correspondence, this concerns + identified matter.',[
        ['Further to your reply','介詞短語，正式承接對方先前回覆'],['this','回指目前這封跟進電郵／事項'],['concerns','一般現在式，說明主題'],['our 19 May filming request','所有格 + 日期 + 複合名詞，精確識別申請']
      ],'Further to 是商務書信的銜接語，後接名詞短語而非完整子句。this concerns… 以現在式直接界定目前訊息的主題；19 May 前置修飾 filming request。','收件人可立即把此信配對到既有申請，不需重新閱讀所有背景；同時避免把 request 寫成已獲批准的 booking。','Further to + reply/email/meeting, this concerns + matter.','Further to your email, this concerns our 8 June venue request.','Further to 較正式，簡潔版本可用 Thank you for your reply about…。request 仍表示待處理，不能改成 confirmed booking。this 的指涉必須在同句清楚。','哪一個詞保留了「仍是申請、尚未批准」的狀態？'),
      unit('計劃內容與選址推論｜future plan + so','planned content, so + evaluative conclusion',[
        ['will show famous landmarks worldwide','will 表已規劃的影片內容'],['so','連接根據前文作出的結果／推論'],['the Peak is an ideal Hong Kong location','現在式評價選址適切性'],['for “Around the World with You”','介詞短語連結影片與歌曲']
      ],'第一分句以 will 描述影片計劃；so 引出根據「世界地標」概念作出的選址推論。ideal 是主語補語，Hong Kong 前置限定 location 的地區角色。','把歌曲、影片概念和場地建議放在同一句，讓經理理解 Peak 並非隨意選址，而是配合全球地標主題。','S + will + planned content, so + proposed option + is + evaluative complement.','The campaign will feature local heritage, so the market is an appropriate filming location.','so 表推論，不等於已證明場地一定 ideal；評價須由其後證據支持。worldwide 與 Hong Kong location 的層級要清楚。','若只寫 the Peak is ideal 而沒有 so 前的內容，說服力少了甚麼？'),
      unit('低比例焦點 + 縮減關係結構｜Only X% / surveyed while…','Only + percentage + of + population + past-participle modifier + finite verb.',[
        ['Only 27%','焦點副詞 + 百分比，突出低認知率'],['of international travellers','界定母群體'],['surveyed while transiting through Hong Kong airport','過去分詞縮減關係結構；while -ing 補調查情境'],['recognised the Peak','主要過去式謂語']
      ],'surveyed 可展開為 who were surveyed；while transiting 的邏輯主語是 travellers。Only 的作用域是 27%，而不是排除其他旅客身份。整句以過去式報告既有調查結果。','完整保留樣本、調查情境和指標，避免把 27% 誇大成「只有 27% 的所有國際旅客」。低比例自然建立需要提升知名度的問題。','Only + X% of + population + surveyed while + -ing + V-ed + object.','Only 35% of visitors surveyed after the event remembered the sponsor.','不可刪去受訪群體或調查情境；while transiting 的主語必須與 travellers 一致。recognised 是辨認，不等於曾到訪或喜歡。','27% 的母群體究竟是誰？句中哪部分防止過度概括？'),
      unit('前置原因 + 被動分詞修飾 + 審慎結果｜Because / could','Because + evidence clause, proposed action + could + expected effect.',[
        ['Because','引導原因從屬子句'],['landmarks seen in television, films and music videos','seen 為過去分詞，縮減 which are seen'],['are widely recognised','一般現在式被動，概括調查模式'],['could raise its profile','could 表可能效益；its 回指 the Peak']
      ],'Because 子句提供推論依據；seen… 後置修飾 landmarks。主句用 could 而非 will，保留「媒體曝光可能提升知名度」的條件性。raise one’s profile 是提升知名度的搭配。','先交代其他地標的媒體認知證據，再提出影片的潛在效益；讀者可分辨資料與建議者推論。','Because + observed pattern, + action + could + V + outcome.','Because short videos are widely shared, the campaign could reach a larger audience.','相關性不自動證明因果，故用 could 較準確。its 必須有唯一先行詞；不要把 widely recognised 改寫成所有人都認識。','為甚麼主句用 could，而不是 will definitely？'),
      unit('動名詞主語 + so 推論 + 代詞回指｜Visiting… / this / them','Gerund subject + superlative finding, so + this action + could + V + pronoun.',[
        ['Visiting landmarks','-ing 動名詞短語作主語'],['was the most enjoyed activity','最高級補語，報告調查排序'],['among surveyed travellers from the USA and Europe','限定調查群體'],['so this exposure could attract more of them','this exposure 回指影片曝光；them 回指該旅客群體']
      ],'Visiting landmarks 在此是活動名稱式的動名詞主語，配單數 was。so 引出應用層面的推論；could 再次標示可能而非保證。more of them 表示該群體中更多人。','把旅客興趣資料連到香港可能獲得的旅遊效益，同時保留群體和不確定性，形成可審議的說服鏈。','Activity + was the most + p.p. + among + group, so this + exposure/change + could + V + more of them.','Trying local food was the most popular activity, so this feature could attract more of these visitors.','最高級只適用於該調查及選項；them 的先行詞須清楚。attract more 不等於已產生訪港人數，仍是預期。','this exposure 和 them 各自回指甚麼？若指涉不清可怎樣重寫？'),
      unit('需求、被動補語與分號並列｜would need / ; / should','We would need + object + past-participle complement + time; related expectation + should + V.',[
        ['We would need','在獲批情境下提出必要安排'],['the whole Sky Deck building closed','受詞 + 過去分詞補語：建築物處於關閉狀態'],['after business hours, from midnight to 6 a.m.','一般時段 + 精確時間同位補充'],[';','連接兩個緊密相關的完整分句'],['should take only six hours','should 表合理預計；only 限定時長']
      ],'need + object + past participle 表示要求某物達到某狀態。分號前後均可獨立成句：前句交代封閉條件，後句交代預計時長。would 和 should 共同保留方案仍待批准／估算的語氣。','把營運影響及緩解安排放在同一資訊組，讓董事會可衡量關閉範圍、時間及持續多久。','We would need + place/object + p.p. + time; the process should take only + duration.','We would need the hall cleared after lessons; setup should take only one hour.','分號不可用於連接殘缺片語；closed 是 building 的補語，不是主要謂語。would need 不是已確定安排，should take 也不是保證。','為甚麼這裏用分號，而不是只用逗號？'),
      unit('限制焦點 + 主語補語列舉｜The only… are…','The only + category + are + item A and item B.',[
        ['The only heavy items','only 限定「重型器材」這個集合'],['are','複數連繫動詞'],['an approximately 60 kg camera crane','冠詞 + 約數重量 + 複合名詞'],['and 45 kg lights with stands','平行列出第二件重型器材']
      ],'主語是複數 items，所以用 are；其後兩個名詞短語作主語補語。only 表示其他器材不屬超過門檻的 heavy items，而不是說現場只有兩件器材。approximately 降低測量的絕對性。','直接回答經理最關心的重量門檻，篩走輕型器材，減少資訊負荷。','The only + restricted category + are + A and B.','The only items over 20 kg are a 25 kg speaker and two 30 kg stands.','only 的作用域要清楚；不要誤寫成 Only the heavy items are…（意思不同）。重量作前置修飾時通常寫 60 kg，不加複數 s。','only 排除的是所有其他器材，還是只排除其他「重型」器材？'),
      unit('總述 + 冒號解釋｜quiet: we will…','general assurance: specific measure, and related action.',[
        ['Filming will be quiet','先給結論式保證'],[':','引出如何保持安靜的具體解釋'],['we will use only a small CD player','only 限定設備規模'],['and the band will mime to it','並列相關安排；it 回指 CD player／其播放內容']
      ],'冒號後不是另一個無關論點，而是具體化 quiet 的措施。兩個 will 分句呈現計劃；only 聚焦小型播放器，mime to 表示配合錄音對口形演出。','先回答噪音疑慮，再立即提供可核實措施，令保證不只是空泛形容詞。','Outcome/assurance: we will + measure, and + related action.','The rehearsal will be quiet: we will use headphones, and performers will speak softly.','冒號前須有可獨立成立的總述。it 的指涉應清楚；quiet 是相對判斷，不能延伸成完全沒有任何聲音。','冒號後兩項措施如何共同支持 quiet？'),
      unit('多層保障鏈｜colon + only + with no + so','commitment: restricted access, with no + prohibited action, so + intended result.',[
        ['We will keep the location strictly confidential','主要承諾；keep + object + adjective complement'],[': only the production team will know it','冒號解釋保密範圍；only 限定知情者'],['with no social-media posts','with + no + 名詞短語補充禁制'],['so no fans will gather','so 引出預期結果']
      ],'keep the location confidential 是受詞補語結構。冒號後依次說明誰可知情、哪種行為被禁止及希望避免的結果。it 回指 location；so 建立措施到結果的因果／推論鏈。','對場地方而言，這組層次把抽象「保密」轉成可執行控制，並明確連到人群管理疑慮。','We will keep + information + confidential: only + group + will know it, with no + disclosure, so + intended result.','We will keep the schedule confidential: only staff will know it, with no public posts, so crowds can be avoided.','will know / no posts 可作承諾，但 no fans will gather 是預測，不能視為絕對保證。social-media 作前置複合修飾需連字號。','這句中哪些是可控制的措施，哪一項只是預期結果？'),
      unit('委婉請求批准｜would be grateful for','We would be grateful for + decision/support/approval.',[
        ['We','代表申請機構'],['would be grateful','would 表委婉態度，不是過去時'],['for','固定介詞，連接感謝與所求事項'],['the board’s approval','所有格指出決策者；approval 仍未取得']
      ],'would be grateful for 是正式而壓力較低的請求語塊；名詞 approval 作 for 的受詞。board’s 所有格表示批准來自董事會。','在提供所有保障後，結尾把下一步交回有決策權的讀者，保持尊重且不假定結果。','We would be grateful for + N.','We would be grateful for the committee’s consideration.','不要寫 grateful to the approval；若接動作可用 We would be grateful if you could…。此句不表示批准已獲得。','哪個語法選擇清楚保留了董事會仍有決定權？'),
      unit('正式敬辭與機構署名｜complimentary close','Yours sincerely, + name + organisation',[
        ['Yours sincerely,','與 Dear Ms Ma 配對的英式敬辭'],['Starsky Chung','發信人姓名'],['North Star Artists','所代表機構']
      ],'這是文體格式單位，不是普通句子。已知收件人姓名，因此 Yours sincerely 合適；署名以姓名及機構確立發信角色。','簡潔收尾維持正式關係，避免在批准請求後再加入新論點。','Yours sincerely,\nName\nOrganisation','Yours sincerely,\nJordan Lee\nDrama Society','不可把 faithfully 與已指名稱呼機械混用；不得自行加上未提供職銜。換行和標點應與整封電郵一致。','這個敬辭與開首稱呼如何形成一組？'),
    ],
    C: [
      unit('時間軸開場｜On + date / while / when','On + date, subject + past continuous + place, while + -ing + when + past event.',[
        ['On 13 March','句首日期狀語，建立時間座標'],['was walking near his home','過去進行式，交代背景中的持續動作'],['while talking to his girlfriend','縮減時間子句；邏輯主語同為 Mark'],['when he encountered Ruari King','when + 過去式，標示背景中出現的事件']
      ],'過去進行式建立當時正在進行的背景；while + -ing 加入同步動作；when 子句以簡單過去式帶入關鍵相遇。Bubblegum’s Mark Nelson 用所有格形式標示人物所屬樂隊。','新聞式開首一次交代日期、人物、地點及相遇前情，讓讀者先掌握中性時間線，再閱讀各方指控。','On + date, + person + was/were + -ing + place, while + -ing + when + event.','On 4 June, the student was leaving the hall while speaking to a friend when the accident occurred.','while 的隱含主語必須與主句主語一致；when 事件不要誤寫成持續背景。長句仍要避免堆入未經證實的細節。','哪個動作是背景，哪個事件推動敘事向前？'),
      unit('中性版本過渡｜available accounts / what-clause','The available accounts give + evaluative difference + versions of + wh-clause.',[
        ['The available accounts','available 限定目前可取得的資料，不聲稱完整'],['give sharply different versions','give + object；sharply 修飾 different'],['of what happened next','what 引導名詞性子句，作 versions of 的補語']
      ],'what happened next 採陳述語序，不是直接問句。accounts 在此指各方敘述；available 和 versions 共同保留證據仍有分歧的狀態。','這句在兩組來源之間建立中立路標，先告訴讀者「版本不同」，但不預先裁定哪一方真實。','The available accounts give + different/conflicting + versions of + what/how + clause.','The available reports give conflicting versions of how the damage occurred.','不要在名詞性 wh 子句中加入 did；sharply different 是差異評價，仍需下文具體展示。available 不等於已核實。','這句如何做到標示矛盾而不先判定真偽？'),
      unit('指控歸屬、轉折與動作鏈｜claimed / however / while','Source A claimed that… . Person B, however, said + alternative account. Person B also said that…',[
        ['Gossip Week claimed that…','claimed that 把未證實指控歸屬來源'],['Mark, however, said…','however 插入主語後，以逗號標示對立版本'],['tripped while walking backwards','while + -ing 交代同時動作'],['taking photographs and not looking…','兩個 -ing 片語補充當時行為'],['tried to help King to his feet','try to + V；help + object + to + position']
      ],'三句把「雜誌指控」「Mark 的跌倒解釋」「Mark 聲稱曾協助」分開。claimed / said 都是來源標記；however 管理版本對立。walking、taking、not looking 的邏輯主語均是 King。','讀者能清楚分辨誰提出哪個版本；動作鏈把 Mark 的反駁寫成可理解的因果敘述，而非作者口吻的事實判決。','A claimed that + allegation. B, however, said + alternative, while + -ing. B also said that + further response.','The report claimed that Lee ignored the warning. Lee, however, said the sign was hidden while workers were moving equipment.','claimed 不等於證明虛假，也不等於事實；每個代詞及分詞主語須唯一。to his feet 是恢復站立的慣用表達，不能逐字改成 on his feet 而不檢查搭配。','把 claimed 或 said 刪去後，新聞的證據責任會發生甚麼變化？'),
      unit('相反證詞並置｜claimed that / In contrast','A claimed that + condition. In contrast, B said + contradictory observation.',[
        ['claimed that he was seriously injured and unable to walk','that 子句內兩個並列主語補語'],['In contrast,','句首篇章標記，明示版本對照'],['got back on his feet','get back + 介詞短語，表示恢復站立'],['continued moving around taking photographs','continue + -ing；taking photographs 補充移動時的行為']
      ],'injured 與 unable to walk 共用 was，形成平行描述。In contrast 不只是增加另一資料，而是要求讀者比較前述「不能走」與其後「站起並走動拍照」。','用明確的對照組織矛盾證詞，同時保留 claimed / said 的來源界線，避免作者直接宣布 King 說謊。','A claimed that + state. In contrast, B said + incompatible observation.','The driver claimed that the car could not move. In contrast, a witness said it left the scene moments later.','對照只顯示不相容，不自動證明哪方真確。continued 後接 -ing；taking photographs 的主語須清楚是 King。','In contrast 在這裏比較的是哪兩個可觀察狀態？'),
      unit('人物描寫的來源分離｜portrayed / described / past perfect','Source A portrayed + person + as + adjective. Source B described + object + as + adjective and said that + past perfect.',[
        ['portrayed Mark as violent and dangerous','portray + object + as + complement，表示媒體塑造的形象'],['described him as gentle','describe + object + as + complement，歸屬 Malcolm 的評價'],['said that he had never behaved violently','said that + 過去完成式，回顧說話之前的經歷'],['also','把人物評價接到前一組事件矛盾']
      ],'portray…as 和 describe…as 形式相近但來源及立場不同。had never behaved 用過去完成式把「此前從未如此」定位在 Malcolm 過去說話之前；never 擴大到此前整段時間。','並排兩種人物形象而不混成作者判斷；讀者可看到雜誌的負面框架及熟人的反向 character evidence。','A portrayed + person + as + adjective. B described + pronoun + as + adjective and said that + past perfect.','The article portrayed the coach as careless. A colleague described her as responsible and said she had never ignored safety rules.','人物評價仍是來源說法，不是客觀定論。past perfect 的時間基準要清楚；him / he 必須唯一回指 Mark。','為甚麼第二句用 had never behaved，而不是單純 has never behaved？'),
      unit('由概括到個案｜present perfect + passive action chain','General group + have reported + pattern. Named person + was + p.p., + coordinated past actions.',[
        ['Other celebrities have reported','現在完成式把過往個案連到目前議題'],['troubling encounters with photographers','reported 的受詞，概括事件類別'],['was followed late at night','一般過去式被動，受害者置於焦點'],['felt threatened and contacted the police','兩個並列過去式動詞'],['several times for protection','頻率 + 行動目的']
      ],'第一句以現在完成式建立「已有其他相關報告」的背景；第二句轉入 Donna Rae 的具體過去個案。被動 was followed 強調她承受的行為，其後 felt / contacted 交代反應。','段落先建立不是孤立事件，再用具名個案及可核實行動支持；敘事由概括到具體，方便讀者跟進。','Others have reported + pattern. Person + was + p.p., felt + complement and + past action.','Other residents have reported similar problems. One tenant was followed, felt unsafe and contacted security twice.','have reported 只表示有報告，不證明全部指控。Other celebrities 須確有多於一人；several times 是數量主張，不可自行誇大。','現在完成式與下一句簡單過去式各負責哪一層資訊？'),
      unit('被動受傷 + when 事件 + -ing 結果｜cutting','Person + was injured when + agent + past action, + -ing result.',[
        ['Actor Bernie Lee was injured','一般過去式被動，焦點放在受傷者及結果'],['when a photographer pushed a camera into his face','when 子句交代造成受傷的事件及施事者'],['cutting his nose','逗號後 -ing 分詞補充事件造成的結果'],['his','回指 Bernie Lee，而非 photographer']
      ],'主句被動隱去主要施事者，when 子句再具體指出 photographer 的動作。cutting 是補充性結果分詞，可理解為 which cut his nose；其邏輯來源是前面整個推相機事件。','最後一句用緊湊因果鏈概述相似事件，既保留受害者焦點，又交代傷害如何發生。','Person + was injured when + agent + V-ed + object, + -ing + result.','A spectator was hurt when a barrier fell forward, striking his shoulder.','-ing 分詞在此表結果，不是目的；若主語或代詞可能歧義，改用 which cut Bernie Lee’s nose。不要把簡述當成完整事故調查。','cutting his nose 表示目的還是結果？若有歧義可如何改寫？'),
    ]
  };

  const expected = {A:9,B:12,C:7};
  for (const [task,count] of Object.entries(expected)) {
    if (analyses[task].length !== count) throw new Error(`Stage 5 analysis count mismatch for Task ${task}: ${analyses[task].length}/${count}`);
    Object.freeze(analyses[task]);
  }

  window.EDMUND_2015_B2_STAGE5_ANALYSES = Object.freeze({
    version:'2015-b2-stage5-analysis-v1',
    authority:'English_Sentence_Structures_Pedagogical_Analysis_TC.pdf',
    framework:Object.freeze(['focus','form-meaning','context-effect','transfer','limits','prompt']),
    analyses:Object.freeze(analyses)
  });
})();
