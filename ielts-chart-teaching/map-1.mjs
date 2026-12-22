// T1-033 · Original image coordinates, independently registered A and B.
export const size=[960,1305];
export const question="The plans below show the site of a farm in 1950 and the same site today.";
export const site="Beechwood Farm";
export const dates=["1950","Today"];
export const crops=[
 [132,129,690,516],
 [130,699,690,516]
];
export const anchors="road river";
export const scope=[
 ["場地","Beechwood Farm"],
 ["圖示","two plans"],
 ["較早","1950"],
 ["較後","today"]
];
export const goals=["按地塊分類，找兩種新用途和仍在運作的農業區","由左至右，依次定位種植區、牧場和農舍","沿舊址逐一核對今天的設施"];
export const transfer=["若另一幅農場圖只增建一座穀倉，足以說用途更多元化嗎？","穀倉可供原有農業使用。先找另一種活動的證據，才可寫 diversified。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩張平面圖展示","數清圖的數目，用 illustrate 引出佈局。"],
 ["the site of a farm","the layout of Beechwood Farm","比奇伍德農場的佈局","從圖名取出農場名稱，把 site 具體化為 layout。"],
 ["in 1950 and the same site today","in 1950 and the arrangement of the same site today","1950 年及現今同一地點的安排","保留兩個時間，用 the same site 說明比較範圍。"]
];
export const sites={
 "road":[["主幹道","~M151 310L196 282 225 274 362 205 461 139"],["主幹道","~M149 880L194 852 223 844 360 775 459 709"]],
 "river":[["河道","~M150 218L400 520C525 653 715 648 805 470"],["河道","~M148 788L398 1090C523 1223 713 1218 803 1040"]],
 "field":[["牧羊區","M375 217L490 139H804V348L535 370Z"],["露營及發電區","M378 789L489 709H803V916L532 940Z"]],
 "camp":[["原牧羊區","M375 217L490 139H804V348L535 370Z"],["露營地","M427 838L491 786L450 743L489 709H570L696 923L533 940Z"]],
 "solar":[["原牧羊區","M375 217L490 139H804V348L535 370Z"],["太陽能板","M574 710H803V878H701V924Z"]],
 "crops":[["三塊農地","M217 297L361 228L496 359L544 440L426 546L295 390Z"],["三塊農地","M215 867L319 818L361 885L410 848L495 929L542 1010L424 1116L293 960Z"]],
 "house":[["農舍","M612 452h144v40h-144Z"],["農舍","M610 1022h144v40h-144Z"]],
 "hens":[["雞舍","M611 509h82v55h-82Z"],["雞舍","M609 1079h82v55h-82Z"]],
 "tracks":[["小徑","~M370 223L531 380L805 357"],["道路","~M368 793L529 950L803 927"]],
 "barn":[["穀倉","M650 383h150v52h-150Z"],["度假小屋","M648 953h150v52h-150Z"]],
 "fruit":[["果樹","M221 298L362 228L419 286L293 387Z"],null],
 "soft":[["漿果類","M296 390L421 288L494 359L358 469Z"],null],
 "veg":[["蔬菜","M360 471L496 361L546 442L427 545Z"],null],
 "main":[["通往穀倉一帶","~M370 223L531 380L727 362"],null],
 "turn":[["通往農舍附近","~M530 380L570 459L630 373"],null],
 "bend":[["河道彎位","~M402 521C525 653 715 648 805 472"],null],
 "shop":[null,["農場商店","M322 843L360 804L400 843L361 881Z"]],
 "park":[null,["入口停車場","M375 790L450 746L489 786L421 835Z"]],
 "east":[null,["東面停車場","M704 881h88v41h-88Z"]],
 "newbarn":[["穀倉位置","M650 383h150v52h-150Z"],["穀倉位置","M543 1050h49v51h-49Z"]]
};
export const decisions=[
 ["土地用途","怎樣判斷農場的用途有沒有改變？","對照同一地塊的標籤，找出兩種新活動，再查原有用途是否仍在。","field camp solar","舊牧場現在有露營地和太陽能板，分別供遊客使用和發電。","barn crops house","穀倉原址有度假小屋，三塊農地和農舍仍在。農場保留農業，也有其他用途。","more diversified","用 from…into… 連起兩個時期。用 more diversified 概括新增的活動。","into a more"],
 ["保留與改動","哪些地點可以歸為一組？","先核對固定地標和農業設施，再找標籤或線型有變的地方。","river road house hens crops","河道、主幹道、農舍、雞舍及三個種植區仍可辨認。","tracks field camp solar","小徑變成道路，牧羊區多了遊客設施和太陽能板。","whereas","用 have been retained 收束保留項，再用 whereas 轉入改動。","whereas"],
 ["種植區","如何交代三種作物的相對位置？","看 1950 年圖。從主幹道與河流交界起，沿河一側逐格讀標籤。","fruit soft veg","從左上往右下依次是果樹、漿果類和蔬菜。","soft veg","後兩塊共用一條邊界，可合寫為相鄰的地塊。","adjacent plots","用 with 補充兩塊相鄰農地。圖無指北針，範文以圖上方為北。","with soft"],
 ["牧場範圍","哪一整片土地只標有一種用途？","在舊圖以小徑為界，對照兩邊有沒有分隔線和不同標籤。","crops field","種植區有三格，右上方只有一大片牧羊區。","main field","牧場主要位於小徑上方。用 most of 限定範圍，保留道路的位置。","occupied most of","以牧場為主語，用 occupied 描述佔地。方位沿用範文的讀圖慣例。"],
 ["通道","主幹道旁的通道通往哪裏？","只讀舊圖，沿 Track 找到分岔，逐條追到有標籤的建築附近。","road main","第一段小徑從主幹道伸向穀倉一帶。","main turn house","支路通往農舍附近。圖上沒有畫出入屋的門。","one running","先寫 tracks，再用 one…another… 分別交代兩條路線。","one running"],
 ["農舍定位","怎樣用兩個地標定位農舍？","在舊圖找農舍旁的圍欄，再看河道向哪一邊彎。","house hens","農舍正好位於雞舍上方。","bend house","河道在下方轉彎，農舍位於彎位內側。","inside the bend","用 just above 表示近距離，再用 inside the bend 補足第二個參照點。","just above"],
 ["入口附近","入口一帶有哪些保留和新增項目？","沿主幹道找到通道起點，先比地塊位置，再讀兩旁的新標籤。","road crops","三塊農地仍在河流和通道之間，邊界略有改動。","tracks shop park","道路兩旁新增商店和停車場，兩者均靠近入口。","in similar positions","用 similar 保留細微差別，再用 but 引出新增設施。","but a farm"],
 ["原地分區","同一片牧場今天分成哪幾部分？","用道路和上邊界框定原址，按新分界線分區，另查附近的小設施。","field camp solar","斜線把露營地和太陽能板區分開。","solar east","右側另有停車場，適合放在補充短語。","divided between","用 between… and… 連起兩個主要用途，再用 with 交代停車場。","with another"],
 ["建築位置","怎樣分開描述原址和同名建築？","固定農舍，先比較上方的建築，再找兩圖的 Barn 標籤。","house barn","農舍上方的穀倉原址現為度假小屋。","barn newbarn","新圖的穀倉標在左下方。兩幅圖只顯示位置差異，未交代搬建方式。","while","用 while 並列兩項改動。範文的 moved 描述標示位置的改變。","while the barn"]
];
export const paragraphs=[
 [["The two plans illustrate the layout of Beechwood Farm in 1950 and the arrangement of the same site today.","這兩張平面圖展示了比奇伍德農場在 1950 年的佈局，以及同一地點現今的安排。"]],
 [["Overall, the farm has been transformed from a mainly agricultural site into a more diversified complex.","整體而言，該農場已由一個主要用於農業的地點，轉變成一個功能更多元化的綜合場地。"],["The river, main road, farmhouse, chicken enclosure and three crop areas have been retained, whereas the sheep field and basic tracks have given way to roads, visitor facilities and solar panels.","河流、主要道路、農舍、雞舍和三個種植區都被保留下來；相反，原本的羊群牧場和簡單小徑則已被道路、遊客設施和太陽能板取代。"]],
 [["In 1950, the western half was used for crops: fruit trees lay in the northwest, with soft fruits and vegetables in adjacent plots to the south.","在 1950 年，西半部主要用作種植農作物：果樹位於西北部，而漿果類作物和蔬菜則分別位於其南面的相鄰地塊。"],["A large sheep field occupied most of the north-eastern area.","一大片羊群牧場佔據了東北部的大部分地方。"],["Access was provided only by tracks, one running from the main road towards the barn and another leading to the farmhouse.","當時的通道只由小徑提供，其中一條由主要道路通往穀倉，另一條則通向農舍。"],["The farmhouse stood in the southeast, just above the chickens and inside the bend of the river.","農舍位於東南部，正好在雞舍上方，並坐落於河流彎曲處的內側。"]],
 [["Today, the crop plots remain in similar positions, but a farm shop and car park have been added near the entrance.","現今，農作物地塊仍大致保留在相似的位置，但入口附近新增了一間農場商店和一個停車場。"],["The former sheep pasture is now divided between a camping field and a solar-panel area, with another car park nearby.","昔日的羊群牧場現在被分成露營地和太陽能板區，附近還設有另一個停車場。"],["In the east, holiday cottages have been built above the farmhouse, while the barn has been moved south-west.","在東部，度假小屋已建於農舍上方，而穀倉則被移至西南方向。"]]
];
export const windows=[
 ["*:road river","先用主幹道和河流找出地塊的外圍，再比較內部用途。"],
 ["*:house hens","先把農舍和雞舍對齊，看看附近哪些標記持續出現。"],
 ["A:road river","從河流穿過主幹道的位置開始，沿河向右下讀。"],
 ["A:tracks","沿小徑把舊圖分成兩側，先觀察每側的分隔線。"],
 ["A:road","找到主幹道與小徑相接的位置，再沿小徑往內讀。"],
 ["A:bend","用河流的轉彎處界定查看範圍。"],
 ["*:road tracks","以主幹道旁的岔口為起點，檢查入口兩側。"],
 ["*:tracks field","對照通道上方的地塊外框，然後查看內部分隔。"],
 ["*:house","把兩圖的農舍對齊，核對正上方和左下方的標籤。"]
];
