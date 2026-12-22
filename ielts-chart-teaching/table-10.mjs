// T1-052 · Writing Practice text and authored evidence routes. Manual V3 p. 359.
export const question="The table shows the Proportions of Pupils Attending Four Secondary School Types Between 2000 and 2009.";
export const paragraphs=[
 [["The table compares the proportions of pupils enrolled in four types of secondary school in 2000, 2005 and 2009.","該表格比較了 2000 年、 2005 年和 2009 年四類中學的學生就讀比例。"]],
 [["Overall, attendance shifted markedly away from voluntary-controlled and grammar schools towards community schools.","整體而言，學生就讀比例明顯由志願控制學校和文法學校轉向社區學校。"],["While voluntary-controlled schools had by far the largest share at the beginning, community schools became the dominant type by 2009, and specialist schools remained the smallest or joint-smallest category throughout.","雖然志願控制學校在最初佔比遠遠最高，但到 2009 年，社區學校已成為最主要的類別，而專科學校在整段期間一直是最小或並列最小的類別。"]],
 [["In 2000, just over half of pupils attended voluntary-controlled schools, at 52%, making this sector more than twice as large as grammar schools, which accounted for 24%.","在 2000 年，剛過半數學生就讀於志願控制學校，比例為 52% ，使這一類別的佔比超過文法學校的兩倍；文法學校則佔 24% 。"],["Specialist and community schools each had 12%, so their combined share was equal to that of grammar schools alone.","專科學校和社區學校各佔 12% ，因此兩者合計比例正好等同於文法學校單獨的比例。"],["By 2005, however, voluntary-controlled schools had fallen to 38%, while community schools had climbed sharply to 32%, narrowing the gap between the two leading categories to only six percentage points.","然而，到 2005 年，志願控制學校已下降至 38% ，而社區學校則大幅上升至 32%，使兩個主要類別之間的差距收窄至僅 6 個百分點。"]],
 [["The change became more pronounced by 2009.","到 2009 年，這一變化變得更加明顯。"],["Community schools rose further to 58%, almost five times their initial proportion.","社區學校進一步上升至 58% ，幾乎是其最初比例的五倍。"],["By contrast, voluntary-controlled schools dropped to 20%, less than half their 2000 figure.","相比之下，志願控制學校下降至 20% ，不到其 2000 年數字的一半。"],["Grammar schools also declined steadily, from 24% to 12%, while specialist schools slipped only slightly, from 12% to 10%.","文法學校也持續下降，從 24% 跌至 12% ；而專科學校則只輕微下滑，從 12% 降至 10%。"]]
];
export const scope=["讀四類中學和三個年份，每格表示該年學生所佔比例。","沿一欄比較同一年各類學校的份額。沿一行追蹤同類學校在三年的變化。",[["對象","Pupils"],["分類","Four types of secondary school"],["計量","Proportions"],["年份","2000 · 2005 · 2009"]],"列明三個觀測年份，避免假設每年都有數據。"];
export const phrases=[
 ["shows","compares","比較","用 compares 帶出比例。"],
 ["pupils attending","pupils enrolled in","入讀的學生","用 enrolled in 連接學生和學校類別。"],
 ["between 2000 and 2009","in 2000, 2005 and 2009","在 2000、2005 和 2009 年","保留中間年份，讀者可核對排名何時改變。"]
];
export const goals=["先核對各年總和，再找排名和佔比變化","量度起始差距和中段收窄的幅度","檢查末年排序和長期升跌"];
export const transfer=["假設末年社區學校少 10 個百分點，這 10 點全部轉到志願控制學校。誰仍排第一？","社區學校為 48%，志願控制學校為 30%。社區學校仍居首，但已不足一半。","分開核對最大份額和超過半數兩種條件。"];
export const check="每欄合計為 100%。表格比較各類學校的學生比例，無法推算有多少學生實際轉校。兩個觀測間隔分別為五年和四年。";
export const editorial={"9":"譯文校對　原有中文漏了句末數字，已按英文原句和表格補回。"};
export const decisions=[
 ["d","份額重分布","哪類學校的佔比增加最多？","先核對三年各欄的合計，再按末年減首年的差額排列。","逐年核對四類學校的總和","total A*;total B*;total C*","三年各佔 100%，可以比較每類學校在整體中的比重。","按首尾年份的差額排序","gain A* C*","社區學校升 46 個百分點。志願控制學校和文法學校分別跌 32 和 12 個百分點。","shifted markedly","分布明顯轉變","用 away from 和 towards 交代份額轉移方向，避免推斷個別學生轉校。","towards"],
 ["d","名次對照","三年的首位和末位怎樣改變？","逐年由高到低排四類學校，相同數字保留相同名次。","依年份比對三份排名","rank A*;rank B*;rank C*","社區學校由並列末位升至第二，再升至第一。志願控制學校退到第二。","反向核對三年的末位","low A*;low B*;low C*","專科學校首年以 12% 並列最低，之後兩次均單獨最低。","joint-smallest","並列最低","用 smallest or joint-smallest 同時涵蓋單獨和並列末位。","and specialist"],
 ["s","起始份額","首年的最大份額超過一半嗎？","先找首年最大值，對照 50% 界線，再與第二位比較倍數。","找出首年最高兩項","rank A*;above A3 50","志願控制學校佔 52%，比一半多 2 個百分點。文法學校佔 24%。","檢查首位是否超過次位兩倍","ratio A3 A2","52 ÷ 24 約為 2.17，首位的比例超過次位兩倍。","just over half","略多於一半","用 just over half 概括 52%，再給出確切比例。","making this"],
 ["s","相同份額","最小兩項相加能追上第二位嗎？","找出首年相同的兩個最低值，把它們相加再與第二名核對。","按首年比例由低至高排列","low A*","專科和社區學校同佔 12%，文法學校佔 24%。","將兩個並列數字相加","sum A1 A4;read A2","12% 加 12% 等於 24%，與文法學校單獨的比例相同。","their combined share","兩者合計佔比","用 each 說明個別份額，再用 combined 表達合計。","so their"],
 ["d","中段差距","到 2005 年，兩個主要類別靠近了嗎？","先按 2005 年找首兩名，固定這兩個類別，回查首年差距。","比較兩個年份的名次","rank A*;rank B*","2005 年志願控制學校 38% 居首，社區學校以 32% 進佔第二。","固定兩類，分別計算差額","diff A4 A3;diff B4 B3","兩者相距由 40 個百分點縮至 6 個百分點。","narrowing the gap","收窄差距","用 narrowing 連接一升一跌的結果，再以 to 引入新差距。","narrowing"],
 ["d","末年轉折","末年的首位有沒有更換？","固定中段頭兩名，按同一個次序相減。檢查差額有否改變符號。","沿用同一對學校和減法次序","diff B4 B3;diff C4 C3","差額由正 6 變為負 38 個百分點，代表兩類的相對位置已逆轉。","按末年比例重排名次","rank C*","社區學校以 58% 居首，超過志願控制學校的 20%。","more pronounced","更加明顯","用這句作段落開頭，下一句補上新首位和數字。"],
 ["d","新首位","末年首位變成起初的幾倍？","找到末年第一位，沿同一行回到首年，計算末值除以首值。","核對新首位的三個比例","read ABC4","社區學校由 12% 升至 32%，再達 58%。","用末值除以起點","ratio C4 A4","58 ÷ 12 約為 4.83，接近五倍。","almost five times","接近五倍","用 their initial proportion 指回起點，倍數描述末值相對於起點。","almost five"],
 ["d","原首位","原來的第一位還剩多少？","按首年找第一位，再沿同一行讀至末年，以原值為分母。","追蹤原首位的三個比例","read ABC3","志願控制學校由 52% 跌至 38%，再降至 20%。","檢查末值有沒有原來一半","share C3 A3","20 只佔 52 的約 38.46%，低於一半。","less than half","不足一半","half 後寫清比較基準是 2000 年該類學校的比例。","less than"],
 ["d","餘下兩類","另外兩類的跌幅相近嗎？","比較未寫兩類的相鄰變化，最後再計算首末差額。","逐段查看兩行的變化","path ABC2;path ABC1","文法學校依次為 24%、19%、12%，專科學校為 12%、11%、10%。","比較兩類在全期的跌幅","diff A21 C21","文法學校跌 12 個百分點，專科學校只跌 2 個百分點。","slipped only slightly","只輕微下跌","用 while 連接兩條向下走勢，slightly 限定跌幅較小的一組。","while specialist"]
];
