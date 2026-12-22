// T1-009 · Writing Practice / model-essay-1-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph illustrates the number of participants in five activities at a social centre in Melbourne, Australia, from 2000 to 2020.", "這張折線圖說明了澳洲墨爾本一所社交中心在 2000 年至 2020 年間五項活動的參加人數。"]
 ],
 [
  ["Overall, the film club remained the leading activity throughout, despite minor fluctuations.", "整體而言，電影俱樂部雖然有輕微波動，但在整個期間一直是參加人數最多的活動。"],
  ["Table tennis recorded by far the most dramatic growth and became second by 2020, whereas amateur dramatics declined after a brief rise and finished as the least popular option.", "乒乓球的增長幅度明顯最大，並在 2020 年成為第二受歡迎的活動；相反，業餘戲劇在短暫上升後下跌，最後成為最不受歡迎的選項。"]
 ],
 [
  ["In 2000, around 65 people attended the film club, compared with 36 for martial arts and 26 for amateur dramatics.", "在 2000 年，約有 65 人參加電影俱樂部，相比之下，武術約有 36 人，而業餘戲劇約有 26 人。"],
  ["The film club then dipped slightly to 60 in 2010 before recovering to about 66 at the end of the period.", "之後，電影俱樂部的人數在 2010 年小幅下降至 60 人，然後在期末回升至約 66人。"],
  ["Martial arts showed no clear long-term change: after falling to 32 in 2005, it rose to 38 in 2010 and ended close to its starting point, at roughly 36.", "武術沒有明顯的長期變化：它在 2005 年跌至 32 人後，於 2010 年升至 38 人，最後以約 36 人結束，接近起點水平。"]
 ],
 [
  ["The remaining activities changed more noticeably.", "其餘活動的變化則更加明顯。"],
  ["Table tennis increased only modestly from 16 to 20 participants between 2000 and 2010, but then climbed sharply to 35 in 2015 and approximately 54 in 2020.", "乒乓球在 2000 年至 2010 年間只從 16 人小幅增加至 20 人，但之後迅速上升，在2015 年達到 35 人，並在 2020 年達到約 54 人。"],
  ["Musical performances, which had no participants in the first two years shown, rose gradually to 18.", "音樂表演在圖中最初兩個年份沒有參加者，但之後逐漸上升至 18 人。"],
  ["By contrast, amateur dramatics fell from a peak of 28 in 2005 to just 6 by 2020.", "相比之下，業餘戲劇從 2005 年的峰值 28 人下降至 2020 年的僅 6 人。"]
 ]
];
export const labels = ["電影會", "武術", "業餘戲劇", "乒乓球", "音樂表演"];
export const units = ["人"];
export const scope = ["五項活動", "參加人數", "墨爾本一所社交中心", "2000–2020"];
export const goals = ["分辨長期首位與最大增幅", "對照兩項首尾接近的活動", "按轉折點拆解其餘三項"];
export const refs = ["8–9", "10–12", "13–14", "15–17"];
export const transfer = "假設某活動由 60 人增至 64 人，另一項由 12 人增至 50 人。哪項期末較多人？哪項增幅較大？";
export const answer = "第一項期末有 64 人。第二項增加 38 人，遠多於第一項的 4 人。";
export const intro = [
 ["圖中比較哪些活動？", "順着圖例辨認五條線。每個記號都代表同一所中心的一項活動。"],
 ["人數在哪些年份記錄？", "橫軸每隔五年記錄一次。順着直線讀同一年五個點的高度。"],
 ["縱軸怎樣量度參與情況？", "每格代表十人。點落在兩條刻度線之間時，用約數描述。"]
];
export const phrases = [
 ["The graph below gives information on", "The line graph illustrates", "這張折線圖說明", "指出圖的種類，用 illustrates 帶出量度項目。"],
 ["the numbers of participants", "the number of participants", "參加人數", "用單數 number 表達每項活動的人數。"],
 ["different activities", "five activities", "五項活動", "數清圖例的五項活動，補上地點和起訖年份。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "全期首位", "哪項活動每次都居首？", "逐年比較五個點，記下每一年的第一位，再查它本身的高低差。",
  "r*:0-4", "t0:0-4", "五次最高點都屬於電影會。中途回落，名次仍然不變。", "v0:0-4", "最高與最低只差約 6 人，足以說明波動輕微。",
  "throughout", "用 throughout 涵蓋五次紀錄，再用 despite 補充小幅波動。", "despite minor"
 ],
 [
  "增幅與末位", "哪項升得最多？哪項最後人數最少？", "先替每項計算期末減期初，再按最後一年的高度排位。",
  "d*:04 r*:4", "t32:0-4", "乒乓球先緩後急，戲劇在 2005 年後持續下滑。", "d3:04 d2:14 r*:4", "乒乓球淨增約 38 人，升至第二。戲劇從高位減少約 22 人，排最後。",
  "by far", "用 by far 加強最高級，再用 whereas 引出走勢相反的活動。", "whereas amateur"
 ],
 [
  "起點排名", "起初哪三項最多人參加？", "固定第一年，從最高點往下讀三項，再核對第四項。",
  "r*:0", "t012:0", "電影會約 64 至 65 人，武術約 36 人，戲劇約 26 人。", "g01:0 g12:0", "第一與第二相差約 28 人，第二與第三相差約 10 人。",
  "compared with", "先寫首位，讓 compared with 帶出其餘兩項，避免重複 attended。", "compared with 36"
 ],
 [
  "先跌後升", "首位活動在哪一年轉向？", "沿上一幕最高的一條線，逐段找由跌轉升的年份。",
  "s0:0-4", "t0:024", "2010 年降至約 60 人，之後連續兩段回升。", "d0:02 d0:24", "前半段約減 4 人，後半段約增 6 人，期末稍高於起點。",
  "before recovering", "用 dipped slightly 寫小跌，接 before recovering to 交代回升後的水平。", "before recovering"
 ],
 [
  "波動與淨變化", "起初排第二的活動有長期升勢嗎？", "先確認起點次序，再逐段核對升跌，最後比較首尾。",
  "r*:0 s1:0-4", "t1:0124", "武術先跌至 32 人，再升至 38 人，期末回到約 36 人。", "v1:0-4 d1:04", "中途相差約 6 人，首尾卻幾乎相同。",
  "no clear long-term change", "先交代長期走勢，再列出中間的低點和高點作證。", "after falling"
 ],
 [
  "段落分組", "餘下三項可以怎樣歸為一組？", "算出五項的首尾差值，忽略正負號比較變動幅度。",
  "d*:04", "t234:04", "戲劇下降，乒乓球和音樂表演上升。三者的變幅都較大。", "d0:04 d1:04 d2:04 d3:04 d4:04", "前兩項首尾只差約 0 至 2 人，餘下三項則相差約 18 至 38 人。",
  "more noticeably", "用 remaining 承接上一段，再用 more noticeably 預告這組的共同點。"
 ],
 [
  "增長速度", "升幅最大的一項何時加快？", "找出淨增最多的一項，再以十年為一段比較增幅。",
  "d*:04 d3:02 d3:24", "t3:0-4", "前十年約由 16 人增至 20 人，後十年升至約 54 人。", "s3:234", "後兩段各增約 15 人和 19 人，兩段都比前十年增得快。",
  "climbed sharply", "用 only modestly 寫前段，再用 but then 帶出急升。", "but then climbed"
 ],
 [
  "零起點", "哪條線連續兩次落在零線？", "核對頭兩個年份所有活動，再沿符合條件的線向右讀。",
  "r*:01", "t4:0-4", "音樂表演頭兩次都是零，2010 年首次錄得正數。", "s4:234", "人數由 12 人逐步增至 18 人。零起點適合用人數交代變化。",
  "which had no participants", "用 which 插入早期紀錄，把 rose gradually 留作主句動作。", "rose gradually"
 ],
 [
  "高峰至低點", "哪項先升後跌至最後一位？", "按末年找出最低一項，往前找高峰，再逐段核對方向。",
  "r*:4 v2:0-4", "t2:0-4", "戲劇在 2005 年達到約 28 人，隨後三段都下跌。", "d2:14", "由高峰到期末約少了 22 人，終點只剩 6 人。",
  "from a peak of", "用 By contrast 承接前兩項的升幅，再用 from 和 to 標示高峰和終點。"
 ],
];
