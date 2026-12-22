import {course,scene,look,pies,bars,within,across,word,phrase,line,read} from './pie-course.mjs?v=2';
import {paragraphs,analysis} from './pie-1-text.mjs?v=1';
const all=[0,1,2];
const survey=reveal=>({...pies(all),reveal});
const extremes=focus=>({...pies(all,focus),stagger:430});
const compareLeaders=group=>({...pies(all,'max'),group});
export const specification={
 number:1,paragraphs,analysis,keys:['早餐','午餐','晚餐','零食'],titles:['Sodium','Saturated fat','Added sugar'],
 blocks:[
 [
  ['讀題',[8,9],
   scene('三幅圖分別展示甚麼？',survey('titles'),'依次讀出三個圖名，找出題目中的三種營養素。'),
   scene('三幅圖都包括哪四個餐次？',survey('keys'),'對照圖例。早餐、午餐、晚餐和零食在三幅圖中各有固定的顏色。'),
   scene('每幅圖的 100% 代表甚麼？',survey('total'),'每個圓代表一種營養素的總攝取量。圖內四個餐次的百分比合計為 100%。'),
   scene('找出引言要交代的資料',{type:'scope',place:'the USA'},'從圖名找出三種營養素，從圖例找出四個餐次，再從題目找出地點。')],
  ['改寫題目',[8,9],
   scene('交代圖表數目和比較動作',word('The charts below show','The three pie charts compare','compare','三個圓餅圖比較'),'數清圖表，再用 compare 引出比較對象。',0),
   scene('把百分比改寫成佔比',word('the average percentages','the average shares','shares','平均所佔比例'),'在 shares of 後列出三種營養素，讓讀者知道每張圖量度甚麼。'),
   scene('把圖例寫成餐次',word('Breakfast · Lunch · Dinner · Snacks','at breakfast, lunch, dinner and snack times','snack times','在早餐、午餐、晚餐及吃零食時'),'用 at 串起四個進食時段，再用 in the USA 限定地點。')],
  ['組合引言',[9,10],
   scene('用攝取動作連接餐次',word('typical meals in the USA','consumed','consumed','攝入的'),'把 consumed 放在三種營養素之後，接上進食時段和地點。'),
   scene('把三張圖合成一句',line(0,'average shares','consumed'),'讀一次引言，核對三種營養素、四個餐次和地點。')]
 ],[
  ['概述一 · 找出首位',[11,12],
   look('逐圖找出最大的扇形',pies(all),'先看每幅圖中哪一塊最大，再用圖例核對百分比。記下三個餐次，看看哪個重複出現。'),
   look('各圖佔比最高的是哪個餐次？',extremes('max'),'逐圖核對最高值。鈉為 43%，飽和脂肪為 37%，添加糖為 42%。'),
   look('哪兩幅圖的首位相同？',compareLeaders('pair'),'鈉和飽和脂肪都以晚餐佔比最高，可以合寫。',1)],
  ['概述一 · 找出例外',[11,12],
   look('哪一幅圖的首位不同？',compareLeaders('exception'),'添加糖以零食佔比最高。用零食的 42% 對照晚餐的 23%。',[1,'whereas snacks']),
   look('兩項都居首，怎樣合寫？',word('Dinner · Sodium 43% · Saturated fat 37%','the main contributor','main','主要來源'),'43% 和 37% 在各自的圖中都排第一。用 main 表示佔比最大，無須超過一半。'),
   scene('用 whereas 帶出例外',word('dinner   /   snacks','whereas','whereas','而、相對地'),'先寫晚餐在哪兩項居首，再用 whereas 引出零食在添加糖中佔比最高。'),
   scene('先合併，再轉折',line(1,'main contributor','whereas'),'讀到 whereas 時停一停，確認後半句換了餐次和營養素。')],
  ['概述二 · 分辨並列',13,
   look('再找每幅圖中最小的扇形',pies(all),'逐圖找出最低的百分比。如果有兩個餐次並列最低，兩個都要記下。'),
   look('哪個餐次每次都佔最小份額？',extremes('min'),'早餐在三圖都佔最小份額。再看鈉的圖例，哪個餐次也佔 14%？'),
   look('鈉的最低值由誰並列？',bars(within(0,0,3),'gap','joint-smallest','並列最低'),'兩條線都停在 14%。加入 joint，保留早餐和零食並列的細節。',2),
   look('另外兩圖也並列嗎？',pies([1,2],0),'兩個 16% 都各自排末位。用 smallest，再補充鈉的並列情況。')],
  ['概述二 · 中間位置',14,
   look('哪個餐次從未排第一或最後？',pies(all),'列出各圖佔比最高和最低的餐次，再找出餘下的一個。'),
   look('核對午餐在三幅圖中的名次',pies(all,1),'午餐在鈉和飽和脂肪中排第二，在添加糖中排第三。三次都居中。',[2,'while lunch']),
   look('第三名也在中間嗎？',bars(within(2,3,2,1,0),'list','an intermediate position','居於中間位置'),'19% 低於 42% 和 23%，高於 16%。用 intermediate 涵蓋兩種名次。'),
   scene('把名次寫成整體特徵',line(2,'joint-smallest','intermediate position'),'用 consistently 概括早餐，再用 while 轉到午餐。')],
  ['核對概述',[11,12,13,14],
   scene('兩句概述各處理甚麼？',read(1),'第一句找領先餐次，第二句交代餘下兩餐。點選英文片段核對。'),
   look('按餐次規劃兩段正文',pies(all),'先合寫早餐和午餐，再對照晚餐與零食。每段都橫跨三種營養素。')]
 ],[
  ['早餐 · 合併相同值',[15,16],
   look('早餐在哪兩項比例相同？',bars(across(all,0)),'找出兩個 16%。先單獨寫鈉的 14%，再把相同值合併。',3),
   look('只寫一次 16%',bars(across([1,2],0),'gap','both','兩者都'),'在 16% of both 後接 saturated fat and added sugar。',[3,'and 16%']),
   scene('先描述份額，再補數字',line(3,'comparatively light','both'),'light 形容早餐所佔份額較小。用 representing 補上三項數據。')],
  ['午餐 · 依次配對',17,
   look('午餐比早餐多多少鈉？',bars(within(0,1,0),'gap'),'先算 29 減 14。相差 15 個百分點，支持 noticeably more。',4),
   look('保持營養素的次序',bars(across([0,1],1),'list','respectively','分別、依照前述次序'),'先寫鈉，再寫飽和脂肪。29% 對應鈉，26% 對應飽和脂肪。'),
   look('午餐哪一項份額較低？',pies(all,1),'在午餐的三個比例中，添加糖的 19% 最低。用 but 帶出這一項。',[4,'but its share']),
   scene('讓名詞與數字一一對應',line(4,'respectively','but'),'沿句子依次配對兩項數字，再用 its 指回午餐。')],
  ['補充例外',[15,17],
   look('較早兩餐有甚麼例外？',bars(within(0,2,1,0,3)),'午餐仍佔鈉的 29%，在四餐中排第二。概括時要保留這個細節。',5),
   look('第二名仍是重要來源',phrase(0,1,'a substantial source','substantial','一個重要來源'),'用 substantial 突出接近三成的份額，保留晚餐的首位。',[5,'although lunch']),
   scene('用讓步句收束第一段',line(5,'generally','although'),'generally 留出例外，再用 although 指出午餐的鈉佔比仍高。')]
 ],[
  ['晚餐 · 兩項領先',[18,19],
   look('晚餐在哪兩項排第一？',pies([0,1],2),'先寫 43% 的鈉，再用 also 帶出 37% 的飽和脂肪。',6),
   look('把最大鈉佔比寫成特徵',phrase(0,2,'the most sodium-heavy meal','sodium-heavy','鈉攝入佔比最高的一餐'),'用最高級點明排名，再用 with its share reaching 引出 43%。'),
   scene('同一餐次連寫兩項',line(6,'sodium-heavy','also leads'),'前半句確定晚餐的排名，後半句用 it 避免重複 dinner。',[6,'and it also'])],
  ['晚餐 · 轉到添加糖',19,
   look('添加糖仍由晚餐領先嗎？',pies([2],2),'晚餐佔 23%，低於零食的 42%。保留晚餐作主語，轉到較小的份額。',7),
   scene('把轉折放在句中',line(7,'however'),'在 however 兩邊加逗號，指出 23% 低於晚餐在前兩圖的份額。')],
  ['零食 · 倒轉格局',20,
   look('零食的三個比例怎樣排列？',bars(across(all,3)),'先讀 14% 和 21%，再看 42%。零食在添加糖中排第一。',8),
   look('晚餐與零食的強項對調',pies(all,'max'),'把前兩張圖的首位跟第三張對照，找出 reverse pattern 的依據。'),
   scene('用一句話帶出反差',word('dinner   /   snacks','the reverse pattern','reverse','相反的分布格局'),'在 Snacks show the reverse pattern 後列出兩低一高的比例。')],
  ['零食 · 倍數核對',[20,21],
   look('零食比晚餐多多少？',bars(within(2,3,2),'gap'),'兩者相差 19 個百分點。換個問題，42% 距離 23% 的兩倍有多遠？',[8,'but dominate']),
   look('把晚餐的比例複製一次',bars(within(2,2,3),'double','almost double','接近兩倍'),'兩份 23% 合計 46%。42% 還差 4 個百分點，所以加 almost。',[8,'almost double']),
   scene('用倍數收結對比',line(8,'reverse pattern','almost double'),'讀到 the dinner figure，回指晚餐在添加糖圖中的 23%。')]
 ]],
 review:[
 ['引言 · 三種營養素','核對餐次、地點與比較單位。點選英文可回到圖解。'],
 ['概述 · 首位與其餘餐次','找出 whereas 和 while 各自連接的兩個餐次。'],
 ['正文一 · 早餐與午餐','找出兩個 16% 如何合寫，再核對午餐的例外。'],
 ['正文二 · 晚餐與零食','把 almost double 的比較基準讀出來。'],
 ['回想','說出晚餐領先的兩項，再解釋早餐為何要用 joint-smallest。']
 ]
};
export const lesson=course(specification);
