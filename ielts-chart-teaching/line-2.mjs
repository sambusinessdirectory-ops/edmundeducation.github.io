// T1-010 · Writing Practice / model-essay-2-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph compares the percentage of people living in cities in the Philippines, Malaysia, Thailand and Indonesia from 1970 to 2020, with forecasts to 2040.", "這張折線圖比較了 1970 年至 2020 年間菲律賓、馬來西亞、泰國和印尼城市人口所佔百分比，並附有到 2040 年的預測。"]
 ],
 [
  ["Overall, all four countries became more urbanised.", "整體而言，四個國家的城市化程度都提高了。"],
  ["Malaysia became and is expected to remain the clear leader, while Indonesia climbed sharply from the lowest position to second place.", "馬來西亞已成為明顯領先者，並預計會保持這個位置；與此同時，印尼則從最低位置大幅上升至第二位。"],
  ["By contrast, the Philippines fluctuated, and Thailand grew more slowly, becoming the least urbanised country from 2010 onwards.", "相比之下，菲律賓的數據有所波動，而泰國增長較慢，從 2010 年起成為城市化比例最低的國家。"]
 ],
 [
  ["In 1970, the Philippines led slightly, at just over 30%, compared with about 30% in Malaysia.", "在 1970 年，菲律賓以略高於 30% 的城市人口比例小幅領先，而馬來西亞約為 30%。"],
  ["The Philippine figure reached nearly 50% in 1990, then declined to just above 40% in 2010, before recovering to roughly 46% in 2020; it is projected to rise to about 56% by 2040.", "菲律賓的數據在 1990 年達到接近 50% ，之後在 2010 年下降至略高於 40% ，再於2020 年回升至約 46% ；預計到 2040 年將升至約 56% 。"],
  ["Malaysia, however, climbed steadily from around 30% to 60% between 1970 and 2000, and is forecast to exceed 80% by the end.", "然而，馬來西亞從 1970 年的約 30% 穩步上升至 2000 年的 60% ，並預計在最後一年超過 80% 。"]
 ],
 [
  ["Indonesia began at only about 13%, but rose continuously, equalling the Philippines at around 43% in 2010 and reaching just over 50% in 2020.", "印尼的起點只有約 13% ，但其比例持續上升，在 2010 年以約 43% 追平菲律賓，並於 2020 年達到略高於 50% 。"],
  ["It should climb further to the mid-60s, whereas Thailand is expected to grow from just above 30% in 2020 to 50% in 2040.", "預計印尼會進一步升至 60 多 % 的中段，而泰國則預計會從 2020 年的略高於30% 升至 2040 年的 50% 。"]
 ]
];
export const labels = ["菲律賓", "馬來西亞", "泰國", "印尼"];
export const units = ["城市人口 %"];
export const scope = ["四個亞洲國家", "居於城市的人口比例", "1970–2020 年紀錄", "2030 及 2040 年預測"];
export const goals = ["分開實績及預測，再比較排名", "找出起初領先兩國的分歧", "比較另外兩國的追趕速度"];
export const refs = ["8–10", "11–18", "19–24", "25–28"];
export const transfer = "甲國由 30% 升至 45%，乙國由 15% 升至 35%。哪國終點較高？哪國增幅較大？";
export const answer = "甲國終點高 10 個百分點。乙國增加 20 個百分點，比甲國多增 5 個百分點。";
export const intro = [
 ["四條線代表哪些國家？", "按圖例辨認四國。每條線的分母都是該國的總人口。"],
 ["哪些年份屬於預測？", "沿時間軸讀到 2020 年。最後兩點是預測，寫作時加入 is projected to。"],
 ["怎樣比較城市人口比例？", "鎖定同一年，比較四點高度。兩個百分比相減，差距用百分點表示。"]
];
export const phrases = [
 ["The graph below gives information about", "The line graph compares", "這張折線圖比較", "用 compares 帶出四國共用的量度項目。"],
 ["the percentage of the population", "the percentage of people", "人口比例", "接上 living in cities，限定哪些人計入分子。"],
 ["with predictions for 2030 and 2040", "with forecasts to 2040", "並附有至 2040 年的預測", "先交代實績截至 2020 年，再用 with forecasts to 寫預測終點。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "共同方向", "實績期內四國有何共通點？", "逐國用 2020 年減去 1970 年，檢查四個差值的正負。",
  "d*:05", "t*:05", "四國在 2020 年的城市人口比例都高於起點。", "s0:2-5", "菲律賓中途曾回落。整體上升容許個別時段下跌。",
  "all four countries", "四個差值都為正，才用 all four countries 概括全組。"
 ],
 [
  "領先與追趕", "誰在後期領先？哪國從末位追上來？", "按起點及最後實績排位，再分開核對兩次預測。",
  "r*:0567", "t13:0-7", "馬來西亞後期一直領先。印尼由第四升至第二。", "r*:05 g13:567", "印尼在 2020 年已排第二，兩個預測年份仍低於馬來西亞。",
  "is expected to remain", "用 became 交代已發生的轉變，再用 is expected to remain 表達預期。", "while Indonesia"
 ],
 [
  "回落與慢升", "餘下兩國的上升路徑有何分別？", "排除後期首兩位，逐段檢查餘下兩條線的升跌和末位。",
  "s0:0-5 s2:0-5", "r*:4-7", "2010 年起，泰國在每個觀察點和預測點都最低。", "d0:24 d2:24", "1990 至 2010 年，菲律賓回落，泰國只略升。",
  "from 2010 onwards", "用 fluctuated 描述反覆變化，接 from 2010 onwards 限定末位的起點。", "and Thailand"
 ],
 [
  "起點差距", "首年哪兩國的比例最高？", "先排四國的起點，再量度第一和第二之間的差距。",
  "r*:0", "t01:0", "菲律賓略高於 30%，馬來西亞約為 30%。", "g01:0", "相差約 2 個百分點，適合描述為輕微領先。",
  "led slightly", "用 slightly 修飾領先幅度，just over 表示稍高於刻度。", "compared with about"
 ],
 [
  "回落及預測", "最初領先的一國在哪兩處轉向？", "找出首年最高點，逐段檢查方向，將預測留到最後。",
  "r*:0 s0:0-5", "t0:24567", "菲律賓在 1990 年接近 50%，2010 年回落，再逐步上升。", "d0:24 d0:45 d0:57", "先跌約 6 個百分點，再回升約 3 點。最後一段約增 10 點屬預測。",
  "is projected to rise", "用 before recovering 連接兩個實績動作，轉到預測時改用 is projected to。", "it is projected"
 ],
 [
  "翻倍與門檻", "起點第二位何時達到約兩倍？", "核對首年第二位，找出最早接近起點兩倍的年份，再查預測值。",
  "r*:0 x1:01 x1:02 x1:03", "t1:0-7", "馬來西亞約由 30% 升到 60%，兩個預測值都超過 80%。", "x1:03 t1:567", "2000 年已達約兩倍。2040 年預測值約 83%，越過八成。",
  "is forecast to exceed", "用 from 和 to 配對兩個實績值，以 exceed 寫出預測跨過的門檻。", "and is forecast"
 ],
 [
  "追平與超越", "起點最低的一國何時追平對手？", "先確認末位，沿該線向右讀，查找與另一國高度相同的點。",
  "r*:0-5", "t03:345", "印尼在 2010 年與菲律賓同為約 43%，2020 年位置更高。", "g30:345", "差距由負變零再轉正，說明先追平、後超越。",
  "equalling", "用 equalling 加入追平的一刻，接 reaching 說明其後達到的水平。", "equalling the"
 ],
 [
  "預測終點", "起初最低的兩國將如何發展？", "按首年選出後兩國，再以最後實績為基準量度各自的預測升幅。",
  "r*:0 d32:57", "t32:567", "預計印尼升至約 64%，泰國由約 33% 升至 50%。", "g32:57", "兩國的預測差距由約 20 個百分點收窄至約 14 個百分點。",
  "whereas", "用 It 承接印尼，whereas 後點名泰國，兩邊都保留預測語氣。", "whereas Thailand"
 ],
];
