// T1-013 · Writing Practice / model-essay-5-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The two line charts illustrate changes in the proportion of households owning three electrical appliances and the average time spent on housework each week in one country from 1920 to 2019.", "這兩張折線圖說明了 1920 年至 2019 年間，某一國家家庭擁有三種電器的比例變化，以及每週平均花在家務上的時間變化。"]
 ],
 [
  ["Overall, ownership of all three appliances increased, with refrigerators and vacuum cleaners becoming almost universal by the end of the period.", "整體而言，三種電器的擁有率均有所上升，其中雪櫃和吸塵機到期末時幾乎已普及到所有家庭。"],
  ["Meanwhile, weekly housework fell markedly, from 50 hours to only 10.", "與此同時，每週家務時間大幅下降，從 50 小時減少至僅 10 小時。"]
 ],
 [
  ["In 1920, washing machines were the most common appliance, at around 40%, compared with 30% for vacuum cleaners and almost no refrigerator ownership.", "在 1920 年，洗衣機是最常見的電器，約有 40% 的家庭擁有；相比之下，吸塵機的擁有率為 30% ，而幾乎沒有家庭擁有雪櫃。"],
  ["The refrigerator then recorded the sharpest growth, rising to about 55% in 1940 and 90% in 1960, before reaching full ownership in 1980.", "之後，雪櫃的增長最為顯著，擁有率在 1940 年升至約 55% ， 1960 年升至 90% ，並在 1980 年達到完全普及。"],
  ["Vacuum cleaners increased more steadily, climbing from 30% to 70% between 1920 and 1960 and reaching 100% by 2000.", "吸塵機的擁有率則以較穩定的方式上升，從 1920 年的 30% 增至 1960 年的 70% ，並在 2000 年達到 100% 。"],
  ["By contrast, washing machines grew more modestly, from 40% to 70% in 1960, dipped to roughly 65% in 1980, and then recovered to about 75% in 2019.", "相比之下，洗衣機的增長較為溫和，從 1920 年的 40% 升至 1960 年的 70% ，其後在 1980 年下降至約 65% ，最後在 2019 年回升至約 75% 。"]
 ],
 [
  ["The second chart shows an opposite pattern.", "第二張圖顯示出相反的趨勢。"],
  ["Housework declined from 50 hours per week in 1920 to 35 in 1940, then fell further to 20 by 1960.", "每週家務時間從 1920 年的 50 小時下降至 1940 年的 35 小時，然後到 1960 年進一步下降至 20 小時。"],
  ["Thereafter, the decrease was slower, reaching 15 hours in 1980 and 2000, before dropping to 10 in 2019.", "此後，下降速度放緩，在 1980 年和 2000 年達到 15 小時，最後在 2019 年降至 10 小時。"]
 ]
];
export const labels = ["洗衣機", "雪櫃", "吸塵機", "家務"];
export const units = ["住戶 %", "小時／週"];
export const scope = ["同一國家住戶", "三種電器的擁有率", "每戶每週家務時數", "1920–2019"];
export const goals = ["對齊年份，分開兩種單位", "先找普及年份，再檢查中途回落", "分段量度每週節省的時間"];
export const refs = ["8–15", "16–23", "24–37", "38–43"];
export const transfer = "假設擁有率由 40% 升至 70%，同期家務由 50 小時降到 20 小時。可以把兩個差值相加嗎？";
export const answer = "擁有率上升 30 個百分點，家務減少 30 小時。兩者單位不同，應分開報告。";
export const intro = [
 ["兩幅圖共用甚麼資料？", "沿同一條時間線對齊兩圖，確認比較的是同一國家、同一批年份。"],
 ["每幅圖用甚麼單位？", "上圖量度有關住戶的百分比，下圖量度每戶每週家務時數。"],
 ["三條電器線如何辨認？", "在上圖逐項對照圖例，再找下圖唯一的家務線。分開讀兩把刻度。"]
];
export const phrases = [
 ["The charts below show", "The two line charts illustrate", "這兩張折線圖說明", "用 two 點明圖表數量，主語是複數，接 illustrate。"],
 ["ownership of electrical appliances", "the proportion of households", "住戶比例", "先指出分母是住戶，再接 owning three electrical appliances。"],
 ["amount of time spent doing housework", "the average time spent on housework", "平均家務時間", "補上 each week，保留家務時數的量度周期。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "普及程度", "哪些電器在期末已接近普及？", "先比較三項的首尾差值，再查期末有多少項到達百分之百。",
  "d012:05 r012:5", "t012:0-5", "三項的期末比例都較高。雪櫃與吸塵機最終同在頂線。", "r012:345", "雪櫃在 1980 年已達頂線，吸塵機到 2000 年才追上。",
  "almost universal", "先寫三項的共同方向，再用 with 帶出接近普及的兩項。", "with refrigerators"
 ],
 [
  "另一種量度", "下圖的首尾變化有多大？", "固定同一對年份，分開讀取擁有率和家務時數，再計算時數差。",
  "t*:05 d3:05", "t3:0-5", "每週由 50 小時減至十多小時，與擁有率的整體方向相反。", "d3:05", "圖上末點略高於 10，重繪估作 12。範文取整至 10，宜加 about。",
  "fell markedly", "用 Meanwhile 連接同期資料，保留 hours，估讀終點時加 about。", "from 50 hours"
 ],
 [
  "初始差異", "起初哪種電器最常見？", "固定上圖第一年，按三個點的高度排序，特別留意接近零的點。",
  "r012:0", "t012:0", "洗衣機約 40%，吸塵機約 30%，雪櫃只有極少住戶擁有。", "g02:0", "洗衣機比吸塵機高約 10 個百分點。靠近零的讀數只宜寫近乎沒有。",
  "the most common", "用最高級寫首位，compared with 引出其餘兩項。", "compared with 30%"
 ],
 [
  "最快普及", "哪一項最先升至頂線？", "比較三項截至 1980 年的增幅，再逐年核對最早達到頂線的一項。",
  "d012:03 r012:0-3", "t1:0123", "雪櫃從近乎零升到約 55%，再升至 90%，1980 年達到 100%。", "s1:0-3", "早期上升最快，最後二十年只需再升約 10 個百分點便到頂。",
  "the sharpest growth", "用最高級交代選材原因，接 rising to 逐步列出中途數值。", "rising to about"
 ],
 [
  "第二條頂線", "另一項普及的電器怎樣到達頂線？", "找出第二條達到 100% 的線，逐段比較它的升幅。",
  "r012:34 s2:0-4", "t2:0-5", "吸塵機先由三成升至七成，其後在 2000 年達到百分之百。", "s2:0-4", "前三段各增約 20 個百分點，最後一段再增約 10 點。",
  "more steadily", "用 more steadily 比較增長節奏，再以 by 交代最遲達標的年份。", "and reaching"
 ],
 [
  "檢查例外", "哪條電器線中途曾經下跌？", "在三條線逐段查找負差值，再核對回落前後的讀數。",
  "s0:0-5 s1:0-5 s2:0-5", "t0:0-5", "只有洗衣機從 1960 年的約 70% 回落至 1980 年的約 65%。", "d0:23 d0:35", "先少約 5 個百分點，再回升約 10 點，期末仍低於另外兩項。",
  "dipped", "用 By contrast 切換至例外，以 dipped 和 recovered 成對寫出轉折。", "dipped to"
 ],
 [
  "對齊兩圖", "兩幅圖的整體方向一致嗎？", "用同一條年份線讀兩幅圖，按各自的單位比較首尾方向。",
  "d0123:05", "t*:0-5", "三種電器的擁有率都上升，同期每週家務時數減少。", "t*:05", "兩圖可支持同期反向變動。單靠這兩幅圖無法確立因果。",
  "an opposite pattern", "用 The second chart 說明轉圖，以 opposite 銜接上段方向。"
 ],
 [
  "前段減幅", "家務時間在哪段減得最快？", "在下圖計算每段減少多少小時，找出相鄰且減幅最大的兩段。",
  "s3:0-5", "t3:012", "每週家務時數從 50 降至 35，再減到 20。", "d3:01 d3:12", "兩個二十年都減少約 15 小時，適合合併描述。",
  "fell further", "先用 from 和 to 交代第一段，再用 further 說明方向延續。", "then fell"
 ],
 [
  "後段減幅", "後段哪一段完全持平？", "從減幅開始收窄的年份往後，查找連續兩點高度相同的時段。",
  "s3:2-5", "t3:2345", "1980 及 2000 年都約為 15 小時，之後才再略降。", "d3:02 d3:25", "前四十年少約 30 小時，後近六十年合共只少約 8 至 10 小時。",
  "Thereafter", "用 Thereafter 接續 1960 年，合寫兩個持平年份，再交代約數終點。", "before dropping"
 ],
];
