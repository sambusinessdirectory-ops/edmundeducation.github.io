// T1-007 · Writing Practice / model-essay-7-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The two bar charts compare the destinations of UK graduates and postgraduates who left college in 2008 but did not enter full-time employment.",
   "這兩張柱狀圖比較了 2008 年英國大學畢業生和研究生離開學院後，在沒有進入全職工作的情況下所選擇的去向。"
  ]
 ],
 [
  [
   "Overall, further study was the most common route for both groups, whereas voluntary work attracted the fewest students.",
   "整體而言，繼續深造是兩組學生最常見的去向，而從事志願工作的人數最少。"
  ],
  [
   "Although the graduate figures were much higher in every category, the overall pattern was broadly similar.",
   "雖然大學畢業生在每一個類別中人數都遠高於研究生，但整體模式大致相似。"
  ]
 ],
 [
  [
   "Among graduates, almost 30,000 continued their education, making further study the clear leading destination.",
   "在大學畢業生中，接近 30,000 人繼續學業，使繼續深造成為明顯最多人選擇的去向。"
  ],
  [
   "Part-time work came next, at 17,735, only slightly ahead of unemployment, which stood at 16,235.",
   "兼職工作位居第二，有 17,735 人，只比失業人數 16,235 略高。"
  ],
  [
   "By contrast, just 3,500 graduates chose voluntary work, less than a quarter of the number without a job and far below the total in further study.",
   "相比之下，只有 3,500 名畢業生選擇志願工作，這還不到失業人數的四分之一，也遠低於繼續深造的人數。"
  ]
 ],
 [
  [
   "The same order was evident among postgraduates, though the numbers were smaller.",
   "研究生中也呈現相同的排序，不過人數較少。"
  ],
  [
   "Further study again ranked first, with 2,725 students, but it was only narrowly higher than part-time work, at 2,535.",
   "繼續深造再次排名第一，有 2,725 人，但它只略高於兼職工作的 2,535 人。"
  ],
  [
   "Unemployment involved 1,625 postgraduates, while voluntary work remained the least common option, at 345.",
   "失業的研究生人數為 1,625 ，而志願工作仍然是最不常見的選項，只有 345 人。"
  ],
  [
   "Across all four destinations, graduates outnumbered postgraduates substantially, especially in further study, where the difference exceeded 26,000.",
   "在四個去向中，大學畢業生的人數都明顯多於研究生，尤其是在繼續深造方面，兩者差距超過 26,000 人。"
  ]
 ]
];
// Curated from Model Essay 7 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "人數 · 英國 2008 年", "group": "去向", "ticks": 6, "percent": false, "labels": ["兼職", "義務工作", "繼續升學", "失業"], "keys": ["大學畢業生", "研究生"]};
export const intro = [["兩幅圖分別統計誰？", "先讀兩個圖名。兩組均為 2008 年離校、沒有從事全職工作的學生。"], ["兩組有哪些共同去向？", "依次核對兼職、義務工作、繼續升學和失業。以去向名稱配對。"], ["兩幅圖的刻度如何讀？", "原圖上限分別為 30,000 和 3,000。跨組時要讀人數。窄屏小橫條統一以 30,000 為上限。"], [["比較對象", "UK graduates and postgraduates"], ["條件", "excluding full-time work"], ["項目", "four destinations"], ["年份", "2008"]], [["The charts below show", "The two bar charts compare", "兩幅柱狀圖比較", "如何寫出圖表數量？", "先數圖，再用複數主語配合 compare。"], ["what students did", "the destinations of UK graduates and postgraduates", "英國大學畢業生和研究生的去向", "怎樣概括離校後的活動？", "用 destinations 概括四個去向，接 of 指明兩組人。"], ["did not go into full-time work", "did not enter full-time employment", "沒有從事全職工作", "如何保留統計範圍？", "用 enter full-time employment 改寫原題，保留 did not 的限制。"]], "用 who 連接離校年份和排除條件，以免涵蓋所有畢業生。", "8–10"];
export const decisions = [
 {"mode": "S", "pages": "11–12", "name": "首尾名次", "question": "兩組的第一位和最後一位是否相同？", "rule": "在各自的圖內把四項按人數排序，然後配對兩組首位和末位的名稱。", "operation": "across", "action": "逐欄找第一和第四位，先核對名稱，再讀實際人數。", "selection": "1* 2*", "observation": "兩組都以繼續升學居首，義務工作排最後。", "cells": "20 21", "fact": "兩組首位相同　·　人數不同", "why": "首位比較的是名次，所以可共用一個最高級。兩組的實際人數仍要分開。", "accent": "for both groups", "writing": "用 for both groups 概括共通點，再以 whereas 對照末位。", "link": "whereas voluntary", "detailTitle": "同一名次代表相同人數嗎？", "targets": ["detail", "plot"], "guide": {"rows": [1, 2]}},
 {"mode": "S", "pages": "13–14", "name": "數量與名次", "question": "名次相同，人數也相近嗎？", "rule": "按同一去向把兩組人數相減。分開檢查每項人數和整體排序。", "operation": "gap", "action": "看四個差值的方向，再逐欄讀人數由多至少的次序。", "selection": "**", "observation": "四個差值都為正，兩組的四個去向排名卻完全一致。", "cells": "00 01", "fact": "17,735 ＞ 2,535　·　同排第二", "why": "把兼職放回共同刻度，可見相同名次也可以有很大人數差距。", "accent": "broadly similar", "writing": "Although 先交代數量差距，主句用 pattern 指排名上的共通點。", "link": "the overall pattern", "detailTitle": "同排第二，人數相差多少？", "targets": ["audit", "plot"], "guide": {"rows": [0]}},
 {"mode": "S", "pages": "15–16", "name": "畢業生首位", "question": "畢業生首位接近哪個整數？", "rule": "先讀第一幅圖，把最高人數與最近的整萬數比較。", "operation": "across", "action": "只看大學畢業生一欄。找最高值，再讀第二位核對領先幅度。", "selection": "20 00", "observation": "繼續升學有 29,665 人，比兼職多逾一萬人。", "cells": "20 00", "fact": "30,000 − 29,665 = 335", "why": "第一位只差 335 人便達三萬，且明顯高於第二位。", "accent": "almost 30,000", "writing": "almost 說明尚未到三萬，making 引出排名。", "link": "making further", "detailTitle": "首位還差多少人便達三萬？"},
 {"mode": "S", "pages": "17", "name": "中間兩項", "question": "第二和第三位有多接近？", "rule": "按畢業生人數排四項，取中間兩項相減，再跟首兩名的差距比較。", "operation": "across", "action": "找到第二和第三位，檢查哪項人數較多。", "selection": "00 30", "observation": "17,735 人兼職，16,235 人失業，兩項僅差 1,500 人。", "cells": "00 30", "fact": "17,735 − 16,235 = 1,500", "why": "首兩名相差 11,930 人。相比之下，中間兩項接近得多。", "accent": "only slightly ahead", "writing": "用 came next 交代名次，再用 only slightly ahead 限定領先幅度。", "link": "only slightly", "detailTitle": "用首兩名的差距作參照"},
 {"mode": "S", "pages": "18", "name": "最低項的比例", "question": "末位人數及得上第三位的四分之一嗎？", "rule": "找出末兩位，將較小的一項乘四，跟第三位比較。", "operation": "across", "action": "在畢業生一欄找第三和第四位，記下兩個人數。", "selection": "10 30", "observation": "義務工作有 3,500 人，失業有 16,235 人。", "cells": "10 30", "fact": "3,500 × 4 = 14,000 ＜ 16,235", "why": "四倍仍然較小，所以義務工作的人數不足失業人數的四分之一。", "accent": "less than a quarter", "writing": "寫出比較基準 the number without a job，讓讀者知道四分之一指誰。", "link": "less than", "detailTitle": "把最少的人數乘四"},
 {"mode": "S", "pages": "19", "name": "研究生的排序", "question": "研究生四個名次也一樣嗎？", "rule": "分別寫出兩圖的完整次序，除首尾外也檢查中間兩項。", "operation": "across", "action": "逐行核對兩欄的名次，看看是否有任何一項換位。", "selection": "**", "observation": "四個去向的排名相同。逐行看人數，研究生每一項都少於大學畢業生。", "cells": "21 01 31 11", "fact": "2,725 ＞ 2,535 ＞ 1,625 ＞ 345", "why": "四個位置全部吻合，便可以在新一段承接上段的排序。", "accent": "The same order", "writing": "用 The same order 指回上段的名次，though 保留人數差別。", "link": "though the numbers", "detailTitle": "依次核對四個去向", "targets": ["detail", "plot"], "guide": {"rows": [2, 0]}},
 {"mode": "S", "pages": "20", "name": "研究生首兩名", "question": "研究生的首位領先多少？", "rule": "按研究生人數找首兩位，算出差值，再與第一名的人數比較。", "operation": "across", "action": "看第二欄的第一、第二位。用較大的數減較小的數。", "selection": "21 01", "observation": "繼續升學有 2,725 人，兼職有 2,535 人，兩者相當接近。", "cells": "21 01", "fact": "2,725 − 2,535 = 190", "why": "差距約為第一位人數的 7%，比上一幅圖的首兩位接近得多。", "accent": "narrowly higher", "writing": "用 again 連接相同排名，再用 narrowly higher 寫這一次的小差距。", "link": "but it was", "detailTitle": "研究生首兩名相距多遠？"},
 {"mode": "S", "pages": "21", "name": "研究生末兩項", "question": "剩下兩項哪一項明顯較少？", "rule": "找出研究生第三和第四位，核對最低項是否與畢業生相同。", "operation": "across", "action": "先看第二欄末兩位，再沿第四位的一行比較兩欄名次。", "selection": "31 11", "observation": "失業有 1,625 人，義務工作只有 345 人，仍然排最後。", "cells": "31 11", "fact": "1,625 − 345 = 1,280", "why": "同樣排最後，便可以用 remained 把兩組的共通點連起來。", "accent": "the least common option", "writing": "用 while 對照兩項，末尾 at 345 補上人數。", "link": "while voluntary", "detailTitle": "比較末兩項的人數"},
 {"mode": "S", "pages": "22", "name": "跨圖差距", "question": "同一去向的人數差距在哪裏最大？", "rule": "在每個去向用畢業生人數減研究生人數，再比較四個差值。", "operation": "gap", "action": "找最大正差值，回到同一行核對兩個原數。", "selection": "2*", "observation": "繼續升學相差 26,940 人，多於其餘三項的差距。", "cells": "20 21", "fact": "29,665 − 2,725 = 26,940", "why": "26,940 高於 26,000。可以用整千作門檻，交代差距超過多少人。", "accent": "exceeded 26,000", "writing": "用 especially 引出最大差距，再用 where 交代計算結果。", "link": "especially in", "detailTitle": "差距超過哪個整千數？", "targets": ["audit", "detail"], "guide": {"rows": [2]}}
];
export const review = [["保留排除全職工作的條件。", "把排序和實際人數分開比較。", "找第一幅圖的差距。", "做好同一去向的跨組配對。"], "甲圖上限為 20,000，乙圖上限為 2,000。兩柱都達到各自刻度的一半，人數相同嗎？", "分別為 10,000 和 1,000。甲是乙的十倍。要先核對刻度，再比較人數。"];
