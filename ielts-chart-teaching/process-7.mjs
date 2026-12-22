// T1-030 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1170,878];
export const question="The diagram below shows how geothermal energy is used to produce electricity.";
export const scope=[
 ["能源","地熱"],
 ["設備","地熱發電廠"],
 ["地下部分","水流與熱岩"],
 ["地上部分","發電與輸電"]
];
export const goals=["從編號與方向判斷整體結構","按下行、橫移和上行追蹤水流","沿地面設備追蹤能量的轉換"];
export const transfer=["若把 4.5 km 的括號移到地下的水平段，還能用 a depth of 嗎？","水平括號表示距離。可用 a distance of，只有垂直向下的深度才用 a depth of。"];
export const intro=["地面線把哪些設備分隔開？","辨認圖名，再用地面線分清地下的水井和地面的發電設備。","A C G","水、熱和電分別在哪裏出現？","先讀圖上的物質與設備名稱，再把題目的能源及產出連起來。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","用 illustrates 接發電廠的運作。"],
 ["how geothermal energy is used","the operation of a geothermal power plant","地熱發電廠的運作","借用圖名，寫出具體設備。"],
 ["to produce electricity","underground heat is converted into electricity","地下熱能轉化成電力","以 underground heat 解釋能源來源，用 into 引出輸出。"]
];
export const nodes={
 A:[193,205,124,190,"Cold water","地面冷水","1"],
 B:[133,684,122,150,"Injection well","注入井","2"],
 C:[435,718,386,55,"Hot rocks","地熱區的熱岩"],
 D:[975,685,150,148,"Production well","生產井","3"],
 E:[908,131,160,267,"Condenser","冷凝器","4"],
 F:[662,110,148,236,"Turbine","渦輪機","5"],
 G:[499,109,140,278,"Generator","發電機","5"],
 H:[328,34,134,357,"Power lines","輸電線"],
 I:[76,391,102,300,"4.5 km","深度約 4.5 公里"],
 J:[302,491,109,134,"Pumped down","冷水下行"],
 K:[807,491,114,134,"Pumped up","熱水上行"],
 L:[797,200,121,47,"Steam","蒸汽"],
 M:[633,126,54,54,"Stage five","第五步"]
};
export const edges={
 AB:["M265 441V662","Cold water is pumped down.","冷水沿注入井向下。","向下"],
 BC:["M267 682Q267 747 309 747H428","Water passes through hot rocks.","水橫向流入熱岩區。","地下"],
 CD:["M823 747H927Q978 747 978 681","Hot water reaches the other well.","受熱的水到達另一口井。","地下"],
 DE:["M980 650V402","Hot water is pumped up.","熱水沿生產井向上。","向上"],
 EF:["M841 225H804","Steam drives the turbine.","蒸汽驅動渦輪機。","蒸汽"],
 FG:["M673 225H635","The turbine powers the generator.","渦輪機帶動發電機。","連接軸"],
 GH:["M509 223H472Q450 246 430 246","Electricity travels along power lines.","電力沿電線送出。","輸電"]
};
export const decisions=[
 ["階段與方向","地上和地下共標了幾個階段？","按帶圈編號數一次，再從最後的輸出線查有沒有回到起點的箭嘴。","A B D E M","AB BC CD DE EF FG GH","五個編號串起水流和發電，輸電線沒有通回冷水起點。","M F+G","渦輪機和發電機同屬第五步。數工序時以編號為準。","five-stage","把步數和方向放在 process 前，先概括整體結構。"],
 ["轉化位置","沿圖前進時，甚麼先後發生改變？","先跟冷水走，再找 hot 和 steam。每次讀出物質的狀態和所在位置。","A J C K L G","AB BC CD DE EF FG GH","冷水下行，受熱後返回地面。蒸汽帶動設備發電。","J+K E+L","先在熱岩區吸熱，再按地面設備標籤寫蒸汽的產生。","key transformation","用 begins 和 ends 界定全程，再用 with 補充關鍵變化。","with the key"],
 ["讀取深度","4.5 公里量度的是哪一段？","先找括號的兩端，核對相鄰的井名和箭頭方向。","I A B","AB","括號沿左側垂直井道伸展，冷水從地面向下。","I+B","4.5 公里表示注入深度。水平段的長度未有標示。","a depth of","用 through 說明途經的井，再以 to a depth of 接數值。","to a depth"],
 ["井底方向","水流在井底如何轉向？","從注入井底的白色箭嘴開始，讀出中間標籤，再找另一側的井。","B C D","BC CD","水在地下橫向流過熱岩區，在這裏吸收熱量。","C+K","對照 hot rocks 與 hot water，區分熱源和受熱物。","horizontally","以 horizontally 表示方向，where 指回熱岩區。","where it"],
 ["兩口井","回到地面時經過同一口井嗎？","逐一配對井名、溫度和箭嘴，把右邊的井與左邊對照。","B+D J+K","CD DE","熱水由右側的生產井抽回地面。","AB DE","左井向下，右井向上。兩口井各有一個方向。","a separate production well","用 separate 說明兩口井的區別，再比較上行與下行。","in contrast"],
 ["地面設備","第四步的入口和出口各標了甚麼？","沿向上的水流找到地面裝置，再看向左的出口標籤。","K E L","DE E+L","熱水進入標為 Condenser 的裝置。出口標有 Steam。","L EF","按圖上名稱寫冷凝器和蒸汽，只交代圖示的進出關係。","from which","from which 指回 condenser，說明蒸汽由該處送出。","from which"],
 ["葉片運動","哪一種物質驅動渦輪機？","先找蒸汽旁的箭嘴，再看渦輪機葉片上的彎箭嘴。","L F","EF","蒸汽由右向左進入渦輪機。","F","彎箭嘴表示葉片旋轉。","causing","用 This steam 接上句，再用 causing 接運動結果。","causing the"],
 ["輸電終點","哪台機器轉動，哪台產生電力？","先比對兩台設備下方的說明，再沿輸電線確認電力去向。","F G H","EF FG","蒸汽驅動渦輪機，旋轉的渦輪機再帶動發電機。","G GH","發電機產生電力，電力經輸電線送出。","powers a generator","用 powers 表達帶動，which 指回發電機，that 指回電力。","which produces"]
];
export const paragraphs=[
 [["The diagram illustrates the operation of a geothermal power plant and the stages through which underground heat is converted into electricity.","該圖說明地熱發電廠的運作方式，以及地下熱能如何經過多個階段被轉化為電力。"]],
 [["Overall, this is a five-stage, linear process.","整體而言，這是一個五階段的線性流程。"],["It begins with cold water being pumped deep below the surface and ends with electricity being generated, with the key transformation occurring when water is heated by hot rocks and then used to produce steam.","它從冷水被泵入地表深處開始，以電力的產生結束；其中關鍵轉化發生在水被熱岩加熱後，再被用來產生蒸汽。"]],
 [["At the first stage, cold water stored at ground level is forced down through an injection well to a depth of about 4.5 kilometres.","第一階段，儲存在地面上的冷水被迫通過注入井下送至約 4.5 公里深處。"],["Once it reaches the geothermal zone, the water passes horizontally through an area of hot rocks, where it absorbs heat.","當水到達地熱區後，它會水平流經一片熱岩區，並在此吸收熱量。"],["It then travels back towards the surface through a separate production well, in contrast to the initial downward movement through the injection well.","然後，它會通過一口獨立的生產井返回地表；這與最初通過注入井向下流動形成對比。"]],
 [["After the heated water has been pumped up, it enters a condenser, from which steam is released.","加熱後的水被泵上來後，會進入冷凝器，並由此釋放出蒸汽。"],["This steam is directed into a turbine, causing the turbine blades to rotate.","這些蒸汽被引導進入渦輪機，使渦輪葉片旋轉。"],["In the final stage, the rotating turbine powers a generator, which produces electricity that is then transmitted through power lines.","在最後階段，旋轉的渦輪機帶動發電機，而發電機產生的電力隨後通過電線輸送出去。"]]
];
