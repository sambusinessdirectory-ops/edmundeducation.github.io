// T1-057 · Writing Practice text and authored evidence routes. Manual V3 p. 364.
export const question="The chart below shows the value of one country's exports in various categories during 2015 and 2016. The table shows the percentage change in each category of exports in 2016 compared with 2015.";
export const paragraphs=[
 [["The bar chart compares the export earnings of a country in five product categories in 2015 and 2016, while the table indicates the percentage change in each category over the same period.","這張柱狀圖比較了一個國家在 2015 年和 2016 年五個產品類別的出口收入，而表格則顯示了同一期間每個類別出口價值的百分比變化。"]],
 [["Overall, export revenue rose in four of the five categories, with gems and jewellery being the only sector to decline.","整體而言，五個類別中有四個的出口收入上升，只有寶石與珠寶這一類出現下降。"],["Petroleum products remained the largest earner in both years, whereas textiles, despite starting from the lowest base, recorded the fastest growth.","石油產品在兩年中都是出口收入最高的類別；相反，紡織品雖然起點最低，卻錄得最快的增長。"]],
 [["In 2015, petroleum products generated about $61 billion, slightly more than engineered goods, at roughly $58 billion.","2015 年，石油產品創造了約 610 億美元的出口收入，略高於工程產品的約 580億美元。"],["Both categories increased in 2016: the former rose modestly by 3% to around $63 billion, while the latter climbed more sharply, by 8.5%, to approximately $62 billion.","這兩個類別在 2016 年均有所上升：前者溫和增長 3% ，達到約 630 億美元；後者則上升更明顯，增幅為 8.5% ，達到約 620 億美元。"],["Gems and jewellery followed a different path, falling from about $43 billion to roughly $41 billion, a decrease of 5.18%.","寶石與珠寶則呈現不同走勢，從約 430 億美元下降至約 410 億美元，跌幅為 5.18%。"]],
 [["Among the lower-earning categories, agricultural products changed very little, remaining at around $31 billion in both years after a marginal rise of 0.81%.","在收入較低的類別中，農產品變化非常小，在輕微上升 0.81% 後，兩年都維持在約 310 億美元左右。"],["Textiles, by contrast, grew markedly from about $26 billion to roughly $31 billion, representing a 15.24% increase and making it nearly equal to agricultural products by 2016.","相比之下，紡織品從約 260 億美元顯著增長至約 310 億美元，增幅為 15.24% ，到2016 年幾乎與農產品持平。"]]
];
export const scope=["哪個類別的出口額與其他類別變化方向不同？先找出兩幅圖共用的產品名稱。","每一對柱比較兩年出口額。表格的正負號表示 2016 年相對 2015 年的升跌。",[["對象","One country"],["分類","Five product categories"],["柱狀圖","Export earnings · US$ billion"],["表格","Change from 2015 to 2016 · %"]],"先寫出口收入、類別和年份，再用 the same period 連接變幅表。"];
export const phrases=[
 ["The chart below shows","The bar chart compares","柱狀圖比較","點明圖表種類，用 compares 引出可比較的金額。"],
 ["the value of one country's exports","the export earnings of a country","一個國家的出口收入","用 earnings 表示出口所得，保留國家範圍。"],
 ["in 2016 compared with 2015","over the same period","在同一段期間","首個分句已列出兩年，第二個分句用 the same period 回指。"]
];
export const goals=["先數方向再找出例外","逐對核對較高收入類別的柱高和升跌幅","比較起點不同而終點接近的產品"];
export const transfer=["另一張圖有三種產品，甲由 50 增至 51，乙由 10 增至 12，丙由 20 減至 19。怎樣概括方向？","兩項上升，只有丙下降。甲的終值最高，乙的增幅最大。","先逐對核對升跌，再按題目需要另排金額或增幅。"];
export const check="柱高採用範文的概略讀數。變幅按表格原值，兩個近似柱高相同的類別仍可能錄得小幅增長。";
export const editorial={"5":"中文原句末尾漏了跌幅。依英文及原表補上 5.18%。"};
export const decisions=[
 ["d","逐對找例外","五個類別的出口額都朝同一方向變化嗎？","按產品逐對看兩年柱高，再按表中符號數出上升和下跌的項數。","逐對比柱高，再用變幅表點算","join a1 b1 c1;join a2 b2 c2;join a3 b3 c3;join a4 b4 c4;join a5 b5 c5;count c*","五項中四升一跌。接着只找帶負號的一行。","找負值，沿類別回查柱高","low c*;join a3 b3 c3","寶石與珠寶由約 43 降至 41 十億美元，跌幅為 5.18%。","the only sector to decline","唯一錄得跌幅的類別","先用 four of the five 寫出普遍方向，再用 with 帶出唯一例外。","with gems"],
 ["sd","規模與增幅","金額最高的產品也增長最快嗎？","先按兩年的出口額分別排序，再按表中的增幅排序，查核起點。","逐年找出最高收入","rank a*;rank b*","兩年均以石油產品出口收入最高。","把最大增幅連回首年的柱","rank c*;low a*;join a5 b5 c5","紡織品首年基數最低，增幅卻以 15.24% 居首。","despite starting from the lowest base","儘管起點最低","用 whereas 分開金額和增幅，以 despite 補充基數。","whereas textiles"],
 ["s","首年領先組","哪兩個類別值得放在一起比較？","在 2015 年由高至低排列五項，先量度前兩名相差多少，再看第二與第三的差距。","比較前兩名的柱高","rank a*;diff a1 a2","石油產品約 61，工程產品約 58，相差約 3 十億美元。","比較下一個名次的落差","diff a2 a3","第二、三位相差約 15 十億美元，前兩位的差距相對小。","slightly more than","略高於","先寫首位金額，用 slightly more than 接第二位及估值。","slightly more than"],
 ["d","雙項上升","上一組哪項升得快？哪項仍較高？","固定首年領先的兩項，各自核對增幅和末年金額。","沿首年第一位找變幅與終值","rank a*;join a1 b1 c1","石油產品升 3% 至約 63 十億美元。","用相同讀法核對第二位","join a2 b2 c2;diff b1 b2","工程產品升 8.5% 至約 62 十億美元，兩者末年只差約 1 十億美元。","the former","前者","the former 回指石油產品，the latter 回指工程產品。by 接升幅，to 接終值。","while the latter"],
 ["d","唯一下跌","如何為方向相反的類別提供證據？","找出帶負號的項目，按同一名稱核對兩年金額及跌幅。","由負號找對應的柱","low c*;read a3 b3","寶石與珠寶由約 43 降至 41 十億美元。","回原表核實跌幅","join a3 b3 c3","表內變幅為 −5.18%。用 a decrease of 時只需寫跌幅的大小。","a decrease of","跌幅為","用 falling from 和 to 連接兩個金額，再以 a decrease of 接 5.18%。","a decrease of"],
 ["d","輕微變化","收入較低的兩項中，哪一項近乎持平？","在首年找出末兩位，逐項核對表中升幅，找較接近零的一個。","核對末兩項的變幅","low a*;read c4 c5;low c4 c5","農產品只升 0.81%。","用表格核對相近柱高的方向","join a4 b4 c4","兩年都約為 31 十億美元。表中正號仍顯示輕微增長。","a marginal rise","微升","用 around 概括兩個近似值，再用 a marginal rise of 寫出精確增幅。","after a marginal"],
 ["d","接近的終點","低收入兩項的差距怎樣變化？","先比較兩項的首年金額，再查增幅較大的一項是否在末年追近另一項。","找出較低的起點和較快的升幅","diff a4 a5;rank c4 c5;join a5 b5 c5","紡織品從約 26 增至 31 十億美元，增幅達 15.24%。","核對兩個末年估值","read b4 b5","兩者均約為 31 十億美元，近似讀數只支持「接近」。","nearly equal to","幾乎相等","用 by contrast 承接農產品，把 nearly equal to 放在結尾比較終點。","and making it"]
];
