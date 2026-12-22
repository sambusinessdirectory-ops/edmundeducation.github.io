// T1-041 · Original image coordinates, independently registered A and B.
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
 ["現況","today"]
];
export const goals=["按用途分類，核對哪些活動延續和新增","整理原有的表演、種植、休息和觀賞用途","比較保留活動的新形式及新服務"];
export const transfer=["在另一個場地，舊球場改成體育館。活動能延續嗎？","先看兩個標籤。體育用途可以延續，提供活動的設施則有所改變。"];
export const phrases=[
 ["The plans below show","The two plans illustrate","兩幅平面圖展示","用 illustrate 介紹兩個時期。"],
 ["a public park","the layout of Grange Park","格蘭奇公園的佈局","從圖名取得地點，保留 layout。"],
 ["when it first opened in 1920 and the same park today","when it opened in 1920 and its arrangement today","1920 年開放時及現今的安排","用 when 與 today 把兩個時期分開。"]
];
export {sites} from './map-6.mjs?v=1';
export const decisions=[
 ["功能分類","哪些活動延續，哪些只在新圖出現？","先按用途找舊圖的對應項，再逐一核對今天提供的活動。","stage old now seats","表演、種植和休息都有舊例，提供活動的設施或位置已改。","ne pond park","舊圖沒有標示餐飲、兒童遊樂區和地下停車場。這些用途擴大了服務範圍。","such as","先概括設施更新，再用 such as 列舉不同活動。","with recreational"],
 ["功能延續","哪些用途可視為延續？","核對進出公園和種植玫瑰的地點，分開比較用途、數量和位置。","upper lower","兩條街各有一個主要入口，兩圖都能找到。","old now nw","種植玫瑰的用途仍在，花園由三處變兩處，左上方一處保留。","although","用 retained 表示入口保留，以 although 補充花園的變動。","and rose"],
 ["舊圖功能","用甚麼證據形容原有佈局？","查看中央裝飾、花園形狀和座位分佈，找出有規律的安排。","fount old","中央有噴泉，三處花園沿外圍排列。","seats fount","休息區多在外圍，中央裝飾形成焦點。formal 是由佈局所得的概括。","formal","用 formal 概括空間安排，下一句再舉例支持。"],
 ["觀賞與表演","舊圖哪些設施供觀賞或表演？","按標籤找出景觀焦點和音樂活動的場地，再比較相對位置。","fount west","噴泉位於中心，音樂台在左側。","west","musicians 支持音樂用途。範文用 western 指圖左方，圖中沒有指南針。","while","用 while 並列兩種用途，讓每一項各有自己的位置。","while"],
 ["種植與休息","哪些同類標籤值得合併？","把舊圖所有玫瑰園算作一類，另沿邊界找每組座位。","old","玫瑰園有三個，圖右下方的溫室要另計。","south seats","座位分散於四周。合寫分佈便可交代休息設施。","were located","用複數 gardens 配 were。seating 是不可數名詞，配 was。","and seating"],
 ["植物設施","哪兩處標籤與植物有關？","在舊圖右邊找出水生植物和玻璃溫室的標示，分別記下方位。","east south","水生植物池在右上，溫室在右下。","south","兩處都在右邊，但全年開放時間和實際用途細節未有列明。","a pond for water plants","用 for 說明水池用途，把溫室另列為同區設施。","and a glasshouse"],
 ["種植與座位","同類活動現在怎樣集中？","分開對照玫瑰園和座位，再核對新組合所在的舊址。","old now seats","中央新設玫瑰園，座位亦從外圍集中到中央。","centre central","噴泉原址現有花園，四邊設座。無法確定是哪個舊花園移到此處。","surrounded by","用 surrounded by 補充座位分佈，主句保留原址被取代的關係。","surrounded by"],
 ["表演功能","設施改變後，哪項活動仍然保留？","讀出舊場地的使用者和新場地的活動，再看兩者的輪廓。","stage","musicians 和 concerts 都指向音樂表演。","stage nw","劇場仍在公園左側，圖示範圍較舊舞台大。演出用途延續。","for concerts","用 given way to 寫設施更替，用 for concerts 寫延續的活動。","a larger"],
 ["新服務分類","如何區分新活動和相近的景觀？","查舊圖有沒有餐飲或遊樂標籤，再分開查看兩幅圖的水景。","ne pond","咖啡室和兒童遊樂區在舊圖找不到對應服務。","pond glass","舊水池與現今水景的位置不同，標示用途亦有別。","in their place","用 in their place 概括區域更新，避免把水景說成搬遷的水池。","in their place"],
 ["交通服務","公園的出入方式增加了甚麼？","核對兩個街道入口，再找能說明另一種交通方式的文字和箭頭。","upper lower park","兩個主要入口仍在。新圖另有地下停車場入口。","entry park","箭頭標明入口位置，未列車位數量。","an underground car park","用 to 連接入口和目的地，also 把交通補入新增服務。","has also"]
];
export const paragraphs=[
 [["The two plans illustrate the layout of Grange Park when it opened in 1920 and its arrangement today.","這兩張平面圖展示了格蘭奇公園在 1920 年首次開放時的布局，以及它今天的安排。"]],
 [["Overall, the park has been substantially modernised, with recreational facilities such as an amphitheatre, café, children’s play area and underground parking added.","整體而言，該公園已大幅現代化，新增了露天劇場、咖啡館、兒童遊樂區和地下停車場等休閒設施。"],["However, the two main entrances on Arnold Avenue and Eldon Street have been retained, and rose gardens remain important, although they have been reduced and reorganised.","然而，位於阿諾德大道和埃爾登街的兩個主要入口被保留下來，而玫瑰園仍然是重要元素，儘管它們的數量已減少並被重新安排。"]],
 [["In 1920, the park had a formal layout.","在 1920 年，該公園具有較正式的布局。"],["A fountain stood at its centre, while a stage for musicians occupied the western side.","一座噴泉位於公園中央，而音樂家表演台則佔據西側位置。"],["Three rose gardens were located in the northwest, northeast and southwest corners, and seating was distributed around the edges.","三個玫瑰園分別位於西北角、東北角和西南角，座位則分布在公園邊緣一帶。"],["The eastern half contained a pond for water plants in the northeast and a glasshouse in the southeast.","公園東半部包含位於東北方的水生植物池，以及位於東南方的玻璃溫室。"]],
 [["Today, the central fountain has been replaced by a square rose garden, surrounded by seats on all four sides.","如今，中央噴泉已被一個方形玫瑰園取代，而其四周均設有座位。"],["The former musicians’ stage has given way to a larger amphitheatre for concerts.","原本的音樂家表演台已被一個更大的露天音樂會劇場取代。"],["On the eastern side, the old pond and glasshouse have disappeared; in their place are a café, a children’s play area and a water feature.","在東側，舊有的池塘和玻璃溫室已經消失；取而代之的是咖啡館、兒童遊樂區和水景設施。"],["A new entrance to an underground car park has also been introduced from the southeast.","此外，東南方也新增了一個通往地下停車場的入口。"]]
];
export const windows=[
 ["*:upper lower","用兩個入口對齊全圖，接着按活動分類。"],
 ["*:upper lower","分別核對進出公園的位置，再看花園數目。"],
 ["A:upper lower","從上下兩個入口找出舊圖的中線。"],
 ["A:fount","由中央向左查看，讀出設施可供甚麼活動。"],
 ["A:upper lower","用兩個入口劃分外圍，沿兩側找同名用途。"],
 ["A:upper lower","看兩個入口右側與植物有關的文字。"],
 ["*:centre","由中央向外找花園和座位，兩類設施分開比較。"],
 ["*:nw","以左上方玫瑰園為參照，查看下方的活動場地。"],
 ["*:upper lower","從上到下核對右側的活動與服務。"],
 ["*:lower","沿下方街道向右查找出入公園的其他標記。"]
];
