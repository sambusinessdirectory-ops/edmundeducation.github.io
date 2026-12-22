import {survey,brief,ranked,scan} from './pie-guide.mjs?v=1';
import {course,scene,look,pies,bars,within,across,word,phrase,line,read,sum} from './pie-course.mjs?v=3';
import {paragraphs,analysis} from './pie-4-text.mjs?v=1';
const both=[0,1], pair=(c,...args)=>bars(across(both,c),...args);
export const specification={
 number:4,paragraphs,analysis,keys:['供暖','熱水加熱','冷藏','其他電器','照明','冷氣'],titles:['Energy use','Emissions'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('兩幅圖分別量度甚麼？',survey(both,'titles'),'讀出兩個圖名。左圖量度家庭能源消耗，右圖量度各用途產生的溫室氣體排放。'),
   scene('兩幅圖的用途如何對應？',survey(both,'keys'),'逐色對照兩幅圖的圖例。六種用途一一對應，方便比較同一用途的兩個佔比。'),
   scene('兩個 100% 各代表甚麼？',survey(both,'total'),'左圖以能源總消耗量為基準，右圖以排放總量為基準。只能在同一幅圖內相加。'),
   scene('如何界定比較範圍？',brief(['對象','An average Australian household'],['指標','Energy use · Greenhouse gas emissions'],['分類','Six household uses']),'先交代澳洲一般家庭，再列出兩項指標。圖中沒有年份，用現在式作比較。')],
  ['改寫題目',[8,9],
   scene('把使用能源改寫成名詞',word('how energy is used','energy consumption','consumption','能源消耗'),'在 compare 後面放名詞片語，先交代第一張圖的指標。',0),
   scene('保留家庭和地點的限定',word('Australia   ·   household','an average Australian household','average','一個普通澳洲家庭'),'把 average 和 Australian 放在 household 前面，保留題目的範圍。'),
   scene('交代第二張圖的計量單位',word('greenhouse gas emissions','the proportions of greenhouse gas emissions','proportions','溫室氣體排放所佔的比例'),'用 proportions of 說明數據是各用途所佔的比例。')],
  ['組合引言',10,
   scene('把兩個指標並列',word('energy use   /   emissions','compare … with …','compare','把兩者作比較'),'在 compare 和 with 後各放一個名詞片語，保持兩邊結構對稱。'),
   scene('用一句連起兩張圖',line(0,'energy consumption','proportions'),'讀到 produced by each use，對照圖例中的六種用途。')]
 ],[
  ['概述一 · 集中程度',11,
   look('哪幅圖的份額較集中？',pies(both),'先在各圖找最大的一項。兩圖都用首兩項的合計佔比來比較集中程度。'),
   look('兩幅圖的首位相同嗎？',ranked(both),'首位分別是供暖和熱水加熱，兩者都不足一半。再找出各圖的第二位，看看合計能否過半。'),
   look('能源主要用在哪兩項？',bars(within(0,0,1,3,2,4,5)),'先找首兩位。供暖 42%，熱水加熱 30%，第三位只有 15%。'),
   look('把首兩項的份額合起來',sum(0,[0,1],'most','大部分'),'兩項同屬能源圖，可以相加。72% 超過一半，概述可用 most。',1)],
  ['概述一 · 比較分布',12,
   look('排放圖的首兩位是誰？',bars(within(1,1,3,0,2,4,5)),'重新排序。熱水加熱和其他電器排首兩位，供暖與冷藏的比例也相近。'),
   look('排放首兩項合計多少？',sum(1,[1,3]),'首兩大排放來源合佔 60%。用同一排名準則，跟能源首兩項的 72% 比較。',[1,'whereas emissions']),
   look('哪一張的比例較分散？',pies(both),'排放圖的最大份額較小，第三、四位各佔約一成半。比較整體集中程度。'),
   scene('把分布差異寫成一句',line(1,'most','more evenly distributed'),'用 whereas 引出較平均的排放分布。more 說明兩張圖的相對差異。')],
  ['概述二 · 比較差距',[13,14],
   look('哪項用途的兩個佔比相差最遠？',scan(both,['用途','能源','排放']),'逐行用排放佔比減去能源佔比。先比較差距大小，再看哪一邊較高。'),
   look('哪個差值離零最遠？',scan(both,['用途','能源','排放'],'delta','largest'),'供暖的差值為負 27 個百分點，兩圖差距最大。回到兩幅圖，看看排名相差多少。'),
   look('供暖在能源圖領先多少？',bars(within(0,0,1),'gap','by far the largest','明顯佔比最大'),'供暖比第二位高 12 個百分點。把 by far 放在最高級之前。',2),
   look('供暖在排放圖仍排第一嗎？',pies([1],0),'供暖佔 15%，低於熱水加熱的 32% 和其他電器的 28%，排第三。'),
   look('同一用途的份額相差多少？',pair(0,'gap','a much smaller share','小得多的份額'),'兩個佔比相差 27 個百分點。用 much 修飾 smaller，留意兩圖的分母。',[2,'it produces'])],
  ['概述二 · 反方向比較',[14,15],
   look('哪些用途的排放佔比較高？',scan(both,['用途','能源','排放'],'delta'),'找出正數，再選最大的正數，與供暖的負數作對比。'),
   look('正差距最大的是哪項？',scan(both,['用途','能源','排放'],'delta','highest'),'其他電器的排放佔比高出 13 個百分點。再看看較小的正差距有沒有倍數關係。'),
   look('其他電器的反差在哪裏？',pies(both,3),'其他電器佔能源消耗的 15%，卻佔排放的 28%。方向與供暖相反。',[2,'by contrast']),
   look('哪些排放佔比剛好是能源佔比的兩倍？',scan(both,['用途','能源','排放']),'把每行的能源百分比乘以二，跟右邊的排放百分比核對。'),
   look('哪兩項可以用同一個倍數描述？',scan(both,['用途','能源','排放'],'values','twice'),'冷藏和照明都符合。把這兩項配成一組，連同正差距最大的其他電器，寫出反方向的例子。'),
   look('冷藏也符合這個模式嗎？',pair(2,'double'),'冷藏的排放佔比是能源佔比的兩倍。比較的是百分比，不能換算成排放量。'),
   look('再用照明核對一次',pair(4,'double','proportionally more','按所佔比例來說較多'),'照明的兩個比例為 4% 和 8%。連同冷藏、其他電器，三項可以合寫。'),
   scene('用兩層對比組織一句',line(2,'Although','by contrast','proportionally more'),'Although 帶出供暖的反差，by contrast 再轉到另外三個用途。')],
  ['核對概述',[11,12,13,14,15],
   scene('分布與用途各寫一句',read(1),'先找集中程度，再找佔比方向相反的用途。點選片段重看證據。'),
   look('正文按指標分段',pies(both),'第一段交代能源用途，第二段寫排放，遇到突出差異時回看能源圖。')]
 ],[
  ['能源圖 · 最大值',16,
   look('如何安排能源圖的六項用途？',pies([0]),'由大至小讀圖。先找出合佔大部分的首兩項，再把餘下四項放在一起比較。'),
   look('先寫供暖的份額',pies([0],0),'選出最大的扇形，讀出 42%，句首用 In the first chart 限定範圍。',3),
   look('由數字推回排名',phrase(0,0,'the dominant category','dominant','佔比最大的類別'),'42% 已超過其他每一項。這裏的 dominant 指排名第一。'),
   scene('把排名接在數據後',line(3,'makes up','making it'),'先用 makes up 報比例，再用 making it 補充這個數字代表的地位。')],
  ['能源圖 · 合併計算',17,
   look('找出第二大用途',pies([0],1),'熱水加熱排第二，佔 30%。把它和供暖放在同一句比較。',4),
   look('與四分之三還差多少？',sum(0,[0,1],'almost three quarters','接近四分之三'),'四分之三等於 75%。合計的 72% 低 3 個百分點，用 almost 限定。',[4,'so these two']),
   scene('把算式改寫成分數',line(4,'second','almost three quarters'),'用 these two uses 回指首兩項，so 後寫合計的結果。')],
  ['能源圖 · 餘下四項',18,
   look('先概括四項的共同特徵',bars(within(0,3,2,4,5)),'其餘四項都不超過 15%。先寫 much smaller，再依大小排列。',5),
   look('把最小值留到最後',phrase(0,5,'just 2%','just','只有 2%'),'用 just 限定冷氣的 2%，跟前兩個大項形成對照。',[5,'and cooling']),
   scene('用冒號接上明細',line(5,'much smaller','just 2%'),'冒號前概括，後面按相同句式列出四個項目，共用 account for。')]
 ],[
  ['排放圖 · 新的首位',19,
   look('換到排放圖，首兩位有何變化？',pies(both),'在排放圖重新找出首兩位，再回看能源圖，找出新進入首兩位的用途。'),
   look('排放圖由哪項領先？',pies([1],1),'熱水加熱佔排放的 32%，用 the leading source 指出排名。',6),
   look('其他電器距離兩倍有多遠？',pair(3,'double','almost double','接近兩倍'),'能源佔比 15% 的兩倍是 30%。排放佔比 28% 略低於這個基準。',[6,'while other appliances']),
   scene('同句寫排名與倍數',line(6,'leading source','almost double'),'用 while 引出其他電器。their energy share 指能源圖中的 15%。')],
  ['排放圖 · 回看供暖',20,
   look('為何要單獨寫供暖？',pair(0,'gap'),'能源圖排首位的供暖只佔排放的 15%。單獨成句，突出這項落差。',7),
   scene('把 however 放在主語之後',line(7,'however','only 15%'),'前一句寫其他電器較高的排放佔比，這一句轉到供暖較低的排放佔比。')],
  ['排放圖 · 兩組倍數',21,
   look('餘下用途可按甚麼準則合寫？',scan(both,['用途','能源','排放']),'略過已寫的三項。在餘下三行中，找出排放佔比剛好等於能源佔比兩倍的兩項。'),
   look('核對冷藏的兩張圖',pies(both,2),'冷藏佔能源消耗的 7%，佔排放的 14%。把排放比例記在第一位。',8),
   look('再核對照明',pies(both,4),'照明的能源佔比是 4%，排放佔比是 8%。跟冷藏一樣，後者是前者的兩倍。'),
   look('按名詞次序報出排放比例',bars(within(1,2,4),'list','respectively','分別、依照前述次序'),'先寫冷藏，再寫照明。只報排放圖的 14% 和 8%，接上 respectively。')],
  ['排放圖 · 最小項',22,
   look('兩張圖的末位相同嗎？',pies(both,5),'冷氣的兩個份額是 2% 和 3%。兩圖都排末位，用 remains 描述相同排名。',[8,'while cooling']),
   scene('用末位結束比較',line(8,'respectively','smallest contributor'),'先合寫冷藏和照明，再用 while 引出冷氣在排放圖的 3%。')]
 ]],
 review:[
 ['引言 · 兩種指標','指出 compare 和 with 後各自的比較對象。'],
 ['概述 · 集中與分散','先比較首兩項合計，再核對供暖與其他用途的反差。'],
 ['正文一 · 能源使用','解釋為甚麼 72% 可以寫成 almost three quarters。'],
 ['正文二 · 排放比例','找出一項接近兩倍和兩項剛好兩倍的用途。'],
 ['回想','哪一張圖較集中？哪項用途的能源佔比最大，排放佔比卻排第三？']
 ]
};
export const lesson=course(specification);
