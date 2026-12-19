// T1-005 · Writing Practice / model-essay-5-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares electricity production and consumption in the ten leading countries in 2014, in billions of kilowatt-hours.",
   "這張柱狀圖比較了 2014 年十大主要國家的電力生產量和耗電量，單位為十億千瓦時。"
  ]
 ],
 [
  [
   "Overall, China and the United States were by far the largest producers and users, whereas the other eight countries recorded much lower figures.",
   "整體而言，中國和美國是明顯最大的電力生產國和消耗國，而其餘八個國家的數字則低得多。"
  ],
  [
   "It is also clear that output exceeded consumption in every country except Germany.",
   "另一個明顯特徵是，除了德國之外，每個國家的電力產量都高於耗電量。"
  ]
 ],
 [
  [
   "China led the ranking, producing 5,398 billion kWh and consuming a marginally lower 5,322 billion kWh.",
   "中國位居第一，電力產量為 5,398 十億千瓦時，耗電量則略低，為 5,322 十億千瓦時。"
  ],
  [
   "The United States was second, at 4,099 billion kWh for production and 3,866 billion kWh for consumption; despite being well behind China, it remained far ahead of all other nations.",
   "美國排名第二，電力產量為 4,099 十億千瓦時，耗電量為 3,866 十億千瓦時；雖然明顯落後於中國，但仍遠遠高於其他所有國家。"
  ],
  [
   "Russia ranked third, generating 1,057 billion kWh and using 1,038 billion kWh, while Japan followed with 936.2 and 856.7 billion kWh, respectively.",
   "俄羅斯排名第三，發電量為 1,057 十億千瓦時，用電量為 1,038 十億千瓦時；日本緊隨其後，生產和消耗分別為 936.2 和 856.7 十億千瓦時。"
  ]
 ],
 [
  [
   "In the remaining countries, the figures were much smaller.",
   "在其餘國家中，相關數字要小得多。"
  ],
  [
   "India produced 871 billion kWh but consumed only 698.8 billion kWh.",
   "印度生產了 871 十億千瓦時的電力，但只消耗了 698.8 十億千瓦時。"
  ],
  [
   "Canada, France and Brazil showed broadly similar patterns, each generating more electricity than it used, with production between 530.7 and 618.9 billion kWh.",
   "加拿大、法國和巴西呈現大致相似的模式，三國的發電量都高於耗電量，而產量介乎 530.7 至 618.9 十億千瓦時之間。"
  ],
  [
   "Germany was the only exception, consuming 582.5 billion kWh compared with output of 526.6 billion kWh.",
   "德國是唯一例外，其耗電量為 582.5 十億千瓦時，高於 526.6 十億千瓦時的產量。"
  ],
  [
   "South Korea had the lowest totals, at 485.1 and 449.5 billion kWh.",
   "南韓的總量最低，產量和耗電量分別為 485.1 和 449.5 十億千瓦時。"
  ]
 ]
];
// Curated from Model Essay 5 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "十億千瓦時 · 2014 年", "group": "國家", "ticks": 6, "percent": false, "labels": ["中國", "美國", "俄羅斯", "日本", "印度", "加拿大", "法國", "巴西", "德國", "南韓"], "keys": ["發電量", "用電量"]};
export const intro = [["每個國家列出哪兩個數值？", "按圖例辨認發電量和用電量。兩條橫柱共用同一個量度單位。"], ["這十行如何排列？", "沿發電量由上至下讀，再獨立核對用電量的次序。"], ["如何讀出柱旁的數字？", "讀圖上的標示值。單位是十億千瓦時，逗號分隔千位，小數點後的數字要保留。"], [["比較對象", "ten leading countries"], ["項目", "electricity production and consumption"], ["單位", "billions of kilowatt-hours"], ["年份", "2014"]], [["The bar chart below shows", "The bar chart compares", "這幅柱狀圖比較", "怎樣引出兩個比較項目？", "用 compares 帶出發電量和用電量，讓讀者知道兩者同樣重要。"], ["the top ten countries", "the ten leading countries", "排名前十的國家", "怎樣改寫排名範圍？", "用 leading 改寫 top，保留 ten 限定範圍。"], ["billion kWh", "in billions of kilowatt-hours", "以十億千瓦時為單位", "如何寫出完整單位？", "把 kWh 展開，在句末用 in 引出量度單位。"]], "以兩項電力數據為比較對象，再加入國家範圍、年份和單位。", "8–11"];
export const decisions = [
 {"mode": "S", "pages": "12–14", "name": "國家分組", "question": "從哪個位置分組最有根據？", "rule": "按原圖次序比較相鄰兩國的差距，找出哪一處在兩項數據都出現最大落差。", "operation": "drop", "action": "每一行代表相鄰兩國。分別找兩欄的最大正差值，再看分界是否相同。", "selection": "0* 1* 2*", "observation": "美國與俄羅斯之間的兩項落差都最大。分界在第二和第三名之間。", "cells": "10 20", "fact": "4,099 − 1,057 = 3,042", "why": "第三名的發電量只約為第二名的四分之一。首兩國與其餘八國可以分開概括。", "accent": "by far", "writing": "用 by far 突出領先幅度，再用 whereas 對照其餘八國。", "link": "whereas the other", "detailTitle": "分界兩邊的發電量相差多少？", "guide": {"after": 1}},
 {"mode": "S", "pages": "15–16", "name": "兩項大小關係", "question": "每個國家的兩項數值誰較高？", "rule": "逐國用發電量減用電量。先數正值，再找出所有負值。", "operation": "gap", "action": "每一行都用相同減法，負號表示用電量較高。檢查十行後才下結論。", "selection": "8*", "observation": "九行為正，只有德國為負。檢查原圖兩條橫柱，確認例外。", "cells": "80 81", "fact": "526.6 − 582.5 = −55.9", "why": "九個國家符合相同關係，最後要交代唯一例外。", "accent": "except Germany", "writing": "用 output exceeded consumption 寫普遍情況，再用 except 限定範圍。", "link": "except Germany", "detailTitle": "負差值代表哪一項較高？", "targets": ["audit", "detail"], "guide": {"rows": [8]}},
 {"mode": "S", "pages": "17–19", "name": "第一位的差距", "question": "首位國家的兩項數值相差多遠？", "rule": "先在兩欄分別找最大值，再把同一國家的差值與其發電量相比。", "operation": "across", "action": "兩欄的第一位是否同一國家？讀兩個原值後才相減。", "selection": "0*", "observation": "中國兩項都排第一。用電量比發電量低 76 十億千瓦時。", "cells": "00 01", "fact": "76 ÷ 5,398 ≈ 1.4%", "why": "差距只及發電量約百分之一點四，因此可用程度較輕的詞。", "accent": "marginally lower", "writing": "先列發電量，再用 marginally lower 修飾稍低的用電量。", "link": "and consuming", "detailTitle": "差距佔發電量多少？"},
 {"mode": "S", "pages": "18–19", "name": "第二位的位置", "question": "第二位距離上下兩國各有多遠？", "rule": "在相同一欄比較第一與第二名的差距，再比較第二與第三名。", "operation": "drop", "action": "對照頭兩行的發電量差值，再查用電量是否呈現相同關係。", "selection": "0* 1* 2*", "observation": "美國的發電量比中國少 1,299，仍比俄羅斯多 3,042，單位均為十億千瓦時。", "cells": "00 10 20", "fact": "1,299 ＜ 3,042", "why": "第二位明顯落後第一位，同時大幅領先其後各國。兩點可以合寫。", "accent": "far ahead", "writing": "用 despite being well behind 先承認落後，再用 far ahead 表明領先其餘國家。", "link": "despite being", "detailTitle": "第二名離哪一方更遠？", "guide": {"after": 1}},
 {"mode": "S", "pages": "20", "name": "下一對名次", "question": "跨過最大分界後，哪兩國緊接其後？", "rule": "找出發電量第三及第四位，再檢查用電量是否同序。", "operation": "across", "action": "在兩欄尋找第三、第四位，按國家配對，保留小數。", "selection": "2* 3*", "observation": "俄羅斯兩項都排第三，日本兩項都排第四。", "cells": "20 30 31", "fact": "1,057 ＞ 936.2", "why": "兩國的次序一致，可用一個從句銜接，避免重複排名句式。", "accent": "while Japan followed", "writing": "用 while Japan followed 接續名次，respectively 對應發電和用電的先後。", "link": "while Japan", "detailTitle": "比較第三和第四名的發電量", "targets": ["plot", "detail"]},
 {"mode": "S", "pages": "21–22", "name": "餘下國家的水平", "question": "寫完頭四國後，餘下各國落在哪個範圍？", "rule": "從尚未寫的國家中找兩欄的最大值，再與前段較高的兩國比較。", "operation": "across", "action": "從第五行起向下找上限，核對有沒有數值超過 1,000。", "selection": "4* 5* 6* 7* 8* 9*", "observation": "餘下六國兩項數據均低於 1,000 十億千瓦時，與首兩國差距明顯。", "cells": "10 40", "fact": "4,099 ＞ 871", "why": "用首兩國作比較基準，才能支持較強的程度詞。第四至第五位的落差小得多。", "accent": "much smaller", "writing": "用 remaining countries 銜接上一段，much smaller 概括餘下六國的水平。", "detailTitle": "餘下六國及得上第二名嗎？"},
 {"mode": "S", "pages": "22", "name": "餘下國家的首位", "question": "餘下六國中，先寫哪一國？", "rule": "沿用上段由高至低的次序，在餘下六國中找發電量最高的一行。", "operation": "across", "action": "先讀第五位，再比較同行的用電量和發電量。", "selection": "4*", "observation": "印度的發電量為 871，用電量為 698.8，均以十億千瓦時計。", "cells": "40 41", "fact": "871 − 698.8 = 172.2", "why": "同一國家有明顯差距，可以用兩個動詞直接對照。", "accent": "but consumed only", "writing": "以 India 作共同主語，produced 和 consumed 分別對應兩項數據。", "link": "but consumed", "detailTitle": "印度的發電量多出多少？"},
 {"mode": "S", "pages": "23", "name": "相近國家", "question": "哪些相鄰國家的數值和關係都相似？", "rule": "從印度以下逐行看發電量，找出數值相近且發電量都較高的連續幾行。", "operation": "gap", "action": "觀察差值的正負號在哪裏轉向，再核對轉向前幾行的發電量範圍。", "selection": "5* 6* 7*", "observation": "加拿大、法國和巴西的發電量都在 530.7 至 618.9 之間，也都高於用電量。", "cells": "50 60 70", "fact": "530.7 ≤ 發電量 ≤ 618.9", "why": "三國的共同點是發電量接近，而且差值同為正。可報範圍並合併描述。", "accent": "broadly similar", "writing": "用 each 把共同情況套用到三國，between 和 and 引出低、高兩端。", "link": "with production", "detailTitle": "用上下限概括三個國家"},
 {"mode": "S", "pages": "24", "name": "例外的證據", "question": "怎樣用原值證明例外？", "rule": "重看全部差值，找出符號不同的一行，先報較高的一項。", "operation": "gap", "action": "找出唯一負值。讀回兩個原數，分清哪一項在前。", "selection": "8*", "observation": "德國的用電量為 582.5，高於發電量 526.6。", "cells": "81 80", "fact": "582.5 − 526.6 = 55.9", "why": "這次由較大值減較小值，表示用電量多出多少。數據沒有提供原因。", "accent": "the only exception", "writing": "先點明例外，再用 consuming 引出偏高的一項，與 output 對照。", "link": "consuming 582.5", "detailTitle": "德國的用電量多出多少？", "guide": {"rows": [8]}},
 {"mode": "S", "pages": "25", "name": "兩欄的最低值", "question": "哪一國在兩欄都排最後？", "rule": "分開找發電量和用電量的最小值。不能單靠原圖最後一行判斷。", "operation": "across", "action": "核對兩欄的第十位是否出現在同一行。", "selection": "9*", "observation": "南韓兩項都排最後，分別為 485.1 和 449.5 十億千瓦時。", "cells": "90 91", "fact": "兩項均排第十", "why": "兩欄各自的最低值來自同一國家，可以共用一個最高級形容詞。", "accent": "the lowest totals", "writing": "保留發電量在前、用電量在後的順序，讓讀者分辨兩個數字。", "detailTitle": "比較末位國家的兩項數值"}
];
export const review = [["確認量度單位和比較範圍。", "先找最大落差，再核對例外。", "比較前四國的名次及差距。", "核對其餘六國的分組依據。"], "假設另一張圖有八個正差值、一個零和一個負值。能否仍寫只有一國的發電量沒有超過用電量？", "不能。相等的一國也不符合 exceeded，應分開交代相等和負值。"];
