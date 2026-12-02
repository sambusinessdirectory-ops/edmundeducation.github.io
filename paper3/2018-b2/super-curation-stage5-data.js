(() => {
  'use strict';

  const structurePhrases = Object.freeze({
    'T8-TITLE':['Funding Report on'],
    'T8-H1':['Introduction'],
    'T8-S1':['Because','this report compares'],
    'T8-H2':['Gamezstart'],
    'T8-S2':['is the best-known','for board-game companies'],
    'T8-S3':['As a global online platform','it allows us to'],
    'T8-S4':['that matches','giving us'],
    'T8-S5':['However','may be ignored','if it appears'],
    'T8-S6':['If the target is not reached','may have to be','wasting'],
    'T8-S7':['must also'],
    'T8-S8':['therefore','especially because'],
    'T8-H3':['Acorn Grant'],
    'T8-S9':['Sponsored by','provides a one-off award of'],
    'T8-S10':['also receives','for one year'],
    'T8-S11':['Nevertheless','only one of'],
    'T8-S12':['has a reputation for'],
    'T8-S13':['This could','that Griffin Workshop values'],
    'T8-H4':['Conclusion'],
    'T8-S14':['Overall','both options','but Griffin must balance','against'],
    'T9-F1':['Subject: Re:'],
    'T9-F2':['Dear Jacky'],
    'T9-S1':['Thank you for'],
    'T9-S2':['We would like to'],
    'T9-S3':['Could we book','on Wednesday 2 May','from 6 p.m.','to 9 p.m.','for 32 players'],
    'T9-S4':['will pay'],
    'T9-S5':['As we are booking','would you be able to'],
    'T9-S6':['has confirmed that','will attend as'],
    'T9-S7':['Could you also'],
    'T9-S8':['Please let me know whether'],
    'T9-S9':['look forward to hearing'],
    'T9-F3':['Yours sincerely'],
    'T9-F4':['Griffin Workshop'],
    'T10-F1':['Subject: Feedback on'],
    'T10-F2':['Hi Ryan'],
    'T10-S1':['Thank you for your work on'],
    'T10-S2':['has been successful:','most surveyed parents and teenagers responded positively'],
    'T10-S3':['also appealed strongly to','with most saying'],
    'T10-S4':['However, most'],
    'T10-S5':['Since','may reject','could you please'],
    'T10-S6':['This should','while preserving'],
    'T10-S7':['Most respondents in both groups'],
    'T10-S8':['is the main issue','so could you please'],
    'T10-S9':['Thank you again'],
    'T10-S10':['Please complete','by 27 April'],
    'T10-S11':['Let me know if'],
    'T10-F3':['Best'],
    'T10-F4':['Sammy']
  });

  // Golden Manual Stage 5 contract: keep the content/genre decision separate from
  // the reusable language lesson. Each record also states a transferable frame and
  // a short register/accuracy guardrail so the benchmark is not presented as the
  // only possible answer.
  const sentenceAnalyses = Object.freeze({
    'T8-TITLE': {
      why: '標題同時交代文類及項目名稱，讓公司同事一眼知道這是一份內部融資比較報告。',
      structure: 'Funding Report on 是名詞片語標題；on 後接要研究或比較的項目，不需要寫成完整句。',
      pattern: 'Funding Report on + 項目／議題',
      usage: '適合正式內部報告；標題要具體、中性，避免宣傳口號或先下結論。'
    },
    'T8-H1': {
      why: 'Introduction 清楚標示報告的目的與範圍，將背景交代跟後面的方案比較分開。',
      structure: 'Introduction 是單一名詞作小標題；標題下的首句才負責交代原因、目的及比較對象。',
      pattern: 'Introduction',
      usage: '正式報告可用名詞式小標題，但毋須把每個小標題寫成完整句。'
    },
    'T8-S1': {
      why: '先交代製作及開發桌遊成本高的比較理由，再界定兩個融資選項；沒有誇大成 Griffin 已經缺乏資金或已作決定。',
      structure: 'Because 引導前置原因子句，主句用 this report compares 直接陳述報告目的，冒號再列出兩個選項。',
      pattern: 'Because + 原因子句, this report compares + 數量／類別 + options for + 項目: A and B.',
      usage: '適合正式比較報告的開場；原因要有證據，冒號後的項目必須跟全文實際比較的選項一致。'
    },
    'T8-H2': {
      why: '用 Gamezstart 作獨立小標題，讓讀者先集中檢視第一個方案的優點與風險。',
      structure: 'Gamezstart 以專有名詞直接作小標題，跟後面的 Acorn Grant 形成平行結構。',
      pattern: '方案名稱作小標題',
      usage: '比較報告的平行小標題應採用相同層級及格式，方便讀者逐項對照。'
    },
    'T8-S2': {
      why: '先界定 Gamezstart 的服務及其在桌遊融資網站中的地位，為後面的功能與風險提供背景。',
      structure: 'is the best-known 是 be 動詞加最高級形容詞；for board-game companies 用介詞片語收窄比較範圍。',
      pattern: 'X is the best-known + 服務／平台 + for + 特定使用者。',
      usage: '最高級必須保留來源的比較範圍；不能擴大成所有行業或全球所有融資網站中最知名。'
    },
    'T8-S3': {
      why: '把平台的全球網上性質、宣傳功能及吸引世界各地投資者的結果整合成一項連貫優點。',
      structure: 'As a global online platform 是前置身分片語；it allows us to 後接 advertise 及 attract 兩個平行動詞。',
      pattern: 'As a + 身分／類別, it allows + 人 + to + 動詞 A and + 動詞 B + 範圍。',
      usage: '適合解釋「身分帶來功能」；兩個動詞要由同一主語執行，範圍詞 worldwide 不可脫離來源。'
    },
    'T8-S4': {
      why: '說明自訂融資目標如何配合製作及進一步開發成本，並以克制語氣解釋其彈性價值。',
      structure: 'that matches 是修飾 funding target 的限定關係子句；giving us 是現在分詞結果片語，說明前述安排帶來的效果。',
      pattern: 'We can set + 名詞 + that + 動詞..., giving us + 結果／好處。',
      usage: '適合把功能連到實際價值；分詞片語的邏輯主語及結果必須清楚，避免照抄廣告式誇張字眼。'
    },
    'T8-S5': {
      why: '用轉折引入第一項風險，並保留「可能被忽略」的證據力度，而不是把個案寫成必然結果。',
      structure: 'However 標示由優點轉到缺點；may be ignored 是情態動詞加被動語態；if it appears 提出風險成立的條件。',
      pattern: 'However, + 對象 + may be + 過去分詞 + if + 條件子句。',
      usage: '適合風險評估；may 及 if 不可省略，否則會把有條件的可能性錯寫成事實。'
    },
    'T8-S6': {
      why: '把未達目標、可能放棄項目及浪費時間心力串成完整因果，同時保留不確定性。',
      structure: 'If the target is not reached 是前置被動條件子句；may have to be abandoned 表示可能被迫放棄；wasting 補充結果。',
      pattern: 'If + 對象 + is not + 過去分詞, + 對象 + may have to be + 過去分詞, -ing + 結果。',
      usage: '適合描述條件風險而非預言；-ing 片語必須清楚承接整個主句所造成的結果。'
    },
    'T8-S7': {
      why: '先交代寄送成品給每位投資者的義務，為下一句的國際運費風險建立必要原因。',
      structure: 'must 表達不可省略的義務；also 把這項成本責任加入前面的風險清單。',
      pattern: 'We must also + 動詞 + 受詞 + to／for + 每位對象。',
      usage: 'must 只用於已核實的必要責任；不能用來表達一般建議或尚未確認的安排。'
    },
    'T8-S8': {
      why: '解釋國際運費可能大量消耗融資，並以桌遊重量說明原因，沒有把單一個案誇大成必然損失。',
      structure: 'could 保留風險語氣；therefore 連接上一句義務與結果；especially because 再補充最關鍵原因。',
      pattern: '結果主語 + could therefore + 動詞 + 影響, especially because + 原因子句。',
      usage: '適合正式因果分析；could 不可改成 will，原因也要跟前句已建立的責任直接相關。'
    },
    'T8-H3': {
      why: 'Acorn Grant 另起小節，清楚轉到第二個融資方案，方便跟 Gamezstart 作平行比較。',
      structure: 'Acorn Grant 以專有名詞直接作小標題，跟 Gamezstart 保持相同層級。',
      pattern: '第二個方案名稱作平行小標題',
      usage: '兩個比較方案的小標題格式應一致，不應在其中一個標題先加入評價。'
    },
    'T8-S9': {
      why: '同一句準確交代 MelakaBank 的贊助身分及一次性 HK$250,000 獎金，集中呈現核心資助。',
      structure: 'Sponsored by 是過去分詞片語前置並修飾 Acorn Grant；主句用 provides a one-off award of 引出金額。',
      pattern: 'Sponsored by + 機構, + 計劃 + provides a one-off award of + 金額。',
      usage: '適合濃縮贊助者與實質資助；分詞片語必須修飾緊接的名詞，one-off 不可遺漏。'
    },
    'T8-S10': {
      why: '把財務及宣傳兩類顧問支援和一年期限完整放在同一句，補充獎金以外的得益。',
      structure: 'also receives 表示額外所得；financial and advertising advice 是平行名詞組；for one year 交代時限。',
      pattern: 'The winner also receives + 支援 A and 支援 B + for + 時段。',
      usage: '列舉合併資料時不可漏掉服務類別或時限；advice 是不可數名詞。'
    },
    'T8-S11': {
      why: '先評估競爭激烈，再用 2017 年一名得獎者對 287 名申請者的數據直接支持判斷。',
      structure: 'Nevertheless 由優點轉入限制；冒號把概括判斷 competition is fierce 與具體證據 only one of 287 連起來。',
      pattern: 'Nevertheless, + 評估: only + 數量 + of + 總數 + 動詞 + 時間。',
      usage: '冒號後必須真正證明前面的評估；保留申請者基數及年份，不自行換算未印出的百分比。'
    },
    'T8-S12': {
      why: '加入第二項 Acorn 風險，同時用「有這種名聲」保留來源限制，沒有寫成已證實操控。',
      structure: 'Moreover 加入同類缺點；has a reputation for 後接 exerting 動名詞，將內容標示為聲譽性說法。',
      pattern: 'Moreover, + 對象 + has a reputation for + -ing + 影響。',
      usage: '適合轉述未獨立證實的聲譽；不能刪去 reputation for 而把意見改寫成確定事實。'
    },
    'T8-S13': {
      why: '把前句的控制風險連回 Griffin 重視獨立的公司取態，形成有依據而克制的影響評估。',
      structure: 'This 回指前述控制；could threaten 保留推論語氣；that Griffin Workshop values 是修飾 independence 的關係子句。',
      pattern: 'This could + 影響動詞 + 名詞 + that + 組織 + values。',
      usage: 'This 必須有清楚前指，could 表示合理可能而非既定後果；關係子句要連到已核實的評估準則。'
    },
    'T8-H4': {
      why: 'Conclusion 提示讀者由逐項分析轉入整體權衡，不再新增未討論的資料。',
      structure: 'Conclusion 是正式報告的名詞式結語小標題，下面應綜合而非重複全文。',
      pattern: 'Conclusion',
      usage: '結論段只綜合已分析的得失；若題目沒有要求，毋須虛構最終選擇。'
    },
    'T8-S14': {
      why: '總結兩個方案都有支援價值但各有風險，保持比較目的，沒有代公司宣布已選定其中一個。',
      structure: 'Overall 作總結副詞；both options 概括共同點；but Griffin must balance 帶出決策者的權衡責任；against 再引出四項風險。',
      pattern: 'Overall, both + 選項 + offer + 共同優點, but + 決策者 + must balance + benefits against + 風險清單。',
      usage: '適合比較報告結論；風險清單只可綜合正文已處理的內容，不能在結尾加入新決定。'
    },

    'T9-F1': {
      why: '保留題目提供的主旨並用 Re: 顯示這是回覆，讓 Jacky 能連接原有預訂電郵往來。',
      structure: 'Subject: Re: 後接原有主旨；Re: 表示回覆同一電郵線，而不是另開新議題。',
      pattern: 'Subject: Re: + 原有主旨',
      usage: '回覆電郵應保留題目提供的主旨；不要自行改寫到失去原有預訂脈絡。'
    },
    'T9-F2': {
      why: '收件人姓名已知，Dear Jacky, 在外部商務往來中既禮貌又不過分疏離。',
      structure: 'Dear Jacky 示範 Dear + first name 的稱呼格式，名字後用逗號；它不是正文內容點。',
      pattern: 'Dear + 收件人名字,',
      usage: '適用於已有往來且題目以名字稱呼的收件人；稱呼形式要跟結語配對。'
    },
    'T9-S1': {
      why: '先感謝對方早前來信，簡短承接已提供的資料，再自然進入具體預訂要求。',
      structure: 'Thank you for 後接名詞片語 your earlier email，構成直接而專業的感謝句。',
      pattern: 'Thank you for + 名詞／-ing。',
      usage: '商務開場應簡潔；感謝句屬禮貌語，不能當作新的事實或安排。'
    },
    'T9-S2': {
      why: '先說明活動名稱及擬選場地，為下一句的日期、時間、桌數和人數要求建立完整語境。',
      structure: 'We would like to 用情態形式禮貌表達意向；arrange 後接活動，at 再交代場地。',
      pattern: 'We would like to arrange + 活動 + at + 地點。',
      usage: 'would like to 表示己方意向，不代表場地方已批准；場地名稱必須跟最終決定一致。'
    },
    'T9-S3': {
      why: '把八張桌、日期、三小時時段及 32 人一次放入可直接答覆的預訂問題，避免資料散落。',
      structure: 'Could we book 是禮貌一般疑問句；on Wednesday 2 May、from 6 p.m. to 9 p.m. 及 for 32 players 依序補足日期、時段和人數。',
      pattern: 'Could we book + 數量／設施 + on + 日期, from + 開始時間 to + 結束時間, for + 人數?',
      usage: '適合向供應者提出完整預訂；各介詞所帶資料不能互換，問句也不能寫成已獲確認。'
    },
    'T9-S4': {
      why: '直接回答 café 關於付款人的問題，清楚表明 Griffin 已決定承擔所有參加者費用。',
      structure: 'Griffin Workshop 作明確主語；will pay 表達己方已決定的未來責任；for all participants 界定受益範圍。',
      pattern: '機構 + will pay + 費用 + for + 對象。',
      usage: 'will 可用於己方已確認的承諾；不要用它把對方尚未答覆的安排寫成已批准。'
    },
    'T9-S5': {
      why: '以前置理由支持 50% 折扣要求，同時保持問句，清楚區分「獲准提出要求」與「折扣已批准」。',
      structure: 'As we are booking 引導原因子句；would you be able to 是較委婉的能力／可行性問句；offer us 帶雙受詞。',
      pattern: 'As + 理由子句, would you be able to offer + 人 + 優惠／安排?',
      usage: '適合有理據的商務議價；50% 必須保持為請求，不能改成陳述句或寫入尚未觸發的 40% 後備方案。'
    },
    'T9-S6': {
      why: '只在 Eric 回覆後才把他寫成已確認出席，並同時交代 special guest 的角色。',
      structure: 'has confirmed 是現在完成式，連接較早回覆與目前確認狀態；that he will attend as 完整交代未來行動及身分。',
      pattern: '人 + has confirmed that + 代名詞 + will + 動詞 + as + 身分。',
      usage: '適合報告已取得的最終確認；若仍只是邀請或推測，不能使用 has confirmed。'
    },
    'T9-S7': {
      why: '把已獲內部批准的宣傳支援轉成向 café 提出的第二項請求，不假設對方已經執行。',
      structure: 'Could you also 引出附加禮貌請求；email 及 invite 是由同一主語執行的平行動詞。',
      pattern: 'Could you also + 動詞 A + 受詞 and + 動詞 B + 代名詞 + to + 行動?',
      usage: 'also 應承接前面的主要要求；仍是對外請求，因此要保留問句形式。'
    },
    'T9-S8': {
      why: '要求對方確認整套安排是否可行，避免把桌數、折扣或宣傳要求當作已經完成。',
      structure: 'Please let me know 引出回覆要求；whether 後接陳述語序的間接疑問子句 these arrangements are possible。',
      pattern: 'Please let me know whether + 主語 + be／動詞 + 補語。',
      usage: 'whether 子句不用直接問句倒裝；arrangements 概括前文多項請求而不新增承諾。'
    },
    'T9-S9': {
      why: '以合作而專業的語氣結束正文，提示等待對方回覆而不施壓。',
      structure: 'look forward to hearing 示範 look forward to + -ing；to 在這裡是介詞，不接動詞原形。',
      pattern: 'We look forward to + -ing／名詞。',
      usage: '適合正式或半正式商務收尾；避免誤寫成 look forward to hear。'
    },
    'T9-F3': {
      why: '開頭已指名 Jacky，所以 Yours sincerely, 是跟稱呼一致的正式結語。',
      structure: 'Yours sincerely 是固定結語，後接逗號並另起一行寫署名。',
      pattern: 'Dear + 姓名 ... Yours sincerely,',
      usage: '已知收件人姓名時使用；不要跟 Dear Sir or Madam 混配。'
    },
    'T9-F4': {
      why: '署名同時列出 Sammy Tsang 及 Griffin Workshop，讓外部收件人清楚辨認個人與代表機構。',
      structure: 'Sammy Tsang 及 Griffin Workshop 各佔一行，構成姓名加代表機構的兩層署名；不需要再寫成句子。',
      pattern: '姓名\n代表機構',
      usage: '對外商務電郵宜保留機構身分；署名不得加入題目未提供的職銜。'
    },

    'T10-F1': {
      why: '自訂主旨以中性語氣交代「回饋」及作品名稱，讓 Ryan 預先知道電郵目的而不感到被責罵。',
      structure: 'Subject: Feedback on 後接具體項目及 artwork；on 表示回饋所針對的對象。',
      pattern: 'Subject: Feedback on + 項目／作品',
      usage: '工作電郵主旨要具體、客觀；避免 awful、problem 等帶責備意味的字眼。'
    },
    'T10-F2': {
      why: 'Hi Ryan, 配合已有合作關係，保持友善而專業，適合後續提出修訂要求。',
      structure: 'Hi Ryan 示範 Hi + first name 的半正式稱呼，名字後用逗號；語氣比 Dear Ryan 較自然。',
      pattern: 'Hi + 同事／合作對象名字,',
      usage: '只適合已有工作關係的收件人；不應因友善稱呼而把正文寫成隨便或尖銳。'
    },
    'T10-S1': {
      why: '在提出批評前先肯定 Ryan 的付出，直接落實「不要令畫師不快」的語氣要求。',
      structure: 'Thank you for your work on 後接具體項目，以名詞片語表達感謝而不作無證據的品質保證。',
      pattern: 'Thank you for your work on + 項目。',
      usage: '適合回饋電郵開場；感謝付出不等於宣稱所有作品都成功。'
    },
    'T10-S2': {
      why: '先說地圖設計的成功，再用受訪家長及青少年的多數正面反應支持評價，沒有虛構精確百分比。',
      structure: 'has been successful 用現在完成式連接測試結果與目前評價；冒號後以 most surveyed parents and teenagers responded positively 提供證據。',
      pattern: '項目 + has been successful: most surveyed + 群組 + responded + 評價副詞。',
      usage: 'most 必須配合 surveyed 收窄樣本；冒號後的證據要直接支持前面的成功判斷。'
    },
    'T10-S3': {
      why: '補充卡牌對受訪青少年的正面反應，並以 most 表達圖表可支持的多數，而非自行估算比例。',
      structure: 'also appealed strongly to 加入第二項成功；with most saying 是 with 複合片語，以現在分詞補充受訪者反應。',
      pattern: '項目 + also appealed strongly to + 群組, with most saying + 子句。',
      usage: 'with 片語只補充同一受訪群組的證據；保留 surveyed 及 most，避免擴大到所有青少年。'
    },
    'T10-S4': {
      why: '用 However 清楚對照上一句青少年的正面反應，準確指出受訪家長多數不喜歡卡牌設計。',
      structure: 'However, most 開啟反向結果；surveyed 修飾 parents，disliked 用過去式報告已完成問卷的反應。',
      pattern: 'However, most surveyed + 另一群組 + 過去式評價 + 對象。',
      usage: '適合呈現兩組受訪者的差異；most 不等於 all，surveyed 也不可省略。'
    },
    'T10-S5': {
      why: '把減少血量的要求連到家長購買決定及對暴力畫面的接受度，形成商業理由，而不是單純批評作品。',
      structure: 'Since 引導前置原因子句；may reject 保留可能性；they consider... 是省略關係代詞的修飾結構；主句用 could you please 提出禮貌要求。',
      pattern: 'Since + 原因及風險子句, could you please + 修改動詞 + 具體項目?',
      usage: '適合理由先行的敏感回饋；may 及問句語氣要保留，血量依據來自文字證據而非灰階圖片推測。'
    },
    'T10-S6': {
      why: '說明修改目標是提高家長接受度，同時保留卡牌對青少年的吸引力，平衡兩組受眾。',
      structure: 'This 回指減少血量；should 表達合理預期而非保證；make + object + comparative adjective 表示結果；while preserving 連接同步保留的優點。',
      pattern: 'This should make + 對象 + more + 形容詞 + to + 群組, while preserving + 原有優點。',
      usage: '適合解釋修訂目的；should 不可改成 will，因來源只支持預期而非必然成效。'
    },
    'T10-S7': {
      why: '準確綜合兩個受訪群組對地圖文字可讀性的共同問題，並避免編造圖表沒有印出的數值。',
      structure: 'Most respondents in both groups 作具體樣本主語；also 連接另一項問題；found + object + adjective + to-infinitive 表達判斷。',
      pattern: 'Most respondents in both groups also found + 對象 + 形容詞 + to + 動詞。',
      usage: 'respondents 及 both groups 必須保留樣本範圍；difficult to read 是結果，不是未經證明的原因。'
    },
    'T10-S8': {
      why: '先指明紅色文字是主要問題，再提出使用較深顏色的具體可執行修訂要求。',
      structure: 'is the main issue 先作診斷；so 連接診斷與行動；could you please 以禮貌問句提出修改。',
      pattern: 'X is the main issue, so could you please + 修改動詞 + 具體方案?',
      usage: '問題與修改方案要一一對應；保持問句及 darker colour，不加入來源沒有提供的新設計指示。'
    },
    'T10-S9': {
      why: '在連續指出問題後再次感謝 Ryan，降低批評的尖銳感並維持合作關係。',
      structure: 'Thank you again 重啟感謝語氣；for your effort 用名詞片語肯定付出而非保證成果。',
      pattern: 'Thank you again for + 名詞。',
      usage: '適合敏感回饋中的語氣緩衝；不要用空泛讚美抵銷後面清楚的修訂要求。'
    },
    'T10-S10': {
      why: '直接而有禮地交代已確認的 27 April 限期，不翻出 Ryan 以前遲交的舊事。',
      structure: 'Please complete 是禮貌祈使結構，後接具體成果；by 27 April 表示最遲完成時間。',
      pattern: 'Please complete + 修訂成果 + by + 日期。',
      usage: '適合已確認的工作期限；by 表示不遲於該日，日期必須精確，語氣毋須加入責備。'
    },
    'T10-S11': {
      why: '提供討論細節的出口，顯示修訂是合作程序而非單向斥責。',
      structure: 'Let me know 是直接但友善的回覆邀請；if you would like to 後接 discuss，表示收件人的意願。',
      pattern: 'Let me know if you would like to + 動詞 + any + 細節。',
      usage: '適合工作電郵的支援式收尾；if 子句是邀請，不應削弱前句已確認的限期。'
    },
    'T10-F3': {
      why: 'Best, 簡潔、友善而仍屬工作語域，配合 Ryan 與 Sammy 的既有合作關係。',
      structure: 'Best 是固定半正式結語，後接逗號並另起一行寫署名。',
      pattern: 'Best,\n姓名',
      usage: '適合熟悉的同事或合作對象；正式陌生收件人宜改用較正式結語。'
    },
    'T10-F4': {
      why: '以 Sammy 完成署名，配合內部工作關係及題目設定，不虛構職銜或部門。',
      structure: 'Sammy 以名字獨立一行作署名；這是格式元素而非完整句。',
      pattern: '名字獨立一行',
      usage: '內部合作電郵可只用名字；不得加入來源沒有提供的姓氏、職銜或聯絡資料。'
    }
  });

  const unit = (id, kind, text, fallbackWhy, fallbackStructure, evidence = [], keywords = []) => {
    const analysis = sentenceAnalyses[id] || {why:fallbackWhy, structure:fallbackStructure, pattern:'', usage:''};
    return Object.freeze({
    id, kind, text, why:analysis.why, structure:analysis.structure,
    pattern:analysis.pattern, usage:analysis.usage, evidence, keywords,
    structurePhrases: Object.freeze(structurePhrases[id] || [])
    });
  };

  const tasks = {
    A: {
      taskNumber: 8,
      title: 'Funding report on Escape to Hong Kong Island',
      shortTitle: '融資報告',
      genre: 'Internal funding report',
      writer: 'Sammy Tsang',
      reader: 'Griffin Workshop colleagues at the company meeting',
      purpose: 'Compare the advantages and disadvantages of Gamezstart and the Acorn Grant.',
      length: 'around 220 words',
      tone: 'Formal, measured and evidence-led',
      sourcePages: 'Data File pp. 3, 5–7 and verified podcast notes',
      nativeFields: ['game-answer-12', 'game-answer-13'],
      ledger: [
        ['8.1a','best-known board-game funding website','T8-S2'],['8.1b','advertise and attract investors','T8-S3'],
        ['8.1c','flexible production/development target','T8-S4'],['8.1d','online/global funding worldwide','T8-S3'],
        ['8.2a','may be ignored beside a big company','T8-S5'],['8.2b','miss target, abandon project, waste effort','T8-S6'],
        ['8.2c','costly international shipping for heavy games','T8-S7–S8'],['8.3a','sponsored by MelakaBank','T8-S9'],
        ['8.3b','one-off HK$250,000','T8-S9'],['8.3c','financial and advertising advice for one year','T8-S10'],
        ['8.4a','one winner from 287 applications','T8-S11'],['8.4b','reputation for control','T8-S12'],
        ['8.4c','Griffin values independence','T8-S13']
      ],
      checklist: ['Report title and clear section headings','Both options receive advantages and disadvantages','All 13 audited content points are present','Claims about control use cautious reputation language','No blog slogans or emotional wording','Conclusion compares rather than inventing a final company decision','Target length is close to 220 words'],
      units: [
        unit('T8-TITLE','title','Funding Report on Escape to Hong Kong Island','標題直接交代文類、項目及比較主題。','Funding Report on + project：正式內部報告標題。'),
        unit('T8-H1','heading','Introduction','先建立報告目的，不把背景寫成長篇故事。','Introduction：正式報告開篇小標題。'),
        unit('T8-S1','sentence','Because producing and developing a board game can be costly, this report compares two possible funding options for Escape to Hong Kong Island: Gamezstart and the Acorn Grant.','交代比較原因、項目和兩個選項，讓讀者一開始掌握範圍。','Because…can be costly, this report compares…：原因前置加目的句。'),
        unit('T8-H2','heading','Gamezstart','把第一個方案獨立成段，方便逐項衡量。','方案名稱可直接作報告小標題。'),
        unit('T8-S2','sentence','Gamezstart is the best-known funding website for board-game companies.','先用錄音確認平台地位，再介紹具體優點。','X is the best-known…for…：簡潔界定服務。',['2018-evidence-podcast-gamezstart-known'],['best-known','funding website']),
        unit('T8-S3','sentence','As a global online platform, it allows us to advertise the game and attract investors worldwide.','把全球性、宣傳和吸引投資者合成同一項互相關聯的優點。','As a…, it allows us to…：用身分引出功能。',['2018-evidence-podcast-gamezstart-global','2018-evidence-gamezstart-advertise-attract'],['global online platform','investors worldwide']),
        unit('T8-S4','sentence','We can set a funding target that matches the cost of producing and further developing the game, giving us valuable flexibility.','準確說明可自訂目標的實際價值，不照抄廣告式的 ultimate flexibility。','that matches…；giving us…：關係子句後接結果。',['2018-evidence-gamezstart-target-flexibility'],['funding target','flexibility']),
        unit('T8-S5','sentence','However, our project may be ignored if it appears alongside a product from a well-known company.','轉入第一項風險，保留 may，避免把可能性寫成必然。','However…may…if…：克制地表達條件風險。',['2018-evidence-gamezstart-ignored-risk'],['may be ignored']),
        unit('T8-S6','sentence','If the target is not reached, the project may have to be abandoned, wasting considerable time and effort.','把未達目標、放棄項目和浪費心力連成清楚因果。','If…is not reached…may have to…；-ing 結果。',['2018-evidence-gamezstart-laz-failure'],['target is not reached','abandoned']),
        unit('T8-S7','sentence','We must also send a finished copy to every investor.','先交代回報義務，為下一句的運費問題建立原因。','must also：加入不可忽略的義務。',['2018-evidence-gamezstart-shipping-cost'],['every investor']),
        unit('T8-S8','sentence','International shipping could therefore consume much of the funding, especially because board games are heavy.','解釋運費為何侵蝕集資，不把單一留言誇大成必然結果。','therefore；especially because：結果加具體原因。',['2018-evidence-gamezstart-shipping-cost'],['International shipping','heavy']),
        unit('T8-H3','heading','Acorn Grant','清楚轉到第二個方案。','方案名稱作平行小標題。'),
        unit('T8-S9','sentence','Sponsored by MelakaBank, the Acorn Grant provides a one-off award of HK$250,000.','同一句交代資助者及核心金額。','Sponsored by…作分詞前置；provides…表達實質資助。',['2018-evidence-acorn-sponsor','2018-evidence-acorn-award'],['MelakaBank','HK$250,000']),
        unit('T8-S10','sentence','The winner also receives financial and advertising advice for one year.','把兩類顧問支援和時限完整合併。','also receives…for one year：補充持續支援。',['2018-evidence-acorn-advice','2018-evidence-acorn-one-year'],['financial and advertising advice','one year']),
        unit('T8-S11','sentence','Nevertheless, competition is fierce: only one of 287 applicants won in 2017.','用數字證明成功率低，避免只寫含糊的「很難」。','Nevertheless 轉入缺點；冒號後提供數據。',['2018-evidence-acorn-competition'],['one of 287']),
        unit('T8-S12','sentence','Moreover, the grant has a reputation for exerting considerable control over recipients.','忠實保留「有這種名聲」的證據力度，不寫成已證實操控。','has a reputation for…：標示來源的限制。',['2018-evidence-podcast-acorn-control'],['reputation','control']),
        unit('T8-S13','sentence','This could threaten the independence that Griffin Workshop values.','把控制風險連回公司重視獨立的取態。','This could…that…：克制推論加關係子句。',['2018-evidence-podcast-independence'],['independence']),
        unit('T8-H4','heading','Conclusion','提示讀者進入整體權衡。','Conclusion：正式報告結語小標題。'),
        unit('T8-S14','sentence','Overall, both options offer useful support, but Griffin must balance their benefits against competition, shipping costs, a low success rate and possible loss of independence.','總結兩邊得失，不虛構公司已選定其中一個方案。','Overall…both…, but…must balance…against…：比較式結論。')
      ]
    },
    B: {
      taskNumber: 9,
      title: 'Email to Crossroads Game Café', shortTitle: '咖啡店安排電郵', genre: 'External business email',
      writer: 'Sammy Tsang', reader: 'Jacky Shin / Crossroads Game Café',
      purpose: 'Give the final arrangements and make booking, publicity and discount requests.', length: 'around 120 words',
      tone: 'Polite, concise and precise', sourcePages: 'Data File pp. 9–10',
      nativeFields: ['game-subject-14','game-answer-14','game-answer-15'],
      ledger: [['9.1','all eight tables / whole café / 32 players','T9-S3 and T9-S5'],['9.2','6–9 p.m.','T9-S3'],['9.3','Wednesday 2 May','T9-S3'],['9.4','Griffin pays participant fees','T9-S4'],['9.5','request 50% discount','T9-S5'],['9.6','café emails regular customers','T9-S7'],['9.7','Eric Park confirmed as special guest','T9-S6']],
      checklist: ['Use the supplied subject accurately','Address Jacky politely','Include all 7 audited content points','Distinguish confirmed arrangements from requests','Ask for—not claim—a 50% discount','Do not include the rejected weekend plan or fallback 40%','End with a clear response request and suitable sign-off'],
      units: [
        unit('T9-F1','subject','Subject: Re: Booking Tables for Competition','保留題目提供的主旨，清楚連接原有電郵往來。','Re: + supplied subject：回覆電郵格式。'),
        unit('T9-F2','salutation','Dear Jacky,','使用對外商務電郵的合適稱呼。','Dear + first name：已有往來下的禮貌稱呼。'),
        unit('T9-S1','sentence','Thank you for your earlier email.','簡短承接對方已提供的資料。','Thank you for…：專業而不冗長的開場。'),
        unit('T9-S2','sentence','We would like to arrange our Escape to Hong Kong Island competition at Crossroads Game Café.','先交代活動和目的地，讓後面的預訂要求有語境。','We would like to…：禮貌提出安排。',['2018-evidence-skype-competition-confirmed'],['competition','Crossroads Game Café']),
        unit('T9-S3','sentence','Could we book all eight tables on Wednesday 2 May, from 6 p.m. to 9 p.m., for 32 players?','把日期、時間、桌數和人數放入一個可回覆的預訂問題。','Could we book…on…, from…to…, for…?：完整預訂句。',['2018-evidence-crossroads-eight-tables-weekday','2018-evidence-crossroads-capacity-32','2018-evidence-angel-date-may2','2018-evidence-angel-three-hours'],['all eight tables','Wednesday 2 May','6 p.m. to 9 p.m.','32 players']),
        unit('T9-S4','sentence','Griffin Workshop will pay the fees for all participants.','直接回答 café 的付款問題。','will pay：表達公司已決定的責任。',['2018-evidence-angel-company-pays'],['pay the fees']),
        unit('T9-S5','sentence','As we are booking the entire café on a weekday, would you be able to offer us a 50% discount?','把議價理由和要求連在一起，但不假稱折扣已獲批准。','As…would you be able to…?：有理據的禮貌請求。',['2018-evidence-crossroads-eight-tables-weekday','2018-evidence-skype-discount-50'],['entire café','50% discount']),
        unit('T9-S6','sentence','Eric Park has confirmed that he will attend as our special guest.','只在 Eric 回覆後才寫成已確認。','has confirmed that…will…：明確標示確認狀態。',['2018-evidence-skype-eric-yes'],['confirmed','special guest']),
        unit('T9-S7','sentence','Could you also email your regular customers and invite them to take part?','把已獲內部批准的宣傳支援寫成對 café 的請求。','Could you also…?：加入第二項服務請求。',['2018-evidence-skype-mailing-approved'],['regular customers']),
        unit('T9-S8','sentence','Please let me know whether these arrangements are possible.','要求對方確認多項安排，不把請求當作完成。','Please let me know whether…：清楚回覆要求。'),
        unit('T9-S9','sentence','We look forward to hearing from you.','以禮貌、合作的語氣收尾。','look forward to + -ing：正式電郵常用結語。'),
        unit('T9-F3','closing','Yours sincerely,','因已知收件人姓名，使用 Yours sincerely。','Yours sincerely 對應 Dear Jacky。'),
        unit('T9-F4','identity','Sammy Tsang\nGriffin Workshop','署名同時確認寫作者和代表機構。','姓名下一行列機構，讓對方辨認身分。')
      ]
    },
    C: {
      taskNumber: 10,
      title: 'Feedback email to Ryan Au', shortTitle: '美術回饋電郵', genre: 'Tactful work email',
      writer: 'Sammy Tsang', reader: 'Ryan Au, the artist',
      purpose: 'Praise successful artwork, explain problems and request revisions by the deadline.', length: 'around 150 words',
      tone: 'Encouraging, specific and tactful', sourcePages: 'Data File pp. 3, 8, 10–11 and verified podcast notes',
      nativeFields: ['game-subject-16','game-answer-16','game-answer-17'],
      ledger: [['10.1','both groups positive about map art','T10-S2'],['10.2a','teens loved cards; parents disliked them','T10-S3–S4'],['10.2b','too much blood','T10-S5'],['10.2c','parents have final purchasing say','T10-S5'],['10.2d','parents reject graphic/violent art','T10-S5–S6'],['10.3a','both groups found map text difficult','T10-S7'],['10.3b','red text should be darker','T10-S8'],['10.4','finish by 27 April','T10-S10']],
      checklist: ['Create a clear subject line','Open with appreciation before criticism','Include all 8 audited content points','Use majority wording; do not invent chart percentages','Explain the business reason for reducing blood','Ask for darker text and the 27 April deadline','Avoid awful, hate it, why choose red and the old lateness complaint'],
      units: [
        unit('T10-F1','subject','Subject: Feedback on Escape to Hong Kong Island artwork','自訂主旨，同時交代目的和作品名稱。','Feedback on + project + artwork：清楚工作電郵主旨。'),
        unit('T10-F2','salutation','Hi Ryan,','對已有工作關係的畫師使用友善而專業的稱呼。','Hi + first name：合作關係下的自然稱呼。'),
        unit('T10-S1','sentence','Thank you for your work on the artwork.','先肯定付出，配合「不要令畫師不快」的語氣要求。','Thank you for your work on…：先建立合作語氣。'),
        unit('T10-S2','sentence','The map design has been successful: most surveyed parents and teenagers responded positively.','先說成功之處，並只用圖表支持的多數描述。','has been successful: most…responded positively：評價後接證據。',['2018-evidence-questionnaire-map-positive'],['most surveyed parents and teenagers']),
        unit('T10-S3','sentence','The card artwork also appealed strongly to surveyed teenagers, with most saying they loved it.','補充青少年對卡牌的正面反應，避免虛構精確百分比。','also appealed…with most saying…：加入第二項成功。',['2018-evidence-questionnaire-cards-teenagers'],['surveyed teenagers','most']),
        unit('T10-S4','sentence','However, most surveyed parents disliked the card designs.','用 However 平衡前句，準確指出兩組反應不同。','However, most…：清楚轉入問題。',['2018-evidence-questionnaire-cards-parents'],['surveyed parents']),
        unit('T10-S5','sentence','Since parents generally make the final purchasing decision and may reject artwork they consider too graphic or violent, could you please reduce the amount of blood?','把修改要求連到家長購買決定及錄音的商業理由，不只轉述「太多血」。','Since…may…, could you please…?：理由先行的禮貌要求。',['2018-evidence-podcast-parents-final-say','2018-evidence-podcast-graphic-violence','2018-evidence-artwork-too-much-blood'],['final purchasing decision','graphic or violent','reduce the amount of blood']),
        unit('T10-S6','sentence','This should make the cards more acceptable to parents while preserving their appeal to teenagers.','提出修改目標：改善家長接受度，同時保留青少年吸引力。','This should…while preserving…：平衡兩組讀者。'),
        unit('T10-S7','sentence','Most respondents in both groups also found the map text difficult to read.','準確總結兩組對可讀性的共同問題。','Most…in both groups…：不虛構百分比的圖表總結。',['2018-evidence-questionnaire-map-text'],['both groups','difficult to read']),
        unit('T10-S8','sentence','The red text is the main issue, so could you please use a darker colour?','把問題和具體可執行修改連接起來。','…is the main issue, so could you please…?：診斷後提出修改。',['2018-evidence-skype-red-text-issue','2018-evidence-skype-darker-text'],['red text','darker colour']),
        unit('T10-S9','sentence','Thank you again for your effort.','批評後再次肯定畫師付出，維持合作語氣。','Thank you again…：在期限前柔化語氣。'),
        unit('T10-S10','sentence','Please complete the revised artwork by 27 April.','清楚而不帶舊遲交指責地交代限期。','Please complete…by + date：直接而禮貌的期限句。',['2018-evidence-skype-deadline-april27','2018-evidence-skype-gentle-reminder'],['27 April']),
        unit('T10-S11','sentence','Let me know if you would like to discuss any details.','提供討論出口，顯示修改是合作而非斥責。','Let me know if…：支援式收尾。'),
        unit('T10-F3','closing','Best,','使用簡潔、友善的工作電郵結語。','Best：半正式合作電郵結語。'),
        unit('T10-F4','identity','Sammy','以角色姓名完成署名。','名字獨立一行。')
      ]
    }
  };

  const promptSteps = task => [
    {suffix:'contract', title:`Task ${task} · 拆解校刊任務`, type:'contract'},
    {suffix:'ledger', title:`Task ${task} · 核對內容清單`, type:'ledger'},
    {suffix:'plan', title:`Task ${task} · 先做構思與證據表`, type:'plan'},
    {suffix:'draft', title:`Task ${task} · 完成獨立英文初稿`, type:'draft'},
    {suffix:'check', title:`Task ${task} · 用清單自行校對`, type:'check'},
    {suffix:'reveal', title:`Task ${task} · 選擇是否查看 Approved benchmark`, type:'reveal'}
  ].map(item => Object.freeze({id:`2018-writing-${task.toLowerCase()}-${item.suffix}`, task, ...item}));

  const steps = [];
  for (const task of ['A','B','C']) {
    steps.push(...promptSteps(task));
    for (const modelUnit of tasks[task].units) {
      steps.push(Object.freeze({id:`2018-writing-${task.toLowerCase()}-model-${modelUnit.id.toLowerCase()}`, task, type:'model', unitId:modelUnit.id, title:`Task ${task} 範文 · ${modelUnit.id}`}));
      if (modelUnit.evidence.length) {
        steps.push(Object.freeze({id:`2018-writing-${task.toLowerCase()}-source-${modelUnit.id.toLowerCase()}`, task, type:'source', unitId:modelUnit.id, title:`Task ${task} · 核對 ${modelUnit.id} 原文證據`}));
        steps.push(Object.freeze({id:`2018-writing-${task.toLowerCase()}-return-${modelUnit.id.toLowerCase()}`, task, type:'return', unitId:modelUnit.id, title:`Task ${task} · 返回 ${modelUnit.id}`}));
      }
    }
    steps.push(Object.freeze({id:`2018-writing-${task.toLowerCase()}-transfer`, task, type:'transfer', title:`Task ${task} · 轉移至原卷答題欄`}));
    steps.push(Object.freeze({id:`2018-writing-${task.toLowerCase()}-submission`, task, type:'submission', title:`Task ${task} · 檢查答案及交文`}));
  }
  steps.push(Object.freeze({id:'2018-writing-stage-complete', type:'complete', title:'Stage 5 完成 · 三篇寫作已核對'}));

  const frozenTasks = Object.freeze(Object.fromEntries(Object.entries(tasks).map(([key,value]) => [key,Object.freeze({...value, ledger:Object.freeze(value.ledger.map(Object.freeze)), checklist:Object.freeze(value.checklist), units:Object.freeze(value.units)})])));
  window.EDMUND_2018_B2_STAGE5 = Object.freeze({version:'2018-b2-part5-v4-golden-sentence-analysis', authority:'2018_B2_Final_Congruence_Safe_Model_Essays_and_Audit_2026-11-12.md', label:'Approved benchmark · not an official HKEAA answer', tasks:frozenTasks, steps:Object.freeze(steps)});
})();
