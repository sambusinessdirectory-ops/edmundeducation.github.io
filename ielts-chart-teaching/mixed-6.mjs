// T1-059 · Writing Practice text and authored evidence routes. Manual V3 p. 366.
export const question="The table below shows the number of visitors to Ashdown Museum during the year before and the year after it was refurbished. The charts show the result of surveys asking visitors how satisfied they were with their visit, during the same two periods.";
export const paragraphs=[
 [["The table and pie charts compare attendance at Ashdown Museum and visitors’ satisfaction levels in the years before and after its refurbishment.","該表格和圓餅圖比較了阿什當博物館翻新前後兩年中的參觀人數，以及訪客對參觀體驗的滿意程度。"]],
 [["Overall, the museum became both more popular and more highly rated after the work was completed.","整體而言，翻新工程完成後，該博物館不但更受歡迎，也獲得了更高的評價。"],["The total number of visitors rose markedly, while positive responses replaced dissatisfaction as the dominant pattern.","總訪客人數明顯上升，而正面回應也取代不滿意，成為主要的滿意度模式。"]],
 [["In terms of attendance, the museum received 74,000 visitors before the refurbishment, but this figure increased to 92,000 in the following year, a rise of 18,000.","就參觀人數而言，該博物館在翻新前一年接待了 74,000 名訪客，但在翻新後一年，這一數字上升至 92,000 ，增加了 18,000 人。"],["The improvement in satisfaction was even more striking.","滿意度方面的改善甚至更加明顯。"],["Before the changes, only 15% of respondents said they were very satisfied and a further 30% were satisfied, meaning that positive feedback accounted for less than half of all responses.","在翻新前，只有 15% 的受訪者表示非常滿意，另有 30% 表示滿意，這意味著正面回饋佔所有回應不到一半。"],["After refurbishment, however, these two categories climbed to 35% and 40%, respectively, so three quarters of visitors expressed satisfaction.","然而，翻新後，這兩個類別分別上升至 35% 和 40% ，因此有四分之三的訪客表達了滿意。"]],
 [["By contrast, the proportion of dissatisfied visitors fell sharply.","相比之下，不滿意訪客的比例大幅下降。"],["In the year before refurbishment, 40% reported being dissatisfied, making this the largest single group, while 10% were very dissatisfied.","在翻新前一年， 40% 的訪客表示不滿意，使其成為最大的單一組別，而另有10% 表示非常不滿意。"],["In the year after refurbishment, these figures dropped to 15% and 5%, respectively.","在翻新後一年，這兩項數字分別下降至 15% 和 5% 。"],["The share giving no response remained unchanged at 5% in both years.","沒有回應的比例在兩年中都保持在 5% ，沒有變化。"]]
];
export const scope=["訪客總數和問卷結果分別有何改變？先配對翻新前後的兩個年度。","表格按全年訪客人數統計，每個圓按該次調查的全部受訪者計算，包含無回應一項。",[["地點","Ashdown Museum"],["年度","Before and after refurbishment"],["入場","Attendance · visitors"],["評價","Survey responses · %"]],"用 compare 同時引出入場人數和滿意程度，末尾補上前後兩年。"];
export const phrases=[
 ["The table below shows","The table and pie charts compare","表格和圓餅圖比較","合併三幅資料，複數主語用 compare。"],
 ["the number of visitors to Ashdown Museum","attendance at Ashdown Museum","阿什當博物館的入場人數","用 attendance 濃縮人數資料，地點前用 at。"],
 ["during the same two periods","in the years before and after its refurbishment","在翻新前後兩年","用 before and after 表明兩段時間，各涵蓋一年。"]
];
export const goals=["把訪客增減和評價變化分開概括","計算新增人數，再合併兩項正面回應","追蹤兩項負面回應並查明餘項"];
export const transfer=["另一場展覽的訪客由 8,000 增至 9,000，受訪者滿意比例由 60% 升至 65%。可確定展覽改動帶來這些升幅嗎？","可報告增加了 1,000 人和 5 個百分點。兩期資料不足以證明原因。","用 after 寫先後關係，避免從時間順序推斷因果。"];
export const check="圖中沒有受訪總人數。範文以 visitors 描述評價時，限指受訪訪客。全年入場人數不能直接乘問卷百分比。";
export const editorial={};
export const decisions=[
 ["d","兩種改善","如何分別判斷人氣與評價有沒有上升？","用入場人數判斷人氣。每年把非常滿意和滿意相加，另看正面回應比例。","沿表格計算新增人數","read a1 a2;diff a2 a1","翻新後一年多了 18,000 名訪客。","按年度分別合計正面回應","sum b1 b2;sum c1 c2","正面回應由 45% 升至 75%，兩項指標同向上升。","both more popular and more highly rated","更受歡迎，評價也更高","用 both 和 and 並列兩個比較級，after 只交代時間。","and more highly rated"],
 ["d","主流轉移","哪類評價由少數變成多數？","先量度入場人數升幅，再分別比較每年正面和負面回應的合計。","以首年人數為基準","diff a2 a1;rate a2 a1","入場人數約增 24.32%。另看問卷內哪一方領先。","按年比較正面和負面回應","sum b1 b2;sum b3 b4;sum c1 c2;sum c3 c4","翻新前負面佔 50%，高於正面的 45%。其後正面以 75% 領先。","replaced dissatisfaction","取代不滿意","用 while 分開兩個指標，replaced 前放後來居首的一組。","while positive"],
 ["d","入場差額","如何讓讀者核實入場人數的增幅？","確認前後兩期各為一年。按時間讀人數，再用後一年減前一年。","按先後次序配對兩個人數","read a1 a2","先寫 74,000 人，再用 this figure 回指入場人數。","用終值減起點","diff a2 a1","92,000 減 74,000 得 18,000 人。","a rise of","增加了","increased to 後寫終值，a rise of 後寫差額，兩者都以人計。","a rise of"],
 ["d","轉向問卷","哪個問卷變化值得另起一句？","兩年都用全體受訪者作分母，檢查正面回應是否越過一半。","檢查翻新前的正面佔比","sum b1 b2","翻新前為 45%，略低於一半。","檢查翻新後的正面佔比","sum c1 c2","翻新後達 75%，多了 30 個百分點，由少數變成多數。","even more striking","更加顯著","用一句短句把焦點轉到滿意程度，接着用問卷數據支持判斷。"],
 ["s","翻新前正評","翻新前有多少受訪者表示滿意？","只看翻新前的圓，先核對五項總和，再找出兩個正面選項。","核對分母和正面選項","sum b*;read b1 b2","非常滿意佔 15%，滿意佔 30%。無回應仍計入整體。","合併正面份額，對照一半","sum b1 b2","正面合共 45%，低於一半 5 個百分點。","less than half","少於一半","用 a further 接第二項，再以 meaning that 概括合計結果。","meaning that"],
 ["d","翻新後正評","兩個正面選項怎樣變化？","沿用上一句的次序，逐項配對兩年佔比，再合計翻新後的份額。","先比非常滿意，再比滿意","diff c1 b1;diff c2 b2","非常滿意增加 20 個百分點，滿意增加 10 個百分點。","按原序讀終值，再換算分數","read c1 c2;sum c1 c2","35% 加 40% 得 75%，即四分之三的受訪訪客。","three quarters","四分之三","用 respectively 配對兩個終值，用 so 引出合計後的比例。","so three quarters"],
 ["d","負面方向","正面回應增加，負面回應怎樣變？","在每個圓內只合併不滿意和非常不滿意，分別記下總和。","圈出翻新前的負面回應","sum b3 b4","翻新前兩項合共佔 50%。","沿用分類重算翻新後份額","sum c3 c4","翻新後降至 20%，減少了 30 個百分點。","By contrast","相比之下","用 By contrast 連接上一段的上升與本段的下降。"],
 ["s","單項排名","翻新前哪個單一選項最多？","將五項分開排列，然後單獨讀出兩個負面選項。","對全部選項排名","rank b*","不滿意佔 40%，在單一選項中排第一。","區分單項和合計","read b3 b4;sum b3 b4","非常不滿意另佔 10%。兩項合計的 50% 只用於整組比較。","the largest single group","最大單一組別","加上 single 限定比較範圍，再用 while 引出另一項。","while 10%"],
 ["d","負面終值","翻新後兩項不滿意各跌至多少？","依上一句的次序先找不滿意，再找非常不滿意，逐項核對方向。","逐項比較前後份額","diff c3 b3;diff c4 b4","兩項都下降，分別減少 25 和 5 個百分點。","依次讀出翻新後兩項","read c3 c4","不滿意降至 15%，非常不滿意降至 5%。","these figures","上述兩個數字","用 these figures 回指兩項，dropped to 後寫終值，保持次序。"],
 ["d","剩餘選項","哪一項尚未歸入正面或負面？","逐年核對五項總和，把未表態的一項單獨配對。","在兩年保留全體受訪者","sum b*;sum c*","正負評價合共各佔 95%，其餘為無回應。","檢查餘項有沒有變化","read b5 c5;diff c5 b5","兩年均有 5% 無回應，相差 0 個百分點。","remained unchanged","保持不變","用 at 接相同的份額，in both years 交代涵蓋時段。"]
];
