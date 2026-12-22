// T1-024 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1085,981];
export const question="The diagram below shows how fabric is manufactured from bamboo.";
export const scope=[
 ["原料","竹子"],
 ["題目焦點","竹纖維布料"],
 ["製成品","衣物"],
 ["讀圖依據","編號與箭嘴"]
];
export const goals=["按編號核對全程，再找出物料轉變的分界","追蹤竹莖如何變成纖維","由纖維追蹤至衣物"];
export const transfer=["若另一幅圖在最後一格展示三種成品，應如何計算工序？","先數編號，再查三種成品之間有沒有先後箭嘴。若只屬同一步的例子，就算一個階段。"];
export const intro=["題目要追蹤哪種物料？","先讀圖名，再找編號和箭嘴。沿箭嘴看，找出原料、布料和成品的位置。","A H I","竹子、布料與衣物","比對題目和圖末。布料是題目焦點，最後一格還展示布料的用途。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","用 illustrates 引出圖示的內容。"],
 ["how fabric is manufactured from bamboo","the process by which bamboo is converted into fabric","竹子轉化為布料的過程","把原料提前作主語，用 is converted into 帶出結果。"],
 ["fabric","and, ultimately, clothing items","並最終製成衣物","按最後一格補充用途，用 ultimately 標示終點。"]
];
export const nodes={
 A:[59,82,240,233,"Planting","春季種竹","1"],
 B:[440,82,162,241,"Harvest","秋季收割","2"],
 C:[793,82,227,209,"Strips","竹條","3"],
 D:[759,434,287,206,"Liquid pulp","液態漿料","4"],
 E:[376,434,309,210,"Filtering","濾出長纖維","5"],
 F:[56,434,234,201,"Softening","軟化纖維","6"],
 G:[54,762,204,200,"Yarn","紗線","7"],
 H:[434,761,207,200,"Fabric","布料","8"],
 I:[794,762,241,194,"Garments","衣物","9"],
 J:[96,470,188,64,"Water and amine oxide","水和胺氧化物"],
 K:[796,849,98,99,"Socks","襪子"],
 L:[877,771,151,135,"T-shirt","T 恤"]
};
export const edges={
 AB:["M305 241H419","Bamboo matures before harvest.","竹子長成後才收割。"],
 BC:["M657 241H770","The stems are cut into strips.","竹莖切成細條。"],
 CD:["M914 315V401","The strips are crushed into pulp.","竹條被壓成漿料。","轉向下方"],
 DE:["M762 542H649","Filtering separates long fibres.","過濾使長纖維與液體分離。","向左追蹤"],
 EF:["M405 542H291","The extracted fibres are softened.","濾出的纖維經過軟化。"],
 FG:["M164 654V741","The fibres are spun into yarn.","纖維紡成紗線。","轉向下方"],
 GH:["M286 797H401","Yarn is woven into fabric.","紗線織成布料。"],
 HI:["M670 797H783","Fabric is made into clothes.","布料製成衣物。"]
};
export const decisions=[
 ["工序與終點","全程共幾步？在哪裏結束？","逐一數帶圈編號，每次轉行先確認箭嘴方向，最後查有沒有回程。","A B C D E F G H I","AB BC CD DE EF FG GH HI","第二行由右至左。九個編號連成一條路，末格沒有回程箭嘴。","A+I","由春季種竹到成衣，襪子和上衣同屬第九步。","linear, nine-stage","把方向和步數放在 process 前，再用 beginning 和 ending 交代兩端。","beginning with"],
 ["分段位置","哪一格的產物可連接前後兩段？","先找出原料在哪一步分離，再看下一步處理的是哪一部分。","C D E F G H","CD DE EF","破碎產生漿料，過濾分出纖維。下一步沿用的物料是纖維。","EF FG GH","把提取纖維以前的工序放在前段，後段由軟化纖維寫至織布。","while","用 while 並列兩段的功能，從 preparing 轉到 turn … into。","while the"],
 ["季節次序","哪兩個標籤交代生長期？","先把括號內的季節配回動作，再沿第一個箭嘴核對次序。","A B","AB","春季種植，秋季收割。用兩個季節界定生長期。","A+B","圖中沒有月份，保留季節便足夠。","until autumn","用 until 表示生長持續至秋季，再用 when 引出收割。","when they"],
 ["原料與形狀","收割後，竹莖的形狀怎樣改變？","從採收圖找到下一個工具，讀該格的動詞和形狀。","B C","BC","鋸切後得到窄條，主語可由整株竹子收窄至竹莖。","B+C","左圖表示採收已完成，右圖交代切割結果。","are cut into","用 Once 接已完成的採收動作，主句用被動式寫竹莖。","the stems"],
 ["物料轉變","第三步的產物在下一格變成甚麼？","在第一行末找向下的箭嘴，讀出第四步括號內的結果。","C D","CD","竹條經壓碎後變成液態漿料。","C+D","用 These strips 接回上句，再交代物料的新形態。","so that","先寫 are crushed 表示動作，再以 so that 連接結果。","so that"],
 ["過濾目的","過濾後保留哪一部分？","沿第二行的箭嘴走，核對過濾前的物料和下一格的主語。","D E F","DE EF","漿料分成液體和纖維，下一格繼續處理纖維。","D+E","以漿料作主語，目的語寫明要分離的兩部分。","in order to","用 is filtered 寫工序，再以 in order to separate 解釋用途。","in order to"],
 ["加入物","纖維在哪一步加入其他物料？","找到 fibres 再次出現的位置，核對括號列出的兩種加入物。","E F J","EF","濾出的纖維進入軟化工序。","J+F","水和胺氧化物在同一格加入，共同用於軟化。","through the addition of","用 the extracted fibres 承接前段，再用 through 說明方法。","through the"],
 ["紡紗","由第二行轉入末行，物料有何變化？","從軟化工序追蹤向下的箭嘴，讀出下一個動詞和產物。","F G","FG","經處理的纖維被紡成紗線。","F+G","they 指前一句的 fibres，紗線到此才出現。","spun into","先用 After 回指處理，再用 are spun into 接新產物。","they are spun"],
 ["織布","紗線如何轉為題目中的成品？","比對末行前兩個動詞，各自接甚麼產物？","G H","GH","紡紗所得的紗線成為織布原料。","G+H","spin 的產物是 yarn，weave 的產物是 fabric。","woven","用 The yarn 接回上句，以 to produce 點明織布結果。","to produce"],
 ["末格例子","最後兩件物品要分開計步嗎？","先核對末格編號，再找兩件物品之間有沒有方向箭嘴。","H I","HI","布料製成衣物。兩件衣物都放在第九格。","K+L","襪子與 T 恤是同級例子，兩者之間沒有先後次序。","such as","先概括為 clothing products，再用 such as 列舉。","such as"]
];
export const paragraphs=[
 [["The diagram illustrates the process by which bamboo is converted into fabric and, ultimately, clothing items.","該圖說明竹子如何被轉化成布料，並最終製成衣物。"]],
 [["Overall, this is a linear, nine-stage manufacturing process, beginning with the cultivation of bamboo plants in spring and ending with finished garments.","整體而言，這是一個線性的九階段製造流程，從春季種植竹子開始，以製成成衣結束。"],["The early stages are concerned with growing and mechanically preparing the bamboo, while the later stages turn the extracted fibres into yarn and woven cloth.","前期階段主要涉及竹子的生長和機械處理，而後期階段則把提取出的纖維轉化為紗線和織布。"]],
 [["At the outset, bamboo plants are planted in spring and left to mature until autumn, when they are harvested.","一開始，竹子在春季被種下，並被留待生長至秋季，然後被收割。"],["Once the crop has been collected, the stems are cut into narrow strips.","當作物被收集後，竹莖會被切成細條。"],["These strips are then crushed so that they are reduced to a liquid pulp.","然後，這些竹條會被壓碎，使其變成液態漿料。"],["Following this, the pulp is filtered in order to separate the long fibres from the remaining liquid.","接著，漿料會被過濾，以便把長纖維從剩餘液體中分離出來。"]],
 [["In the next stage, the extracted fibres are softened through the addition of water and amine oxide.","在下一階段，提取出的纖維會透過加入水和胺氧化物而被軟化。"],["After they have been treated in this way, they are spun into yarn.","當它們以這種方式處理後，便會被紡成紗線。"],["The yarn is subsequently woven to produce bamboo fabric.","隨後，紗線會被編織成竹纖維布料。"],["Finally, this fabric is made into everyday clothing products, such as socks and T-shirts.","最後，這些布料會被製成日常衣物產品，例如襪子和 T 恤。"]]
];
