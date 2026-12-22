// T1-036 · Original image coordinates, independently registered A and B.
export const size=[950,1213];
export const question="The maps below show an industrial area in the town of Norbiton, and planned future development of the site.";
export const site="Norbiton";
export const dates=["Now","Proposed"];
export const crops=[
 [68,50,800,544],
 [68,654,800,544]
];
export const anchors="ring river";
export const scope=[
 ["地點","Norbiton"],
 ["現況","industrial area"],
 ["狀態","planned"],
 ["對象","redevelopment"]
];
export const goals=["沿道路比較兩旁用途，再核對路網伸展的方向","用迴旋處定位現有工廠和道路","循規劃道路找住宅和公共設施"];
export const transfer=["若另一幅圖的工程在十年前已完成，如何改寫？","用一般過去式，配合圖示年份。保留同一批地標來交代位置。"];
export const phrases=[
 ["The maps below show","The two maps compare","兩幅地圖比較","用 compare…with… 連接現況與規劃。"],
 ["an industrial area in the town of Norbiton","the present industrial area in Norbiton","諾比頓現有的工業區","present 限定工業區的時間。"],
 ["planned future development","the proposed redevelopment of the site","該地的重建方案","proposed 表示方案仍屬規劃，正文沿用將來表達。"]
];
export const sites={
 "ring":[["中央迴旋處","M373 357a56 65 0 1 0 112 0a56 65 0 1 0 -112 0Z"],["中央迴旋處","M373 961a56 65 0 1 0 112 0a56 65 0 1 0 -112 0Z"]],
 "river":[["河道","~M97 110Q180 172 496 158L618 200Q653 201 708 213Q777 225 829 184"],["河道","~M97 714Q180 776 410 762M448 762H496L618 804Q653 805 708 817Q777 829 829 788"]],
 "key":[["圖例：工廠","M102 535h171v43h-171Z"],["圖例：住宅","M102 1139h171v43h-171Z"]],
 "east":[["東行道路","~M485 357H741"],["東行道路","~M485 961H741"]],
 "above":[["道路北面兩廠","M528 312h74v24h-74ZM649 312h74v24h-74Z"],["北面住宅","M528 916h74v24h-74ZM649 916h74v24h-74Z"]],
 "below":[["道路南面兩廠","M528 378h74v24h-74ZM649 378h74v24h-74Z"],["南面住宅","M552 982h148v26h-148Z"]],
 "end":[["路末工廠","M747 345h75v26h-75Z"],["擬建學校","M748 902H809V974H840V1021H748Z"]],
 "west":[["西面兩廠","M356 278L375 286L351 366L331 358ZM337 404L351 386L405 448L390 463Z"],["西面住宅","M232 884L262 804L281 813L251 892ZM278 851L288 829L354 862L345 885Z"]],
 "north":[["北面工廠","M392 249h74v25h-74Z"],["擬建北行道路","!M430 896V794"]],
 "cross":[null,["跨河橋段","!M430 795V716"]],
 "top":[null,["北岸住宅","M356 670h147v25h-147Z"]],
 "branch":[null,["西北支路","!M385 929L269 872"]],
 "south":[["連接道路","~M430 423V502"],["南面連接道路","~M430 1025V1069"]],
 "axis":[["東西主路","~M103 504H831"],["東西主路","~M103 1108H396M465 1108H831"]],
 "small":[["原來交界","M405 483h52v40h-52Z"],["擬建迴旋處","M394 1108a35 40 0 1 0 70 0a35 40 0 1 0 -70 0Z"]],
 "town":[["城鎮","M108 304h62v40h-62Z"],["城鎮","M108 908h62v40h-62Z"]],
 "shop":[null,["商店","M292 950L312 927L401 1031L381 1054Z"]],
 "health":[null,["醫療中心","M447 1054L511 982L541 1015L477 1088Z"]],
 "play":[null,["遊樂場及支路","!M626 957V905H562V835H692V905H626"]],
 "bank":[null,["北岸岔路","!M336 716H522"]],
 "side":[null,["河流以南住宅","M391 805h20v85h-20Z"]]
};
export const decisions=[
 ["圖例與用途","哪些改動影響整個工業區？","先比圖例的紋理，再沿道路核對各區用途，另查有沒有不同類型的設施。","key west above below","舊圖斜紋代表工廠，新圖交叉紋代表住宅，西側和東路兩旁都有住宅規劃。","north shop health end","方案還有商店、醫療中心及學校，可概括為住宅區配套。","is set to be transformed","用 is set to 保留規劃狀態，from 和 into 分別引出新舊用途。","into a residential"],
 ["路網範圍","哪些路段會延伸，哪些位置大致不變？","以迴旋處為起點，先往北追到河岸，再往南核對主路交界。","north/north cross bank top south small","北面擬建道路跨河，南面原有交界會加設迴旋處。","river axis","河道和東西主路走向大致保留。南面原本已有通道。","will largely remain","用 will 表明預計變化，以 largely 容納局部改動。","while the river"],
 ["中央位置","現有路網以哪裏為中心？","只讀現況，循相連的道路找共同交點，再用指北針核對河道方向。","east south ring","東路和南面通道都接到中央迴旋處。","river ring","指北針朝上，迴旋處位於河流南面。","centred on","用 is centred on 點出中心，再以 south of 交代參照物。"],
 ["東路兩旁","如何沿路讀出工廠的分佈？","在現況圖從迴旋處向東走，先查兩側，再看路的盡頭。","east above below","道路北面和南面各有兩個工廠標記。","east end","東端另有一家工廠，位置有別於沿途四家。","on both sides","用 on both sides 概括兩側，再以 another 補充末端一家。","and another"],
 ["迴旋處周邊","還有哪些工廠和通道未交代？","排除東路，按北、西、南的次序檢查現有迴旋處四周。","north west","北面有一家工廠，西側還有兩家。","south axis","南面的短路通往東西主路，兩條道路直接相接。","links","用 links A to B 說明兩端，保留 east–west 描述主路。","and a short"],
 ["區域方位","城鎮相對工業區在哪一側？","找 Town 標籤和虛線，按指北針讀出兩者相對位置。","ring town","城鎮標在工業區左方。","town","指北針的 W 朝左，可用 west 指出方向。","to the west","用 lies to the west 簡潔定位。圖中沒有距離比例尺。"],
 ["規劃用途","怎樣驗證範圍詞 all 和 mainly？","逐區查找舊圖的工廠符號，再看規劃圖用哪些符號和設施取代。","key north west above below end","原有八個工廠標記在規劃圖均消失，住宅分佈在多處。","west above below shop health","商店和醫療中心也佔部分地段，住宅用途要用 mainly 限定。","mainly","all 修飾原有工廠，mainly 限定新的用途。以 will be 表達規劃。","and replaced"],
 ["住宅分佈","按哪三個位置描述住宅？","由西向東檢查道路兩旁，再追查河對岸的住宅圖例。","branch west above below","西北支路旁和東路兩側都規劃了住宅。","north cross bank top","沿擬建道路跨橋，北岸支路旁也有住宅。","after a bridge is built","用 west of、along 和 north of 列出位置，after 子句用現在式。","and, after"],
 ["南面交界","南面連接處的形狀有何改動？","從中央迴旋處沿短路向南走，逐圖核對主路交界的輪廓。","ring south small","原來的交界在規劃圖多了一個圓環。","ring small","中央迴旋處保留。新的一個位於南面通道上。","A second roundabout","用 second 表示增設，will be constructed 表示規劃。"],
 ["公共設施","哪些標籤可歸入公共設施？","略過住宅紋理，從南面沿東路找各具名設施和支路。","shop health east play","商店和醫療中心在南面，東路的支路接往遊樂場。","east end","學校位於東端，與道路北面的遊樂場分開。","will also be introduced","讓四項設施共用將來被動式，句末按區域交代方位。","in the southern"]
];
export const paragraphs=[
 [["The two maps compare the present industrial area in Norbiton with the proposed redevelopment of the site.","這兩幅地圖比較了諾比頓目前的工業區與該地點擬議的未來重建規劃。"]],
 [["Overall, the area is set to be transformed from a factory complex into a residential district with public amenities.","整體而言，該區域將由一個工廠群轉變為設有公共設施的住宅區。"],["The road network will also be expanded, especially northwards across the river and southwards to the main road, while the river and the main east–west road will largely remain in place.","道路網也將會擴展，尤其會向北跨過河流，並向南連接主要道路；同時，河流和主要東西向道路大致會保留在原位。"]],
 [["Currently, the site is centred on a roundabout south of the river.","目前，該地點以河流以南的一個迴旋處為中心。"],["From this junction, one road runs east, with several factories on both sides and another at its far end.","從這個交匯處，一條道路向東延伸，道路兩側有數間工廠，最東端還有另一間工廠。"],["Other factories stand immediately north and west of the roundabout, and a short road links the junction to the main east–west road.","其他工廠位於迴旋處正北方和西側，而一條短路把這個交匯處連接到主要的東西向道路。"],["The town lies to the west.","城鎮位於西側。"]],
 [["In the future plan, all factories will be removed and replaced mainly by housing.","在未來規劃中，所有工廠都將被移除，並主要由住宅取代。"],["Homes will be added west of the roundabout, along the eastern road and, after a bridge is built, north of the river.","住宅將會被增設在迴旋處西側、東面道路沿線，及在橋樑建成後的河流北側。"],["A second roundabout will be constructed on the southern access road.","第二個迴旋處將會建在南面的通道上。"],["Shops, a medical centre, a playground and a school will also be introduced in the southern, eastern and northeastern parts of the site.","商店、醫療中心、遊樂場和學校也將分別被引入該地點南部、東部和東北部。"]]
];
export const windows=[
 ["*:ring key","從迴旋處起步，依兩圖各自的圖例解讀紋理。"],
 ["*:ring river","先找中央交通節點，觀察通往河岸的方向。"],
 ["A:river","以河道為界，查看南面的道路交點。"],
 ["A:ring east","從中央圓環沿東路讀到末端。"],
 ["A:ring","先定位圓環，略過剛才看過的東面道路。"],
 ["A:ring","把工業區的中央迴旋處作為方位參照。"],
 ["*:key","分別看兩幅圖左下的圖例，再找所有相同紋理。"],
 ["B:ring","固定規劃圖的迴旋處，分支查找住宅。"],
 ["*:axis","先定位東西主路，再找上方通道的交界。"],
 ["B:ring east","從規劃圖圓環南面讀到東面，再查看沿路支線。"]
];
export const fork=["由迴旋處沿擬建道路向北，先停在河岸。","道路到河邊後會如何延伸？","查看河岸兩邊的道路邊線，找出對岸有沒有接續的支路。"];
