// T1-058 · Writing Practice text and authored evidence routes. Manual V3 p. 365.
export const question="The chart below shows the value of one country's exports in various categories during 2015 and 2016. The table shows the percentage change in each category of exports in 2016 compared with 2015.";
export const paragraphs=[
 [["The bar chart compares the export earnings of five product categories in one country in 2015 and 2016, while the table indicates the percentage change in each category over the same period.","這張柱狀圖比較了一個國家在 2015 年和 2016 年五個產品類別的出口收入，而表格則顯示同一期間每個類別的百分比變化。"]],
 [["Overall, export revenues increased in four of the five categories, with gems and jewellery being the only sector to decline.","整體而言，五個出口類別中有四個的收入上升，而寶石和珠寶是唯一下降的類別。"],["Petroleum products remained the highest-earning export in both years, while textiles recorded the strongest percentage growth despite starting from the lowest base.","石油產品在兩年中都是收入最高的出口類別；相反，紡織品雖然起點最低，但錄得最強的百分比增長。"]],
 [["In 2015, petroleum products generated about $61 billion, slightly more than engineered goods, which stood at roughly $58 billion.","2015 年，石油產品創造了約 610 億美元的收入，略高於工程產品約 580 億美元。"],["By 2016, both categories had risen, to approximately $63 billion and $62 billion respectively.","到 2016 年，這兩個類別均有所上升，分別達到約 630 億美元和 620 億美元。"],["Although petroleum products still led the chart, engineered goods narrowed the gap after an 8.5% increase, compared with a more modest 3% rise in petroleum exports.","雖然石油產品仍然位居首位，但工程產品在增長 8.5% 後縮小了差距；相比之下，石油產品的增幅較溫和，只有 3% 。"]],
 [["The remaining categories earned less.","其餘類別的收入較低。"],["Gems and jewellery fell from around $43 billion to about $41 billion, representing a decline of 5.18%.","寶石和珠寶的收入從約 430 億美元下降至約 410 億美元，代表下降了 5.18% 。"],["Agricultural products changed very little, edging up by only 0.81% from just over $30 billion.","農產品變化非常小，從略高於 300 億美元的水平只微升了 0.81% 。"],["By contrast, textiles climbed markedly from approximately $26 billion to $31 billion, making it the fastest-growing category at 15.24%.","相比之下，紡織品從約 260 億美元顯著上升至 310 億美元，使其成為增長最快的類別，增幅達 15.24% 。"]]
];
export const scope=["哪一類出口增幅最大？它的最終出口額也最高嗎？先把百分比和金額分開。","以產品名稱連接兩圖。表格用 2015 年作基數，柱狀圖以十億美元計。",[["橫向分類","Five product categories"],["金額","Export earnings"],["時段","2015 and 2016"],["變動","Percentage change"]],"寫清產品分類和國家，再用 while 引出第二幅圖提供的指標。"];
export const phrases=[
 ["The chart below shows","The bar chart compares","柱狀圖比較","寫出圖表種類，用 compares 帶出比較的指標。"],
 ["in various categories","five product categories in one country","一個國家的五類產品","數清產品種類，把數目和國家範圍放到名詞後。"],
 ["The table shows","the table indicates the percentage change","表格列出百分比變化","用 indicates 引出變幅，句末用 over the same period 對齊年份。"]
];
export const goals=["由變幅排名追查起點和終點","比較兩個領先類別的差距變化","按變化幅度分類其餘產品"];
export const transfer=["另一幅圖中，甲由 80 增至 84，乙由 20 增至 23。哪項增長較快？哪項末年金額較多？","甲增 5%，乙增 15%。乙增長較快，甲的終值 84 較高。","各用自己的起點作分母，再單獨比較終值。"];
export const check="與上一題共用原圖。這次由變幅表出發，按產品名稱回查收入。柱高用範文估值，百分比以原表為準。";
export const editorial={};
export const decisions=[
 ["d","方向分組","可否把五類產品合寫成同一趨勢？","先按正負號分組，數出每組的項目，再核對少數組的柱高。","核對所有變幅的方向","count c*","四個正值，一個負值。","以少數組的產品名稱連回兩條柱","low c*;join c3 a3 b3","寶石與珠寶的變幅為負，出口額由約 43 降至 41 十億美元。","in four of the five categories","在五類產品中的四類","先交代上升的涵蓋範圍，再用 with 引出少數組。","with gems"],
 ["ds","增速與名次","增幅第一的產品，收入也排第一嗎？","先排表中的百分比，保留首位產品的名稱，再看它在兩年柱高中的位置。","按增幅排名，再追查首位的基數","rank c*;join c5 a5 b5","紡織品錄得最大升幅 15.24%，起點只有約 26 十億美元。","分別排列兩年的金額","rank a*;rank b*","石油產品連續兩年居首。紡織品首年金額最低，末年仍在較低的一組。","the strongest percentage growth","百分比增幅最大","用 highest-earning 寫金額，strongest percentage growth 寫增幅，despite 補充起點。","while textiles"],
 ["s","首年基準","怎樣建立兩個領先類別的比較基準？","只讀 2015 年，排列五項，再量度最高兩條柱的差距。","先選首兩個收入類別","rank a*;read a1 a2","石油產品約 61，工程產品約 58，單位均為十億美元。","用相鄰差距判斷程度","diff a1 a2;diff a2 a3","首兩位相差約 3，較第二與第三位之間約 15 的差距小。","which stood at","其金額為","用 which 緊接 engineered goods，讓讀者知道第二個估值屬於哪一項。","which stood at"],
 ["d","保留次序","同一對產品到次年都上升嗎？","保持上句的產品次序，先逐項核對方向，再依原次序讀終值。","由表格回查每一對柱","join c1 a1 b1;join c2 a2 b2","兩項變幅均為正，次年的柱都較高。","只讀 2016 年兩個終值","read b1 b2","石油產品約 63，工程產品約 62，單位為十億美元。","respectively","分別","both 承接上一句兩個主語，用 respectively 把金額依次配對。","to approximately"],
 ["d","差距收窄","末年名次不變，差距有變嗎？","兩年都以第一項減第二項，再回表核對哪一項增長較快。","對照兩年的領先幅度","diff a1 a2;diff b1 b2","石油產品仍領先，差距由約 3 收窄至約 1 十億美元。","固定產品名稱，核對各自的增幅","join a2 b2 c2;join a1 b1 c1","工程產品增長 8.5%，高於石油產品的 3%。","narrowed the gap","縮小差距","Although 先交代排名，主句用 narrowed the gap 點出變化。","compared with a more"],
 ["s","段落分界","其餘產品能否歸在同一收入組別？","各年找出餘下三項的最大值，再和領先組較低的一項比較。","在兩年找出餘組的上限","rank a3 a4 a5;rank b3 b4 b5","兩年均以寶石和珠寶為餘組最高，約為 43 和 41 十億美元。","用第二名減去餘組最高值","diff a2 a3;diff b2 b3","兩年分別相差約 15 和 21 十億美元，餘下三項均明顯較低。","The remaining categories","其餘類別","用 remaining 承接已寫的首兩項，以簡短主題句開啟新段落。"],
 ["d","餘組負值","餘下三項中，哪一項應先交代下降？","先排三項的變幅，找出負數，再連回同名產品的兩條柱。","從最小變幅確認方向","low c3 c4 c5;join c3 a3 b3","寶石和珠寶由約 43 降至 41 十億美元。","區分金額差和百分比跌幅","diff b3 a3;read c3","金額約少 2 十億美元。表中列明跌幅為 5.18%。","representing a decline of","相當於下降了","先用 from 和 to 交代兩個金額，再以 representing a decline of 補上跌幅。","representing a decline"],
 ["d","最小正值","剩下兩個正值中，哪項只是微升？","找較小的正值，固定產品名稱，從首年柱讀出大致基數。","在正值中找出最小一項","low c1 c2 c4 c5;join c4 a4 b4","農產品升幅為 0.81%，兩年柱高看來十分接近。","將起點和整十刻度比較","above a4 30;read c4","起點略高於 30 十億美元。變幅須保留表中的 0.81%。","edging up","微升","用 by 接微小升幅，用 from 接略高於整數的起點。","edging up"],
 ["d","最快增長","如何證明最後一項增長最快？","比較所有變幅，固定最大值的產品名稱，讀出兩年金額，再核對最高終值。","由變幅首位回查兩年金額","rank c*;join c5 a5 b5","紡織品由約 26 增至 31 十億美元，增幅為 15.24%。","與末年最高收入對照","rank b*;read b5 b1","紡織品的末年金額仍低於石油產品。最高排名只適用於增幅。","the fastest-growing category","增長最快的類別","用 making it 引出增幅排名，在 category 前用帶連字號的形容詞。","making it"]
];
