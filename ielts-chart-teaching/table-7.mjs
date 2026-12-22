// T1-049 · Writing Practice text and authored evidence routes. Manual V3 p. 356.
export const question="The table details the international tourist arrivals in millions in 8 countries in 2009 and 2010 and the changes (in percentages).";
export const paragraphs=[
 [["The table compares international tourist arrivals, measured in millions, in the listed destinations in 2009 and 2010, together with the percentage change over the period.","該表格比較了所列目的地在 2009 年和 2010 年的國際遊客到訪人數，以百萬為單位，並展示了期間的百分比變化。"]],
 [["Overall, France remained the most visited destination, despite recording no growth.","整體而言，法國雖然沒有錄得增長，但仍然是最多遊客到訪的目的地。"],["Most places attracted more tourists in the second year, but the increases were generally modest among the larger markets and far stronger among Germany, China and Turkey.","大部分地區在第二年吸引了更多遊客，但較大型市場的升幅普遍溫和，而德國、中國和土耳其的增長則強勁得多。"],["Hong Kong was the only destination to decline.","香港是唯一出現下跌的目的地。"]],
 [["Among the leading destinations, France received 76 million tourists in both years, staying well ahead of the US, whose figure edged up from 66 to 67 million.","在主要目的地之中，法國兩年均接待了 7,600 萬名遊客，仍然大幅領先美國；而美國的數字則由 6,600 萬微升至 6,700 萬。"],["Spain and the UK were level at 55 million in 2009, but the UK grew more quickly, reaching 57 million and narrowly overtaking Spain, which rose to 56 million.","西班牙和英國在 2009 年同為 5,500 萬，但英國增長較快，達到 5,700 萬，並以輕微差距超越西班牙；西班牙則上升至 5,600 萬。"],["Italy also increased slightly, from 44 to 45 million.","意大利亦輕微上升，由 4,400 萬增至 4,500 萬。"]],
 [["The remaining destinations showed much sharper relative changes.","其餘目的地則呈現出更明顯的相對變化。"],["Turkey, China and Germany each gained 12 million arrivals, climbing from 33 to 45 million, 22 to 34 million and 11 to 23 million respectively.","土耳其、中國和德國的到訪人數均增加了 1,200 萬，分別由 3,300 萬升至 4,500萬、由 2,200 萬升至 3,400 萬，以及由 1,100 萬升至 2,300 萬。"],["Because Germany started from the lowest base, this represented the largest percentage rise, at 109%.","由於德國的起點最低，因此這代表了最大的百分比升幅，達 109% 。"],["By contrast, Hong Kong fell from 10 to 9 million, a decrease of 11%.","相比之下，香港由 1,000 萬下降至 900 萬，跌幅為 11% 。"]]
];
export const scope=["先讀目的地、年份和單位。表中逐行列出九個目的地。","兩個年份的數字以百萬人次計。最後一欄是原表列出的百分比變化。",[["對象","International tourist arrivals"],["地點","The listed destinations"],["年份","2009 · 2010"],["計量","Millions and percentage change"]],"題幹的數目與表中行數有出入，用 listed destinations 指向表內項目。"];
export const phrases=[
 ["details","compares","比較","以 compares 指出要跨目的地和年份比較。"],
 ["in 8 countries","in the listed destinations","在表列目的地","按表格讀齊九行，用 destinations 避免重述有出入的數目。"],
 ["changes (in percentages)","the percentage change","百分比變化","把變動率放在一起寫，與人次分開。"]
];
export const goals=["先按人次排名，再查升跌和例外","配對起始人次較多的目的地","對照相同增量與不同起點"];
export const transfer=["假設兩地都增加 6 百萬人次，原來分別有 12 和 30 百萬人次。增長率相同嗎？","6 ÷ 12 = 50%，6 ÷ 30 = 20%。增量相同，起點較小者增長率較高。","比較增長率要把每項增量除以各自的起點。"];
export const check="表列人次可能已取整。土耳其 33 到 45 以表面數字計約為 36.36%，表列 33%。香港 10 到 9 試算為 −10%，表列 −11%。報告時引用原表百分比，試算只用於解釋基數。";
export const editorial={};
export const decisions=[
 ["d","數量與增長","最多人到訪的地方也增長最快嗎？","先按兩年人次排名，再找該行的表列增長率，與最大增長率比較。","按人次分別排名","rank A*;rank B*","法國兩年都是 76 百萬人次，排名第一。","換成表列變幅再排一次","rank C*","法國變幅為零，德國則以 109% 居首。","despite recording no growth","儘管沒有增長","despite 後用動名詞，把穩居第一和零增長放進同一句。","despite"],
 ["d","升幅分組","增長普遍嗎？升幅接近嗎？","逐行查看增減符號，數出正數。再把正增長率由高排至低。","按兩年人次核對方向","diff A* B*","九個目的地中七個上升，一個不變，一個下跌。","比較表列增幅的分界","rank C*","前三個正增長率為 109%、55%、33%，其餘正值最高只有 3.6%。","Most places","大部分地方","用 Most 限定七個上升的目的地，以 but 區分兩組升幅。","but the increases"],
 ["d","反向個案","哪些目的地需要另外交代？","從最低變幅讀起，數清負值，零增長另列。","把表列變幅從低至高排列","low C*","香港是唯一的負值，旁邊的法國為零。","對照負值與零值的人次變化","diff A91 B91","香港少了 1 百萬人次，法國兩年相同。","the only destination","唯一的目的地","查完九行後才用 only，to decline 限定例外的性質。"],
 ["d","領先兩地","首兩名之間的距離怎樣變？","固定兩年都在前兩位的目的地，逐年以第一減第二。","量度兩年的領先幅度","diff A2 A1;diff B2 B1","法國的領先幅度由 10 縮至 9 百萬人次。","拆開查看兩地各自的變化","diff A12 B12","法國沒有變化，美國由 66 增至 67，增量很小。","edged up","微升","用 whose figure 接回美國，edged up 表達只增加 1 百萬人次。","whose figure"],
 ["d","並列與超越","起初並列的兩地後來怎樣？","從首年排名尋找相同數字，再配對末年兩行。","檢查首年相同名次","rank A*","西班牙和英國同為 55 百萬人次，並列第三。","核對末年名次和差距","rank B34;diff B3 B4","英國升至 57，西班牙升至 56，兩者只差 1 百萬人次。","narrowly overtaking","以輕微差距超越","先交代 were level，再以 narrowly 表示超越幅度很小。","but the UK"],
 ["d","前組末位","首年頭五位還有哪一個未寫？","按首年人次排出頭五位，扣除已比較的四個目的地，核對餘下一行。","在首年排名中定位第五位","rank A*","意大利以 44 百萬人次排第五，後一位是 33。","計算該行的增量","diff A5 B5","由 44 增至 45，只增加 1 百萬人次。","increased slightly","略為增加","用 also 接續其他小幅上升的目的地，保留起點和終點。"],
 ["d","相對幅度","餘下四地的變幅有多大？","分開檢查首年頭五位與其餘四地的表列變幅，保留下跌符號。","找出頭五位變幅的上下限","rank C12345","頭五位的變幅介乎 0% 至 3.6%。","逐一比較其餘四地","rank C6789","三地上升 33% 至 109%，一地下跌 11%，各自的變動幅度都較大。","relative changes","相對變化","用 relative 指向百分比，changes 同時包含上升和下跌。"],
 ["d","相同增量","不同增長率下，增量可以相同嗎？","在餘下四地中逐行用末年減首年，尋找相同的正差額。","按增量排列四地","gain A6789 B6789","土耳其、中國、德國都增加 12 百萬人次，香港下跌。","按相同順序讀起點與末值","read A678;read B678","33 到 45、22 到 34、11 到 23，三對數字都相差 12。","each gained","各自增加","用 each 接同一增量，再以 respectively 對應三組起點和終點。","climbing from"],
 ["d","起始基數","同樣增加 12，哪個增長率最高？","按三地首年人次由低至高排列，再用原表變幅驗證。","比較三地的起點和表列增長率","low A678;rank C678","德國起點是 11，表列升幅 109%，兩個排名都指向德國。","用顯示人次試算，另核對原表","rate A678 B678;read C678","德國試算約 109%。土耳其試算約 36.36%，原表列 33%，寫作沿用表列值。","the lowest base","最低的起始基數","用 Because 解釋相同增量下的基數效應，避免推測旅遊需求的成因。","this represented"],
 ["d","負值核對","負增長應引用哪個數字？","找出唯一負數，分別讀人次和表列變幅。把試算與表列值分開。","由人次試算負增長","rate A9 B9","按 10 和 9 試算是 −10%，顯示的人次可能已取整。","返回原表核對負號和數值","read C9","香港的表列變幅為 −11%。用 a decrease of 11% 表達跌幅。","a decrease of","跌幅為","用 fell from … to 寫人次，a decrease of 後接正數表示跌幅。","a decrease"]
];
