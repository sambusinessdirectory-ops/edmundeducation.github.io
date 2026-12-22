// T1-014 · Writing Practice / model-essay-6-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph illustrates tourist numbers on a Caribbean island between 2010 and 2017, separating visitors who stayed on cruise ships from those accommodated on the island.", "這張折線圖說明了 2010 年至 2017 年間前往某個加勒比海島嶼的遊客人數，並區分了住在遊輪上的遊客和住在島上的遊客。"]
 ],
 [
  ["Overall, total arrivals rose substantially, more than tripling across the period.", "整體而言，總到訪人數大幅上升，期末達到期初的三倍以上。"],
  ["Island-based tourists were the larger group at first, but cruise passengers grew much faster and had become the leading category by 2017.", "起初，住在島上的遊客是較大的群體，但遊輪遊客增長得更快，並在 2017 年成為主要類別。"]
 ],
 [
  ["In 2010, the island attracted 1 million visitors, about three quarters of whom stayed on the island.", "2010 年，該島吸引了 100 萬名遊客，其中約四分之三住在島上。"],
  ["This total rose steadily to 2 million in 2013, when island-based tourists reached 1.5 million.", "到 2013 年，總遊客人數穩步上升至 200 萬，而當時住在島上的遊客達到 150 萬。"],
  ["Over the same early period, the cruise-ship figure moved unevenly, increasing from 250,000 to 500,000 in 2011 before falling back to 250,000 in 2012.", "在同一前期階段，遊輪遊客人數變化不太穩定，先從 25 萬上升至 2011 年的 50萬，然後在 2012 年回落至 25 萬。"]
 ],
 [
  ["From 2014 onwards, cruise passengers became the main driver of growth.", "從 2014 年起，遊輪遊客成為推動增長的主要因素。"],
  ["Their number climbed from 1 million in 2014 to 1.5 million in 2016, overtaking the island-based group, before reaching 2 million in 2017.", "其人數從 2014 年的 100 萬上升至 2016 年的 150 萬，超過了住在島上的遊客，並在 2017 年達到 200 萬。"],
  ["By contrast, tourists staying on the island remained close to 1.5 million after 2013, except for a slight fall in 2016.", "相比之下， 2013 年之後，住在島上的遊客人數大致維持在接近 150 萬的水平，只是在 2016 年略有下降。"],
  ["Consequently, total arrivals plateaued at around 2.75 million in 2015 and 2016, then rose sharply to 3.5 million.", "因此，總到訪人數在 2015 年和 2016 年停留在約 275 萬，隨後急升至 350 萬。"]
 ]
];
export const labels = ["郵輪住宿", "島上住宿", "總人數"];
export const units = ["百萬人"];
export const scope = ["加勒比海一個島嶼", "旅客總人數", "郵輪及島上住宿", "2010–2017"];
export const goals = ["分清總數、分項與排名互換", "拆解初期總數如何構成", "追查後期增幅和平台的來源"];
export const refs = ["8–10", "11–13", "14–17", "18–21"];
export const transfer = "若郵輪旅客由 1.5 增至 2 百萬，島上旅客由 1.5 減至 1 百萬，總數如何變化？";
export const answer = "兩組的增減互相抵銷。兩年的總數均為 300 萬人。";
export const intro = [
 ["三條線如何分工？", "按圖例分清兩種住宿和總數。總人數已包括兩個分項。"],
 ["每一個橫軸刻度代表多久？", "逐年對齊三個讀數，同一年兩個分項相加即可核對總數。"],
 ["如何換算人數？", "縱軸以百萬人為單位。0.5 代表 50 萬人，0.25 代表 25 萬人。"]
];
export const phrases = [
 ["The graph below shows", "The line graph illustrates", "這張折線圖說明", "用 illustrates 引出旅客數目。"],
 ["the number of tourists", "tourist numbers", "旅客人數", "把 tourists 用作修飾語時改用單數 tourist。"],
 ["a particular Caribbean island", "a Caribbean island", "加勒比海的一個島嶼", "保留地區和時段，用 separating 補上兩類住宿。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "總數倍數", "總人數期末是期初的多少倍？", "先用兩組住宿人數核對首尾總數，再用期末總數除以期初總數。",
  "a01:07 x2:07", "t2:0-7", "總人數由 100 萬增至 350 萬，中途曾持平。", "x2:07", "期末是起點的 3.5 倍，淨增加 250 萬人。",
  "more than tripling", "用 more than tripling 表示增至原來的三倍以上。", "more than tripling"
 ],
 [
  "名次互換", "兩種住宿何時首次交換位置？", "只比較兩個分項，逐年查誰較多，再比兩組首尾增加的人數。",
  "r01:0-7 d01:07", "t01:4567", "2015 年島上旅客較多，2016 年首次錄得郵輪旅客較多。", "g01:567", "郵輪組由落後 25 萬人變成領先 25 萬人，最後領先 50 萬人。",
  "had become", "以 at first 交代初期，以 had become 配合 by 2017 寫出已完成的轉變。", "but cruise"
 ],
 [
  "期初佔比", "首年較大的一組佔總數多少？", "在兩個住宿分項排位，再把較大的一項除以同年的總數。",
  "r01:0 a01:0", "t*:0", "2010 年島上住宿約 75 萬人，全島共 100 萬旅客。", "p12:0", "75 萬除以 100 萬等於 75%，即四分之三。",
  "three quarters", "用 of whom 把分項連回先前提到的 100 萬旅客。", "about three"
 ],
 [
  "首次翻倍", "總人數首次翻倍時兩組各有多少人？", "逐年以首年的總數為基準，找到首個兩倍的讀數。",
  "x2:01 x2:02 x2:03", "t2:0-3", "總人數連續三年上升，到 2013 年達 200 萬。", "a01:3", "郵輪旅客 50 萬人加上島上旅客 150 萬人，合共 200 萬人。",
  "when", "用 when 把同一年島上住宿的人數連到總數。", "when island-based"
 ],
 [
  "分項起伏", "總數上升時，哪個分項曾回落？", "逐段檢查前幾年的兩個分項，找出由升轉跌的一條線。",
  "s0:0-3 s1:0-3", "t0:012", "郵輪旅客由 25 萬人增至 50 萬人，再回落到 25 萬人。", "d0:01 d0:12", "兩次變動幅度相同，方向相反。",
  "moved unevenly", "用 moved unevenly 概括反覆變化，再用 before 交代回落。", "before falling"
 ],
 [
  "找出增長來源", "後期的淨增長主要來自哪一組？", "從總數首次翻倍後的下一年起，分別比較兩組和總數的首尾差。",
  "d012:47", "t01:4-7", "2014 至 2017 年，郵輪旅客增加 100 萬人，島上旅客首尾持平。", "a01:47 d2:47", "總數多了 100 萬人，與郵輪組的淨增幅吻合。",
  "the main driver of growth", "用 From 2014 onwards 限定時段，再點出淨增長的主要來源。"
 ],
 [
  "超越的證據", "增長較快的一組何時取得領先？", "從 2014 年起逐年相減，找到差值首次由負轉正的觀察點。",
  "g01:4-7", "t01:4567", "郵輪旅客從 100 萬人上升，到 2016 年以 150 萬人領先。", "g01:56 t0:67", "2015 年仍落後，2016 年已領先。2017 年再增至 200 萬人。",
  "overtaking", "用 overtaking 補充名次變動，再接 before reaching 寫出終點。", "overtaking the"
 ],
 [
  "平台中的例外", "另一組在哪一年偏離原來水平？", "以 2013 年島上住宿數目作基準，沿線查找不在同一高度的點。",
  "s1:3-7", "t1:3-7", "2013 至 2017 年有四個點在 150 萬人附近。", "d1:56 d1:67", "2016 年少了 25 萬人，翌年恢復，只有一年偏離。",
  "except for", "用 remained close to 概括主線，接 except for 補充短暫的回落。", "except for"
 ],
 [
  "抵銷與平台", "總數為何會連續兩年相同？", "先找總數持平的相鄰兩年，再檢查兩個分項各自的變化。",
  "s2:0-7 d01:56", "a01:567", "郵輪組多 25 萬人，島上組少 25 萬人。兩年的總數都是 275 萬人。", "d2:56 d2:67", "增減互相抵銷，總數持平。最後一年再多 75 萬人。",
  "plateaued", "用 plateaued at 連寫兩個年份，再用 then rose sharply 標出轉折。", "then rose sharply"
 ],
];
