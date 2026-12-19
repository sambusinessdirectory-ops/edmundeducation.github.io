// T1-008 · Writing Practice / model-essay-8-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the total duration of telephone calls made in the UK, measured in billions of minutes, across three categories between 1995 and 2002.",
   "這張柱狀圖比較了 1995 年至 2002 年間英國三類電話通話的總時長，單位為十億分鐘。"
  ]
 ],
 [
  [
   "Overall, local fixed-line calls remained the largest category throughout, despite rising to a peak in the late 1990s and then returning to their initial level.",
   "整體而言，本地固定電話通話在整段期間一直是最大類別，雖然其通話時長在 1990 年代末升至高點，之後又回到起初水平。"
  ],
  [
   "By contrast, national and international fixed-line calls increased steadily, while mobile calls, though starting from a very low base, recorded by far the sharpest growth.",
   "相比之下，國內及國際固定電話通話穩定上升；而流動電話通話雖然起點非常低，卻錄得遠遠最顯著的增長。"
  ]
 ],
 [
  [
   "In 1995, local fixed-line calls accounted for about 72 billion minutes, almost twice the figure for national and international calls, at roughly 37 billion.",
   "在 1995 年，本地固定電話通話約佔 720 億分鐘，幾乎是國內及國際固定電話通話的兩倍，後者約為 370 億分鐘。"
  ],
  [
   "The local category then climbed each year to around 90 billion minutes in 1998 and 1999, before falling back gradually to about 72 billion by 2002.",
   "之後，本地通話類別逐年上升，在 1998 年和 1999 年達到約 900 億分鐘，然後逐步回落，到 2002 年降至約 720 億分鐘。"
  ]
 ],
 [
  [
   "The other two categories both followed upward trends.",
   "其餘兩個類別都呈現上升趨勢。"
  ],
  [
   "National and international fixed-line calls rose consistently from approximately 37 billion minutes in 1995 to just over 60 billion in 2002.",
   "國內及國際固定電話通話由 1995 年的約 370 億分鐘穩定上升至 2002 年的略高於 600 億分鐘。"
  ],
  [
   "Mobile calls showed a much more dramatic pattern: after increasing only modestly from about 3 to 12 billion minutes between 1995 and 1999, they surged to roughly 25 billion in 2000 and reached around 45 billion by the final year.",
   "流動電話通話則呈現更加顯著的變化：在 1995 年至 1999 年間，它只由約 30 億分鐘溫和上升至 120 億分鐘，但在 2000 年急升至約 250 億分鐘，並在最後一年達到約 450 億分鐘。"
  ]
 ]
];
// Curated from Model Essay 8 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "英國 · 十億分鐘", "group": "年份", "ticks": 5, "percent": false, "labels": ["1995", "1996", "1997", "1998", "1999", "2000", "2001", "2002"], "keys": ["本地固網", "國內及國際固網", "流動電話"]};
export const intro = [["圖表量度哪一種通話資料？", "先讀縱軸，數值表示通話總時長。圖中沒有列出通話次數。"], ["圖例的三項如何劃分？", "兩項固網通話按地區分類。流動電話一項則包括所有流動通話。"], ["期間有多少個年度讀數？", "由 1995 年讀到 2002 年，首尾都包括在內。每類有八個讀數。"], [["地點", "the UK"], ["量度項目", "duration of telephone calls"], ["單位", "billions of minutes"], ["時段", "1995–2002"]], [["the total number of minutes", "the total duration of telephone calls", "電話通話的總時長", "如何把分鐘數改寫成量度項目？", "用 duration 說明量度時長，保留 total 表示總量。"], ["in billions", "measured in billions of minutes", "以十億分鐘為單位", "如何避免遺漏單位？", "把量度單位放在兩個逗號之間，交代數值大小。"], ["from 1995 to 2002", "between 1995 and 2002", "在 1995 至 2002 年間", "年份怎樣配對？", "between 配 and，兩端年份照原圖保留。"]], "把地點放在 made 後，接着補充單位、類別數量和期間。", "8–9"];
export const decisions = [
 {"mode": "D", "pages": "10–11", "name": "逐年首位", "question": "八年的首位有沒有換過？", "rule": "逐年找最高柱，再追蹤這一類的中途高點和首尾位置。", "operation": "rank", "action": "逐行找第一位。沿同一欄由上至下讀，切勿只比較首尾。", "selection": "*0", "observation": "以首年為基準。本地固網每年居首，升至約 900 億分鐘後回到起點附近。", "cells": "00 40 70", "fact": "約 72 → 90 → 72 十億分鐘", "why": "排名一直相同，通話總時長卻有高低變化。兩個觀察可放在一句。", "accent": "throughout", "writing": "throughout 修飾排名。despite 引出升至高峰後回落的過程。", "link": "despite rising", "detailTitle": "回到起點前曾升至哪裏？", "guide": {"baseline": [0, 0], "rows": [4]}},
 {"mode": "D", "pages": "12–13", "name": "總增幅", "question": "哪一類通話的總增幅最大？", "rule": "各類都用 2002 年減 1995 年，再比較差值，最後回圖查中途有沒有回落。", "operation": "span", "action": "按總增幅排序，再追蹤兩個正差值所屬的系列。", "selection": "*1 *2", "observation": "兩類都逐年增加。流動電話的總增幅約為 420 億分鐘，明顯較大。", "cells": "02 72", "fact": "45 − 3 ≈ 42 十億分鐘", "why": "國內及國際固網只增加約 240 億分鐘。流動電話末年數值較小，增幅卻較大。", "accent": "by far the sharpest growth", "writing": "steadily 描述持續上升，sharpest growth 比較增幅。兩者要分開核對。", "link": "while mobile", "detailTitle": "計算流動電話的總增幅"},
 {"mode": "S", "pages": "14", "name": "起點倍數", "question": "第一年最高兩項接近甚麼倍數？", "rule": "固定 1995 年，找最高和第二高的項目，把第二項乘二再比較。", "operation": "rank", "action": "只讀第一行，依名次記下首兩項的數值。", "selection": "00 01", "observation": "本地固網約 720 億分鐘，國內及國際固網約 370 億分鐘。", "cells": "00 01", "fact": "37 × 2 = 74　·　72 略低於 74", "why": "第二項的兩倍比第一項稍大，因此可用接近兩倍來描寫。", "accent": "almost twice", "writing": "用 almost twice the figure for 連接第二項，兩個數值都保留約數。", "link": "almost twice", "detailTitle": "用第二項的兩倍作參照"},
 {"mode": "D", "pages": "15", "name": "峰值與回落", "question": "首尾接近時，中途可有高峰？", "rule": "在每年都領先的一欄檢查相鄰差值，找出由正轉負的位置。", "operation": "steps", "action": "沿本地固網一欄讀，記下首次出現負值之前的年份。", "selection": "00 30 40 50 70", "observation": "1998 和 1999 年都接近 900 億分鐘。2000 年起逐年回落。", "cells": "30 40 70", "fact": "約 89 → 90 → 72 十億分鐘", "why": "高峰附近兩年都接近 90，無需把微小估讀差異寫成精確的升幅。", "accent": "before falling back", "writing": "用 around 概括相近高位，再用 before falling back 寫回落及終點。", "link": "before falling", "detailTitle": "高峰後回落到哪個水平？", "guide": {"baseline": [0, 0], "rows": [4]}},
 {"mode": "D", "pages": "16", "name": "共同方向", "question": "其餘兩類的共同特徵是甚麼？", "rule": "先找出沒有回落的系列，再比較它們的首尾差值。", "operation": "steps", "action": "逐欄查看七段差值，檢查哪些欄每段都大於零。", "selection": "*1 *2", "observation": "國內及國際固網與流動電話的通話時長都在增加。", "cells": "01 71", "fact": "其中一類 · 約 37 → 61 十億分鐘", "why": "兩類的升幅不同，方向相同。可先用段首句概括方向，再各自交代幅度。", "accent": "both followed upward trends", "writing": "both 連接兩個系列，下一句開始分開報數。", "detailTitle": "核對國內及國際固網的首尾值"},
 {"mode": "D", "pages": "16", "name": "穩步上升的一類", "question": "如何找出升幅較均勻的一類？", "rule": "排除曾回落的一類，再比較另兩類每段增幅的大小。", "operation": "steps", "action": "找出每段增幅較接近的一欄，逐年檢查有沒有負數。", "selection": "*1", "observation": "國內及國際固網由約 370 億分鐘增至略高於 600 億分鐘。", "cells": "01 71", "fact": "約 37 → 61　·　61 略高於 60", "why": "七段都向上。consistent 可以表達方向一致，各段毋須增加相同數量。", "accent": "rose consistently", "writing": "用 from 和 to 報首尾兩端，just over 指出終點稍高於 60。", "link": "to just over", "detailTitle": "末年略高於哪個整數？"},
 {"mode": "D", "pages": "17", "name": "增速轉變", "question": "增幅最大的系列在哪一段加速？", "rule": "鎖定總增幅最大的一類，逐段比較增加了多少，找出增量明顯變大的位置。", "operation": "steps", "action": "沿流動電話一欄由上而下看。哪一段的增加量首次超過 100 億分鐘？", "selection": "02 42 52 72", "observation": "1999 至 2000 年的升幅明顯擴大，之後仍然快速增長。", "cells": "42 52 72", "fact": "約 13 → 24 → 45 十億分鐘", "why": "按原圖估讀，1999 年約 12–13，2000 年約 24–25。後段增幅比早段大得多。", "accent": "surged", "writing": "用 after increasing only modestly 概括早段，再用 surged 強調後段急升。", "link": "they surged", "detailTitle": "加速後的通話時長是多少？", "guide": {"rows": [4, 5]}}
];
export const review = [["確認時間、單位及類別。", "分開比較逐年名次和總增幅。", "檢查中途高峰。", "核對逐段增加量。"], "假設甲由 80 升至 90，乙由 10 升至 45。哪一類末年較高？哪一類增幅較大？", "甲末年較高。乙增加 35，超過甲的 10。排名和增幅需要兩套準則。"];
