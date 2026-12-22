// T1-053 · Writing Practice text and authored evidence routes. Manual V3 p. 360.
export const question="The table below gives information about the daily cost of water per person in five different countries.";
export const paragraphs=[
 [["The table compares the cost of meeting the minimum daily water requirement per person in five countries, expressed both in US cents and as a share of the average daily wage.","該表比較了五個國家中，每人每日達到最低用水需求所需的成本，並同時以美仙及平均日薪比例呈現。"]],
 [["Overall, Tanzania records the highest cost and the greatest wage burden, while the US has the lowest figures on both measures.","整體而言，坦桑尼亞的用水成本最高，對工資造成的負擔也最大；而美國在兩項指標上都是最低。"],["More broadly, Tanzania, Uganda and Pakistan spend far larger proportions of daily earnings on this basic requirement than the UK and the US, even though the cash differences are only a few cents.","更廣泛而言，坦桑尼亞、烏干達和巴基斯坦在這項基本需求上所花費的日薪比例，遠高於英國和美國，即使它們在實際金額上的差距只有數美仙。"]],
 [["In monetary terms, Tanzania leads the table, at 6.4 cents per person per day.","以金額來看，坦桑尼亞位居首位，每人每日成本為 6.4 美仙。"],["Uganda is next, at 4.1 cents, while Pakistan’s figure is considerably lower, at 1.76 cents.","烏干達緊隨其後，為 4.1 美仙；而巴基斯坦的數字則低得多，為 1.76 美仙。"],["The two remaining countries are cheaper still: the UK stands at 1.3 cents, and the US records the lowest daily cost, at 0.85 cents.","其餘兩個國家的成本更低：英國為 1.3 美仙，而美國錄得最低的每日成本，只有 0.85 美仙。"]],
 [["The percentage figures show a much sharper contrast.","百分比數據呈現出更鮮明的對比。"],["In Tanzania, the minimum requirement takes up 5.7% of the average daily wage, compared with 3.2% in Uganda and 1.1% in Pakistan.","在坦桑尼亞，最低用水需求佔平均日薪的 5.7% ；相比之下，烏干達為 3.2% ，巴基斯坦則為 1.1% 。"],["By contrast, the equivalent shares in the UK and the US are tiny, at only 0.013% and 0.006% respectively; indeed, Tanzania’s percentage is almost 1,000 times the US figure.","相比之下，英國和美國的相應比例極小，分別只有 0.013% 和 0.006% ；事實上，坦桑尼亞的比例幾乎是美國的 1,000 倍。"]]
];
export const scope=["先辨認五個國家和兩種量度。每日最低用水量是共同基準。","費用欄逐格標示美仙。負擔欄以各國平均日薪作分母，保留小數位。",[["基準","Minimum daily water requirement"],["對象","Per person in five countries"],["金額","US cents"],["負擔","Share of the average daily wage"]],"把美仙和日薪比例並列，明確寫出兩種單位。"];
export const phrases=[
 ["gives information about","compares","比較","用 compares 引出每日用水費用。"],
 ["daily cost of water per person","the minimum daily water requirement","每日最低用水需求","從表格標題補回 minimum，界定用水範圍。"],
 ["Cost as percentage of average daily wage","a share of the average daily wage","佔平均日薪的比例","用 as a share of 指出負擔的計算基準。"]
];
export const goals=["分開排列美仙金額和日薪比例","依金額排名，保留小數位","核對同一對國家在兩個尺度的倍數"];
export const transfer=["假設甲國和乙國的每日水費都是 2 美仙，平均日薪分別是 100 和 400 美仙。負擔相同嗎？","甲國為 2%，乙國為 0.5%。水費相同，甲國負擔是乙國的四倍。","先把費用和工資換成同一單位，再除以各自日薪。"];
export const check="各格用 cents 標示金額。0.013% 和 0.006% 都是非零值，兩者相除前不宜取整。";
export const editorial={};
export const decisions=[
 ["s","雙重排名","費用與負擔的首末位置一致嗎？","分開按美仙和日薪比例排名，再對照兩份名單的首位與末位。","分欄由高至低排列","rank A*;rank B*","坦桑尼亞在兩項均居首，每人每日 6.4 美仙，佔日薪 5.7%。","反向核對兩欄末位","low A*;low B*","美國兩欄均最低，費用 0.85 美仙，佔日薪 0.006%。","on both measures","在兩項指標上","用 both 指回兩種量度，再以 while 對照首位與末位。","while the US"],
 ["s","負擔分組","日薪比例在哪兩國之間相距最懸殊？","按日薪比例排序，逐對計算相鄰倍數，再查同一對的金額。","依次比較相鄰名次的倍數","ratio B1234 B2345","巴基斯坦 1.1% 約為英國 0.013% 的 84.62 倍，形成明顯分界。","核對分界兩側和全表的金額差","diff A4 A3;diff A5 A1","分界兩國只差 0.46 美仙。即使最高與最低也只差 5.55 美仙。","even though","儘管","用 even though 連接相對負擔懸殊與金額差距有限這兩點。","even though"],
 ["s","金額首位","每人每天要付多少美仙？","只排列費用欄，用格內單位確認首位，再和次位相減。","按每日金額排列","rank A*","坦桑尼亞的 6.4 美仙最高，其次是烏干達的 4.1 美仙。","量度首位領先多少","diff A2 A1","首兩位相差 2.3 美仙，這個數字只描述每日費用。","In monetary terms","以金額計算","使用段首短語切換到金額，接著寫每人每日的基準。"],
 ["s","第二與第三","首位之後哪兩國接續排列？","按費用欄讀出第二和第三位，再計算差額及倍數。","沿金額排名找第二和第三","rank A*;diff A3 A2","烏干達 4.1，巴基斯坦 1.76，兩者相差 2.34 美仙。","比較兩者倍數","ratio A2 A3","烏干達的費用約為巴基斯坦的 2.33 倍。","considerably lower","低得多","用 while 引出巴基斯坦，以 considerably 表示兩者差距明顯。","while Pakistan"],
 ["s","低額組","哪個國家每天付不足一美仙？","從費用最低的兩國入手，把各自數字與 1 美仙比較。","找出最低兩個金額","low A*;above A54 1","美國 0.85 低於 1，英國 1.3 高於 1，其餘金額更高。","計算最低兩項的差額","diff A5 A4","英國比美國高 0.45 美仙，兩項都要保留小數。","the lowest daily cost","最低的每日費用","用 the lowest 指出五國最低值，保留 0.85 和美仙單位。","and the US"],
 ["s","尺度轉換","換成日薪佔比，反差有多大？","固定首末兩國，先比較金額倍數，再比較日薪佔比倍數。","計算最高費用與最低費用之比","ratio A1 A5","最高每日費用約為最低的 7.53 倍。","用相同次序比較日薪比例","ratio B1 B5","5.7% 是 0.006% 的 950 倍，相對差距大得多。","a much sharper contrast","鮮明得多的對比","用 sharper 把本段的日薪負擔與上段的金額差距連起來。"],
 ["s","高負擔組","日薪負擔較高的三國如何排列？","沿用相鄰倍數最大的分界，找出上方三國並核對單位。","按日薪比例排列五國","rank B*","首三國的負擔均超過日薪的 1%，其餘兩國遠低於此水平。","依次配對三個較高的比例","read B123","坦桑尼亞 5.7%，烏干達 3.2%，巴基斯坦 1.1%。","takes up","佔去","把日薪放在 of 後面，交代每個百分比的分母。","compared with"],
 ["s","小數與倍數","最低兩項有多小？","保留兩個最低值的三位小數，再用最高比例除以最低比例。","從最小的日薪比例讀起","low B*","美國 0.006%，英國 0.013%，兩者都大於零。","以完整小數計算首末倍數","ratio B1 B5","5.7 ÷ 0.006 = 950，可概括為接近一千倍。","almost 1,000 times","接近一千倍","用 almost 保留近似程度，指明比較的是日薪比例。","indeed"]
];
