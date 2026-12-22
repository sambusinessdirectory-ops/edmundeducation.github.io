// T1-026 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1074,1255];
export const question="The diagram below shows the manufacturing process for making sugar from sugar cane.";
export const scope=[
 ["原料","甘蔗"],
 ["產品","糖"],
 ["範圍","種植至成品"],
 ["讀圖依據","工序編號"]
];
export const goals=["按編號判斷分支與總步數","由種植追蹤至榨汁","找出汁液到晶體的變化"];
export const transfer=["若另一幅圖把兩台機器分別標為第 2 和第 3 步，中間又有單向箭嘴，應怎樣寫？","兩個編號和方向箭嘴表示接續工序。用 then 連接兩步，並說明上一部機器的產物。"];
export const intro=["圖中哪個詞指原料，哪個指產品？","讀標題，沿着編號找出甘蔗首次出現的位置和成品所在的格子。","A H","由甘蔗到糖","先辨認 sugar cane 和 sugar，再用 from 連接成品與原料。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","用 illustrates 接名詞 process。"],
 ["the manufacturing process for making sugar","the process by which sugar is produced","糖的製造過程","用 by which 連接 process 與被動句。"],
 ["from sugar cane","from sugar cane","以甘蔗為原料","保留原料名稱，放在 produced 後。"]
];
export const nodes={
 A:[420,66,277,216,"Growing","種植","1"],
 B:[174,350,345,188,"By machine","機械收割","2"],
 C:[560,321,184,221,"By hand","人手收割","2"],
 D:[365,605,240,269,"Crushing","壓榨取汁","3"],
 E:[671,770,246,226,"Purifying","淨化蔗汁","4"],
 F:[517,912,244,328,"Evaporator","蒸發濃縮","5"],
 G:[286,996,208,240,"Centrifuge","分離晶體","6"],
 H:[109,763,240,229,"Drying and cooling","乾燥及冷卻","7"],
 I:[440,342,138,44,"Harvesting","收割","2"],
 J:[450,93,142,29,"12–18 months","十二至十八個月"],
 K:[381,782,175,86,"Juice","蔗汁"],
 L:[513,918,230,62,"Syrup","糖漿"],
 M:[283,994,209,82,"Sugar crystals","糖晶體"]
};
export const edges={
 AB:["M487 294L455 332","A machine harvests the cane.","機械收割甘蔗。","方法一"],
 AC:["M531 294L562 331","Workers harvest it by hand.","工人用手收割甘蔗。","方法二"],
 BD:["M457 553L490 591","The harvested cane is crushed.","機械收割後送去壓榨。","匯合 · 第三步"],
 CD:["M562 553L531 591","The same crusher takes this crop.","人手收割後也送去壓榨。","匯合 · 第三步"],
 DE:["M576 856L738 799","The juice passes through a filter.","蔗汁通過石灰石過濾器。"],
 EF:["M788 1018L743 1072","The juice thickens into syrup.","蔗汁在蒸發器中濃縮成糖漿。"],
 FG:["M545 1140H481","Crystals are separated from syrup.","離心機分出糖晶體。"],
 GH:["M268 1062L223 1008","The crystals are dried and cooled.","糖晶體經乾燥及冷卻。"]
};
export const decisions=[
 ["工序數目","兩幅收割圖應計作幾步？","按編號數工序。先找兩圖共用的數字，再查兩條路是否通往同一站。","A I B+C D E F G H","I AB BD AC CD DE EF FG GH","收割方法有兩種，兩路都通向壓榨。全圖共七個編號，產品沒有回流。","A+H","第一步種植，最後一步同時列出乾燥和冷卻。","seven-stage","把 seven-stage 放在 process 前，配合 begins with 和 ends with。","that begins"],
 ["分組準則","農業與加工可在哪裏分開？","先找仍在處理整株甘蔗的工序，再找第一次產生液體的設備。","A I D K","I AB BD AC CD","種植及收割屬農業階段，壓榨開始改變原料形態。","DE EF FG GH","正文可先寫到榨汁，再用蔗汁接到淨化、濃縮及分離。","an agricultural phase","用 from 和 to 對照兩階段，再用一組並列動詞概括加工。","to an industrial"],
 ["時間範圍","十二至十八個月指哪一段？","把月份配回同一編號的標題，找出下一步開始的位置。","J A I","J+A","月份印在 Growing 下方，只量度生長期。","AB AC","成熟後才收割，圖中沒有交代整個製糖過程需時多久。","for 12 to 18 months","for 接持續時間，until 引出完成生長的條件。","until it"],
 ["分岔讀法","兩種收割方法有先後次序嗎？","先停在共用編號。由同一起點分兩次追蹤，每次都查清下一站。","I A B+C","I AB BD AC CD","沿第一路看機械收割，再回到甘蔗看人手收割。兩路在第三步匯合。","B+C","兩圖並列在第二步，兩種方法可擇一描述。","one of two ways","先預告兩種方法，再用 mechanically 和 manually 配合 or。","or manually"],
 ["段落交接","兩條路匯合後得到甚麼？","沿兩個收割圖下方的箭嘴找集合點，再讀出口旁的標籤。","B+C D","BD CD","兩種方法收割的甘蔗均可進入壓榨機。","D K","出口標明 Juice。用這個新物料結束首段，下一段沿用它。","squeezes out","先用 is crushed 寫原料，再用 this step 引出榨汁的結果。","and this step"],
 ["淨化方法","蔗汁離開壓榨機後流經甚麼？","沿蔗汁右邊的箭嘴前進，區分設備名稱與工序名稱。","K E","DE","第四步的作用是淨化，使用的設備是石灰石過濾器。","K+E","蔗汁是被處理的物料，過濾器用來說明方法。","by passing through","用 The extracted juice 承上，by 接動名詞解釋淨化方法。","by passing"],
 ["蒸發結果","加熱後的液體改稱甚麼？","由過濾器追到下一台設備，讀括號內的前後兩個名詞。","E F L","EF","蒸發器加熱蔗汁，水分減少後液體變成糖漿。","K+L","對照 juice 和 syrup，寫出液體濃縮前後的名稱。","becomes syrup","用 where 指回蒸發器，以 becomes 表達形態改變。","where excess"],
 ["分離對象","離心機把哪兩部分分開？","沿下方向左的箭嘴追蹤。讀第六步括號內動詞後的兩個名詞。","L G M","FG","糖漿進入離心機，晶體與餘下的糖漿分開。","L+M","糖漿是輸入物。晶體會進入下一步。","separates","用 which 指回離心機，再寫 separates A from B。","which separates"],
 ["最後工序","哪些物料接受最後兩個動作？","核對第六步分出的物質與第七步的兩個動詞。","M H","GH","分出的晶體經乾燥及冷卻，成為糖。","M+H","兩個動作共用同一編號和主語。","dried and cooled","兩個過去分詞共用 are，再以 leaving 引出結果。","leaving the"]
];
export const paragraphs=[
 [["The diagram illustrates the process by which sugar is produced from sugar cane.","該圖說明糖是如何由甘蔗製成的。"]],
 [["Overall, the production of sugar is a linear, seven-stage process that begins with growing cane and ends with drying and cooling the finished crystals.","整體而言，糖的生產是一個線性的七階段流程，從種植甘蔗開始，最後以乾燥和冷卻成品糖晶體結束。"],["Broadly, it moves from an agricultural phase, involving cultivation and harvesting, to an industrial phase in which juice is extracted, purified, thickened and separated.","大致來說，這個流程由涉及栽培和收割的農業階段，轉向工業階段；在工業階段中，汁液會被提取、淨化、濃縮並分離。"]],
 [["First, sugar cane is grown for 12 to 18 months until it reaches maturity.","首先，甘蔗會被種植十二至十八個月，直到成熟。"],["It is then harvested in one of two ways: mechanically, with a vehicle cutting and loading the crop, or manually, with workers cutting the stalks by hand.","然後，甘蔗會以兩種方式之一被收割：一種是機械收割，由車輛切割並裝載作物；另一種是人工收割，由工人用手切割甘蔗莖。"],["After harvesting, the cane is crushed in a machine, and this step squeezes out the juice required for the later stages.","收割後，甘蔗會在機器中被壓碎，而這一步會擠出後續階段所需的汁液。"]],
 [["The extracted juice is next purified by passing through a limestone filter.","提取出的汁液接著會通過石灰石過濾器被淨化。"],["Once it has been cleaned, it is heated in an evaporator, where excess water is removed and the liquid becomes syrup.","當汁液被清潔後，它會在蒸發器中被加熱；在這一步中，多餘的水分會被去除，而液體會變成糖漿。"],["This syrup is then spun in a centrifuge, which separates sugar crystals from the remaining syrup.","然後，糖漿會在離心機中旋轉，離心機會把糖晶體從剩餘糖漿中分離出來。"],["In the final stage, the crystals are dried and cooled, leaving the finished sugar.","在最後階段，糖晶體會被乾燥和冷卻，最終留下成品糖。"]]
];
