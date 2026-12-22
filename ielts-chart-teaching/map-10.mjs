// T1-042 · Original image coordinates, independently registered A and B.
export const size=[1170,1050];
export const question="The two maps below show an island, before and after the construction of some tourist facilities.";
export const site="Island tourism";
export const dates=["Before","After"];
export const crops=[
 [17,2,1128,480],
 [17,482,1128,560]
];
export const anchors="beach tip";
export const scope=[
 ["地點","an island"],
 ["圖示","two maps"],
 ["較早","before construction"],
 ["較後","after construction"]
];
export const goals=["先定位建築群和交通線，再核對保留的自然地貌","沿海岸和內陸查找開發前的地貌與通道","按圖例分開追蹤步道與車路，核對每條路的終點"];
export const transfer=["另一座島的圖例把虛線標為車路，能沿用這幅圖的讀法嗎？","先讀新圖例，再逐條確認起點和終點。線型的意思由該圖圖例決定。"];
export const phrases=[
 ["The two maps below show","The two maps compare","兩幅地圖比較","用 compare 指明兩幅圖的關係。"],
 ["an island","an island","一座島嶼","原題沒有島名，保留不定冠詞。"],
 ["before and after the construction of some tourist facilities","before and after the construction of tourist facilities","興建旅遊設施前後","保留 before and after，避免自行加上年份。"]
];
export const sites={
 "beach":[["沙灘","M110 231Q130 197 228 225L217 311Q134 277 110 231Z"],["沙灘","M110 684Q130 650 228 678L217 764Q134 730 110 684Z"]],
 "tip":[["右端海岸","~M930 32Q1123 48 1121 144Q1106 226 959 302"],["右端海岸","~M930 485Q1123 501 1121 597Q1106 679 959 755"]],
 "trees":[["左邊棕櫚樹","M346 211h101v86h-101Z"],["左邊棕櫚樹","M346 664h101v86h-101Z"]],
 "group":[["右側樹群","M831 72h155v227h-155Z"],["右側樹群","M831 522h155v236h-155Z"]],
 "empty":[["島嶼中段","M462 147h254v125h-254Z"],["主要服務設施","M463 551h144v198h-144Z"]],
 "raw":[["內陸空間","M291 225h411v74h-411Z"],null],
 "shore":[["下方海岸","~M220 311L328 353L390 348L453 371L554 329L662 300L742 311L817 286L905 338"],["下方海岸","~M220 764L328 806L390 801L453 824L554 782L662 753L742 764L817 739L905 791"]],
 "west":[null,["近沙灘住宿群","M310 673Q405 555 481 687V770L330 782Z"]],
 "middle":[null,["中央住宿群","M582 657Q618 570 718 579Q874 613 772 717L632 731Z"]],
 "key":[null,["步道圖例","M825 905h213v34h-213Z"]],
 "vehicle":[null,["車路圖例","M825 943h253v35h-253Z"]],
 "loop":[null,["中央步道","!M639 669C595 623 759 609 756 658Q739 693 639 669"]],
 "paths":[null,["左側步道","!M474 692L386 677L344 709L370 732L439 736L473 721"]],
 "units":[null,["通往小屋的步道","!M638 651L627 623M678 632L678 620M717 634L726 617M754 642L776 627M754 660L798 674M737 674L755 716M702 680L691 723M643 669L630 725"]],
 "short":[null,["通往沙灘","!M346 711Q287 692 217 710"]],
 "swim":[null,["游泳標示","M78 620h98v55h-98Z"]],
 "restaurant":[null,["餐廳","M470 558h101v89h-101Z"]],
 "reception":[null,["接待處","M493 679h88v68h-88Z"]],
 "pier":[null,["碼頭","M574 779L585 770L675 815L738 795L748 809L593 866L582 852L650 826Z"]],
 "drive":[null,["碼頭至接待處","~M578 777Q552 763 545 748"]],
 "turn":[null,["接待處外圍","~M497 732Q470 728 472 696Q473 679 522 671Q599 663 597 720L582 737"]],
 "link":[null,["餐廳接駁段","~M522 671L520 647"]]
};
export const decisions=[
 ["開發範圍","新用途集中在哪一帶？","對照兩圖的海岸線，按住宿、餐飲和交通分類，找出各類設施所在的範圍。","empty west middle restaurant","兩組住宿及餐廳集中在島的左方和中段。","pier drive reception tip","碼頭和接待處也在中段，右端未見相同密度的建築。","mainly","用 mainly 限定集中區域。範文按圖上方為北描述方位，圖中沒有指南針。","with accommodation"],
 ["自然地貌","哪部分自然景觀有延續的證據？","從沙灘往右讀，檢查樹群分佈，最後核對右端海岸。","beach trees group","沙灘和多處棕櫚樹群在兩圖均可辨認。","group tip","右端仍以樹木和海岸為主。樹木圖示有差異，不能說每一棵都保留。","largely untouched","用 most 和 largely 限定程度，避免概括全島。","while the eastern"],
 ["舊圖類別","開發前的標示能分成哪幾類？","在舊圖沿海岸和內陸各看一次，查找自然景物和人工設施。","beach raw trees group","沙灘和樹群是圖上可辨認的自然景物。","shore tip","海岸沒有標示碼頭或人工建築。only 限於舊圖所示內容。","natural features","用 natural features 統稱地貌和植被，下一句再舉例。"],
 ["樹群位置","如何寫出分佈疏密？","只看早期圖，固定沙灘位置，從左至右比較樹木圖示的集中程度。","beach trees","沙灘在左端，往內陸可見一小組樹木。","trees group","右側多處樹木圖示較密集。圖示只能支持相對分佈。","more densely","用 more densely 描述相對疏密。沒有指北針時亦可寫 towards the right。","and groups"],
 ["原有通道","怎樣核對舊圖有沒有正式交通設施？","分開檢查內陸的建築和線型，再沿岸尋找登岸設施。","raw trees","舊圖內陸沒有標示建築物、道路或步道。","shore beach","海岸沒有畫出碼頭。圖中未交代人們實際如何登島。","formally","用 formally 限定討論範圍，只談正式設施。","so access"],
 ["住宿位置","如何辨認兩組住宿？","以接待處為界，按小屋和環狀步道分組，再各找一個定位點。","reception west beach","第一組小屋靠近圖左方的沙灘。","middle loop","第二組沿中央步道排列，中間留有空地。","two clusters","用 two clusters 概括數目，再用 one 和 another 分別交代位置。","one close"],
 ["步道連接","哪些路線可按步道來讀？","以圖例的點線為準，分別追蹤兩組小屋附近的路徑，再查沙灘的接點。","key loop units paths","點線串連各組內的小屋，兩組之間沒有畫出直通的點線。","paths short swim","左邊一條步道沿點線伸至沙灘，旁邊另標游泳。","one of which","one of which 指其中一條步道。只描述能沿線核實的連接。","one of which"],
 ["中央服務","兩座服務建築的相對位置如何？","在住宿群之間找兩座具名建築，按圖面上下順序核對。","west reception middle","接待處在兩組住宿之間。","reception restaurant","餐廳就在接待處上方。圖上沒有指北針，可用 above reception 說明。","just to its north","its 回指接待處。範文把圖上方當作北面。","with a restaurant"],
 ["車路走向","從碼頭可沿車路到達哪些建築？","對照車路圖例，從碼頭登岸處追到接待處，再查看通往另一座建築的線段。","vehicle pier drive turn reception","車路從碼頭接近接待處，繞過建築外圍。","turn link restaurant","外圍車路接上方短路，通往餐廳。讀圖時須與小屋旁的點線分開。","both main service buildings","用 it 回指碼頭，both 概括接待處和餐廳。","and vehicle tracks"]
];
export const paragraphs=[
 [["The two maps compare an island before and after the construction of tourist facilities.","這兩張地圖比較了一個島嶼在旅遊設施建設前後的情況。"]],
 [["Overall, the island has been transformed from a largely undeveloped natural area into a compact resort, with accommodation, catering facilities and transport links added mainly in the western and central sections.","整體而言，這座島已經由一個基本未開發的自然區域轉變成一個小型度假區，住宿、餐飲設施和交通連接主要集中在西部和中部地區。"],["However, the beach and most palm-tree areas have been retained, while the eastern end remains largely untouched.","然而，海灘和大部分棕櫚樹區域被保留下來，而島的東端基本上仍未受到改動。"]],
 [["Before development, the island contained only natural features.","在開發前，這座島只包含自然特徵。"],["A beach lay on the western shore, and groups of palm trees were scattered across the middle and, more densely, towards the east.","一片海灘位於西岸，而棕櫚樹群分布在島的中部，並且在東部一帶更加密集。"],["There were no buildings, roads, paths or landing facilities, so access to and movement around the island were not formally provided.","圖中沒有建築物、道路、小徑或登岸設施，因此島上的進出和內部移動並沒有正式的安排。"]],
 [["Following construction, two clusters of accommodation huts have been built: one close to the beach in the west and another around an open central area.","建設完成後，兩組住宿小屋被建成：一組靠近西部的海灘，另一組則圍繞中部的一片開放區域。"],["These are linked by footpaths, one of which also runs to the beach, now marked for swimming.","這些住宿小屋由步行小徑連接，其中一條小徑也通向海灘，而海灘現在被標示為游泳區。"],["A reception building stands near the centre, with a restaurant just to its north.","一座接待處位於島的中部附近，其北面緊鄰一間餐廳。"],["To the south, a pier has been added for boats, and vehicle tracks now connect it with both main service buildings.","在南部，一座供船隻使用的碼頭已被增設，而車道現在把碼頭與兩座主要服務建築連接起來。"]]
];
export const windows=[
 ["*:beach tip","把左側沙灘和右端海岸對齊，由左向右讀圖。"],
 ["*:beach tip","先找島的兩端，再沿同一方向核對樹群。"],
 ["A:beach","從沙灘開始，把舊圖分成沿岸和內陸兩部分。"],
 ["A:beach","以左側沙灘為參照，由左向右查看島上植被。"],
 ["A:shore","先找海岸邊界，再檢查島內和岸邊的人造設施。"],
 ["B:reception","以接待處為界，分開查看兩側的小屋。"],
 ["B:key vehicle","對照圖例中兩種線型，先看點線。"],
 ["B:west middle","定位兩組小屋，再看中間兩座服務建築。"],
 ["B:vehicle pier","認清車路的線型，從碼頭與海岸的接點開始。"]
];
