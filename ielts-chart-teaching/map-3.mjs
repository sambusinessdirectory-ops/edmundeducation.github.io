// T1-035 · Original image coordinates, independently registered A and B.
export const size=[918,861];
export const question="The diagram below shows the floor plan of a public library 20 years ago and how it looks now.";
export const site="Central Library";
export const dates=["20 years ago","Today"];
export const crops=[
 [55,39,742,382],
 [55,480,742,381]
];
export const anchors="door wall";
export const scope=[
 ["場地","Central Library"],
 ["圖示","two plans"],
 ["較早","20 years ago"],
 ["較後","today"]
];
export const goals=["先看中央，再按房間用途判斷服務有何改變","面向圖中央，比較左方各室的用途","核對右方三區及服務方式"];
export const transfer=["若書桌移至同一個房間的另一角，能說房間換了用途嗎？","書桌位置有變，房間仍可供閱讀。可寫 the furniture was rearranged。"];
export const phrases=[
 ["The diagram below shows","The two plans illustrate","兩張平面圖展示","題目以單數介紹圖示，範文以兩張平面圖為主語。"],
 ["the floor plan of a public library","how the Central Library has been reorganised","中央圖書館如何重新規劃","用館名配合被動式，聚焦空間安排。"],
 ["20 years ago and how it looks now","over the last two decades","過去二十年間","用 two decades 保留二十年的時間跨度。"]
];
export const sites={
 "door":[["入口","M375 378h104v39h-104Z"],["入口","M375 819h104v40h-104Z"]],
 "wall":[["右上角外牆","~M701 47H788V124"],["右上角外牆","~M701 488H788V565"]],
 "centre":[["桌椅","M377 131h98v208h-98Z"],["中央空間","M377 572h98v208h-98Z"]],
 "tl":[["影音室","M66 47h289v99h-289Z"],["故事活動及兒童小說","M66 488h289v151h-289Z"]],
 "ml":[["成人小說","M66 147h289v140h-289Z"],["參考書","M66 640h289v88h-289Z"]],
 "bl":[["報刊閱覽室","M66 287h289v98h-289Z"],["電腦室","M66 728h289v98h-289Z"]],
 "tr":[["兒童書籍","M499 47h289v99h-289Z"],["演講室","M499 488h289v98h-289Z"]],
 "mr":[["成人非小說","M500 147h288v139h-288Z"],["小說及自助服務","M500 586h288v141h-288Z"]],
 "br":[["查詢處","M499 385Q505 288 594 288H787V385Z"],["咖啡室","M499 728h289v98h-289Z"]],
 "sofa":[null,["沙發和故事活動","M71 493h281v94h-281Z"]],
 "fiction":[null,["兒童小說","M68 593h245v33h-245Z"]],
 "ref":[null,["參考書","M95 664h225v37h-225Z"]],
 "books":[null,["成人小說","M539 591h219v35h-219Z"]],
 "desk":[null,["資訊台","M553 631h183v32h-183Z"]],
 "self":[null,["自助機","M526 670h238v48h-238Z"]]
};
export const decisions=[
 ["服務種類","怎樣判斷圖書館的用途有沒有增加？","從入口看中央，再逐一比較左右兩側的房間。找出書籍以外的服務。","centre tl bl tr br","故事活動、電腦、演講和餐飲分佈在四角。","ml mr","中段仍有藏書，圖書館兼具閱讀和多種服務。","more varied","以 from…into… 寫出轉變，再用 with 引出服務類別。","with new areas"],
 ["佈局主線","怎樣分開保留項目和改動？","把入口當作起點，核對中央的家具，再查服務櫃位。","door centre","入口位置相同，今天的中央空間沒有畫出原有的桌椅。","br desk self","原查詢處現在是咖啡室，右側中段另有資訊台及自助機。","Although","用 Although 先寫保留的入口，把較大的改動放在主句。","the central"],
 ["舊圖中心","如何描述舊圖的中央與四周？","只讀二十年前的平面圖，先看中央的物件，再看周圍房間的排列。","centre","中央放有兩組桌椅。","tl tr br bl","四個角落均有房間，圍繞中央的桌椅。","was occupied by","用過去式寫舊佈局，再以 with 概括周圍的房間。","with rooms"],
 ["左側舊貌","如何有次序地介紹左側？","從舊圖左上角往入口方向讀，分別記下上、中、下三處用途。","tl ml bl","左側依次是影音室、成人小說和報刊閱覽室。","bl door","閱覽室靠近入口。圖無指南針，範文以圖上方為北，亦可直接寫 top left。","On the left","用 On the left 定位，再用 in the centre 和 near the entrance 排列細節。","adult fiction"],
 ["左側新貌","同一側的房間如何重新分配？","比對左上房間的下邊界和標籤，再查入口左邊的房間。","tl sofa fiction","上方房間向下延伸，設有沙發、故事活動空間及兒童小說。","bl","舊閱覽室的位置現為電腦室。","the former","用 former 指舊區域，以 while 帶出另一處轉變。","while the old"],
 ["書籍位置","左側中段現時放置甚麼？","對齊左邊上下兩室，讀出兩室之間的新舊標籤。","ml","成人小說原先位於左側中段。","ref","新圖同一帶標有 All reference books。","has also been introduced","用 also 補充新增書區，以現在完成式交代現況。"],
 ["右上房間","右上角房間有何變化？","對齊右上兩面牆，在相同輪廓內各讀一次用途。","wall tr","房間仍在右上方，原有兒童書籍區的位置改作演講室。","tr fiction","新圖左邊標示兒童小說。兩個標籤的範圍不同，不能推斷所有書都搬到左邊。","has been replaced by","把舊書區放在被動句的主語位置，by 後寫新用途。"],
 ["右側服務","哪些設施可放在同一句？","找出右方中段的全部標籤，再看入口右邊的房間。","mr books desk self","原成人非小說區現有成人小說、資訊台及自助機。","br","入口右側的舊查詢處改為咖啡室。","now houses","用 houses 列出同區三項設施，再用 whereas 轉到另一個房間。","whereas"]
];
export const paragraphs=[
 [["The two plans illustrate how the Central Library has been reorganised over the last two decades.","這兩張平面圖說明中央圖書館在過去二十年間如何被重新規劃。"]],
 [["Overall, the library has changed from a mainly book- and reading-based space into a more varied facility, with new areas for technology, events, lectures and refreshments.","整體而言，該圖書館已經從一個主要以藏書和閱讀為主的空間，轉變成一個功能更為多元的設施，新增了科技、活動、講座和餐飲相關區域。"],["Although the entrance remains in the same position, the central seating has disappeared and several services have been relocated or modernised.","雖然入口仍在相同位置，但中央座位區已經消失，而多項服務已被重新安置或現代化。"]],
 [["Twenty years ago, the middle of the library was occupied by tables and chairs, with rooms arranged around it.","二十年前，圖書館中央設有桌椅，周圍則分布著不同房間。"],["On the left, there was a media room for CDs, videos and computer games in the north-west corner, adult fiction books in the centre, and a reading room for newspapers and magazines near the entrance.","在左側，西北角有一個供放置 CDs 、錄像和電腦遊戲的媒體室，中部是成人小說書籍區，靠近入口處則是供閱讀報紙和雜誌的閱覽室。"],["Today, this side has been fully reorganised: the former media and fiction sections contain children’s fiction books, storytelling space and sofas, while the old reading room has become a computer room.","如今，這一側已被完全重新規劃：原來的媒體室和成人小說區變成兒童小說書籍區、講故事活動空間和沙發區，而舊閱覽室則變成電腦室。"],["A section for all reference books has also been introduced.","此外，圖書館亦新增了一個全部參考書區。"]],
 [["On the right, the old children’s books area has been replaced by a lecture room.","在右側，舊兒童書籍區已被講座室取代。"],["The former adult non-fiction section now houses adult fiction, an information desk and self-service machines, whereas the old enquiry desk has been converted into a café.","原本的成人非小說書籍區現在設有成人小說、資訊服務台和自助服務機，而舊詢問處則已被改建成咖啡館。"]]
];
export const windows=[
 ["*:door centre","從入口往中央讀，再轉向四角。"],
 ["*:door","先確認入口，再由入口正上方開始比較。"],
 ["A:door","由舊圖下方入口往上看，將中央與周邊分開。"],
 ["A:door bl","先在入口左方找下方房間，沿同一側往上讀。"],
 ["*:tl ml","比較左上方房間的下邊界，查看新圖多佔了哪部分。"],
 ["*:bl","先對齊左下角，讀它上方的書區標籤。"],
 ["*:wall","從右上角沿牆讀至第一個房門。"],
 ["*:tr br","以右上、右下兩個房間劃定中間的服務區。"]
];
