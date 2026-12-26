// 2025 A, Text 1. Numbers in the evidence pairs follow the printed paragraphs.
// Original analysis pp. 28–70. Q7 follows the two branches of the flow chart.
export default {
  1: [
    ['infer', 'Joe Jonas 做了甚麼？哪個選項有行動作證？',
      [[1, 'Joe Jonas has filed for divorce from Sophie Turner'], [1, 'Other personalities']],
      ['A. intends to divorce his wife', 'B. dislikes celebrity breakups', 'C. has many high-profile friends', 'D. loves following celebrity gossip'], 0,
      'filed for divorce 指已提出離婚申請，足以證明他的意向。其餘名人同樣經歷分手，文中沒有交代他們與 Joe 的交情或 Joe 的喜好。',
      'A. He intends to divorce his wife.']
  ],
  2: [
    ['infer', '為甚麼 2023 年被稱為名人分手之年？',
      [[1, 'all split up'], [1, 'so many high-profile pairs'], [1, 'that some people have deemed 2023']],
      ['Joe Jonas had been married for four years.', 'Many famous couples ended their relationships.', 'People were curious about one divorce.'], 1,
      '順着 so many … that 讀。前半句說多對名人情侶分手，後半句才引出這個稱號。單舉一宗離婚個案解釋不了整年的稱號。',
      'Because many high-profile couples split up in 2023.']
  ],
  3: [
    ['match', '選出兩個泛指分手的原文短語',
      [[1, 'filed for divorce'], [1, 'all split up'], [1, 'have called it quits']],
      ['filed for divorce', 'split up', 'called it quits', 'have deemed'], [1, 2],
      '找兩組都能概括情侶結束關係的用語。filed for divorce 特指提出離婚申請，範圍較窄。抄錄兩個短語時保留 up 和 it。',
      '(i) split up　(ii) called it quits']
  ],
  4: [
    ['contrast', '誰生活在作者說的「現實世界」？',
      [[2, 'The inner lives of celebrities'], [2, 'our own lives'], [2, "down here in the 'real' world"]],
      ['The celebrities in the news', 'Celebrity culture researchers only', 'Ordinary people like the writer and readers'], 2,
      '把 their romantic relationships 與 our own lives 配成兩邊。down here 接着 our own lives，作者把自己和讀者放在普通人這一邊。',
      'Ordinary people leading their everyday lives.']
  ],
  5: [
    ['trace', '(i) admit it 中，我們不願承認甚麼？',
      [[2, 'this celebrity gossip'], [2, 'we are interested'], [2, 'admit it']],
      ['The private lives of celebrities', 'Our interest in celebrity gossip', 'The existence of celebrities'], 1,
      '把 it 換成 that 引出的完整意思，讀成 admit that we are interested。只抄 celebrity gossip 會漏掉我們不願承認的心理狀態。',
      'Our interest in celebrity gossip.'],
    ['trace', '(ii) 哪件事既令名人顯得平凡，又令人困惑？',
      [[3, 'when we find out'], [3, 'getting cheated on or divorcing or breaking up'], [3, 'it kind of humanizes them'], [3, 'it can also confuse us']],
      ['Discovering that successful celebrities also have relationship problems', 'The celebrities themselves', 'Success alone'], 0,
      '把兩個 it 放在一起，再回到 when we find out 後面的發現。them 指名人，兩個 it 都指我們發現他們也會遭伴侶背叛、離婚或分手。',
      'Finding out that successful celebrities also get cheated on, divorce or break up.']
  ],
  6: [
    ['order', '公眾為何震驚？按因果關係排列三步',
      [[3, 'celebrities share so much of their lives online'], [3, 'a happy family'], [3, "obscures what's happening behind the scenes"], [3, 'marital problems can come as a shock']],
      ['The public sees a happy family and misses the problems.', 'News of marital problems comes as a shock.', 'Celebrities share a happy image online.'], [2, 0, 1],
      '先看名人展示甚麼，再問公眾看不到甚麼。網上形象令人以為自己很了解他們，婚姻問題曝光時便打破了這個預期。原文沒有指控名人說謊。',
      'Celebrities often present a happy family image online, so the public is unaware of the problems behind the scenes.']
  ],
  7: [
    ['cloze', '(i) 名人生活代表人們的甚麼？填入 people’s ___',
      [[3, 'represent a lot of our highest goals'], [3, 'attractive, wealthy, and considered successful']],
      ['successful', 'goals', 'levels'], 1,
      '找回流程圖與原文共用的 represent。people’s 對應 our，空格要填它後面的名詞。successful 只形容名人的狀況。',
      'goals'],
    ['match', '(ii) 被認為不受甚麼影響？untouched by ordinary people’s ___',
      [[3, "invulnerable to a lot of life's problems"]],
      ['goals', 'identities', 'problems'], 2,
      'untouched by 與 invulnerable to 都表示不受影響。沿着 to 往後讀，找出一般人生活中會遇到的事，保留複數。',
      'problems'],
    ['trace', '(iii) 誰發現了名人幕後的實況？The ___ discover …',
      [[3, 'we find out'], [3, 'all the public saw'], [3, "behind the scenes"]],
      ['public', 'family', 'celebrities'], 0,
      'find out 對應 discover。原文的 we 站在觀看名人的一方。再找能接在 The 後面的原文名詞，family 是大家看到的對象。',
      'public'],
    ['contrast', '(iv) 看見相似經歷，對名人形象有何影響？Seeing … ___ celebrities.',
      [[3, 'it kind of humanizes them'], [3, 'can be validating for us']],
      ['validating', 'humanizes', 'confuse'], 1,
      '分開兩個受影響的對象。them 指 celebrities，us 指普通人。題目空格後接 celebrities，須選能直接接 them 的動詞。',
      'humanizes'],
    ['syntax', '(v) 在 shouldn’t ___ such problems 中填入原文一字',
      [[3, "shouldn't be having problems like that"], [3, 'they have problems, too']],
      ['having', 'has', 'have'], 2,
      '原句的 having 前面有 be，題目卻只有 shouldn’t。情態動詞後接動詞原形，再回到前一句找出符合一字限制的原文用字。',
      'have']
  ],
  // Q8, pp. 71–93. Separate the scope of the claim from the meaning of the evidence.
  8: [
    ['claim', '(i) APA 說「所有八卦都缺乏證據」嗎？',
      [[4, "information that's often not proven to be true"]],
      ['T', 'F', 'NG'], 1,
      '先並排比較頻率。原文用 often 限定「經常未經證實」，題目把範圍擴大至 all。按原書的判準，這項絕對化的改寫判 F。',
      'F · often ≠ all'],
    ['eliminate', '(ii) 「有些八卦可能令人難堪」要找哪兩個負面訊號？',
      [[4, 'scandalous in content'], [4, 'malicious in intention']],
      ['personal talk', 'scandalous in content', 'malicious in intention', 'cultural norms'], [1, 2],
      '分開看內容和意圖。揭露醜聞可能令人難堪，帶着惡意也可能傷害他人。單憑 personal talk 只知道談話性質，還推不出傷害。',
      'scandalous in content · malicious in intention'],
    ['claim', '(ii) Some gossip may be harmful or upset people.',
      [[4, 'may be (but is not necessarily)'], [4, 'scandalous in content or malicious in intention']],
      ['T', 'F', 'NG'], 0,
      '圈出 some 和 may。題目只要求有這個可能。括號說「未必每次都如此」，仍容許某些八卦有害。原文已提供兩個負面訊號，足以作判斷。',
      'T · Some gossip may cause harm.'],
    ['claim', '(iii) 第 4 段有說不同文化的八卦各有不同嗎？',
      [[4, 'our cultural psyche'], [4, 'transmission and reinforcement of cultural norms']],
      ['T', 'F', 'NG'], 2,
      '先問要證明「不同」需要哪兩方資料。這裏只談傳遞和鞏固文化規範，沒有比較兩種文化，也沒有說各地都相同。',
      'NG · No comparison between cultures.'],
    ['claim', '(iv) 八卦對發展人際關係毫無作用嗎？',
      [[4, 'Gossip impacts group bonding']],
      ['T', 'F', 'NG'], 1,
      '把 group bonding 換成「建立群體內的聯繫」。impacts 明確說有影響，足以反駁 doesn’t play a role，毋須再判斷影響好壞。',
      'F · Gossip impacts group bonding.']
  ],
  9: [
    ['contrast', 'Put simply 前後兩個問句有何關係？',
      [[5, 'What function is it fulfilling in our society?'], [5, 'Put simply'], [5, 'why do we care?']],
      ['A. to give an example', 'B. to clarify a complex point', 'C. to present a contrasting idea', "D. to challenge a reader's ideas about the topic"], 1,
      '先讀較抽象的 purpose 和 function，再看短句 why do we care。兩邊都追問人為何在意八卦，後一句讓讀者更容易掌握問題。',
      'B. To clarify a complex point.']
  ],
  10: [
    ['order', '未見過對方，怎樣也能為見面作準備？',
      [[6, 'other people are telling me about their encounters'], [6, "some idea what they're like"], [6, 'go into social encounters more prepared']],
      ['I get an idea of what the person is like.', 'I can anticipate the meeting.', 'Others tell me about their encounters.'], [2, 0, 1],
      '由引文最後的 because 倒推。別人分享經歷，讓我在接觸對方前已有初步印象。some idea 只表示有所了解，不能保證消息完全正確。',
      'Gossip gives us information about people and social situations before we meet them ourselves.']
  ],
  11: [
    ['contrast', '第 8 段開頭哪個字提示觀點轉向？',
      [[7, 'connect with others'], [8, "But it's not all so innocent."], [8, "attacking people's social standing"]],
      ['But', 'Similarly', 'also'], 0,
      '先比較前段的建立聯繫和本段的攻擊他人。段首的 But 標示轉向，not all so innocent 點明陰暗面。Similarly 則引出另一位專家的相近看法。',
      'But / not all so innocent']
  ],
  12: [
    ['eliminate', '哪個比喻把攻擊社會地位寫成具體動作？',
      [[9, 'Negative influence'], [9, 'talking badly about someone'], [9, 'cut them down']],
      ['negative influence', 'talking badly', 'cut them down'], 2,
      '先排除研究用語和直接描述，再找能想像成動作的短語。cut … down 用向下砍的畫面表達貶低別人的地位，抄錄時保留 them。',
      'cut them down']
  ],
  13: [
    ['scope', '哪個動機的強度符合 main reason？',
      [[9, 'Negative influence'], [9, 'weakest motivation'], [9, 'Gathering and validating information'], [9, 'the strongest']],
      ['A. Making friends', 'B. Putting down others', 'C. Learning about other people', 'D. Wanting to look better than others'], 2,
      '先以 main 找最高級，再追問 the strongest 說的是哪個動作。收集及核實資料就是了解別人。貶低別人雖然先出現，卻排在最弱的一端。',
      'C. Learning about other people.']
  ],
  // Vocabulary in context, pp. 120–156. Match meaning and grammar together.
  14: [
    ['syntax', '(i) 把 reason 放回「a clear ___」可替換哪個原字？',
      [[9, 'a clear motive'], [9, 'the weakest motivation']],
      ['influence', 'motive', 'occasions'], 1,
      'a clear 後面要接單數名詞。這裏問人為何說八卦，找表示內在動機的字。原書首選 motive，也列出下一句的 motivation。',
      'motive / motivation'],
    ['syntax', '(ii) 哪個原字可換成 behave，仍能接 more cooperatively？',
      [[10, 'change their behavior'], [10, 'act more cooperatively']],
      ['behavior', 'change', 'act'], 2,
      '先分開 behavior 這個名詞和 behave 這個動詞。把 behave more cooperatively 代回原句，意思是行事更合作。change 後面另有受詞。',
      'act'],
    ['match', '(iii) enhance cooperation 在原文怎樣寫？',
      [[10, 'a positive impact on social groups'], [10, 'promote cooperation']],
      ['promote', 'impact', 'interact'], 0,
      '沿着 cooperation 往左找及物動詞。enhance 在這裏表示加強合作。impact 在 a positive impact 中用作名詞，interact 通常另接 with。',
      'promote'],
    ['syntax', '(iv) 從原因讀到 outcome，哪個原字引出後果？',
      [[10, 'ostracize those who were portrayed as selfish'], [10, 'As a result'], [10, 'act more cooperatively']],
      ['cooperation', 'result', 'impact'], 1,
      '由自私的人被排斥，讀到他們變得較合作。中間的 As a … 引出前事造成的結果。題目只要一字，留下名詞。',
      'result'],
    ['syntax', '(v) 哪個字可放進 were ___ as selfish，表示 described？',
      [[10, 'communicated reputational information'], [10, 'were portrayed as selfish']],
      ['communicated', 'ostracized', 'portrayed'], 2,
      '先保留 were … as 的被動結構。communicated 指傳達資訊，原題問資訊把人「描述成」甚麼樣。答案要保留過去分詞字尾。',
      'portrayed']
  ],
  // No standalone treatment of Q15 in the supplied book.
  15: [
    ['trace', '補充推理 · 第 11 段的 A-listers 指哪一群人？',
      [[11, "A-listers we don't socialize with"], [12, 'these celebrities'], [12, 'a singer or athlete']],
      ['Top celebrities', 'Members of our social circle', 'Psychology researchers'], 0,
      '原書第 27、190 頁提供答案及總結，本步補充定位。順着上一段的問題看下一段的 these celebrities，再用歌手和運動員的例子核對。',
      'Celebrities / famous public figures / top stars']
  ],
  16: [
    ['scope', '哪個選項說明 parasocial relationships 的本質？',
      [[12, 'parasocial relationships - imaginary relationships'], [12, "whose successes we've followed and celebrated"]],
      ['A. Following the successes of celebrities', 'B. Making friends with a singer or athlete', 'C. Having a connection only in our mind with people we admire', 'D. Attempting to meet a celebrity in order to make friends with them'], 2,
      '先看破折號後面的定義，鎖定 imaginary。後面追蹤成就的部分只補充我們如何認識這位名人。B 和 D 都加入了現實交往。',
      'C. Having a connection only in our mind with people we admire.']
  ],
  17: [
    ['infer', '這種想像中的連繫有哪兩個好處？',
      [[12, 'fill the gaps in our real-world relationships'], [12, 'a risk-free way to feel connected'], [12, "can't be rejected"]],
      ['It guarantees a real friendship.', 'It can fill gaps in our relationships.', 'It lets us feel connected without risking rejection.', 'It replaces all real relationships.'], [1, 2],
      '先拆開 and 前後兩個好處，再用 since 後的原因解釋 risk-free。現實中沒有這段交往，便不會被對方拒絕。填補空缺也不等於取代一切關係。',
      'They can fill gaps in real-world relationships and give us a sense of connection without the risk of rejection.']
  ],
  18: [
    ['match', '哪一項是 difficult feelings 的一個例子？',
      [[13, 'feelings of dissatisfaction, unhappiness, or stress'], [13, 'take breaks from difficult feelings']],
      ['a dissociated state', 'stress', 'scrolling through celebrity gossip'], 1,
      '從 difficult feelings 回到上一句的 feelings of，取列舉中的一項。題目只要一個例子。scrolling 是應對行為，dissociated state 是暫時抽離的狀態。',
      'stress（也可答 dissatisfaction 或 unhappiness）']
  ],
  19: [
    ['scope', '哪個目的能同時解釋兩組提問和文末例子？',
      [[5, 'why do we care?'], [11, 'What motivates us'], [13, 'a form of stress relief'], [14, 'the motivation behind celebrity gossip']],
      ['A. To present new research', 'B. To explain how to do something', "C. To help understand people's motives", 'D. To criticise a new social phenomenon'], 2,
      '把兩個問句並排，找出共同的「為甚麼」。研究、減壓和幸災樂禍都幫助解釋動機。若只看研究或負面例子，便會漏掉其餘段落。',
      "C. To help understand people's motives."]
  ],
  // The statement says “may benefit us”. Check each speaker independently.
  20: [
    ['claim', '(i) Leppert 有表明名人八卦可能有益嗎？',
      [[2, 'we are interested'], [2, "we're reluctant to admit it"], [2, 'Dr. Alice Leppert']],
      ['Agrees', 'Disagrees', 'Neither agrees nor disagrees'], 2,
      '她指出人們有興趣，卻不願承認。興趣是反應，題目問的是好處。她沒有判斷這種興趣對我們有益或有害。',
      'Dr Alice Leppert · Neither agrees nor disagrees'],
    ['contrast', '(ii) Liner 同時談及安慰和困惑，是否支持 may benefit us？',
      [[3, 'can be validating for us'], [3, 'they have problems, too'], [3, 'it can also confuse us']],
      ['Agrees', 'Disagrees', 'Neither agrees nor disagrees'], 0,
      '把 may 與 can 對照。看到名人同樣面對問題，自己也能得到肯定。有這種可能的心理好處便足夠，即使她也提過困惑。',
      'Dr Andrea Liner · Agrees'],
    ['claim', '(iii) Ludden 哪項觀察最直接支持名人八卦可能有益？',
      [[6, 'gossip is very helpful'], [12, 'these celebrities'], [12, 'a risk-free way to feel connected']],
      ['People have never met the stars.', 'Fans can feel connected without risking rejection.', 'Fans follow famous athletes.'], 1,
      '先找到他談一般八卦的好處，再到第 12 段收窄至名人。沒有見過面只是背景，能安心感到與人連繫才是支持命題的好處。',
      'Dr David Ludden · Agrees'],
    ['infer', '(iv) Benning 談到名人八卦的哪兩種正面作用？',
      [[13, 'a safer way to interact'], [13, 'a form of stress relief'], [13, 'take breaks from difficult feelings']],
      ['It can make social contact easier.', 'It can remove every problem permanently.', 'It can give people a break from stress.'], [0, 2],
      '分別找社交和情緒上的好處。談名人可以降低分享私事的風險，也能讓人暫時抽離壓力。take breaks 表示暫歇，不能推到永久消除煩惱。',
      'Dr Stephen Benning · Agrees']
  ],
  // Match the idea, not a shared name. The worked example already uses paragraph 13.
  21: [
    ['match', '(i) Mary 說「分享不在場的人的近況」，哪一段給出相同定義？',
      [[6, 'sharing social information'], [6, "people who aren't present"]],
      ['Paragraph 6', 'Paragraph 7', 'Paragraph 8'], 0,
      '把 not in the room 換成 aren’t present，再核對 sharing the latest news。第 7 段講分享後的聯繫，這句則在界定何謂八卦。',
      '(i) Paragraph 6'],
    ['contrast', '(ii) Peter 批評說人壞話對人對己都不好，最貼哪一段？',
      [[8, "attacking people's social standing"], [8, 'not a healthy approach'], [9, 'weakest motivation']],
      ['Paragraph 7', 'Paragraph 8', 'Paragraph 9'], 1,
      'bad mouthing 對應攻擊別人的地位，not good for you 對應不健康的自尊建立方式。第 9 段雖提貶低別人，重點卻在動機的強弱。',
      '(ii) Paragraph 8'],
    ['match', '(iii) Mary 說「說人壞話也可以有正面結果」，哪段有這個轉折？',
      [[10, 'negative gossip'], [10, 'a positive impact'], [10, 'act more cooperatively']],
      ['Paragraph 8', 'Paragraph 9', 'Paragraph 10'], 2,
      '把 bad mouthing 和 positive outcome 分開找，再查兩者能否在同一段連起來。被排斥的人變得更合作，正好示範這個正面結果。',
      '(iii) Paragraph 10'],
    ['infer', '(iv) Peter 聽到名人出錯，覺得自己過得還不錯。對應哪一段？',
      [[14, 'make ourselves feel better than others'], [14, 'the delight in the misfortune of others']],
      ['Paragraph 14', 'Paragraph 10', 'Paragraph 12'], 0,
      '抓住「別人遇到不幸，自己反而好過一點」這組關係。括號裏對 schadenfreude 的解釋正好對應 Peter 的心情。',
      '(iv) Paragraph 14'],
    ['scope', '(v) Mary 問為何會議論 Taylor Swift，哪一段問了同一問題？',
      [[11, "What motivates us to gossip about A-listers we don't socialize with?"], [12, 'these celebrities']],
      ['Paragraph 9', 'Paragraph 11', 'Paragraph 12'], 1,
      '先把 Taylor Swift 歸入知名人物，再把 why 對應 What motivates us。第 11 段提出問題，第 12 段才解釋。示例已用第 13 段。',
      '(v) Paragraph 11'],
    ['match', '(vi) Peter 說孤單時也能感到與某人連繫，哪一段同時涵蓋兩點？',
      [[7, 'bond people socially'], [12, 'fill the gaps in our real-world relationships'], [12, 'feel connected to others']],
      ['Paragraph 7', 'Paragraph 10', 'Paragraph 12'], 2,
      '第 7 段也談建立關係。再核對 when they feel alone，只有第 12 段同時提到填補現實人際關係的空缺和感到連繫。',
      '(vi) Paragraph 12']
  ]
};
