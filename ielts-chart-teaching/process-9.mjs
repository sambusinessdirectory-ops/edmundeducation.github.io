// T1-032 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1290,844];
export const question="The diagrams below show the stages and equipment used in the cement-making process, and how cement is used to produce concrete for building purposes.";
export const scope=[
 ["左圖","水泥的製法"],
 ["右圖","混凝土的製法"],
 ["連繫","水泥"],
 ["用途","建築工程"]
];
export const goals=["比較兩圖的工序和配料比例","由原料追蹤至袋裝水泥","連接兩圖，再核對四項配料"];
export const transfer=["若配方只改了水的比例，還能直接沿用另外三項數字嗎？","先加總四項。若總和偏離 100%，須再查其他配料的比例，不能自行指定哪項改動。"];
export const intro=["哪個名稱同時出現在兩幅圖中？","讀兩個標題。找出左圖的製成品，再到右圖四個原料標籤中找相同的名詞。","M N G+I","用同一物料連起兩圖","水泥是左圖的製成品，也是右圖的原料之一。15% 的分母是混凝土總量。"];
export const phrases=[
 ["The diagrams below show","The diagrams illustrate","這些圖表說明","圖有兩幅，用複數 diagrams 配 illustrate。"],
 ["the cement-making process","the stages and equipment used to make cement","製造水泥的階段和設備","把階段和設備並列，再用 used to make 說明用途。"],
 ["for building purposes","for construction","用於建築","用 construction 概括建築用途，放在句末。"]
];
export const nodes={
 A:[124,132,259,124,"Limestone and clay","石灰石與黏土"],
 B:[230,230,106,79,"Crusher","破碎機"],
 C:[123,309,199,75,"Powder","粉末"],
 D:[324,200,147,137,"Mixer","混合器"],
 E:[181,333,253,184,"Rotating heater","旋轉加熱器"],
 F:[129,524,199,98,"Grinder","研磨機"],
 G:[140,615,180,150,"Cement","水泥"],
 H:[310,503,226,216,"Bags","袋裝"],
 I:[661,120,270,144,"Cement · 15%","水泥"],
 J:[685,306,207,146,"Sand · 25%","沙"],
 K:[927,317,218,138,"Gravel · 50%","碎石"],
 L:[993,109,178,126,"Water · 10%","水"],
 M:[142,54,365,54,"Cement production","製造水泥"],
 N:[736,55,395,56,"Concrete production","製造混凝土"],
 O:[717,401,382,326,"Concrete mixer","混凝土攪拌機"],
 P:[896,749,291,57,"Small stones","小石子"],
 Q:[77,423,126,127,"Heat","熱源"]
};
export const edges={
 AB:["M178 199L268 257","Both materials enter the crusher.","兩種原料一同進入破碎機。","原料匯合"],
 BC:["M284 274V322","Crushing produces powder.","原料經壓碎後變成粉末。"],
 CD:["M268 321L374 312","The powder enters a mixer.","粉末送入混合器。"],
 DE:["M421 306H509Q532 310 516 324L410 387","The mixture enters the heater.","混合物沿管道進入加熱器。"],
 QE:["M146 514L282 449","Heat is applied at one end.","從圓筒一端加熱。","熱源"],
 EF:["M398 373L206 489L223 560","Heated material reaches the grinder.","加熱後的物料進入研磨機。"],
 FG:["M230 569L250 618V665","Grinding produces cement.","研磨後得到水泥。"],
 GH:["M259 659L423 649","The cement is bagged.","水泥裝袋。","包裝"],
 OO:["M1066 536Q1114 657 855 634","The mixer rotates.","機器旋轉，把原料混合。","旋轉"]
};
export const decisions=[
 ["工序多寡","兩圖各用了多少種機械處理物料？","沿左圖物料經過的機器逐件點算，再看右圖各原料是否進入不同機器。","M N A I+J+K+L","AB BC CD DE EF","左圖依次壓碎、混合、加熱、研磨。裝袋另屬包裝工序。","I+J+K+L OO","右圖四項配料共用一部攪拌機，圖中只示範一次混合。","whereas","用四個動名詞概括左圖，再用 whereas 對照右圖。","whereas"],
 ["比例極值","哪些配料的佔比相差最遠？","以右圖混凝土總量為 100%。讀齊四項數值，按大小排列後比較兩端。","I+J+K+L","K+J+I+L","由大至小是碎石、沙、水泥、水。四項比例相加等於 100%。","K+J K+L","碎石佔一半，是第二位沙的兩倍。水只佔一成。","by far","用 by far 強調最大一項的領先幅度，再用 while 引出最小一項。","while water"],
 ["起始物料","兩種原料經過第一部機器後變成甚麼？","按左圖兩條入料槽找匯合處，再看機器出口標籤。","A B C","AB","石灰石和黏土從兩側送入同一部破碎機。","BC","出口標示 powder，兩項原料已被壓成粉末。","are fed into","用被動式交代入料，再用 where 說明機內的轉化。","where they"],
 ["粉末去向","粉末先後經過哪兩部機器？","從粉末位置出發，沿橫放的機器和彎管追蹤。","C D E","CD","粉末先進入混合器，銜接上一句的產物。","DE","順彎管轉向斜放的旋轉加熱器。","This powder","用 This powder 承接上句，以 then 引出下一部機器。","and then"],
 ["熱源與物料","火焰和物料各從哪端進入？","先沿彎管找到圓筒入口，再由火焰方向核對熱源。從出口找下一部機器。","D E Q F","DE QE","混合物由右上方進入圓筒，左下方的熱源為物料加熱。","EF","加熱後，物料從圓筒下端進入研磨機。","after which","用 As 說明同時發生的動作，after which 引入後續工序。","after which"],
 ["包裝","研磨後還有哪個步驟？","跟隨研磨機出口，分開讀物料和容器的標籤。","F G H","FG","研磨所得的成品是水泥。","GH","左圖止於袋裝水泥。袋子屬於包裝。","finally","用 resulting 承接研磨結果，finally 標示左圖終點。"],
 ["段落轉接","轉到右圖時，哪項差別能承接上段？","查水泥在兩圖中的位置，再對照兩邊用到的機器。","G+I","B D E F","左圖使用四種機器處理原料。","OO","右圖只畫出一部攪拌機，這項差別可作段首。","fewer stages","用可數名詞 stages 配 fewer，簡短引出第二種製法。"],
 ["混合動作","四項配料有沒有先後次序？","找出各配料的共同去向，查配料之間有沒有箭嘴，再看機身上的紅色箭嘴。","I+J+K+L","I+J+K+L O","四項配料都倒入同一部機器，圖中沒有列出入料次序。","OO","紅色箭嘴表示攪拌機旋轉，並將原料混合。","are all poured","把原料並列，以 all 表示共同動作，which 指攪拌機。","which rotates"],
 ["主要配料","怎樣用分數寫出佔比最高的兩項？","先把四項由大至小排列。找出首兩項，再將百分比約成分數。","K+J+I+L","K+P","碎石佔 50%，即一半。星號註明碎石指小石子。","K+J","沙佔 25%，即四分之一。兩項合共佔四分之三。","half","把 50% 和 25% 寫成 half 和 a further quarter，用 while 連接。","while sand"],
 ["其餘比例","剩下的兩項比例如何對應？","逐一核對尚未列出的材料名稱，再加總四項比例。","K+J I+L","I+L","按水泥、水的次序，比例依次是 15% 和 10%。","K+J+I+L","四項合計 100%，配方完整。建築用途見題目。","respectively","先列名稱再列同序數字，加上 respectively，最後交代用途。","before the finished"]
];
export const paragraphs=[
 [["The diagrams illustrate the stages and equipment used to make cement, and how this cement is then used to produce concrete for construction.","這些圖表說明了製造水泥所使用的階段和設備，以及這種水泥如何進一步用於生產建築用混凝土。"]],
 [["Overall, cement manufacture is a multi-stage linear process involving crushing, mixing, heating and grinding, whereas concrete production is much simpler, requiring only the blending of four measured ingredients.","整體而言，水泥製造是一個多階段的線性流程，涉及壓碎、混合、加熱和研磨；相比之下，混凝土生產簡單得多，只需要把四種按比例計量的原料混合起來。"],["Gravel accounts for by far the largest share of concrete, while water is the smallest component.","碎石在混凝土中佔遠遠最大的比例，而水則是最小的組成部分。"]],
 [["At the beginning of the cement-making process, limestone and clay are fed into a crusher, where they are reduced to powder.","在水泥製造過程的開始，石灰石和黏土被送入破碎機，在那裡被壓碎成粉末。"],["This powder is transferred to a mixer and then passes into a rotating heater.","這些粉末接著被轉移到混合器，然後進入旋轉加熱器。"],["As the mixture moves through this cylinder, heat is applied from one end, after which the heated material is processed in a grinder.","當混合物通過這個圓筒時，熱量從一端施加；之後，加熱後的材料會在研磨機中進一步處理。"],["The resulting cement is finally packed into bags.","最後，製成的水泥被裝入袋中。"]],
 [["Concrete production involves fewer stages.","混凝土生產涉及的階段較少。"],["Cement, sand, gravel and water are all poured into a concrete mixer, which rotates to combine them.","水泥、沙、碎石和水全部被倒入混凝土攪拌機中，該機器會旋轉將它們混合。"],["Gravel, labelled as small stones, makes up half of the mixture, while sand accounts for a further quarter.","碎石，也就是圖中標註的小石子，佔整個混合物的一半，而沙則佔另外四分之一。"],["Cement and water constitute 15% and 10%, respectively, before the finished concrete is ready for building work.","水泥和水分別佔 15% 和 10% ，然後製成的混凝土便可用於建築工程。"]]
];
