// T1-048 · Writing Practice text and authored evidence routes. Manual V3 p. 355.
export const question="The table below shows the results of a survey of first-year students taking various courses at a particular university. It shows how many of the students considered various aspects of their course 'very good'.";
export const paragraphs=[
 [["The table compares the percentages of first-year students in Economics, Law and Commerce who rated five aspects of their course as “very good”.","該表格比較了經濟學、法律和商科三個課程中，一年級學生把其課程五個方面評為「非常好」的比例。"]],
 [["Overall, Commerce received the strongest evaluations, leading or sharing first place in every aspect.","整體而言，商科獲得最強的評價，在每一個方面都位列第一或並列第一。"],["Economics was rated highly for teaching and tutor support but much less favourably for pre-course information and resources, whereas Law showed a more balanced pattern, with teaching quality its weakest area.","經濟學在教學質素和導師支援方面評價很高，但在課前資訊和資源方面明顯較不理想；相比之下，法律的表現較為均衡，而教學質素是其最弱的一項。"]],
 [["In terms of teaching-related measures, Economics and Commerce both recorded 95% for teaching quality, far above Law at 67%.","在教學相關指標方面，經濟學和商科的教學質素同樣錄得 95% ，遠高於法律的 67% 。"],["Tutor support followed a similar pattern: Commerce was marginally ahead at 93%, with Economics close behind at 92%, while Law was lower, though still fairly positive, at 79%.","導師支援呈現相似模式：商科以 93% 略微領先，經濟學以 92% 緊隨其後，而法律則較低，儘管 79% 仍算相當正面。"],["These figures made Economics and Commerce the clear leaders in these two areas.","這些數字使經濟學和商科在這兩個方面明顯領先。"]],
 [["For the remaining aspects, Commerce again stood out.","至於其餘方面，商科再次突出。"],["It achieved 95% for pre-course information, compared with 72% for Law and just 55% for Economics.","它在課前資訊方面達到 95% ，相比之下，法律為 72% ，經濟學只有 55% 。"],["The same hierarchy appeared for printed resources, at 81%, 70% and 59%, respectively.","印刷資源方面也出現相同排序，商科、法律和經濟學分別為 81% 、 70% 和 59%。"],["Other resources were also rated most highly in Commerce, at 85%, followed by Law at 80%, leaving Economics clearly behind at 62%.","其他資源方面，商科亦獲最高評價，達 85% ；法律以 80% 居次，而經濟學則以62% 明顯落後。"]]
];
export const scope=["確認接受調查的學生、三個課程和五個評分項目。","每格是把該項評為「非常好」的一年級學生比例。每欄都要比較三個課程。",[["對象","First-year students"],["課程","Economics, Law and Commerce"],["項目","Five aspects"],["評價","Very good"]],"寫清誰作出評價，保留問卷的原有評級。"];
export const phrases=[
 ["shows the results of a survey","compares","比較","用 compares 直接說明三個課程的比較關係。"],
 ["how many of the students","the percentages of first-year students","一年級學生的百分比","表內列出百分比，用 percentages 明確指出單位。"],
 ["considered various aspects","rated five aspects","評價五個項目","用 rated 寫評分動作，保留 very good 這個評級。"]
];
export const goals=["逐欄找首位，保留所有並列項","比較教學質素與導師支援","查看課前資訊與兩類資源的排序"];
export const transfer=["假設商科教學質素降至 94%，其餘數字不變。還能說商科每項都第一或並列第一嗎？","經濟學的 95% 會高出商科 1 個百分點。商科只在其餘四項居首。","只要一欄有反例，就要收窄 every 的範圍。"];
export const check="課前資訊和教學質素各有 95%。只有同欄的 95% 才可以並列。不同項目的分母各自獨立，不相加。";
export const editorial={};
export const decisions=[
 ["s","逐欄首位","有課程在五項中都居首嗎？","每欄由高至低排三個課程。遇到相同最高值，保留所有並列者。","依次檢查五欄的首位","rank A*;rank B*;rank C*;rank D*;rank E*","商科四項獨佔首位，教學質素與經濟學並列。","核對兩個最高分是否同欄","rank B*","教學質素有兩個 95%，兩者同列第一，法律為 67%。","sharing first place","並列第一","以 leading or sharing first place 涵蓋獨佔和並列兩種情況。"],
 ["s","評分分布","怎樣比較各課程的均衡程度？","各行用最高減最低，找出分布最闊和最窄的課程，再查高低項目。","逐行量度評分跨度","range ABCDE1;range ABCDE2;range ABCDE3","經濟學相差 40，法律 13，商科 14 個百分點。法律的跨度最小。","找出兩個極端課程的高低項","rank ABCDE1;low ABCDE2","經濟學的教學和支援均達九成，法律最低是教學質素的 67%。","a more balanced pattern","較均衡的分布","用較小的最大最小差距支持 balanced，再指出法律最弱的一項。","whereas Law"],
 ["s","教學質素","哪一項需要並列描述？","重看有並列首位的欄，核對兩個最高值，再量度與餘下一行的差距。","排列教學質素三項數字","rank B*","經濟學和商科同為 95%，法律為 67%。","量度並列首位與第三位的差","diff B2 B1;diff B2 B3","兩個課程各自比法律高 28 個百分點。","both recorded","兩者同樣錄得","用 both 讓兩個課程共用 95%，再補上法律的數字。","far above"],
 ["s","導師支援","換到導師支援，還有並列嗎？","保留三個課程，改按導師支援排列，分別比較相鄰名次。","由高至低排列支援評分","rank C*","商科 93%，經濟學 92%，法律 79%。","比較第一與第二、第二與第三","diff C1 C3;diff C2 C1","前兩名只差 1 個百分點，第二與第三名相差 13 個百分點。","marginally ahead","稍微領先","用 marginally 限定領先幅度，另以 while 引出法律。","while Law"],
 ["s","共同領先","哪兩科在這兩項都靠前？","先比較教學，再比較支援。每欄保留兩個較高評分。","對照兩欄的前三項","rank B*;rank C*","每欄都是經濟學和商科在前，法律排第三。","量度兩欄較低的領先幅度","diff B2 B1;diff C2 C1","即使取前兩科中較低的分數，仍高出法律 28 和 13 個百分點。","in these two areas","在這兩個方面","明確限定教學和支援兩項，避免把局部結論套到五欄。"],
 ["s","其餘項目","餘下三項有共同首位嗎？","暫時放下已比較的教學和支援，逐欄核對另三項的最高數字。","依次排列課前資訊和兩類資源","rank A*;rank D*;rank E*","商科以 95%、81% 和 85% 在三項都居首。","量度三項與次名的距離","diff ADE2 ADE3","商科領先法律 23、11 和 5 個百分點，幅度各有不同。","again stood out","再次突出","again 承接前段，remaining aspects 指其餘三項。"],
 ["s","課前資訊","三項中哪一項領先最多？","沿用首兩科的順序，逐項用第一減第二，選出差距最大的一欄。","按首兩名的差距排序","gain ADE2 ADE3","課前資訊差距最大，達 23 個百分點。","回到該欄核對三科","rank A*","商科 95%，法律 72%，經濟學只有 55%。","compared with","與……相比","用 It 承接商科，以 compared with 引入另外兩個課程。","compared with"],
 ["s","印刷資源","印刷資源的次序相同嗎？","沿用課前資訊的排序方法，按課程名稱一一核對名次。","比較兩個項目的排名","rank A*;rank D*","兩欄都是商科、法律、經濟學依次排列。","依照相同次序配對數字","read D321","依次為 81%、70% 和 59%，三個數字都要跟隨上一句科目次序。","The same hierarchy","相同的排名次序","主語用 The same hierarchy，再以 respectively 交代配對。","at 81%"],
 ["s","其他資源","最後一欄哪兩科最接近？","先排三科，再比較相鄰兩對之間的差距。","按其他資源的評價排序","rank E*","商科 85%，法律 80%，經濟學 62%。","分別比較首兩名和後兩名","diff E2 E3;diff E1 E2","首兩名只差 5 個百分點，經濟學則落後法律 18 個百分點。","clearly behind","明顯落後","用 leaving 帶出第三位，讓 clearly 有具體差距支持。","leaving Economics"]
];
