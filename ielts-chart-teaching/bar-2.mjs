// T1-002 · Writing Practice / model-essay-2-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the proportions of weekly income that families in one country spent on eight categories in 1968 and 2018.",
   "這張柱狀圖比較了一個國家的家庭在 1968 年和 2018 年把每週收入花在八個類別上的比例。"
  ]
 ],
 [
  [
   "Overall, household spending shifted noticeably over the 50-year period.",
   "整體而言，在這 50 年間，家庭支出結構出現了明顯轉變。"
  ],
  [
   "Food was by far the dominant item in 1968, but its share fell sharply by 2018, when leisure, housing and transport had become much more significant.",
   "食物在 1968 年是遠遠最主要的支出項目，但到 2018 年其比例大幅下降；同時，休閒、住房和交通變得重要得多。"
  ],
  [
   "Several smaller categories declined, while household goods remained broadly stable.",
   "幾個較小的類別有所下降，而家居用品則大致保持穩定。"
  ]
 ],
 [
  [
   "In 1968, families allocated about 35% of their income to food, more than three times the proportion spent on housing or clothing and footwear, each at around 10%.",
   "在 1968 年，家庭把大約 35% 的收入花在食物上，這是住房或服裝及鞋類支出比例的三倍多；後兩者各約佔 10% 。"
  ],
  [
   "Leisure and transport were also relatively modest, at just under 10% and about 8% respectively.",
   "休閒和交通的比例也相對較低，分別為略低於 10% 和約 8% 。"
  ],
  [
   "Household goods and personal goods accounted for similar shares, at roughly 7–8%, while fuel and power was slightly lower, at around 6%.",
   "家居用品和個人用品所佔比例相近，約為 7% 至 8% ；而燃料和能源則稍低，約為 6% 。"
  ]
 ],
 [
  [
   "By 2018, leisure had become the largest category, rising to just over a fifth of income.",
   "到 2018 年，休閒已成為最大的類別，上升至略高於收入的五分之一。"
  ],
  [
   "Housing almost doubled to approximately 19%, and transport increased to about 14%.",
   "住房幾乎翻倍，升至約 19% ；交通則增加至約 14% 。"
  ],
  [
   "In contrast, food dropped to around 17%, clothing and footwear halved to 5%, and personal goods and fuel and power both fell to about 4%.",
   "相比之下，食物下降至約 17% ，服裝及鞋類減半至 5% ，而個人用品以及燃料和能源都下降至約 4% 。"
  ],
  [
   "Household goods changed very little, remaining near 7%.",
   "家居用品變化很小，仍維持在約 7% 。"
  ]
 ]
];
// Curated from Model Essay 2 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "每週收入百分比", "group": "開支", "ticks": 8, "percent": true, "labels": ["食物", "住房", "燃料及電力", "衣履", "家居用品", "個人用品", "交通", "休閒"], "keys": ["1968", "2018"]};
export const intro = [["每一行比較哪兩年？", "由上至下讀八個開支項目，再用圖例確認每行兩條橫柱的年份。"], ["如何在同一年比較各項開支？", "沿同一顏色逐行讀，按橫柱的右端對準刻度。"], ["百分比的分母是甚麼？", "橫軸表示每週收入的百分比。家庭收入的實際金額沒有列出。"], [["比較對象", "families in one country"], ["單位", "% of weekly income"], ["類別", "eight spending categories"], ["年份", "1968 · 2018"]], [["The chart below gives information about", "The bar chart compares", "這幅柱狀圖比較", "用哪個動詞引出兩年資料？", "用 compares 帶出比較，刪去冗長的 gives information about。"], ["how families spent their weekly income", "the proportions of weekly income", "每週收入所佔的比例", "如何保留百分比的意思？", "用 proportions 交代圖中衡量的份額，再指出分母。"], ["food, housing, …", "eight categories", "八個類別", "怎樣概括八行資料？", "數清項目後用 eight categories，兩個年份放在句末。"]], "用 that families in one country spent 補充誰花錢，保留題目未指明的國家。", "8–10"];
export const decisions = [
 {"mode": "D", "pages": "11–13", "name": "開支重心", "question": "兩年的首位有沒有改變？", "rule": "分別在兩年找最長的一條橫柱，再看兩次首位是否同一項。", "operation": "across", "action": "每欄各找第一位，連同第二位一起比較。", "selection": "00 71", "observation": "1968 年食物居首，2018 年換成休閒，兩次首位的份額也不同。", "cells": "00 71", "fact": "1968 年約 35%　·　2018 年約 22%", "why": "這是兩個不同項目的首位比較。要量度變幅，還要回到同一項目。", "accent": "shifted noticeably", "writing": "用 shifted noticeably 先概括重心改變，下一句再交代哪些項目升跌。", "detailTitle": "兩年的首位各佔多少？", "guide": {"rows": [0, 7]}},
 {"mode": "D", "pages": "14–16", "name": "主要升跌", "question": "哪些變化最能解釋首位更替？", "rule": "用末年減首年，找最大跌幅，再圈出升幅最大的三項。", "operation": "reverse", "action": "讀負數最低的一行，再按正數由大至小排列。", "selection": "0* 7* 1* 6*", "observation": "食物下降約 18 個百分點。休閒、住房和交通的佔比都增加。", "cells": "00 01", "fact": "35% → 17%　·　約 −18 個百分點", "why": "同一項目跌去約一半份額。對照三項上升的開支，便能說明重心轉移。", "accent": "fell sharply", "writing": "用 but 引入食物佔比急跌，再用 when 交代末年更突出的三項。", "link": "when leisure", "detailTitle": "食物的佔比減少了多少？", "targets": ["detail", "plot"], "guide": {"rows": [0, 7]}},
 {"mode": "D", "pages": "17–18", "name": "小項目的變化", "question": "其餘項目都向同一方向變動嗎？", "rule": "撇開剛才四項，逐一比較燃料、衣履、家居用品和個人用品。", "operation": "reverse", "action": "把負差值和接近零的差值分開，回看兩條柱的右端。", "selection": "2* 3* 4* 5*", "observation": "三項下跌，家居用品的兩條橫柱幾乎等長。", "cells": "40 41", "fact": "家居用品 · 兩年均約 7–8%", "why": "按刻度讀約 8%。原文用 near 7% 概括相近位置，重點是兩年幾乎相同。", "accent": "broadly stable", "writing": "用 while 分開下降和持平，再用 broadly 保留估讀空間。", "link": "while household", "detailTitle": "兩個約數能否視作平穩？", "guide": {"rows": [4]}},
 {"mode": "S", "pages": "19–21", "name": "首年的倍數", "question": "首年第一位領先多少？", "rule": "把首年排第一的項目跟並列第二的兩項比較，試把第二位乘三。", "operation": "across", "action": "先讀 1968 年的首三項，再找出相同的兩個數值。", "selection": "00 10 30", "observation": "食物約佔 35%，住房和衣履各約佔 10%。", "cells": "00 10 30", "fact": "35% ＞ 3 × 10%", "why": "35 大於 30，足以寫超過三倍。住房和衣履要各自與食物比較。", "accent": "more than three times", "writing": "用 each 表示兩項各佔約 10%，避免把兩項相加。", "link": "more than three", "detailTitle": "食物佔比超過三倍嗎？"},
 {"mode": "S", "pages": "21", "name": "接近一成的項目", "question": "首年哪些項目略低於一成？", "rule": "沿 1968 年一欄找出接近但低於 10% 的項目，再按末年的升跌分組。", "operation": "reverse", "action": "從起點相近的項目中，選出其後同樣上升的兩項。", "selection": "70 60", "observation": "休閒接近 10%，交通約 8%。兩項首年份額都較小，其後均上升。", "cells": "70 60", "fact": "9% ＆ 8%　·　均低於 10%", "why": "休閒接近一成，可用一成作基準。交通則直接報約數。", "accent": "just under 10%", "writing": "先寫 leisure 再寫 transport，respectively 保持兩個估值的次序。", "detailTitle": "哪兩項都接近一成？"},
 {"mode": "S", "pages": "22", "name": "首年餘下項目", "question": "首年餘下三項如何合併？", "rule": "找出尚未描述的三項，按首年份額把接近的兩項先放在一起。", "operation": "across", "action": "讀家居用品、個人用品及燃料的首年數字。找出相同或接近的兩個。", "selection": "40 50 20", "observation": "兩類用品約佔 7–8%，燃料及電力略低。", "cells": "40 50 20", "fact": "約 8% 與 6%　·　相差約 2 個百分點", "why": "前兩項共用一個範圍，第三項保留小幅差距。", "accent": "similar shares", "writing": "用 similar shares 合併相近值，while 引出稍低的項目。", "link": "while fuel", "detailTitle": "把燃料及電力與兩類用品比較"},
 {"mode": "D", "pages": "23", "name": "末年首位", "question": "末年最高的比例接近哪個分數？", "rule": "先排 2018 年的名次，把第一位與最接近的常用分數比較。", "operation": "across", "action": "找出末年第一位，用 100% 除以五作基準。", "selection": "71", "observation": "休閒開支約佔 22%，稍高於 20%。", "cells": "70 71", "fact": "22% ＞ 20%　·　1/5 = 20%", "why": "只高約兩個百分點，just over 可準確描述接近程度。", "accent": "just over a fifth", "writing": "用 rising to 交代終點，再用 just over a fifth 替代約 22%。", "detailTitle": "把休閒開支與五分之一比較"},
 {"mode": "D", "pages": "24", "name": "另外兩個增項", "question": "餘下增項中哪一項接近兩倍？", "rule": "找出休閒以外的正差值，再把每項首年份額乘二，與末年比較。", "operation": "reverse", "action": "對照住房和交通。先算兩項各自的兩倍，再核對末年值。", "selection": "1* 6*", "observation": "住房由約 10% 增至 19%，交通則由約 8% 增至 14%。", "cells": "10 11", "fact": "10% × 2 = 20%　·　19% 略低於兩倍", "why": "住房只差約一個百分點便達兩倍。交通可直接交代末年佔比。", "accent": "almost doubled", "writing": "almost doubled 保留尚欠的一點，to 引出最後比例。", "link": "and transport", "detailTitle": "住房佔比離兩倍還差多少？", "targets": ["detail", "plot"], "guide": {"rows": [1, 6]}},
 {"mode": "D", "pages": "25", "name": "跌幅和終點", "question": "下降的項目能否再分組？", "rule": "先篩選負差值，再找出減半的項目和末年佔比相同的項目。", "operation": "reverse", "action": "讀負差值各行。先比首尾倍數，再看末年同值。", "selection": "0* 3* 5* 2*", "observation": "衣履由約 10% 減至 5%。個人用品和燃料及電力最後都約佔 4%。", "cells": "01 30 31", "fact": "5% = 10% ÷ 2", "why": "衣履可以用一個動詞交代倍數。末年同值的兩項則共用一個終點。", "accent": "halved", "writing": "用 halved to 寫減半後的數值，再用 both fell to 合併同一終點。", "link": "and personal", "detailTitle": "衣履佔比是否減半？", "targets": ["detail", "plot"], "guide": {"rows": [2, 5]}},
 {"mode": "D", "pages": "26", "name": "穩定項目", "question": "哪一項的絕對變幅最小？", "rule": "忽略正負號，比較八項的差值與零的距離。", "operation": "reverse", "action": "找出最接近零的一行，再對照原圖兩條橫柱的長度。", "selection": "4*", "observation": "家居用品的兩條橫柱長度幾乎相同。", "cells": "40 41", "fact": "變化約為 0 個百分點", "why": "兩個年份的估值非常接近。只憑兩端無法描述中間每一年的情況。", "accent": "changed very little", "writing": "用 changed very little 突出首尾相近，保留 near 表示估值。", "detailTitle": "核對家居用品的兩個讀數"}
];
export const review = [["核對收入分母與年份。", "先說首位更替，再查各項差值。", "按首年份額分組。", "按升、跌、穩定整理末年資料。"], "如果一項由 12% 降至 8%，另一項由 4% 升至 8%，可否說變化相同？", "末年佔比相同。前者跌四個百分點，後者升四個百分點。"];
