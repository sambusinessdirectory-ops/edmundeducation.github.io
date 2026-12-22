// T1-044 · Writing Practice text and authored evidence routes. Manual V3 p. 351.
export const question="The tables below give information about sales of Fairtrade*-labelled coffee and bananas in 1999 and 2004 in five European countries.";
export const paragraphs=[
 [["The tables compare sales of Fairtrade-labelled coffee and bananas, measured in millions of euros, in five European countries in 1999 and 2004.","這些表格比較了 1999 年和 2004 年五個歐洲國家的公平貿易標籤咖啡和香蕉銷售額，單位為百萬歐元。"]],
 [["Overall, coffee sales increased in every market, with the UK recording by far the most striking rise and becoming the leading purchaser by 2004.","整體而言，咖啡銷售額在每個市場都有上升，其中英國的升幅最為顯著，並在 2004 年成為最大的購買國。"],["Banana sales showed a less even pattern: Switzerland remained dominant and grew sharply, whereas Sweden and Denmark experienced declines.","香蕉銷售額的變化則沒有那麼一致：瑞士仍然佔主導地位並大幅增長，而瑞典和丹麥則出現下降。"]],
 [["Regarding coffee, Switzerland had the highest figure in 1999, at 3 million euros, followed by Denmark at 1.8 million and the UK at 1.5 million.","就咖啡而言，瑞士在 1999 年的銷售額最高，為 300 萬歐元，其次是丹麥的 180 萬歐元和英國的 150 萬歐元。"],["By 2004, however, the UK had surged to 20 million euros, more than three times Switzerland’s figure of 6 million.","然而，到 2004 年，英國銷售額激增至 2,000 萬歐元，是瑞士 600 萬歐元的三倍多。"],["The remaining countries saw only modest growth, with Denmark edging up to 2 million, Belgium to 1.7 million and Sweden to 1 million.","其餘國家只錄得溫和增長，其中丹麥微升至 200 萬歐元，比利時升至 170 萬歐元，瑞典則升至 100 萬歐元。"]],
 [["Banana sales were led by Switzerland in both years, rising from 15 to 47 million euros, which was far ahead of all other markets.","香蕉銷售額在兩個年份都由瑞士領先，從 1,500 萬歐元上升至 4,700 萬歐元，遠高於所有其他市場。"],["The UK and Belgium also increased substantially, reaching 5.5 million and 4 million respectively in 2004.","英國和比利時也大幅增長，在 2004 年分別達到 550 萬歐元和 400 萬歐元。"],["By contrast, Sweden fell from 1.8 to 1 million, while Denmark dropped from 2 to 0.9 million, becoming the smallest market.","相比之下，瑞典從 180 萬歐元下降至 100 萬歐元，而丹麥則從 200 萬歐元跌至 90萬歐元，成為最小的市場。"]]
];
export const scope=["先找兩種產品、五個市場和兩個年份。核對兩表的國名次序。","兩表都以百萬歐元計算銷售額。比較同一國家時，用國名配對。",[["產品","Fairtrade coffee and bananas"],["市場","Five European countries"],["單位","Millions of euros"],["年份","1999 · 2004"]],"把產品和金額單位寫在一起，再交代市場和年份。"];
export const phrases=[
 ["give information about","compare","比較","用 compare 直接帶出兩種產品的銷售額。"],
 ["Fairtrade*-labelled coffee and bananas","sales of Fairtrade-labelled coffee and bananas","公平貿易咖啡和香蕉的銷售額","保留標籤的限制，避免把數字擴大至所有咖啡和香蕉。"],
 ["millions of euros","measured in millions of euros","以百萬歐元計","用過去分詞片語補充金額單位，不推算重量。"]
];
export const goals=["按國名配對，分別檢查兩種產品的增減","從咖啡的起始排名追蹤領先位置","用香蕉的增減方向分組"];
export const transfer=["假設某國咖啡銷售額由 2 增至 6，另一國由 10 增至 15。哪一國增加的金額較多？","前者增加 4，後者增加 5。前者增長倍數較大，後者增加的金額較多。","先確定要比較金額還是倍數，再選相減或相除。"];
export const check="兩張表的國家次序不同。按國名對照可避免把瑞士的香蕉數字誤配給英國。銷售額的單位是百萬歐元。";
export const editorial={};
export const decisions=[
 ["d","咖啡市場","哪一種產品在五國都增長？","按國名配對。每種產品都用 2004 年減 1999 年，數一數正數。","按國配對，再分產品計算差額","match A* C*;gain C* D*;gain A* B*","咖啡有五個正差額。英國增加 18.5 百萬歐元，第二位瑞士增加 3 百萬。","核對咖啡末年排名","rank B*","英國末年銷售額為 20 百萬歐元，升幅和末值都居首。","by far","遠遠領先","用 by far 加強最高級，因為首兩名的升幅相距甚遠。","and becoming"],
 ["d","香蕉市場","另一種產品的升跌一致嗎？","逐國檢查香蕉銷售額的差額，再核對兩年的首位。","找出香蕉銷售額的正負變化","gain C* D*","三國增長，瑞典與丹麥下跌。","分別排列兩年銷售額","rank C*;rank D*","瑞士由 15 增至 47，兩年都排第一。","a less even pattern","較不一致的走勢","先總結升跌分歧，再用 whereas 引出兩個下跌的市場。","Switzerland remained"],
 ["s","起始名次","咖啡銷售額起初如何排列？","只讀 1999 年咖啡一欄，從高至低排出前三名，再查看第四名。","排列五國咖啡銷售額","rank A*","瑞士、丹麥、英國分列前三。","比較第三和第四名","diff A4 A1","英國 1.5 比比利時 1 高 0.5 百萬歐元，守住第三位。","followed by","其次是","先交代首位，再用 followed by 按次序補上兩個市場。","followed by"],
 ["ds","領先倍數","五年後哪個市場居首？","先比較兩年的咖啡排名，再把末年冠軍除以亞軍。","按兩年排名追蹤首位","rank A*;rank B*","英國從第三升至第一，瑞士從第一轉到第二。","量度首兩名的倍數","ratio B1 B2","20 ÷ 6 約為 3.33，超過三倍。","more than three times","三倍多","把比較基準 Switzerland’s figure 放在 times 後面。","more than"],
 ["d","餘下市場","其餘市場的增長有多大？","扣除末年首兩名，追蹤其他三國的增量，與領先兩國對照。","對照五國增額","gain A* B*","其餘三國增額介乎 0.2 至 0.7 百萬歐元，均低於瑞士的 3 百萬。","逐一配對末值","rank B345","丹麥、比利時和瑞典的末值依次為 2、1.7 和 1 百萬歐元。","modest growth","溫和增長","用 modest 概括較小的升幅，再用 to 引出末值。","with Denmark"],
 ["d","香蕉首位","香蕉市場有沒有換首位？","在香蕉兩欄各找最大值，再與次名比較距離。","按兩年排列市場","rank C*;rank D*","瑞士在兩年都領先，第二名由丹麥換成英國。","計算兩年首兩名的差距","diff C5 C1;diff D2 D1","領先幅度由 13 擴大到 41.5 百萬歐元。","far ahead of","大幅領先","先寫瑞士的起點和終點，再補上與其他市場的距離。","which was"],
 ["d","其餘增長","還有哪些市場錄得增長？","排除香蕉首位，找出其餘四國中的正差額並配對末值。","檢查其餘國家的差額","gain C2345 D2345","英國增加 4.5，比利時增加 3.4 百萬歐元。","按剛才的國名讀末值","read D23","先英國 5.5，後比利時 4，數字順序與國名一致。","respectively","分別","依照國名次序列出兩個末值，在句末加 respectively。","reaching"],
 ["d","下跌市場","下跌的市場中哪個末值最低？","找出負差額，把這些市場放回全表核對最低值。","由差額識別下跌市場","diff C* D*","瑞典跌 0.8，丹麥跌 1.1 百萬歐元。","由低至高排末年數字","low D*","丹麥以 0.9 排在瑞典的 1 以下，成為最小市場。","By contrast","相比之下","用 By contrast 承接增長組，再以 while 並列兩個跌幅。","becoming"]
];
