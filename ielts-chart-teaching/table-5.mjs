// T1-047 · Writing Practice text and authored evidence routes. Manual V3 p. 354.
export const question="The table shows the worldwide market share of the mobile phone market for manufactures in the years 2005 and 2006.";
export const paragraphs=[
 [["The table compares the global market shares of mobile phone sales held by several manufacturers in 2005 and 2006.","這張表比較了數間手機製造商在 2005 年和 2006 年所佔的全球手機銷售市場份額。"]],
 [["Overall, Nokia remained the clear market leader and slightly strengthened its position, while Motorola recorded the most notable gain among the named companies.","整體而言， Nokia 仍然是明顯的市場領導者，並略微鞏固了其地位；而在所有列名公司之中， Motorola 錄得最顯著的增長。"],["By contrast, Samsung, LG, BenQ Mobile and the collective “Others” category all lost market share; Sony Ericsson was the only smaller named brand to grow.","相比之下， Samsung 、 LG 、 BenQ Mobile 以及合併計算的「其他」類別均失去市場份額； Sony Ericsson 則是較小型列名品牌中唯一錄得增長的一間。"]],
 [["In 2005, Nokia accounted for 32.5% of worldwide sales, almost twice Motorola’s share of 17.7% and well ahead of Samsung, at 12.7%.","2005 年， Nokia 佔全球銷售的 32.5% ，幾乎是 Motorola 17.7% 的兩倍，並遠高於Samsung 的 12.7% 。"],["One year later, Nokia had risen to 35%, maintaining a clear lead despite Motorola’s increase to 21.1%.","一年後， Nokia 上升至 35% ；儘管 Motorola 也增至 21.1% ， Nokia 仍保持明顯領先。"],["Motorola’s rise, at 3.4 percentage points, was the largest improvement in the table, whereas Samsung slipped slightly to 11.8%.","Motorola 上升了 3.4 個百分點，是表中最大增幅；相反， Samsung 則輕微下跌至 11.8% 。"]],
 [["The remaining named manufacturers held much smaller shares.","其餘列名製造商所佔的市場份額明顯較小。"],["Sony Ericsson rose from 6.3% to 7.4%, overtaking LG, whose figure declined marginally from 6.7% to 6.3%.","Sony Ericsson 從 6.3% 上升至 7.4% ，並超越了 LG ；後者的數字則由 6.7% 輕微下降至 6.3% 。"],["Among named manufacturers, the steepest fall was seen in BenQ Mobile, which more than halved from 4.9% to 2.4%.","在列名製造商中，BenQ Mobile 的跌幅最大 ，其市場份額由 4.9% 跌至 2.4% ，縮減了一半以上。"],["Other manufacturers also became less significant collectively, dropping from 19.2% to 16.2%.","其他製造商的合計市佔率也下降，從 19.2% 跌至 16.2% 。"]]
];
export const scope=["先看兩個年份和百分比。六個具名品牌、其他廠商合計和總計有何分別？","總計用來核對全表。比較品牌名次時，只排列六個具名品牌。",[["範圍","Global mobile phone sales"],["指標","Market share"],["對象","Manufacturers"],["年份","2005 · 2006"]],"寫明全球手機銷售的市場份額，避免推斷售出部數。"];
export const phrases=[
 ["shows","compares","比較","以 compares 連接兩年資料。"],
 ["worldwide market share","global market shares","全球市場份額","用 global 交代地理範圍，複數 shares 對應各廠商。"],
 ["in the years 2005 and 2006","in 2005 and 2006","在 2005 和 2006 年","用一個 in 帶出兩個年份。"]
];
export const goals=["分開找出最高市佔率和最大增幅","比較前列品牌的差距","追蹤其餘品牌，另列其他廠商合計"];
export const transfer=["假設甲由 30% 升至 32%，乙由 12% 升至 16%。誰的末值較大？誰的增幅較大？","甲的末值較大。乙增加 4 個百分點，是甲增幅的兩倍。","先排末值，再排差額，兩次排名回答不同問題。"];
export const check="Others 是合併項，Total 是總計。2006 年各項相加為 100.2%，表列總計為 100.0%。保留原數字，差異或源於取整。兩個百分比相減的單位是百分點。";
export const editorial={};
export const decisions=[
 ["d","規模與增幅","市佔率最高的品牌也升得最多嗎？","只看具名品牌。分年排名，再用末值減起點，排列增幅。","分別找兩年的首位","rank A123456;rank B123456","Nokia 兩年居首，市佔率從 32.5% 增至 35%。","按品牌的增減幅度重排","gain A123456 B123456","Motorola 增加 3.4 個百分點，高於 Nokia 的 2.5 個百分點。","the most notable gain","最顯著的升幅","以 while 轉換比較標準，分清最高市佔率和最大增幅。","while Motorola"],
 ["d","升跌分類","除前兩位外，哪些品牌逆向變化？","把其餘四個品牌的差額按正負分組，另查其他廠商合計。","檢查其餘品牌的差額","gain A3456 B3456","四個品牌中只有 Sony Ericsson 上升，其餘三個下跌。","單看其他廠商的合計","diff A7 B7","其他廠商合計跌 3 個百分點，不能當作單一品牌。","the collective “Others” category","合併計算的「其他」類別","用 collective 交代合計性質，only 的範圍限於較小的具名品牌。","Sony Ericsson"],
 ["s","首年排名","首年頭三個品牌的差距有多大？","先排六個品牌，再以首位除以次位，檢查是否足兩倍。","按首年市佔率排列","rank A123456","首三位分別佔 32.5%、17.7% 和 12.7%。","把首兩名換成倍數","ratio A1 A2","32.5 ÷ 17.7 約為 1.84，略低於兩倍。","almost twice","接近兩倍","以 almost 修飾 twice，再引入次位的市佔率。","almost twice"],
 ["d","領先差距","首兩位的差距擴大了嗎？","固定同一對品牌，各年用首位減次位，對照兩個差額。","量度兩年的領先幅度","diff A2 A1;diff B2 B1","差距由 14.8 收窄到 13.9 個百分點，首位仍然領先。","檢查兩個品牌的升幅","diff A12 B12","次位增加 3.4 個百分點，多於首位的 2.5 個百分點。","maintaining a clear lead","仍保持明顯領先","maintaining 只說領先仍在，符合差距收窄的數字。","despite Motorola"],
 ["d","增幅對照","最大增幅與第三名的方向一致嗎？","先將各項的變動排序，排除總計，再回查首年的第三個品牌。","按市佔率變動重排","gain A1234567 B1234567","Motorola 錄得最大增幅，由 17.7% 增至 21.1%。","對照第二和第三個品牌","diff A23 B23","一個升 3.4 個百分點，另一個跌 0.9 個百分點至 11.8%。","percentage points","百分點","用 percentage points 表達兩個百分比之差，whereas 引出相反走勢。","whereas"],
 ["s","分組界線","怎樣把具名品牌分成兩組？","找出頭三名和其餘三名之間的界線，檢查兩年是否都成立。","分年排列具名品牌","rank A123456;rank B123456","兩年首三個品牌均超過 10%，其餘三個均低於 10%。","核對第三與第四位的差距","diff A5 A3;diff B4 B3","兩年的分界差距分別為 6 和 4.4 個百分點。","remaining named manufacturers","其餘具名廠商","用 remaining 承接前段三個品牌，保留 named 限定組別。"],
 ["d","名次互換","較小品牌中有誰交換了名次？","按年份排出較小三個品牌，尋找相對位置倒轉的一對。","逐年比較末三位的次序","rank A456;rank B456","Sony Ericsson 從 LG 之後升至 LG 之前，BenQ Mobile 仍在末位。","分別核對兩個品牌的方向","diff A45 B45","Sony Ericsson 升 1.1 個百分點，LG 跌 0.4 個百分點。","overtaking","超越","用 overtaking 指出名次逆轉，whose 補充被超越品牌的數字。","whose figure"],
 ["d","跌幅和比例","具名品牌中誰跌得最多？","找出最負的差額，再以該品牌末值除以首年數字。","由增幅排到跌幅","gain A123456 B123456","BenQ Mobile 跌 2.5 個百分點，在具名品牌中跌幅最大。","檢查末值佔原值多少","share B6 A6","2.4 是 4.9 的約 48.98%，剩下的份額少於一半。","more than halved","減少一半以上","保留 Among named manufacturers，避免把其他廠商合計當品牌。","which more"],
 ["d","合計項","品牌排名以外還有甚麼變化？","先分辨其他廠商與總計，再比較合併項的兩年數字。","對照合計項與全表總計","read A78;read B78","總計一直為 100.0%，其他廠商的部分則由 19.2% 變為 16.2%。","計算其他廠商的合計差額","diff A7 B7","合計市佔率下跌 3 個百分點，無法據此判斷個別廠商銷量。","collectively","合計而言","用 collectively 指明合計範圍，再用 from 和 to 寫起點與終點。","dropping from"]
];
