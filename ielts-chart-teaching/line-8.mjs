// T1-016 · Writing Practice / model-essay-8-ielts-task1-line-graph · PDF pages in refs
export const paragraphs = [
 [
  ["The line graph illustrates the amount of energy consumed in the United States from six fuel sources between 1980 and 2030, measured in quadrillion units, with later figures projected.", "該折線圖說明了 1980 年至 2030 年間美國六種燃料來源的能源消耗量，單位為千萬億單位，後期數據為預測值。"]
 ],
 [
  ["Overall, petrol and oil remained, and are expected to remain, the dominant fuel source.", "整體而言，汽油和石油一直是、並預計仍將是最主要的燃料來源。"],
  ["Coal and natural gas formed a second tier, though coal is projected to overtake gas after about 2015, while nuclear, solar/wind and hydropower accounted for only small amounts throughout.", "煤和天然氣構成第二梯隊，不過煤預計在約 2015 年後超越天然氣；相反，核能、太陽能／風能和水電在整段期間的消耗量都很小。"]
 ],
 [
  ["In 1980, petrol and oil consumption stood at around 35 quadrillion units, compared with about 20 for natural gas and 16 for coal.", "1980 年，汽油和石油的消耗量約為 35 千萬億單位，相比之下，天然氣約為 20 ，煤約為 16 。"],
  ["After dipping to just over 30 in the mid-1980s, petrol and oil rose steadily, reaching roughly 40 by 2005 and a projected 49 by 2030.", "在 1980 年代中期下降至略高於 30 後，汽油和石油的消耗量穩步上升，到 2005年達到約 40 ，並預計到 2030 年達到 49 。"],
  ["Coal followed a gentler upward path, increasing to about 22 in the mid-1990s, remaining close to that level for several years, and then rising to approximately 32 by the end.", "煤的上升趨勢較為溫和，在 1990 年代中期增至約 22 ，之後數年保持在接近該水平，最後升至約 32 。"],
  ["Natural gas fluctuated around the low twenties before leveling off at about 25 from 2015 onwards.", "天然氣在二十出頭的水平附近波動，之後從 2015 年起穩定在約 25 。"]
 ],
 [
  ["The remaining fuels were much less significant.", "其餘燃料的消耗量明顯小得多。"],
  ["Nuclear power climbed gradually from around 4 to about 8–9 units.", "核能由約 4 逐漸上升至約 8 至 9 個單位。"],
  ["Solar/wind also rose modestly to around 6, whereas hydropower fluctuated slightly and finished at roughly 4.", "太陽能／風能也溫和上升至約 6 ；相反，水電只是輕微波動，最後約為 4 。"]
 ]
];
export const labels = ["汽油及石油", "煤", "天然氣", "核能", "太陽能及風能", "水電"];
export const units = ["千萬億單位"];
export const scope = ["美國六種能源", "能源消耗量", "1980–2030", "2008 年報告及其預測"];
export const goals = ["按原報告區分紀錄及預測，再找出高低組", "比較高位與中間兩線的交會", "逐一檢查低位三線的實際變幅"];
export const refs = ["2–3", "3–5", "3–6", "3–7"];
export const transfer = "一份 2008 年報告預測 2020 年用量為 26。今天看這張圖，可把 26 當成實際用量嗎？";
export const answer = "仍要寫成當時的預測。要報告實際用量，需要另一份實績資料。";
export const intro = [
 ["六條線各指哪種能源？", "逐一核對線名。汽油及石油合為一組，太陽能及風能也合為一組。"],
 ["哪些讀數屬於預測？", "依 2008 年報告的時間看，2005 年為最後一個較早刻度，2010 年起的點屬預測。"],
 ["縱軸的單位有多大？", "每一大格為 5 個 quadrillion units。沿同一刻度比較高低兩組。"]
];
export const phrases = [
 ["The graph below gives information", "The line graph illustrates", "這張折線圖說明", "用 illustrates 接量度對象。"],
 ["consumption of energy in the USA", "the amount of energy consumed in the United States", "美國消耗的能源總量", "把 consumption 改成 consumed，並寫出國家的全名。"],
 ["with projections until 2030", "with later figures projected", "較後的數值為預測", "在時間範圍後補充 projected，保留原報告的預測角度。"]
];
// Each decision links a selection rule, comparison, plot check, close reading and writing move.
export const decisions = [
 [
  "跨期首位", "紀錄期和預測期的首位相同嗎？", "先在每個紀錄年份比較六線，再在預測區重做一次。",
  "r*:0-a", "t0:0-a", "汽油及石油在兩段都高於其他能源，初期曾短暫回落。", "r*:05a", "起點、最後一個報告前刻度和預測終點均由同一組領先。",
  "are expected to remain", "用 remained 寫紀錄，再用 are expected to remain 把判斷延伸至預測期。", "and are expected"
 ],
 [
  "分組與交會", "其餘五條線可按高度分成幾組？", "在各年份找高低組之間的空隙，再比較中間兩線在預測期的次序。",
  "r*:0-a", "t12:5-a", "煤與天然氣高於底部三線。兩者在 2015 年附近接近，之後煤預計領先。", "g12:789a r*:a", "2015 年兩者約為 25，2030 年煤預計高約 7。底部三項各自低於 10。",
  "a second tier", "先用 a second tier 分組，再用 though 交代中間兩線的預期變動。", "though coal"
 ],
 [
  "起點分層", "1980 年的前三位相距多遠？", "在第一個刻度排出六項，再計算前三位之間的兩個差距。",
  "r*:0", "t021:0", "汽油及石油約 35，天然氣約 20，煤約 16。", "g02:0 g21:0", "第一和第二相距約 15，第二和第三只差約 4。",
  "stood at", "用 stood at 先寫起點最高值，再按名次配對另外兩項。", "compared with about"
 ],
 [
  "低點與回升", "最高一組何時見低？回升延續到哪裏？", "找出首位，逐段查最低點，再把報告前的讀數和預測分開。",
  "r*:0 v0:0-5", "t0:0-a", "汽油及石油在 1985 年約為 31，之後整體回升，2005 年約為 40。", "d0:15 d0:5a", "低位至 2005 年增約 9。到 2030 年預計再增約 9，中途有輕微起伏。",
  "a projected", "用 After dipping 寫出起初回落，在最後一個數字前加 projected。", "and a projected"
 ],
 [
  "中段平台", "中間兩線中，哪一條先升至約 22 並持平？", "從首年第二、三位向右，逐段比較兩條線在九十年代中期前後的變化。",
  "r*:0 s1:1-6 s2:1-6", "t1:0-a", "煤升到約 22 後維持數年，之後預計再度上升。", "d1:35 d1:5a", "1995 至 2005 年大致持平，之後預計升至約 32。",
  "remaining close to", "用 remaining close to that level 承接前一數值，末段讀作預測。", "and then rising"
 ],
 [
  "預測平台", "中間兩線哪一條最後趨平？", "比較兩線在預測期的相鄰差值，找出連續接近零的區段。",
  "s1:6-a s2:6-a", "t2:0-a", "天然氣早期在 20 附近起伏，預計從 2015 年起停在約 25。", "v2:7-a", "最後四個預測點幾乎同高，這段才適合概括為平台。",
  "leveling off", "用 before 分開波動和平台，from 2015 onwards 標明平台起點。", "before leveling"
 ],
 [
  "低位組", "餘下三條線與中間組相差多遠？", "找出每年排在第三及第四的讀數，再核對低位組各自的最高值。",
  "r*:0-a", "t345:0-a", "核能、太陽能及風能、水電全期都集中在 10 以下。", "v3:0-a v4:0-a v5:0-a", "三組最高值都低於 10，明顯低於中間兩組的起點。",
  "much less significant", "用 remaining 承接前段已寫的三項，less significant 指用量較少。"
 ],
 [
  "低位首項", "低位三項之中，哪項預測終點最高？", "固定預測終點排出三項，再沿最高的一條線回查起點與平台。",
  "r345:a", "t3:0-a", "核能由約 4 逐步升至約 7 至 8，末段預計再略升。", "d3:0a", "最後的位置介乎 8 和 9，適合用範圍表達估值。",
  "about 8–9 units", "用 gradually 概括長期方向，保留 about 和範圍，終點按預測理解。", "to about 8"
 ],
 [
  "末兩項", "另外兩項的首尾變幅接近嗎？", "排除已寫的核能，量度餘下兩項首尾差，再逐段查找小幅起伏。",
  "d45:0a", "t45:0-a", "太陽能及風能整體上升，水電在低位徘徊。", "r45:a", "到 2030 年，兩者預計分別約為 6 至 7 和 4，宜保留約數。",
  "whereas", "用 modestly 限定升幅，再用 whereas 引出水電的輕微波動。", "whereas hydropower"
 ],
];
