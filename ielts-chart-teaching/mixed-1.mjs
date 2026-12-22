// T1-054 · Writing Practice text and authored evidence routes. Manual V3 p. 361.
export const question="The charts below give information about a public library in a town called Little Chalfont.";
export const paragraphs=[
 [["The graphics summarise Little Chalfont Library’s age profile, loan categories in 2016, and annual loan totals from 2007 to 2016.","這些圖表概述了 Little Chalfont Library 的會員年齡分布、2016年的借閱類別，以及2007年至2016年間每年的總借閱量。"]],
 [["Overall, adults aged 18–64 made up the majority of members, while fiction was by far the dominant type of borrowing.","整體而言，18至64歲的成年人佔會員的大多數，而小說明顯是最主要的借閱類型。"],["Total lending rose across the period, despite a brief dip around 2013.","儘管在2013年前後曾短暫下降，整體借閱量在整段期間仍然上升。"]],
 [["In 2016, adults aged 18–64 accounted for 51% of members, more than twice the share of children, at 22%.","在2016年，18至64歲的成年人佔會員的51%，是兒童比例22%的兩倍多。"],["Young adults and people aged 65 or over were smaller groups, at 15% and 12% respectively.","青年成人和65歲或以上人士則是較小的群體，分別佔15%和12%。"],["Loans were concentrated in two categories: children’s fiction and adult fiction each represented 38%, together making up just over three quarters of all borrowing.","借閱主要集中在兩個類別：兒童小說和成人小說各佔38%，兩者合計佔全部借閱量的四分之三多一點。"],["Adult non-fiction was next, at 13%, whereas children’s non-fiction accounted for only 6%.","成人非小說類排在其後，佔13%；相比之下，兒童非小說類只佔6%。"],["Young adults and adult audio books stood at 2% each, and children’s DVDs were negligible, at 1%.","青年成人類和成人有聲書各佔2%，而兒童 DVDs 幾乎可以忽略，只佔1%。"]],
 [["Annual loans increased from just under 16,000 in 2007 to about 19,000 in 2008 and 2009.","每年借閱量由2007年的略低於16,000次，上升至2008年和2009年的約19,000次。"],["The figure then stayed mostly above 20,000 until 2012, fell slightly below this level in 2013, and recovered steadily to a peak of roughly 21,500 in 2016.","此後，該數字到2012年大多維持在20,000次以上，2013年略跌至此水平以下，然後穩步回升，並在2016年達到約21,500次的高峰。"]]
];
export const scope=["哪些資料描述會員？哪些資料描述借閱活動？先核對三幅圖的年份。","圓餅圖按會員分組，表格按借閱類別分組。柱狀圖每一條柱代表一年的借閱次數。",[["地點","Little Chalfont Library"],["會員","Age profile · 2016"],["借閱","Loan categories · 2016"],["歷年總量","Annual loans · 2007–2016"]],"用 2016 交代兩項分布，再用 from 和 to 交代年度總量的時段。"];
export const phrases=[
 ["The charts below give information","The graphics summarise","這些圖表概述","用 graphics 統稱三種圖表，複數主語配 summarise。"],
 ["a public library in a town called Little Chalfont","Little Chalfont Library’s age profile","小查爾方特圖書館的會員年齡分布","把地名放進圖書館名稱，再用所有格引出會員資料。"],
 ["Total number of loans","annual loan totals from 2007 to 2016","2007 至 2016 年的每年借閱總量","把每年的統計濃縮成 annual loan totals，緊接完整時段。"]
];
export const goals=["分開會員、借閱類別和年度走勢","用同一年份分別比較兩組佔比","沿時間軸找出回落和復升"];
export const transfer=["另一間圖書館有 60% 會員為成年人，成人小說佔借閱量的 40%。成年人借了多少本書？","無法確定。要另找按借閱者年齡統計的借閱冊數。","會員年齡和書籍類別各自有不同的統計基礎。"];
export const check="2016 年兩圖可以並列。會員人數與借閱次數不能直接換算。柱高為估讀值，末年沿用範文約 21,500 次的讀法。";
export const editorial={};
export const decisions=[
 ["s","兩種分布","哪一組過半？哪類書借得最多？","固定 2016 年。先看各年齡組有沒有超過一半，再按書種合併借閱類別。","將最大會員組與一半比較","rank a*;above a3 50","18 至 64 歲佔 51%，剛過半數。轉到借閱表，另找佔比最高的類別。","找出並列首位，再合計同類書","rank b*;sum b1 b5","兩類小說合佔 76%。會員年齡與借閱書種各有自己的分母。","by far the dominant type","明顯佔主導地位的類別","會員過半用 majority，小說佔逾四分之三用 by far 強調優勢。","while fiction"],
 ["d","整體方向","首尾的方向能概括每一年嗎？","先比首尾柱高，再沿年份找出下降後重新上升的位置。","比較最早和最遲兩年","read c1 c10;diff c10 c1","末年比首年多約 5,900 次，整體向上。","逐年找出回落的低點","read c5 c6 c7;read c7 c8 c9 c10","2013 年附近短暫回落，隨後逐年上升。","despite a brief dip","儘管短暫回落","先寫整體升勢，用 despite 加名詞片語補充局部變化。","despite a brief dip"],
 ["s","會員倍數","最大年齡組是第二位的多少倍？","只排會員佔比，將第一位除以第二位，再和兩倍比較。","確認排名和比較基準","rank a*;read a3 a1","先讀 51%，再讀 22%。這兩項都以全體會員為分母。","把較大份額除以次大份額","fold a3 a1","51 除以 22 約為 2.32，超過兩倍。","more than twice","超過兩倍","twice 後接 the share of children，說明以哪一組為基準。","more than twice"],
 ["s","其餘會員","餘下兩組應按甚麼次序寫？","排除已寫的兩組，按佔比由高至低讀出其餘兩組。","找出排名較後的年齡組","rank a*;rank a2 a4","13 至 17 歲佔 15%，65 歲或以上佔 12%。","依文字次序逐一配對","read a2 a4;sum a2 a4","兩組合佔 27%。寫出個別數字時維持原來次序。","respectively","分別","先列出兩個組別，數字順序相同，句末加 respectively。"],
 ["s","小說借閱","哪些類別可合併成一個重點？","在借閱表找並列最大值，再看類別名稱是否指向同一書種。","比較七類借閱份額","rank b*;read b1 b5","兒童小說和成人小說各佔 38%。","將兩項相加，對照四分之三","sum b1 b5","38% 加 38% 得 76%，比 75% 高 1 個百分點。","just over three quarters","略多於四分之三","用 each 寫相同份額，再用 together making up 引出總和。","together making up"],
 ["s","非小說","除小說外，哪類書最值得比較？","先從餘項找最大值，再按書種配對另一個年齡類別。","在餘下五項中排序","rank b2 b3 b4 b6 b7","成人非小說佔 13%，在餘項排首位。","比較同一書種的兩個類別","read b6 b2;diff b6 b2","兒童非小說佔 6%，比成人非小說低 7 個百分點。","whereas","而","用 whereas 接同一書種的另一組數字，only 放在較小份額前。","whereas children’s"],
 ["s","最小份額","餘項中有並列和最低值嗎？","圈出尚未寫的三項，先找相同數字，再查最低值。","排列三個較小的份額","rank b3 b4 b7","青少年類和成人有聲書各佔 2%。","從最小份額核對剩餘總量","low b3 b4 b7;sum b3 b4 b7","三項合共只佔 5%，兒童 DVD 更只佔 1%。","negligible","所佔極少","先用 each 合寫兩個 2%，再用 at 1% 支持 negligible。","and children’s DVDs"],
 ["d","最初三年","開頭哪兩年的柱高接近？","由第一年沿時間讀三條柱，對照整千位，再量度相鄰差距。","將首年和次年配對","above c1 16000;diff c2 c1","首年略低於 16,000，次年已接近 19,000。","檢查第三年能否共用約數","read c2 c3;diff c3 c2","2008 和 2009 年都約為 19,000 次，適合合寫。","just under","略低於","首年用 just under 限定方向，後兩年共用 about 和一個數字。","to about 19,000"],
 ["d","界線與峰值","何時跌穿整數界線？其後怎樣？","從 2010 年起逐年對照 20,000 次，再找回升後最高的一年。","按年檢查 20,000 次界線","read c4 c5 c6;above c6 20000;above c7 20000","2010 至 2012 年均高於界線，2013 年跌至略低於界線。","由低點追蹤到最高柱","read c7 c8 c9 c10;rank c*","2013 年後持續回升，2016 年達約 21,500 次。","recovered steadily","穩步回升","用 this level 回指 20,000，再用 to a peak of 引出估讀的最高值。","and recovered steadily"]
];
