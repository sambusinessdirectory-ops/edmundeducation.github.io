// T1-050 · Writing Practice text and authored evidence routes. Manual V3 p. 357.
export const question="The table below gives information about management positions held by women in a European country in 2006.";
export const paragraphs=[
 [["The table compares the percentage of management posts occupied by women in finance, manufacturing, IT and hospitality in a European country in 2006.","該表格比較了 2006 年某歐洲國家中，女性在金融、製造業、資訊科技和酒店款待業所佔管理職位的百分比。"]],
 [["Overall, women were most strongly represented in hospitality and least represented in manufacturing across the three levels.","整體而言，在三個職級中，女性在酒店款待業的代表性最高，而在製造業的代表性最低。"],["In addition, their share generally decreased as seniority rose, although hospitality was an exception at the top level, where the proportion of female CEOs slightly exceeded that of female executives.","此外，女性所佔比例通常隨職級上升而下降；不過，酒店款待業在最高層級是一個例外，女性行政總裁的比例略高於女性行政人員。"]],
 [["Among managers, hospitality had by far the highest figure, at 33.14%, roughly twice the shares recorded in finance and IT, which were almost identical at 16.39% and 16.04% respectively.","在經理職位中，酒店款待業的數字遠高於其他行業，達 33.14% ，大約是金融和資訊科技業的兩倍；後兩者的比例幾乎相同，分別為 16.39% 和 16.04% 。"],["Manufacturing was noticeably lower, with women making up only 9% of managers.","製造業則明顯較低，女性只佔經理職位的 9% 。"]],
 [["A similar ranking can be seen among executives and CEOs, though the percentages were smaller.","在行政人員和行政總裁層面，也可以看到相似的排名，不過比例整體較低。"],["In hospitality, women accounted for 19.9% of executives and 20.6% of CEOs, far ahead of IT, where the equivalent figures were 12.82% and 6.58%.","在酒店款待業中，女性佔行政人員的 19.9% ，並佔行政總裁的 20.6% ，遠高於資訊科技業；後者相應數字為 12.82% 和 6.58% 。"],["Female representation was much weaker in finance, at 4.58% for executives and just 1.98% for CEOs.","金融業的女性代表性則弱得多，女性行政人員佔 4.58% ，而女性行政總裁僅佔 1.98%。"],["Manufacturing had the lowest levels overall, with only 1.98% of executives and 1.21% of CEOs being women.","製造業整體水平最低，女性只佔行政人員的 1.98% ，並只佔行政總裁的 1.21%。"]]
];
export const scope=["先辨認四個行業和三個職級。全表都描述 2006 年。","每格以該行業、該職級的全部職位為基數，顯示女性所佔比例。",[["指標","Management posts held by women"],["行業","Four industries"],["地點","A European country"],["年份","2006"]],"保留年份與國家範圍，避免把職級高低當作時間變化。"];
export const phrases=[
 ["gives information about","compares","比較","用 compares 引出比例，指出表格的比較功能。"],
 ["management positions held by women","management posts occupied by women","由女性擔任的管理職位","用 posts 替換 positions，再用 occupied by 交代任職者。"],
 ["four industries","finance, manufacturing, IT and hospitality","金融、製造業、資訊科技和酒店款待業","依次列出四個行業，保留原有年份與地理範圍。"]
];
export const goals=["固定職級排名，再固定行業找例外","用倍數和差額描述經理職級","比較較高兩個職級的相同與不同"];
export const transfer=["假設酒店款待業女性行政總裁的比例為 19.9%，與行政人員相同。還能寫 slightly exceeded 嗎？","兩者相同，可用 matched。高於對方才用 exceeded。","先核對差額是否為正數，再決定比較動詞。"];
export const check="每個百分比的分母隨行業與職級改變。橫向比較相同職級，縱向比較相同行業，避免把這些比例加總。";
export const editorial={"7":"譯文校對　原有中文漏了句末數字，已按英文原句和表格補回。"};
export const decisions=[
 ["s","各級首末","同一行業在三個職級都排第一嗎？","固定一個職級，橫讀四個行業。逐行找最高值，再反向找最低值。","按職級逐行排出最高比例","rank ABCD1;rank ABCD2;rank ABCD3","三行都是酒店款待業最高，分別佔 33.14%、19.9% 和 20.6%。","由低至高再查三次","low ABCD1;low ABCD2;low ABCD3","製造業三行都是最低，比例為 9%、1.98% 和 1.21%。","across the three levels","涵蓋全部三個職級","三行的首末位置一致，才可以把範圍擴至全部職級。","and least"],
 ["s","職級關係","職級較高，女性比例就較低嗎？","每個行業由經理讀至行政總裁，比較相鄰職級，找出正差額。","逐個行業檢查相鄰職級","path A*;path B*;path C*;path D*","四個行業中有三個逐級下降。酒店款待業最高兩級的方向相反。","並排核對最高兩級差額","diff ABCD2 ABCD3","只有酒店款待業為正，由 19.9% 到 20.6%，高 0.7 個百分點。","generally","一般而言","用 generally 保留例外，再以 although 指出偏離規律的行業。","although"],
 ["s","經理比例","經理一行哪兩個中間值接近？","橫讀四個行業找出中間兩項，把最高值分別除以兩個中間值。","排列經理一行的四個比例","rank ABCD1","金融和資訊科技分別為 16.39% 和 16.04%，只差 0.35 個百分點。","檢查最高值與兩項的倍數","ratio D1 A1;ratio D1 C1","33.14% 分別約為兩者的 2.02 和 2.07 倍。","roughly twice","大約兩倍","用 roughly 修飾倍數，再按行業順序交代兩個接近的數字。","roughly twice"],
 ["s","經理末位","經理比例最低的一項落後多少？","從最小值開始排，選出最低兩個值並相減。","找出最低兩個行業","low ABCD1","製造業只有 9%，次低的資訊科技業為 16.04%。","量度兩者距離","diff B1 C1","最低值比次低值還低 7.04 個百分點。","noticeably lower","明顯較低","用 lower 承接上句的兩個中間值，再以 only 突出 9%。"],
 ["s","高層排序","較高兩級的行業排名一致嗎？","固定職級，分別排列四個行業。再把兩份名單與經理一行對照。","分開排列兩個高層職級","rank ABCD2;rank ABCD3","兩級都依次為酒店款待、資訊科技、金融和製造業。","回查經理一行","rank ABCD1","經理一行的首末相同，兩個中間行業位置互換。","A similar ranking","相近的排名","用 similar 保留中間名次的差別，避免聲稱三行完全相同。","though the"],
 ["s","領先兩業","最高兩級中，首位各領先多少？","沿用兩個高層職級的首兩個行業，每次比較相同職級。","對照兩行首兩個比例","rank CD2;rank CD3","酒店款待業兩級都高於資訊科技業。","逐職級計算領先幅度","diff C23 D23","行政人員相差 7.08 個百分點，行政總裁相差 14.02 個百分點。","the equivalent figures","對應職級的比例","用 equivalent 指向同一對職級，先行政人員，後行政總裁。","far ahead"],
 ["s","第三位","排名第三的行業與第二位相距多遠？","讀取兩行的中間名次，核對第三位是否相同，再按職級相減。","找出兩行的第三位","rank ABCD2;rank ABCD3","金融業在兩行均排第三，比例為 4.58% 和 1.98%。","量度與資訊科技業的距離","diff A23 C23","金融業分別低 8.24 和 4.60 個百分點。","much weaker","相對低得多","先點明金融業，再以 for 標示每個數字所屬的職級。"],
 ["s","最低比例","三行末位能否用同一句概括？","逐行由低排至高，核對最低值的行業名稱。留意重複的數字。","按職級檢查三個末位","low ABCD1;low ABCD2;low ABCD3","製造業每一行都最低，兩個較高職級的比例均不足 2%。","依職級核對兩個低值","read B23","製造業的 1.98% 屬行政人員，1.21% 才屬行政總裁。","the lowest levels overall","整體比例最低","先寫共同排名，再以 only 提示兩個不足 2% 的數字。","with only"]
];
