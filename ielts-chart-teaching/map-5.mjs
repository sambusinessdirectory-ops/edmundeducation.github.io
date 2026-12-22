// T1-037 · Original image coordinates, independently registered A and B.
export const size=[1072,1133];
export const question="The plans below show the site of an airport now and how it will look after redevelopment next year.";
export const site="Southwest Airport";
export const dates=["Now","Next year"];
export const crops=[
 [82,151,431,956],
 [554,151,431,956]
];
export const anchors="security customs";
export const scope=[
 ["場地","Southwest Airport"],
 ["現況","now"],
 ["工程","redevelopment"],
 ["預計","next year"]
];
export const goals=["比較兩條登機廊的形狀、閘口數量及交通方式","由兩個大堂讀到檢查站，再查看現有設施","沿規劃圖分開查看離境、登機和抵境設施"];
export const transfer=["另一個機場由 12 個閘口增至 20 個，是否增加了一倍？","增加了 8 個。12 的兩倍為 24，20 尚未達到這個數目。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩張平面圖展示","用 illustrate 引出兩幅圖呈現的佈局。"],
 ["the site of an airport now","the current layout of Southwest Airport","西南機場目前的佈局","取用圖名，以 current 修飾 layout。"],
 ["how it will look after redevelopment next year","the way it is expected to look after redevelopment next year","預計明年重建後的面貌","用 is expected to 標明這是預期情況。"]
];
export const sites={
 "security":[["離境檢查","M121 535h184v59h-184Z"],["離境檢查","M562 538h185v58h-185Z"]],
 "customs":[["抵境檢查","M306 536h184v59h-184Z"],["抵境檢查","M748 539h184v58h-184Z"]],
 "depart":[["離境大堂","M120 594h185v146h-185Z"],["離境大堂","M561 597h185v146h-185Z"]],
 "arrive":[["抵境大堂","M306 595h184v145h-184Z"],["抵境大堂","M748 597H931V693H976V744H748Z"]],
 "pier":[["長方形登機廊","M258 343h98v122h-98Z"],["擬建主廊","M699 346h98v122h-98Z"]],
 "fork":[["現有步道","~M281 445V366"],["擬建主廊","!M748 446V317"]],
 "left":[null,["左翼","!M747 319L605 222"]],
 "right":[null,["右翼","!M749 319L891 222"]],
 "countA":[["現有閘口","M228 450a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM228 403a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM228 357a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM269 322a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM319 322a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM356 357a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM356 403a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM356 449a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z"],null],
 "countB":[null,["規劃閘口","M670 452a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM670 405a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM670 359a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM633 330a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM598 302a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM563 272a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM572 209a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM652 196a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM689 225a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM779 226a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM815 198a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM899 213a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM910 275a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM873 304a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM840 331a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM803 360a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM803 405a13 13 0 1 0 26 0a13 13 0 1 0 -26 0ZM803 452a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z"]],
 "totals":[["8 個閘口","M225 943h153v41h-153Z"],["18 個閘口","M657 1052h149v43h-149Z"]],
 "train":[["步道","M264 351h34v110h-34Z"],["機場列車","M731 291h35v170h-35Z"]],
 "check":[["辦理登機","M128 613h34v46h-34Z"],["辦理登機","M703 616h33v47h-33Z"]],
 "coffee":[["離境咖啡店","M265 599h35v35h-35Z"],["離境咖啡店","M567 700h35v35h-35Z"]],
 "bag":[null,["行李託運","M567 607h34v64h-34Z"]],
 "shops":[null,["商店","M615 512L672 481L690 504L630 533Z"]],
 "acafe":[null,["抵境咖啡店","M887 604h35v34h-35Z"]],
 "atm":[null,["提款機","M887 660h35v34h-35Z"]],
 "hire":[null,["租車","M932 701h35v35h-35Z"]],
 "out":[["離境入口","M188 720h51v30h-51Z"],["離境入口","M617 725h42v25h-42ZM685 725h43v25h-43Z"]],
 "in":[["抵境出口","M372 720h50v30h-50Z"],["抵境出口","M765 725h42v25h-42ZM835 725h42v25h-42Z"]]
};
export const decisions=[
 ["擴建證據","怎樣驗證哪一區的改動最大？","對照兩個大堂和登機廊的輪廓。沿廊讀編號，分岔處只計一次。","depart arrive pier fork/left right countA countB totals","登機廊由長方形改為 Y 形，閘口由 8 個增至 18 個，共多 10 個。","train totals","機場列車會取代步道。閘口數目超過原來兩倍，不能據此推算旅客容量。","substantially enlarged","用 substantially 寫出規模，especially airside 把重點放在登機區。","where the existing"],
 ["大堂分區","怎樣區分新增服務和保留的分區？","按兩個大堂的名稱對齊平面圖，再用圖例比較服務符號。","depart bag arrive atm hire","離境區多了行李託運，抵境區另有提款機和租車服務。","out depart in arrive","兩邊的出入口有變，左離境、右抵境的分區仍然保留。","although","用 although 帶出擴建後仍然保留的劃分。","although"],
 ["目前佈局","現有客運大樓如何分區？","由圖底兩組標籤向上讀，再核對各自的檢查站。","out depart security","左側是離境大堂，向上是保安和護照檢查。","in arrive customs","右側為抵境大堂，上方標有護照檢查和海關。","on the left","用 with 並列 departures 和 arrivals，左右方向按圖面描述。","with departures"],
 ["現有登機廊","從離境大堂如何讀至登機閘口？","只看現況，先找安檢和護照檢查，再沿步道從第一個閘口順序數。","depart security fork","離境大堂上方是檢查站，步道設在長方形登機廊內。","pier countA","沿外圍順讀 1 至 8，每個閘口只計一次。","before using","用 before 加動名詞寫先後，再用 arranged around 描述閘口分佈。","before using"],
 ["現有服務","兩邊各有甚麼服務標記？","逐一核對現有大堂內的符號，另看右側檢查站的文字。","depart check coffee","離境區標有辦理登機和咖啡店。","arrive customs","抵境一側只標明護照檢查和海關。範圍以圖上資料為限。","are limited to","用 while 對照兩區，以 limited to 限定所列服務。","while arrivals"],
 ["離境服務","重建後離境區有哪些服務？","按新圖的 B、C 和杯子圖例，逐個在離境大堂內定位。","depart bag check coffee","B 表示行李託運，C 表示辦理登機，杯子代表咖啡店。","check coffee bag","兩項服務在舊圖已經出現，行李託運是新標示的服務。","will include","用 will include 列出計劃中的三項服務。","a bag drop"],
 ["商業設施","新增設施在安檢哪一側？","從新圖離境大堂讀至檢查站，找出通往主廊一帶的文字。","depart security shops","商店在安檢區上方，靠近通往登機廊的範圍。","shops pier","從離境方向讀，商店位於通過安檢後的位置。","beyond security","用 beyond security 交代相對位置，保留 will be added。","leading to"],
 ["交通及分岔","怎樣同時交代交通和形狀？","對照步道與列車符號，再由主廊分別追到兩翼。","train fork left right","列車位於主廊。兩翼向不同方向伸展，圖中沒有列車駛進兩翼的標示。","countA countB totals","從 8 增至 18，to 引出終值，by ten 才表示增加量。","branch into two arms","which 承接 main pier，分岔的是登機廊。用 to eighteen 寫終值。","which will branch"],
 ["抵境服務","如何劃定抵境設施的範圍？","只查看右側抵境大堂，從護照檢查往出口讀出圖例。","customs arrive acafe atm hire","新圖右側有咖啡店、提款機和租車服務。","hire in","租車標誌位於出口右方伸出的空間內。","will also gain","用 also 連接前文新增服務，near the exit 定位租車設施。","an ATM"]
];
export const paragraphs=[
 [["The two plans illustrate the current layout of Southwest Airport and the way it is expected to look after redevelopment next year.","這兩張平面圖展示了 Southwest Airport 現時的布局，以及它預計在明年重新發展後的樣貌。"]],
 [["Overall, the airport will be substantially enlarged, especially airside, where the existing pier with eight gates will be replaced by a Y-shaped concourse containing eighteen gates and a sky train.","整體而言，該機場將會大幅擴建，尤其是在空側區域；現有設有八個登機閘口的登機廊將被一個 Y 形候機大廳取代，當中會有十八個登機閘口和一條空中列車。"],["The terminal will also offer more passenger facilities, although its basic division into departures and arrivals will remain.","航站樓亦會提供更多乘客服務設施，不過其基本的離境和入境分區將會保留。"]],
 [["At present, the airport has a small terminal, with departures on the left and arrivals on the right.","目前，該機場有一個較小的航站樓，離境區位於左邊，入境區位於右邊。"],["Departing passengers pass through security and passport control before using a walkway to reach eight gates arranged around a rectangular pier.","離境乘客會先通過安檢和護照檢查，然後經由一條步行通道前往圍繞矩形登機廊排列的八個登機閘口。"],["The departures area contains only check-in facilities and a café, while arrivals are limited to passport control and customs.","離境區只設有辦理登機手續的設施和一間咖啡店，而入境區則只包括護照檢查和海關。"]],
 [["After redevelopment, the departures hall will include a bag drop, check-in area and café.","重新發展後，離境大堂將會包括行李托運處、辦理登機手續區和咖啡店。"],["Shops will be added beyond security, leading to the enlarged concourse.","商店將會增設在安檢之後的位置，並通往擴大的候機大廳。"],["Instead of a simple walkway, passengers will use a sky train along the main pier, which will branch into two arms and increase the number of gates to eighteen.","乘客將改乘空中列車，沿主登機廊前進，取代原有的簡單步行通道；該登機廊會分成兩條支線，並把登機閘口數量增加至十八個。"],["The arrivals side will also gain a café, an ATM and car-hire facilities near the exit.","入境區一側亦會在出口附近增設咖啡店、自動櫃員機和租車設施。"]]
];
export const windows=[
 ["*:security customs","以檢查站為界，分開比較下方大堂和上方登機廊。"],
 ["*:out in","先讀兩組大堂名稱及出入口，再查圖例。"],
 ["A:out in","先找到現況圖底部的兩個大堂入口。"],
 ["A:out security","從現有離境入口向上讀，找出檢查站的位置。"],
 ["A:depart arrive","逐一查看兩個大堂內的符號，再讀圖例。"],
 ["B:out","從新圖離境入口往上讀，到檢查站前停下。"],
 ["B:security","把安檢區當作界線，往登機廊方向讀。"],
 ["*:pier","從兩條登機廊的底部向上看，留意線路的末端。"],
 ["B:in customs","分別定位出口和檢查站，查看兩者之間的空間。"]
];
export const fork=["沿主廊讀到分岔處，先停下來。","分岔後，怎樣數才不會重複？","先沿左翼讀到末端，再從右翼接續編號，兩邊各數一次。"];
