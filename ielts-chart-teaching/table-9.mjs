// T1-051 · Writing Practice text and authored evidence routes. Manual V3 p. 358.
export const question="The table below shows the consumption of three basic foods (wheat, maize, rice) by people in four different countries.";
export const paragraphs=[
 [["The table compares the daily per-person calorie intake from rice, wheat and maize in Cambodia, Poland, Egypt and Mexico.","該表比較了柬埔寨、波蘭、埃及和墨西哥四國人民每日每人從米、小麥和玉米中攝取的卡路里。"]],
 [["Overall, each country shows a clear dependence on a different staple: rice in Cambodia, wheat in Poland and Egypt, and maize in Mexico.","整體而言，每個國家都明顯依賴不同的主食：柬埔寨主要依賴米，波蘭和埃及主要依賴小麥，而墨西哥則主要依賴玉米。"],["Egypt records the broadest consumption across all three foods, while Poland has the narrowest pattern, with no calories from maize.","埃及在三種食物中都有較廣泛的攝取，而波蘭的飲食模式最狹窄，完全沒有來自玉米的卡路里。"]],
 [["Rice is overwhelmingly dominant in Cambodia, at 1,445 calories per person per day, which is nearly three times Egypt's figure of 501.","米在柬埔寨佔絕對主導地位，達到每日每人 1,445 卡路里，幾乎是埃及 501 卡路里的三倍。"],["The two remaining countries consume little rice: Mexico stands at 57 calories, while Poland records only 19.","其餘兩國的米攝取量很低：墨西哥為 57 卡路里，而波蘭只有 19 卡路里。"],["Wheat, by contrast, is barely eaten in Cambodia, at just 18 calories.","相比之下，小麥在柬埔寨幾乎不被食用，只有 18 卡路里。"],["It is the main source in Egypt and Poland, at 1,095 and 865 calories respectively, whereas Mexico's figure is much lower, at 275.","小麥是埃及和波蘭的主要來源，分別為 1,095 和 865 卡路里，而墨西哥的數字則低得多，為 275 卡路里。"]],
 [["Maize consumption follows a different pattern.","玉米的攝取情況則呈現不同模式。"],["Mexico records the highest intake, at 1,083 calories, far ahead of Egypt's 578 and over ten times Cambodia's 103.","墨西哥的玉米攝取量最高，達 1,083 卡路里，遠高於埃及的 578 卡路里，也超過柬埔寨 103 卡路里的十倍。"],["Poland, however, reports no maize consumption at all.","然而，波蘭完全沒有玉米攝取量。"]]
];
export const scope=["讀出四個國家和三種主食。每格以每人每日攝取的卡路里計算。","橫讀一行可找一國的主要熱量來源。沿一欄向下可比較同一主食。",[["指標","Daily calorie intake"],["基準","Per person"],["主食","Rice, wheat and maize"],["範圍","Four countries"]],"保留 per person 和 daily，讓讀者知道熱量的計算基準。"];
export const phrases=[
 ["shows","compares","比較","用 compares 寫出跨國比較。"],
 ["consumption of three basic foods","calorie intake","熱量攝取量","表格量度食物提供的熱量，使用 calorie intake。"],
 ["calories per person per day","daily per-person","每日人均","把時間和人均基準放在 calorie intake 前面。"]
];
export const goals=["逐國找出首位主食，再檢查共同項","分別比較米和小麥的分布","逐國比較玉米，保留表列零值"];
export const transfer=["假設波蘭的玉米由 0 變成 20 卡路里，主食首位會改變嗎？還能寫沒有攝取嗎？","20 仍低於小麥的 865，所以首位不變。零攝取的說法要刪去。","改動一格後，分別檢查排名和絕對數值。"];
export const check="原句的 different 可能令人誤以為四國各有不同首位。寫新答案可用 The leading staple varies by country，並明示波蘭與埃及同以小麥居首。";
export const editorial={};
export const decisions=[
 ["s","各國首位","各國哪種主食提供最多熱量？","每行比較三格，保留最高值和食物名稱，再找相同的首位。","逐行排列三種主食","rank ABC1;rank ABC2;rank ABC3;rank ABC4","柬埔寨以米居首，波蘭與埃及以小麥居首，墨西哥則以玉米居首。","複核兩個相同的首位","rank ABC2;rank ABC3","兩國最高值都在小麥欄，熱量分別為 865 和 1,095 卡路里。","wheat in Poland and Egypt","波蘭和埃及均以小麥為主","兩國共用 wheat。寫新答案時，說首位因國而異，並清楚指出共同首位。","rice in"],
 ["s","分布寬窄","哪國三種主食都提供可觀熱量？","每國先找最低的一格，比較四個最低值，再檢查有沒有零值。","從每行最低值開始比較","low ABC1;low ABC2;low ABC3;low ABC4","埃及最低的一格仍達 501 卡路里。波蘭最低值為零。","對照兩國的三格數字","read ABC3;read ABC2","埃及三項都超過 500，波蘭有兩項不足 20，當中玉米為零。","the broadest consumption","三種主食的攝取都較可觀","以三項均有可觀熱量支持 broadest，結論限於表列食物。","while Poland"],
 ["s","米的首位","米的首位接近次位的幾倍？","按米的熱量由高排至低，取首兩名，再把首位除以次位。","沿米欄排列四國","rank A*","柬埔寨 1,445 居首，埃及 501 排第二。","換算首兩名倍數","ratio A1 A3","1,445 ÷ 501 約為 2.88，略低於三倍。","nearly three times","接近三倍","用 nearly 限定三倍，再接上埃及的數字作基準。","which is"],
 ["s","米的低值","另外兩國的米攝取量如何？","排除米欄的首兩名，對照末兩名和第二名的數字。","從最低值向上找兩國","low A*","波蘭 19，墨西哥 57。接下來的埃及已達 501。","比較兩個低值","ratio A4 A2","墨西哥是波蘭的 3 倍，但兩者都遠低於埃及。","little rice","米的攝取量很少","以 little 概括共同低值，再用 while 分別報出兩個數字。","Mexico stands"],
 ["s","小麥的低值","轉到小麥欄，最低值在哪裏？","固定小麥，先找最低兩項，再回到最低一國比較三種主食。","找出小麥的最低兩項","low B*","柬埔寨只有 18，次低的墨西哥已有 275 卡路里。","核對同一國三種主食的差距","rank ABC1","柬埔寨的米達 1,445，小麥卻只有 18，仍高於零。","barely","極少","用 barely 描述少量攝取，保留非零數值。"],
 ["s","小麥的首位","小麥在哪些國家排第一？","逐國找最大值，選出小麥居首的國家，再按小麥熱量排序。","核對每國的最高項","rank ABC1;rank ABC2;rank ABC3;rank ABC4","波蘭與埃及同以小麥為首位主食。","回到小麥欄比較四國","rank B*","埃及 1,095，波蘭 865，第三位墨西哥的 275 低得多。","the main source","主要來源","按小麥熱量先寫埃及再寫波蘭，用 whereas 帶出墨西哥。","whereas"],
 ["s","改換主食","玉米的排名延續上一欄嗎？","分別排列小麥和玉米，沿國名對照兩欄首位和末位。","比較兩份完整排名","rank B*;rank C*","首位由埃及換成墨西哥，末位由柬埔寨換成波蘭。","核對新首位的三項熱量","rank ABC4","墨西哥以玉米為主，1,083 卡路里高於其餘兩種主食。","a different pattern","不同的分布","用這句標明改換比較項目，下句再寫支持這個判斷的數字。"],
 ["s","玉米倍數","首位與其餘非零數值相差幾倍？","先排玉米攝取量，只用大於零的數值作除數。","按玉米熱量由高到低排列","rank C*","墨西哥 1,083、埃及 578、柬埔寨 103，波蘭為零。","比較首位與第二、第三位","ratio C4 C3;ratio C4 C1","墨西哥約為埃及的 1.87 倍，也超過柬埔寨的十倍。","over ten times","超過十倍","把 over ten times 緊接柬埔寨的數字，避免混淆比較基準。","far ahead"],
 ["s","零值","表中哪一格可以寫成零攝取？","從玉米欄最低值讀起，再核對同一國的其他主食是否也為零。","區分零和最小的正值","low C*","波蘭的玉米是 0，下一個數字已是 103。","檢查同一國的另外兩項","read ABC2","波蘭仍有來自米和小麥的熱量，零值只適用於玉米。","no maize consumption at all","完全沒有攝取玉米","用 no … at all 表達表中明確的零值，指明食物是玉米。"]
];
