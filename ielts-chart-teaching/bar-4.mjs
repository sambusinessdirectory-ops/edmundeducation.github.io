// T1-004 · Writing Practice / model-essay-4-ielts-task1-bar-charts
export const paragraphs = [
 [
  ["The bar chart compares the percentages of households living in owner-occupied and rented accommodation in England and Wales between 1918 and 2011.","這張柱狀圖比較了 1918 年至 2011 年間，英格蘭和威爾斯居住在自有住房和租住住房中的家庭比例。"]
 ],
 [
  ["Overall, home ownership followed a clear upward trajectory for most of the period, whereas renting moved in the opposite direction.","整體而言，在大部分期間，自有住房比例呈現明顯上升趨勢；相反，租住住房比例則朝相反方向變化。"],
  ["The two categories were equal in 1971, after which ownership became dominant, although it slipped slightly in the final year.","這兩個類別在 1971 年持平；其後，自有住房成為主導類別，儘管它在最後一年略有回落。"]
 ],
 [
  ["In 1918, renting accounted for by far the larger share, at just under four fifths of households, while ownership stood at only about 22%.","在 1918 年，租住住房佔明顯較大的比例，略低於五分之四；而自有住房比例僅約為 22% 。"],
  ["By 1939 and 1953, the rental figure had fallen to around 68%, with owner-occupation rising to roughly 31–32%.","到 1939 年和 1953 年，租住住房比例已下降至約 68% ，而自有住房比例則上升至約 31% 至 32% 。"],
  ["The gap narrowed further in 1961, when about 42% of households owned their homes, compared with just under 60% that rented.","到 1961 年，兩者之間的差距進一步收窄，當時約 42% 的家庭擁有自己的住房，而租住住房的比例則略低於 60% 。"]
 ],
 [
  ["The turning point came in 1971, when both categories stood at exactly 50%.","轉折點出現在 1971 年，當時兩個類別的比例均為 50% 。"],
  ["Thereafter, ownership climbed to approximately 60% in 1981 and almost 70% in 2001, reaching its peak.","此後，自有住房比例在 1981 年上升至約 60% ，並在 2001 年接近 70% ，達最高點。"],
  ["By contrast, renting declined to just over 30% by 2001.","相比之下，租住住房比例到 2001 年下降至略高於 30% 。"],
  ["In 2011, however, the pattern changed modestly: ownership decreased to about 64%, while renting recovered to around 36%.","然而，到 2011 年，這一模式出現了輕微變化：自有住房比例下降至約 64% ，而租住住房比例則回升至約 36% 。"]
 ]
];
// Curated from Model Essay 4 · Bar Charts. Page references refer to the printed analysis.
export const spec = {"unit": "英格蘭及威爾斯 · 家庭百分比", "group": "年份", "ticks": 9, "percent": true, "labels": ["1918", "1939", "1953", "1961", "1971", "1981", "1991", "2001", "2011"], "keys": ["自置居所", "租住居所"]};
export const intro = [
 ["哪兩種住屋方式構成一組？","每年各有兩柱。先用圖例配對自置與租住，再沿各年份核對同一顏色。"],
 ["年份之間相隔多久？","先讀首尾年份，再讀中間的觀測年份。圖上等距排列，實際間隔各有不同。"],
 ["兩柱的百分比以誰為基數？","每年都以英格蘭及威爾斯的家庭為基數。同一年的兩項合計約為 100%。"],
 [["地點","England and Wales"],["比較對象","households"],["住屋方式","owned or rented accommodation"],["時段","1918–2011"]],
 [["The chart below shows","The bar chart compares","這幅柱狀圖比較","如何指出兩類資料的關係？","用 compares 提示讀者接下來會比較兩種住屋方式。"],["the percentage of households","the percentages of households","各類家庭的百分比","為甚麼用複數？","兩種住屋方式各有一個比例，用 percentages 引出多組數據。"],["owned accommodation","owner-occupied accommodation","業主自住的居所","如何表明業主自住？","用 owner-occupied 修飾 accommodation，保留居住者與業主的關係。"]],
 "把住屋方式放在 living in 後面，最後補上地點和時段。",
 "8–10"
];
export const objectives="追蹤兩種住屋方式的領先位置|量度早段差距，找出相等年份|檢查後段高點和末年方向";
export const decisions=[
 [
  "11–13","D","整段方向","兩類家庭的比例如何變化？","先比較首尾，再逐段檢查同一類的升跌方向有沒有改變。",
  "steps","逐行對照兩欄正負號，留意持平的一段和最後一段。","0* 7* 8*","自置比例大致上升，租住比例大致下降。結尾的方向與早段不同。",
  "00 70 80","約 23% → 69% → 64%","自置比例在末段回落。用限定詞保留整體方向和局部例外。",
  "for most of the period","for most of the period 容許個別年份持平或逆轉。用 whereas 引出另一類。","自置比例何時開始回落？",{"link":"whereas renting","targets":["detail","plot"],"guide":{"rows":[7,8]}},
  "0* 8*,0*,1*,2*,3*,4*,5*,6*,7*,8*|00 20 30 40 50 60/自置比例多次上升|1*/1939 至 1953 年大致持平|7*/末段自置下降，租住上升|70 71/方向逆轉，概括時要保留例外"
 ],
 [
  "14–15","D","領先位置","在哪一年兩類家庭的比例相同？","逐年以自置減租住，找出零差距，再比較該年前後的正負號。",
  "gap","先定位零，再讀相鄰兩行。最後核對自置比例有沒有回落。","3* 4* 5* 8*","1971 年兩者各佔一半。其後的觀測年份自置比例較高。",
  "40 41","50% − 50% = 0 個百分點","這一年可把正文分成前後兩段。末年自置比例回落，仍然領先。",
  "after which","after which 接在 1971 後交代後續排名，although 補充末年回落。","核對領先位置轉換的一年",{"link":"after which","targets":["detail","plot"],"guide":{"rows":[4]}},
  "0*,1*,2*,3*,4*,5*,6*,7*,8*|*2/自置減租住，先找零|42/1971 年　50 − 50 = 0|32 52/前後兩期　負值 → 正值|70 80/末年自置仍領先，比例略為回落"
 ],
 [
  "16","S","起點差距","起始年份哪一類領先？幅度有多大？","在最早一年讀兩柱，把較高的一項與五分之四比較。",
  "distance","看第一行的差值。核對較高的一柱是否達到 80%。","0*","租住比例約 77%，比自置高逾五十個百分點。",
  "01 00","約 77% ＜ 4/5","租住比例接近八成。自置約 22–23%，兩者相距很遠。",
  "by far","by far 突出差距，just under 指出比例略低於八成。","租住比例接近五分之四嗎？",{"link":"while ownership","targets":["detail","plot"]},
  "00,01|00 01/1918 年　自置約 23%，租住約 77%|02/兩者相差約 54 個百分點|01/77% 略低於五分之四"
 ],
 [
  "17","D","相近年份","早段哪些年份可以合寫？","從起點向後看，找出相鄰兩個觀測年份的兩組比例都相近的位置。",
  "steps","先找兩欄差值都接近零的一行，讀清這一行連接的兩年。","1* 2*","1939 和 1953 年的租住比例均約 68%，自置約 32%。",
  "11 21","兩次讀數同為約 68%","兩個觀測點相近，可共用一組數值。圖中沒有列出期間每一年的資料。",
  "roughly 31–32%","把兩個年份放在句首，再用 with 補上另一類家庭的比例。","比較早段兩年的租住比例",{"link":"with owner-occupation","targets":["detail","plot"]},
  "0*,1*,2*,3*|00 01/第一段兩項方向相反|1*/第二段兩個差值均接近零|1*/合寫 1939 年和 1953 年"
 ],
 [
  "17","D","相等前的差距","接近平分之前，差距如何改變？","找出差距為零之前的最後兩次讀數，分別計算較高值減較低值。",
  "distance","對照 1953 和 1961 兩行。兩組比例接近時，差值會縮小。","2* 3*","1961 年自置約 41–42%，租住略低於 60%。兩者比 1953 年更接近。",
  "30 31","約 36 個百分點 → 約 18 個百分點","前一次差距已較起點小，這一次再縮小，適合補上 further。",
  "narrowed further","用 gap 作主語，narrowed further 交代兩者的距離繼續縮小。","差距縮小了多少？",{},
  "2*,3*|22/1953 年　68 − 32 = 36|32/1961 年　59 − 41 = 18|22 32/差距由約 36 縮至 18 個百分點"
 ],
 [
  "18","S","相等的一年","如何確認這一年的兩柱完全相同？","找差值為零的一行，再對照兩根柱頂是否同時落在標示的刻度上。",
  "distance","先看差值，再回到原圖核對 50% 水平線。","4*","1971 年兩根柱頂同在 50% 線上。",
  "40 41","50% ＋ 50% = 100%","同一刻度和相同柱高共同支持精確表達。",
  "exactly 50%","用 both categories 作主語，exactly 限定共同的百分比。","兩個比例如何組成整體？",{"link":"when both","guide":{"rows":[4]}},
  "3*,4*,5*|32 42 52/比較平分前後的距離|42/1971 年差距為零|40 41/各佔 50%，合計 100%"
 ],
 [
  "18","D","自置比例的高點","平分之後，哪一次自置比例最高？","沿自置一欄比較平分後各年，找最大值並檢查其後一年。",
  "across","找到自置第一位，再看它與 70% 的差距和末年讀數。","50 60 70 80","自置由 1981 年約六成上升至 2001 年接近七成，之後回落。",
  "50 70 80","60% → 約 69% → 64%","2001 年高於前後兩次讀數，也高於其餘各年，才可稱為高峰。",
  "reaching its peak","用 almost 70% 交代高度，再用 reaching its peak 概括位置。","比較高點前後的自置比例",{"guide":{"rows":[7]}},
  "50,60,70,80|50 60 70 80/由 1981 年起沿自置一欄找最高值|70/2001 年約 69%，略低於七成|70 80/末年回落至約 64%"
 ],
 [
  "19","D","租住比例的對照","自置比例最高時，另一類在甚麼位置？","固定上一句找到的年份，讀另一欄，再檢查它在全期的名次。",
  "across","找出自置最高的一行，再看同一行租住是否最低。","51 61 71","2001 年租住比例約 31%，在全期最低，稍高於三成。",
  "51 71","約 40% → 31%","終點在 30% 略上方，數值和方向都與自置形成對照。",
  "just over 30%","用 By contrast 接回上一句。just over 表示數值稍高於整數基準。","租住比例離三成有多遠？",{},
  "*0,*1|70/自置第一位　2001 年|71/橫向核對租住　同年排最後|7*/約 69% 與 31% 互相對應"
 ],
 [
  "19","D","最後兩年","末年方向和名次同時改變嗎？","先檢查最後兩年的升跌，再比較末年兩項比例的大小。",
  "steps","最後一行兩個符號與前一段相反。回圖核對誰仍高於一半。","7* 8*","自置回落至約 64%，租住回升至約 36%。自置仍過半。",
  "70 80","約 69% → 64%　·　下降約 5 個百分點","末段升跌方向改變，兩類家庭的領先次序保留。",
  "changed modestly","however 提示末段有變，modestly 限定變幅，再逐項交代終點。","自置比例回落了多少？",{"link":"ownership decreased","targets":["audit","plot"],"guide":{"rows":[7,8]}},
  "6* 7*,7* 8*|6*/前一段　自置略升，租住略跌|7*/末段　自置跌，租住升|70 71/相反方向，各約五個百分點"
 ],
];
export const review = [["核對住屋方式與年份。", "先看方向，再找相等的位置。", "比較平分前的差距。", "檢查高峰和末段回落。"], "假設兩次觀測中自置比例由 48% 升至 55%，中間沒有資料。能否指定哪一年剛好平分？", "只能確定兩次觀測的領先者不同。缺少中間讀數，無法指定平分年份。"];
