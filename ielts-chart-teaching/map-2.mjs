// T1-034 · Original image coordinates, independently registered A and B.
export const size=[827,1258];
export const question="The plans below show a harbour in 2000 and how it looks today.";
export const site="Porth Harbour";
export const dates=["2000","Today"];
export const crops=[
 [46,60,724,557],
 [45,699,724,557]
];
export const anchors="main rescue";
export const scope=[
 ["場地","Porth Harbour"],
 ["圖示","two plans"],
 ["較早","2000"],
 ["較後","today"]
];
export const goals=["分開檢查水上停泊區和岸上服務","由西面道路逐處核對設施和船位","從碼頭沿岸比較半島和兩個海灘"];
export const transfer=["若另一個海港只把漁船區改作遊艇區，能說兩者互換位置嗎？","還要確認舊遊艇區改作漁船區。若只有一處改動，只描述該處的新用途。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩幅圖展示","主語是複數，illustrate 用原形。"],
 ["a harbour","how Porth Harbour has changed","波思港如何改變","用圖名指明地點，以 how 引出變化。"],
 ["in 2000 and how it looks today","since 2000","自 2000 年以來","用現在完成式配合 since 交代由過去到現在。"]
];
export const sites={
 "main":[["主要道路","~M71 72V603"],["主要道路","~M70 710V1241"]],
 "rescue":[["救生艇站","M455 419h79v33h-79Z"],["救生艇站","M454 1058h79v33h-79Z"]],
 "top":[["① 私人遊艇","M221 198h70v108h-70Z"],["① 漁船","M220 836h70v108h-70Z"]],
 "low":[["② 漁船","M221 337h91v146h-91Z"],["② 私人遊艇","M220 976h91v146h-91Z"]],
 "north":[["北停車場","M131 257h78v51h-78Z"],["北停車場","M130 896h78v51h-78Z"]],
 "south":[["南停車場","M130 397h79v87h-79Z"],["南停車場","M129 1035h79v88h-79Z"]],
 "bath":[["北面淋浴及洗手間","M131 197h78v51h-78Z"],["北面淋浴及洗手間","M130 836h78v51h-78Z"]],
 "extra":[["下方停車場旁","M130 337h79v51h-79Z"],["另一組淋浴及洗手間","M129 975h79v51h-79Z"]],
 "shop":[["救生艇站以西","M316 420h129v30h-129Z"],["咖啡店和商店","M315 1059h129v30h-129Z"]],
 "dock":[["一個碼頭","M413 136L463 130L519 248L480 272Z"],["原有碼頭","M412 775L462 769L518 887L479 911Z"]],
 "dock2":[null,["第二個碼頭","M342 810L378 779L449 924L410 951Z"]],
 "ferry":[["客輪","M477 277h111v50h-111Z"],["客輪","M476 916h111v49h-111Z"]],
 "hotel":[["廢棄城堡","M594 492L622 462H659L685 492V533L658 564H622L594 533Z"],["酒店","M593 1131L621 1101H658L684 1131V1172L657 1203H621L593 1172Z"]],
 "link":[["沿岸道路","~M73 553Q220 537 416 479L475 455"],["沿岸道路","~M72 1192Q219 1176 415 1118L474 1094"]],
 "ext":[null,["通往酒店的支路","~M424 1116Q460 1140 517 1116T600 1113"]],
 "beach":[["南面公眾海灘","M425 531Q544 488 612 583L552 579L520 540Z"],["酒店私人海灘","M424 1170Q543 1127 611 1222L551 1218L468 1190Z"]],
 "public":[["北面公眾海灘","M484 70h87v49h-87Z"],["北面公眾海灘","M483 709h87v49h-87Z"]]
};
export const decisions=[
 ["整體用途","怎樣判斷海港發展的方向？","沿岸找兩類新增服務，再核對有沒有保留下來的公共設施。","extra shop hotel","南面多了淋浴設施，岸邊還有商店和酒店，能支持遊客服務增加的判斷。","beach public rescue","南灘供住客使用，北灘和救生艇站仍在。設施不能證明遊客人數上升。","visitor-oriented","用 visitor-oriented 概括用途。避免推斷客流或收入。","and visitor-oriented"],
 ["改動分類","哪些改動可合併描述？","分開記錄水上停泊位置、碼頭數目及岸上的用途。","top low dock dock2","兩個停泊區的用途對調，碼頭由一個增至兩個。","shop beach hotel","商店、私人海灘及酒店可歸入岸上設施。","the addition","用 addition、creation、expansion 和 relocation 區分改動類別。","the expansion"],
 ["西岸地標","西面的設施有多少仍在原位？","沿主要道路由北往南，核對停車場的數目，再看北面停車場旁邊。","main north south","兩幅圖均有西面主幹道和兩個停車場。","north bath","北面停車場旁原有的淋浴設施及洗手間仍在原位。","still in place","用 still in place 表示位置不變，beside 補出參照點。","and the original"],
 ["停泊區一","怎樣追查同一種船的停泊位置？","依指南針辨認西北水域，記下兩個船區的標籤，再找同一種船。","top low","私人遊艇從上方船區轉到下方。","low top","新遊艇區曾供漁船停泊。兩個標籤須分開核對。","formerly","將 formerly 放在逗號之間補充舊位置，再以 southwards 交代方向。","has been moved"],
 ["停泊區二","哪項證據能確認兩者互換？","反過來檢查漁船的新位置，看看是否對應原遊艇區。","low top","漁船由下方轉到上方，與遊艇的變化相反。","top","上方的私人遊艇標籤改為漁船，互換的兩個方向都有證據。","These boats","These boats 承接上句末尾的 fishing boats。用 former 指出舊用途。"],
 ["岸上服務","兩組新設施各靠近甚麼？","先比兩個停車場四周，再沿岸查看救生艇站旁的空間。","north bath south extra","北面設施保留，南面停車場旁多了第二組淋浴設施和洗手間。","rescue shop","咖啡店和商店在救生艇站以西。","A second block","用 second 區分兩組設施，以 while 連接另一處新增項目。","while cafés"],
 ["碼頭數目","如何判斷停泊空間的變化？","只數伸入水中的碼頭輪廓，再核對客輪標示的位置。","dock dock2","右側多了一個碼頭，停泊位置增加。","dock ferry","客輪仍在碼頭附近，圖中沒有班次資料。","although","用 although 把新增空間和保留項目放進同一句。","although"],
 ["半島用途","沿岸道路旁哪個地點換了用途？","對照半島輪廓和建築標籤，再從沿岸道路追查新增支路。","link hotel","舊城堡的位置標上酒店，圖中沒有交代施工方法。","link ext hotel","新增支路從沿岸道路伸向酒店。","has been replaced by","把舊用途放在句首，再以 accessed by 補充通道。","accessed by"],
 ["海灘使用權","兩個海灘的使用限制相同嗎？","從南至北逐一讀出海灘標籤，另查救生艇站是否保留。","beach public","南灘改供酒店住客使用，北灘仍向公眾開放。","public rescue","北灘和救生艇站的位置及標籤大致相同。","reserved for","用 reserved for 指明使用者，以 whereas 帶出保留項目。","whereas"]
];
export const paragraphs=[
 [["The two plans illustrate how Porth Harbour has changed since 2000.","這兩幅平面圖展示了 Porth Harbour 自 2000 年以來的變化。"]],
 [["Overall, the harbour has become more developed and visitor-oriented.","整體而言，這個港口變得更加發達，也更以遊客為導向。"],["The main changes are the addition of hotel and commercial facilities, the creation of a private beach, the expansion of the dock area, and the relocation of the marina and fishing boats.","主要變化包括新增酒店和商業設施、設立私人海灘、擴建碼頭區，以及搬遷私人遊艇碼頭和漁船停泊區。"]],
 [["On the western side, the two car parks and the main road are still in place, and the original showers and toilets have been retained beside the northern car park.","在西面，兩個停車場和主路仍然保留，而原有的淋浴間和洗手間也保留在北面停車場旁邊。"],["However, the marina for private yachts, formerly in the north-west basin, has been moved southwards to the area once used by fishing boats.","然而，原本位於西北面水域的私人遊艇碼頭，已經向南遷移到原本停泊漁船的區域。"],["These boats now occupy the former marina site.","這些漁船現在則停泊在原本私人遊艇碼頭所在的位置。"],["A second block of showers and toilets has been built near the lower car park, while cafés and shops have been added west of the lifeboat station.","另一座淋浴間和洗手間已在較南面的停車場附近建成，而咖啡店和商店則新增在救生艇站的西面。"]],
 [["Further east, the dock has been enlarged with extra mooring space, although the passenger ferries remain nearby.","再往東面，碼頭已經擴建，並增加了停泊空間，不過客運渡輪仍停留在附近。"],["The disused castle on the small peninsula has been replaced by a hotel, accessed by an extended road.","小半島上原本廢棄的城堡已被一間酒店取代，而該酒店可通過延伸道路到達。"],["The southern beach is now reserved for hotel guests, whereas the northern public beach and lifeboat station remain largely unchanged.","南面的海灘現在只供酒店住客使用；相反，北面的公共海灘和救生艇站則大致保持不變。"]]
];
export const windows=[
 ["*:main rescue","分別從西面主幹道和岸邊救生艇站尋找遊客服務。"],
 ["*:top low","先對齊兩個船區，對照同一位置的標籤。"],
 ["*:main","由北向南讀西側主幹道，留意通往停車場的路口。"],
 ["*:top","以第一個水域為起點，循相同船種核對另一個水域。"],
 ["*:low","從下方船區開始，追查原先使用這裏的船隻。"],
 ["*:south rescue","以南面停車場及救生艇站作參照，查看兩者附近。"],
 ["*:ferry","把客輪標示當作參照，檢查上方伸出的碼頭。"],
 ["*:link","沿海岸道路核對路線末端，留意右方半島。"],
 ["*:rescue","由救生艇站分別往南和往北找海灘。"]
];
