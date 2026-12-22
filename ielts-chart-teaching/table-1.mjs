// T1-043 · Writing Practice text and authored evidence routes. Manual V3 p. 350.
export const question="The first table below shows changes in the total population of New York City from 1800 to 2000. The second and third tables show changes in the population of the five districts of the city (Manhattan, Brooklyn, Bronx, Queens, Staten Island) over the same period.";
export const paragraphs=[
 [["The tables present changes in the population of New York City as a whole and compare Manhattan with the other four districts between 1800 and 2000.","這些表格呈現了 1800 年至 2000 年間整個紐約市人口的變化，並將曼哈頓與其他四個區作比較。"]],
 [["Overall, the city’s population rose dramatically across the two centuries, but the balance shifted sharply away from Manhattan.","整體而言，在這兩個世紀中，該市人口大幅上升，但人口分布的重心明顯從曼哈頓轉移開來。"],["While Manhattan made up more than three quarters of New York’s residents in 1800, the other districts accounted for over four fifths by 2000.","雖然曼哈頓在 1800 年佔紐約居民的四分之三以上，但到 2000 年，其他區已佔超過五分之四。"]],
 [["In 1800, New York City had only 79,216 inhabitants.","1800 年，紐約市只有 79,216 名居民。"],["By 1900 this figure had increased to 3,437,202, before reaching 8,009,185 in 2000.","到 1900 年，這一數字已增至 3,437,202 ，之後在 2000 年達到 8,009,185 。"],["The first century therefore saw the more explosive expansion, with the population multiplying more than fortyfold; over the following hundred years it still grew substantially, though by a little over twice.","因此，第一個世紀出現了更爆炸性的增長，人口增加了四十多倍；在接下來的一百年中，人口仍然大幅增長，儘管只是略多於兩倍。"]],
 [["Manhattan followed a different path from the rest of the city.","曼哈頓的發展路徑與城市其他地區不同。"],["Its population climbed from 60,515 in 1800 to 1,850,093 in 1900, but then declined to 1,538,096 by 2000.","其人口從 1800 年的 60,515 上升至 1900 年的 1,850,093 ，但到 2000 年又下降至 1,538,096 人。"],["Its share consequently fell from 76% to 54%, and finally to just 19%.","因此，其所佔比例從 76% 下降至 54% ，最後降至僅 19% 。"],["By contrast, the other districts grew continuously, from 18,701 to 1,587,109 and then to 6,471,089, raising their combined share from 24% to 81%.","相比之下，其他區的人口持續增長，從 18,701 上升至 1,587,109 ，然後再增至6,471,089 ，使它們的合計比例從 24% 上升至 81% 。"]]
];
export const scope=["三張表按年份對齊。先分清全市、曼哈頓和其餘四區。","每欄代表同一年。兩組人數相加是全市人口，兩個百分比以該年全市人口為基數。",[["地點","New York City"],["全市","All five districts"],["分區","Manhattan and the other four districts"],["年份","1800 · 1900 · 2000"]],"先交代全市人口變化，再點明要比較的兩組地區。"];
export const phrases=[
 ["The first table below shows","The tables present","這些表格呈現","合併三份資料，用複數主語配 present。"],
 ["the total population of New York City","New York City as a whole","整個紐約市","把 as a whole 放在地名後，界定全市範圍。"],
 ["from 1800 to 2000","between 1800 and 2000","在 1800 年至 2000 年間","between 配 and，保留兩個端點。"]
];
export const goals=["分開觀察總人口和地區佔比","按世紀比較全市人口的增長倍數","追蹤兩組地區的人數和佔比"];
export const transfer=["假設某區由 60 萬人增至 90 萬人，全市由 100 萬增至 200 萬。該區佔比怎樣變？","60 ÷ 100 = 60%，90 ÷ 200 = 45%。人數增加，佔比下跌 15 個百分點。","分別使用兩年的全市人口作分母。"];
export const check="其餘四區包括 Brooklyn、Bronx、Queens 和 Staten Island。各佔比依原表取整，先核對同年人口，再讀印出的百分比。";
export const editorial={"7":"譯文校對　原有中文漏了句末數字，已按英文原句和表格補回。"};
export const decisions=[
 ["d","全市與分區","總人口和各區佔比同向嗎？","依次比較三年的全市人口。再看兩組佔比的升跌方向。","逐段追蹤全市人口","path ABC1","兩段都錄得增長。接著檢查新增人口如何影響分布。","分別量度兩組佔比的變化","path ABC3;path ABC5","曼哈頓佔比兩度下降，其餘四區兩度上升。","shifted sharply away from","重心明顯轉離","用 away from 引出佔比下跌的地區，把分布與人口規模分開寫。","but the balance"],
 ["d","首尾比重","首尾兩年哪一組佔多數？","按年比較兩組佔比，把較大的一項與常用分數對照。","按年份找最大份額","rank A35;rank C35","首年曼哈頓佔 76%，末年其餘四區佔 81%。","把兩個份額對照分數界線","above A3 75;above C5 80","76% 比四分之三高 1 個百分點，81% 比五分之四也高 1 個百分點。","more than three quarters","超過四分之三","用 While 連接兩個年份，並用 over 表示略高於五分之四。","the other districts accounted"],
 ["s","起點","全市的起始人口是多少？","讀最早年份的全市人數，用兩組地區人數相加核對。","沿最早年份讀三項人數","read A124","同一年有三個人口數字，最大的一項涵蓋其餘兩項。","把分區人口相加","sum A2 A4","60,515 加 18,701 等於 79,216，與全市數字相符。","inhabitants","居民","年份放句首，用精確人數加 inhabitants 交代起點。"],
 ["d","兩次增長","哪個世紀新增人口較多？","每次用後一年減前一年，再比較兩段增加的人數。","按相鄰年份相減","path ABC1","首段增加約 336 萬，第二段增加約 457 萬。","回到三個時點讀原值","read ABC1","1900 年的 3,437,202 是前一段的終點，也是下一段的起點。","before reaching","其後達到","用 By 指出第一個終點，以 before reaching 接上最後數字。","before reaching"],
 ["d","相對增幅","改用倍數，哪段增長較快？","每段用期末人口除以期初人口，兩次都用同一長度的時段。","比較兩個世紀的期末倍數","ratio B1 A1;ratio C1 B1","首段末值約為起點的 43.39 倍，次段約為 2.33 倍。","把倍數和新增人數分開","path ABC1","首段倍數更大，次段新增人數更多，兩種比較的基準不同。","more than fortyfold","達到原來的四十多倍","用 multiplying 交代倍數，避免把倍數寫成人口差額。","over the following"],
 ["d","分區路徑","兩組人口的走勢有何分別？","逐組檢查兩段差額的正負號，找出轉向的位置。","比較兩組人口的相鄰差額","path ABC2;path ABC4","曼哈頓先升後跌，其餘四區在兩段都上升。","比較兩組中段和末段的差額","diff B24 C24","後一世紀兩組變化方向相反，足以分開描述。","followed a different path","呈現不同走勢","用這句承接全市走勢，再分述兩組地區。"],
 ["d","人口轉折","哪個年份出現人口高峰？","選出先升後跌的一組，按人數排序，再回到時間順序。","按曼哈頓人口排名","rank ABC2","1900 年人口最高。只看起點和終點會漏掉這個轉折。","沿三個時點檢查轉向","path ABC2","曼哈頓人口先增至 1,850,093，再減少 311,997 至 1,538,096。","but then declined","但其後回落","先寫 climbed from … to，再用 but then 轉向，補上末年和人數。","but then"],
 ["d","佔比變化","人數增加時，佔比也會增加嗎？","每年以分區人數除以同年全市人口，與原表整數百分比核對。","按年換算曼哈頓佔比","share ABC2 ABC1","首個世紀曼哈頓人口增加，全市增長更快，曼哈頓佔比反而下跌。","追蹤表列佔比","path ABC3","76% 降至 54%，再跌至 19%，末值低於五分之一。","finally to just","最後降至僅","用 finally 交代末段，just 突出末值偏低。"],
 ["d","其餘四區","另一組人數和佔比怎樣變？","取相同三個年份，交叉檢查人數和佔比的兩段變化。","沿年份讀四區合計人數","path ABC4","三個觀測點依次上升，末年合計超過 640 萬人。","追蹤四區合計佔比","path ABC5","24% 升至 46%，最後達 81%。三個時點與曼哈頓的佔比互補。","their combined share","四區合計佔比","用 By contrast 轉到另一組，combined 表明四區合計。","raising their"]
];
