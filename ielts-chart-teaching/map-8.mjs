// T1-040 · Original image coordinates, independently registered A and B.
export const size=[1170,1026];
export const question="The plans below show the layout of a university’s sports centre now, and how it will look after redevelopment.";
export const site="University Sports Centre";
export const dates=["Present","Proposed"];
export const crops=[
 [98,297,966,323],
 [98,657,966,323]
];
export const anchors="pool front";
export const scope=[
 ["場地","university sports centre"],
 ["現況","current layout"],
 ["對象","redevelopment"],
 ["狀態","proposed"]
];
export const goals=["先核對中心，再看東西兩側的外牆和用途","以泳池為中心，依指南針定位現有設施","按西、東、北三面分組說明擬建設施"];
export const transfer=["若只在舊外牆內間出房間，能否說大樓向外擴建？","可描述內部重整。只有外部輪廓向外延伸，才可說大樓向外擴建。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩幅圖展示","交代兩張平面圖的數目。"],
 ["the layout of a university’s sports centre now","the current layout of a university sports centre","大學體育中心現有的佈局","把 now 改為 current，放在 layout 前。"],
 ["how it will look after redevelopment","its proposed redevelopment","其重建方案","用 proposed 保留規劃狀態。"]
];
export const sites={
 "pool":[["25 米泳池","M469 362h112v143h-112Z"],["25 米泳池","M473 721h107v150h-107Z"]],
 "front":[["接待處","M459 518H595Q592 558 527 558Q461 558 459 518Z"],["接待處","M455 882H595Q592 926 527 926Q458 926 455 882Z"]],
 "left":[["西面戶外場地","M187 346h152v179h-152Z"],["擬建休閒池","M179 672h185v197h-185Z"]],
 "right":[["東面戶外場地","M712 345h128v180h-128Z"],["擬建體育館","M668 709h126v158h-126Z"]],
 "west":[["西牆","~M380 583V305"],["擬建西牆","!M160 969V665H378"]],
 "east":[["東牆","~M675 583V305"],["擬建東牆","!M877 969V665H817"]],
 "gym":[["健身室","M430 305h245v45h-245Z"],["健身室","M432 665h385v44h-385Z"]],
 "room":[["原更衣室","M380 305h49v213h-49Z"],["原更衣室","M378 665h54v217h-54Z"]],
 "seat":[["座位","M620 350h54v168h-54Z"],["座位","M617 709h51v173h-51Z"]],
 "block":[["原建築輪廓","M380 305h295v278h-295Z"],["規劃外牆","M160 665h717v304h-717Z"]],
 "door":[["南面入口","M472 560h113v45h-113Z"],["南面入口","M473 933h98v46h-98Z"]],
 "compass":[["指南針","M922 338h129v130h-129Z"],["指南針","M922 666h129v130h-129Z"]],
 "westroom":[null,["西側更衣室","M160 882h156v87h-156Z"]],
 "shop":[null,["體育用品店","M316 917h98v52h-98Z"]],
 "dance1":[null,["舞蹈室一","M817 665h60v91h-60Z"]],
 "dance2":[null,["舞蹈室二","M817 756h60v111h-60Z"]],
 "cafe":[null,["咖啡室","M624 917h104v52h-104Z"]],
 "eastroom":[null,["東側更衣室","M728 888h149v81h-149Z"]],
 "extension":[null,["健身室延伸部分","M675 665h142v44h-142Z"]]
};
export const decisions=[
 ["外牆比較","甚麼證據足以說大樓會擴建？","用泳池對齊兩圖，分別核對東西外牆和球場，檢查設施是否納入室內。","pool west left east right","兩側外牆均向外延伸，戶外場地原址劃入建築。","block left right","西面規劃休閒池，東面有體育館。兩側均有證據支持 expand。","is expected to expand","以 is expected to 保留計劃狀態，再補上擴建的兩個方向。","replacing both"],
 ["中央與外圍","哪些核心設施會大致保留？","先在泳池四周逐一比對，再檢查北側邊界及南面新服務。","pool front room seat","泳池、接待處、原更衣室和座位維持相近位置。","gym extension shop cafe","健身室會向東伸展，南面新增商店和咖啡室。","largely unchanged","用 largely 限定保留的程度，while 另起一組寫新增項目。","while the gym"],
 ["建築形狀","如何界定目前主樓的範圍？","沿現況圖的四面外牆查看，檢查兩側球場與主樓之間有沒有空隙。","block","原有主樓的四面外牆呈長方形。","left right","兩側戶外球場均在主樓以外。25 米只標示泳池長度。","rectangular","用 rectangular 描述外形，避免把泳池長度當作樓面面積。"],
 ["南北位置","哪個房間緊靠泳池北側？","先看指南針，再從現有泳池向北讀第一個房間標籤。","compass pool","指北針向上，25 米泳池在主樓中央。","pool gym","健身室就在泳池北面，中間沒有其他房間。","directly to its north","用 its 回指泳池，directly 說明兩者相對位置。","with a gym"],
 ["東西位置","泳池左右兩側如何配對？","固定現有泳池，按指南針先找西側的長條空間，再找東側。","compass pool room","西側是更衣室。","pool seat","東側是座位區，兩者共用泳池作參照。","whereas","用 whereas 連接相對的方位，兩邊沿用同一個參照點。","whereas"],
 ["入口與兩翼","入口及球場怎樣圍繞主樓？","先由南面入口向內讀，再從主樓往東西兩面檢查。","door front","接待處位於南面入口內側。","left block right","主樓兩側各有一片戶外球場。","flanked by","以主樓作主語，用 flanked by 概括兩旁的安排。","and the building"],
 ["西側規劃","原來西面場地將如何分區？","沿規劃西牆由北往南，核對原球場位置和南面兩個房間。","west left","西側戶外場地將改為休閒泳池。","left westroom shop","泳池南面會增設更衣室和體育用品店。","will be replaced by","用將來被動式寫用途改變，with 補充南面兩項設施。","with an additional"],
 ["東側規劃","東面會有哪些不同用途？","先比較東面球場，再沿外牆逐室讀標籤。相同名稱按房間數目計。","east right dance1 dance2","體育館旁有兩間獨立的舞蹈室。","eastroom cafe","東南面還有一間更衣室和咖啡室。","will give way to","用 will give way to 引出新用途清單，two 修飾 dance studios。","two dance"],
 ["北側範圍","同名房間是否維持原來的大小？","核對兩圖健身室的西端，然後沿北牆找東端的位置。","room gym","健身室西端仍鄰接原更衣室。","gym extension","規劃圖東端伸至體育館上方，圖中未列擴建面積。","extended across","用 extended across 寫出延伸範圍，will be 保留規劃語氣。"]
];
export const paragraphs=[
 [["The two plans illustrate the current layout of a university sports centre and its proposed redevelopment.","這兩張平面圖說明一所大學體育中心目前的布局，以及其擬議重建後的樣貌。"]],
 [["Overall, the centre is expected to expand westwards and eastwards, replacing both outdoor court areas with indoor facilities.","整體而言，該中心預計會向西和向東擴展，並用室內設施取代兩側的戶外球場區。"],["The existing central core, including the 25-metre pool, reception, original changing room and seating area, will remain largely unchanged, while the gym will be enlarged and new leisure and commercial amenities will be added.","現有的中央核心區，包括 25 米泳池、接待處、原有更衣室和座位區，將大致保持不變；同時，健身房會擴大，並會增設新的休閒和商業設施。"]],
 [["At present, the sports centre consists of a compact rectangular building.","目前，該體育中心由一座緊湊的矩形建築組成。"],["A 25-metre pool occupies the middle, with a gym directly to its north.","一個 25 米泳池位於中間，其正北方是健身房。"],["On the western side of the pool there is a changing room, whereas seating is located to the east.","泳池西側設有更衣室，而座位區位於東側。"],["The reception area stands at the southern entrance, and the building is flanked by outdoor courts on both sides.","接待處位於南面的入口處，而建築兩側各有一片戶外球場。"]],
 [["After redevelopment, the western courts will be replaced by a large leisure pool, with an additional changing room and a sports shop to its south.","重建後，西側球場將被一個大型休閒泳池取代，其南面會新增一間更衣室和一間體育用品商店。"],["On the eastern side, the courts will give way to a sports hall, two dance studios, a café and another changing room.","在東側，球場將讓位給一個體育館、兩間舞蹈室、一間咖啡廳和另一間更衣室。"],["The gym will also be extended across the northern part of the complex.","健身房也將沿著建築群北部擴建。"]]
];
export const windows=[
 ["*:pool compass","對齊中央泳池，按兩圖的指北針確認兩側方向。"],
 ["*:pool front","固定泳池和接待處，再逐一檢查四周房間。"],
 ["A:pool front","從現有泳池和接待處往外找主樓的外牆。"],
 ["A:compass","先讀指北針，從泳池中心向上核對房間。"],
 ["A:pool","從泳池往兩邊看，先西後東。"],
 ["A:door","從南面箭頭定位入口，再看主樓兩側。"],
 ["*:pool west","以泳池作參照，沿左側外牆比較。"],
 ["*:pool east","以泳池作參照，沿右側外牆比較。"],
 ["*:room","對齊兩個原更衣室，沿北側橫向閱讀。"]
];
