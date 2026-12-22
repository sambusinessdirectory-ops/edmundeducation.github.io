// T1-027 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1108,1146];
export const question="The diagram below shows the process for recycling plastic bottles.";
export const scope=[
 ["回收對象","塑膠瓶"],
 ["起點","回收箱"],
 ["處理","回收再造"],
 ["終點","多種製成品"]
];
export const goals=["沿主線數工序，查哪些成品可能返回","追蹤收集、篩選與壓縮","逐步核對物料的形態"];
export const transfer=["若末格只畫出衣服和鉛筆，起點只收膠瓶，還可推斷成品會回到同一條路嗎？","兩種成品都不符合入口條件。只可描述物料獲得再用，圖中欠缺它們重返膠瓶回收箱的證據。"];
export const intro=["標題中的 plastic bottles 指甚麼？","讀圖名和第一格，再找印有 end products 的一格。逐一辨認工序編號。","A I","入口與出口有哪些物品？","入口指定塑膠瓶，出口有多種產品。引言可概括回收和再製兩個動作。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","用 illustrates 引出工序。"],
 ["the process for recycling plastic bottles","the process by which plastic bottles are recycled","回收塑膠瓶的過程","用 by which 帶出被動句，把塑膠瓶放在主語位置。"],
 ["recycling","and converted into new goods","並轉化成新產品","按最後一格補充再造的結果，兩個動詞共用 are。"]
];
export const nodes={
 A:[148,101,202,263,"Recycling bin","投入回收箱","1"],
 B:[427,80,246,233,"Collection","回收車收集","2"],
 C:[717,105,266,263,"Sorting","分類","3"],
 D:[766,431,198,221,"Blocks","壓成方塊","4"],
 E:[782,713,181,226,"Crushing","粉碎","5"],
 W:[726,947,244,147,"Washing","清洗"],
 F:[497,789,173,307,"Plastic pellets","塑膠顆粒","6"],
 G:[208,949,212,191,"Heating","加熱顆粒","7"],
 H:[148,714,250,189,"Raw material","原材料","8"],
 I:[142,433,322,217,"End products","製成品","9"],
 J:[783,277,84,91,"Accepted","合格"],
 K:[870,277,86,91,"Rejected","不合格"],
 L:[145,478,53,138,"New bottle","新膠瓶"],
 M:[248,474,208,174,"Other products","其他產品"],
 N:[220,166,48,45,"Used bottle","用過的膠瓶"],
 O:[412,995,93,67,"Pellets","顆粒"],
 P:[170,559,90,90,"Food containers","食物盒"]
};
export const edges={
 AB:["M369 223H414","A truck empties the bins.","回收車收集箱內膠瓶。"],
 BC:["M690 223H735","The truck takes bottles for sorting.","回收車把膠瓶運往分類站。"],
 CD:["M865 375V426","Accepted bottles become blocks.","合格膠瓶壓成方塊。","只追蹤合格品"],
 DE:["M866 665V717","Blocks are crushed into pieces.","塑膠方塊被粉碎。"],
 WF:["M730 1017H685","Clean fragments become pellets.","清洗後的碎片製成塑膠顆粒。"],
 GH:["M327 952L299 909","Heating produces raw material.","加熱後得到原材料。"],
 HI:["M281 702L308 660","New products are made.","原材料製成多種商品。"],
 HP:["M255 702L228 660","Containers are one possible use.","食物盒是其中一種成品。","用途舉例"],
 IA:["M267 429V377","A new bottle can re-enter the route.","新膠瓶用完後可再回收。","可能回流"]
};
export const decisions=[
 ["主線與步數","怎樣數清回收的主要步驟？","只數帶圈數字，沿箭嘴轉彎；碰到沒有新編號的動作先查前後兩步。","A B C D E W F G H I","AB BC J+K J CD DE W WF G GH HI","從回收箱追到成品共有九個編號。清洗位於粉碎與造粒之間。","A+I","概述用起點及終點交代全程，個別成品留待正文。","nine main stages","用 main 表示只計主要階段，再接 beginning 和 ending。","beginning with"],
 ["回程條件","末格的哪些成品能回到入口？","讀入口指定的物品，再逐一比對末格各成品。找出符合條件的例子。","N I P M L","N+L IA","末格的新膠瓶與入口的物品相同，使用後有機會再被回收。","N+M","衣服和鉛筆不屬圖示的膠瓶入口，回程只適用於部分產品。","some items can","用 largely 限定主線，再用 although 和 can 說明可能回流。","although the"],
 ["起點人物","第一格誰做了甚麼？","把人物手上的物件和投放位置配起來，先找動作執行者。","A N","N+A","消費者把用過的膠瓶放進設有回收標記的箱。","A","人物清楚可見，句子可直接由 consumers 開始。","consumers place","用主動式交代人物，再以 in 指出投放地點。"],
 ["收集與運送","哪一件設備連起前後兩站？","從回收箱沿兩支橫向箭嘴走，分別讀出運輸工具與目的地。","A B C","AB BC","同一輛車先收走膠瓶，再把它們運到回收中心。","B+C","which 指 collection truck，下一個動詞說明車輛的作用。","which transports","先用被動式接回收箱，再用 which 引出運送動作。","which transports"],
 ["分類條件","分類後哪一組繼續加工？","找輸送帶下的兩個符號，先分清篩選結果，再看下方工序。","C J+K","J K J+K","剔號代表合格，交叉號代表拒收。圖中沒有交代拒收品的下一站。","J CD","下文只追蹤合格物料。","are sorted","用 Once there 接地點，再用 with 帶出分開的兩組。","with suitable"],
 ["壓縮結果","瓶子的外形在哪裏首次明顯改變？","從分類往下讀，將輸送帶上的形態與下一格對照。","C D","CD","合格膠瓶壓縮成方塊，方便接續加工。","J+D","圖上可確認方塊形狀。「方便處理」屬用途推論，寫作時可只報告形態。","compressed into","用 accepted 限定對象，以 into 帶出壓縮後的形態。","making them"],
 ["破碎與清洗","清洗的是整塊塑膠嗎？","沿向下箭嘴找到滾輪，再看清洗槽內物料的大小。","D E W","DE E+W","方塊先經滾輪粉碎，落進槽內的是小碎片。","E+W","which 指小碎片。圖中標有清洗，去除雜質是對用途的解釋。","small fragments","用 compacted blocks 接回上段，which are washed 描述碎片。","which are washed"],
 ["造粒","清洗槽旁的箭嘴指向何處？","先確認箭頭方向，再讀機器上方的產品名稱。","W F O","WF","清潔碎片由右向左送入造粒機。","W+O","同一物料先是碎片，離開機器時變成顆粒。","turned into","用 are fed into 交代去向，用 turned into 交代結果。","and turned"],
 ["加熱後的形態","從顆粒到原材料經過哪些處理？","先找熱力符號，再跟向上的箭嘴找出堆放形態。","F O G H","O+G GH","顆粒受熱後變成原材料，下一格畫出成捆堆放的物料。","G+H","第七步交代變化，第八步提供存放形態。","transformed into","用 transformed into 接產物，which 指回 raw material。","which is stored"],
 ["成品範圍","如何把末格多件物品寫進一句？","跟隨原材料上方的兩支箭嘴，查所有成品是否共用一個編號。","H I","HP HI","兩支箭嘴同指第九步，這些產品共用一個工序編號。","L P M","先寫一系列產品，再列膠瓶、食物盒、衣服、購物袋及鉛筆。","including","用 a range of products 概括，再以 including 列出並列例子。","including new"]
];
export const paragraphs=[
 [["The diagram illustrates the process by which plastic bottles are recycled and converted into new goods.","該圖說明塑膠瓶如何被回收，並轉化為新的商品。"]],
 [["Overall, the procedure contains nine main stages, beginning with the disposal of used bottles and ending with the manufacture of various end products.","整體而言，這個流程包含九個主要階段，從丟棄使用過的塑膠瓶開始，到製造各種最終產品結束。"],["It is largely linear, although the production of new bottles means that some items can re-enter the same recycling loop.","它大致上是一個線性流程；不過，由於最終產品中包括新的塑膠瓶，一些物品可以重新進入同一個回收循環。"]],
 [["At the initial stage, consumers place discarded plastic bottles in dedicated recycling bins.","在最初階段，消費者把丟棄的塑膠瓶放入專門的回收箱中。"],["These containers are then emptied by a collection truck, which transports the waste to a recycling centre.","這些回收箱隨後由收集卡車清空，而卡車會把廢棄物運送到回收中心。"],["Once there, the bottles are sorted on a conveyor belt, with suitable items separated from rejected materials.","到達回收中心後，塑膠瓶會在輸送帶上被分類，合適的物品會與被拒收的材料分開。"],["The accepted bottles are subsequently compressed into dense blocks, making them easier to handle before further processing.","合格的塑膠瓶隨後被壓縮成密集的方塊，以便在進一步加工前更容易處理。"]],
 [["In the next phase, the compacted blocks are crushed into small fragments, which are washed to remove impurities.","在下一階段，被壓縮的方塊會被粉碎成小碎片，然後被清洗以去除雜質。"],["The cleaned pieces are fed into a machine and turned into plastic pellets.","清洗後的碎片會被送入機器，並轉化成塑膠顆粒。"],["After this, the pellets are heated and transformed into raw material, which is stored in large bundles.","之後，這些塑膠粒會被加熱並轉化為原材料，而原材料會被存放成大型捆包。"],["Finally, this material is used to manufacture a range of products, including new bottles, food containers, T-shirts, shopping bags and pencils.","最後，這些材料會被用來製造一系列產品，包括新的塑膠瓶、食物容器、 T 恤、購物袋和鉛筆。"]]
];
