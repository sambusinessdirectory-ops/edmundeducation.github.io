// T1-007 · Writing Practice / model-essay-7-ielts-task1-bar-charts
export const paragraphs = [
 [
  ["The two bar charts compare the destinations of UK graduates and postgraduates who left college in 2008 but did not enter full-time employment.","這兩張柱狀圖比較了 2008 年英國大學畢業生和研究生離開學院後，在沒有進入全職工作的情況下所選擇的去向。"]
 ],
 [
  ["Overall, further study was the most common route for both groups, whereas voluntary work attracted the fewest students.","整體而言，繼續深造是兩組學生最常見的去向，而從事志願工作的人數最少。"],
  ["Although the graduate figures were much higher in every category, the overall pattern was broadly similar.","雖然大學畢業生在每一個類別中人數都遠高於研究生，但整體模式大致相似。"]
 ],
 [
  ["Among graduates, almost 30,000 continued their education, making further study the clear leading destination.","在大學畢業生中，接近 30,000 人繼續學業，使繼續深造成為明顯最多人選擇的去向。"],
  ["Part-time work came next, at 17,735, only slightly ahead of unemployment, which stood at 16,235.","兼職工作位居第二，有 17,735 人，只比失業人數 16,235 略高。"],
  ["By contrast, just 3,500 graduates chose voluntary work, less than a quarter of the number without a job and far below the total in further study.","相比之下，只有 3,500 名畢業生選擇志願工作，這還不到失業人數的四分之一，也遠低於繼續深造的人數。"]
 ],
 [
  ["The same order was evident among postgraduates, though the numbers were smaller.","研究生中也呈現相同的排序，不過人數較少。"],
  ["Further study again ranked first, with 2,725 students, but it was only narrowly higher than part-time work, at 2,535.","繼續深造再次排名第一，有 2,725 人，但它只略高於兼職工作的 2,535 人。"],
  ["Unemployment involved 1,625 postgraduates, while voluntary work remained the least common option, at 345.","失業的研究生人數為 1,625 ，而志願工作仍然是最不常見的選項，只有 345 人。"],
  ["Across all four destinations, graduates outnumbered postgraduates substantially, especially in further study, where the difference exceeded 26,000.","在四個去向中，大學畢業生的人數都明顯多於研究生，尤其是在繼續深造方面，兩者差距超過 26,000 人。"]
 ]
];
// Curated from Model Essay 7 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "人數 · 英國 2008 年", "group": "去向", "ticks": 6, "percent": false, "labels": ["兼職", "義務工作", "繼續升學", "失業"], "keys": ["大學畢業生", "研究生"]};
export const intro = [
 ["兩幅圖分別統計誰？","先讀兩個圖名。兩組均為 2008 年離校、沒有從事全職工作的學生。"],
 ["兩組有哪些共同去向？","依次核對兼職、義務工作、繼續升學和失業。以去向名稱配對。"],
 ["兩幅圖的刻度如何讀？","原圖上限分別為 30,000 和 3,000。跨組時要讀人數。窄屏小橫條統一以 30,000 為上限。"],
 [["比較對象","UK graduates and postgraduates"],["條件","excluding full-time work"],["項目","four destinations"],["年份","2008"]],
 [["The charts below show","The two bar charts compare","兩幅柱狀圖比較","如何寫出圖表數量？","先數圖，再用複數主語配合 compare。"],["what students did","the destinations of UK graduates and postgraduates","英國大學畢業生和研究生的去向","怎樣概括離校後的活動？","用 destinations 概括四個去向，接 of 指明兩組人。"],["did not go into full-time work","did not enter full-time employment","沒有從事全職工作","如何保留統計範圍？","用 enter full-time employment 改寫原題，保留 did not 的限制。"]],
 "用 who 連接離校年份和排除條件，以免涵蓋所有畢業生。",
 "8–10"
];
export const objectives="先比較名次，再核對實際人數|按去向整理大學畢業生的人數|核對研究生的排序和人數差距";
export const decisions=[
 [
  "11–12","S","首尾名次","兩組的第一位和最後一位是否相同？","在各自的圖內把四項按人數排序，然後配對兩組首位和末位的名稱。",
  "across","逐欄找第一和第四位，先核對名稱，再讀實際人數。","1* 2*","兩組都以繼續升學居首，義務工作排最後。",
  "20 21","兩組首位相同　·　人數不同","首位比較的是名次，所以可共用一個最高級。兩組的實際人數仍要分開。",
  "for both groups","用 for both groups 概括共通點，再以 whereas 對照末位。","同一名次代表相同人數嗎？",{"link":"whereas voluntary","targets":["detail","plot"],"guide":{"rows":[1,2]}},
  "*0,*1|20 10/大學畢業生　找第一和第四位|21 11/研究生　找第一和第四位|2* 1*/兩組都以升學居首，義務工作居末"
 ],
 [
  "13–14","S","數量與名次","名次相同，人數也相近嗎？","按同一去向把兩組人數相減。分開檢查每項人數和整體排序。",
  "gap","看四個差值的方向，再逐欄讀人數由多至少的次序。","**","四個差值都為正，兩組的四個去向排名卻完全一致。",
  "00 01","17,735 ＞ 2,535　·　同排第二","把兼職放回共同刻度，可見相同名次也可以有很大人數差距。",
  "broadly similar","Although 先交代數量差距，主句用 pattern 指排名上的共通點。","同排第二，人數相差多少？",{"link":"the overall pattern","targets":["audit","plot"],"guide":{"rows":[0]}},
  "0*,1*,2*,3*|*2/四個差值都大於零|*0/大學畢業生　升學、兼職、失業、義務工作|*1/研究生的四個名次相同|00 01/同排第二　17,735 人與 2,535 人"
 ],
 [
  "15–16","S","畢業生首位","畢業生首位接近哪個整數？","先讀第一幅圖，把最高人數與最近的整萬數比較。",
  "across","只看大學畢業生一欄。找最高值，再讀第二位核對領先幅度。","20 00","繼續升學有 29,665 人，比兼職多逾一萬人。",
  "20 00","30,000 − 29,665 = 335","第一位只差 335 人便達三萬，且明顯高於第二位。",
  "almost 30,000","almost 說明尚未到三萬，making 引出排名。","首位還差多少人便達三萬？",{"link":"making further"},
  "*0|20/升學第一　29,665 人|00/兼職第二　17,735 人|20 00/首位領先 11,930 人"
 ],
 [
  "17","S","中間兩項","第二和第三位有多接近？","按畢業生人數排四項，取中間兩項相減，再跟首兩名的差距比較。",
  "across","找到第二和第三位，檢查哪項人數較多。","00 30","17,735 人兼職，16,235 人失業，兩項僅差 1,500 人。",
  "00 30","17,735 − 16,235 = 1,500","首兩名相差 11,930 人。相比之下，中間兩項接近得多。",
  "only slightly ahead","用 came next 交代名次，再用 only slightly ahead 限定領先幅度。","用首兩名的差距作參照",{"link":"only slightly"},
  "*0|00/第二　兼職 17,735 人|30/第三　失業 16,235 人|00 30/第二位比第三位多 1,500 人"
 ],
 [
  "18","S","最低項的比例","末位人數及得上第三位的四分之一嗎？","找出末兩位，將較小的一項乘四，跟第三位比較。",
  "across","在畢業生一欄找第三和第四位，記下兩個人數。","10 30","義務工作有 3,500 人，失業有 16,235 人。",
  "10 30","3,500 × 4 = 14,000 ＜ 16,235","四倍仍然較小，所以義務工作的人數不足失業人數的四分之一。",
  "less than a quarter","寫出比較基準 the number without a job，讓讀者知道四分之一指誰。","把最少的人數乘四",{"link":"less than"},
  "*0|30/第三　失業 16,235 人|10/第四　義務工作 3,500 人|10 30/3,500 × 4 = 14,000 ＜ 16,235"
 ],
 [
  "19","S","研究生的排序","研究生四個名次也一樣嗎？","分別寫出兩圖的完整次序，除首尾外也檢查中間兩項。",
  "across","逐行核對兩欄的名次，看看是否有任何一項換位。","**","四個去向的排名相同。逐行看人數，研究生每一項都少於大學畢業生。",
  "21 01 31 11","2,725 ＞ 2,535 ＞ 1,625 ＞ 345","四個位置全部吻合，便可以在新一段承接上段的排序。",
  "The same order","用 The same order 指回上段的名次，though 保留人數差別。","依次核對四個去向",{"link":"though the numbers","targets":["detail","plot"],"guide":{"rows":[2,0]}},
  "0*,1*,2*,3*|2*/兩組都以升學居首|0* 3*/兩組都是兼職第二、失業第三|1*/兩組都是義務工作第四|**/逐行對照，四個名次完全一致"
 ],
 [
  "20","S","研究生首兩名","研究生的首位領先多少？","按研究生人數找首兩位，算出差值，再與第一名的人數比較。",
  "across","看第二欄的第一、第二位。用較大的數減較小的數。","21 01","繼續升學有 2,725 人，兼職有 2,535 人，兩者相當接近。",
  "21 01","2,725 − 2,535 = 190","差距約為第一位人數的 7%，比上一幅圖的首兩位接近得多。",
  "narrowly higher","用 again 連接相同排名，再用 narrowly higher 寫這一次的小差距。","研究生首兩名相距多遠？",{"link":"but it was"},
  "*1|21/升學第一　2,725 人|01/兼職第二　2,535 人|21 01/首兩位只相差 190 人"
 ],
 [
  "21","S","研究生末兩項","剩下兩項哪一項明顯較少？","找出研究生第三和第四位，核對最低項是否與畢業生相同。",
  "across","先看第二欄末兩位，再沿第四位的一行比較兩欄名次。","31 11","失業有 1,625 人，義務工作只有 345 人，仍然排最後。",
  "31 11","1,625 − 345 = 1,280","同樣排最後，便可以用 remained 把兩組的共通點連起來。",
  "the least common option","用 while 對照兩項，末尾 at 345 補上人數。","比較末兩項的人數",{"link":"while voluntary"},
  "*1|31 11/研究生末兩位　1,625 人和 345 人|11/義務工作排第四|1*/沿同一行讀，兩組都排第四"
 ],
 [
  "22","S","跨圖差距","同一去向的人數差距在哪裏最大？","在每個去向用畢業生人數減研究生人數，再比較四個差值。",
  "gap","找最大正差值，回到同一行核對兩個原數。","2*","繼續升學相差 26,940 人，多於其餘三項的差距。",
  "20 21","29,665 − 2,725 = 26,940","26,940 高於 26,000。可以用整千作門檻，交代差距超過多少人。",
  "exceeded 26,000","用 especially 引出最大差距，再用 where 交代計算結果。","差距超過哪個整千數？",{"link":"especially in","targets":["audit","detail"],"guide":{"rows":[2]}},
  "0*,1*,2*,3*|*2/逐項比較兩組人數差距|22/最大差距在繼續升學|2*/29,665 − 2,725 = 26,940"
 ],
];
export const review = [["保留排除全職工作的條件。", "把排序和實際人數分開比較。", "找第一幅圖的差距。", "做好同一去向的跨組配對。"], "甲圖上限為 20,000，乙圖上限為 2,000。兩柱都達到各自刻度的一半，人數相同嗎？", "分別為 10,000 和 1,000。甲是乙的十倍。要先核對刻度，再比較人數。"];
