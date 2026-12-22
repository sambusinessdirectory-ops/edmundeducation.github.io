// T1-039 · Original image coordinates, independently registered A and B.
export const size=[984,1057];
export const question="The two maps below show road access to a city hospital in 2007 and in 2010.";
export const site="City Hospital";
export const dates=["2007","2010"];
export const crops=[
 [23,2,947,522],
 [23,533,947,522]
];
export const anchors="hospital city";
export const scope=[
 ["目的地","a city hospital"],
 ["主題","road access"],
 ["較早","2007"],
 ["較後","2010"]
];
export const goals=["比較道路、巴士服務及停車安排，找出保留項目","沿 2007 年道路定位車站和共用車場","追蹤 2010 年的接駁道路和分開的停車設施"];
export const transfer=["若巴士站的位置不變，只增設一條接駁路，應比較甚麼？","核對同一個巴士站的連接方式，用 a new link 描述新增道路。"];
export const phrases=[
 ["The two maps below show","The maps compare","兩幅圖比較","用 compare 引出兩個過去年份的比較。"],
 ["road access to a city hospital","road access to a city hospital","前往一所市立醫院的道路安排","保留 road access，清楚限定交通主題。"],
 ["in 2007 and in 2010","in 2007 and 2010","在 2007 和 2010 年","兩個年份共用 in，正文描述已發生的改動。"]
];
export const sites={
 "hospital":[["市立醫院","M336 92h138v66h-138Z"],["市立醫院","M338 622h138v66h-138Z"]],
 "city":[["城市路","~M173 436H632"],["城市路","~M175 966H353M458 966H633"]],
 "ring":[["環路","~M404 244H278Q252 244 252 219V53Q252 28 278 28H532Q555 28 555 56V214Q555 244 529 244H404"],["環路","~M352 776H278Q252 776 252 751V585Q252 560 278 560H532Q555 560 555 588V746Q555 776 529 776H457"]],
 "street":[["醫院路","~M403 436V244"],["醫院路","~M405 912V829"]],
 "one":[["北端交界","M385 227h39v41h-39Z"],["北端迴旋處","M353 775a52 54 0 1 0 104 0a52 54 0 1 0 -104 0Z"]],
 "two":[["南端交界","M385 413h39v44h-39Z"],["南端迴旋處","M353 965a52 54 0 1 0 104 0a52 54 0 1 0 -104 0Z"]],
 "key":[["巴士站圖例","M772 169h171v45h-171Z"],null],
 "stops":[["六處巴士站","M351 279h33v23h-33ZM351 332h33v23h-33ZM351 385h33v23h-33ZM422 279h33v23h-33ZM422 332h33v23h-33ZM422 385h33v23h-33Z"],["巴士總站","M195 813h152v101h-152Z"]],
 "a":[["西側第一站","M351 279h33v23h-33Z"],null],
 "b":[["西側第二站","M351 332h33v23h-33Z"],null],
 "c":[["西側第三站","M351 385h33v23h-33Z"],null],
 "d":[["東側第一站","M422 279h33v23h-33Z"],null],
 "e":[["東側第二站","M422 332h33v23h-33Z"],null],
 "f":[["東側第三站","M422 385h33v23h-33Z"],null],
 "park":[["職員及公眾共用","M544 267h176v73h-176Z"],["職員及公眾分區","M450 812h71v90h-71ZM595 623h92v96h-92Z"]],
 "old":[["共用停車場","M419 261h111v158h-111Z"],["職員停車場","M420 828L457 792H532V949H458L420 912Z"]],
 "bus":[null,["巴士總站","M195 813h152v101h-152Z"]],
 "linkN":[null,["北面接駁路","~M315 828L341 825L372 806"]],
 "linkS":[null,["南面接駁路","~M315 899L338 901L372 929"]],
 "new":[null,["公眾停車場","M572 576h133v191h-133Z"]],
 "gap":[null,["公眾車場入口","~M555 618V667H593"]]
};
export const decisions=[
 ["交通設施","哪些改動涉及不同用路者？","分開記錄醫院路兩端、巴士標記及停車標籤，再按用途分類。","one two stops","兩端多了迴旋處，沿路的巴士站由巴士總站取代。","old new park","原有車場供兩類人士共用，新圖把職員和公眾分開。","substantially reorganised","用 reorganised 概括路口與設施重組，separate 交代分區。","and the original"],
 ["道路位置","路口改動是否代表道路改道？","沿三條具名道路逐一核對走向，另查兩端交界的形狀。","city street ring","城市路在南，醫院路南北走向，環路仍包圍醫院。","one two","交界形狀改變，三條主要道路的位置仍能對應。","however","把 however 放在主語後，提示這句轉寫保留項目。"],
 ["舊圖路線","如何由城市路讀到醫院周圍？","在 2007 年圖沿醫院路向北，再沿外圍道路走一圈。","city street","醫院路從城市路向北伸延至環路。","ring hospital","環路繞着醫院外圍。兩條路的接點位於醫院南面。","from City Road","用 from…to… 指明兩端，which 回指 Ring Road。","which surrounded"],
 ["站點數目","哪個圖示才計作一個巴士站？","查 2007 年圖例。沿西側由北向南數，再回到東側從頭數，排除圖例。","key a b c","西側共三個標記。右上圖例只用來識別符號。","d e f stops","東側也有三個，合計六個，平均分佈在道路兩旁。","three on each side","用 Six 寫總數，逗號後以 three on each side 補充分佈。","three on"],
 ["早期停車安排","舊圖如何表達位置和使用者？","在 2007 年圖沿箭頭找到停車場，分開讀使用者和所在方位。","park old","舊圖的同一停車場同時供職員及公眾使用。","street old ring","車場位於醫院路以東，環路的正下方。","for both","用 both…and… 寫兩組使用者，再用兩條道路定位。","stood to"],
 ["路網重組","哪些證據能說明交通安排經過重劃？","比較兩端交界和總站接駁，分開描述路線與行車成效。","one two","兩個交界改成迴旋處。","bus linkN linkS","巴士總站分別連到兩個迴旋處。圖上沒有車速或安全數據。","had been redesigned","以 By 2010 配過去完成式，後文用道路配置支持判斷。"],
 ["路口配對","如何確定每端各有一個新路口？","從城市路開始，在醫院路的兩端對照圓環和相交道路。","city two street","南端的圓環位於醫院路與城市路的交界。","one ring","北端的圓環接到環路，兩端各一個。","at each end","先用 each end 概括，再用 one 和 the other 分別定位。","one at"],
 ["巴士接駁","新總站究竟連到哪幾處？","先對照站點，再由總站分兩次沿接駁路追到圓環。","stops bus linkN one","第一條路由總站右上方接到北端迴旋處。","bus linkS two linkN","第二條接到南端。兩條線都接通，才可寫 both。","both roundabouts","用 replaced by 表明設施更替，再以 with 交代兩條連接。","with access"],
 ["車場分配","如何區分兩個車場的位置和使用者？","讀出兩組停車場標籤，再沿環路核對新車場的入口。","park old new","職員車場在醫院路東面，公眾車場在醫院東面，兩者的參照物不同。","ring gap new","環路東側有開口直通公眾車場。","separated","用 while 對照兩處，reached directly from 交代公眾車場的通道。","while a new"]
];
export const paragraphs=[
 [["The maps compare road access to a city hospital in 2007 and 2010.","這兩幅地圖比較了 2007 年和 2010 年通往一所城市醫院的道路通達情況。"]],
 [["Overall, the layout was substantially reorganised: two roundabouts and a bus station were introduced, and the original combined car park was replaced by separate staff and public parking facilities.","整體而言，該區佈局被大幅重新規劃：新增了兩個迴旋處和一個巴士總站，而原本供員工和公眾共同使用的停車場則被分成員工停車場和公眾停車場。"],["The three main roads, however, remained in the same positions.","然而，三條主要道路的位置保持不變。"]],
 [["In 2007, Hospital Road ran northwards from City Road to the Ring Road, which surrounded the hospital.","2007 年，醫院路從城市路向北延伸至環路，而環路圍繞著醫院。"],["Six small bus stops were placed along Hospital Road, three on each side.","六個小型巴士站沿醫院路設置，左右兩側各三個。"],["A single car park for both staff and the public stood to the east of this road, just below the Ring Road.","一個供員工和公眾共同使用的停車場位於這條路以東、環路正下方。"]],
 [["By 2010, traffic flow had been redesigned more systematically.","到 2010 年，交通流線已被更有系統地重新設計。"],["A roundabout had been built at each end of Hospital Road, one at its junction with City Road and the other where it joined the Ring Road.","醫院路兩端各建了一個迴旋處，一個位於它與城市路的交界處，另一個位於它與環路相接的位置。"],["The bus stops had been removed and replaced by a bus station on the western side, with access links to both roundabouts.","原有巴士站被移除，並由西側的一個巴士總站取代，而該巴士總站有道路連接至兩個迴旋處。"],["Parking was also separated: the staff car park occupied the area east of Hospital Road, while a new public car park was constructed east of the hospital, reached directly from the Ring Road.","停車安排也被分開：員工停車場佔據醫院路以東的區域，而一個新的公眾停車場則建於醫院東側，可直接從環路進入。"]]
];
export const windows=[
 ["*:hospital city","以醫院和城市路固定南北兩端，讀中間的交通設施。"],
 ["*:hospital","固定醫院，從南面道路開始比較走向。"],
 ["A:city","從南面的城市路起步，按指北針向北追蹤。"],
 ["A:key street","先認清巴士站符號，再以醫院路分開兩側。"],
 ["A:street","先沿醫院路由南往北讀，找出東面的地塊。"],
 ["*:street","比較相同路段的兩端和西側。"],
 ["*:street","從醫院路中段分別向南、向北查看。"],
 ["*:stops","以兩圖的巴士標記為起點，核對它們與道路的接點。"],
 ["*:hospital street","醫院和醫院路是兩個不同的參照點，先逐一定位。"]
];
