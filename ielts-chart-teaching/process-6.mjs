// T1-029 · Geometry in source image pixels. Each route follows the original drawing.
export const size=[1108,842];
export const question="The diagram below shows how electricity is generated in a hydroelectric power station.";
export const scope=[
 ["設備","水力發電站"],
 ["媒介","水"],
 ["兩種狀態","日間與夜間"],
 ["輸出","電力"]
];
export const goals=["先區分日夜，再比較水流與輸電","沿日間路線讀出兩個去向","沿夜間箭嘴解釋如何恢復儲水"];
export const transfer=["若另一幅圖只有日間水流，沒有向上的箭嘴或抽水標示，可否寫成每日循環？","只描述向下的發電路線。要說明每日循環，還須有水流返回高處及運行時間的證據。"];
export const intro=["圖中哪些位置固定，哪些標籤表示時間？","先找兩個水庫和發電站，再分清 Day 和 Night。沿每條線查它運送甚麼。","A B C","兩個水庫在甚麼位置？","高位水庫在左上方，低位水庫在右下方。用位置交代水位落差。"];
export const phrases=[
 ["The diagram below shows how","The diagram illustrates how","該圖說明如何","用 how 引出發電站的運作。"],
 ["electricity is generated in a hydroelectric power station","a hydroelectric power station produces electricity","水力發電站產生電力","把發電站轉為主語，用主動動詞 produces。"],
 ["a hydroelectric power station","by using water stored at different heights","利用儲存在不同高度的水","從水庫標籤讀出高度差，以 by using 補充方法。"]
];
export const nodes={
 A:[146,192,140,80,"Upper reservoir","高位水庫"],
 B:[657,509,114,70,"Reversible turbines","可逆式渦輪機"],
 C:[928,488,137,71,"Lower reservoir","低位水庫"],
 D:[280,128,116,226,"Dam","水壩"],
 E:[643,326,143,77,"Generator","發電機"],
 F:[945,339,152,65,"National grid","國家電網"],
 G:[43,80,107,85,"River","河流"],
 H:[106,428,218,33,"Day · open","日間進水口開啟"],
 I:[135,459,164,32,"Night · closed","夜間進水口關閉"],
 J:[596,730,269,32,"Day · generate","日間帶動發電機"],
 K:[599,760,265,58,"Night · pump","夜間抽水"],
 L:[276,345,110,38,"Intake","進水口"],
 M:[789,339,134,59,"Power lines","輸電線"],
 N:[409,305,234,178,"Downhill","日間向下"],
 O:[353,400,201,165,"Uphill","夜間向上"]
};
export const edges={
 GA:["M68 92L124 122","River water enters storage.","河水流入高位水庫。","日間 · 來水"],
 AB:["M435 360L588 471","Water flows down to the turbines.","水沿斜管向下流到渦輪機。","日間 · 水流"],
 BC:["M802 516H850","Water reaches the lower reservoir.","水排入低位水庫。","日間 · 水流"],
 CB:["M843 569H794","Water returns to the turbines.","從低位水庫抽水回流。","夜間 · 水流"],
 BA:["M546 517L391 406","Water is pumped uphill.","水被抽回高位水庫。","夜間 · 水流"],
 BE:["M714 520V398","The turbines drive a generator.","渦輪機帶動發電機。","日間 · 傳動"],
 EF:["M920 359H950","Power goes to the national grid.","電力送到國家電網。","日間 · 輸電"]
};
export const decisions=[
 ["運行方式","同一條斜管的水流方向會改變嗎？","把兩個水庫當固定參照。先沿 Day 走完全程，再回到低處按 Night 追蹤。","A+C N O","I CB BA","日間水往低處流，夜間從低處抽回高處。兩種狀態分開讀。","CB BA A","夜間回到原來的高位水庫，恢復翌日的供水。","daily cycle","用 during the day 交代下行，再用 while at night 對照回程。","while at night"],
 ["設備與輸出","甚麼設備控制或改變水流？電力又到哪裏？","找出水庫出口的結構與兩種模式都經過的機件，再單獨沿輸電線走。","D B J+K","D AB BC CB BA","水壩位於高位水庫旁，可逆式渦輪機供日夜兩種模式使用。","BE M EF","由發電機沿輸電線看，電力終點為國家電網。","reversible turbines","先並列設備，再以 electricity 作第二個分句的主語。","and the electricity"],
 ["儲水位置","河水最初儲存在哪裏？","順河流方向找第一個水庫，對照它與水壩的位置。","G A D","GA","河水進入高位水庫，蓄在壩後。","A+D","behind the dam 交代水庫與水壩的相對位置。","is held","用 In the daytime 定位時段，is held 描述儲水狀態。"],
 ["開關與方向","白天進水口處於甚麼狀態？","讀 intake 旁 Day 的字，再沿日間箭嘴找去向。","H L N","H AB","進水口開啟後，儲水沿斜管向下流。","A+B","斜管連接高位水庫和發電站，through 寫路徑，towards 寫方向。","through a sloping pipe","用 When 交代開啟條件，主句寫水被放出。","the stored water"],
 ["發電機件","水先經過哪件設備？誰帶動發電機？","先跟水流到渦輪機，再讀渦輪機下方的日間功能標示。","N B J E","AB J BE","水流經渦輪機，渦輪機帶動發電機。","B+E EF","these 指複數 turbines，which 指單數 generator。","operate a generator","水、渦輪機和發電機依次作主語，核對動詞單複數。","which converts"],
 ["兩個終點","離開發電站的兩條線分別運送甚麼？","從發電機跟輸電線，再從渦輪機跟日間水流。每次說出介質和終點。","E M B C","BE EF","電力經輸電線送到國家電網。","BC C+F","用過的水流入低位水庫。把兩個終點並列，避免混淆。","while","用 while 連接同一時段的兩種去向，第二句重寫 water。","while the used"],
 ["切換時間","由日轉夜，哪個方向改變了？","固定水壩和兩個水庫。記住日間的起點與終點，再只看夜間箭嘴。","A+C N O","AB BC I CB BA","兩個水庫交換起點和終點，固定設備保持原位。","N+O","斜管旁兩支箭嘴朝向相反，圖中只顯示水流逆轉。","is reversed","用 At night 開段，再概括水流方向的轉變。"],
 ["夜間抽水","夜間的開關和渦輪機分別如何運作？","讀 intake 的 Night 標籤，再從下方水庫沿回程走，核對抽水說明。","I K C","I CB K BA","進水口關閉。可逆式渦輪機把低位水庫的水送回上方。","C+B BA","以水作主語，用 through 接途經設備，再用 to 接目的地。","is pumped back","先交代 is closed，再以 is pumped back 表示回流。","and water from"],
 ["翌日供水","夜間水流終點怎樣接回白天？","先走完夜間路線，停在終點。切換到翌日，查第一條路線從哪裏開始。","K A H","CB BA","抽水把水送回高位水庫，補充儲水。","H AB BC","翌日重新開啟進水口，水又可向下流經渦輪機。","allowing","用 This 回指夜間抽水，再以 allowing 交代結果。","allowing the"]
];
export const paragraphs=[
 [["The diagram illustrates how a hydroelectric power station produces electricity by using water stored at different heights.","該圖說明一座水力發電站如何利用儲存在不同高度的水來產生電力。"]],
 [["Overall, the system works as a daily cycle: during the day, water flows downwards from an upper reservoir to generate electricity, while at night the same water is pumped back uphill for reuse.","整體而言，該系統以每日循環的方式運作：白天，水從上方水庫向下流動以產生電力；夜晚，同一批水會被抽回高處，以便再次使用。"],["A dam and reversible turbines are the central features, and the electricity produced is sent to the national grid.","水壩和可逆式渦輪機是該系統的核心部件，而產生的電力會被輸送到國家電網。"]],
 [["In the daytime, river water is held in the high-level reservoir behind the dam.","白天，河水被儲存在水壩後方的高位水庫中。"],["When the intake is opened, the stored water is released through a sloping pipe towards the power station.","當進水口打開時，儲存的水會通過一條傾斜的管道流向發電站。"],["As it passes through the reversible turbines, these operate a generator, which converts the energy from the moving water into electricity.","當水流經可逆式渦輪機時，渦輪機會帶動發電機，而發電機會把水流的能量轉化為電力。"],["The power is then transmitted by power lines to the national grid, while the used water is discharged into the low-level reservoir.","隨後，電力會通過電力線輸送到國家電網，而使用過的水則被排入低位水庫。"]],
 [["At night, the direction of movement is reversed.","到了夜晚，水流方向會反過來。"],["The intake at the dam is closed, and water from the lower reservoir is pumped back through the same turbine system and conduit to the upper reservoir.","水壩處的進水口會關閉，而低位水庫中的水會通過同一套渦輪系統和導管被抽回高位水庫。"],["This restores the supply of water, allowing the process to begin again the following day.","這樣可以恢復高位水庫中的水量，使整個過程能夠在第二天再次開始。"]]
];
