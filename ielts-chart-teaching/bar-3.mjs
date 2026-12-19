// T1-003 · Writing Practice / model-essay-3-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the proportions of residents in Sydney, Melbourne, Brisbane, Adelaide and Hobart who bought fresh or instant coffee, or visited a café for coffee or tea, over the previous four weeks.",
   "這張柱狀圖比較了悉尼、墨爾本、布里斯本、阿德萊德和霍巴特居民在過去四星期內購買新鮮咖啡、即溶咖啡，或到咖啡店喝咖啡或茶的比例。"
  ]
 ],
 [
  [
   "Overall, going to a café was the most common habit in most cities, while buying fresh coffee was consistently the least popular option.",
   "整體而言，在大多數城市中，到咖啡店是最常見的習慣，而購買新鮮咖啡則一直是最不受歡迎的選項。"
  ],
  [
   "Instant coffee was more widely purchased than fresh coffee in every city, and Adelaide was the only place where café visits did not occupy first position.",
   "在每個城市中，即溶咖啡的購買比例都高於新鮮咖啡；而阿德萊德是唯一一個咖啡店到訪率沒有排在第一位的城市。"
  ]
 ],
 [
  [
   "Café-going was especially popular in Melbourne and Hobart, at about 64% and 63% respectively, followed by Sydney, where just over three fifths of residents reported doing so.",
   "到咖啡店在墨爾本和霍巴特尤其普遍，比例分別約為 64% 和 63% ；其次是悉尼，當地略多於五分之三的居民表示曾這樣做。"
  ],
  [
   "The figures were lower in Brisbane, at around 56%, and Adelaide, at just under 50%, making it the weakest city for café visits.",
   "布里斯本的比例較低，約為 56% ；而阿德萊德則略低於 50% ，因此成為咖啡店到訪率最低的城市。"
  ]
 ],
 [
  [
   "In terms of coffee purchases, instant coffee recorded relatively high figures in Hobart and Brisbane, at roughly 54% and 53%.",
   "就咖啡購買而言，即溶咖啡在霍巴特和布里斯本錄得相對較高的比例，分別約為 54% 和 53% 。"
  ],
  [
   "Adelaide stood at about 50%, while Melbourne and Sydney were slightly lower, at approximately 48% and 45% respectively.",
   "阿德萊德約為 50% ；而墨爾本和悉尼則稍低，分別約為 48% 和 45% 。"
  ],
  [
   "By contrast, fresh coffee attracted smaller shares everywhere: around 44% in Sydney, 43% in Melbourne, 39% in Hobart, and only about 34% in Brisbane and 35% in Adelaide.",
   "相比之下，新鮮咖啡在所有城市中的比例都較低：悉尼約為 44% ，墨爾本約為43% ，霍巴特約為 39% ，而布里斯本和阿德萊德分別只有約 34% 和 35% 。"
  ]
 ]
];
// Curated from Model Essay 3 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "各城市居民百分比 · 過去四星期", "group": "城市", "ticks": 7, "percent": true, "labels": ["悉尼", "墨爾本", "布里斯本", "阿德萊德", "霍巴特"], "keys": ["買新鮮咖啡", "買即溶咖啡", "到咖啡店"]};
export const intro = [["調查涵蓋哪些地方？", "先讀五個澳洲城市，再找出每個城市都有的三個項目。"], ["三種習慣的統計期有多長？", "核對圖例。三種習慣都以過去四星期為準，同一居民可有多種習慣。"], ["比例以誰為基數？", "每個比例都以該市居民為基數。原圖從 20% 起，本圖由零重畫，請按數值比較。"], [["比較對象", "residents in five Australian cities"], ["單位", "% of residents"], ["活動", "two purchases and café visits"], ["時段", "the previous four weeks"]], [["the results of a survey", "the proportions of residents", "居民的比例", "如何把調查改寫成可量度的對象？", "以圖軸的 percentage 為線索，將居民比例放在 compares 後。"], ["buying and drinking habits", "bought fresh or instant coffee", "購買新鮮或即溶咖啡", "兩種購買行為怎樣合寫？", "圖例把購買分成兩項。共用 bought，再用 or 連接種類。"], ["in last 4 weeks", "over the previous four weeks", "在之前四星期內", "怎樣保留調查時段？", "從圖例補入時段，避免把四星期誤讀為四個時間點。"]], "用 who 引出居民的三種行為。列表最後的 or 連接到咖啡店這個選項。", "8–11"];
export const decisions = [
 {"mode": "S", "pages": "12–13", "name": "各市首尾名次", "question": "哪一種習慣經常居首？哪一種常居末？", "rule": "逐個城市排三個比例，分別數每種習慣排第一和最後的次數。", "operation": "rank", "action": "讀每行第一和第三位。兩柱接近時，要回看柱頂與 50% 線的位置。", "selection": "*2 *0 31", "observation": "四個城市以到咖啡店居首。五個城市都是買新鮮咖啡的比例最低。", "cells": "31 32", "fact": "阿德萊德 · 約一半與略低於一半", "why": "一個城市沒有重現同樣的首位，因此要把首位的範圍限於多數城市。", "accent": "in most cities", "writing": "首位用 most cities，末位用 consistently。兩者涵蓋的城市數目不同。", "link": "while buying", "detailTitle": "哪個城市限制了概括的範圍？", "targets": ["detail", "plot"], "guide": {"rows": [3]}},
 {"mode": "S", "pages": "14–15", "name": "購買習慣及例外", "question": "兩種購買習慣的次序有沒有例外？", "rule": "每行先比較兩種購買比例，再查哪一行的咖啡店比例未能超過兩者。", "operation": "rank", "action": "逐行核對即溶與新鮮咖啡的名次，再看第三欄哪一格未排第一。", "selection": "*1 *0 32", "observation": "五市買即溶咖啡的比例都較高。阿德萊德的咖啡店比例比即溶咖啡略低。", "cells": "31 32", "fact": "兩項都接近 50%，原圖柱頂略有高低", "why": "取整會掩蓋微小差距。保留原圖的次序，避免報出精確差值。", "accent": "in every city", "writing": "every city 要逐市核實。另用 the only place where 交代唯一例外。", "link": "and Adelaide", "detailTitle": "取整會掩蓋哪個差別？", "guide": {"rows": [3]}},
 {"mode": "S", "pages": "16–17", "name": "到店比例較高的城市", "question": "比較到店習慣時，哪些城市可以合寫？", "rule": "固定概述中最常居首的習慣，跨城市排序，找超過五分之三的項目。", "operation": "across", "action": "只看咖啡店一欄。用 60% 分出較高的一組，再比較首兩名的距離。", "selection": "12 42 02", "observation": "墨爾本和霍巴特都接近 64%，悉尼略高於 60%。", "cells": "12 42 02", "fact": "64% ≈ 63%　·　61% ＞ 3/5", "why": "首兩名接近，先合寫。悉尼緊隨其後，可用分數描寫。", "accent": "followed by", "writing": "respectively 配對首兩市，再用 followed by 加入悉尼。", "link": "followed by Sydney", "detailTitle": "哪一市略高於五分之三？"},
 {"mode": "S", "pages": "17", "name": "到店比例較低的城市", "question": "餘下兩市離一半有多遠？", "rule": "沿到店比例一欄找末兩位，分別與 50% 線比較。", "operation": "across", "action": "核對第四和第五位，再看哪一項落在一半以下。", "selection": "22 32", "observation": "布里斯本約 56%。阿德萊德略低於 50%，是五市最低。", "cells": "22 32", "fact": "56% ＞ 50% ＞ 阿德萊德的到店比例", "why": "接近基準且在下方，兩個條件都符合才用 just under。", "accent": "just under 50%", "writing": "先報兩個比例，再用 making it 指出阿德萊德在此項排最後。", "link": "making it", "detailTitle": "用一半作比較基準", "guide": {"rows": [3]}},
 {"mode": "S", "pages": "18", "name": "購買比例首兩位", "question": "哪兩市購買即溶咖啡的比例最高？", "rule": "五市購買即溶咖啡的比例都比新鮮咖啡高。先固定即溶咖啡一欄，再按城市排名。", "operation": "across", "action": "沿即溶咖啡一欄找第一和第二位，核對兩者是否都超過一半。", "selection": "41 21", "observation": "霍巴特和布里斯本均超過 50%，分列首兩位。", "cells": "41 21", "fact": "兩者都約為 53–55%", "why": "原圖沒有印出精確數值。霍巴特的柱頂接近 55%，範文估讀約 54%。", "accent": "relatively high", "writing": "relatively high 的比較對象是其餘三市。用 roughly 標示估讀。", "detailTitle": "首兩名能否合寫？"},
 {"mode": "S", "pages": "19", "name": "即溶咖啡餘下三市", "question": "餘下三市可用哪一條刻度分組？", "rule": "比較第三至第五位與一半的距離，找出接近一半的一市和較低的兩市。", "operation": "across", "action": "先讀第三位，再把餘下兩項與該數值逐一對照。", "selection": "31 11 01", "observation": "阿德萊德約 50%，墨爾本及悉尼都略低。", "cells": "31 11 01", "fact": "約 50% → 48% → 46%", "why": "悉尼的柱頂在 45% 附近。範文以約數表示，兩市均與一半相距不遠。", "accent": "slightly lower", "writing": "用 while 分出較低的兩市。slightly 的基準是阿德萊德的約 50%。", "link": "while Melbourne", "detailTitle": "以阿德萊德作比較基準"},
 {"mode": "S", "pages": "20", "name": "新鮮咖啡的分佈", "question": "如何核實五市都符合相同的說法？", "rule": "逐市以即溶減新鮮，核對全部差值，再按新鮮咖啡比例由高至低整理。", "operation": "reverse", "action": "五行是否都大於零？另讀新鮮咖啡一欄，找出數值相近的兩端。", "selection": "*0", "observation": "悉尼和墨爾本約 43–44%，霍巴特約 39%，另兩市約 34–35%。", "cells": "00 40 20", "fact": "約 44% → 39% → 34%", "why": "三個高度代表較高、中間和較低的水平。同一城市內，新鮮咖啡始終較少人購買。", "accent": "everywhere", "writing": "用 everywhere 概括五市，再以相近比例分組，避免逐市重複動詞。", "link": "around 44%", "detailTitle": "按高度找出相近的比例", "targets": ["audit", "plot"]}
];
export const review = [["留意調查涵蓋的地點和時段。", "分清多數城市與全部城市。", "固定到店習慣比較城市。", "逐市比較兩種購買比例。"], "假設五市中只有三市以到店居首，可以寫 in every city 嗎？", "三市過半，可以寫 in most cities。every city 需要五市都成立。"];
