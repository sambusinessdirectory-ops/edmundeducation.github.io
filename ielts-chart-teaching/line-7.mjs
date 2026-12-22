// T1-015 · Writing Practice / model-essay-7-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph compares average carbon dioxide emissions per person in the United Kingdom, Sweden, Italy and Portugal from 1967 to 2007, measured in metric tonnes.", "該折線圖比較了 1967 年至 2007 年間英國、瑞典、義大利和葡萄牙的人均二氧化碳排放量，單位為公噸。"]
 ],
 [
  ["Overall, the United Kingdom remained the highest emitter throughout, although its figure declined gradually.", "整體而言，英國在整段期間一直是人均排放量最高的國家，儘管其數字逐漸下降。"],
  ["Sweden also ended lower than it began after reaching a peak in the late 1970s, whereas Italy and Portugal recorded steady growth, with Italy ranking second by 2007.", "瑞典在 1970 年代末達到高峰後，最終排放量低於起點；相反，義大利和葡萄牙均穩定上升，其中義大利到 2007 年排名第二。"]
 ],
 [
  ["In 1967, the UK produced just under 11 tonnes per person, compared with about 8.7 tonnes in Sweden.", "1967 年，英國人均二氧化碳排放量略低於 11 公噸，而瑞典約為 8.7 公噸。"],
  ["Sweden then rose to just over 10 tonnes in 1977, almost matching the UK, before falling markedly to around 7 tonnes in 1987 and then to approximately 5.5 tonnes by the final year.", "瑞典隨後在 1977 年升至略高於 10 公噸，幾乎追平英國，之後在 1987 年大幅下降至約 7 公噸，並在最後一年降至約 5.5 公噸。"],
  ["The UK followed a gentler downward path, slipping from nearly 11 tonnes to about 8.7 tonnes over the same period.", "英國則呈現較溫和的下降趨勢，在同一期間由接近 11 公噸降至約 8.7 公噸。"]
 ],
 [
  ["By contrast, Italy climbed from roughly 4.2 tonnes in 1967 to about 6.3 tonnes in 1977, and then increased further to around 7.7 tonnes in 1997, where it levelled off.", "相比之下，義大利的人均排放量從 1967 年的約 4.2 公噸上升至 1977 年的約 6.3 公噸，之後進一步升至 1997 年的約 7.7 公噸，並在此後趨於平穩。"],
  ["Portugal, initially the lowest at just over 1 tonne, rose steadily to about 5.5 tonnes in 2007, almost converging with Sweden.", "葡萄牙起初最低，略高於 1 公噸，但到 2007 年穩定上升至約 5.5 公噸，幾乎與瑞典匯合。"]
 ]
];
export const labels = ["英國", "瑞典", "意大利", "葡萄牙"];
export const units = ["公噸／人"];
export const scope = ["四個歐洲國家", "人均二氧化碳排放量", "公噸", "1967–2007"];
export const goals = ["分開比較人均水平、方向和排名", "量度起初較高兩國的下降幅度", "辨認平台和逐漸收窄的差距"];
export const refs = ["8–10", "11–15", "16–19", "20–23"];
export const transfer = "甲國每人排放 8 公噸，乙國每人排放 5 公噸。能斷定甲國的全國總排放較高嗎？";
export const answer = "只能比較人均排放。全國總排放還取決於各國人口。";
export const intro = [
 ["四條線比較甚麼？", "依圖例找出四個國家。縱軸顯示每人的平均排放量。"],
 ["每個觀察點相距多久？", "從 1967 年開始，每隔十年記錄一次，共有五期。"],
 ["如何讀出兩國相差多少？", "鎖定同一年，從縱軸讀出每人排放的公噸數。每一大格相差兩公噸。"]
];
export const phrases = [
 ["The graph below shows", "The line graph compares", "這張折線圖比較", "用 compares 引出四國共用的指標。"],
 ["emissions per person", "average carbon dioxide emissions per person", "平均每人二氧化碳排放量", "保留 average 和 per person，限定量度對象。"],
 ["CO2 emissions in metric tonnes", "measured in metric tonnes", "以公噸計算", "從縱軸補上量度單位，放在句末。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "首位與方向", "人均排放最高的一國一直上升嗎？", "逐期找最高點，再沿每次居首的那條線檢查升跌。",
  "r*:0-4", "s0:0-4", "英國五期都最高，每人的排放量卻逐步下降。", "d0:04", "從接近 11 公噸降到約 8.8 公噸，首尾減少約 2 公噸。",
  "although", "先寫每期的名次，再用 although 補充本國水平下降。", "although its"
 ],
 [
  "方向分組", "哪幾國首尾同向？中途有例外嗎？", "計算四國的首尾差，再沿線找轉折，最後核對期末名次。",
  "d*:04 r*:4", "t123:0-4", "瑞典先升後跌。意大利和葡萄牙整體向上，意大利最後排第二。", "v1:0-4 r*:4", "瑞典的高峰在 1977 年。意大利期末約 7.6 公噸，僅低於英國。",
  "whereas", "用 after reaching a peak 保留瑞典的轉折，再以 whereas 對照上升的兩國。", "whereas Italy"
 ],
 [
  "起初領先者", "首年哪兩國的排放量較高？", "固定 1967 年，從最高點向下找首兩位，讀出各自最接近的刻度。",
  "r*:0", "t01:0", "英國略低於 11 公噸，瑞典約為 8.7 公噸。", "g01:0", "兩點高度相差約一大格，即每人約 2 公噸。",
  "just under", "用 just under 表達稍低於整數，再以 compared with 引出次位。", "compared with about"
 ],
 [
  "接近首位", "第二位最接近第一位在哪一年？", "依起點找出兩國，逐期量度差距，再跟隨第二位看高峰之後的變化。",
  "r*:0 g01:0-4", "t01:0-4", "1977 年兩國都超過 10 公噸，瑞典最接近英國。", "g01:1 d1:12 d1:14", "高峰時差距不足半公噸。瑞典之後十年下降約 3 公噸。",
  "almost matching", "用 almost matching 保留尚有距離的意思，before falling 引出急跌。", "before falling"
 ],
 [
  "下降速度", "哪一國從高位回落得較緩？", "以上一幕的高峰年份為共同起點，量度兩國到期末各自的跌幅。",
  "d01:14", "t01:1-4", "英國的跌勢較緩，瑞典在前十年已經明顯回落。", "d0:14 d1:14", "同一段時間，英國減少約 2 公噸，瑞典減少約 5 公噸。",
  "a gentler downward path", "比較跌幅時讓兩國共用時段，接 over the same period。", "slipping from"
 ],
 [
  "上升後持平", "上升的兩國中，哪一國較早停在同一水平？", "先按首尾差找出上升組，再逐段查找同高的連續兩點。",
  "d*:04 s2:0-4 s3:0-4", "t2:0-4", "意大利先由約 4.2 公噸上升到 6.3 公噸，之後升幅收窄。", "d2:13 d2:34", "1997 年已達約 7.6 至 7.7 公噸，最後十年大致不變。",
  "levelled off", "先寫上升至哪個水平，再用 where it levelled off 交代持平。", "where it"
 ],
 [
  "末段趨近", "起初最低的一國最後最接近誰？", "找出首年末位，再從期末高度查找最接近的一條線，回看兩者的距離。",
  "r*:04 g13:0-4", "t13:0-4", "葡萄牙逐漸上升，瑞典從高位回落，兩條線在終點接近重疊。", "g13:24", "兩者最後都約為 5.5 公噸。線條粗細足以影響末位判斷，宜只寫接近。",
  "almost converging", "用 initially 提醒讀者起點排名，再用 almost converging 表達趨近。", "almost converging"
 ],
];
