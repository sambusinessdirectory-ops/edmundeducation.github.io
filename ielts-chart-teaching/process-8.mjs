// T1-031 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[986,1088];
export const question="The diagrams below show the life cycle of a species of large fish called the salmon.";
export const scope=[
 ["主體","鮭魚的生命週期"],
 ["地點","河流及海洋"],
 ["時間","月和年"],
 ["體長","厘米"]
];
export const goals=["把生長階段、棲息地和量度單位分開","跟隨淡水階段及體長變化","追蹤海洋階段與回程"];
export const transfer=["若另一幅圖只列出三種體長，卻沒有月份或年份，可否推算一個週期有多久？","只能比較體長。欠缺時間標籤，便無法由長度推算每段歷時。"];
export const intro=["主圖和下方圖例各提供甚麼？","先看地點框，再讀下方編號。按月份、年份和厘米分開整理數字。","A C E G+H+I","把地點和體長分開讀","主圖列出棲息地和時間。底部圖例把三個生長階段配上體長。"];
export const phrases=[
 ["The diagrams below show","The diagrams illustrate","這些圖表說明","保留複數 diagrams，動詞用 illustrate。"],
 ["a species of large fish called the salmon","the life cycle of the salmon","鮭魚的生命週期","以物種名稱直接交代主題。"],
 ["the life cycle","the habitats, durations and sizes","棲息地、歷時與體型","按主圖和圖例列出三種資料，放在 showing 後。"]
];
export const nodes={
 A:[302,4,360,347,"Upper river","上游"],
 B:[141,294,141,72,"Fry","幼魚","1"],
 C:[50,415,340,225,"Lower river","下游"],
 D:[240,732,203,115,"Smolt","銀化幼鮭","2"],
 E:[620,690,344,198,"Open sea","外海"],
 F:[512,484,240,119,"Adult salmon","成年鮭魚","3"],
 G:[68,910,122,160,"Fry · 3–8 cm","幼魚體長","1"],
 H:[352,910,160,163,"Smolt · 12–15 cm","銀化幼鮭體長","2"],
 I:[679,908,235,164,"Adult · 70–76 cm","成魚體長","3"],
 J:[501,86,135,63,"5–6 months","上游約五至六個月"],
 K:[86,519,99,64,"4 years","下游約四年"],
 L:[643,768,81,61,"5 years","外海約五年"],
 M:[394,292,237,42,"Salmon eggs","鮭魚卵"],
 N:[330,20,155,63,"Slow water","上游水流緩慢"],
 O:[83,430,146,63,"Fast water","下游水流較急"],
 P:[320,153,323,128,"Reeds and stones","蘆葦和小石頭"]
};
export const edges={
 AB:["M295 142C223 158 184 204 185 290","Eggs hatch into fry.","魚卵孵化成幼魚。"],
 BC:["M231 371V411","Fry move downstream.","幼魚移到下游。"],
 CD:["M232 645Q224 716 293 749","Young fish develop into smolt.","幼魚成長為銀化幼鮭。"],
 DE:["M462 805C535 874 504 779 601 794","Smolt migrate to the sea.","銀化幼鮭移往外海。"],
 FA:["M497 523C396 457 494 452 435 361","Adults return upstream.","成魚游回上游。","回程 · 成魚"]
};
export const decisions=[
 ["階段與地點","如何分辨生長階段和生活環境？","先依底部編號讀出魚名，再沿主圖追蹤棲息地。最後查回程箭頭指向哪裏。","G H I A C E","AB BC CD DE E+F FA","三個名稱依次是 fry、smolt 和 adult salmon。路線由淡水到外海，再回上游。","A+C E+F FA M","主圖的三個地點框和圖例的三種魚名分別交代環境和成長。","three named growth stages","先用破折號列魚名，再用 move 和 returning 連起遷徙方向。","from freshwater"],
 ["歷時與增長","哪一段歷時最久？哪一次體長變化最大？","只把時間相加。將月份換成年後比較歷時，再按編號比較三段體長。","J K L G H I","J+K+L K+L","約四年加五年，再加五至六個月，合共約九年半。外海階段最長。","G+H H+I","幼魚到銀化幼鮭的長度差，遠小於銀化幼鮭到成魚的差。","roughly","各段時間都是約數，合計保留 roughly。用 with 補充兩項觀察。","with the longest"],
 ["產卵環境","卵旁的三個標籤各指向甚麼？","先找 eggs 的位置，再核對同一框內的環境和水流。","A M P","M+P","魚卵靠近蘆葦和小石頭。兩支引線只標示環境。","N+P","上游水流緩慢，蘆葦和小石頭在同一產卵環境。","where","先寫產卵地點，再以 where 補充該處的環境。","where slow"],
 ["孵化時間","第一段時間和第一個體長如何配對？","從上游框讀月份，沿箭嘴找到一號魚，再到圖例查厘米。","J M B G","J AB","約五至六個月後，卵孵化成一號幼魚。","B+G","體長是 3 至 8 厘米。切勿把月份配給長度。","hatch into","After 接歷時，measuring 引出體長，分清兩個範圍。","measuring only"],
 ["水流快慢","幼魚移到的河段有何不同？","先看一號魚下方的箭嘴，再把兩個河段括號內的形容詞放在一起。","B N O","BC","幼魚往下游移動，抵達水流較快的河段。","N+O","slow moving 和 fast flowing 描述水流速度，沒有量度魚游動的速度。","downstream","用 downstream 寫方向，逗號後補充該河段的特徵。","a faster-flowing"],
 ["下游成長","魚離開下游時應配哪組數字？","先讀下游的年份，再找離開該框後的編號，按編號查體長。","K D H","K CD","幼魚在下游生活約四年，長成第二階段的 smolt。","D+H","smolt 指入海前的發育階段，體長約 12 至 15 厘米。","growing into","用 there 回指下游，以 growing into 接生長結果。","growing into"],
 ["海陸分界","哪個移動可作新一段的開端？","找最後一條離開淡水環境的路，核對魚名和下一個地點。","C D E","CD DE","第二階段的魚由河流移向外海，生活環境改變。","D+E","以淡水階段作承接，讓 smolt 作主語。","migrate","用 Following 回顧上段，migrate to 引出新棲息地。"],
 ["海洋歷時","外海階段比河流各段長嗎？","逐框讀出時間，分清月和年，再查外海之後的生長階段。","J K L","J+K+L","外海約五年，比下游約四年多一年，也長於上游的數月。","E+F I","外海對應成魚發育期。由第三個編號確認成長結果。","longest single phase","先比較各段歷時，再用 during which 說明期內的發育。","during which"],
 ["體長差距","用哪兩組範圍支持明顯增長？","只讀圖例的厘米數。將第二組上限和第三組下限作保守比較。","H I","H+I","即使以 15 厘米和 70 厘米比較，兩個範圍仍相隔 55 厘米。","F+I","成魚體長為 70 至 76 厘米，這是達到的長度。","markedly","用 markedly 表達明顯差距，to 接最終範圍。"],
 ["回程與繁殖","甚麼動作讓下一代重新開始？","先找成魚，再沿指向上游的箭頭走。找能夠接回第一段的標籤。","F A M","FA","成魚游回上游，回程到此停止。","M AB","產下魚卵後，下一代才會再次孵化。","restart the cycle","用 where 接回上游，lay eggs 與 restart 並列。","where they"]
];
export const paragraphs=[
 [["The diagrams illustrate the life cycle of the salmon, showing the habitats, durations and sizes associated with its main developmental stages.","這些圖表說明鮭魚的生命週期，展示其主要發育階段所對應的棲息地、所需時間和體型大小。"]],
 [["Overall, salmon pass through three named growth stages—fry, smolt and adult salmon—and move from freshwater rivers to the open sea before returning upstream to reproduce.","整體而言，鮭魚會經歷三個有名稱的成長階段 —— 幼魚、銀化幼鮭和成年鮭魚，並從淡水河流移往開闊海域，之後再逆流返回繁殖。"],["The cycle lasts roughly nine and a half years, with the longest period spent in the sea and most growth occurring during the marine phase.","整個週期大約持續九年半，其中最長的階段是在海中度過，而大部分體型增長也發生在海洋階段。"]],
 [["At the beginning, salmon eggs are laid in the upper river, where slow-moving water, reeds and small stones provide the spawning environment.","一開始，鮭魚卵被產在上游河段；那裡水流緩慢，並有蘆葦和小石頭，為產卵提供合適環境。"],["After approximately five to six months, they hatch into fry, measuring only 3–8 cm.","大約五至六個月後，魚卵孵化成幼魚，體長只有三至八厘米。"],["These young fish then move downstream to the lower river, a faster-flowing area.","這些幼魚接著向下游移動，到達水流較快的下游河段。"],["They remain there for about four years, growing into smolt of around 12–15 cm.","牠們會在那裡停留大約四年，並成長為體長約十二至十五厘米的銀化幼鮭。"]],
 [["Following this freshwater stage, the smolt migrate to the open sea.","在完成這個淡水階段後，銀化幼鮭會遷徙到開闊海域。"],["This is the longest single phase, lasting about five years, during which they develop into adult salmon.","這是最長的單一階段，持續約五年；在此期間，牠們發育成成年鮭魚。"],["By this point, their length has increased markedly to 70–76 cm.","到這個階段，牠們的體長已明顯增加到七十至七十六厘米。"],["Finally, the mature fish swim back to the upper river, where they lay eggs and restart the cycle.","最後，成熟的鮭魚會游回上游河段，在那裡產卵並重新開始整個週期。"]]
];
