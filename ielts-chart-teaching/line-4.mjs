// T1-012 · Writing Practice / model-essay-4-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph compares the numbers of shop closures and openings in one country from 2011 to 2018.", "這張折線圖比較了某一國家在 2011 年至 2018 年間商店關閉和新開商店的數量。"]
 ],
 [
  ["Overall, shop openings showed a clear downward trend, ending at their lowest point, while closures fluctuated markedly.", "整體而言，新開商店數量呈現明顯下降趨勢，並在最後達到最低點；相反，關店數量則大幅波動。"],
  ["Apart from the initial year and the exceptional trough in closures in 2015, more shops closed than opened.", "除第一年以及 2015 年關店數出現異常低谷之外，關閉的商店數量多於新開商店數量。"]
 ],
 [
  ["In 2011, openings were far higher, at about 8,500, compared with roughly 6,400 closures.", "2011 年，新開商店數量遠高於關店數，約為 8,500 間，而關店數約為 6,400 間。"],
  ["The number of new shops then almost halved to around 4,000 in 2012, before recovering to about 5,000 in 2013 and just over 6,000 in 2014.", "之後，新開商店數量在 2012 年幾乎減半至約 4,000 間，然後在 2013 年回升至約5,000 間，並在 2014 年升至略高於 6,000 間。"],
  ["After this brief rebound, openings fell back to 4,000 in 2015 and 2016, edged up slightly to around 4,200 in 2017, and then declined to approximately 3,000 in 2018.", "在這次短暫回升之後，新開商店數量在 2015 年和 2016 年回落至 4,000 間， 2017年小幅上升至約 4,200 間，然後在 2018 年下降至約 3,000 間。"]
 ],
 [
  ["Closures followed a less steady pattern.", "關店數量的走勢則較不穩定。"],
  ["The figure slipped from around 6,400 to just under 6,000 in 2012, then rose to a peak of about 7,200 in 2013.", "該數字從約 6,400 間下降至 2012 年的略低於 6,000 間，之後在 2013 年上升至約7,200 間的高峰。"],
  ["It remained high in 2014, at roughly 6,500, before plunging to only about 500 in 2015.", "2014 年，關店數仍然維持在較高水平，約為 6,500 間，然後在 2015 年急跌至只有約 500 間。"],
  ["However, closures rebounded sharply to just over 5,000 in 2016 and then stayed close to this level in the final two years.", "然而，關店數在 2016 年大幅反彈至略高於 5,000 間，之後在最後兩年保持在接近這一水平。"]
 ]
];
export const labels = ["結業", "新開"];
export const units = ["店舖數目"];
export const scope = ["同一個國家", "新開及結業", "每年的店舖數目", "2011–2018"];
export const goals = ["比較整體方向，找出例外年份", "按反彈前後拆解新開數目", "用相鄰年份量度結業低谷"];
export const refs = ["8–9", "10–15", "16–18", "19–22"];
export const transfer = "若某年結業 4,500 間，新開 4,000 間，只靠這兩個數字能確定年底共有多少間店舖嗎？";
export const answer = "只能算出淨減 500 間。要知道年底總數，還需年初總數。";
export const intro = [
 ["圖中記錄哪兩種事件？", "順着圖例辨認開業和結業。兩條線都記錄一年內發生的事件。"],
 ["每年有多少個讀數？", "沿時間軸逐年看，每年用同一把刻度讀出兩個數字。"],
 ["縱軸每格相差多少？", "由零起每大格相差一千間。線與刻度之間的距離可用來估讀。"]
];
export const phrases = [
 ["The graph below shows", "The line graph compares", "這張折線圖比較", "用 compares 並列兩組數目。"],
 ["shops that closed", "shop closures", "店舖結業", "把動詞 closed 改成名詞 closures。"],
 ["new shops that opened", "openings", "新開店舖", "用 openings 配合 closures，保留國家範圍和年份。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "整體方向", "哪項以最低值結束？哪項起伏最大？", "比較兩線的高低點年份，再逐段量度最大的一次下跌及其後的回升。",
  "v*:0-7 s0:0-7", "t*:0-7", "新開數目以全期最低位收結。結業數目在 2015 年偏離前後兩年最遠。", "d1:07 d0:34 d0:45", "新開數目全期少約 5,500 間。結業數目一年內急跌近 6,000 間，翌年反彈。",
  "fluctuated markedly", "用 ending at 補上新開數目的終點，while 引出另一條線的劇烈波動。", "while closures"
 ],
 [
  "例外年份", "哪一種情況出現得較多？", "每年用結業減新開，按正負分組，找出與多數年份相反的結果。",
  "g01:0-7", "r*:0-7", "八年中六年結業較多，只有 2011 和 2015 年新開較多。", "g01:04", "首年的新開數目特別高，2015 年則是結業數目異常低。",
  "Apart from", "用 Apart from 先列兩個例外，再寫適用於其餘年份的關係。", "more shops closed"
 ],
 [
  "起點對照", "首年的兩項數目相差多遠？", "固定第一年，按高度排序，讀出兩個起點後相減。",
  "r*:0", "t10:0", "新開約 8,500 間，結業約 6,400 間。", "g10:0", "兩點相距約兩大格，差額約 2,100 間。",
  "far higher", "先寫較大一項，用 compared with 補上另一個估值。", "compared with roughly"
 ],
 [
  "急跌與修復", "起初較高的一項跌了多少？", "由首年較高的點向右找首次低位，計算次年相對起點的比例。",
  "r*:0 x1:01", "t1:0-3", "新開數目由約 8,500 間降至 4,000 間，之後連升兩年。", "d1:13", "到 2014 年約增加 2,200 間，仍未回到起初水平。",
  "almost halved", "次年剩下約一半，先寫 almost halved，再用 before recovering 轉向。", "before recovering"
 ],
 [
  "後段細節", "反彈之後有沒有再創高位？", "從新開數目的局部高位開始，逐年比較並記下持平的一段。",
  "s1:3-7", "t1:3-7", "2015 和 2016 年同為約 4,000 間，2017 年略升，最後一年再跌。", "d1:56 d1:67", "小升約 200 間之後，跌幅達約 1,200 間。",
  "edged up slightly", "用 edged up slightly 配合小升，再用 then 引出最後一跌。", "and then declined"
 ],
 [
  "轉換主線", "哪條線有更大的單年逆轉？", "逐年檢查兩線相鄰兩段的方向，再把跌後回升的幅度放在一起。",
  "s1:0-7 s0:0-7", "t*:345", "結業數目在一年內急跌，翌年又大幅回升。", "d0:34 d0:45 d1:34 d1:45", "同一時段，新開數目下跌後持平。結業線的逆轉較劇烈。",
  "less steady", "用比較級 less steady 承接上段，指出新段要解釋的差異。"
 ],
 [
  "尋找峰值", "結業數目何時首次由升轉跌？", "從頭讀每段方向，再把局部高點與全期其他年份比較。",
  "s0:0-7 v0:0-7", "t0:0123", "結業數目先略跌，再於 2013 年升至約 7,200 間。", "d0:01 d0:12", "先少約 500 間，再多約 1,300 間，第二段變動較大。",
  "a peak of", "用 slipped 寫小幅下跌，接 rose to a peak of 標明高點。", "then rose"
 ],
 [
  "量度低谷", "高峰之後哪一年跌得最急？", "逐段比較結業數目的下降幅度，保留低點前一年的讀數。",
  "s0:2-7", "t0:234", "2014 年仍約 6,500 間。2015 年落到第一格內，約五六百間。", "d0:34", "按圖估讀約少 5,900 間。範文把低點概括為約 500 間。",
  "plunging", "用 remained high 保留急跌前的背景，再用 plunging 寫出跌勢。", "before plunging"
 ],
 [
  "回升與穩定", "低谷之後有沒有持續急升？", "從最低點開始，比較第一段回升與其後兩段的變動幅度。",
  "v0:0-7 s0:4-7", "t0:4-7", "2016 年已重上約 5,200 間，最後兩年仍接近五千間。", "d0:45 v0:5-7", "先回升約 4,600 間，之後三個讀數的高低差只有約 200 間。",
  "rebounded sharply", "用 However 回應上一句的急跌，以 stayed close to this level 避免重複數字。", "and then stayed"
 ],
];
