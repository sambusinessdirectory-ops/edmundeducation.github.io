// T1-055 · Writing Practice text and authored evidence routes. Manual V3 p. 362.
export const question="The charts below give information on the location and types of dance classes young people in a town in Australia are currently attending.";
export const paragraphs=[
 [["The pie chart shows where young people in an Australian town attend dance classes, while the bar chart compares the numbers of under-11s and 11- to 16-year-olds taking ballet, tap and modern dance.","圓餅圖顯示澳洲某城鎮的年輕人在哪些地點上舞蹈課，而柱狀圖則比較了 11歲以下以及 11 至 16 歲學生參加芭蕾舞、踢踏舞和現代舞課程的人數。"]],
 [["Overall, private studios are by far the most common venue, accounting for nearly half of all classes, whereas college-based studios represent the smallest share.","整體而言，私人舞蹈室是目前最常見的上課地點，佔所有課程的接近一半；相反，設於學院的舞蹈室所佔比例最小。"],["In terms of dance style, ballet is clearly the leading choice among younger children, while modern dance is more popular with the older group; tap attracts broadly similar numbers in both age bands.","就舞蹈類型而言，芭蕾舞明顯是較年幼兒童的首選，而現代舞則更受年齡較大的學生歡迎；踢踏舞在兩個年齡組中的人數大致相近。"]],
 [["Looking first at locations, 48% of classes are held in private studios, exactly twice the proportion taking place in after-school sessions in school halls, at 24%.","先看上課地點， 48% 的課程在私人舞蹈室舉行，這正好是學校禮堂課後課程比例的兩倍，後者為 24% 。"],["Community halls and other venues make up a further 18%, leaving college-based studios with only 10%, or around one tenth of the total.","社區禮堂和其他場地另佔 18% ，而學院舞蹈室只佔 10% ，即大約佔整體的十分之一。"]],
 [["Regarding class types, about 600 children under 11 attend ballet, compared with roughly 300 students aged 11–16.","就課程類型而言，大約 600 名 11 歲以下兒童參加芭蕾舞課，相比之下， 11 至16 歲的學生約為 300 人。"],["Modern dance shows the opposite pattern, with just under 300 younger participants but approximately 520 older ones.","現代舞則呈現相反模式，較年幼組別的人數略低於 300 ，而較年長組別約有520 人。"],["Tap is more evenly balanced, at around 450 under-11s and slightly over 400 students in the older age group.","踢踏舞的人數分布較平均， 11 歲以下學生約為 450 人，而較年長組別則略高於 400 人。"]]
];
export const scope=["場地和舞種分別按甚麼單位統計？先讀標題，再核對圖例。","圓餅圖顯示課程佔比，橫條圖列出兩個年齡組的學生人數。",[["地點","An Australian town"],["場地","Location · % of classes"],["人數","Under 11 · 11–16"],["舞種","Ballet · tap · modern"]],"用 while 接兩幅圖，分別交代上課地點和各舞種的參加人數。"];
export const phrases=[
 ["The charts below give information","The pie chart shows","圓餅圖顯示","先寫第一幅圖的種類，用單數 shows 引出內容。"],
 ["the location","where young people in an Australian town attend dance classes","澳洲某鎮的年輕人在哪裏上舞蹈課","用 where 引導子句，保留地點和參加者。"],
 ["types of dance classes","the numbers of under-11s and 11- to 16-year-olds","未滿 11 歲和 11 至 16 歲的學生人數","讀出圖例的年齡分界，在人數後補上三個舞種。"]
];
export const goals=["分開描述場地分布和舞種偏好","以一半和倍數描述場地比例","逐種舞蹈核對兩組人數差"];
export const transfer=["另一所學校有 48% 的課程在體育館上課。若這是最大一組，能寫 a majority 嗎？","可寫 the largest share 或 nearly half。過半需要高於 50%。","先核對分母是課程總數，再選符合數值的詞。"];
export const check="圖表沒有按場地細分年齡。橫條讀數為約數，現代舞年幼組按原文細讀為略低於 300 人。";
export const editorial={};
export const decisions=[
 ["s","場地首尾","哪個場地最常用？能稱為多數嗎？","只看課程佔比，按大小排列，將最高值和半圓界線比較。","找出最大份額並對照一半","rank a*;above a1 50","私人舞蹈室佔 48%，離一半還差 2 個百分點。","從另一端找出最低份額","low a*;diff a1 a3","學院舞蹈室只佔 10%，與首位相差 38 個百分點。","nearly half","接近一半","48% 可寫 nearly half。用 whereas 引出佔比最小的場地。","whereas college-based"],
 ["s","年齡偏好","兩組學生最多人學的舞種相同嗎？","先固定年齡，逐組排列三種舞蹈。再換成固定舞種，比較年齡差距。","每次只排列一個年齡組","rank b*;rank c*","年幼組以芭蕾舞最多，年長組則以現代舞最多。","以年幼組人數減去年長組人數","diff b1 c1;diff b2 c2;diff b3 c3","踢踏舞兩組僅差約 30 人，差距最小。","broadly similar numbers","人數大致相若","先用 while 對照兩組的首選，再用 broadly similar 描述差距最小的一項。","tap attracts"],
 ["s","場地倍數","首兩個場地的佔比有何關係？","按課程佔比找出首兩位，再用較大份額除以較小份額。","讀出首兩位的份額","rank a*;read a1 a2","私人舞蹈室佔 48%，學校禮堂佔 24%。","以第二位為基準計算倍數","fold a1 a2","48 除以 24 正好等於 2。","exactly twice","剛好兩倍","用 exactly twice the proportion 引出比較對象，再補上 24%。","exactly twice"],
 ["s","餘下場地","其餘兩項各佔多少？","圈出尚未寫的場地。先合計，再把較小份額換算成分數。","只看第三位和第四位","rank a4 a3;sum a4 a3","兩項合佔 28%，當中社區禮堂及其他場地佔 18%。","檢查剩餘份額","read a3;sum a*","四項合共 100%。學院舞蹈室佔 10%，即十分之一。","one tenth","十分之一","用 a further 引出 18%，再用 leaving 接最後一項。","leaving college-based"],
 ["s","年幼組首選","年幼組首選的舞種相差多少人？","先排未滿 11 歲組的人數，再沿同一舞種讀取年長組。","鎖定年幼組最長的橫條","rank b*;read b1","芭蕾舞約有 600 名未滿 11 歲學生。","從同一基線量度兩條橫條","read b1 c1;fold b1 c1","年長組約 300 人，年幼組人數約為其兩倍。","compared with","與……相比","先寫年幼組的人數，用 compared with 引出同一舞種的年長組。","compared with"],
 ["s","方向相反","哪一種舞蹈的年長組明顯較多？","每種舞蹈都用年長組減年幼組，找出正差值，再查兩條橫條。","固定相減方向，逐項找正值","diff c1 b1;diff c2 b2;diff c3 b3","只有現代舞的年長組人數較多，與芭蕾舞的分布相反。","沿現代舞一行重讀兩組","read b3 c3;diff c3 b3","年幼組略低於 300 人，年長組約 520 人，相差約 220 人。","the opposite pattern","相反的分布","先點出方向相反，用 with 引出兩組人數，再以 but 連接。","with just under"],
 ["s","最接近的一組","哪個舞種的兩條橫條最接近？","逐項比較兩條橫條的長度，取較大人數減較小人數。","比較三個舞種的絕對差距","diff b1 c1;diff b2 c2;diff c3 b3","三項相差約 300、30 和 220 人，踢踏舞最接近。","對照 400 人的刻度","read b2 c2;above c2 400","年幼組約 450 人，年長組略高於 400 人。","more evenly balanced","分布較為平均","用 more evenly balanced 概括相近的數量，at 後補上兩個估值。","at around 450"]
];
