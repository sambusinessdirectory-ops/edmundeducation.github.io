// T1-056 · Writing Practice text and authored evidence routes. Manual V3 p. 363.
export const question="The table and charts below give information on the police budget for 2017 and 2018 in one area of Britain. The table shows where the money came from and the charts show how it was distributed.";
export const paragraphs=[
 [["The table compares the police budget in one area of Britain in 2017 and 2018 by funding source, while the pie charts show how the money was spent.","該表格按照資金來源比較了英國某地區在2017年和2018年的警察預算，而餅圖則顯示了這筆錢的支出方式。"]],
 [["Overall, the budget rose modestly over the two years.","整體而言，這兩年間警察預算有小幅上升。"],["The national government remained the main source of funding, although the increase came chiefly from local taxes.","中央政府仍然是主要資金來源，儘管預算增幅主要來自地方稅收。"],["In terms of expenditure, salaries continued to dominate the budget, but their share fell as technology took a larger proportion.","在支出方面，薪金仍然佔據預算的最大部分，但其比例有所下降，而科技支出所佔比例則增加了。"]],
 [["In 2017, the total police budget stood at £304.7 million.","2017年，警察總預算為3.047億英鎊。"],["Of this, £175.5 million came from the national government, far more than the £91.2 million raised through local taxes and the £38 million from other sources, such as grants.","其中，1.755億英鎊來自中央政府，遠高於地方稅收籌得的9,120萬英鎊，以及來自其他來源如補助金的3,800萬英鎊。"],["By 2018, the total had climbed to £318.6 million.","到2018年，總預算上升至3.186億英鎊。"],["Government funding increased only slightly, to £177.8 million, while local-tax revenue rose more sharply to £102.3 million.","政府撥款只小幅增加至1.778億英鎊，而地方稅收則更明顯地上升至1.023億英鎊。"],["Other sources changed very little, reaching £38.5 million.","其他來源變化很小，達到3,850萬英鎊。"]],
 [["Regarding spending, salaries accounted for three quarters of the budget in 2017, before declining to 69% in 2018.","在支出方面，薪金在2017年佔預算的四分之三，之後在2018年下降至69%。"],["By contrast, technology almost doubled its share, rising from 8% to 14%, whereas buildings and transport remained unchanged at 17%.","相比之下，科技支出所佔比例幾乎翻倍，從8%上升至14%；而建築物和交通支出則保持不變，均為17%。"]]
];
export const scope=["總預算改變後，相同百分比是否代表相同金額？先看各圖的年份和單位。","每欄以百萬英鎊計，兩個圓各以當年預算為 100%。",[["地區","One area of Britain"],["年份","2017 · 2018"],["來源","Funding · £ million"],["用途","Spending · % of annual budget"]],"先用表格交代資金來源，再用圓餅圖交代各項用途。"];
export const phrases=[
 ["The table and charts below give information","The table compares","表格比較","先指明表格，交代比較範圍後才引出兩個圓餅圖。"],
 ["where the money came from","by funding source","按資金來源","用 by 加分類名詞，說明表內各行怎樣劃分。"],
 ["how it was distributed","how the money was spent","資金如何使用","用過去式被動語態交代已完成的支出分配。"]
];
export const goals=["按總額、主要來源和最大開支分三層觀察","核對兩年總額及每項新增撥款","分清開支佔比和推算金額"];
export const transfer=["若明年預算升至 350 百萬英鎊，樓宇及交通仍佔 17%，可直接沿用去年的金額嗎？","350 × 17% 約為 59.5 百萬英鎊。佔比持平，金額仍會隨總額改變。","先選年份，再將同一年的預算乘以印出的佔比。"];
export const check="表格以百萬英鎊計。按整數百分比推算的金額屬約數。2017 年的 17% 約為 51.8 百萬英鎊，2018 年約為 54.2 百萬英鎊。";
export const editorial={};
export const decisions=[
 ["d","總額增幅","預算上升還是下跌？幅度多大？","先加總每年的三個收入來源，核對總額後用首年作基準。","核對兩年的收入合計","check a1 a2 a3 a4;check b1 b2 b3 b4","兩欄合計分別為 304.7 和 318.6 百萬英鎊。","由差額推算相對增幅","diff b4 a4;rate b4 a4","增加 13.9 百萬英鎊，相當於首年的約 4.56%。","rose modestly","小幅上升","用 rose 表示方向，以 modestly 概括不足 5% 的增幅。"],
 ["sd","最大與增量","主要來源也帶來最多新增經費嗎？","每年先排三個來源，排除總額。然後各用 2018 年金額減去 2017 年金額。","逐年排列三個資金來源","rank a1 a2 a3;rank b1 b2 b3","兩年均以中央政府的撥款最多。","按來源比較三項增量","diff b1 a1;diff b2 a2;diff b3 a3","地方稅增加 11.1 百萬英鎊，佔總增量 13.9 百萬英鎊的大部分。","came chiefly from","主要來自","先用 remained 寫最大來源，再用 although 引出增長的主要來源。","although the increase"],
 ["sd","支出重心","最大開支有變嗎？比重怎樣轉移？","在兩個圓內各找最大值，然後逐項用後一年佔比減去前一年佔比。","比較兩年支出排名","rank c*;rank d*","兩年薪酬都佔最大份額。","依次核對三項佔比的升跌","diff d1 c1;diff d2 c2;diff d3 c3","薪酬減少 6 個百分點，科技增加 6 個百分點，餘項不變。","continued to dominate","繼續佔最大比重","用 continued to 寫出排名不變，用 but 和 as 連接兩項相反變化。","but their share"],
 ["s","第一年總額","哪一格可以作為首年的起點？","先找 2017 年欄，區分來源與總額，再把三項相加。","先讀三項撥款","read a1 a2 a3","三項都用百萬英鎊作單位，可以直接相加。","與表末總額核對","check a1 a2 a3 a4","2017 年總額為 304.7 百萬英鎊，即 3.047 億英鎊。","stood at","為","用 In 2017 限定年份，stood at 後接金額和單位。"],
 ["s","來源分布","哪個來源最能突顯首年的差距？","固定 2017 年，在三個來源中找首位，再和其餘兩項分別比較。","依金額由高至低排列","rank a1 a2 a3;read a1","中央政府提供 175.5 百萬英鎊，位列第一。","量度首位對其餘兩項的差距","diff a1 a2;diff a1 a3","中央撥款比地方稅多 84.3 百萬英鎊，比其他來源多 137.5 百萬英鎊。","far more than","遠多於","用 Of this 承接總額，再以 far more than 接另外兩個來源。","far more than"],
 ["d","第二年總額","第二年的總預算達到甚麼水平？","回到總額一行，從左往右讀，再以第二年三項收入核對終值。","逐年讀總額","read a4 b4;diff b4 a4","總額增加了 13.9 百萬英鎊。","以第二年的撥款核實終值","check b1 b2 b3 b4","2018 年總額達 318.6 百萬英鎊。","had climbed to","已升至","By 2018 配過去完成式，用 to 接終值。"],
 ["d","兩項增幅","兩個主要來源的增長幅度相近嗎？","找出首兩大來源，依次比較同一來源的兩年撥款額。","核對最大來源的變化","rank a1 a2 a3;diff b1 a1","中央撥款由 175.5 升至 177.8，只增加 2.3 百萬英鎊。","比較第二大來源的增量","read a2 b2;diff b2 a2","地方稅升至 102.3，增加 11.1 百萬英鎊，升幅明顯較大。","more sharply","升勢較顯著","先用 only slightly 限定中央撥款的升幅，再以 while 對照地方稅。","while local-tax"],
 ["d","最小變動","哪個來源的金額最接近持平？","用相同方向相減，從三個差額找出最接近零的一項。","逐行核對三個差額","diff b1 a1;diff b2 a2;diff b3 a3","其他來源的增額最小，只有 0.5 百萬英鎊。","回到最小差額的兩個原值","read a3 b3","由 38.0 升至 38.5 百萬英鎊，仍有輕微變化。","changed very little","變動很小","用 very little 表明有輕微變化，reaching 後接第二年金額。"],
 ["sd","薪酬佔比","最大的開支可用甚麼分數表達？","先在首年找最大扇形，換算成常用分數，再找次年同一項。","找首年最大項並核對四分之三","rank c*;above c1 75","薪酬佔 75%，剛好是四分之三。","配對兩年的薪酬佔比","read c1 d1;diff d1 c1","薪酬佔比由 75% 降至 69%，減少 6 個百分點。","three quarters","四分之三","用 accounted for 引出起點，再用 before declining to 引出終值。","before declining"],
 ["d","佔比與金額","其餘項目怎樣變？同一佔比值多少錢？","先算兩年科技佔比的倍數，再把相同佔比各乘當年的預算總額。","找出升幅和持平項","fold d2 c2;diff d3 c3","科技佔比升至原來的 1.75 倍，樓宇及交通兩年都佔 17%。","固定年份，逐年換算 17%","cost a4 c3;cost b4 d3","按圖中佔比估算，金額由約 51.8 增至 54.2 百萬英鎊。持平的是佔比。","remained unchanged","維持不變","用 almost doubled 描述科技佔比，whereas 後以 at 17% 限定持平的指標。","whereas buildings"]
];
