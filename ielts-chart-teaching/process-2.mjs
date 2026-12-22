// T1-025 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[875,925];
export const question="The diagram below shows how a biofuel called ethanol is produced.";
export const scope=[
 ["主題","生物燃料"],
 ["來源","植物"],
 ["產物","乙醇"],
 ["用途","交通運輸"]
];
export const goals=["先沿主線辨認用途，再查外圈的物質","追蹤植物原料的處理","從製取燃料追蹤至下一輪生長"];
export const transfer=["若另一幅圖的回程箭嘴標明是包裝盒，回到起點的是甚麼？","回到起點的是包裝盒。要證明產品本身循環使用，還要找標明產品回流的箭嘴。"];
export const intro=["圖名和圖內哪個詞相同？","找燃料名稱和用途，再沿外圈讀回程物質的名稱。","M N O MB","辨認回程物質和方向","植物製成乙醇，交通工具使用乙醇。回程標有二氧化碳，可把整體寫成循環。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","用 illustrates 引出製造過程。"],
 ["a biofuel called ethanol","the biofuel ethanol","生物燃料乙醇","保留專名，把 ethanol 直接放在 biofuel 後。"],
 ["is produced","is produced from plant material","由植物原料製成","補上原料和用途。寫下 cyclical 前，先查外圈的去向。"]
];
export const nodes={
 A:[91,94,228,48,"Sunlight and CO₂","陽光和二氧化碳"],
 B:[80,176,222,143,"Plant growth","植物生長"],
 C:[276,268,263,84,"Harvesting","機械收割"],
 D:[514,320,178,170,"Pre-processing","預處理"],
 E:[343,444,106,91,"Cellulose","纖維素"],
 F:[83,355,196,180,"Processing","加工廠"],
 G:[89,594,134,132,"Sugars","糖類"],
 H:[249,744,98,140,"Microbes added","加入微生物"],
 I:[286,604,132,41,"Ethanol","乙醇"],
 J:[512,615,98,55,"Cars","汽車"],
 K:[468,671,125,84,"Lorries","貨車"],
 L:[397,760,144,56,"Aircraft","飛機"],
 M:[723,487,88,67,"Carbon dioxide","二氧化碳"],
 N:[668,308,79,48,"CO₂ on return path","回程的二氧化碳"],
 O:[466,162,89,115,"Return arrow","回程箭嘴"]
};
export const edges={
 AB:["M204 148L232 201","Plants use sunlight and CO₂.","植物利用陽光和二氧化碳生長。"],
 BC:["M310 252L365 271","The plants are harvested.","成熟植物被收割。"],
 CD:["M481 342L536 361","The crop is pre-processed.","收割後的原料接受預處理。"],
 DE:["M513 465L456 476","Cellulose is obtained.","經處理後得到纖維素。"],
 EF:["M336 479L278 477","Cellulose goes to the plant.","纖維素送進加工廠。"],
 FG:["M165 540L161 600","Cellulose breaks down into sugars.","纖維素分解成糖類。"],
 GH:["M196 731L242 769","Microbes are added to the sugars.","微生物加入糖類中。"],
 HI:["M303 736L316 651","The sugars become ethanol.","糖類轉化為乙醇。"],
 IJ:["M440 633L498 635","Cars use the fuel.","汽車使用乙醇。","用途舉例"],
 IK:["M421 646L468 685","Lorries use the fuel.","貨車使用乙醇。","用途舉例"],
 IL:["M404 667L420 751","Aircraft use the fuel.","飛機使用乙醇。","用途舉例"],
 JM:["M689 655L745 636","Cars emit CO₂.","汽車使用燃料時排出二氧化碳。","排放"],
 KM:["M670 719L725 701","Lorries emit CO₂.","貨車使用燃料時排出二氧化碳。","排放"],
 LM:["M631 784L688 765","Aircraft emit CO₂.","飛機使用燃料時排出二氧化碳。","排放"],
 MB:["M661 776C819 584 800 309 470 197","Plants can absorb CO₂ again.","植物可再次吸收二氧化碳。","回程 · 氣體"]
};
export const decisions=[
 ["生產與用途","從生長開始，主線通往哪些用途？","從標有生長的圖出發，沿內圈箭嘴走到燃料，再看箭嘴指向哪些圖。","B C D E F G H I","AB BC CD DE EF FG GH HI IJ IK IL","主線把生長、加工和製取乙醇連起來，乙醇供多種交通工具使用。","B+I IJ IK IL","先寫植物生長，再概括交通工具消耗燃料這個終點。","begins with","用 begins with 和 ends with 概括兩端，各接名詞或動名詞。","and ends with"],
 ["外圈箭嘴","甚麼物質沿外圈返回？","讀出交通工具旁的字，再沿外圈核對箭頭方向和植物旁的標籤。","J M N O A","JM KM LM MB","三種交通工具旁都寫着二氧化碳。外圈大箭嘴指回植物一側。","M+A AB","回到生長環節的是二氧化碳。燃料在使用時已被消耗。","can be absorbed","重複 carbon dioxide 作主語，以 can be absorbed 說明再次被吸收的可能。","and can be"],
 ["生長條件","哪兩項條件一同指向植物？","讀生長圖上方的括號，核對兩個詞是否共用一支箭嘴。","A B","AB","陽光和二氧化碳一同連到植物。","A+B","兩項都屬生長條件，無須分作兩步。","through exposure to","讓 plants and trees 主動 grow，再接 through exposure to。","through exposure"],
 ["收割之後","機械收割後，原料先去哪裏？","從植物旁的短箭嘴入手，沿農機後的箭嘴查下一個標籤。","B C D","BC CD","機械把成熟植物收割後，原料送到預處理環節。","C+D","用 machinery 交代收割工具，用 pre-processing 交代目的地。","Once mature","用 Once mature 縮短時間從句，保留兩個被動動詞。","and sent"],
 ["物料與廠房","兩個加工標籤之間有甚麼？","順着中段向左的箭嘴，分別辨認物料名稱與廠房。","D E F","DE EF","預處理後得到纖維素，纖維素再送到加工廠。","E+F","cellulose 是物料，processing plant 是去向。","which is transferred","讓 which 緊接 cellulose，指明被運送的物料。","which is"],
 ["廠內轉化","工廠輸入和輸出的物質相同嗎？","先讀進廠的標籤，再沿向下箭嘴讀出廠後的名稱。","E F G","EF FG","進入工廠的是纖維素，離開時已分解成糖類。","E+G","用 into 接分解後得到的物質。","broken down into","先用 Inside the plant 定位，再由 cellulose 引出被動式。"],
 ["生物處理","糖類要經過甚麼處理才變成燃料？","由糖類沿箭嘴走到乙醇，讀出兩者之間的加入物。","G H I","GH HI","先向糖類加入微生物，隨後糖類轉化為乙醇。","G+I","them 指 sugars，微生物在這裏協助轉化。","converts them into","先以被動式寫加入動作，再以 this biological stage 作主語。","and this"],
 ["用途舉例","三種交通工具是接續工序嗎？","每次回到乙醇的位置，分別沿三條箭嘴走，查三者之間有沒有連線。","I J K L","IJ IK IL","每支箭嘴都從乙醇出發，交通工具並列展示燃料用途。","J+K L","用 transport 統括三個例子，毋須依次排序。","including","用 including 引出三個並列名詞，省去重複的動詞。","including"],
 ["閉合循環","最後一句如何接回第一階段？","由使用燃料的例子出發，讀出排放物名稱，再找生長所需的同一物質。","I J M A","IJ JM KM LM","消耗乙醇會排出二氧化碳。用氣體名稱接下一句。","MB AB","沿外圈回到生長條件，再看植物方向，循環在此閉合。","this gas","用 this gas 指回 carbon dioxide，接上被植物吸收的動作。","this gas"]
];
export const paragraphs=[
 [["The diagram illustrates the cyclical process by which the biofuel ethanol is produced from plant material and then used as an energy source.","該圖說明生物燃料乙醇如何由植物材料製成，然後被用作能源的循環過程。"]],
 [["Overall, ethanol production begins with the growth of plants and trees, which use sunlight and carbon dioxide, and ends with ethanol being consumed by vehicles.","整體而言，乙醇的生產始於植物和樹木的生長，它們利用陽光和二氧化碳；最後則以乙醇被交通工具消耗作結。"],["A key feature is that the carbon dioxide released during use is returned to the atmosphere and can be absorbed by new vegetation, allowing the cycle to continue.","一個關鍵特徵是，使用過程中釋放出的二氧化碳會回到大氣中，並可被新的植被吸收，使整個循環得以持續。"]],
 [["In the first stage, plants and trees grow through exposure to sunlight and carbon dioxide.","在第一階段，植物和樹木透過接觸陽光和二氧化碳而生長。"],["Once mature, they are harvested by machinery and sent for pre-processing, where the raw biomass is prepared.","當它們成熟後，會由機械收割，並送往預處理階段，在那裡原始生物質會被準備好。"],["The material is then reduced to cellulose, which is transferred to a processing plant.","接著，這些材料會被轉化為纖維素，並被送往加工廠。"]],
 [["Inside the plant, cellulose is broken down into sugars.","在加工廠內，纖維素會被分解成糖。"],["Microbes are subsequently added to these sugars, and this biological stage converts them into ethanol.","隨後，微生物會被加入這些糖中，而這一生物階段會把它們轉化為乙醇。"],["The finished fuel is then distributed for use in transport, including cars, lorries and aircraft.","完成後的燃料接著會被分配到交通運輸中使用，包括汽車、貨車和飛機。"],["As these vehicles consume ethanol, carbon dioxide is emitted; this gas then becomes part of the next growing stage when it is taken up again by plants and trees.","當這些交通工具消耗乙醇時，二氧化碳會被排放出來；之後，這種氣體會在再次被植物和樹木吸收時，成為下一個生長階段的一部分。"]]
];
