// T1-004 · Writing Practice / model-essay-4-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the percentages of households living in owner-occupied and rented accommodation in England and Wales between 1918 and 2011.",
   "這張柱狀圖比較了 1918 年至 2011 年間，英格蘭和威爾斯居住在自有住房和租住住房中的家庭比例。"
  ]
 ],
 [
  [
   "Overall, home ownership followed a clear upward trajectory for most of the period, whereas renting moved in the opposite direction.",
   "整體而言，在大部分期間，自有住房比例呈現明顯上升趨勢；相反，租住住房比例則朝相反方向變化。"
  ],
  [
   "The two categories were equal in 1971, after which ownership became dominant, although it slipped slightly in the final year.",
   "這兩個類別在 1971 年持平；其後，自有住房成為主導類別，儘管它在最後一年略有回落。"
  ]
 ],
 [
  [
   "In 1918, renting accounted for by far the larger share, at just under four fifths of households, while ownership stood at only about 22%.",
   "在 1918 年，租住住房佔明顯較大的比例，略低於五分之四；而自有住房比例僅約為 22% 。"
  ],
  [
   "By 1939 and 1953, the rental figure had fallen to around 68%, with owner-occupation rising to roughly 31–32%.",
   "到 1939 年和 1953 年，租住住房比例已下降至約 68% ，而自有住房比例則上升至約 31% 至 32% 。"
  ],
  [
   "The gap narrowed further in 1961, when about 42% of households owned their homes, compared with just under 60% that rented.",
   "到 1961 年，兩者之間的差距進一步收窄，當時約 42% 的家庭擁有自己的住房，而租住住房的比例則略低於 60% 。"
  ]
 ],
 [
  [
   "The turning point came in 1971, when both categories stood at exactly 50%.",
   "轉折點出現在 1971 年，當時兩個類別的比例均為 50% 。"
  ],
  [
   "Thereafter, ownership climbed to approximately 60% in 1981 and almost 70% in 2001, reaching its peak.",
   "此後，自有住房比例在 1981 年上升至約 60% ，並在 2001 年接近 70% ，達最高點。"
  ],
  [
   "By contrast, renting declined to just over 30% by 2001.",
   "相比之下，租住住房比例到 2001 年下降至略高於 30% 。"
  ],
  [
   "In 2011, however, the pattern changed modestly: ownership decreased to about 64%, while renting recovered to around 36%.",
   "然而，到 2011 年，這一模式出現了輕微變化：自有住房比例下降至約 64% ，而租住住房比例則回升至約 36% 。"
  ]
 ]
];
// Curated from Model Essay 4 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "英格蘭及威爾斯 · 家庭百分比", "group": "年份", "ticks": 9, "percent": true, "labels": ["1918", "1939", "1953", "1961", "1971", "1981", "1991", "2001", "2011"], "keys": ["自置居所", "租住居所"]};
export const intro = [["哪兩種住屋方式構成一組？", "每年各有兩柱。先用圖例配對自置與租住，再沿各年份核對同一顏色。"], ["年份之間相隔多久？", "先讀首尾年份，再讀中間的觀測年份。圖上等距排列，實際間隔各有不同。"], ["兩柱的百分比以誰為基數？", "每年都以英格蘭及威爾斯的家庭為基數。同一年的兩項合計約為 100%。"], [["地點", "England and Wales"], ["比較對象", "households"], ["住屋方式", "owned or rented accommodation"], ["時段", "1918–2011"]], [["The chart below shows", "The bar chart compares", "這幅柱狀圖比較", "如何指出兩類資料的關係？", "用 compares 提示讀者接下來會比較兩種住屋方式。"], ["the percentage of households", "the percentages of households", "各類家庭的百分比", "為甚麼用複數？", "兩種住屋方式各有一個比例，用 percentages 引出多組數據。"], ["owned accommodation", "owner-occupied accommodation", "業主自住的居所", "如何表明業主自住？", "用 owner-occupied 修飾 accommodation，保留居住者與業主的關係。"]], "把住屋方式放在 living in 後面，最後補上地點和時段。", "8–10"];
export const decisions = [
 {"mode": "D", "pages": "11–13", "name": "整段方向", "question": "兩類家庭的比例如何變化？", "rule": "先比較首尾，再逐段檢查同一類的升跌方向有沒有改變。", "operation": "steps", "action": "逐行對照兩欄正負號，留意持平的一段和最後一段。", "selection": "0* 7* 8*", "observation": "自置比例大致上升，租住比例大致下降。結尾的方向與早段不同。", "cells": "00 70 80", "fact": "約 23% → 69% → 64%", "why": "自置比例在末段回落。用限定詞保留整體方向和局部例外。", "accent": "for most of the period", "writing": "for most of the period 容許個別年份持平或逆轉。用 whereas 引出另一類。", "link": "whereas renting", "detailTitle": "自置比例何時開始回落？", "targets": ["detail", "plot"], "guide": {"rows": [7, 8]}},
 {"mode": "D", "pages": "14–15", "name": "領先位置", "question": "在哪一年兩類家庭的比例相同？", "rule": "逐年以自置減租住，找出零差距，再比較該年前後的正負號。", "operation": "gap", "action": "先定位零，再讀相鄰兩行。最後核對自置比例有沒有回落。", "selection": "3* 4* 5* 8*", "observation": "1971 年兩者各佔一半。其後的觀測年份自置比例較高。", "cells": "40 41", "fact": "50% − 50% = 0 個百分點", "why": "這一年可把正文分成前後兩段。末年自置比例回落，仍然領先。", "accent": "after which", "writing": "after which 接在 1971 後交代後續排名，although 補充末年回落。", "link": "after which", "detailTitle": "核對領先位置轉換的一年", "targets": ["detail", "plot"], "guide": {"rows": [4]}},
 {"mode": "S", "pages": "16", "name": "起點差距", "question": "起始年份哪一類領先？幅度有多大？", "rule": "在最早一年讀兩柱，把較高的一項與五分之四比較。", "operation": "distance", "action": "看第一行的差值。核對較高的一柱是否達到 80%。", "selection": "0*", "observation": "租住比例約 77%，比自置高逾五十個百分點。", "cells": "01 00", "fact": "約 77% ＜ 4/5", "why": "租住比例接近八成。自置約 22–23%，兩者相距很遠。", "accent": "by far", "writing": "by far 突出差距，just under 指出比例略低於八成。", "link": "while ownership", "detailTitle": "租住比例接近五分之四嗎？", "targets": ["detail", "plot"]},
 {"mode": "D", "pages": "17", "name": "相近年份", "question": "早段哪些年份可以合寫？", "rule": "從起點向後看，找出相鄰兩個觀測年份的兩組比例都相近的位置。", "operation": "steps", "action": "先找兩欄差值都接近零的一行，讀清這一行連接的兩年。", "selection": "1* 2*", "observation": "1939 和 1953 年的租住比例均約 68%，自置約 32%。", "cells": "11 21", "fact": "兩次讀數同為約 68%", "why": "兩個觀測點相近，可共用一組數值。圖中沒有列出期間每一年的資料。", "accent": "roughly 31–32%", "writing": "把兩個年份放在句首，再用 with 補上另一類家庭的比例。", "link": "with owner-occupation", "detailTitle": "比較早段兩年的租住比例", "targets": ["detail", "plot"]},
 {"mode": "D", "pages": "17", "name": "相等前的差距", "question": "接近平分之前，差距如何改變？", "rule": "找出差距為零之前的最後兩次讀數，分別計算較高值減較低值。", "operation": "distance", "action": "對照 1953 和 1961 兩行。兩組比例接近時，差值會縮小。", "selection": "2* 3*", "observation": "1961 年自置約 41–42%，租住略低於 60%。兩者比 1953 年更接近。", "cells": "30 31", "fact": "約 36 個百分點 → 約 18 個百分點", "why": "前一次差距已較起點小，這一次再縮小，適合補上 further。", "accent": "narrowed further", "writing": "用 gap 作主語，narrowed further 交代兩者的距離繼續縮小。", "detailTitle": "差距縮小了多少？"},
 {"mode": "S", "pages": "18", "name": "相等的一年", "question": "如何確認這一年的兩柱完全相同？", "rule": "找差值為零的一行，再對照兩根柱頂是否同時落在標示的刻度上。", "operation": "distance", "action": "先看差值，再回到原圖核對 50% 水平線。", "selection": "4*", "observation": "1971 年兩根柱頂同在 50% 線上。", "cells": "40 41", "fact": "50% ＋ 50% = 100%", "why": "同一刻度和相同柱高共同支持精確表達。", "accent": "exactly 50%", "writing": "用 both categories 作主語，exactly 限定共同的百分比。", "link": "when both", "detailTitle": "兩個比例如何組成整體？", "guide": {"rows": [4]}},
 {"mode": "D", "pages": "18", "name": "自置比例的高點", "question": "平分之後，哪一次自置比例最高？", "rule": "沿自置一欄比較平分後各年，找最大值並檢查其後一年。", "operation": "across", "action": "找到自置第一位，再看它與 70% 的差距和末年讀數。", "selection": "50 60 70 80", "observation": "自置由 1981 年約六成上升至 2001 年接近七成，之後回落。", "cells": "50 70 80", "fact": "60% → 約 69% → 64%", "why": "2001 年高於前後兩次讀數，也高於其餘各年，才可稱為高峰。", "accent": "reaching its peak", "writing": "用 almost 70% 交代高度，再用 reaching its peak 概括位置。", "detailTitle": "比較高點前後的自置比例", "guide": {"rows": [7]}},
 {"mode": "D", "pages": "19", "name": "租住比例的對照", "question": "自置比例最高時，另一類在甚麼位置？", "rule": "固定上一句找到的年份，讀另一欄，再檢查它在全期的名次。", "operation": "across", "action": "找出自置最高的一行，再看同一行租住是否最低。", "selection": "51 61 71", "observation": "2001 年租住比例約 31%，在全期最低，稍高於三成。", "cells": "51 71", "fact": "約 40% → 31%", "why": "終點在 30% 略上方，數值和方向都與自置形成對照。", "accent": "just over 30%", "writing": "用 By contrast 接回上一句。just over 表示數值稍高於整數基準。", "detailTitle": "租住比例離三成有多遠？"},
 {"mode": "D", "pages": "19", "name": "最後兩年", "question": "末年方向和名次同時改變嗎？", "rule": "先檢查最後兩年的升跌，再比較末年兩項比例的大小。", "operation": "steps", "action": "最後一行兩個符號與前一段相反。回圖核對誰仍高於一半。", "selection": "7* 8*", "observation": "自置回落至約 64%，租住回升至約 36%。自置仍過半。", "cells": "70 80", "fact": "約 69% → 64%　·　下降約 5 個百分點", "why": "末段升跌方向改變，兩類家庭的領先次序保留。", "accent": "changed modestly", "writing": "however 提示末段有變，modestly 限定變幅，再逐項交代終點。", "link": "ownership decreased", "detailTitle": "自置比例回落了多少？", "targets": ["audit", "plot"], "guide": {"rows": [7, 8]}}
];
export const review = [["核對住屋方式與年份。", "先看方向，再找相等的位置。", "比較平分前的差距。", "檢查高峰和末段回落。"], "假設兩次觀測中自置比例由 48% 升至 55%，中間沒有資料。能否指定哪一年剛好平分？", "只能確定兩次觀測的領先者不同。缺少中間讀數，無法指定平分年份。"];
