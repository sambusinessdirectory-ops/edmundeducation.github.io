// T1-001 · Writing Practice / model-essay-1-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the number of US households, measured in millions, across five annual income bands in 2007, 2011 and 2015.",
   "這張柱狀圖比較了 2007 年、 2011 年和 2015 年美國家庭在五個年收入組別中的數量，單位為百萬戶。"
  ]
 ],
 [
  [
   "Overall, the distribution was dominated by households earning below $50,000 and by those earning $100,000 or more, while the two middle-income groups were consistently smaller.",
   "整體而言，年收入低於 50,000 美元的家庭以及年收入 100,000 美元或以上的家庭佔比較大，而兩個中等收入組別的家庭數量一直較少。"
  ],
  [
   "The highest-income category became clearly the largest by 2015, whereas the $75,000–$99,999 group remained the least common throughout.",
   "到 2015 年，最高收入組別明顯成為最大的類別；相反， 75,000 至 99,999 美元收入組在整段期間都是最少見的組別。"
  ]
 ],
 [
  [
   "In 2007, about 25 million households earned under $25,000, compared with roughly 27 million in the $25,000–$49,999 bracket.",
   "在 2007 年，約有 2,500 萬戶家庭年收入低於 25,000 美元，而 25,000 至 49,999 美元收入組則約有 2,700 萬戶。"
  ],
  [
   "Both groups increased by 2011, reaching just under 29 million and around 30 million, respectively.",
   "到 2011 年，這兩個組別均有所上升，分別達到接近 2,900 萬戶和約 3,000 萬戶。"
  ],
  [
   "By 2015, they had edged down slightly, to approximately 28 million and 29 million, although they were still among the largest categories.",
   "到 2015 年，兩者都輕微回落，分別降至約 2,800 萬戶和 2,900 萬戶，但它們仍然屬於最大的組別之一。"
  ]
 ],
 [
  [
   "The remaining three bands showed less uniform movement.",
   "其餘三個收入組別的變化則沒有那麼一致。"
  ],
  [
   "The number of households earning $50,000–$74,999 stayed almost unchanged at about 21 million in all three years.",
   "年收入 50,000 至 74,999 美元的家庭數量在三個年份中幾乎沒有變化，均約為2,100 萬戶。"
  ],
  [
   "Those in the $75,000–$99,999 range were consistently the smallest group, at around 14–15 million.",
   "年收入 75,000 至 99,999 美元的家庭一直是最小的組別，數量約為 1,400 萬至1,500 萬戶。"
  ],
  [
   "By contrast, households with incomes of at least $100,000 dipped from about 29 million to 28 million in 2011, before rising sharply to approximately 33 million in 2015.",
   "相比之下，年收入至少 100,000 美元的家庭數量先從約 2,900 萬戶下降至 2011年的 2,800 萬戶，之後在 2015 年大幅上升至約 3,300 萬戶。"
  ]
 ]
];
// Curated from Model Essay 1 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "百萬戶 · 美國", "group": "年份", "ticks": 7, "percent": false, "labels": ["2007", "2011", "2015"], "keys": ["低於 $25,000", "$25,000–49,999", "$50,000–74,999", "$75,000–99,999", "$100,000 或以上"]};
export const intro = [["橫軸列出哪幾年？", "先由左至右讀三個年份。每個年份都有同一套收入分組。"], ["五種顏色怎樣劃分家庭？", "按年收入由低至高讀圖例。留意第一組沒有下限，最後一組沒有上限。"], ["柱高量度甚麼？", "沿縱軸由零開始讀，每一大格代表五百萬戶。金額只用來劃分組別。"], [["比較對象", "US households"], ["單位", "millions of households"], ["分組", "five annual income bands"], ["年份", "2007 · 2011 · 2015"]], [["The chart below shows", "The bar chart compares", "這幅柱狀圖比較", "怎樣指出圖表類型？", "把圖表類型放在主語，接 compares 引出比較對象。"], ["the number of households in the US", "the number of US households", "美國家庭的數目", "怎樣縮短地點的寫法？", "把 US 移到 households 前，保留 number，交代數量。"], ["by their annual income", "across five annual income bands", "按五個年收入組別劃分", "如何交代分類方式？", "數清圖例後加入 five，用 bands 表示收入範圍。"]], "用逗號隔開 measured in millions，句末列出三個年份。", "8–9"];
export const decisions = [
 {"mode": "D", "pages": "10–11", "name": "收入分佈", "question": "哪些組別每年都排在後兩位？", "rule": "逐年把五組按戶數排列，再圈出三年都排在第四、第五位的組別。", "operation": "rank", "action": "先找每行的第四和第五位，沿欄核對三年是否相同。", "selection": "*2 *3", "observation": "兩個中間收入組別一直靠後。其餘三組每年都排在前三位。", "cells": "02 03", "fact": "2007 年 · 約相差 700 萬戶", "why": "兩組戶數雖有差距，三年都低於另外三組。用 while 對照兩邊的排名。", "accent": "consistently smaller", "writing": "用 consistently 概括三次都成立的比較。兩個低收入組別仍分別計算。", "link": "while the two", "detailTitle": "兩個收入段的戶數相差多少？", "targets": ["audit", "plot"], "guide": {"columns": [2, 3]}},
 {"mode": "D", "pages": "12–13", "name": "首尾名次", "question": "首位和末位都換過嗎？", "rule": "逐年記下最高和最低的一柱，分開核對兩個位置。", "operation": "rank", "action": "看每行的第一位，再沿第五位所在的欄向下讀。", "selection": "04 11 24 *3", "observation": "首位曾換組。年收入 75,000 至 99,999 美元的一組三年都排最後。", "cells": "24 21", "fact": "2015 年領先約 400 萬戶", "why": "末年的第一位明顯拋離第二位。首位寫變化，末位寫持續。", "accent": "throughout", "writing": "became 配合末年排名，remained 和 throughout 表示三年都成立。", "link": "whereas the", "detailTitle": "末年首兩名相差多少？", "targets": ["detail", "plot"], "guide": {"rows": [2]}},
 {"mode": "S", "pages": "14", "name": "低收入兩組", "question": "怎樣比較起點相近的兩組？", "rule": "先在前三名找出兩個相鄰的收入段，再讀它們在起始年份的戶數。", "operation": "rank", "action": "在 2007 年由最低收入段向右讀，保留兩組各自的數值。", "selection": "00 01", "observation": "兩組約有 2,500 萬和 2,700 萬戶。後一組略多。", "cells": "00 01", "fact": "27 − 25 = 2　·　約相差 200 萬戶", "why": "兩組屬於同一年，可用同一個時間短語，再連接兩個數值。", "accent": "compared with", "writing": "先寫較低收入段的戶數，接 compared with，第二組用 roughly 表示估值。", "link": "compared with", "detailTitle": "把百萬戶換算成萬戶"},
 {"mode": "D", "pages": "15", "name": "首段變化", "question": "到第二個年份，兩組方向一致嗎？", "rule": "固定兩個最低收入段，分別用 2011 年戶數減去 2007 年戶數。", "operation": "steps", "action": "先看第一行頭兩個差值。兩個正數代表兩組都增加。", "selection": "00 01 10 11", "observation": "兩組分別升至接近 2,900 萬和約 3,000 萬戶。", "cells": "10 11", "fact": "低於 $25,000 → $25,000–49,999", "why": "依照上句收入段的次序列數值，讀者便能逐一配對。", "accent": "respectively", "writing": "用 Both groups 合併方向，句末 respectively 提醒讀者按原次序配對。", "link": "reaching just", "detailTitle": "依收入段次序配對數值"},
 {"mode": "D", "pages": "16", "name": "末段變化", "question": "最後一段的變幅和排名如何？", "rule": "把 2015 年與 2011 年同組比較，再把末年兩柱放回五組中排名。", "operation": "steps", "action": "讀第二行頭兩格。把變幅和上一段的升幅比較。", "selection": "10 11 20 21", "observation": "兩個收入段各回落約一百萬戶，仍在末年頭三位。", "cells": "20 21", "fact": "2015 年 · 第三位和第二位", "why": "方向變了，排名仍靠前。用讓步從句保留這兩個觀察。", "accent": "edged down slightly", "writing": "用 edged down slightly 寫小幅回落，再以 although 說明排名仍高。", "link": "although they", "detailTitle": "微跌後仍排在哪裏？"},
 {"mode": "D", "pages": "17", "name": "其餘三組", "question": "餘下三組可以共用一個走勢嗎？", "rule": "按收入次序看後三欄，為每組記下兩段變化的方向。", "operation": "steps", "action": "比較三組的正負號，零代表按刻度估讀時大致持平。", "selection": "*2 *3 *4", "observation": "一組平穩，一組微升，最高收入組先跌後升。", "cells": "02 12 22", "fact": "其中一組幾乎沒有變化", "why": "這條平穩軌跡與先跌後升的組別不同，足以支持分開描述。", "accent": "less uniform movement", "writing": "用 less uniform movement 作段首總結，下文逐組補證據。", "detailTitle": "先核對走勢平穩的一組"},
 {"mode": "D", "pages": "18", "name": "變幅最小的一組", "question": "哪個收入段最穩定？", "rule": "每組都用最高戶數減最低戶數，再找最小的差值。", "operation": "range", "action": "比較五個差值。讀圖所得的零差距仍可能包含輕微波動。", "selection": "*2", "observation": "年收入 50,000 至 74,999 美元的一組每年都在約 2,100 萬戶附近。", "cells": "02 12 22", "fact": "最高值與最低值十分接近", "why": "三根柱頂接近同一高度。保留 almost，避免把估讀寫成絕對相等。", "accent": "almost unchanged", "writing": "用 stayed almost unchanged 描述穩定，再用 at about 補上數值。", "detailTitle": "估讀相同，寫法要多準確？"},
 {"mode": "D", "pages": "18", "name": "末位的範圍", "question": "最低一組的戶數落在哪個範圍？", "rule": "先確認三年的末位，再找該組最低和最高的戶數。", "operation": "rank", "action": "由每行第五位讀回數值，找出可覆蓋三年的短範圍。", "selection": "*3", "observation": "同一收入段連續三次排最後，每年約有 1,400 萬至 1,500 萬戶。", "cells": "03 13 23", "fact": "約 1,400 萬至 1,500 萬戶", "why": "數值略有出入，排名始終相同。用一個範圍便可保留兩點。", "accent": "consistently the smallest group", "writing": "consistently 修飾排名，around 修飾估讀的戶數。", "detailTitle": "用一個範圍涵蓋三年"},
 {"mode": "D", "pages": "19", "name": "方向轉變", "question": "哪一組的兩段變化由負轉正？", "rule": "先找第一段下降的組別，再檢查同一欄第二段的方向。", "operation": "steps", "action": "從負數移到同欄下一格，比較前後兩段變幅。", "selection": "*4", "observation": "最高收入組先減約一百萬戶，再增約五百萬戶。", "cells": "04 14 24", "fact": "29 → 28 → 33 百萬戶", "why": "後段升幅明顯大於前段跌幅，動詞和副詞要反映差別。", "accent": "before rising sharply", "writing": "用 dipped 描述小跌，before rising sharply 把讀者帶到反彈。", "link": "before rising", "detailTitle": "比較跌幅和其後的升幅", "guide": {"columns": [4]}}
];
export const review = [["確認單位和五組年收入。", "逐年核對前三位及末位。", "追蹤兩個最低收入段。", "比較其餘三組的方向。"], "假設某組三年分別有 20、26、20 百萬戶。可否只寫 stayed unchanged？", "首尾相同，中途多了六百萬戶。要寫先升後回到起點。"];
