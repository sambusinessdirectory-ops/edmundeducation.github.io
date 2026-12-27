// 2014 B1 · exact answer units from the supplied v1.0 models, in document order.
// Each reference targets a teacher entry on DF 5–10, an existing Pet Club cue,
// or the specific instruction authorising the writing choice. Points are matrix
// identifiers, never mark awards. See docs/paper3/2014_B1_STAGE5_MODEL_MAPPING.md.
window.EDMUND_2014_B1_MODELS = [
  {
    id: "2014-b1-model-a-definition",
    task: "A",
    kind: "answer",
    paragraph: "definition",
    text: "An exotic pet is a wild animal that someone keeps and cares for as a pet.",
    field: "11-definition",
    why: "先指出動物的類別，再界定牠與人的關係。兩個條件合起來才是完整的定義。",
    form: "is 後的 a wild animal 指出類別。that 引出限定關係子句。someone 同時是 keeps 和 cares for 的主語，兩個動詞都用第三人稱單數。",
    context: "as a pet 說明人為甚麼飼養牠。只談野生動物會把野外自由生活的動物也包括在內，單舉蛇的例子又不能界定整類。",
    formula: "A/An ［名稱］ is a/an ［類別］ that ［人］ ［動作一］ and ［動作二］.",
    example: "A diary is a book that someone writes in and keeps for future reference.",
    keywords: ["a wild animal", "as a pet"],
    syntax: ["that someone", "keeps and cares for"],
    refs: [
      {"id": "2014-b1-cue-01-definition", "why": "錄音提供 wild animal 和 kept as a pet，保留動物屬性與飼養關係。"},
      {"id": "D8-08", "why": "把 wild 從關係子句移到 animal 前。"},
      {"id": "D8-09", "why": "把 is looked after by a person 改為主動式 someone cares for，與 keeps 並列。"}
    ],
    points: ["5.1"]
  },
  {
    id: "2014-b1-model-a-tarantulas",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "tarantulas",
    field: "11-spider-1",
    why: "先讀空格前的 Spiders。帖文同時給了蜘蛛的種類和名字，這裏只需種類。",
    form: "a tarantula 指發帖者飼養的一隻蜘蛛。去掉單數冠詞 a，詞尾加 s，便可泛指這類蜘蛛。",
    context: "網頁用 e.g. 引出例子。讀者要辨認動物的種類，寵物名字 Peter 可省去。",
    formula: "［類別複數］, e.g. ［例子複數］",
    example: "Birds, e.g. sparrows",
    keywords: ["tarantulas"],
    syntax: [],
    refs: [
      {"id": "D7-17", "why": "從 I’ve got a tarantula 抽出種類，改為複數。"}
    ],
    points: ["5.3"]
  },
  {
    id: "2014-b1-model-a-wolf-spiders",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "wolf spiders",
    field: "11-spider-2",
    why: "第二格要補另一種蜘蛛，與前一格並列。",
    form: "wolf 修飾中心詞 spiders。兩字合起來指狼蛛，複數詞尾只加在 spider 上。",
    context: "把兩格連起來讀，tarantulas 和 wolf spiders 都是複數名詞短語。or 讓讀者看出兩者是同一大類下的兩個例子。",
    formula: "［例子一］ or ［修飾名詞］＋［中心名詞複數］",
    example: "rabbits or guinea pigs",
    keywords: ["wolf spiders"],
    syntax: [],
    refs: [
      {"id": "2014-b1-cue-05-wolf-spider", "why": "把嘉賓在舉例時說出的 wolf spider 轉為複數。"},
      {"id": "D7-31", "why": "論壇也提到狼蛛，印證同一個例子。發帖者的家庭關係毋須帶入。"}
    ],
    points: ["5.2"]
  },
  {
    id: "2014-b1-model-a-corn-snakes",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "corn snakes",
    field: "11-snake-1",
    why: "題目已列 Non-poisonous snakes。從 Kidpaul 剛買的寵物找出蛇名。",
    form: "corn 與 snake 組成複合名詞。a corn snake 指一條玉米蛇，改成複數時 corn 保持原形。",
    context: "題目已標明類別。讀者只需看到完整名稱，購買時間可省略。",
    formula: "a ［修飾語＋單數名稱］ → ［修飾語＋複數名稱］",
    example: "a garden snail → garden snails",
    keywords: ["corn snakes"],
    syntax: [],
    refs: [
      {"id": "D7-10", "why": "從 I just bought a corn snake 取出 corn snake，轉為複數。"}
    ],
    points: ["5.4"]
  },
  {
    id: "2014-b1-model-a-pythons",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "pythons",
    field: "11-snake-2",
    why: "找另一位飼主親口說出的蛇名。Snakeman 是網名，python 才是所養的動物。",
    form: "pythons 是普通可數名詞的複數。由 or 連接的兩邊可以長短不同，但語法功能要一致。",
    context: "讀者從前一格的 corn snakes 讀到 pythons，看到兩個同類例子。毋須寫下飼主對蛇的好惡。",
    formula: "［複數名詞短語］ or ［複數名詞］",
    example: "mountain bikes or scooters",
    keywords: ["pythons"],
    syntax: [],
    refs: [
      {"id": "D7-22", "why": "從 I’ve got a python 確認第二種蛇，改為複數。"}
    ],
    points: ["5.5"]
  },
  {
    id: "2014-b1-model-a-tree-frogs",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "tree frogs",
    field: "11-frog",
    why: "錄音只提到 frogs，這個大類已印在題目上。要到序言找具體例子。",
    form: "tree 限定是哪一類 frog。原文用 the tree frog 泛指一類動物，例子欄改用不帶冠詞的複數 tree frogs。",
    context: "只填 frogs 會重複題目。保留 tree 才為讀者提供新資料。",
    formula: "the ［修飾語＋單數名稱］ → ［修飾語＋複數名稱］",
    example: "the honey bee → honey bees",
    keywords: ["tree frogs"],
    syntax: [],
    refs: [
      {"id": "D8-19", "why": "序言明確點出 the tree frog，填上這個蛙類例子。"}
    ],
    points: ["5.6"]
  },
  {
    id: "2014-b1-model-a-small-pigs",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "small pigs",
    field: "11-pet-1",
    why: "從這一行起沒有預設類別。找出診所接觸過的另一種珍奇寵物。",
    form: "small 是形容詞，用來限定 pigs 的大小。數量由 pigs 的詞尾表示，small 不隨數量改變。",
    context: "保留大小這個限定，讀者看到的例子便與嘉賓所說的一致。飼養地點可留在聆聽筆記內。",
    formula: "［大小形容詞］＋［複數名詞］",
    example: "large parrots",
    keywords: ["pigs"],
    syntax: ["small"],
    refs: [
      {"id": "2014-b1-cue-06-small-pigs", "why": "取出 small pigs，省去戶外飼養的附帶條件。", "phrase": "small pigs"}
    ],
    points: ["5.8"]
  },
  {
    id: "2014-b1-model-a-turtles",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "turtles",
    field: "11-pet-2",
    why: "嘉賓在一句內提到兩種動物。蛙類已有指定空格，龜可以獨佔下一行。",
    form: "frogs or turtles 由 or 連接兩個複數名詞。拆出 turtles 後，它本身就是完整的列表項目。",
    context: "先對照前面已填的動物大類，便可避免把龜誤放在 Frogs 的 e.g. 後面。",
    formula: "［名詞甲］ or ［名詞乙］ → 另列［名詞乙］",
    example: "planes or trains → trains",
    keywords: ["turtles"],
    syntax: [],
    refs: [
      {"id": "2014-b1-cue-07-frogs-turtles", "why": "只取並列名稱中的 turtles，另起一行。", "phrase": "turtles"}
    ],
    points: ["5.7"]
  },
  {
    id: "2014-b1-model-a-sugar-gliders",
    task: "A",
    kind: "answer",
    paragraph: "examples",
    text: "sugar gliders",
    field: "11-pet-3",
    why: "蜜袋鼯會在兩個任務出現。網頁問香港有哪些珍奇寵物，這一格只需名稱。",
    form: "sugar glider 是一個由兩字組成的名稱。泛指時把 glider 改成複數，sugar 保持原形。",
    context: "先核對香港的飼養例子，再決定取材範圍。活動空間等限制留待回信解釋，網頁列表便能維持一致。",
    formula: "［修飾名詞］＋［中心名詞複數］",
    example: "sea lions",
    keywords: ["sugar gliders"],
    syntax: [],
    refs: [
      {"id": "2014-b1-cue-09-sugar-gliders", "why": "取物種名稱，飼養限制留給回信。", "phrase": "sugar gliders"},
      {"id": "D6-06", "why": "先確認 Fanny 飼養的 Lucky 是蜜袋鼯，才能理解後文的 him。"},
      {"id": "D6-12", "why": "Fanny 提及在香港寵物店買到牠，補足地點條件。"}
    ],
    points: ["5.9"]
  },
  {
    id: "2014-b1-model-a-unusual",
    task: "A",
    kind: "answer",
    paragraph: "reasons",
    text: "they want an unusual pet",
    field: "11-reason-1",
    why: "第三題已印出 Because。第一個原因寫飼主想要甚麼，先承接問題裏的 people。",
    form: "they 指 people。want 後直接接名詞短語 an unusual pet。unusual 的第一個音是元音，所以用 an。",
    context: "把 Because 和這一行連起來讀，就能聽出完整的因果關係。從小寫 they 起筆，毋須重寫 Because。",
    formula: "they want a/an ［特點］＋［事物］",
    example: "they want an affordable bicycle",
    keywords: ["an unusual pet"],
    syntax: ["they want"],
    refs: [
      {"id": "2014-b1-cue-02-unusual", "why": "把 unusual 和 not ordinary 的同義說法合併成一個願望。"}
    ],
    points: ["5.12"]
  },
  {
    id: "2014-b1-model-a-impress",
    task: "A",
    kind: "answer",
    paragraph: "reasons",
    text: "they want to impress their friends",
    field: "11-reason-2",
    why: "這一行要說飼主希望達到的社交效果。先問「誰想令誰刮目相看？」",
    form: "want to 後接動詞原形 impress。their friends 直接作 impress 的受詞，their 回指飼主。",
    context: "寫成 want to，讀者便知道這是飼主的動機。若改成 friends are impressed，就把願望寫成已發生的反應。",
    formula: "they want to ［動詞原形］＋［對象］",
    example: "they want to thank their neighbours",
    keywords: ["impress their friends"],
    syntax: ["they want to"],
    refs: [
      {"id": "D7-08", "why": "把論壇中以 you 稱呼讀者的條件改成第三人稱的願望。"},
      {"id": "2014-b1-cue-03-impress", "why": "錄音和論壇說的是同一個動機，只列一次。"}
    ],
    points: ["5.10"]
  },
  {
    id: "2014-b1-model-a-learn",
    task: "A",
    kind: "answer",
    paragraph: "reasons",
    text: "they want to learn something new",
    field: "11-reason-3",
    why: "把飼養過程中學到新知識寫成另一個動機，與上一行的社交目的分開。",
    form: "learn 的受詞是 something new。形容詞修飾 something、anything 等不定代名詞時放在後面。",
    context: "兩行都用 they want to 起首。讀者可把注意力放在動詞和受詞的差異，分辨兩個原因。",
    formula: "they want to ［動詞原形］ something ［形容詞］",
    example: "they want to try something different",
    keywords: ["learn"],
    syntax: ["they want to", "something new"],
    refs: [
      {"id": "2014-b1-cue-04-learn", "why": "將錄音中的學習機會轉寫成飼養動機，保留 something new。", "phrase": "learn something new"}
    ],
    points: ["5.11"]
  },
  {
    id: "2014-b1-model-a-beauty",
    task: "A",
    kind: "answer",
    paragraph: "reasons",
    text: "they find these pets beautiful",
    field: "11-reason-4",
    why: "這個原因涉及飼主對寵物外表的看法，須交代是誰欣賞牠們。",
    form: "find 在這裏解作「認為」。these pets 是受詞，beautiful 是形容詞補語，說明飼主怎樣評價這些寵物。",
    context: "只說 These pets are beautiful，就變成醫院作評價。用 they find 可以把看法歸回飼主，也能變換前幾行的句式。",
    formula: "［人］ find ［事物］ ［形容詞］.",
    example: "Visitors find the garden peaceful.",
    keywords: ["beautiful"],
    syntax: ["they find"],
    refs: [
      {"id": "2014-b1-cue-08-beautiful", "why": "將 think 後的判斷改寫為 find 加受詞和形容詞。"}
    ],
    points: ["5.14"]
  },
  {
    id: "2014-b1-model-a-attention",
    task: "A",
    kind: "answer",
    paragraph: "reasons",
    text: "they want pets that usually need little attention compared with cats or dogs",
    field: "11-reason-5",
    why: "論壇先講貓狗需要很多照顧，再用 that 回指整個情況。還原指代才知道飼主想省下甚麼。",
    form: "that 引出修飾 pets 的關係子句，動詞用複數形式 need。attention 在這裏不可數，little 表示所需關注很少。compared with 引出比較對象。",
    context: "保留 usually 和比較對象，讀者才知道這是相對的需求。少些照顧與完全不用照顧是兩個不同意思。",
    formula: "［人］ want ［複數事物］ that usually need little ［不可數名詞］ compared with ［比較對象］.",
    example: "Gardeners want plants that usually need little water compared with roses.",
    keywords: ["little attention", "cats or dogs"],
    syntax: ["they want pets that", "usually", "compared with"],
    refs: [
      {"id": "DF-04", "why": "還原比較的對象為貓或狗。"},
      {"id": "DF-05", "why": "指出比較的是需要多少關注，補回原文後句省去的 attention。"},
      {"id": "DF-07", "why": "保留 usually 的概括程度，把不用擔心那個問題改成通常所需關注較少。"}
    ],
    points: ["5.13"]
  },
  {
    id: "2014-b1-model-b-mrs-cheung",
    task: "B",
    kind: "greeting",
    paragraph: "greeting",
    text: "Dear Mrs Cheung,",
    why: "先分辨投訴信和回信的收件人。原信交給 Kerry Lam，回信則寫給來信的張太。",
    form: "Dear 後接稱謂 Mrs 和姓氏 Cheung，末尾用逗號。稱呼獨立成行，毋須加動詞。",
    context: "醫院回覆具名家長，用稱謂和姓氏可以保持禮貌的距離。照抄原信的 Dear Ms. Lam 會把回信送錯對象。",
    formula: "Dear ［稱謂］ ［姓氏］,",
    example: "Dear Ms Chan,",
    keywords: ["Mrs Cheung"],
    syntax: ["Dear"],
    refs: [
      {"id": "task-b-complaint-context", "why": "Kerry 在指示中點名 Mrs. Cheung，回信採用這個稱謂和姓氏。"},
      {"id": "D5-21", "why": "原信署名核實來信人。把全名改為適合稱呼的形式。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-acknowledge",
    task: "B",
    kind: "sentence",
    paragraph: "apology",
    text: "Thank you for writing.",
    why: "先表示已收到家長的意見，再直接處理投訴。",
    form: "Thank you for 後接名詞或動名詞。writing 指來信這個行動，省去了已知的收信對象。",
    context: "這句感謝對方主動聯絡，先讓張太知道醫院有聆聽。下一句仍須明確道歉，兩句的功能不同。",
    formula: "Thank you for ［動名詞短語］.",
    example: "Thank you for bringing this to our attention.",
    keywords: ["writing"],
    syntax: ["Thank you for"],
    refs: [
      {"id": "D5-01", "why": "從投訴信的來往關係決定致謝對象，這句屬禮貌回應。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-incident",
    task: "B",
    kind: "sentence",
    paragraph: "apology",
    text: "Please accept our sincere apologies for our doctor’s rudeness and failure to explain his advice to your son.",
    why: "把醫生態度粗魯和欠缺解釋兩件事說清楚，讓道歉直接回應投訴。",
    form: "Please accept our sincere apologies for 後接兩個由 and 連接的名詞成分。our doctor’s 同時限定 rudeness 和 failure，failure to explain 指沒有解釋。",
    context: "our 代表醫院承擔回應責任，your son 對準受影響的人。道歉針對溝通方式，沒有暗示醫生不建議養蜜袋鼯的判斷有錯。",
    formula: "Please accept our sincere apologies for ［問題一］ and ［問題二］.",
    example: "Please accept our sincere apologies for the delay and the lack of updates.",
    keywords: ["our doctor’s rudeness", "his advice to your son"],
    syntax: ["Please accept our sincere apologies for", "and failure to explain"],
    refs: [
      {"id": "task-b-apologise", "why": "把要求 apologise 化成代表醫院的具體歉意。"},
      {"id": "D5-11", "why": "把 very rude 改為名詞 rudeness，接在介詞 for 後。"},
      {"id": "D5-12", "why": "his advice 概括醫生不建議養蜜袋鼯的意見。"},
      {"id": "D5-13", "why": "把 did not explain 改為 failure to explain，和前一項問題並列。"},
      {"id": "D5-08", "why": "將來信人的 my son 換成回信中的 your son。"}
    ],
    points: ["6.1"]
  },
  {
    id: "2014-b1-model-b-birthday",
    task: "B",
    kind: "sentence",
    paragraph: "apology",
    text: "I understand his disappointment, as he wanted a pet for his birthday.",
    why: "先回應孩子的心情，才轉入飼養問題，讓家長看見院方留意到個別情況。",
    form: "I understand 後接名詞短語 his disappointment。as 引出原因，wanted 用過去式回顧孩子原先的期望。",
    context: "前句的 his advice 指醫生的意見，本句的 his disappointment 則屬於孩子。生日願望讓讀者辨清指代，也令體諒更具體。",
    formula: "I understand ［感受］, as ［造成感受的原因］.",
    example: "I understand your frustration, as you waited all morning.",
    keywords: ["his disappointment", "a pet for his birthday"],
    syntax: ["I understand", "as he wanted"],
    refs: [
      {"id": "D5-14", "why": "把兒子 very upset 的狀態名詞化為 his disappointment。"},
      {"id": "D5-15", "why": "把盼望收到生日寵物寫成失望的原因，沒有斷言已收到寵物。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-suitability",
    task: "B",
    kind: "sentence",
    paragraph: "drawbacks",
    text: "Sugar gliders may not suit him.",
    why: "張太要求解釋飼養建議。這句先給出整段判斷，以下各句才逐項支持。",
    form: "Sugar gliders 是複數主語，may 後接動詞原形 suit。may not suit 表示可能不適合，him 接續前段的兒子。",
    context: "從孩子的需要說起，避免用命令口吻否定他的喜好。單靠這個判斷仍未回答「為甚麼」。",
    formula: "［選擇］ may not suit ［對象］.",
    example: "Evening classes may not suit younger pupils.",
    keywords: ["Sugar gliders", "him"],
    syntax: ["may not suit"],
    refs: [
      {"id": "D5-16", "why": "把家長要求解釋的問題改成一個有保留的段首判斷。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-space",
    task: "B",
    kind: "sentence",
    paragraph: "drawbacks",
    text: "They need plenty of space, which many Hong Kong flats lack.",
    why: "先寫動物的空間需求，再說明這項需求在香港為何難以滿足。",
    form: "which 指前面的 plenty of space，在補充子句裏作 lack 的受詞。把子句還原就是 many Hong Kong flats lack that space。",
    context: "many 限定住宅的範圍。這樣既交代香港的實際處境，也避免在不知道張太住所大小時替她下判斷。",
    formula: "［主語］ need ［資源］, which ［另一主語］ lack.",
    example: "Young trees need sunlight, which many narrow courtyards lack.",
    keywords: ["plenty of space", "many Hong Kong flats"],
    syntax: ["They need", "which", "lack"],
    refs: [
      {"id": "2014-b1-cue-09-sugar-gliders", "why": "把 need lots of space 改成 need plenty of space，再把住宅太小改寫成缺乏所需空間。", "phrase": "need lots of space; HK flats too small"}
    ],
    points: ["6.4"]
  },
  {
    id: "2014-b1-model-b-handling-company",
    task: "B",
    kind: "sentence",
    paragraph: "drawbacks",
    text: "They may bite when handled or get lonely if kept alone.",
    why: "同一句有兩個不同的風險，每個風險有自己的條件。讀時把動作和條件配成兩組。",
    form: "may 同時管轄 bite 和 get lonely。when handled 可展開為 when they are handled，if kept alone 可展開為 if they are kept alone。",
    context: "被人抱起或接觸時有咬人的風險，單獨飼養則可能感到孤單。分清兩組條件，家長才不會誤以為孤單就是咬人的原因。",
    formula: "［主語］ may ［動作］ when ［過去分詞］ or ［變化］ if ［過去分詞短語］.",
    example: "These plants may wilt when moved or turn yellow if overwatered.",
    keywords: ["bite", "get lonely"],
    syntax: ["They may", "when handled", "if kept alone"],
    refs: [
      {"id": "DE-09", "why": "由曾經咬人的個案歸納可能性，避免寫成每次都咬人。"},
      {"id": "DE-11", "why": "把 when you handle them 轉為以動物為主語的省略被動結構。"},
      {"id": "D6-16", "why": "把只養一隻改成 if kept alone，交代條件。"},
      {"id": "D6-17", "why": "保留 get lonely，單獨飼養和孤單合成一項。"}
    ],
    points: ["6.6", "6.3"]
  },
  {
    id: "2014-b1-model-b-night",
    task: "B",
    kind: "sentence",
    paragraph: "drawbacks",
    text: "Active at night, they can keep your family awake with their noise.",
    why: "先指出蜜袋鼯的活動時間，再說明噪音怎樣影響一家人的睡眠。",
    form: "Active at night 是放在句首的形容詞短語，描述主語 they。keep 後接受詞 your family 和形容詞 awake，表示令家人一直醒着。",
    context: "原帖先說狗吵醒家人，另一位飼主其後才作比較。用 can 表示可能的影響，既有根據，又沒有把別人的經歷當成張太家的事實。",
    formula: "［形容詞短語］, ［主語］ can keep ［受詞］ ［形容詞］.",
    example: "Rich in fibre, these snacks can keep you full for longer.",
    keywords: ["Active at night", "your family", "their noise"],
    syntax: ["they can keep", "awake"],
    refs: [
      {"id": "DF-14", "why": "蜜袋鼯飼主直接提到噪音。"},
      {"id": "DF-29", "why": "把 nocturnal 換成家長容易理解的 active at night。"},
      {"id": "DF-30", "why": "same problem 把蜜袋鼯的情況連回前一帖，才有根據說明噪音的影響。"},
      {"id": "DF-25", "why": "從前帖借用 kept everyone awake，配合後帖的比較改成 can keep your family awake。"}
    ],
    points: ["6.5"]
  },
  {
    id: "2014-b1-model-b-smell",
    task: "B",
    kind: "sentence",
    paragraph: "drawbacks",
    text: "They can also smell unpleasant, so their cages need frequent cleaning.",
    why: "把氣味和清潔負擔連成因果，補足家長每天照料時要考慮的問題。",
    form: "smell 在這裏是連繫動詞，後接形容詞 unpleasant。so 引出結果，主語由 They 轉成 their cages。need cleaning 表示需要被清潔。",
    context: "also 承接前面的缺點。氣味和勤洗籠子說明同一項麻煩，合寫能讓家長看出兩者的關係。",
    formula: "［主語］ can smell ［形容詞］, so ［物件］ need ［動名詞］.",
    example: "Sports shoes can smell bad, so their insoles need washing.",
    keywords: ["unpleasant", "frequent cleaning"],
    syntax: ["can also smell", "so their cages", "need"],
    refs: [
      {"id": "DS-08", "why": "把飼主口語的 really smelly 改成較客觀的 smell unpleasant。"},
      {"id": "DS-09", "why": "把 clean the cage pretty often 改為籠子需要 frequent cleaning，保留頻率。"}
    ],
    points: ["6.2"]
  },
  {
    id: "2014-b1-model-b-suggestion",
    task: "B",
    kind: "sentence",
    paragraph: "alternative",
    text: "Would you consider a small, non-poisonous snake for your son?",
    why: "由解釋問題轉到提供選擇，回應家長的第二個要求。",
    form: "Would you consider 後直接接名詞短語。small 和 non-poisonous 一同限定 snake，for your son 點明替誰考慮。",
    context: "問題句把決定權留給家長。Kerry 特別指定無毒蛇，序言還談到體型，兩個限定都要保留，讓下一句的 Such snakes 有清楚所指。",
    formula: "Would you consider a/an ［有具體特點的選擇］ for ［對象］?",
    example: "Would you consider a shorter course for your daughter?",
    keywords: ["a small, non-poisonous snake"],
    syntax: ["Would you consider", "for your son"],
    refs: [
      {"id": "D5-17", "why": "回應家長希望另有選擇的要求。"},
      {"id": "task-b-suggest-snake", "why": "把指示中的第三人稱 she 改成直接詢問家長的 you。"},
      {"id": "task-b-non-poisonous-qualification", "why": "把指示括號中的限制放在 snake 前，明確指定無毒蛇。"},
      {"id": "D8-15", "why": "由指南補回 small，和下一句的建議範圍保持一致。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-quiet-feeding",
    task: "B",
    kind: "sentence",
    paragraph: "alternative",
    text: "Such snakes can make quiet pets and are easy to feed.",
    why: "把替代選擇的兩個好處並列。安靜呼應剛才的夜間噪音，容易餵飼則是另一項實際考慮。",
    form: "Such snakes 指上一句限定的蛇類。兩個謂語共用主語，前半用 can make 表示可以成為，後半用 are easy to feed 表示餵飼牠們很容易。",
    context: "can 保留個別差異。把容易的範圍限定在 feed，便不會把聽到的餵飼資訊擴大成所有照料工序都容易。",
    formula: "Such ［複數名詞］ can make ［評價］ and are easy to ［動詞原形］.",
    example: "Such benches can make comfortable seats and are easy to move.",
    keywords: ["quiet pets", "feed"],
    syntax: ["Such snakes can make", "and are easy to"],
    refs: [
      {"id": "DF-19", "why": "把個別飼主的 he’s quiet 改成 can make quiet pets，保留可能性。"},
      {"id": "2014-b1-cue-11-snake-feeding", "why": "把 Feeding a snake is really easy 轉為以蛇作主語的 are easy to feed。", "phrase": "feeding is easy"}
    ],
    points: ["6.7", "6.8"]
  },
  {
    id: "2014-b1-model-b-safety",
    task: "B",
    kind: "sentence",
    paragraph: "alternative",
    text: "They are usually safe for children.",
    why: "最後回到孩子這位實際飼主，限定指南對安全性的說法。",
    form: "They 承接上文的小型無毒蛇。usually 放在 are 和形容詞 safe 之間，for children 點明評估對象。",
    context: "指南談的是一般情形。保留 usually 可避免向家長作絕對保證，範圍也只限於上一句談的蛇類。",
    formula: "［主語］ are usually ［形容詞］ for ［對象］.",
    example: "Morning sessions are usually convenient for parents.",
    keywords: ["safe for children"],
    syntax: ["They are usually"],
    refs: [
      {"id": "D8-13", "why": "指南先把範圍限定於無毒蛇。"},
      {"id": "D8-14", "why": "把口語的 kids 改為正式回信較合適的 children。"},
      {"id": "D8-15", "why": "保留 small 和 usually 所限定的意思，省去強調語 perfectly。"}
    ],
    points: ["6.9"]
  },
  {
    id: "2014-b1-model-b-sincerely",
    task: "B",
    kind: "signoff",
    paragraph: "signoff",
    text: "Yours sincerely,",
    why: "寫完建議後，以具名收件人的正式書信結語收束。",
    form: "Yours sincerely 是慣用結語。Yours 放在行首，sincerely 用小寫，逗號後另起一行署名。",
    context: "開首已寫 Dear Mrs Cheung，結尾選用相配的正式語氣。原信可供參考的是格式，署名要換成回信人。",
    formula: "Dear ［稱謂＋姓氏］, … Yours sincerely,",
    example: "Dear Dr Lee, … Yours sincerely,",
    keywords: [],
    syntax: ["Yours sincerely"],
    refs: [
      {"id": "D5-19", "why": "原信示範具名書信的結語，回信沿用同一禮貌程度。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-b-joey-wong",
    task: "B",
    kind: "name",
    paragraph: "name",
    text: "Joey Wong",
    why: "最後核對「誰代表醫院回信」。指派工作的人與實際執筆的人不同。",
    form: "Joey Wong 是完整姓名，獨立放在結語下一行。署名表明身分，毋須加主語、動詞或句號。",
    context: "正文的 our 代表醫院，I 表示回信人的體諒。用 Joey 的全名把個人身分和院方回應連起來，不能照抄 Kerry 的署名。",
    formula: "［名字］ ［姓氏］（獨立一行）",
    example: "Alice Chan",
    keywords: ["Joey Wong"],
    syntax: [],
    refs: [
      {"id": "situation-writer-joey-wong", "why": "情境指定 Joey Wong 執筆，保留完整姓名和原有拼法。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-c-virtual-pets",
    task: "C",
    kind: "title",
    paragraph: "title",
    text: "Virtual Pets: A Report",
    why: "標題已由答題冊提供，先辨認題目和文類，正文便可直接交代研究所得。",
    form: "冒號前的 Virtual Pets 點題，後面的 A Report 說明文件類別。兩部分都是名詞短語，不用加限定動詞。",
    context: "Kerry 要的是一份內部報告。沿用印好的標題能讓讀者預期下文會分類整理資料，毋須另寫書信稱呼。",
    formula: "［主題］: A Report",
    example: "School Libraries: A Report",
    keywords: ["Virtual Pets"],
    syntax: ["A Report"],
    refs: [
      {"id": "task-c-research-and-report", "why": "指示指定提交報告。答題冊已印出標題，不必在答案欄重抄。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-c-background",
    task: "C",
    kind: "heading",
    paragraph: "background",
    text: "Background",
    why: "先把讀者理解主題前需要知道的資料集中起來，包括定義、開戶方法和普及趨勢。",
    form: "Background 在此指背景資料，用一個名詞作小標題。省去完整句的主語和動詞，讀者可以快速辨認段落用途。",
    context: "Kerry 正在研究網站構想。她先要知道所研究的事物是甚麼，再讀具體活動和好處，才容易判斷各項資料的用途。",
    formula: "［概括本節範圍的名詞］",
    example: "Methodology",
    keywords: ["Background"],
    syntax: [],
    refs: [
      {"id": "task-c-background-information", "why": "把指示中的 background information 縮成名詞小標題。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-c-definition",
    task: "C",
    kind: "sentence",
    paragraph: "meaning",
    text: "A virtual pet is a computer-generated animal that people care for online.",
    why: "首句界定「虛擬」的意思。要說明動物本身由電腦生成，單寫在網站上飼養仍有歧義。",
    form: "is 後用 a computer-generated animal 指出類別。computer-generated 是複合形容詞。that 引出關係子句，指回 animal，在 care for 後充當介詞的受詞。",
    context: "正文先說明寵物並非真實動物，再交代用戶如何照料。讀者可據此分辨虛擬寵物服務和介紹真實動物的網站。",
    formula: "A/An ［名稱］ is a/an ［類別］ that people ［動作］ ［情境］.",
    example: "A travel blog is a website that people update during a trip.",
    keywords: ["computer-generated animal", "online"],
    syntax: ["A virtual pet is", "that people care for"],
    refs: [
      {"id": "D9-10", "why": "由受訪者的分類 pet 起步，改用 animal 避免把定義寫成同字反覆。"},
      {"id": "D9-11", "why": "把 isn’t real 放回網上飼養的語境，以 computer-generated 作正面釋義。"},
      {"id": "D9-06", "why": "網站交代活動所在，支持 online。"},
      {"id": "DK-12", "why": "受訪者提到照料自己的寵物，改為一般用戶的行為。"}
    ],
    points: ["7.1a"]
  },
  {
    id: "2014-b1-model-c-account",
    task: "C",
    kind: "sentence",
    paragraph: "meaning",
    text: "Users can create an account on a virtual pet website and adopt one.",
    why: "定義之後交代新用戶怎樣開始。要寫明在甚麼地方開立甚麼，才不會只剩「上網」這個含糊動作。",
    form: "Users 作主語，can 同時管轄 create 和 adopt。on a virtual pet website 指明開戶地點。one 代替上一句談到的一隻虛擬寵物。",
    context: "讀者從開戶讀到領養，便能理解服務流程。領養說明開戶後可以做甚麼，沒有把同一件事再列入活動段。",
    formula: "［使用者］ can ［動詞一］ on ［平台］ and ［動詞二］ one.",
    example: "Readers can browse the new magazines on the library website and reserve one.",
    keywords: ["create an account", "on a virtual pet website", "adopt"],
    syntax: ["Users can", "and", "one"],
    refs: [
      {"id": "D9-16", "why": "把第二人稱 go online to a virtual pet website 改成第三人稱敘述，保留網站。"},
      {"id": "D9-17", "why": "保留 create an account，點出開戶這個具體步驟。"},
      {"id": "DT-22", "why": "把 Michael adopted me 的個人經歷轉為用戶可以領養一隻虛擬寵物。"}
    ],
    points: ["7.1b"]
  },
  {
    id: "2014-b1-model-c-popularity",
    task: "C",
    kind: "sentence",
    paragraph: "trend",
    text: "Virtual pets have become increasingly popular.",
    why: "先用一句話解讀圖表，讓讀者知道下面的數字要支持哪個判斷。",
    form: "have become 是現在完成式，把過去至資料所示時期的變化連起來。increasingly 修飾形容詞 popular，表示受歡迎程度逐步上升。",
    context: "用飼主人數增加作為普及程度提高的依據。下一句交代數據年份，讓讀者掌握這項判斷的時間範圍。",
    formula: "［複數主語］ have become increasingly ［形容詞］.",
    example: "Online workshops have become increasingly common.",
    keywords: ["popular"],
    syntax: ["have become increasingly"],
    refs: [
      {"id": "DG-02", "why": "圖題以全球飼主為統計對象，據此解讀普及程度。"},
      {"id": "DG-17", "why": "每一柱都比前一年高，支持 increasingly popular，圖表沒有說明增長原因。"}
    ],
    points: ["7.1c"]
  },
  {
    id: "2014-b1-model-c-growth",
    task: "C",
    kind: "sentence",
    paragraph: "trend",
    text: "The number of owners worldwide rose every year from about 6 million in 2009 to about 27 million in 2013.",
    why: "用首尾兩個讀數支持上句，再用 every year 說明中間各年也持續上升。",
    form: "主語的中心是單數 number。rose 是 rise 的過去式，配合已完結的年份。from 和 to 各引出一個讀數及其年份，about 表示估計。",
    context: "worldwide 限定統計範圍。原圖沒有在柱頂印出精確總數，兩端都加 about，既能展示升幅，也避免讓 Kerry 誤以為這是精確點算。",
    formula: "The number of ［對象］ rose from about ［數量］ in ［年份］ to about ［數量］ in ［年份］.",
    example: "The number of visitors rose from about 800 in 2020 to about 950 in 2022.",
    keywords: ["owners worldwide", "6 million", "2009", "27 million", "2013"],
    syntax: ["The number of", "rose every year", "from about", "to about"],
    refs: [
      {"id": "DG-02", "why": "從圖題抽取飼主人數及全球範圍。"},
      {"id": "DG-03", "why": "按縱軸把兩個約數都寫成以百萬為單位的人數。"},
      {"id": "DG-12", "why": "讀第一柱的高度，配上起始年 2009。"},
      {"id": "DG-16", "why": "讀最後一柱的高度，配上終止年 2013。"},
      {"id": "DG-17", "why": "檢查中間每年都上升後，才用 every year。柱高差異並不相等。"}
    ],
    points: ["7.1c"]
  },
  {
    id: "2014-b1-model-c-activities",
    task: "C",
    kind: "heading",
    paragraph: "activities",
    text: "Activities",
    why: "用新小標題把焦點由服務背景移到飼主可以參與的活動。",
    form: "activity 以輔音字母加 y 結尾，變成複數時把 y 改成 ies。複數小標題預告下文有多項活動。",
    context: "接着讀每項活動時，先找出誰做甚麼。這樣能把「可以玩甚麼」和下一節「有甚麼得益」分開。",
    formula: "［活動類別的複數名詞］",
    example: "Workshops",
    keywords: ["Activities"],
    syntax: [],
    refs: [
      {"id": "task-c-what-owners-do", "why": "把指示中的 what virtual pet owners do 概括為 Activities。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-c-birthday-cards",
    task: "C",
    kind: "sentence",
    paragraph: "actions",
    text: "Owners can send birthday cards to their own pets or to other pets on the site.",
    why: "先寫一項有兩種收件對象的活動。讀到寄生日卡時，要問「寄給誰？」",
    form: "send 後先放物件 birthday cards，然後用 to 帶出收件對象。or 後重複 to，清楚地把自己的寵物和網站上的其他寵物並列。",
    context: "把受訪者的 I can 改為 Owners can，便從個人經驗轉成服務介紹。若只提自己的寵物，就漏掉與其他寵物互動的部分。",
    formula: "［人］ can send ［物件］ to ［對象甲］ or to ［對象乙］.",
    example: "Students can send questions to their teachers or to the organisers.",
    keywords: ["birthday cards", "their own pets", "other pets on the site"],
    syntax: ["Owners can send", "or to"],
    refs: [
      {"id": "DK-28", "why": "把 send my pet or other pets ... a birthday card 的雙受詞結構改為先說寄甚麼，再用兩個 to 說明對象。"}
    ],
    points: ["7.2a"]
  },
  {
    id: "2014-b1-model-c-contest-toys",
    task: "C",
    kind: "sentence",
    paragraph: "actions",
    text: "They can also enter their pets in beauty contests and give them toys such as footballs.",
    why: "一句整合兩個寵物的故事。先把敘事角度轉成飼主，再分辨兩個動作各自提供哪項資料。",
    form: "They 回指 Owners。can 管轄 enter 和 give。enter their pets in 表示替寵物報名，give them toys 的 them 也指寵物，such as 引出玩具例子。",
    context: "保留飼主作主語，可避免把主人誤寫成選美參賽者。足球是玩具的一個例子，讀者看到的是參賽和獲贈玩具兩項活動。",
    formula: "［主語］ can ［動作一］ and give ［對象］ ［類別］ such as ［例子］.",
    example: "Teachers can organise games and give pupils prizes such as notebooks.",
    keywords: ["their pets", "beauty contests", "toys", "footballs"],
    syntax: ["They can also enter", "and give them", "such as"],
    refs: [
      {"id": "DT-15", "why": "將寵物口吻的 I was entered 轉為主人主動替寵物報名。"},
      {"id": "DT-27", "why": "由 Michael 送玩具的經歷概括飼主可以做的事。"},
      {"id": "DT-28", "why": "把個別的 a new football 轉為 toys 的例子，省去日期。"}
    ],
    points: ["7.2b", "7.2c"]
  },
  {
    id: "2014-b1-model-c-hide-and-seek",
    task: "C",
    kind: "sentence",
    paragraph: "actions",
    text: "When they play hide-and-seek, the pet hides and its owner looks for it.",
    why: "最後用一個有分工的遊戲說明飼主和寵物怎樣互動。",
    form: "When 引出時間子句。主句由 and 連接兩部分，主語分別是 the pet 和 its owner。its 表示所屬，it 回指被尋找的寵物。",
    context: "把寵物口述的 I 還原為 the pet，再把 Hamish 換成 its owner。讀者看得出誰躲、誰找，也知道遊戲的名稱。",
    formula: "When ［參加者］ play ［遊戲］, ［甲］ ［動作一］ and ［乙］ ［動作二］.",
    example: "When children play tag, one child chases the others and they run away.",
    keywords: ["hide-and-seek", "the pet hides", "its owner looks for it"],
    syntax: ["When they play"],
    refs: [
      {"id": "DT-33", "why": "先確定這是主人和寵物一起玩的遊戲。"},
      {"id": "DT-35", "why": "由寵物說的 I can hide 確定躲藏的一方。"},
      {"id": "DT-36", "why": "Hamish 負責找出寵物。將兩個動作合起來，便可概括為 hide-and-seek。"}
    ],
    points: ["7.2d"]
  },
  {
    id: "2014-b1-model-c-benefits",
    task: "C",
    kind: "heading",
    paragraph: "benefits",
    text: "Benefits",
    why: "另開一節，改答飼主從虛擬寵物得到甚麼好處。",
    form: "Benefits 是複數名詞，在這個位置與 Activities 同樣用作小標題。它概括下文的不同得益。",
    context: "從費用談到責任感和日後飼養真實動物的準備，這三方面都回應 Kerry 所問的 advantages。換用同義詞可避開照抄整句指示。",
    formula: "［概括多項得益的複數名詞］",
    example: "Advantages",
    keywords: ["Benefits"],
    syntax: [],
    refs: [
      {"id": "task-c-advantages", "why": "用 Benefits 概括 the advantages of keeping a virtual pet。"}
    ],
    points: []
  },
  {
    id: "2014-b1-model-c-free",
    task: "C",
    kind: "sentence",
    paragraph: "advantages",
    text: "Keeping a virtual pet is free.",
    why: "先交代最容易理解的經濟好處，再用下一句具體比較開支。",
    form: "Keeping a virtual pet 整個動名詞短語作主語，表示一項活動，所以後面用單數 is。free 在費用語境中解作免費。",
    context: "把原話的 it 還原為飼養虛擬寵物這件事，即使讀者直接跳到好處一節，也看得懂甚麼是免費的。",
    formula: "［動名詞短語］ is ［形容詞］.",
    example: "Borrowing a library book is free.",
    keywords: ["a virtual pet", "free"],
    syntax: ["Keeping", "is"],
    refs: [
      {"id": "D9-22", "why": "把 it’s free 展開，明確指出免費的是飼養虛擬寵物。"}
    ],
    points: ["7.3a"]
  },
  {
    id: "2014-b1-model-c-costs",
    task: "C",
    kind: "sentence",
    paragraph: "advantages",
    text: "Unlike owners of real pets, users need not pay for food or toys.",
    why: "把免費的意思落實到食物和玩具兩項開支，讓讀者可以與飼養真實寵物比較。",
    form: "Unlike 引出比較的一方 owners of real pets，逗號後的 users 也要指人。need not 是情態用法，後面直接接動詞原形 pay。",
    context: "兩邊都用主人作比較，句意便對稱。need not pay 表示毋須付費，與禁止付款意思不同。這句為上文的免費提供例子。",
    formula: "Unlike ［一類人］, ［另一類人］ need not ［動詞原形］.",
    example: "Unlike visitors, members need not buy tickets.",
    keywords: ["owners of real pets", "food or toys"],
    syntax: ["Unlike", "users need not pay for"],
    refs: [
      {"id": "D9-23", "why": "把 don’t have to buy 改為 need not pay for，保留兩項開支。"},
      {"id": "D9-24", "why": "把真實寵物的開支移到句首作比較，兩邊都以飼主為對象。"}
    ],
    points: ["7.3a"]
  },
  {
    id: "2014-b1-model-c-responsibility",
    task: "C",
    kind: "sentence",
    paragraph: "advantages",
    text: "Children learn to take responsibility by remembering to feed and care for their virtual pets.",
    why: "把抽象的責任感和每天要記住的工作連起來，說明孩子怎樣學習負責。",
    form: "learn to 後接動詞原形 take。by 後接 remembering 說明方法，remember to 表示記得要做某事。feed 和 care for 共用 to 及受詞 their virtual pets。",
    context: "只寫孩子可以餵飼寵物，會像上一節的活動清單。加入 by remembering，讀者才看得出持續記住照料工作與培養責任感的關係。",
    formula: "［人］ learn to ［能力］ by remembering to ［動作一］ and ［動作二］.",
    example: "Pupils learn to manage their time by remembering to plan and review their work.",
    keywords: ["take responsibility", "feed and care for", "their virtual pets"],
    syntax: ["Children learn to", "by remembering to"],
    refs: [
      {"id": "DK-09", "why": "由 Kit 父親提到的責任歸納孩子可學到的能力。"},
      {"id": "DK-11", "why": "保留 remember to feed，作為培養責任感的方法。"},
      {"id": "DK-12", "why": "把照顧和餵飼並列，將 him 改為指代清楚的 their virtual pets。"}
    ],
    points: ["7.3b"]
  },
  {
    id: "2014-b1-model-c-practice",
    task: "C",
    kind: "sentence",
    paragraph: "advantages",
    text: "This gives them practice before they get a real pet.",
    why: "末句從現在的照料經驗引到日後飼養真實寵物，完成最後一項好處。",
    form: "This 概括上一句所說的照料經驗，them 指孩子。give 加受詞和不可數名詞 practice，before 再接完整子句，交代兩件事的先後。",
    context: "用 This 連接兩句，讓讀者看見責任訓練的進一步用途。只說可預先練習，沒有把某一家長訂下的一年期限當作共同規則。",
    formula: "This gives ［人］ practice before they ［動詞原形］.",
    example: "This gives students practice before they speak in public.",
    keywords: ["practice", "a real pet"],
    syntax: ["This gives them", "before they get"],
    refs: [
      {"id": "DK-22", "why": "把受訪者所說的 practice 轉為 give someone practice，交代得益者。"},
      {"id": "DK-15", "why": "保留 before a real one 的先後關係，改為完整子句 before they get a real pet。"}
    ],
    points: ["7.3c"]
  }
];
