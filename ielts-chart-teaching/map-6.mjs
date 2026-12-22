// T1-038 · Original image coordinates, independently registered A and B.
export const size=[892,1071];
export const question="The plans below show a public park when it first opened in 1920 and the same park today.";
export const site="Grange Park";
export const dates=["1920","Today"];
export const crops=[
 [7,36,881,497],
 [7,570,881,497]
];
export const anchors="upper lower";
export const scope=[
 ["場地","Grange Park"],
 ["圖示","two plans"],
 ["開放","1920"],
 ["較後","today"]
];
export const goals=["按中央和外圍比較設施，找一處保留項目","依次定位中央、西側和東側的舊設施","從中央向兩側追查同一位置的新用途"];
export const transfer=["若另一公園的噴泉仍在中央，周圍增設座位，應如何描述？","用 remains 說明噴泉的位置，再用 have been added 交代周圍新增的座位。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩幅平面圖展示","保留圖表種類，改用 illustrate。"],
 ["a public park","the layout of Grange Park","格蘭奇公園的佈局","用圖名和 layout 交代地點及比較對象。"],
 ["when it first opened in 1920 and the same park today","when it opened in 1920 and its arrangement today","1920 年開放時及現今的安排","用 when 引出開放時間，再用 today 指明現況。"]
];
export const sites={
 "upper":[["上方入口","M350 90h163v41h-163Z"],["上方入口","M355 610h163v42h-163Z"]],
 "lower":[["下方入口","M354 399h161v48h-161Z"],["下方入口","M357 920h162v46h-162Z"]],
 "centre":[["噴泉","M373 191h108v157h-108Z"],["中央玫瑰園","M373 724h127v130h-127Z"]],
 "stage":[["音樂台","M141 178h122v172h-122Z"],["露天劇場","M31 684h267v212h-267Z"]],
 "nw":[["左上玫瑰園","M80 91H236Q235 159 156 159Q81 155 80 91Z"],["左上玫瑰園","M84 614H240Q236 680 160 680Q86 680 84 614Z"]],
 "ne":[["右上玫瑰園","M527 91H682Q681 159 603 159Q530 157 527 91Z"],["咖啡室","M529 619h131v74h-131Z"]],
 "sw":[["左下玫瑰園","M84 446Q84 380 160 380Q238 380 238 446Z"],null],
 "pond":[["水生植物池","M652 98h179v130h-179Z"],["兒童遊樂區","M668 618h168v151h-168Z"]],
 "glass":[["玻璃溫室","M538 385h236v52h-236Z"],["水景","M576 820h226v137h-226Z"]],
 "seats":[["外圍座位","M36 105h32v83h-32ZM254 97h81v30h-81ZM38 349h32v84h-32ZM256 409h81v30h-81ZM800 293h31v83h-31Z"],["中央座位","M394 687h82v32h-82ZM338 750h31v82h-31ZM506 749h32v82h-32ZM395 858h83v32h-83Z"]],
 "central":[null,["四面座位","M394 687h82v32h-82ZM338 750h31v82h-31ZM506 749h32v82h-32ZM395 858h83v32h-83Z"]],
 "park":[null,["地下停車場入口","M668 977H838V1060H668Z"]],
 "entry":[null,["入口指示","~M846 1018H881V897H854"]],
 "west":[["舊表演區","M141 178h122v172h-122Z"],null],
 "east":[["右側上方水池","M652 98h179v130h-179Z"],null],
 "south":[["右側下方溫室","M538 385h236v52h-236Z"],null],
 "fount":[["中央噴泉","M373 191h108v157h-108Z"],null],
 "old":[["三個玫瑰園","M80 91H236Q235 159 156 159Q81 155 80 91ZM527 91H682Q681 159 603 159Q530 157 527 91ZM84 446Q84 380 160 380Q238 380 238 446Z"],null],
 "now":[null,["兩個玫瑰園","M84 614H240Q236 680 160 680Q86 680 84 614ZM373 724h127v130h-127Z"]]
};
export const decisions=[
 ["空間分佈","哪些改動影響公園多個區域？","把兩個入口連成一條想像中線。先查中央和左邊，再看右邊新設施。","centre stage ne pond","中央改作花園，左方有露天劇場，右上有咖啡室和遊樂區。","glass park entry","右下方另有水景及地下停車場入口。多區改動支持整體更新的概述。","substantially modernised","先概括改動遍及多區，再以 such as 引出具體例子。","with recreational"],
 ["保留地點","哪些位置或用途仍可辨認？","對照兩條街旁的入口，再分別數出兩圖標作 Rose garden 的地點。","upper lower nw","兩個主要入口和左上玫瑰園仍在原處。","old now","玫瑰園從三處變為兩處，位置亦有重組。無法辨認某一個花園的搬遷過程。","have been retained","用 retained 談入口，再用 although 限定花園的保留程度。","and rose"],
 ["舊圖結構","如何由位置推斷舊圖的佈局？","只讀 1920 年，查兩個入口之間的中心，再核對周邊花園的形狀。","upper fount lower","噴泉位於相對的入口之間，形成中央焦點。","old","三個弧形花園分列邊緣。中央焦點和規整分區支持 formal 的描述。","a formal layout","以時間開首，先說佈局，再用後句提供具體例子。"],
 ["中心與左側","先用哪兩處地點建立舊圖方位？","以兩入口定位中央，再檢查圖左側同一高度的設施。","fount west","中央是噴泉，左邊是音樂台。","west fount","兩者分居中央與左側。圖無指南針，範文以圖上方為北。","at its centre","用 at its centre 定位噴泉，while 連接另一個位置。","while a stage"],
 ["邊緣分佈","哪些設施適合按分佈合寫？","順着舊圖外圍，先數同名花園，再核對各組座位。","old","左上、右上和左下各有一個玫瑰園，右下屬另一用途。","south seats","座位分佈在邊緣多處，可合併概括。","around the edges","花園逐一列出位置，座位以 around the edges 概括。","and seating"],
 ["右側地點","舊圖右側的兩個地點怎樣區分？","從右上往下讀標籤，區分水生植物和溫室所在的區域。","east south","上方是水生植物池，下方是玻璃溫室。","south lower","溫室靠近下方入口右側。可用圖面右下方作定位。","contained","用 contained 引出兩項設施，各自緊接位置。","and a glasshouse"],
 ["中央原址","現在兩個入口之間是甚麼？","沿同一條中線定位中央，比較圖案，再查四條邊。","upper centre lower","原本的噴泉位置現在是方形玫瑰園。","centre central","上、下、左、右各有座位，四面都能核對。","has been replaced by","先寫原址的新用途，再用 surrounded by 補充四周的安排。","surrounded by"],
 ["西側範圍","如何判斷表演場地的變化？","對照左側音樂台和新圖相同區域，讀取活動名稱並比較圖示範圍。","nw stage","同一側從小型音樂台變為設有弧形座位的露天劇場。","stage","新圖表演區佔用較大範圍。圖中未列座位容量。","has given way to","用 has given way to 交代替代關係，以 for concerts 補充用途。","a larger"],
 ["右側重組","右側舊設施如何與新圖配對？","由上至下查對右邊各標籤，分開記錄休憩、遊戲和水景。","ne pond","右上方現在有咖啡室和兒童遊樂區。","pond glass","水池和溫室不再標示，右下改有水景。宜按區域概括三項用途。","in their place","用複數 their 回指兩項舊設施，避免逐一推斷改建方法。","in their place"],
 ["新入口","新標記通往哪裏？","先核對兩個地面入口，再查看其餘邊界上的方向標記及文字。","upper lower park","兩個原入口仍在，右下角多了一個地下停車場入口標籤。","park entry","箭頭指向公園右側下方。圖中未展示車庫內部。","has also been introduced","把 entrance 作主語，to an underground car park 交代用途。","has also"]
];
export const paragraphs=[
 [["The two plans illustrate the layout of Grange Park when it opened in 1920 and its arrangement today.","這兩張平面圖展示了格蘭奇公園在 1920 年首次開放時的布局，以及它今天的安排。"]],
 [["Overall, the park has been substantially modernised, with recreational facilities such as an amphitheatre, café, children’s play area and underground parking added.","整體而言，該公園已大幅現代化，新增了露天劇場、咖啡館、兒童遊樂區和地下停車場等休閒設施。"],["However, the two main entrances on Arnold Avenue and Eldon Street have been retained, and rose gardens remain important, although they have been reduced and reorganised.","然而，位於阿諾德大道和埃爾登街的兩個主要入口被保留下來，而玫瑰園仍然是重要元素，儘管它們的數量已減少並被重新安排。"]],
 [["In 1920, the park had a formal layout.","在 1920 年，該公園具有較正式的布局。"],["A fountain stood at its centre, while a stage for musicians occupied the western side.","一座噴泉位於公園中央，而音樂家表演台則佔據西側位置。"],["Three rose gardens were located in the northwest, northeast and southwest corners, and seating was distributed around the edges.","三個玫瑰園分別位於西北角、東北角和西南角，座位則分布在公園邊緣一帶。"],["The eastern half contained a pond for water plants in the northeast and a glasshouse in the southeast.","公園東半部包含位於東北方的水生植物池，以及位於東南方的玻璃溫室。"]],
 [["Today, the central fountain has been replaced by a square rose garden, surrounded by seats on all four sides.","如今，中央噴泉已被一個方形玫瑰園取代，而其四周均設有座位。"],["The former musicians’ stage has given way to a larger amphitheatre for concerts.","原本的音樂家表演台已被一個更大的露天音樂會劇場取代。"],["On the eastern side, the old pond and glasshouse have disappeared; in their place are a café, a children’s play area and a water feature.","在東側，舊有的池塘和玻璃溫室已經消失；取而代之的是咖啡館、兒童遊樂區和水景設施。"],["A new entrance to an underground car park has also been introduced from the southeast.","此外，東南方也新增了一個通往地下停車場的入口。"]]
];
export const windows=[
 ["*:upper lower","用上下兩個入口定出中線，分左右兩區比較。"],
 ["*:upper lower","核對兩個入口是否仍接同一條街道。"],
 ["A:upper lower","在兩個入口之間找中心，再查邊界上的排列。"],
 ["A:upper fount","沿上方入口往下看，再向圖左方讀。"],
 ["A:upper lower","從上方入口沿邊緣繞一圈，分別記下花園和座位。"],
 ["A:upper lower","以兩入口為中線，只看其右側。"],
 ["*:upper lower","沿中線找到中央，先確認兩個圖案的相對位置。"],
 ["*:nw","對齊左上花園，再比較它下方的表演設施。"],
 ["*:upper lower","以兩個入口為界，只比較右側。"],
 ["*:lower","從下方入口往右沿外圍查看新的標記。"]
];
