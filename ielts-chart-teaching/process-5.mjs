// T1-028 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1198,928];
export const question="The diagram below shows how instant noodles are manufactured.";
export const scope=[
 ["產品","即食麵"],
 ["製造方式","工業生產"],
 ["起點","麵粉儲存"],
 ["終點","杯麵包裝"]
];
export const goals=["按主線分段，再定位額外加入的材料","追蹤麵粉變成麵餅的過程","檢查加熱、調味和包裝的先後"];
export const transfer=["若另一幅圖把調味料的箭嘴移到攪拌機，原句 at this point 還能放在裝杯之後嗎？","把調味料移到攪拌步驟描述，讓 at this point 緊接新的接收位置。"];
export const intro=["怎樣把標籤配回生產線？","讀出圖名，分清帶圈的編號、指向設備的細線及輸送物料的粗箭嘴。","A B H","從原料讀到包裝","按編號界定生產範圍，機器的細引線只用來辨認設備。"];
export const phrases=[
 ["The diagram below shows","The diagram illustrates","該圖說明","刪去方位詞 below，直接引出內容。"],
 ["how","the industrial process by which","透過工業流程","由機器和生產線歸納工業製造的背景。"],
 ["instant noodles are manufactured","instant noodles are manufactured","即食麵的製造","用產品作主語，保留一般現在式的被動結構。"]
];
export const nodes={
 A:[284,116,137,165,"Silos","儲存筒倉","1"],
 B:[243,425,84,113,"Mixer","攪拌機","2"],
 C:[358,461,75,82,"Sheets","麵片","3"],
 D:[461,473,84,75,"Strips","麵條","4"],
 E:[683,483,69,62,"Discs","圓麵餅","5"],
 F:[745,488,168,94,"Cooking and drying","油煮及乾燥","6"],
 G:[924,530,86,98,"Cups","裝杯及調味","7"],
 H:[916,694,104,134,"Labelling and sealing","貼標籤及封口","8"],
 I:[63,450,81,94,"Water and oil","水和油"],
 J:[663,587,193,80,"Vegetables and spices","蔬菜和香料","7"],
 K:[429,184,145,99,"Flour","貨車運粉"],
 L:[251,526,134,43,"Rollers","滾軸"],
 M:[716,799,199,89,"Finished cups","完成包裝的杯麵"],
 N:[879,354,194,83,"Oil and heat","用油烹煮後乾燥","6"],
 O:[657,689,198,78,"Final label","最後工序","8"]
};
export const edges={
 AB:["M319 287L302 422","Flour enters the mixer.","麵粉從筒倉送往攪拌機。"],
 IB:["M129 500H249","Water and oil are added.","水和油加入攪拌機。","側面加入"],
 BC:["M286 512H395","Rollers flatten the dough.","麵糰經滾軸壓成薄片。","沿輸送帶"],
 CD:["M395 512H504","Sheets are cut into strips.","麵片切成麵條。","沿輸送帶"],
 DE:["M504 512H719","Strips are shaped into discs.","麵條塑成圓麵餅。","沿輸送帶"],
 EF:["M719 512L757 513L778 534H830L858 513H892","Discs are cooked and dried.","麵餅油煮後乾燥。","沿輸送帶"],
 FG:["M893 513H966V592","Dried discs go into cups.","乾麵餅裝入杯中。","沿生產線"],
 GH:["M965 594V784","The cups are sealed and labelled.","杯子封口並貼上標籤。","沿生產線"],
 HM:["M965 784V843H754","Finished cups leave the line.","完成包裝的杯麵離開生產線。","沿輸送帶"]
};
export const decisions=[
 ["工序數目","生產線有幾個編號？","由筒倉開始沿編號走。查最後兩個動作共用幾個編號，再查有沒有回程。","A B C D E F G H","AB BC CD DE EF FG GH HM","八個編號由儲存到封裝，完成包裝的杯麵離開生產線。","A+O","貼標籤和封口同屬第八步。","eight-stage","用 eight-stage 修飾 procedure，以 starts 和 ends 寫兩端。","and ends with"],
 ["分段位置","麵糰在哪一格完成造型？","先找最後一次改變形狀的位置，再讀下一步的用途。","C D E N","BC CD DE","麵糰變成薄片、麵條和麵餅，到第五步完成造型。","EF FG J+G GH","其後轉為油煮、調味及包裝，可由第六步另起一段。","followed by","先用動名詞概括成形，再用 followed by 引入後段。","followed by"],
 ["運送與儲存","貨車與筒倉各有甚麼作用？","查看貨車上的文字，再把第一個編號配回容器。","K A","K+A","車身寫着 FLOUR，旁邊兩個筒倉用來儲存麵粉。","A","兩個筒倉共用一個編號，儲存只計一次。","delivered by truck","以 flour 為共同主語，delivered 和 kept 共用 is。","and kept"],
 ["側面加入","哪兩支粗箭嘴指向同一台機器？","先由筒倉往下走，再從左側原料往右走，核對目的地。","A I B","AB IB","麵粉由上方進入攪拌機，水和油從左側加入。","I+B","三種材料在攪拌機內形成麵糰。","where","用 where 指回 mixer，再用 to form 指出混合結果。","where water"],
 ["設備作用","哪個部件把麵糰壓薄？","先讀 Rollers 的標示，再對照滾軸前後物料的形狀。","B L C","BC","滾軸把麵糰壓成薄片。","L+C","rollers 是設備，dough sheets 是處理後的形態。","which flatten","用 which 指回複數 rollers，配合原形動詞 flatten。","which flatten"],
 ["連續成形","第三至第五步的形狀有何次序？","沿輸送帶追蹤相鄰三個編號，逐次讀出形狀。","C D E","CD DE","薄片先切成窄條，窄條再塑成圓麵餅。","D+E","第二個分句沿用第一個分句所得的 strips。","shaped into","用 These sheets 接上句，再重複 strips 連接兩次轉變。","and the strips"],
 ["加熱與乾燥","第六步的油和第二步的油用途相同嗎？","找出兩個 oil 標籤，把各自的工序配回原圖。","I N","IB EF","第二步的油加入麵糰，第六步的油用於烹煮。","N+F","讀出第六步內的兩個動作，油煮後再乾燥。","cooked in oil","用 in oil 說明烹煮方式，再用 then 接 dried。","and then dried"],
 ["裝杯","麵餅在甚麼時候裝杯？","跟第六步後的輸送帶走，找出方向轉彎和杯子出現的位置。","F G","FG","已乾燥的麵餅由水平生產線轉到裝杯位置。","F+G","先完成加熱和乾燥，再分裝到杯內。","individual cups","Once 從句交代先決條件，主句以 dried discs 承接。","the dried discs"],
 ["配料位置","蔬菜和香料在哪裏加入？","核對第七步的文字引線指向哪一格，再與左側水和油的入口比較。","J G I B","IB FG J+G","水和油進入攪拌機，蔬菜和香料的標籤指向杯子。","J+G","先寫裝杯，再用 at this point 回指這個位置。","at this point","用 are added 寫配料。後半句可概括調味後的結果。","turning the"],
 ["末步處理","杯麵離開生產線前還要做甚麼？","找到最後一個編號，讀出同一格的兩個動詞，再看末端的杯子。","O H M","GH HM","杯子在離開生產線前完成封口和貼標籤。","O+M","兩個動作同屬第八步，圖中沒有細分次序。","sealed and labelled","用 and 並列兩個動作，before 只限定離開生產線的時間。","before leaving"]
];
export const paragraphs=[
 [["The diagram illustrates the industrial process by which instant noodles are manufactured.","該圖說明即食麵是如何透過工業流程被製造出來的。"]],
 [["Overall, this is a linear, eight-stage procedure that starts with flour being stored in silos and ends with finished noodle cups being sealed and labelled.","整體而言，這是一個線性的八階段流程，從麵粉被存放在筒倉開始，以完成的麵杯被密封並貼上標籤結束。"],["Broadly, the process can be divided into two phases: preparing and shaping the dough, followed by cooking, flavouring and packaging the product.","大致上，該流程可分為兩個階段：先準備並塑造麵團，然後烹煮、調味並包裝產品。"]],
 [["At the beginning, flour is delivered by truck and kept in storage silos.","一開始，麵粉由貨車運送，並被存放在儲存筒倉中。"],["It is then transferred to a mixer, where water and oil are added to form dough.","然後，麵粉被轉移到攪拌機中，在那裡加入水和油以形成麵團。"],["After this mixture has been prepared, it passes through a series of rollers, which flatten it into thin dough sheets.","當這種混合物準備完成後，它會通過一系列滾軸，被壓平成薄薄的麵團片。"],["These sheets are subsequently cut into narrow strips, and the strips are shaped into round noodle discs.","隨後，這些麵團片被切成狹長條狀，而這些條狀物再被塑造成圓形麵餅。"]],
 [["In the second half of the process, the noodle discs are cooked in oil and then dried.","在流程的後半部分，麵餅會在油中被烹煮，然後被烘乾。"],["Once this heating stage has been completed, the dried discs are placed into individual cups.","當這個加熱階段完成後，乾燥的麵餅會被放入各自的杯子中。"],["Vegetables and spices are added at this point, turning the plain noodles into a complete convenience product.","在這個階段，蔬菜和香料會被加入，使原本普通的麵條變成完整的便利食品。"],["Finally, the cups are sealed and labelled before leaving the production line.","最後，杯子在離開生產線前會被密封並貼上標籤。"]]
];
