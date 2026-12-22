// T1-017 · Writing Practice / model-essay-9-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph illustrates the volume of goods transported in the UK by road, water, rail and pipeline between 1974 and 2002.", "該折線圖說明了 1974 年至 2002 年間，英國透過公路、水路、鐵路和管道運輸的貨物量。"]
 ],
 [
  ["Overall, road was consistently the dominant mode and recorded the largest increase.", "整體而言，公路運輸一直是最主要的運輸方式，並錄得最大的絕對增幅。"],
  ["Water transport also rose considerably, whereas rail fluctuated and finished only slightly above its initial level.", "水路運輸也有明顯上升；相反，鐵路運輸有所波動，最後只略高於最初水平。"],
  ["Pipeline remained the least-used method, despite steady growth.", "儘管管道運輸穩定增長，但它始終是使用量最低的運輸方式。"]
 ],
 [
  ["In 1974, road haulage stood at about 70 million tonnes, compared with roughly 38 million by water and 40 million by rail.", "在 1974 年，公路貨運量約為 7,000 萬噸，相比之下，水路約為 3,800 萬噸，鐵路約為 4,000 萬噸。"],
  ["After a slight rise in 1978 and a dip in 1982, the road figure climbed to just over 80 million tonnes in 1990.", "在 1978 年小幅上升、 1982 年回落之後，公路運輸量在 1990 年升至略高於 8,000萬噸。"],
  ["It then fell marginally in 1994 before rising sharply to almost 100 million tonnes by 2002.", "隨後，它在 1994 年略微下降，之後大幅上升，到 2002 年接近 1 億噸。"]
 ],
 [
  ["Water followed a gentler upward trend.", "水路運輸呈現較溫和的上升趨勢。"],
  ["Its volume increased from just under 40 million tonnes to around 55 million in 1982, stayed near this level until 1994, dipped in 1998, and then recovered to approximately 65 million tonnes.", "其運輸量從略低於 4,000 萬噸上升至 1982 年的約 5,500 萬噸，並一直維持在接近這一水平直到 1994 年，之後在 1998 年下降，最後回升至約 6,500 萬噸。"],
  ["By contrast, rail dropped to around 30 million tonnes in 1986 and, despite another dip in 1994, recovered to just over 40 by the end.", "相比之下，鐵路運輸量在 1986 年下降至約 3,000 萬噸；儘管它在 1994 年再次下跌，但到最後回升至略高於 4,000 萬噸。"],
  ["Pipeline transport rose steadily from about 5 to slightly above 20 million tonnes.", "管道運輸量則從約 500 萬噸穩定上升至略高於 2,000 萬噸。"]
 ]
];
export const labels = ["公路", "水路", "鐵路", "管道"];
export const units = ["百萬噸"];
export const scope = ["英國貨運量", "四種運輸方式", "百萬噸", "1974–2002"];
export const goals = ["分辨總量第一與增幅第一，檢查估值誤差", "依轉折點拆開最高的一條線", "比較其餘方式的變動節奏"];
export const refs = ["2–3", "3–5", "3–5", "3–6"];
export const transfer = "公路估計增加 28 百萬噸，水路增加 29 百萬噸。若終點估值各可相差 2 百萬噸，能否確定增幅排名？";
export const answer = "不能。若公路改為增加 30，水路改為增加 27，排名便會逆轉。可確認兩者均大幅增加。";
export const intro = [
 ["四種運輸方式如何辨認？", "按圖例找公路、水路、鐵路及管道。每一條線代表一種運輸方式。"],
 ["比較涵蓋哪段時間？", "沿時間軸由 1974 年讀到 2002 年。相鄰兩次記錄相隔四年。"],
 ["線條之間的差距有多準確？", "縱軸每大格相差 20 百萬噸。點與刻度相距很近時，對照原圖並保留約數。"]
];
export const phrases = [
 ["The graph below shows", "The line graph illustrates", "這張折線圖說明", "先寫圖表種類，再以 illustrates 帶出貨運量。"],
 ["the quantities of goods", "the volume of goods", "貨物運輸量", "用 volume 概括貨物總量，圖中以重量量度。"],
 ["four different modes of transport", "by road, water, rail and pipeline", "經公路、水路、鐵路和管道", "用 by 引出圖例中的四種方式，再加起訖年份。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "水平與增量", "每次運量最多，增幅也一定最大嗎？", "逐年排位，再把每條線的期末減去起點。兩個增幅接近時要對照原圖。",
  "r*:0-7 d*:07", "t01:07", "公路一直最高。公路和水路的首尾升幅都接近 30 百萬噸。", "d0:07 d1:07", "估讀約增 28 和 29，相差僅一大格的二十分之一。圖上無法可靠排出增幅首位。",
  "the dominant mode", "用 dominant 描述運量首位。增幅宜合寫兩者均大幅上升，見下方修訂句。", "and recorded"
 ],
 [
  "接近的起點", "起初高度最接近的兩條線如何發展？", "先找首年最接近的兩個點，沿線追蹤起伏，再比較各自首尾。",
  "r*:0 g21:0", "t12:0-7", "水路後期明顯較高，鐵路一度回落，最後只略高於起點。", "d1:07 d2:07", "水路約增 29 百萬噸，鐵路只增約 2 百萬噸。",
  "only slightly above", "用 whereas 對照兩種走勢，only slightly above 說明鐵路終點接近起點。", "whereas rail"
 ],
 [
  "末位與增長", "運量最小的一項有沒有增長？", "每期先找末位，再查該線有沒有持平或回落的時段。",
  "r*:0-7", "s3:0-7", "管道每期都最低，整體上升，中途有幾段持平。", "d3:07", "由不足 5 增到略高於 20 百萬噸，增長與末位可以同時成立。",
  "despite", "用 remained 表達名次不變，despite 接名詞短語交代長期變化。", "despite steady"
 ],
 [
  "首年比較", "首年的第一位與中間兩項相差多少？", "依首年的高度分組，量度最高點與其下兩個接近的讀數。",
  "r*:0", "t012:0", "公路約 70，水路約 38，鐵路約 40，單位均為百萬噸。", "g01:0 g02:0", "兩個差距都接近 30 百萬噸，可以共用一個比較結構。",
  "compared with", "用 stood at 寫首位，compared with 後逐一配對水路和鐵路。", "compared with roughly"
 ],
 [
  "前段轉折", "最高的一條線在前半段怎樣轉向？", "固定首年最高的一條線，逐段找出先升、後跌和再次上升的位置。",
  "r*:0 s0:0-4", "t0:0-4", "1978 年略升，1982 年回落，再上升至 1990 年的八千多萬噸。", "d0:01 d0:12 d0:24", "前兩段幅度都小，從低位到 1990 年則約增 13 百萬噸。",
  "After a slight rise", "用 After 帶出兩個較小變動，把較長的升勢放在主句。", "the road figure"
 ],
 [
  "末段加速", "公路運量最後一次回落後，哪段最陡？", "從 1990 年向右逐段相減。每段都是四年，可直接比較增量。",
  "s0:4-7", "t0:4567", "1994 年先回落，隨後四年急升，最後一期增幅收窄。", "d0:56 d0:67", "先增約 17 百萬噸，再增約 3 百萬噸，終點接近一億噸。",
  "almost 100", "用 marginally 和 sharply 對照幅度，以 almost 表示略低於整數。", "before rising sharply"
 ],
 [
  "比較升勢", "第二條主要升線在最後一段也同樣急嗎？", "先按期末排名選出頭兩項，再用同一段時間比較兩者的升幅。",
  "r*:7 d01:56", "t01:567", "1994 至 1998 年，公路急升，水路回落。兩線上升的時間不同。", "d0:57 d1:57", "只看最後八年，公路約增 20，水路約增 11。全期增幅則很接近。",
  "a gentler upward trend", "用 gentler 時指明比較時段。最後八年的升幅才有明顯差別。"
 ],
 [
  "中段平台", "水路在哪段最平穩？", "逐段檢查水路，找出連續數次都接近同一水平的區段。",
  "s1:0-7", "t1:0-7", "1982 至 1994 年都在約 55 至 60 百萬噸之間，其後先跌再回升。", "v1:2-5 d1:56 d1:67", "中段高低差約 4 百萬噸，最後四年回升約 15 百萬噸。",
  "stayed near", "用 near 容納輕微起伏，末點可概括為約 65 百萬噸。", "dipped in 1998"
 ],
 [
  "兩次回落", "哪條線有兩個低位而首尾接近？", "比較四項首尾差的絕對值，再追蹤差距最小的一條線。",
  "d*:07 s2:0-7", "t2:03457", "鐵路在 1986 和 1994 年附近各有低位，之後重回四千多萬噸。", "d2:57 d2:07", "由後一低位回升約 15 百萬噸，但全期只增約 2 百萬噸。",
  "despite another dip", "用 despite 插入第二個低位，讓 recovered 直接帶出期末水平。", "despite another"
 ],
 [
  "最低一組", "最後一條線的增長如何概括？", "依各年末位找出餘下一項，檢查每段方向和最後的平台。",
  "r*:0-7 s3:0-7", "t3:0-7", "管道由約 4 至 5 百萬噸增至略高於 20 百萬噸，數段持平。", "d3:07 d3:67", "全期增加約 19 百萬噸，最後四年接近零增幅。",
  "slightly above", "用 slightly above 保留終點位置。描述全期可寫 rose overall，容納平台。", "from about 5"
 ],
];
