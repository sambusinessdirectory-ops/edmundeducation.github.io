// T1-060 · Writing Practice text and authored evidence routes. Manual V3 p. 367.
export const question="The table below shows the number of visitors to Ashdown Museum during the year before and the year after it was refurbished. The charts show the result of surveys asking visitors how satisfied they were with their visit, during the same two periods.";
export const paragraphs=[
 [["The table and pie charts compare attendance at Ashdown Museum and visitors’ satisfaction levels in the years before and after its refurbishment.","該表格和圓餅圖比較了阿什當博物館翻新前後兩年中的參觀人數，以及訪客對參觀體驗的滿意程度。"]],
 [["Overall, the museum became both more popular and more highly rated after the work was completed.","整體而言，翻新工程完成後，該博物館不但更受歡迎，也獲得了更高的評價。"],["The total number of visitors rose markedly, while positive responses replaced dissatisfaction as the dominant pattern.","總訪客人數明顯上升，而正面回應也取代不滿意，成為主要的滿意度模式。"]],
 [["In terms of attendance, the museum received 74,000 visitors before the refurbishment, but this figure increased to 92,000 in the following year, a rise of 18,000.","就參觀人數而言，該博物館在翻新前一年接待了 74,000 名訪客，但在翻新後一年，這一數字上升至 92,000 ，增加了 18,000 人。"],["The improvement in satisfaction was even more striking.","滿意度方面的改善甚至更加明顯。"],["Before the changes, only 15% of respondents said they were very satisfied and a further 30% were satisfied, meaning that positive feedback accounted for less than half of all responses.","在翻新前，只有 15% 的受訪者表示非常滿意，另有 30% 表示滿意，這意味著正面回饋佔所有回應不到一半。"],["After refurbishment, however, these two categories climbed to 35% and 40%, respectively, so three quarters of visitors expressed satisfaction.","然而，翻新後，這兩個類別分別上升至 35% 和 40% ，因此有四分之三的訪客表達了滿意。"]],
 [["By contrast, the proportion of dissatisfied visitors fell sharply.","相比之下，不滿意訪客的比例大幅下降。"],["In the year before refurbishment, 40% reported being dissatisfied, making this the largest single group, while 10% were very dissatisfied.","在翻新前一年， 40% 的訪客表示不滿意，使其成為最大的單一組別，而另有10% 表示非常不滿意。"],["In the year after refurbishment, these figures dropped to 15% and 5%, respectively.","在翻新後一年，這兩項數字分別下降至 15% 和 5% 。"],["The share giving no response remained unchanged at 5% in both years.","沒有回應的比例在兩年中都保持在 5% ，沒有變化。"]]
];
export const scope=["若把滿意程度合併，哪些答案要保留在分母內？先列齊兩次調查的所有選項。","以每個圓的五項作整體。表格只記錄入場人數，沒有給出受訪人數。",[["整體","All survey responses"],["正面","Very satisfied + satisfied"],["負面","Dissatisfied + very dissatisfied"],["餘項","No response"]],"用 attendance 和 satisfaction levels 並列兩個指標，保留共同地點和時段。"];
export const phrases=[
 ["The table below shows","The table and pie charts compare","表格與圓餅圖比較","合併圖名後用複數動詞，接兩項互相關聯的資料。"],
 ["how satisfied they were with their visit","visitors’ satisfaction levels","訪客的滿意程度","把問卷問題改為名詞片語，用複數所有格指出受訪者。"],
 ["before and the year after it was refurbished","before and after its refurbishment","翻新前後","把動詞改成名詞 refurbishment，讓 before 和 after 共用同一個事件。"]
];
export const goals=["以正負差額判斷領先方向是否逆轉","保留全體分母並核對正面合計","以餘項檢驗負面合計和總和"];
export const transfer=["另一間展館的新問卷有 32% 非常滿意、38% 滿意、15% 不滿意、5% 非常不滿意、10% 無回應。正面領先多少？","正面 70%，負面 20%，正面領先 50 個百分點。加回 10% 無回應恰好為 100%。","無回應留在分母，單獨列出。這些比例只描述受訪者。"];
export const check="與上一題共用圖表及範文。本課以正面合計減負面合計，結果正負號代表領先一方。這是檢驗方法，寫作時可直接報告原有份額。";
export const editorial={};
export const decisions=[
 ["d","雙重證據","怎樣用兩組獨立證據支持整體判斷？","先算兩次調查的正面佔比，再查同期的入場人數變化。","固定分母，合併相鄰的兩個正面選項","sum b*;sum b1 b2;sum c*;sum c1 c2","兩年均包括無回應。按此口徑，正面回應由 45% 升至 75%。","換回入場人數的單位","read a1 a2;diff a2 a1","入場人數增加 18,000 人，支持人氣上升。兩項資料各自提供證據。","more highly rated","評價更高","用 more popular 描述人氣，more highly rated 描述問卷評價。","and more highly rated"],
 ["d","領先逆轉","哪一方領先？前後有否逆轉？","先核對訪客增幅，再用正面合計減負面合計。兩年都把無回應留在兩組之外。","先驗證入場人數變化","rate a2 a1","入場人數約增 24%。另用百分點衡量兩組意見的差距。","固定相減次序，觀察正負號","balance b1 b2 b3 b4;balance c1 c2 c3 c4","正面由落後 5 個百分點變為領先 55 個百分點。","the dominant pattern","主導的分布","用 replaced 指出領先組別對調，再用 as 引出主導地位。","while positive"],
 ["d","人數核對","哪兩個數字足以計算新增訪客？","找出同樣長度的兩段期間，只選單位為人的兩格，排除問卷百分比。","沿表讀出前後兩年總數","read a1 a2","兩年總數分別是 74,000 和 92,000 人。","計算實際新增人數","diff a2 a1","新增 18,000 人，這個差額只適用於入場統計。","this figure increased to","這個數字增至","用 this figure 回指入場人數，to 接 92,000，再另寫新增人數。","but this figure"],
 ["d","越過一半","哪個變化能引出下一組細節？","看兩次調查中正面合計與一半的關係，再比較正面和負面的領先幅度。","用相同分類核對過半情況","sum b1 b2;sum c1 c2","正面由低於一半升至四分之三。","檢查領先一方是否改變","balance b1 b2 b3 b4;balance c1 c2 c3 c4","翻新前正面低於負面，之後明顯領先。","The improvement in satisfaction","滿意程度的改善","用名詞片語轉入滿意度，下一句開始提供具體證據。"],
 ["s","重建首年分母","翻新前正面回應有過半嗎？","先把五項相加。無回應保留在分母，再從整體中圈出正面兩項。","加回無回應，核對整體","sum b1 b2 b3 b4;read b5;sum b*","四個評級合計 95%，另有 5% 無回應，合共 100%。","合併首兩項正面評級","read b1 b2;sum b1 b2","15% 加 30% 為 45%，佔全體不足一半。","positive feedback","正面回應","先列出兩個評級，再用 positive feedback 統稱這兩項。","meaning that"],
 ["d","變動來源","哪個正面評級對合計升幅貢獻較大？","把兩項正面評級逐一配對。計算各自增加的百分點，再驗算新總和。","拆開兩項升幅","diff c1 b1;diff c2 b2","非常滿意多了 20 個百分點，滿意多了 10 個百分點。","由新份額驗算正面合計","read c1 c2;sum c1 c2","合計由 45% 升至 75%。三分之二的增量來自非常滿意。","these two categories","這兩個類別","用 these two categories 保持前句的次序，分別列出 35% 和 40%。","so three quarters"],
 ["d","負面合計","正面增加的份額和負面減少的一樣嗎？","分別合計負面兩項，再核對無回應有沒有吸收部分變化。","比較負面兩項的總和","sum b3 b4;sum c3 c4","負面由 50% 降至 20%，下降 30 個百分點。","檢查剩餘一項，再核對正面","diff c5 b5;sum b1 b2;sum c1 c2","無回應維持 5%，正面增加的 30 個百分點恰好抵銷負面減幅。","fell sharply","大幅下降","用 By contrast 轉到負面組別，fell sharply 概括整組跌幅。"],
 ["s","整組與單項","負面合計能否直接當作最大單項？","先找出翻新前最大的單一選項，再看加入另一負面選項後的總和。","把五個選項分開比較","rank b*;read b3","不滿意佔 40%，是五個選項中最高的一項。","為負面整組補上第二項","read b4;sum b3 b4","加上非常不滿意的 10% 才得到負面合計 50%。","making this","使這一項成為","this 緊接 40% 的觀察，指向單一選項。while 後另寫非常不滿意。","while 10%"],
 ["d","跌幅拆解","哪個負面選項的跌幅較大？","前後各找同一評級，用後一年減前一年，再按原次序讀終值。","逐項量度兩個跌幅","diff c3 b3;diff c4 b4","不滿意下跌 25 個百分點，非常不滿意下跌 5 個百分點。","對照終值及新總和","read c3 c4;sum c3 c4","兩項降至 15% 和 5%，合共 20%。","dropped to","降至","用 to 接兩個終值，以 respectively 對應上一句的兩項評級。"],
 ["d","總和驗算","兩年餘項相同嗎？總和都足夠嗎？","先對照無回應一項，再各自加回其餘四個選項，核對兩個整體。","逐年查出餘項","read b5 c5;diff c5 b5","兩次無回應均為 5%，沒有改變。","核對每個圓的完整分母","sum b*;sum c*","45 加 50 加 5 和 75 加 20 加 5 都是 100，無回應始終獨立。","The share giving no response","沒有作答的比例","用 share 提醒讀者比較佔比。受訪人數未知，不能推算無回應人數。"]
];
