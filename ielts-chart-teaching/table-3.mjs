// T1-045 · Writing Practice text and authored evidence routes. Manual V3 p. 352.
export const question="The table below provides statistics on several major metro (MRT) systems around the world.";
export const paragraphs=[
 [["The table compares six major MRT systems by year of completion, network length and annual carrying capacity.","這個表格比較了六個主要地鐵系統的完工年份、網絡長度和年度載客容量。"]],
 [["Overall, London and Paris are the earliest and most extensive systems, with London’s network standing well ahead of all the others in length.","整體而言，倫敦和巴黎是最早完工且網絡規模最大的系統，其中倫敦的路線長度明顯遠超所有其他城市。"],["In contrast, Tokyo has by far the greatest yearly capacity despite being much shorter, while Kyoto is the smallest system on both measures.","相比之下，東京雖然路線短得多，卻擁有遠遠最高的年度載客容量；而京都在路線長度和載客容量兩方面都是最小的系統。"]],
 [["London was completed first, in 1863, and covers 1,100 kilometres, almost twice Paris’s 594 kilometres.","倫敦最早完工，時間是 1863 年，總長度為 1,100 公里，幾乎是巴黎 594 公里的兩倍。"],["Paris, which was completed in 1890, nevertheless has a higher annual carrying capacity than London, at 850 million compared with 548 million.","巴黎於 1890 年完工，但其年度載客容量仍高於倫敦，分別為 8.5 億和 5.48 億。"],["Tokyo was completed in 1904 and is only 149 kilometres long, yet it dominates in capacity, with an annual carrying capacity of 1,434 million passengers.","東京於 1904 年完工，長度只有 149 公里，但它在載客容量方面居於首位，每年可承載 14.34 億乘客。"]],
 [["The other three systems are on a much smaller scale.","另外三個系統的規模則小得多。"],["Washington DC, completed in 1921, has 114 kilometres of track, but its annual capacity is just 70 million.","華盛頓特區於 1921 年完工，擁有 114 公里路線，但其年度載客容量只有 7,000 萬。"],["Kyoto and Los Angeles are the newest networks, finished in 1980 and 2001 respectively, and both are extremely short, at 11 and 14 kilometres.","京都和洛杉磯是最新的兩個網絡，分別於 1980 年和 2001 年完工，而且兩者都非常短，分別只有 11 公里和 14 公里。"],["However, Los Angeles can carry 90 million passengers annually, far more than Kyoto’s 11 million.","然而，洛杉磯每年可承載 9,000 萬乘客，遠高於京都的 1,100 萬。"]]
];
export const scope=["讀六個城市和三個欄名，分辨年份、路線長度及每年載客容量。","年份愈小代表愈早完工。長度用公里，容量用每年可承載的百萬人次。",[["對象","Six MRT systems"],["時間","Year of completion"],["長度","Network length"],["容量","Annual carrying capacity"]],"用 by 引出三項比較標準，保留容量的年度單位。"];
export const phrases=[
 ["provides statistics on","compares","比較","把資料說明改成比較動詞。"],
 ["several major metro systems","six major MRT systems","六個主要地鐵系統","按表中城市數目，把 several 寫得更具體。"],
 ["Carrying Capacity Per Year","annual carrying capacity","年度載客容量","用 annual 取代 per year。容量描述可承載的人次。"]
];
export const goals=["分別找出最早、最長和容量最高的系統","用三個較早完工的城市比較長度與容量","再比較其餘三個城市的規模"];
export const transfer=["假設新系統長 200 公里，年度載客容量為 1,500 百萬人次。兩個指標都能排第一嗎？","容量超過東京的 1,434，長度仍低於倫敦的 1,100 公里。","兩個指標分欄排名，避免合成單一名次。"];
export const check="表頭寫的是完工年份與載客容量。沿用寫作系統校訂的句子，區分啟用日期、實際客量與表列指標。";
export const editorial={};
export const decisions=[
 ["s","時間與長度","最早完工的兩個系統也最長嗎？","年份由小排到大，長度由大排到小，核對兩份名單的首兩位。","逐欄比較首兩位","low A*;rank B*","兩份名單都以倫敦和巴黎為首。","量度首兩位的長度差","diff B2 B1","倫敦比巴黎長 506 公里，領先幅度很大。","well ahead of","遠遠領先","把 in length 放在句末，指定領先的是路線長度。","with London"],
 ["s","容量與長度","最長的系統也有最大容量嗎？","先排長度，再排容量。查看兩欄的首位和末位是否一致。","以城市名稱配對兩個排名","rank B*;rank C*","長度首位是倫敦，容量首位是東京，京都兩欄均居末。","檢查兩欄最小值","low B*;low C*","京都的兩個 11 分別是公里和每年百萬人次。","on both measures","在兩項指標上","用 despite 指出東京的反差，再以 both 概括京都的長度和容量。","while Kyoto"],
 ["s","首兩城","最早完工的兩城相差多少？","按完工先後鎖定兩城，再把較長的路線除以較短的一條。","由早到晚讀完工年份","low A*","倫敦 1863 年完工，巴黎 1890 年完工。","核對長度是否達兩倍","ratio B1 B2","1,100 ÷ 594 約為 1.85，距兩倍尚差少許。","almost twice","接近兩倍","almost 放在 twice 前，接上巴黎的公里數作基準。","almost twice"],
 ["s","容量次序","兩城的容量排名有沒有倒轉？","沿用完工最早的兩個城市，分別排列長度與年度容量。","核對兩城名次","rank B12;rank C12","巴黎路線較短，載客容量卻較高。","計算容量差","diff C1 C2","巴黎每年可多承載 302 百萬人次。","nevertheless","儘管如此","nevertheless 承接長度的反差，保留 carrying capacity 的意思。","at 850"],
 ["s","容量首位","容量最大的系統長度排第幾？","找出容量首位，按城市名稱返回長度欄，再檢查容量次名。","逐欄尋找同一城市","rank C*;rank B*","東京容量居首，長度 149 公里只排第三。","比較容量首兩名","diff C2 C3","東京的年度容量為 1,434 百萬人次，高出巴黎 584 百萬。","yet","卻","用 yet 連接較短的路線和較大的載客容量。","yet it"],
 ["s","其餘系統","其餘三個系統的規模如何？","按完工年分成前後三城，比較後三城的最大值與前三城的最小值。","找後三城的兩項上限","rank B456;rank C456","後三城的長度最多 114 公里，年度容量最多 90 百萬人次。","比較前三城的兩項下限","low B123;low C123","前三城最短也有 149 公里，最低年度容量達 548 百萬人次。","on a much smaller scale","規模小得多","先概括兩組的規模差距，讓後面三城自然成段。"],
 ["s","組內對照","後三城中，最長的一條容量也最大嗎？","只比較較晚完工的三城。按兩項指標找出各自第一位。","列出長度和容量名次","rank B456;rank C456","華盛頓長度居首，年度容量排在洛杉磯之後。","計算與組內最大容量的差","diff C4 C6","華盛頓年度容量只有 70 百萬人次，比洛杉磯少 20 百萬。","but","但","用 but 對照組內最長的路線和較低的容量。","but its"],
 ["s","最新兩城","最新兩座系統的路線有多長？","年份由大至小排列，按城市配對最新兩座系統的長度。","從最新年份開始找兩城","rank A*","洛杉磯和京都在 2001 和 1980 年完工。","將兩城放回長度排名","low B*","京都 11 公里，洛杉磯 14 公里，下一座已有 114 公里。","the newest networks","最新完工的網絡","先寫京都再寫洛杉磯，兩個年份和長度都跟隨這個次序。","and both"],
 ["s","短線反差","長度相近，容量也相近嗎？","比較最短兩座系統的長度倍數，再以相同次序計算容量倍數。","計算兩條短線的長度比","ratio B6 B5","洛杉磯的路線約為京都的 1.27 倍。","換成年度載客容量","ratio C6 C5","90 ÷ 11 約為 8.18，容量的差距大得多。","far more than","遠多於","比較可承載的人次，用 can carry 保留容量的含義。","far more"]
];
