// T1-006 · Writing Practice / model-essay-6-ielts-task1-bar-charts
export const paragraphs = [
 [
  [
   "The bar chart compares the percentages of Australian men and women in six age groups who did regular physical activity in 2010.",
   "這張柱狀圖比較了 2010 年澳洲男性和女性在六個年齡組中定期進行體育活動的百分比。"
  ]
 ],
 [
  [
   "Overall, women were more active than men in all age groups except 15–24.",
   "整體而言，除了 15 至 24 歲組之外，女性在所有年齡組中都比男性更活躍。"
  ],
  [
   "Male participation was highest among the youngest adults, then fell to a low in middle age before rising gradually, while the female figures remained relatively steady at around 48% to 53%.",
   "男性參與率在最年輕的成年人中最高，之後下降至中年低點，然後逐漸回升；相比之下，女性數據則相對穩定，大約維持在 48% 至 53% 之間。"
  ]
 ],
 [
  [
   "In the 15–24 group, 52.8% of men exercised regularly, compared with 47.7% of women.",
   "在 15 至 24 歲組中， 52.8% 的男性定期運動，而女性則為 47.7% 。"
  ],
  [
   "The pattern then reversed: male participation dropped to 42.2% among 25- to 34-year-olds and reached its lowest point, 39.5%, in the 35–44 category.",
   "之後，這一模式出現逆轉： 25 至 34 歲男性的參與率下降至 42.2% ，並在 35 至 44 歲組達到最低點，為 39.5% 。"
  ],
  [
   "By contrast, the corresponding female rates rose from 48.9% to 52.5%, creating the largest gender gap, at 13 percentage points.",
   "相比之下，相應的女性比率從 48.9% 上升至 52.5% ，形成了最大的性別差距，達13 個百分點。"
  ]
 ],
 [
  [
   "In the older age groups, the male figure recovered from 43.1% for those aged 45–54 to 45.1% among 55–64s and 46.7% among people aged 65 and over.",
   "在較年長的年齡組中，男性數據有所回升： 45 至 54 歲組為 43.1% ， 55 至 64 歲組升至 45.1% ， 65 歲及以上組則達到 46.7% 。"
  ],
  [
   "Women reached their peak in the 45–54 group, at 53.3%, and remained almost as high for 55–64s, at 53.0%.",
   "女性在 45 至 54 歲組達到最高點，為 53.3% ；在 55 至 64 歲組中仍幾乎同樣高，為。"
  ],
  [
   "In the oldest cohort, however, female participation fell to 47.1%, almost matching the male rate.",
   "然而，在最年長的群體中，女性參與率下降至 47.1% ，幾乎與男性比率相同。"
  ]
 ]
];
// Curated from Model Essay 6 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "澳洲 · 恆常運動參與率（%）", "group": "年齡", "ticks": 6, "percent": true, "labels": ["15–24", "25–34", "35–44", "45–54", "55–64", "65+"], "keys": ["男性", "女性"]};
export const intro = [["圖中的六組人怎樣劃分？", "沿年齡由小至大讀。最後一組包括所有年滿 65 歲的人。"], ["每組要比較哪兩個比例？", "按圖例辨認男性及女性的參與率。兩個比例各有自己的分母。"], ["年齡次序等於時間次序嗎？", "六組數字都來自 2010 年。請在同一年比較不同年齡組別。"], [["地點", "Australia"], ["對象", "men and women"], ["分組", "six age groups"], ["活動及時間", "regular physical activity in 2010"]], [["The bar chart below shows", "The bar chart compares", "這幅柱狀圖比較", "用哪個動詞帶出性別比較？", "用 compares 說明要對照兩組參與率。"], ["different age groups", "six age groups", "六個年齡組別", "怎樣把分組寫得具體？", "圖中可數出六組，用 six 取代籠統的 different。"], ["Australian men and women", "the percentages of Australian men and women", "澳洲男性和女性各自的百分比", "怎樣表明比較的是參與率？", "加上 the percentages of，保留兩類參與者及地點。"]], "用 who 引出恆常運動的行為，在句末交代唯一的年份。", "8–10"];
export const decisions = [
 {"mode": "S", "pages": "11–12", "name": "各組的性別差距", "question": "同齡男女的參與率誰較高？", "rule": "每組都用女性比例減男性比例。先數正負值，再決定能否概括。", "operation": "reverse", "action": "從第一行讀到最後一行。正值代表女性較高，負值代表男性較高。", "selection": "00 11 21 31 41 51", "observation": "六組有五個正值。只有 15–24 歲組的男性比例較高。", "cells": "00 01", "fact": "47.7 − 52.8 = −5.1 個百分點", "why": "若寫 all age groups，須緊接例外，才能涵蓋六組的真實關係。", "accent": "except 15–24", "writing": "用 except 指出唯一例外。此處 more active 指恆常運動的參與率較高。", "link": "except 15–24", "detailTitle": "負差值代表哪一方領先？", "targets": ["audit", "detail"], "guide": {"rows": [0]}},
 {"mode": "S", "pages": "13–14", "name": "各自的分佈", "question": "哪一方的參與率較穩定？", "rule": "分別找男女的最高和最低參與率，再比較兩個範圍的寬度。", "operation": "range", "action": "用同一個百分點單位讀兩個差值。再回圖檢查高低點的位置。", "selection": "00 20 50 51 31", "observation": "男性的範圍為 13.3 個百分點，女性為 6.2 個百分點。", "cells": "51 31", "fact": "47.1% 至 53.3%　·　相差 6.2 個百分點", "why": "女性各組的差距較小。原文用 around 約括範圍，最低組的標示值仍是 47.1%。", "accent": "relatively steady", "writing": "用 relatively 說明穩定是兩組相比的結果。年齡分佈不代表個人隨時間改變。", "link": "while the female", "detailTitle": "女性參與率的範圍有多闊？"},
 {"mode": "S", "pages": "15–16", "name": "最年輕一組", "question": "哪一組需要單獨交代？", "rule": "找出不符合多數情況的年齡組，再用原值寫出相反關係。", "operation": "reverse", "action": "沿差值欄找出唯一負數。讀回該行兩個百分比。", "selection": "0*", "observation": "15–24 歲組男性為 52.8%，女性為 47.7%。", "cells": "00 01", "fact": "52.8% ＞ 47.7%", "why": "男性在這組領先，可先寫男性，再補同齡女性的數字。", "accent": "compared with", "writing": "先用 In 限定年齡，再用 compared with 引出第二個比例。", "link": "compared with", "detailTitle": "比較同齡男女的參與率"},
 {"mode": "S", "pages": "16", "name": "男性比例的低點", "question": "哪一組首次換位？男性低點在哪裏？", "rule": "由最年輕組依次比較兩性，找出第一次換位，再沿男性一欄找最低值。", "operation": "reverse", "action": "從負轉正的一行是首次換位。再查男性比例是否在下一組更低。", "selection": "10 11 20", "observation": "25–34 歲組女性開始領先。男性在 35–44 歲組最低。", "cells": "00 10 20", "fact": "52.8% → 42.2% → 39.5%", "why": "換位與男性最低點出現在不同年齡組，需各自標明年齡。", "accent": "The pattern then reversed", "writing": "reversed 交代兩性次序互換，lowest point 再交代男性組內的最低值。", "link": "and reached", "detailTitle": "男性參與率在哪裏最低？"},
 {"mode": "S", "pages": "17–18", "name": "最大差距", "question": "哪組的男女差距最大？", "rule": "每組都用較高值減較低值，比較六個絕對差距，最後查誰較高。", "operation": "distance", "action": "找最大差值。核對女性最高的一組和性別差距最大的一組是否相同。", "selection": "2*", "observation": "35–44 歲組女性為 52.5%，男性為 39.5%，相距最遠。", "cells": "21 20", "fact": "52.5 − 39.5 = 13 個百分點", "why": "相減的是兩個百分比，差距要用百分點。女性最高值出現在另一組。", "accent": "13 percentage points", "writing": "用 corresponding 配對相同年齡組，再以 creating 引出最大差距。", "link": "creating the", "detailTitle": "用百分點量度最大差距", "guide": {"rows": [2]}},
 {"mode": "S", "pages": "19–20", "name": "較年長男性", "question": "男性低點之後的三組有何規律？", "rule": "固定男性一欄，從最低值往較年長的組別讀，逐對檢查大小。", "operation": "across", "action": "先找男性第六位，再讀下方三組比例。留意年齡的先後次序。", "selection": "30 40 50", "observation": "45 歲以上三組男性參與率依次為 43.1%、45.1% 和 46.7%。", "cells": "30 40 50", "fact": "43.1% ＜ 45.1% ＜ 46.7%", "why": "三組依年齡排列時比例逐步較高，句中每個數字都要對應一個年齡段。", "accent": "recovered from", "writing": "用 from 和 to 串連三個比例，保留各組年齡，避免誤解為年度走勢。", "detailTitle": "按年齡排列三個比例"},
 {"mode": "S", "pages": "21", "name": "女性高點", "question": "女性首兩名的距離有多小？", "rule": "先在女性一欄排名，再比較首兩名的精確數字。", "operation": "across", "action": "沿女性一欄找出第一和第二位，核對小數點後的一位。", "selection": "31 41", "observation": "45–54 歲組為 53.3%，55–64 歲組為 53.0%。", "cells": "31 41", "fact": "53.3 − 53.0 = 0.3 個百分點", "why": "差距很小，仍有先後。保留 almost，避免寫成並列。", "accent": "almost as high", "writing": "先把 53.3% 設為基準，再用 almost as high 表示第二組十分接近。", "link": "and remained", "detailTitle": "首兩名相差多少個百分點？"},
 {"mode": "S", "pages": "22", "name": "最接近的一組", "question": "哪個年齡組最接近男女相等？", "rule": "比較六組差距的絕對值，找出最接近零的一行。", "operation": "distance", "action": "檢查最小的差值是否等於零，再讀回兩個原值。", "selection": "5*", "observation": "65 歲或以上女性為 47.1%，男性為 46.7%，女性仍稍高。", "cells": "51 50", "fact": "47.1 − 46.7 = 0.4 個百分點", "why": "兩柱高度極為接近。原數保留一位小數，可以確定仍有微小差距。", "accent": "almost matching", "writing": "用 almost matching 連接兩組比例，避免宣稱兩者完全相等。", "link": "almost matching", "detailTitle": "相差不足一個百分點嗎？", "guide": {"rows": [5]}}
];
export const review = [["分辨年齡組和觀測年份。", "比較整體性別關係及分佈。", "尋找逆轉位置和最大差距。", "查核較年長三組的相近值。"], "某組男性參與率是 51%，女性是 50%。若其餘各組相差至少兩個百分點，這組是否相等？", "這組只相差一個百分點，是最接近的一組，男性仍略高。"];
